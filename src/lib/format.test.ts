import { describe, expect, it } from "vitest";
import { formatSigned, formatUTC } from "./format";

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

describe("formatSigned", () => {
  it("adds a plus sign to positive values", () => {
    expect(formatSigned(1.24)).toBe("+1.2");
  });

  it("keeps the minus sign of negative values", () => {
    expect(formatSigned(-1.24)).toBe("-1.2");
  });

  it("shows zero without a sign", () => {
    expect(formatSigned(0)).toBe("0.0");
  });

  it("shows negative zero without a sign", () => {
    expect(formatSigned(-0)).toBe("0.0");
  });

  it("shows a small positive value that rounds to zero without a sign", () => {
    expect(formatSigned(0.04)).toBe("0.0");
  });

  it("shows a small negative value that rounds to zero without a sign", () => {
    expect(formatSigned(-0.04)).toBe("0.0");
  });

  it("keeps the minus sign when a negative value rounds away from zero", () => {
    expect(formatSigned(-0.05)).toBe("-0.1");
  });

  it("supports zero digits", () => {
    expect(formatSigned(2.5, 0)).toBe("+3");
  });

  it("shows zero digits without a sign when the value rounds to zero", () => {
    expect(formatSigned(-0.4, 0)).toBe("0");
  });

  it("pads to the requested number of digits", () => {
    expect(formatSigned(3, 2)).toBe("+3.00");
  });
});
