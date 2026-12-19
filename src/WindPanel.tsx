import "./Panel.css";
import { formatUTC } from "./lib/format";
import type { WindState } from "./lib/windState";

type WindPanelProps = {
  state: WindState;
};

export function WindPanel({ state }: WindPanelProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className="panel-note">
        Loading solar wind...
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="panel-note">
        Solar wind unavailable: {state.message}
      </p>
    );
  }
  if (state.entry === undefined) {
    return (
      <p role="status" className="panel-note">
        No active solar wind data.
      </p>
    );
  }

  const { time, speed, density, temperature } = state.entry;

  return (
    <section className="panel">
      <h2 className="section-title">Solar wind</h2>
      <p className="panel-label">
        Latest reading · <time dateTime={`${time}Z`}>{formatUTC(time)}</time>
      </p>
      <dl className="panel-grid">
        <div className="panel-item">
          <dt>Speed</dt>
          <dd>
            <span className="panel-value">{speed.toFixed(0)}</span>{" "}
            <span className="panel-unit">km/s</span>
          </dd>
        </div>
        <div className="panel-item">
          <dt>Density</dt>
          <dd>
            <span className="panel-value">{density.toFixed(1)}</span>{" "}
            <span className="panel-unit">cm⁻³</span>
          </dd>
        </div>
        <div className="panel-item">
          <dt>Temperature</dt>
          <dd>
            <span className="panel-value">
              {temperature.toLocaleString("en-US")}
            </span>{" "}
            <span className="panel-unit">K</span>
          </dd>
        </div>
      </dl>
    </section>
  );
}
