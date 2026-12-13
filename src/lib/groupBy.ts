export function groupBy<T>(
  list: T[],
  getKey: (item: T) => string,
): Record<string, T[]> {
  return list.reduce<Record<string, T[]>>((result, entry) => {
    const key = getKey(entry);

    if (!result[key]) {
      result[key] = [];
    }
    result[key].push(entry);

    return result;
  }, {});
}
