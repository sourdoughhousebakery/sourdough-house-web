import { describe, expect, it } from "vitest";
import { isValidBakeDropEmail, normalizeBakeDropEmail } from "./email";

describe("bake drop email helpers", () => {
  it("normalizes and validates email-only signups", () => {
    expect(normalizeBakeDropEmail("  Melinda@Example.COM ")).toBe("melinda@example.com");
    expect(isValidBakeDropEmail("ray@sourdoughhousebakery.com")).toBe(true);
    expect(isValidBakeDropEmail("not-an-email")).toBe(false);
    expect(isValidBakeDropEmail("555-0100")).toBe(false);
  });
});
