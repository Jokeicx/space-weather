import { useEffect, useState } from "react";
import type { LoadState } from "./lib/loadState";

// `load` must have a stable identity (e.g. a module-level function),
// otherwise the effect runs again on every render.
export function useLoad<T>(load: () => Promise<T>): LoadState<T> {
  const [state, setState] = useState<LoadState<T>>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    load().then(
      (data) => {
        if (!cancelled) {
          setState({ status: "success", data });
        }
      },
      (error: unknown) => {
        if (cancelled) {
          return;
        }
        const message =
          error instanceof Error ? error.message : "Unknown error";
        setState({ status: "error", message });
        console.error(`Error: ${message}`);
      },
    );

    return () => {
      cancelled = true;
    };
  }, [load]);

  return state;
}
