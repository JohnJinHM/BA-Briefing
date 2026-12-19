import { expect, test, vi } from "vitest";
import { unzipSync, zipSync } from "fflate";
import { readArchive } from "../src/import/archive";
import { prepareScene, sampleTrack, shotFlight } from "../src/replay/scene";
import { buildScreen, type SmokeCue } from "../src/replay/smoke-layer";
import { smokeEvents } from "../src/replay/smoke-events";
import { archive, smokeStream } from "./fixture";

test("vehicle smoke activations are distinct from stock syncs and other abilities", () => {
  const files = unzipSync(archive());
  files["stream.bin"] = smokeStream();
  const file = readArchive(zipSync(files));
  expect(file.vehicleSmoke).toEqual([[46.5, 20], [47.5, 30]]);
  const cues = smokeEvents(prepareScene(file), () => null);
  expect(cues).toMatchObject([
    { x: 507, z: -200, start: 46.5, duration: 30, r: 35 },
    { x: 2000, z: -200, start: 47.5, duration: 30, r: 35 },
  ]);
});

test("legacy scenes use shell impact time/position; no inferred ability or HE smoke", () => {
  const file = readArchive(archive());
  file.ammo["136"] = { name: "82mm smoke", kind: "indirect", trajectory: 30, speed: 300, aoe: 0 };
  file.shots = [[45, 30, 136, 0, 618, 0, -400], [46, 30, 1, 0, 618, 0, -400], [47, 30, 136, 0]];
  const scene = prepareScene(file);
  const flight = vi.fn((i: number) => shotFlight(scene, scene.shots[i], (u, t, p) => sampleTrack(u.track, t, p), () => 0));
  const cues = smokeEvents(scene, flight);
  expect(cues).toEqual([{ x: 618, z: -400, r: 50, start: 45 + flight(0)!.duration, duration: 60, fade: 3, source: "shell", unit: 30 }]);
  expect(flight.mock.calls.some(([i]) => i === 1)).toBe(false);
});

test("smoke duration follows the replay client and ammunition, including legacy scenes", () => {
  const file = readArchive(archive());
  const rounds = [132, 136, 73, 87, 192, 193, 414, 420, 68];
  file.shots = rounds.map((id, i) => [i, 30, id, 0, 618, 0, -400]);
  const point = { x: 618, y: 0, z: -400 };
  const durations = (client: string) => smokeEvents(prepareScene({ ...file, client }), () => ({
    kind: "indirect", from: point, to: point, duration: 1, apex: 1, drop: false, aoe: 0,
  })).map(c => c.duration);
  expect(durations("1.5.0.1")).toEqual([30, 30, 40, 40, 40, 40, 40, 40, 60]);
  expect(durations("1.3.0.1")).toEqual(rounds.map(() => 60));
  expect(durations("")).toEqual(rounds.map(() => 60));
});

test("overlapping long and short screens: rewind, gaps, toggling and buffer reuse", () => {
  const cue = (start: number, duration: number): SmokeCue => ({ start, duration, x: start, z: 0, r: 35, fade: 2, source: "vehicle" });
  const layer = buildScreen([cue(50, 30), cue(12, 30), cue(10, 60)], () => 0);
  const geo = layer.mesh.geometry;
  const state = (t: number, show = true) => { layer.sample(t, show); return [layer.mesh.visible, geo.instanceCount]; };
  const buffer = geo.getAttribute("disc");
  expect(state(9)).toEqual([false, 0]);
  expect(state(12)).toEqual([true, 2]);
  expect(state(42)).toEqual([true, 1]);
  expect(state(49)).toEqual([true, 1]);
  expect(state(50)).toEqual([true, 2]);
  expect(state(51, false)[0]).toBe(false);
  expect(state(51)).toEqual([true, 2]);
  expect(state(70)).toEqual([true, 1]);
  expect(state(80)).toEqual([false, 0]);
  expect(state(12)).toEqual([true, 2]);
  expect(buffer.getX(0)).toBe(10);
  expect(buffer.getX(1)).toBe(12);
  expect(geo.getAttribute("disc")).toBe(buffer);
  layer.dispose();
});

test("smoke range overlay stays visible across a ridge and its animation follows replay time", () => {
  const height = vi.fn((x: number, z: number) => 20 + Math.abs(x - 3) + Math.abs(z - 2));
  const layer = buildScreen([{ start: 0, duration: 30, fade: 2, x: 3, z: 2, r: 35, source: "vehicle" }], height);
  const { material, geometry } = layer.mesh;
  expect(material).toMatchObject({ transparent: true, depthTest: false, depthWrite: false });
  layer.sample(4);
  const disc = geometry.getAttribute("disc");
  expect(disc.getY(0)).toBeCloseTo(20.8);
  layer.sample(7);
  expect(material.uniforms.seconds.value).toBe(7);
  layer.sample(4);
  expect(material.uniforms.seconds.value).toBe(4);
  expect(height.mock.calls).toEqual([[3, 2]]);
  layer.dispose();
});

test("changing smoke colors updates the two uniforms, preserving the instance batch", () => {
  const common = { start: 0, duration: 30, fade: 2, x: 3, z: 2, r: 35 };
  const layer = buildScreen([{ ...common, source: "shell" }, { ...common, source: "vehicle" }], () => 0);
  layer.sample(4);
  const { material, geometry } = layer.mesh;
  const attr = geometry.getAttribute("cue");
  expect([attr.getW(0), attr.getW(1)]).toEqual([26, -16]);
  layer.setColors({ shell: "#ff0000", vehicle: "#0080ff" });
  expect(material.uniforms.shellTint.value.r).toBeCloseTo(1);
  expect(material.uniforms.vehicleTint.value.g).toBeCloseTo(128/255);
  expect(geometry.getAttribute("cue")).toBe(attr);
  expect(geometry.instanceCount).toBe(2);
  layer.dispose();
});
