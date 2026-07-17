// Signature visual: churn risk expressed as telecom "signal bars" —
// full, steady bars = a retained customer; a dropping, red signal =
// a customer about to disconnect. Ties the visualization directly to
// the subject matter (telecom churn) instead of a generic gauge.
export default function SignalGauge({ probability, riskLevel }) {
  const barsLit = Math.max(1, Math.round(probability * 4));
  const isRisk = riskLevel !== "Low";
  const color = riskLevel === "High" ? "var(--color-risk)" : riskLevel === "Medium" ? "var(--color-amber)" : "var(--color-signal)";

  return (
    <div className="flex items-center gap-5">
      <div className="signal-bars">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              background: i < barsLit ? color : "var(--color-line)",
              opacity: i < barsLit ? 1 : 0.5,
            }}
          />
        ))}
      </div>
      <div>
        <div className="font-mono-data text-3xl font-semibold" style={{ color }}>
          {(probability * 100).toFixed(1)}%
        </div>
        <div className="text-xs uppercase tracking-widest text-mist mt-0.5">
          {riskLevel} churn risk
        </div>
      </div>
    </div>
  );
}
