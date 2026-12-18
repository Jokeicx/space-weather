import "./KpCard.css";
import { levelLabels, stormLevel } from "./lib/kp";

type KpCardProps = {
  time: string;
  kp: number;
};

export function KpCard({ time, kp }: KpCardProps) {
  const level = stormLevel(kp);
  const label = `${time.replace("T", " ").slice(0, 16)} UTC`;

  return (
    <li className="kp-row" data-level={level}>
      <span className="kp-value">{kp.toFixed(1)}</span>
      <span className="kp-level">{levelLabels[level]}</span>
      <time className="kp-time" dateTime={`${time}Z`}>
        {label}
      </time>
      <span className="kp-bar" aria-hidden="true">
        <span style={{ width: `${(kp / 9) * 100}%` }} />
      </span>
    </li>
  );
}
