import { describe, expect, it } from "vitest";
import { newestByTime } from "./newest";

type Sample = {
  time: string;
  label: string;
};

function makeSample(overrides: Partial<Sample> = {}): Sample {
  return {
    time: "2026-12-19T10:00:00",
    label: "sample",
    ...overrides,
  };
}

describe("newestByTime", () => {
  it("returns undefined for an empty list", () => {
    expect(newestByTime<Sample>([])).toBeUndefined();
  });

  it("returns the only entry of a single-entry list", () => {
    const only = makeSample({ label: "only" });

    expect(newestByTime([only])).toBe(only);
  });

  it("finds the newest entry regardless of its position", () => {
    const oldest = makeSample({ time: "2026-12-19T08:00:00", label: "oldest" });
    const newest = makeSample({ time: "2026-12-19T12:00:00", label: "newest" });
    const middle = makeSample({ time: "2026-12-19T10:00:00", label: "middle" });

    expect(newestByTime([oldest, newest, middle])).toBe(newest);
    expect(newestByTime([newest, middle, oldest])).toBe(newest);
    expect(newestByTime([oldest, middle, newest])).toBe(newest);
  });

  it("does not change the order of the input list", () => {
    const oldest = makeSample({ time: "2026-12-19T08:00:00" });
    const newest = makeSample({ time: "2026-12-19T12:00:00" });
    const list = [oldest, newest];

    newestByTime(list);

    expect(list).toEqual([oldest, newest]);
  });

  it("returns the original object, not a copy", () => {
    const a = makeSample({ time: "2026-12-19T08:00:00" });
    const b = makeSample({ time: "2026-12-19T09:00:00" });

    expect(newestByTime([a, b])).toBe(b);
  });
});
