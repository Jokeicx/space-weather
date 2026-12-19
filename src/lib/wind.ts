export type WindEntry = {
  time: string;
  speed: number; //km/s
  density: number; //protons per cm^3
  temperature: number; // K
};

export function newestWind(list: WindEntry[]): WindEntry | undefined {
  if (list.length === 0) {
    return undefined;
  } else {
    const newest = [...list].sort((a, b) => b.time.localeCompare(a.time))[0];
    return newest;
  }
}
