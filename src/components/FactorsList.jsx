export default function FactorsList({ factors }) {
  const maxAbs = Math.max(...factors.map((f) => Math.abs(f.impact)), 0.0001);

  return (
    <div className="space-y-3">
      {factors.map((f, i) => {
        const isRisk = f.direction === "increases_churn_risk";
        const width = Math.max(8, (Math.abs(f.impact) / maxAbs) * 100);
        return (
          <div key={i}>
            <div className="flex justify-between text-xs mb-1">
              <span className="text-fog">{f.feature}</span>
              <span className={isRisk ? "text-risk" : "text-signal"}>
                {isRisk ? "▲ risk" : "▼ retains"}
              </span>
            </div>
            <div className="h-1.5 w-full bg-panel-2 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${width}%`,
                  background: isRisk ? "var(--color-risk)" : "var(--color-signal)",
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
