import { newestFirst } from "./kp";
import type { KpEntry } from "./kp";
import type { MagEntry } from "./mag";
import { newestByTime } from "./newest";
import {
  fetchKp,
  fetchMag,
  fetchWind,
  toKpEntries,
  toMagEntries,
  toWindEntries,
} from "./noaa";
import type { WindEntry } from "./wind";

export async function loadKp(): Promise<KpEntry[]> {
  return newestFirst(toKpEntries(await fetchKp()));
}

export async function loadWind(): Promise<WindEntry | undefined> {
  return newestByTime(toWindEntries(await fetchWind()));
}

export async function loadMag(): Promise<MagEntry | undefined> {
  return newestByTime(toMagEntries(await fetchMag()));
}
