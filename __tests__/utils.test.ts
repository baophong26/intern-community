import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { generateSlug, makeUniqueSlug, formatRelativeTime } from "@/lib/utils";

// ============================================================
// generateSlug — already written as examples
// ============================================================

describe("generateSlug", () => {
  it("lowercases and hyphenates words", () => {
    expect(generateSlug("My Cool App")).toBe("my-cool-app");
  });

  it("strips special characters", () => {
    expect(generateSlug("Hello, World!")).toBe("hello-world");
  });

  it("trims leading and trailing whitespace", () => {
    expect(generateSlug("  Hello  World  ")).toBe("hello-world");
  });

  it("collapses multiple spaces into a single hyphen", () => {
    expect(generateSlug("a   b   c")).toBe("a-b-c");
  });

  it("preserves valid slugs without changing them", () => {
    expect(generateSlug("already-valid-slug")).toBe("already-valid-slug");
  });

  it("retains numbers exactly where placed", () => {
    expect(generateSlug("Module 123 v2")).toBe("module-123-v2");
  });

  it("handles strictly empty strings smoothly", () => {
    expect(generateSlug("")).toBe("");
  });

  it("strips bleeding hyphens resulting from bounding special characters", () => {
    expect(generateSlug("!!my app!?")).toBe("my-app");
  });
});

// ============================================================
// makeUniqueSlug — already written as examples
// ============================================================

describe("makeUniqueSlug", () => {
  it("returns the base slug when there are no conflicts", () => {
    expect(makeUniqueSlug("my-app", [])).toBe("my-app");
  });

  it("appends -1 when base slug is taken", () => {
    expect(makeUniqueSlug("my-app", ["my-app"])).toBe("my-app-1");
  });

  it("increments the suffix when previous suffixes are taken", () => {
    expect(makeUniqueSlug("my-app", ["my-app", "my-app-1"])).toBe("my-app-2");
  });

  it("scales gracefully when many incremental suffixes already exist", () => {
    expect(makeUniqueSlug("my-app", ["my-app", "my-app-1", "my-app-2", "my-app-3"])).toBe("my-app-4");
  });

  it("avoids suffixing when the duplicate is merely a similar prefix string", () => {
    expect(makeUniqueSlug("my-app", ["my-app-tool"])).toBe("my-app");
  });
});

// ============================================================
// formatRelativeTime — NOT yet tested, candidate must write all tests
// ============================================================

describe("formatRelativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2023, 5, 15, 12, 0, 0)); // June 15, 2023, 12:00:00
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("outputs 'just now' when delta is less than a single minute", () => {
    const time = new Date(2023, 5, 15, 11, 59, 10);
    expect(formatRelativeTime(time)).toBe("just now");
  });

  it("outputs minute deltas matching '{n}m ago'", () => {
    const time = new Date(2023, 5, 15, 11, 40, 0); // 20 mins ago
    expect(formatRelativeTime(time)).toBe("20m ago");
  });

  it("outputs hour deltas matching '{n}h ago'", () => {
    const time = new Date(2023, 5, 15, 5, 0, 0); // 7 hours ago
    expect(formatRelativeTime(time)).toBe("7h ago");
  });

  it("outputs day deltas matching '{n}d ago'", () => {
    const time = new Date(2023, 5, 5, 12, 0, 0); // 10 days ago
    expect(formatRelativeTime(time)).toBe("10d ago");
  });

  it("defaults to standardized toLocaleDateString() for spans of 30+ days", () => {
    const time = new Date(2023, 0, 1, 12, 0, 0); // months ago
    expect(formatRelativeTime(time)).toBe(time.toLocaleDateString());
  });
});
