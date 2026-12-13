import type { KpEntry } from "./kp";

export type KpState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "success"; entries: KpEntry[] };
