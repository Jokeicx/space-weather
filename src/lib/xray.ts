export type XrayEntry = {
  time: string;
  flux: number; // W/m²
};

type FlareClass = {
  letter: string;
  lower: number; // inclusive lower bound in W/m^2
  base: number; // flux that counts as 1.0 in this class
};

// Ordered from the strongest to the weakest class.
const FLARE_CLASSES: FlareClass[] = [
  { letter: "X", lower: 1e-4, base: 1e-4 },
  { letter: "M", lower: 1e-5, base: 1e-5 },
  { letter: "C", lower: 1e-6, base: 1e-6 },
  { letter: "B", lower: 1e-7, base: 1e-7 },
  { letter: "A", lower: 0, base: 1e-8 },
];

export function flareClass(flux: number): string | undefined {
  if (!Number.isFinite(flux) || flux <= 0) {
    return undefined;
  }

  const index = FLARE_CLASSES.findIndex((entry) => flux >= entry.lower);
  const current = FLARE_CLASSES[index];
  const value = Math.round((flux / current.base) * 10) / 10;

  // 9.99e-6 rounds to 10.0 in class C, which does not exist: it is M1.0.
  if (value >= 10 && index > 0) {
    return `${FLARE_CLASSES[index - 1].letter}1.0`;
  }

  return `${current.letter}${value.toFixed(1)}`;
}
