import { describe, it, expect } from "vitest";
import {
  stormLevel,
  maxKp,
  groupByDay,
  type KpEntry,
  barPercent,
} from "./kp";
import { newestByTime } from "./newest";

describe("stormLevel", () => {
  it("Returns 'quiet' at Kp 0", () => {
    expect(stormLevel(0)).toBe("quiet");
  });
  it("Returns 'quiet' at Kp 3.99", () => {
    expect(stormLevel(3.99)).toBe("quiet");
  });
  it("Returns 'unsettled' at Kp 4", () => {
    expect(stormLevel(4)).toBe("unsettled");
  });
  it("Returns 'unsettled' at Kp 4.99", () => {
    expect(stormLevel(4.99)).toBe("unsettled");
  });
  it("Returns 'g1' at Kp 5", () => {
    expect(stormLevel(5)).toBe("g1");
  });
  it("Returns 'g1' at Kp 5.99", () => {
    expect(stormLevel(5.99)).toBe("g1");
  });
  it("Returns 'g2plus' at Kp 6", () => {
    expect(stormLevel(6)).toBe("g2plus");
  });
  it("Returns 'g2plus' at Kp 9", () => {
    expect(stormLevel(9)).toBe("g2plus");
  });
});

describe("maxKp", () => {
  it("Returns Kp 5.33 entry", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T00:00", kp: 2.33 },
      { time: "2026-11-20T03:00", kp: 3 },
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-21T03:00", kp: 4 },
    ];
    expect(maxKp(data)).toEqual({ time: "2026-11-20T06:00", kp: 5.33 });
  });
  it("Returns undefined", () => {
    expect(maxKp([])).toBeUndefined();
  });
});

describe("groupByDay", () => {
  it("Return two keys from test data", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T00:00", kp: 2.33 },
      { time: "2026-11-20T03:00", kp: 3 },
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-21T03:00", kp: 4 },
    ];
    expect(Object.keys(groupByDay(data))).toEqual(["2026-11-20", "2026-11-21"]);
  });
  it("Return length of 3 at 2026-11-20 from test data", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T00:00", kp: 2.33 },
      { time: "2026-11-20T03:00", kp: 3 },
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-21T03:00", kp: 4 },
    ];
    expect(groupByDay(data)["2026-11-20"]).toHaveLength(3);
  });
  it("Return length of 2 at 2026-11-21 from test data", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T00:00", kp: 2.33 },
      { time: "2026-11-20T03:00", kp: 3 },
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-21T03:00", kp: 4 },
    ];
    expect(groupByDay(data)["2026-11-21"]).toHaveLength(2);
  });
  it("Return empty object", () => {
    expect(groupByDay([])).toEqual({});
  });
});

describe("newestFirst", () => {
  it("Sort raw list", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-20T00:00", kp: 2.33 },
    ];

    const sortedData: KpEntry[] = [
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-20T00:00", kp: 2.33 },
    ];
    expect(newestByTime(data)).toEqual(sortedData);
  });
  it("Input is unmodified", () => {
    const data: KpEntry[] = [
      { time: "2026-11-20T06:00", kp: 5.33 },
      { time: "2026-11-21T00:00", kp: 1.67 },
      { time: "2026-11-20T00:00", kp: 2.33 },
    ];

    const dataCopy = structuredClone(data);
    newestByTime(data);
    expect(data).toEqual(dataCopy);
  });
});

describe("barPercent", () => {
  it("Kp 0 returns 0", () => {
    expect(barPercent(0)).toEqual(0);
  });
  it("Kp 4.5 returns 50", () => {
    expect(barPercent(4.5)).toEqual(50);
  });
  it("Kp 9 returns 100", () => {
    expect(barPercent(9)).toEqual(100);
  });
  it("Kp >9 returns 100", () => {
    expect(barPercent(10)).toEqual(100);
  });
  it("Kp <0 returns 0", () => {
    expect(barPercent(-1)).toEqual(0);
  });
});
