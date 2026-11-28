/**
 * MAYO parameter sets — round-3 submission, Table 2.1 of the NIST submission package.
 * https://csrc.nist.gov/csrc/media/Projects/pqc-dig-sig/documents/mayo_specification.pdf
 *
 * MAYO1 and MAYO2 are the round-3 submission's claimed NIST security level 1 sets and run unmodified in
 * this page. TOY is a deliberately tiny, non-secure set whose matrices fit on
 * screen; it exists so the whipping step can be *watched*, not asserted.
 */

/** A polynomial in F16[z] given as { degree: coefficient }, monic term implied. */
type PolyTerms = Record<number, number>;

export interface MayoParams {
  /** Round-3 exponent schedule. The toy retains its sequential schedule. */
  schedule?: readonly (readonly number[])[];
  /** Machine name, also the label used in the UI. */
  readonly name: string;
  /** Number of variables in the public map P. */
  readonly n: number;
  /** Number of quadratic equations in P. */
  readonly m: number;
  /** Dimension of the secret oil space O. */
  readonly o: number;
  /** Whipping parameter: how many copies of P get emulsified together. */
  readonly k: number;
  /** Field size — fixed at 16 throughout MAYO. */
  readonly q: 16;
  readonly saltBytes: number;
  readonly digestBytes: number;
  readonly pkSeedBytes: number;
  /** Coefficients of f(z), length m + 1, index = degree, f[m] = 1. */
  readonly f: Uint8Array;
  /** Human-readable name of f(z), e.g. "f80(z)". */
  readonly fName: string;
  /** Round-3 submission's claimed/targeted NIST level, not established security; null for toy. */
  readonly securityLevel: number | null;
  /** Public-key / signature sizes quoted in Table 2.1, for cross-checking. */
  readonly quoted?: { pk: number; sig: number };
}

export interface MayoSizes {
  skSeedBytes: number;
  rBytes: number;
  oBytes: number;
  vBytes: number;
  mBytes: number;
  p1Bytes: number;
  p2Bytes: number;
  p3Bytes: number;
  lBytes: number;
  cskBytes: number;
  eskBytes: number;
  cpkBytes: number;
  epkBytes: number;
  sigBytes: number;
}

function poly(m: number, terms: PolyTerms): Uint8Array {
  const f = new Uint8Array(m + 1);
  f[m] = 1;
  for (const [deg, coeff] of Object.entries(terms)) f[Number(deg)] ^= coeff;
  return f;
}

// The four irreducible polynomials from spec §2.1.7.1. x = 2, x² = 4, x³ = 8.
//   f64(z)  = z⁶⁴  + x³z³ + xz² + x³
//   f80(z)  = z⁸⁰ + xz³ + x²z² + x
//   f108(z) = z¹⁰⁸ + (x²+x+1)z³ + z² + x³
//   f142(z) = z¹⁴² + z³ + x³z² + x²
const f64 = poly(64, { 3: 8, 2: 2, 0: 8 });
const f80 = poly(80, { 3: 2, 2: 4, 0: 2 });
const f108 = poly(108, { 3: 7, 2: 1, 0: 8 });
const f142 = poly(142, { 3: 1, 2: 8, 0: 4 });

// Not from the spec: a degree-6 irreducible polynomial for the toy set, found by
// exhaustive search and re-verified by test (irreducible, and f ∤ det Z).
//   f6(z) = z⁶ + (x³+1)z² + z + 1
const f6 = poly(6, { 2: 9, 1: 1, 0: 1 });

export const MAYO1: MayoParams = {
  name: 'MAYO1',
  n: 88,
  m: 80,
  o: 8,
  k: 10,
  schedule: [
    [10, 25, 7, 44, 40, 24, 12, 32, 5, 27],
    [25, 6, 45, 50, 19, 0, 11, 14, 37, 52],
    [7, 45, 51, 16, 42, 30, 53, 8, 21, 4],
    [44, 50, 16, 15, 39, 26, 48, 54, 23, 34],
    [40, 19, 42, 39, 22, 33, 1, 35, 41, 18],
    [24, 0, 30, 26, 33, 13, 46, 17, 2, 47],
    [12, 11, 53, 48, 1, 46, 36, 20, 49, 43],
    [32, 14, 8, 54, 35, 17, 20, 38, 29, 9],
    [5, 37, 21, 23, 41, 2, 49, 29, 3, 31],
    [27, 52, 4, 34, 18, 47, 43, 9, 31, 28],
  ],
  q: 16,
  saltBytes: 24,
  digestBytes: 32,
  pkSeedBytes: 16,
  f: f80,
  fName: 'f80(z)',
  securityLevel: 1,
  quoted: { pk: 1456, sig: 464 },
};

export const MAYO2: MayoParams = {
  name: 'MAYO2',
  n: 86,
  m: 64,
  o: 13,
  k: 5,
  schedule: [
    [11, 13, 3, 4, 6],
    [13, 0, 14, 10, 2],
    [3, 14, 8, 1, 5],
    [4, 10, 1, 12, 9],
    [6, 2, 5, 9, 7],
  ],
  q: 16,
  saltBytes: 24,
  digestBytes: 32,
  pkSeedBytes: 16,
  f: f64,
  fName: 'f64(z)',
  securityLevel: 1,
  quoted: { pk: 2928, sig: 239 },
};

export const MAYO3: MayoParams = {
  name: 'MAYO3',
  n: 118,
  m: 108,
  o: 10,
  k: 11,
  schedule: [
    [35, 13, 39, 32, 4, 7, 40, 14, 43, 62, 64],
    [13, 55, 42, 11, 63, 19, 58, 49, 36, 12, 20],
    [39, 42, 6, 15, 57, 47, 16, 34, 44, 46, 50],
    [32, 11, 15, 18, 5, 21, 28, 10, 51, 24, 31],
    [4, 63, 57, 5, 38, 0, 56, 29, 54, 60, 23],
    [7, 19, 47, 21, 0, 22, 27, 61, 3, 48, 8],
    [40, 58, 16, 28, 56, 27, 37, 45, 30, 1, 17],
    [14, 49, 34, 10, 29, 61, 45, 26, 52, 59, 41],
    [43, 36, 44, 51, 54, 3, 30, 52, 25, 9, 2],
    [62, 12, 46, 24, 60, 48, 1, 59, 9, 53, 65],
    [64, 20, 50, 31, 23, 8, 17, 41, 2, 65, 33],
  ],
  q: 16,
  saltBytes: 32,
  digestBytes: 48,
  pkSeedBytes: 16,
  f: f108,
  fName: 'f108(z)',
  securityLevel: 3,
  quoted: { pk: 2986, sig: 681 },
};

export const MAYO5: MayoParams = {
  name: 'MAYO5',
  n: 154,
  m: 142,
  o: 12,
  k: 12,
  schedule: [
    [62, 30, 52, 53, 24, 0, 25, 12, 71, 20, 57, 32],
    [30, 7, 37, 55, 43, 70, 31, 47, 35, 9, 69, 15],
    [52, 37, 64, 26, 76, 45, 54, 10, 40, 34, 11, 19],
    [53, 55, 26, 61, 16, 60, 5, 18, 42, 17, 8, 75],
    [24, 43, 76, 16, 41, 27, 6, 2, 4, 51, 68, 38],
    [0, 70, 45, 60, 27, 63, 22, 49, 23, 1, 21, 48],
    [25, 31, 54, 5, 6, 22, 14, 29, 44, 65, 77, 72],
    [12, 47, 10, 18, 2, 49, 29, 58, 67, 59, 39, 56],
    [71, 35, 40, 42, 4, 23, 44, 67, 33, 73, 36, 74],
    [20, 9, 34, 17, 51, 1, 65, 59, 73, 28, 46, 3],
    [57, 69, 11, 8, 68, 21, 77, 39, 36, 46, 50, 13],
    [32, 15, 19, 75, 38, 48, 72, 56, 74, 3, 13, 66],
  ],
  q: 16,
  saltBytes: 40,
  digestBytes: 64,
  pkSeedBytes: 16,
  f: f142,
  fName: 'f142(z)',
  securityLevel: 5,
  quoted: { pk: 5554, sig: 964 },
};

/**
 * TOY — NOT SECURE, not a MAYO parameter set. Chosen so that every constraint
 * the spec places on (n, m, o, k) still holds:
 *   k(k+1)/2 = 6 ≤ m,  ko = 9 > m = 6,  k = 3 < n − o = 6,  o = 3 ≤ n − m = 3.
 * With o = 3 < m = 6 the unwhipped oil space really is too small to invert, so
 * the demo can show the failure and then the fix.
 */
export const TOY: MayoParams = {
  name: 'TOY',
  n: 9,
  m: 6,
  o: 3,
  k: 3,
  q: 16,
  saltBytes: 8,
  digestBytes: 16,
  pkSeedBytes: 16,
  f: f6,
  fName: 'f6(z)',
  securityLevel: null,
};

// [extension] point: a new parameter set is a new entry here plus its f(z). The
// test suite checks the spec's constraints on (n, m, o, k) and re-verifies that
// f is irreducible and does not divide det Z for every member of this object, so
// a bad addition fails loudly rather than silently.
export const PARAM_SETS = { TOY, MAYO1, MAYO2, MAYO3, MAYO5 } as const;
export type ParamSetName = keyof typeof PARAM_SETS;

/**
 * The largest whipping factor a parameter set could actually use.
 *
 * Two spec constraints bind it, and the second is easy to forget when a slider
 * invites you to turn k up: the whipping needs k(k+1)/2 distinct E matrices, and
 * they are the first k(k+1)/2 powers of z in a degree-m field, so k(k+1)/2 ≤ m.
 * The spec also requires k < n − o. For the toy set that caps k at 3 — the same k
 * it ships — so any offer of k = 4 would be a configuration MAYO cannot build.
 */
export function maxWhippingFactor(p: MayoParams): number {
  // Largest k with k(k+1)/2 ≤ m.
  const fromEMatrices = Math.floor((-1 + Math.sqrt(1 + 8 * p.m)) / 2);
  // And k < n − o.
  const fromVinegar = p.n - p.o - 1;
  return Math.max(1, Math.min(fromEMatrices, fromVinegar));
}

/** All sizes derived from (n, m, o, k) exactly as listed in spec §2.1.1. */
export function sizes(p: MayoParams): MayoSizes {
  const v = p.n - p.o;
  const oBytes = Math.ceil((v * p.o) / 2);
  const p1Bytes = (p.m * ((v * (v + 1)) / 2)) / 2;
  const p2Bytes = (p.m * v * p.o) / 2;
  const p3Bytes = (p.m * ((p.o * (p.o + 1)) / 2)) / 2;
  const skSeedBytes = p.saltBytes;
  return {
    skSeedBytes,
    rBytes: p.saltBytes,
    oBytes,
    vBytes: Math.ceil(v / 2),
    mBytes: Math.ceil(p.m / 2),
    p1Bytes,
    p2Bytes,
    p3Bytes,
    lBytes: p2Bytes,
    cskBytes: skSeedBytes,
    eskBytes: skSeedBytes + oBytes + p1Bytes + p2Bytes,
    cpkBytes: p.pkSeedBytes + p3Bytes,
    epkBytes: p1Bytes + p2Bytes + p3Bytes,
    sigBytes: Math.ceil((p.n * p.k) / 2) + p.saltBytes,
  };
}
