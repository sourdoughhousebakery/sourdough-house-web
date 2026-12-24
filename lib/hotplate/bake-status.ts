import type { HotplateSchedule } from "./schedule";

export type BakeDropKind = "open" | "closing-soon" | "closed";

export type BakeDropStatus = {
  kind: BakeDropKind;
  heroLine: string;
  menuLine: string;
  pickupDateLabel: string | null;
  ordersOpen: boolean;
};

const CLOSED_HERO = "Double Oak, TX · Bi-weekly Saturday porch pickups · Next bake date announced soon";
const CLOSED_MENU = "Next bi-weekly drop opens soon · Join the Bake Drop List for email reminders";

function dateLabel(stamp: number, zone: string) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    weekday: "short",
    month: "short",
    day: "numeric"
  }).format(stamp);
}

function weekdayLabel(stamp: number, zone: string) {
  return new Intl.DateTimeFormat("en-US", { timeZone: zone, weekday: "short" }).format(stamp);
}

function hourLabel(stamp: number, zone: string) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).formatToParts(stamp);
  const hour = parts.find((part) => part.type === "hour")?.value ?? "";
  const minute = parts.find((part) => part.type === "minute")?.value ?? "00";
  const dayPeriod = (parts.find((part) => part.type === "dayPeriod")?.value ?? "").toUpperCase();
  return minute === "00" ? `${hour} ${dayPeriod}` : `${hour}:${minute} ${dayPeriod}`;
}

function localHour(stamp: number, zone: string) {
  return Number(
    new Intl.DateTimeFormat("en-US", { timeZone: zone, hour: "numeric", hourCycle: "h23" }).format(stamp)
  );
}

function sameLocalDay(a: number, b: number, zone: string) {
  const format = new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" });
  return format.format(a) === format.format(b);
}

export function formatBakeDropStatus(
  schedule: HotplateSchedule | null | undefined,
  options: { live?: boolean; now?: number } = {}
): BakeDropStatus {
  const now = options.now ?? Date.now();
  const live = options.live ?? Boolean(schedule);
  const closed: BakeDropStatus = {
    kind: "closed",
    heroLine: CLOSED_HERO,
    menuLine: CLOSED_MENU,
    pickupDateLabel: null,
    ordersOpen: false
  };

  if (!live || !schedule) return closed;

  const windows = schedule.pickupWindows.filter((window) => window.endAt > now).sort((a, b) => a.startAt - b.startAt);
  const first = windows[0];
  const pickupDateLabel = first ? dateLabel(first.startAt, first.timeZone) : null;
  const closeAt = schedule.orderClosesAt;
  const closeZone = schedule.orderTimeZone ?? first?.timeZone ?? null;
  const ordersClosed = closeAt !== null && closeAt <= now;

  if (!pickupDateLabel || ordersClosed) return closed;

  const closeWeekday = closeAt !== null && closeZone ? weekdayLabel(closeAt, closeZone) : "Thu";
  const closeHour = closeAt !== null && closeZone ? hourLabel(closeAt, closeZone) : "7 PM";
  const closingSoon =
    closeAt !== null &&
    closeZone !== null &&
    closeAt > now &&
    sameLocalDay(closeAt, now, closeZone) &&
    localHour(now, closeZone) >= 12;

  if (closingSoon) {
    return {
      kind: "closing-soon",
      heroLine: `Double Oak, TX · Last call! Pre-orders close tonight at ${closeHour} · ${pickupDateLabel} pickup`,
      menuLine: `Last call! Pre-orders close tonight at ${closeHour} · ${pickupDateLabel} pickup`,
      pickupDateLabel,
      ordersOpen: true
    };
  }

  return {
    kind: "open",
    heroLine: `Double Oak, TX · Next Porch Pickup: ${pickupDateLabel} · Pre-orders close ${closeWeekday} ${closeHour}`,
    menuLine: `Next Porch Pickup: ${pickupDateLabel} · Orders close ${closeWeekday} ${closeHour}`,
    pickupDateLabel,
    ordersOpen: true
  };
}
