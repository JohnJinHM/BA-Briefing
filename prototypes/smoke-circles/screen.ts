import type { SmokeCue } from "../../src/replay/smoke-layer";
export { buildScreen } from "../../src/replay/smoke-layer";
export type Source = "shell" | "vehicle";

export const duration = 10, lifetime = 8.2;
export const anchor = { x: 4258, z: -4737 };
// Authored offsets from the junction. These are not gameplay parameters.
export const examples: Record<Source, SmokeCue> = {
  shell: { x: 0, z: 0, r: 22, start: 1.10, duration: lifetime, fade: 2.3, source: "shell" },
  vehicle: { x: -3, z: -1.5, r: 13, start: 1.26, duration: lifetime, fade: 2.3, source: "vehicle" },
};
export function ease(a: number, b: number, t: number) {
  const f = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return f * f * (3 - 2 * f);
}
