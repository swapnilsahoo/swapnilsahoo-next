/**
 * A deterministic shuffle: the same seed always yields the same order, on the server and in
 * the browser, so the best answer does not sit in a predictable position.
 */
export function stableOrder(seed: string, count: number) {
  const score = (index: number) => {
    let hash = 2166136261;
    for (const char of `${seed}:${index}`) {
      hash ^= char.charCodeAt(0);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  };
  return Array.from({ length: count }, (_, index) => index).sort((a, b) => score(a) - score(b));
}
