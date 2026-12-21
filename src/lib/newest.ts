export function newestByTime<T extends { time: string }>(
  list: readonly T[],
): T | undefined {
  if (list.length === 0) {
    return undefined;
  } else {
    const newest = [...list].sort((a, b) => b.time.localeCompare(a.time))[0];
    return newest;
  }
}
