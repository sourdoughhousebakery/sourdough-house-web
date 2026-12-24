import type { BakeDropStatus } from "@/lib/hotplate/bake-status";

export function BakeScheduleStatus({
  status,
  fallback
}: {
  status: BakeDropStatus;
  fallback: string;
}) {
  if (status.scheduleLines?.length) {
    return (
      <div className="grid gap-1 text-sm leading-6 text-ink-muted">
        {status.scheduleLines.map((line) => (
          <p key={line.label}>
            <strong className="font-bold text-espresso">{line.label}</strong> {line.text}
          </p>
        ))}
      </div>
    );
  }

  return <p className="text-sm leading-6 text-ink-muted">{fallback}</p>;
}
