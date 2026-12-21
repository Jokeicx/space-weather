import { describe, expect, it } from "vitest";
import { type MagEntry } from "./mag";
import { newestByTime } from "./newest";

function makeMag(overrides: Partial<MagEntry> = {}): MagEntry {
  return {
    time: "2026-12-19T10:00:00",
    bz: 1,
    bt: 5,
    ...overrides,
  };
}

describe("newestMag", () => {
  it("returns undefined for an empty list", () => {
    expect(newestByTime([])).toBeUndefined();
  });

  it("returns the only entry of a single-entry list", () => {
    const only = makeMag({ bz: -2 });

    expect(newestByTime([only])).toEqual(only);
  });

  it("finds the newest entry regardless of its position", () => {
    const oldest = makeMag({ time: "2026-12-19T08:00:00", bz: -1 });
    const newest = makeMag({ time: "2026-12-19T12:00:00", bz: -5 });
    const middle = makeMag({ time: "2026-12-19T10:00:00", bz: 2 });

    expect(newestByTime([oldest, newest, middle])).toEqual(newest);
  });

  it("does not change the order of the input list", () => {
    const oldest = makeMag({ time: "2026-12-19T08:00:00" });
    const newest = makeMag({ time: "2026-12-19T12:00:00" });
    const list = [oldest, newest];

    newestByTime(list);

    expect(list).toEqual([oldest, newest]);
  });
});
