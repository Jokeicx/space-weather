import type { KpEntry } from "./kp";

export type KpRaw = {
  time_tag: string;
  Kp: number;
  a_running: number;
  station_count: number;
};

export async function fetchKp(): Promise<KpRaw[]> {
  const response = await fetch(
    "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json",
  );

  if (!response.ok) {
    throw new Error(`Statuscode: ${response.status}`);
  }

  const data = (await response.json()) as KpRaw[];
  return data;
}

export function toKpEntries(raw: KpRaw[]): KpEntry[] {
  return raw.map<KpEntry>((entry) => ({ time: entry.time_tag, kp: entry.Kp }));
}
