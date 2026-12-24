import { describe, expect, it } from "vitest";
import { formatBakeDropStatus } from "./bake-status";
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
    expect(status.heroLine).toContain("Last call! Pre-orders close tonight at 7 PM");
    expect(status.heroLine).toContain("Sat, Jan 9 pickup");
  });

  it("falls back when there is no live drop", () => {
    expect(formatBakeDropStatus(null, { live: false })).toEqual({
      kind: "closed",
      heroLine: "Double Oak, TX · Bi-weekly Saturday porch pickups · Next bake date announced soon",
      menuLine: "Next bi-weekly drop opens soon · Join the Bake Drop List for email reminders",
      pickupDateLabel: null,
      ordersOpen: false
    });
  });
});
