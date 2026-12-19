import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchJson } from "./http";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchJson", () => {
  it("returns the parsed JSON body on success", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: true, json: async () => [1, 2] }),
    );

    await expect(
      fetchJson<number[]>("https://example.test/data.json"),
    ).resolves.toEqual([1, 2]);
  });

  it("throws with the status code when the response is not ok", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({ ok: false, status: 500 }),
    );

    await expect(fetchJson("https://example.test/data.json")).rejects.toThrow(
      "Status code: 500",
    );
  });

  it("requests the given URL", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal("fetch", fetchMock);

    await fetchJson("https://example.test/data.json");

    expect(fetchMock).toHaveBeenCalledWith("https://example.test/data.json");
  });
});
