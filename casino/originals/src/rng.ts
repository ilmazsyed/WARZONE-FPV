/** Uniform floats in [0, 1) from the browser's cryptographic generator. */
export function rnd(): number {
  const b = crypto.getRandomValues(new Uint32Array(2));
  return ((b[0] >>> 5) * 67108864 + (b[1] >>> 6)) / 9007199254740992;
}
export const rint = (n: number) => Math.floor(rnd() * n);
export function shuffled(n: number, from = 0): number[] {
  const a = Array.from({ length: n }, (_, i) => i + from);
  for (let i = n - 1; i > 0; i--) {
    const j = rint(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
