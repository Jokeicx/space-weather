import type { WindEntry } from "./wind";

export type WindState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; entry: WindEntry | undefined };
