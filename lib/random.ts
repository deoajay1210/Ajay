/**
 * Deterministic pseudo-random generator (mulberry32).
 * Particles rendered on the server must have the same positions on the
 * client, otherwise React reports hydration mismatches — so no Math.random().
 */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return function next(): number {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Round to 2 decimals so style strings are short and identical everywhere. */
export const r2 = (n: number) => Math.round(n * 100) / 100;

export function range(rand: () => number, min: number, max: number) {
  return r2(min + rand() * (max - min));
}
