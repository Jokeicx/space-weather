import { afterEach, describe, expect, it, vi } from "vitest";
import {
  fetchKp,
  fetchMag,
  fetchWind,
  toKpEntries,
  toMagEntries,
  toWindEntries,
  type MagRaw,
  type WindRaw,
} from "./noaa";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("NOAA request URLs", () => {
  it.each([
    {
      name: "fetchKp",
      fetchFn: fetchKp,
      url: "https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json",
    },
    {
      name: "fetchWind",
      fetchFn: fetchWind,
      url: "https://services.swpc.noaa.gov/json/rtsw/rtsw_wind_1m.json",
    },
    {
      name: "fetchMag",
      fetchFn: fetchMag,
      url: "https://services.swpc.noaa.gov/json/rtsw/rtsw_mag_1m.json",
    },
  ])("$name requests the expected URL", async ({ fetchFn, url }) => {
    const fetchMock = vi
      .fn()
      .mockResolvedValue({ ok: true, json: async () => [] });
    vi.stubGlobal("fetch", fetchMock);

    await fetchFn();

    expect(fetchMock).toHaveBeenCalledWith(url);
  });
});

describe("toKpEntries", () => {
  it("Type conversion from KpRaw to KpEntry", () => {
    expect(
      toKpEntries([
        {
          time_tag: "2026-11-20T00:00",
          Kp: 5,
          a_running: 2,
          station_count: 4,
        },
        {
          time_tag: "2026-11-21T00:00",
          Kp: 3.55,
          a_running: 2,
          station_count: 4,
        },
      ]),
    ).toEqual([
      { time: "2026-11-20T00:00", kp: 5 },
      { time: "2026-11-21T00:00", kp: 3.55 },
    ]);
  });
  it("Test empty list", () => {
    expect(toKpEntries([])).toEqual([]);
  });
});

function makeRaw(overrides: Partial<WindRaw> = {}): WindRaw {
  return {
    time_tag: "2026-12-19T17:13:10",
    active: true,
    source: "SOLAR1",
    proton_speed: 400,
    proton_density: 5,
    proton_temperature: 100000,
    ...overrides,
  };
}

describe("toWindEntries", () => {
  it("keeps only readings from the active spacecraft", () => {
    expect(
      toWindEntries([
        makeRaw({ source: "IMAP", active: false, proton_speed: 341.52 }),
        makeRaw({ source: "SOLAR1", active: true, proton_speed: 400 }),
        makeRaw({ source: "ACE", active: false, proton_speed: 380 }),
      ]),
    ).toEqual([
      {
        time: "2026-12-19T17:13:10",
        speed: 400,
        density: 5,
        temperature: 100000,
      },
    ]);
  });
  it("returns an empty list when no spacecraft is active", () => {
    expect(
      toWindEntries([
        makeRaw({ source: "IMAP", active: false, proton_speed: 341.52 }),
        makeRaw({ source: "SOLAR1", active: false, proton_speed: 400 }),
        makeRaw({ source: "ACE", active: false, proton_speed: 380 }),
      ]),
    ).toEqual([]);
  });
  it("keeps correct order of entries", () => {
    expect(
      toWindEntries([
        makeRaw({ source: "IMAP", active: false, proton_speed: 341.52 }),
        makeRaw({ source: "SOLAR1", active: true, proton_speed: 400 }),
        makeRaw({ source: "ACE", active: true, proton_speed: 380 }),
      ]),
    ).toEqual([
      {
        time: "2026-12-19T17:13:10",
        speed: 400,
        density: 5,
        temperature: 100000,
      },
      {
        time: "2026-12-19T17:13:10",
        speed: 380,
        density: 5,
        temperature: 100000,
      },
    ]);
  });
  it("empty wind list", () => {
    expect(toWindEntries([])).toEqual([]);
  });
});

function makeMagRaw(overrides: Partial<MagRaw> = {}): MagRaw {
  return {
    time_tag: "2026-12-19T19:30:00",
    active: true,
    source: "SOLAR1",
    bz_gsm: 3.32,
    bt: 6.27,
    ...overrides,
  };
}

describe("toMagEntries", () => {
  it("keeps only readings from the active spacecraft", () => {
    expect(
      toMagEntries([
        makeMagRaw({ source: "IMAP", active: false, bz_gsm: 1 }),
        makeMagRaw(),
        makeMagRaw({ source: "ACE", active: false, bz_gsm: 2 }),
      ]),
    ).toEqual([{ time: "2026-12-19T19:30:00", bz: 3.32, bt: 6.27 }]);
  });

  it("maps bz_gsm to bz and bt to bt", () => {
    expect(toMagEntries([makeMagRaw({ bz_gsm: 1.5, bt: 7.5 })])).toEqual([
      { time: "2026-12-19T19:30:00", bz: 1.5, bt: 7.5 },
    ]);
  });

  it("keeps a southward (negative) Bz unchanged", () => {
    expect(toMagEntries([makeMagRaw({ bz_gsm: -4.9 })])).toEqual([
      { time: "2026-12-19T19:30:00", bz: -4.9, bt: 6.27 },
    ]);
  });

  it("returns an empty list when no spacecraft is active", () => {
    expect(
      toMagEntries([
        makeMagRaw({ active: false }),
        makeMagRaw({ active: false }),
      ]),
    ).toEqual([]);
  });

  it("returns an empty list for an empty input", () => {
    expect(toMagEntries([])).toEqual([]);
  });
});
