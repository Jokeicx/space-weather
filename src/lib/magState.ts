import type { MagEntry } from "./mag";

export type MagState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; entry: MagEntry | undefined };
