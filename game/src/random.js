// A tiny seeded random source (mulberry32) with a shuffle, so a game started
// from a seed always deals the same blends in the same order with the same
// option layout. Real play seeds from the clock; the screenshot scenes seed
// from the URL, which is what makes a rendered frame reproducible.
export function makeRandom(seed) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (n) => Math.floor(next() * n);
  const shuffle = (array) => {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = int(i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  };
  return { next, int, shuffle };
}

/** A seed from the clock, for real play. */
export function clockSeed() {
  return (Date.now() % 2147483647) >>> 0;
}
