import { describe, expect, it } from "vitest";
import { isDataImageSrc, shouldUnoptimizeImage } from "./images";

describe("isDataImageSrc", () => {
  it("accepts browser-uploaded image data URLs", () => {
    expect(isDataImageSrc("data:image/png;base64,abc123")).toBe(true);
  });

  it("ignores leading spacing around the source", () => {
    expect(isDataImageSrc("  data:image/jpeg;base64,abc123")).toBe(true);
  });

  it("rejects hosted URLs and non-image data URLs", () => {
    expect(isDataImageSrc("https://example.com/bread.jpg")).toBe(false);
    expect(isDataImageSrc("data:text/plain;base64,abc123")).toBe(false);
  });
});

describe("shouldUnoptimizeImage", () => {
  it("skips the optimizer for remote catalog photos and data URLs", () => {
    expect(shouldUnoptimizeImage("https://example.com/bread.jpg")).toBe(true);
    expect(shouldUnoptimizeImage("data:image/png;base64,abc123")).toBe(true);
    expect(shouldUnoptimizeImage("/catalog/ai-previews/scone-flight.jpg")).toBe(false);
  });
});
