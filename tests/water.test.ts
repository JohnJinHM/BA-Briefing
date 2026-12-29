import { DataTexture, Mesh, PlaneGeometry, Raycaster, ShaderMaterial, Vector3 } from "three";
import { expect, test, vi } from "vitest";
import { coverMap } from "../src/replay/cover";
import { lightUniforms } from "../src/replay/materials";
import { heightfieldTerrain } from "../src/replay/terrain";
import { briefingTheme, thermalTheme } from "../src/replay/theme";

function map(rows: number[][], heightAt = (_x: number, _z: number) => 98) {
  const w = rows[0].length, h = rows.length;
  const terrain = heightfieldTerrain(lightUniforms(briefingTheme), briefingTheme, {
    bounds: { xmin: 0, xmax: w * 3, zmin: -h * 3, zmax: 0 },
    map: new DataTexture(), segments: 12, heightAt,
  });
  const cover = coverMap(Uint8Array.from(rows.flat()), w, h, [1 / 3, 0, 1 / 3, h], true);
  terrain.setCover(cover);
  const planes = terrain.root.getObjectsByProperty("name", "Water") as Mesh<PlaneGeometry, ShaderMaterial>[];
  terrain.root.updateMatrixWorld();
  function level(col: number, row: number) {
    const ray = new Raycaster(new Vector3(col * 3 + 1, 300, row * 3 + 1 - h * 3), new Vector3(0, -1, 0));
    const wet = ray.intersectObjects<Mesh<PlaneGeometry, ShaderMaterial>>(planes).filter(({ object, uv }) => {
      const mask: DataTexture = object.material.uniforms.uMask.value;
      const { width, height, data } = mask.image;
      const pixel = mask.transformUv(uv!.clone());
      return data![Math.floor(pixel.y * height) * width + Math.floor(pixel.x * width)] > 0;
    });
    // A ray on the diagonal hits both triangles of the same plane.
    expect(new Set(wet.map(hit => hit.object)).size).toBeLessThanOrEqual(1);
    return wet[0]?.point.y;
  }
  return { terrain, planes, level };
}

test("rivers follow the native north-up mask, including flagged crossings, without flooding islands", () => {
  const { terrain, level, planes } = map([
    [5, 21, 7, 1, 4, 2],
    [7,  6, 5, 3, 8, 1],
    [5, 23, 7, 37, 39, 69],
  ]);
  expect(planes).toHaveLength(1);
  expect(planes[0].geometry.index?.count).toBe(6); // one continuous plane, no strip seams
  for (const [x, y] of [[0, 0], [1, 0], [2, 0], [1, 2], [3, 2], [4, 2], [5, 2]]) {
    expect(level(x, y)).toBeCloseTo(100.1);
  }
  for (const [x, y] of [[1, 1], [3, 0], [4, 0], [5, 0], [3, 1], [4, 1]]) {
    expect(level(x, y)).toBeUndefined();
  }
  expect(terrain.height(1, -1)).toBe(98);
  terrain.dispose();
});

test("separate pools keep their levels across a dam; a raised bank or bridge cannot tilt a connected fork", () => {
  const { terrain, level } = map([
    [5, 0, 5, 0, 7, 5],
    [7, 0, 5, 0, 5, 7],
    [5, 7, 5, 0, 7, 5],
  ], (x, z) => x >= 12 ? 125 : x > 6 && z < -6 ? 112 : 98);
  expect(level(0, 0)).toBeCloseTo(100.1);
  expect(level(2, 0)).toBeCloseTo(100.1);
  expect(level(1, 2)).toBeCloseTo(100.1);
  expect(level(4, 1)).toBeCloseTo(127.1);
  terrain.dispose();
});

test("equal levels share a transparent draw behind replay overlays, released with the terrain", () => {
  const { terrain, planes, level } = map([[5, 0, 7]], () => 116);
  expect(planes).toHaveLength(1);
  expect(level(2, 0)).toBeCloseTo(118.1);
  const water = planes[0];
  expect(water).toBeInstanceOf(Mesh);
  const material = water.material;
  expect(material.transparent).toBe(true);
  expect(material.depthWrite).toBe(false);
  expect(material.depthTest).toBe(true);
  expect(water.renderOrder).toBeLessThan(-2); // before destroyed buildings and garrison outlines
  expect(material.uniforms.uColor.value.getHex()).toBe(0x074c98);
  expect(material.uniforms.uOpacity.value).toBeCloseTo(0.72);
  const geometryDisposed = vi.fn(), materialDisposed = vi.fn(), maskDisposed = vi.fn();
  water.geometry.addEventListener("dispose", geometryDisposed);
  material.addEventListener("dispose", materialDisposed);
  material.uniforms.uMask.value.addEventListener("dispose", maskDisposed);
  terrain.setTheme(thermalTheme);
  expect(terrain.root.getObjectByName("Water")).toBe(water);
  const withWater = terrain.triangles;
  terrain.setCover(null);
  expect(terrain.root.getObjectByName("Water")).toBeUndefined();
  expect(terrain.triangles).toBeLessThan(withWater);
  terrain.dispose();
  expect(geometryDisposed).toHaveBeenCalledTimes(1);
  expect(materialDisposed).toHaveBeenCalledTimes(1);
  expect(maskDisposed).toHaveBeenCalledTimes(1);
});

test("dry maps keep terrain shading without allocating a water layer", () => {
  const { terrain, planes } = map([[1, 2, 3, 4, 6, 8]]);
  expect(planes).toHaveLength(0);
  terrain.dispose();
});

test("a map switch disposes every water mask, even when several elevations overlap in plan", () => {
  const { terrain, planes, level } = map([
    [5, 5, 5, 5, 5],
    [5, 1, 1, 1, 5],
    [5, 1, 7, 1, 5],
    [5, 1, 1, 1, 5],
    [5, 5, 5, 5, 5],
  ], (x, z) => Math.hypot(x - 7.5, z + 7.5) < 2 ? 134 : 98);
  expect(planes).toHaveLength(2);
  expect(level(0, 2)).toBeCloseTo(100.1);
  expect(level(2, 2)).toBeCloseTo(136.1);
  expect(level(1, 2)).toBeUndefined();
  const dispose = vi.fn();
  for (const plane of planes) plane.material.uniforms.uMask.value.addEventListener("dispose", dispose);
  terrain.dispose();
  expect(dispose).toHaveBeenCalledTimes(2);
});
