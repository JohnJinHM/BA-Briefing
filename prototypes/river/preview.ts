import { lightUniforms } from "../../src/replay/materials";
import { loadMapIndex, loadReplayMap } from "../../src/replay/maps";
import { ReplayStage } from "../../src/replay/stage";
import { briefingTheme as theme } from "../../src/replay/theme";
import type { Mesh, BufferGeometry, ShaderMaterial } from "three";

// 这三张图的主河道共用约 100 米的岸线。机位对准河湾或分汊。
const reaches: Record<string, [number, number, number, number]> = {
  river: [3920, -4630, 1650, -0.42],
  jelgava: [4470, -4410, 1550, 0.38],
  daugavpils: [2600, -4580, 1800, -0.38],
};
const select = document.querySelector<HTMLSelectElement>("#map")!;
const slug = new URLSearchParams(location.search).get("map") ?? "river";
select.value = Object.hasOwn(reaches, slug) ? slug : "river";
select.onchange = () => { location.search = "?map=" + select.value; };
const status = document.getElementById("status")!;

async function start() {
  const stage = new ReplayStage(document.getElementById("stage")!, theme);
  const base = new URL("../../maps/", import.meta.url).pathname;
  const entry = (await loadMapIndex(base)).find(map => map.slug === select.value)!;
  const { terrain } = await loadReplayMap(base, entry, lightUniforms(theme), theme);
  const water = terrain.root.getObjectsByProperty("name", "Water") as Mesh<BufferGeometry, ShaderMaterial>[];
  if (!water.length) throw Error("缺少水面");
  stage.scene.add(terrain.root);
  stage.attachControls();
  stage.onFrame = () => terrain.frame(stage.worldPerPixel);

  const enabled = document.querySelector<HTMLInputElement>("#water")!;
  const opacity = document.querySelector<HTMLInputElement>("#opacity")!;
  function update() {
    for (const plane of water) {
      plane.visible = enabled.checked;
      plane.material.uniforms.uOpacity.value = opacity.valueAsNumber / 100;
    }
    opacity.disabled = !enabled.checked;
    document.querySelector("output")!.value = opacity.value + "%";
    stage.invalidate();
  }
  enabled.onchange = opacity.oninput = update;
  update();

  function reach() {
    const [x, z, span, yaw] = reaches[entry.slug];
    stage.focus.set(x, 100.1, z);
    stage.yaw = entry.slug === "river" && stage.width < stage.height ? -1.32 : yaw;
    stage.tilt = 0.72;
    stage.span = span;
    stage.invalidate();
  }
  document.getElementById("reach")!.onclick = reach;
  document.getElementById("overview")!.onclick = () => {
    stage.yaw = 0;
    stage.tilt = Math.PI / 2;
    stage.fit(terrain.bounds, 100.1);
  };
  reach();
  status.hidden = true;
}

start().catch(error => {
  status.textContent = "地形预览载入失败，请检查地图资源和 WebGL 支持。";
  console.error(error);
});
