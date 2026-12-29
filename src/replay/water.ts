import {
  Color, DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, PlaneGeometry, RedFormat, ShaderMaterial,
} from "three";
import type { CoverMap } from "./cover";
import type { Bounds } from "./terrain";

// 相邻行有交集的水段属于同一水体，包括绕岛分流后又汇合的河道。
// 只记录每段的起止列和连通关系，省去逐像素的连通分量表。
interface Strip { left: number; right: number; row: number; parent: number }

export function waterSurfaces(bounds: Bounds, cover: CoverMap, ground: (x: number, z: number) => number) {
  const { xmin, xmax, zmin, zmax } = bounds;
  const { width, height } = cover.texture.image;
  const dx = (xmax - xmin) / width, dz = (zmax - zmin) / height;
  const strips: Strip[] = [];
  function basin(i: number) {
    while (strips[i].parent !== i) {
      strips[i].parent = strips[strips[i].parent].parent;
      i = strips[i].parent;
    }
    return i;
  }

  let previous = 0;
  for (let row = 0; row < height; row++) {
    const z = zmin + row * dz, start = strips.length;
    let left = -1;
    for (let col = 0; col <= width; col++) {
      // 5、7 为水域，桥下等处另有高位标记。类别 4 沿用原来的地表着色。
      const kind = col < width ? cover.classAt(xmin + (col + 0.5) * dx, z + dz / 2) & 15 : 0;
      if (kind === 5 || kind === 7) {
        if (left < 0) left = col;
      } else if (left >= 0) {
        const i = strips.length;
        strips.push({ left, right: col, row, parent: i });
        while (previous < start && strips[previous].right <= left) previous++;
        for (let j = previous; j < start && strips[j].left < col; j++) {
          strips[basin(j)].parent = i;
        }
        left = -1;
      }
    }
    previous = start;
  }
  if (!strips.length) return [];

  // 现有地图水床以 98 米起、每 9 米一档。按水体取中位数，排除岸坡和桥梁的高程，
  // 再抬到岸线以上 10 厘米，避免平坦浅滩与水面共面。
  const bodies = new Map<number, Strip[]>();
  strips.forEach((strip, i) => {
    const id = basin(i);
    if (!bodies.has(id)) bodies.set(id, []);
    bodies.get(id)!.push(strip);
  });
  const levels = new Map<number, Strip[]>();
  for (const body of bodies.values()) {
    const values = body.map(({ left, right, row }) => ground(xmin + (left + right) * dx / 2, zmin + (row + 0.5) * dz));
    values.sort((a, b) => a - b);
    const bed = values[Math.floor(values.length / 2)];
    const level = 100.1 + 9 * Math.max(0, Math.round((bed - 98) / 9));
    if (!levels.has(level)) levels.set(level, []);
    for (const strip of body) levels.get(level)!.push(strip);
  }
  return Array.from(levels, ([level, rows]) => plane(bounds, dx, dz, level, rows));
}

// 同一水位共用一张连续平面。按水域包围盒裁出单通道遮罩，保留原生岸线和岛屿。
function plane(bounds: Bounds, dx: number, dz: number, level: number, rows: Strip[]) {
  const { xmin, xmax, zmin, zmax } = bounds;
  let x0 = Infinity, z0 = Infinity, x1 = 0, z1 = 0;
  for (const { left, right, row } of rows) {
    x0 = Math.min(x0, left); x1 = Math.max(x1, right);
    z0 = Math.min(z0, row); z1 = Math.max(z1, row + 1);
  }
  const width = x1 - x0, height = z1 - z0;
  const data = new Uint8Array(width * height);
  for (const { left, right, row } of rows) {
    const offset = (row - z0) * width - x0;
    data.fill(255, offset + left, offset + right);
  }
  const mask = new DataTexture(data, width, height, RedFormat);
  mask.flipY = true;
  mask.magFilter = LinearFilter;
  mask.minFilter = LinearMipmapLinearFilter;
  mask.generateMipmaps = true;
  mask.needsUpdate = true;
  const geometry = new PlaneGeometry(width * dx, height * dz).rotateX(-Math.PI / 2);
  const material = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      uMask: { value: mask },
      uColor: { value: new Color(0x074c98) },
      uOpacity: { value: 0.72 },
      uBounds: { value: [xmin, zmin, xmax, zmax] },
    },
    vertexShader: /* glsl */ `
      varying vec2 vXZ, vUv;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.);
        vXZ = world.xz;
        vUv = uv;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform vec4 uBounds;
      uniform sampler2D uMask;
      varying vec2 vXZ, vUv;
      void main() {
        vec2 size = uBounds.zw - uBounds.xy;
        vec2 edge = min(vXZ - uBounds.xy, uBounds.zw - vXZ);
        float fade = smoothstep(0., 0.035 * max(size.x, size.y), min(edge.x, edge.y));
        gl_FragColor = vec4(uColor, uOpacity * fade * texture2D(uMask, vUv).r);
        #include <colorspace_fragment>
      }`,
  });
  const mesh = new Mesh(geometry, material);
  mesh.position.set(xmin + (x0 + x1) * dx / 2, level, zmin + (z0 + z1) * dz / 2);
  mesh.name = "Water";
  mesh.renderOrder = -3;
  return mesh;
}
