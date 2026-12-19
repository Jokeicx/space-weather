import "./WindPanel.css";
import { formatUTC } from "./lib/format";
import type { WindState } from "./lib/windState";

type WindPanelProps = {
  state: WindState;
};

export function WindPanel({ state }: WindPanelProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className="wind-note">
        Loading solar wind...
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="wind-note">
        Solar wind unavailable: {state.message}
      </p>
    );
  }
  if (state.entry === undefined) {
    return (
      <p role="status" className="wind-note">
        No active solar wind data.
      </p>
    );
  }

  const { time, speed, density, temperature } = state.entry;

  return (
    <section className="wind">
      <h2 className="section-title">Solar wind</h2>
      <p className="wind-label">
        Latest reading · <time dateTime={`${time}Z`}>{formatUTC(time)}</time>
      </p>
      <dl className="wind-grid">
        <div className="wind-item">
          <dt>Speed</dt>
          <dd>
            <span className="wind-value">{speed.toFixed(0)}</span>{" "}
            <span className="wind-unit">km/s</span>
          </dd>
        </div>
        <div className="wind-item">
          <dt>Density</dt>
          <dd>
            <span className="wind-value">{density.toFixed(1)}</span>{" "}
            <span className="wind-unit">cm⁻³</span>
          </dd>
        </div>
        <div className="wind-item">
          <dt>Temperature</dt>
          <dd>
            <span className="wind-value">
              {temperature.toLocaleString("en-US")}
            </span>{" "}
            <span className="wind-unit">K</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
