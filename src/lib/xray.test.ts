import { describe, expect, it } from "vitest";
import { flareClass } from "./xray";

describe("flareClass", () => {
  it.each([
    { flux: 1.4e-7, expected: "B1.4" },
    { flux: 2.4e-6, expected: "C2.4" },
    { flux: 5.5e-5, expected: "M5.5" },
    { flux: 2.8e-3, expected: "X28.0" },
    { flux: 2.78e-9, expected: "A0.3" },
  ])("classifies $flux as $expected", ({ flux, expected }) => {
    expect(flareClass(flux)).toBe(expected);
  });

  it.each([
    { flux: 1e-8, expected: "A1.0" },
    { flux: 1e-7, expected: "B1.0" },
    { flux: 1e-6, expected: "C1.0" },
    { flux: 1e-5, expected: "M1.0" },
    { flux: 1e-4, expected: "X1.0" },
  ])("starts a class exactly at $flux", ({ flux, expected }) => {
    expect(flareClass(flux)).toBe(expected);
  });

  it.each([
    { flux: 9.99e-8, expected: "B1.0" },
    { flux: 9.99e-7, expected: "C1.0" },
    { flux: 9.99e-6, expected: "M1.0" },
    { flux: 9.99e-5, expected: "X1.0" },
  ])("rolls $flux over to the next class", ({ flux, expected }) => {
    expect(flareClass(flux)).toBe(expected);
  });

  it("does not roll over when the value stays below 10 after rounding", () => {
    expect(flareClass(9.94e-6)).toBe("C9.9");
  });

  it.each([0, -1e-7, Number.NaN, Number.POSITIVE_INFINITY])(
    "returns undefined for the invalid value %s",
    (flux) => {
      expect(flareClass(flux)).toBeUndefined();
    },
  );
});
