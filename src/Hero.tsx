import "./Hero.css";
import { stormLevel, levelLabels, levelSummaries } from "./lib/kp";
import { formatUTC } from "./lib/format";

type HeroProps = {
  time: string;
  kp: number;
};

export function Hero({ time, kp }: HeroProps) {
  const level = stormLevel(kp);

  return (
    <section className="hero" data-level={level} aria-label="Latest Kp reading">
      <p className="hero-label">
        Latest reading · <time dateTime={`${time}Z`}>{formatUTC(time)}</time>
      </p>
      <div className="hero-body">
        <p className="hero-value">{kp.toFixed(1)}</p>
        <div>
          <p className="hero-level">{levelLabels[level]}</p>
          <p className="hero-summary">{levelSummaries[level]}</p>
        </div>
      </div>
    </section>
  );
}
