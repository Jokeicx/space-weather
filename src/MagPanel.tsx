import "./Panel.css";
import { formatSigned, formatUTC } from "./lib/format";
import type { LoadState } from "./lib/loadState";
import type { MagEntry } from "./lib/mag";

type MagPanelProps = {
  state: LoadState<MagEntry | undefined>;
};

export function MagPanel({ state }: MagPanelProps) {
  if (state.status === "loading") {
    return (
      <p role="status" className="panel-note">
        Loading magnetic field...
      </p>
    );
  }
  if (state.status === "error") {
    return (
      <p role="alert" className="panel-note">
        Magnetic field unavailable: {state.message}
      </p>
    );
  }
  if (state.data === undefined) {
    return (
      <p role="status" className="panel-note">
        No active magnetic field data.
      </p>
    );
  }

  const { time, bz, bt } = state.data;

  return (
    <section className="panel">
      <h2 className="section-title">Magnetic field</h2>
      <p className="panel-label">
        Latest reading · <time dateTime={`${time}Z`}>{formatUTC(time)}</time>
      </p>
      <dl className="panel-grid">
        <div className="panel-item">
          <dt>Bz (GSM)</dt>
          <dd>
            <span className="panel-value">{formatSigned(bz)}</span>{" "}
            <span className="panel-unit">nT</span>
          </dd>
        </div>
        <div className="panel-item">
          <dt>Bt</dt>
          <dd>
            <span className="panel-value">{bt.toFixed(1)}</span>{" "}
            <span className="panel-unit">nT</span>
          </dd>
        </div>
      </dl>
      <p className="panel-hint">
        A sustained negative Bz (field pointing south) is the condition most
        favorable to geomagnetic storms.
      </p>
    </section>
  );
}
