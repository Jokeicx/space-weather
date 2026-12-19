export async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Status code: ${response.status}`);
  }

  const data = (await response.json()) as T;
  return data;
}
