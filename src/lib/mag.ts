export type MagEntry = {
  time: string;
  bz: number; // nT, GSM; negative means southward
  bt: number; // nT, total field strength
};

export function newestMag(list: MagEntry[]): MagEntry | undefined {
  if (list.length === 0) {
    return undefined;
  } else {
    const newest = [...list].sort((a, b) => b.time.localeCompare(a.time))[0];
    return newest;
  }
}
