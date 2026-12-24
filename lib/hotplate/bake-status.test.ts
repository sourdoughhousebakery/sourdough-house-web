import { describe, expect, it } from "vitest";
import { formatBakeDropStatus, isBakeDropLive } from "./bake-status";
import { parseHotplateSchedule } from "./schedule";

const detail = {
  isPickupEnabled: true,
  orderCutoffType: "Specific Time",
  orderCutoffTime: Date.parse("2027-01-08T01:00:00Z"),
  timeWindows: {
    porch: {
      startTime: Date.parse("2027-01-09T15:00:00Z"),
      endTime: Date.parse("2027-01-09T18:00:00Z"),
      isDelivery: false,
      timeZone: "America/Chicago"
    }
  }
};

describe("formatBakeDropStatus", () => {
  it("formats an open drop from the live Hotplate schedule", () => {
    const status = formatBakeDropStatus(parseHotplateSchedule(detail), {
      live: true,
      now: Date.parse("2027-01-05T18:00:00Z")
    });

    expect(status.kind).toBe("open");
    expect(status.state).toBe("open");
    expect(status.ordersOpen).toBe(true);
    expect(status.menuLine).toBe("Next Porch Pickup: Sat, Jan 9 · Orders close Thu 7 PM");
    expect(status.heroLine).toContain("Next Porch Pickup: Sat, Jan 9");
    expect(status.ordersOpen).toBe(true);
  });

  it("uses last-call copy on Thursday afternoon before orders close", () => {
    const status = formatBakeDropStatus(parseHotplateSchedule(detail), {
      live: true,
      now: Date.parse("2027-01-07T20:00:00Z")
    });

    expect(status.kind).toBe("closing-soon");
    expect(isBakeDropLive(status)).toBe(true);
    expect(status.heroLine).toContain("Last call! Pre-orders close tonight at 7 PM");
    expect(status.heroLine).toContain("Sat, Jan 9 pickup");
  });

  it("shows the confirmed January 9 bake while that pickup window is still ahead", () => {
    const upcoming = formatBakeDropStatus(null, {
      live: false,
      now: Date.parse("2026-12-24T18:00:00Z")
    });

    expect(upcoming).toEqual({
      kind: "closed",
      state: "closed",
      heroLine: "Next Porch Pickup: Sat, Jan 9 · 9 AM–12 PM CST · Pre-orders: Open Wed, Dec 30 at 9 AM · Close Thu, Jan 7 at 6 PM CST",
      menuLine: "Next Porch Pickup: Sat, Jan 9 · 9 AM–12 PM CST · Pre-orders: Open Wed, Dec 30 at 9 AM · Close Thu, Jan 7 at 6 PM CST",
      pickupDateLabel: "Sat, Jan 9, 2027",
      statusSubline: null,
      scheduleLines: [
        { label: "Next Porch Pickup:", text: "Sat, Jan 9 · 9 AM–12 PM CST" },
        { label: "Pre-orders:", text: "Open Wed, Dec 30 at 9 AM · Close Thu, Jan 7 at 6 PM CST" }
      ],
      ordersOpen: false
    });
    expect(isBakeDropLive(upcoming)).toBe(false);
  });

  it("falls back to generic between-drops copy after the confirmed bake ends", () => {
    const closed = formatBakeDropStatus(null, {
      live: false,
      now: Date.parse("2027-01-09T18:00:00Z")
    });
    expect(closed).toEqual({
      kind: "closed",
      state: "closed",
      heroLine: "Double Oak, TX · Bi-weekly Saturday porch pickups · Next bake date announced soon",
      menuLine: "Next bake drop announced soon",
      pickupDateLabel: null,
      statusSubline: null,
      scheduleLines: null,
      ordersOpen: false
    });
    expect(isBakeDropLive(closed)).toBe(false);
  });
});
