import { describe, expect, it } from "vitest";
import { groupBy } from "./groupBy";

describe("groupBy", () => {
  it("Test with numbers", () => {
    expect(
      groupBy([1, 2, 3, 4], (n) => (n % 2 === 0 ? "even" : "uneven")),
    ).toEqual({ even: [2, 4], uneven: [1, 3] });
  });
});
