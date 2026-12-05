import { bandLabel } from "@/lib/copy";

export function EffortMeter({ effort }: { effort: number }) {
  return (
    <div>
      <div className="ticks" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => {
          const value = index + 1;
          const on = value <= effort;
          const hot = on && value >= 9;
          return (
            <span key={value} className={`tick${on ? " on" : ""}${hot ? " hot" : ""}`}>
              {value}
            </span>
          );
        })}
      </div>
      <p className="muted" style={{ marginBottom: 0 }}>
        {effort}/10 · {bandLabel(effort)}
      </p>
    </div>
  );
}
