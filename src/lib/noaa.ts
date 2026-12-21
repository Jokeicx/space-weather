import { fetchJson } from "./http";
import type { KpEntry } from "./kp";
import type { WindEntry } from "./wind";
import type { MagEntry } from "./mag";
import type { XrayEntry } from "./xray";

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

export type XrayRaw = {
  time_tag: string;
  satellite: number;
  flux: number;
  observed_flux: number;
  electron_correction: number;
  electron_contaminaton: boolean;
  energy: string;
};

export async function fetchKp(): Promise<KpRaw[]> {
  return fetchJson<KpRaw[]>(
    "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json",
  );
}

export function toKpEntries(raw: KpRaw[]): KpEntry[] {
  return raw.map<KpEntry>((entry) => ({ time: entry.time_tag, kp: entry.Kp }));
}

export async function fetchWind(): Promise<WindRaw[]> {
  return fetchJson<WindRaw[]>(
    "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json",
  );
}

export async function fetchXray(): Promise<XrayRaw[]> {
  return fetchJson<XrayRaw[]>(
    "https://services.swpc.noaa.gov/json/goes/primary/xrays-6-hour.json",
  );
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

export type MagRaw = {
  time_tag: string;
  active: boolean;
  source: string;
  bz_gsm: number;
  bt: number;
};

export function fetchMag(): Promise<MagRaw[]> {
  return fetchJson<MagRaw[]>(
    "https://services.swpc.noaa.gov/json/rtsw/rtsw_mag_1m.json",
  );
}
export function toMagEntries(raw: MagRaw[]): MagEntry[] {
  return raw
    .filter((entry) => entry.active)
    .map<MagEntry>((entry) => ({
      time: entry.time_tag,
      bz: entry.bz_gsm,
      bt: entry.bt,
    }));
}

export function toXrayEntries(raw: XrayRaw[]): XrayEntry[] {
  return raw
    .filter((entry) => entry.energy === "0.1-0.8nm")
    .map<XrayEntry>((entry) => ({
      time: entry.time_tag.replace(/Z$/, ""),
      flux: entry.flux,
    }));
}
