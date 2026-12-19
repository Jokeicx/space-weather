export function formatUTC(time: string): string {
  const label = `${time.replace("T", " ").slice(0, 16)} UTC`;
  return label;
}
