import { DISCLAIMER } from "@/lib/copy";

export function Disclaimer({ compact = false }: { compact?: boolean }) {
  return (
    <aside className="disclaimer" role="note">
      <strong>{compact ? "Your score, not a training plan." : "Not medical advice and not a training plan."}</strong>
      {compact ? null : <p>{DISCLAIMER}</p>}
    </aside>
  );
}
