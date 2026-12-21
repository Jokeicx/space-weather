import { useState } from "react";
import { KpRow } from "./KpRow";
import { Hero } from "./Hero";
import { WindPanel } from "./WindPanel";
import { MagPanel } from "./MagPanel";
import { XrayPanel } from "./XrayPanel";
import { loadKp, loadMag, loadWind, loadXray } from "./lib/loaders";
import { useLoad } from "./useLoad";

function App() {
  const kp = useLoad(loadKp);
  const wind = useLoad(loadWind);
  const mag = useLoad(loadMag);
  const xray = useLoad(loadXray);
  const [visibleCount, setVisibleCount] = useState(3);

  if (kp.status === "loading") {
    return (
      <main className="page">
        <p role="status">Loading...</p>
      </main>
    );
  }
  if (kp.status === "error") {
    return (
      <main className="page">
        <p role="alert">Error: {kp.message}</p>
      </main>
    );
  }
  if (kp.data.length === 0) {
    return (
      <main className="page">
        <p role="status">No Kp data available.</p>
      </main>
    );
  }

  const [latest, ...rest] = kp.data;

  return (
    <main className="page">
      <header>
        <h1>Space weather</h1>
        <p className="subtitle">
          Planetary Kp index from NOAA SWPC, newest first. Times are UTC. Kp 5
          or higher is a geomagnetic storm.
        </p>
      </header>
      <Hero time={latest.time} kp={latest.kp} />
      <WindPanel state={wind} />
      <MagPanel state={mag} />
      <XrayPanel state={xray} />
      <h2 className="section-title">Earlier Kp readings</h2>
      <ol className="kp-list">
        {rest.slice(0, visibleCount).map((entry) => (
          <KpRow key={entry.time} time={entry.time} kp={entry.kp} />
        ))}
      </ol>
      <button
        className="more"
        disabled={visibleCount >= rest.length}
        onClick={() => setVisibleCount((n) => n + 1)}
      >
        Show more
      </button>
    </main>
  );
}

export default App;
