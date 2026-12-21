import "./Panel.css";
import { formatUTC } from "./lib/format";
import type { LoadState } from "./lib/loadState";
import { flareClass } from "./lib/xray";
import type { XrayEntry } from "./lib/xray";

type XrayPanelProps = {
  state: LoadState<XrayEntry | undefined>;
};

export function XrayPanel({ state }: XrayPanelProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className="panel-note">
        Loading X-ray flux...
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="panel-note">
        X-ray flux unavailable: {state.message}
      </p>
    );
  }
  if (state.data === undefined) {
    return (
      <p role="status" className="panel-note">
        No X-ray data available.
      </p>
    );
  }

  const { time, flux } = state.data;

  return (
    <section className="panel">
      <h2 className="section-title">X-ray flux</h2>
      <p className="panel-label">
        Latest reading · <time dateTime={`${time}Z`}>{formatUTC(time)}</time>
      </p>
      <dl className="panel-grid">
        <div className="panel-item">
          <dt>Flare class</dt>
          <dd>
            <span className="panel-value">{flareClass(flux) ?? "n/a"}</span>
          </dd>
        </div>
        <div className="panel-item">
          <dt>Flux, 0.1–0.8 nm</dt>
          <dd>
            <span className="panel-value">{flux.toExponential(1)}</span>{" "}
            <span className="panel-unit">W/m²</span>
          </dd>
        </div>
      </dl>
      <p className="panel-hint">
        Flare classes A, B, C, M and X each mark a tenfold increase in X-ray
        flux.
      </p>
    </section>
  );
}
