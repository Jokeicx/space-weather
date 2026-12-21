// @vitest-environment jsdom
import { act, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLoad } from "./useLoad";

afterEach(() => {
  vi.restoreAllMocks();
});

describe("useLoad", () => {
  it("starts in the loading state", () => {
    const load = () => new Promise<number>(() => {});

    const { result } = renderHook(() => useLoad(load));

    expect(result.current).toEqual({ status: "loading" });
  });

  it("returns the data on success", async () => {
    const load = () => Promise.resolve(42);

    const { result } = renderHook(() => useLoad(load));

    await waitFor(() =>
      expect(result.current).toEqual({ status: "success", data: 42 }),
    );
  });

  it("returns the error message on failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const load = () => Promise.reject(new Error("boom"));

    const { result } = renderHook(() => useLoad(load));

    await waitFor(() =>
      expect(result.current).toEqual({ status: "error", message: "boom" }),
    );
  });

  it("uses a fallback message for non-Error rejections", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const load = () => Promise.reject("boom");

    const { result } = renderHook(() => useLoad(load));

    await waitFor(() =>
      expect(result.current).toEqual({
        status: "error",
        message: "Unknown error",
      }),
    );
  });

  it("ignores a stale result after the load function changed", async () => {
    let resolveFirst: (value: string) => void = () => {};
    const first = () =>
      new Promise<string>((resolve) => {
        resolveFirst = resolve;
      });
    const second = () => Promise.resolve("second");

    const { result, rerender } = renderHook(({ load }) => useLoad(load), {
      initialProps: { load: first },
    });
    rerender({ load: second });

    await waitFor(() =>
      expect(result.current).toEqual({ status: "success", data: "second" }),
    );

    await act(async () => {
      resolveFirst("first");
    });

    expect(result.current).toEqual({ status: "success", data: "second" });
  });
});
