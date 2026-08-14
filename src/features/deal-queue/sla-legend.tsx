const bands = [
  { label: "< 24h", dotClass: "bg-status-good" },
  { label: "24-48h", dotClass: "bg-status-warning" },
  { label: "> 48h", dotClass: "bg-status-critical" },
] as const;

/** Explains the colored SLA dot shown per row in the application table. */
export function SlaLegend() {
  return (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
      <span className="font-medium text-foreground">SLA Indicator:</span>
      {bands.map((band) => (
        <span key={band.label} className="flex items-center gap-1.5">
          <span className={`h-2 w-2 rounded-full ${band.dotClass}`} />
          {band.label}
        </span>
      ))}
    </div>
  );
}
