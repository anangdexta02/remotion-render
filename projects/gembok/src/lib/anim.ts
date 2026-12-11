import {Easing, interpolate} from "remotion";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const inOut = Easing.inOut(Easing.cubic);
export const outCubic = Easing.out(Easing.cubic);
export const linear = (t: number) => t;

/** Progres 0..1 antara dua frame, dengan easing. */
export const prog = (
  frame: number,
  start: number,
  end: number,
  easing: (t: number) => number = inOut,
) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Gelombang 0 -> 1 -> 0 (untuk percobaan memutar yang macet). */
export const bump = (frame: number, start: number, dur: number) =>
  Math.sin(Math.PI * clamp01((frame - start) / dur));

const hex = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
export const mixColor = (a: string, b: string, t: number) => {
  const A = hex(a);
  const B = hex(b);
  const c = A.map((v, i) => Math.round(lerp(v, B[i], clamp01(t))));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
};
