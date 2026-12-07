import { expect, it } from "vitest";
import { prepareScene, sampleTrack, shotFlight, type SceneFile } from "../src/replay/scene";
import { smokeEvents } from "../src/replay/smoke-events";
import { readArchive } from "../src/import/archive";
import { archive } from "./fixture";
import { soundEvents } from "../src/replay/sound-events";
import { distanceMix, movementCue, movementSpeed } from "../src/replay/sound-space";

const base: SceneFile = {
  format: 1, match: 1, client: "", map: null, mapName: "", duration: 40, winner: null,
  players: [], units: [], shots: [], ammo: {}, deaths: [], control: [], missiles: [],
};
const vehicle: SceneFile["units"][number] = {
  id: 1, player: 1, unit: 2, kind: "tank", name: "test", born: 0, end: 20, death: null,
  track: [0, 0, 0, 0, 1, 10, 0, 0, 2, 20, 0, 0, 3, 20, 0, 0],
};
const events = (fields: Partial<SceneFile>) => {
  const scene = prepareScene({ ...base, ...fields });
  const position: Parameters<typeof soundEvents>[1] = (unit, t, point) => sampleTrack(unit.track, t, point);
  const ground = () => 0;
  const smoke = smokeEvents(scene, i => shotFlight(scene, scene.shots[i], position, ground));
  return soundEvents(scene, position, ground, smoke);
};

it("plays each screen once at its visual onset, retaining the mortar launch and omitting the HE impact", () => {
  const file = readArchive(archive());
  file.ammo[136] = { name: "82mm SMK", kind: "indirect", trajectory: 30, speed: 300, aoe: 0 };
  file.shots = [[45, 30, 136, 0, 618, 0, -400], [47, 30, 136, 0]];
  file.vehicleSmoke = [[46.5, 20]];
  const scene = prepareScene(file), ground = () => 12;
  const position: Parameters<typeof soundEvents>[1] = (u, t, p) => sampleTrack(u.track, t, p);
  const smoke = smokeEvents(scene, i => shotFlight(scene, scene.shots[i], position, ground));
  const sounds = soundEvents(scene, position, ground, smoke);
  expect(sounds.filter(s => s.cue.startsWith("smoke"))).toEqual(smoke.map(s => ({
    at: s.start, cue: s.source === "shell" ? "smokeShell" : "smokeVehicle", gain: 1, unit: s.unit,
    position: { x: s.x, y: 12, z: s.z },
  })).sort((a,b) => a.at-b.at));
  expect(smoke.map(s => s.source)).toEqual(["shell", "vehicle"]);
  expect(sounds.some(s => s.at === 45 && s.cue === "mortar")).toBe(true);
  expect(sounds.some(s => s.at === smoke[0].start && ["ground","hit","airburst"].includes(s.cue))).toBe(false);
});

it("keeps the bomb blast when a casualty is recorded at arrival", () => {
  const sounds = events({ units: [vehicle], shots: [[1, 1, 325, 1]],
    ammo: { 325: { name: "test", kind: "bomb", trajectory: 0, speed: 80, aoe: 10 } }, deaths: [[4, 0, 1]] });
  expect(sounds.map(s => s.cue)).toEqual(["bomb", "destroy"]);
});

it("uses one nuclear impact for a tracked round and its shot, and no nuclear blast for an isolated air disappearance", () => {
  const missile = { id: 10, player: 1, ammo: 340, source: 1, target: null, born: 1, end: 2,
    track: [1, 0, 150, 0, 2, 0, 12, 0] };
  const fields: Partial<SceneFile> = { units: [vehicle], shots: [[1, 1, 340, 0, 0, 0, 0]],
    ammo: { 340: { name: "test", kind: "missile", trajectory: 0, speed: 80, aoe: 10 } } };
  expect(events({ ...fields, missiles: [missile] }).map(s => s.cue)).toEqual(["launch", "nuclear"]);
  expect(events({ ...fields, missiles: [{ ...missile, track: [1, 0, 400, 0, 2, 0, 500, 0] }] }).map(s => s.cue)).toEqual(["launch", "airburst"]);
});

it("keeps tracked movement distinct from wheeled movement, stops, carriers and losses", () => {
  const unit = prepareScene({ ...base, units: [vehicle] }).units[0];
  const p = { x: 0, y: 0, z: 0 }, q = { ...p };
  expect(movementCue(unit)).toBe("tracks");
  expect(movementCue({ ...unit, unit: 5 })).toBeNull();
  expect(movementSpeed(unit, 1, p, q)).toBeGreaterThan(0);
  expect(movementSpeed(unit, 3, p, q)).toBe(0);
  expect(movementSpeed({ ...unit, carried: [[0, 2, 9]] }, 1, p, q)).toBe(0);
  expect(movementSpeed({ ...unit, death: 1 }, 1, p, q)).toBe(0);
});

it("softens distant sources by type and keeps interface cues centered", () => {
  for (const cue of ["tracks", "rotor", "bomb", "nuclear", "smokeShell", "smokeVehicle"] as const) {
    const near = distanceMix(cue, 250), mid = distanceMix(cue, 1500), far = distanceMix(cue, 6000);
    expect(near.gain).toBeGreaterThan(mid.gain);
    expect(mid.gain).toBeGreaterThan(far.gain);
    expect(near.cutoff).toBeGreaterThan(mid.cutoff);
    expect(mid.cutoff).toBeGreaterThan(far.cutoff);
  }
  expect(distanceMix("tracks", 6000).gain).toBeLessThan(distanceMix("rotor", 6000).gain);
  expect(distanceMix("bomb", 6000).gain).toBeLessThan(distanceMix("nuclear", 6000).gain);
  expect(distanceMix("capture", 6000, 1)).toEqual(distanceMix("capture", 0));
});
