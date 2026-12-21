// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { XrayPanel } from "./XrayPanel";

afterEach(cleanup);

describe("XrayPanel", () => {
  it("shows a loading message", () => {
    render(<XrayPanel state={{ status: "loading" }} />);

    expect(screen.getByRole("status").textContent).toBe(
      "Loading X-ray flux...",
    );
  });

  it("shows the error message", () => {
    render(<XrayPanel state={{ status: "error", message: "boom" }} />);

    expect(screen.getByRole("alert").textContent).toBe(
      "X-ray flux unavailable: boom",
    );
  });

  it("shows a note when there is no data", () => {
    render(<XrayPanel state={{ status: "success", data: undefined }} />);

    expect(screen.getByRole("status").textContent).toBe(
      "No X-ray data available.",
    );
  });

  it("shows flare class, flux and time of the latest reading", () => {
    render(
      <XrayPanel
        state={{
          status: "success",
          data: { time: "2026-12-21T10:47:00", flux: 1.40944152349221e-7 },
        }}
      />,
    );

    expect(screen.getByText("B1.4")).toBeTruthy();
    expect(screen.getByText("1.4e-7")).toBeTruthy();
    expect(screen.getByText("W/m²")).toBeTruthy();
    expect(screen.getByText("2026-12-21 10:47 UTC")).toBeTruthy();
  });

  it("marks the time as UTC for machines", () => {
    const { container } = render(
      <XrayPanel
        state={{
          status: "success",
          data: { time: "2026-12-21T10:47:00", flux: 1.4e-7 },
        }}
      />,
    );

    expect(container.querySelector("time")?.getAttribute("datetime")).toBe(
      "2026-12-21T10:47:00Z",
    );
  });

  it("shows n/a when the flux has no valid class", () => {
    render(
      <XrayPanel
        state={{
          status: "success",
          data: { time: "2026-12-21T10:47:00", flux: 0 },
        }}
      />,
    );

    expect(screen.getByText("n/a")).toBeTruthy();
  });
});
