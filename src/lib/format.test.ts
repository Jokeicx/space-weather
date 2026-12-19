import { describe, expect, it } from "vitest";
import { formatUTC } from "./format";

describe("formatUTC", () => {
  it("NOAA-timestamp", () => {
    expect(formatUTC("2026-12-18T09:00:00")).toEqual("2026-12-18 09:00 UTC");
  });
  it("Replace seconds", () => {
    expect(formatUTC("2026-12-18T09:30:45")).toEqual("2026-12-18 09:30 UTC");
  });
  it("Midnight", () => {
    expect(formatUTC("2026-11-20T00:00:00")).toEqual("2026-11-20 00:00 UTC");
  });
});
