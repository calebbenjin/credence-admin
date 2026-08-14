/**
 * One label/value row for a read-only detail card — label left (muted),
 * value right (medium weight), hairline divider between rows. Shared across
 * detail workspaces (Deal Review, and future KYB/Trade Monitoring detail
 * screens) so every "summary card" in the app looks the same.
 */
export function DetailField({
  label,
  value,
  bordered = true,
}: {
  label: string;
  value: string;
  bordered?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between py-3 text-sm ${bordered ? "border-b border-border" : ""}`}>
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-foreground">{value}</span>
    </div>
  );
}
