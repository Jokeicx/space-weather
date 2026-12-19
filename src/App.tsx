import { KpCard } from "./KpCard";
import { Hero } from "./Hero";

import { useState, useEffect } from "react";
import { fetchKp, toKpEntries } from "./lib/noaa";
import type { KpState } from "./lib/kpState";
import { newestFirst } from "./lib/kp";

function App() {
  const [state, setState] = useState<KpState>({ status: "loading" });
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    async function load() {
      try {
        const rawEntries = await fetchKp();
        const convertedEntries = toKpEntries(rawEntries);
        const sortedConvertedEntries = newestFirst(convertedEntries);

        setState({ status: "success", entries: sortedConvertedEntries });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "Unknown error";
        setState({ status: "error", message: errorMessage });
        console.error(`Error: ${errorMessage}`);
      }
    }
    load();
  }, []);

  if (state.status === "loading") {
    return (
      <main className="page">
        <p role="status">Loading...</p>
      </main>
    );
  }
  if (state.status === "error") {
    return (
      <main className="page">
        <p role="alert">Error: {state.message}</p>
      </main>
    );
  }
  if (state.entries.length === 0) {
    return (
      <main className="page">
        <p role="status">No Kp data available.</p>
      </main>
    );
  }

  const [latest, ...rest] = state.entries;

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
      <ol className="kp-list">
        {rest.slice(0, visibleCount).map((entry) => (
          <KpCard key={entry.time} time={entry.time} kp={entry.kp} />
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
