import type { KpEntry } from "./kp";
import type { WindEntry } from "./wind";

export type KpRaw = {
  time_tag: string;
  Kp: number;
  a_running: number;
  station_count: number;
};

export type WindRaw = {
  time_tag: string;
  active: boolean;
  source: string;
  proton_speed: number;
  proton_density: number;
  proton_temperature: number;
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

export async function fetchWind(): Promise<WindRaw[]> {
  const response = await fetch(
    "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json",
  );

  if (!response.ok) {
    throw new Error(`Statuscode: ${response.status}`);
  }

  const data = (await response.json()) as WindRaw[];
  return data;
}

export function toWindEntries(raw: WindRaw[]): WindEntry[] {
  return raw
    .filter((entry) => entry.active)
    .map<WindEntry>((entry) => ({
      time: entry.time_tag,
      speed: entry.proton_speed,
      density: entry.proton_density,
      temperature: entry.proton_temperature,
    }));
}
