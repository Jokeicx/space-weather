import { newestFirst } from "./kp";
import type { KpEntry } from "./kp";
import type { MagEntry } from "./mag";
import { newestByTime } from "./newest";
import {
  fetchKp,
  fetchMag,
  fetchWind,
  fetchXray,
  toKpEntries,
  toMagEntries,
  toWindEntries,
  toXrayEntries,
} from "./noaa";
import type { WindEntry } from "./wind";
import type { XrayEntry } from "./xray";

export async function loadKp(): Promise<KpEntry[]> {
  return newestFirst(toKpEntries(await fetchKp()));
}

export async function loadWind(): Promise<WindEntry | undefined> {
  return newestByTime(toWindEntries(await fetchWind()));
}

export async function loadMag(): Promise<MagEntry | undefined> {
  return newestByTime(toMagEntries(await fetchMag()));
}

export async function loadXray(): Promise<XrayEntry | undefined> {
  return newestByTime(toXrayEntries(await fetchXray()));
}
