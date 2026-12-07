import { Color, CylinderGeometry, Mesh, MeshBasicMaterial, Vector3 } from "three";
import { loadMapIndex, loadReplayMap } from "../../src/replay/maps";
import { ReplayStage } from "../../src/replay/stage";
import { briefingTheme as theme } from "../../src/replay/theme";
import { UnitLayer } from "../../src/replay/unit-layer";
import { anchor, buildScreen, duration, ease, examples, lifetime, type Source } from "./screen";

const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const time = el<HTMLInputElement>("time"), play = el<HTMLButtonElement>("play"), reset = el<HTMLButtonElement>("reset");
const status = el("status");
const types: Source[] = ["shell", "vehicle"];
const initial = 3.5;

async function start() {
  const panels = types.map(source => {
    const stage = new ReplayStage(el(source), theme);
    const units = new UnitLayer(stage.scene, theme, stage.pixelRatio, 1, 1);
    return { source, stage, units };
  });
  const base = new URL("../../maps/", import.meta.url).pathname;
  const index = await loadMapIndex(base);
  const entry = index.find(m => m.slug === "central-village");
  if (!entry) throw Error("找不到 Central Village");
  const { terrain } = await loadReplayMap(base, entry, panels[0].units.light, theme);
  const ground = (x: number, z: number) => terrain.height(anchor.x + x, anchor.z + z);
  const blue = new Color(theme.players.self);

  let t = initial, top = false, playing = false, hasStarted = false, raf = 0, origin = 0;
  const views = panels.map(({ source, stage, units }, i) => {
    stage.scene.add(i ? terrain.root.clone(true) : terrain.root);
    const cue = examples[source], shell = source === "shell";
    const smoke = buildScreen([cue], ground);
    smoke.mesh.position.set(anchor.x, 0, anchor.z);
    stage.scene.add(smoke.mesh);

    // Short fly-in strokes establish the source; no explosions, combat events or damage indicators.
    const geo = new CylinderGeometry(1, .50, 1, 6);
    const mat = new MeshBasicMaterial({ color: source === "shell" ? theme.projectile.indirect : theme.players.neutral });
    const stroke = new Mesh(geo, mat); stage.scene.add(stroke);
    const a = new Vector3(), b = new Vector3(), d = new Vector3(), yAxis = new Vector3(0, 1, 0);
    const tank = new Vector3();
    const travel = shell ? .92 : .35;
    const path = (f: number, out: Vector3) => {
      const sx = shell ? -22 : .89 * 8, sz = shell ? -10 : .46 * 8;
      const x = sx + (cue.x - sx) * f, z = sz + (cue.z - sz) * f;
      const h = shell ? 29 * (1 - f * f) : 2 * (1 - f) + 4 * Math.sin(Math.PI * f);
      return out.set(anchor.x + x, ground(x, z) + .75 + h, anchor.z + z);
    };
    const cam = () => {
      stage.focus.set(anchor.x, ground(0, 0) + 1.8, anchor.z);
      stage.yaw = .45; stage.tilt = top ? Math.PI / 2 : .71;
      stage.span = Math.max(65, stage.height / stage.width * 78);
      if (!shell) el("bar").style.width = (20 / stage.worldPerPixel) + "px";
      stage.invalidate();
    };
    const resize = new ResizeObserver(cam); resize.observe(stage.host);
    stage.onFrame = () => {
      // The shell-side vehicle crosses the footprint; the launcher on the right backs away.
      const shift = source === "shell" ? -31 + 51 * ease(.15, 8.7, t) : 8 + 15 * ease(2.1, 6.3, t);
      const x = shift * .89, z = shift * .46;
      tank.set(anchor.x + x, ground(x, z), anchor.z + z);
      units.begin(stage.worldPerPixel, t);
      units.add({ id: 1, kind: "tank", position: tank, ground: tank.y,
        yaw: Math.atan2(.89, .46) + (source === "vehicle" ? Math.PI : 0), color: blue });
      units.end();
      smoke.sample(t);
      const u = 1 + (t - cue.start) / travel;
      stroke.visible = u > 0 && u < 1;
      if (stroke.visible) {
        path(u, a); path(Math.max(0, u - (shell ? .10 : .18)), b);
        d.subVectors(a, b);
        const r = Math.max(shell ? .26 : .16, stage.worldPerPixel * .85);
        stroke.scale.set(r, d.length(), r);
        stroke.position.copy(a).lerp(b, .5); stroke.quaternion.setFromUnitVectors(yAxis, d.normalize());
      }
    };
    cam();
    return { stage, cam };
  });

  function sync() {
    time.value = String(t);
    el("timecode").textContent = t.toFixed(1).padStart(4, "0") + " / 10 s";
    el("phase").textContent = t < examples.shell.start ? "施放前" : t < examples.vehicle.start + .85 ? "展开"
      : t < examples.shell.start + 5.9 ? "保持" : t < examples.vehicle.start + lifetime ? "消散" : "结束";
    for (const { stage } of views) stage.invalidate();
  }
  function buttons() {
    play.querySelector("span")!.textContent = playing ? "暂停" : !hasStarted || t === 0 || t === duration ? "从头播放" : "继续播放";
    el("play-icon").setAttribute("d", playing ? "M3 2h3.6v12H3zM9.4 2H13v12H9.4z" : "M4 2.5 13 8l-9 5.5Z");
  }
  function pause() { playing = false; cancelAnimationFrame(raf); buttons(); }
  function frame(now: number) {
    t = Math.min(duration, Math.max(0, (now - origin) / 1000)); sync();
    if (t < duration) raf = requestAnimationFrame(frame); else pause();
  }
  play.onclick = () => {
    if (playing) { pause(); return; }
    if (!hasStarted || t >= duration) t = 0;
    hasStarted = playing = true; origin = performance.now() - t * 1000; buttons(); sync();
    raf = requestAnimationFrame(frame);
  };
  reset.onclick = () => { t = 0; hasStarted = true; pause(); sync(); };
  time.oninput = () => { t = time.valueAsNumber; hasStarted = true; pause(); sync(); };
  for (const view of ["oblique", "top"]) el(view).onclick = () => {
    top = view === "top";
    el("top").setAttribute("aria-pressed", String(top));
    el("oblique").setAttribute("aria-pressed", String(!top));
    for (const v of views) v.cam();
  };
  document.addEventListener("visibilitychange", () => { if (document.hidden && playing) pause(); });
  time.disabled = play.disabled = reset.disabled = false;
  buttons(); sync(); status.hidden = true;
}
start().catch(err => {
  status.textContent = "预览未能载入。请检查 WebGL 和本地地图服务后刷新。"; console.error(err);
});
