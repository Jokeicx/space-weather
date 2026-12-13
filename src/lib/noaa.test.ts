import { describe, expect, it } from "vitest";
import { toKpEntries } from "./noaa";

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
