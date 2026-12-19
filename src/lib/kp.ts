import { groupBy } from "./groupBy";

export type KpEntry = { time: string; kp: number };

export function maxKp(list: KpEntry[]): KpEntry | undefined {
  if (list.length === 0) {
    return undefined;
  }
  const maximum = list.reduce((prev, current) =>
    prev.kp > current.kp ? prev : current,
  );
  return maximum;
}

export type KpLevel = "quiet" | "unsettled" | "g1" | "g2plus";

export function stormLevel(kp: number): KpLevel {
  if (kp >= 6) {
    return "g2plus";
  } else if (kp >= 5) {
    return "g1";
  } else if (kp >= 4) {
    return "unsettled";
  } else {
    return "quiet";
  }
}

export const levelLabels: Record<KpLevel, string> = {
  quiet: "Quiet",
  unsettled: "Unsettled",
  g1: "G1 minor storm",
  g2plus: "G2+ storm",
};

export const levelSummaries: Record<KpLevel, string> = {
  quiet: "Earth's magnetic field is calm.",
  unsettled: "Minor disturbances in Earth's magnetic field.",
  g1: "Aurora is more likely at high latitudes.",
  g2plus: "Aurora can reach lower latitudes than usual.",
};

export function groupByDay(list: KpEntry[]): Record<string, KpEntry[]> {
  return groupBy(list, (entry) => entry.time.slice(0, 10));
}

export function newestFirst(list: KpEntry[]): KpEntry[] {
  return [...list].sort((a, b) => b.time.localeCompare(a.time));
}

export function barPercent(kp: number): number {
  if (kp < 0) {
    return 0;
  }
  if (kp > 9) {
    return 100;
  }

  const percent = (kp / 9) * 100;

  return percent;
}
