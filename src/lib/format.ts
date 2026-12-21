export function formatUTC(time: string): string {
  const label = `${time.replace("T", " ").slice(0, 16)} UTC`;
  return label;
}

export function formatSigned(value: number, digits = 1): string {
  const fixed = value.toFixed(digits);

  if (Number(fixed) === 0) {
    return (0).toFixed(digits);
  }

  return value > 0 ? `+${fixed}` : fixed;
}
