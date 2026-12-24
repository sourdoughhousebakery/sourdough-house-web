import type { BakeDropStatus } from "@/lib/hotplate/bake-status";

function ScheduleText({ text }: { text: string }) {
  const parts = text.split(" · ");
  return (
    <>
      {parts.map((part, index) => (
        <span key={`${part}-${index}`}>
          {index > 0 ? " · " : null}
          <span className="whitespace-nowrap">{part}</span>
        </span>
      ))}
    </>
  );
}

export function BakeScheduleStatus({
  status,
  fallback,
  showLiveDot = false
}: {
  status: BakeDropStatus;
  fallback: string;
  showLiveDot?: boolean;
}) {
  const liveDot =
    showLiveDot && status.ordersOpen ? (
      <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-sage" aria-hidden />
    ) : null;

  if (status.scheduleLines?.length) {
    return (
      <div className="flex items-start gap-2">
        {liveDot}
        <div className="grid gap-1 text-sm leading-6 text-ink-muted">
          {status.scheduleLines.map((line) => (
            <p key={line.label}>
              <strong className="font-bold text-espresso">{line.label}</strong> <ScheduleText text={line.text} />
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2">
      {liveDot}
      <p className="text-sm leading-6 text-ink-muted">
        <ScheduleText text={fallback} />
      </p>
    </div>
  );
}
