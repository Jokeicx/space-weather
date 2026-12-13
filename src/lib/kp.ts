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

export function stormLevel(kp: number): "quiet" | "unsettled" | "storm" {
  if (kp < 4) {
    return "quiet";
  } else if (kp >= 5) {
    return "storm";
  } else {
    return "unsettled";
  }
}

export function groupByDay(list: KpEntry[]): Record<string, KpEntry[]> {
  return groupBy(list, (entry) => entry.time.slice(0, 10));
}

export function newestFirst(list: KpEntry[]): KpEntry[] {
  return [...list].sort((a, b) => b.time.localeCompare(a.time));
}
