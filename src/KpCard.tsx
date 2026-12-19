import "./KpCard.css";
import { formatUTC } from "./lib/format";
import { barPercent, levelLabels, stormLevel } from "./lib/kp";

type KpCardProps = {
  time: string;
  kp: number;
};

export function KpCard({ time, kp }: KpCardProps) {
  const level = stormLevel(kp);
  const label = formatUTC(time);

  return (
    <li className="kp-row" data-level={level}>
      <span className="kp-value">{kp.toFixed(1)}</span>
      <span className="kp-level">{levelLabels[level]}</span>
      <time className="kp-time" dateTime={`${time}Z`}>
        {label}
      </time>
      <span className="kp-bar" aria-hidden="true">
        <span style={{ width: `${barPercent(kp)}%` }} />
      </span>
    </li>
  );
}
