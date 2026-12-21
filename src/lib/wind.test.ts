import { describe, expect, it } from "vitest";
import { type WindEntry } from "./wind";
import { newestByTime } from "./newest";

function makeWind(overrides: Partial<WindEntry> = {}): WindEntry {
  return {
    time: "2026-12-19T10:00:00",
    speed: 400,
    density: 5,
    temperature: 100000,
    ...overrides,
  };
}

describe("newestWind", () => {
  it("returns undefined for an empty list", () => {
    expect(newestByTime([])).toBeUndefined();
  });

  it("returns the only entry of a single-entry list", () => {
    const only = makeWind({ speed: 350 });

    expect(newestByTime([only])).toEqual(only);
  });

  it("finds the newest entry regardless of its position", () => {
    const oldest = makeWind({ time: "2026-12-19T08:00:00", speed: 300 });
    const newest = makeWind({ time: "2026-12-19T12:00:00", speed: 500 });
    const middle = makeWind({ time: "2026-12-19T10:00:00", speed: 400 });

    expect(newestByTime([oldest, newest, middle])).toEqual(newest);
  });
  it("does not change the order of the input list", () => {
    const oldest = makeWind({ time: "2026-12-19T08:00:00" });
    const newest = makeWind({ time: "2026-12-19T12:00:00" });
    const list = [oldest, newest];

    newestByTime(list);

    expect(list).toEqual([oldest, newest]);
  });
});
