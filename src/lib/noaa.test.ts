import { describe, expect, it } from "vitest";
import { toKpEntries, toWindEntries, type WindRaw } from "./noaa";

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
