import { describe, it, expect } from "vitest";
import {
  asRecord,
  asString,
  asNumber,
  stringifyUnknown,
  errorText,
  printTextMessage,
  printUsage,
} from "@paperclipai/adapter-utils/cli/format-event.js";

describe("asRecord", () => {
  it("returns object for plain objects", () => {
    expect(asRecord({ a: 1 })).toEqual({ a: 1 });
  });
  it("returns null for null", () => {
    expect(asRecord(null)).toBeNull();
  });
  it("returns null for arrays", () => {
    expect(asRecord([1, 2])).toBeNull();
  });
  it("returns null for strings", () => {
    expect(asRecord("hello")).toBeNull();
  });
});

describe("asString", () => {
  it("returns string as-is", () => {
    expect(asString("hello")).toBe("hello");
  });
  it("returns fallback for non-string", () => {
    expect(asString(123, "default")).toBe("default");
  });
  it("returns empty string as fallback", () => {
    expect(asString(null)).toBe("");
  });
});

describe("asNumber", () => {
  it("returns number as-is", () => {
    expect(asNumber(42)).toBe(42);
  });
  it("returns fallback for non-number", () => {
    expect(asNumber("hello", 99)).toBe(99);
  });
  it("returns 0 for null", () => {
    expect(asNumber(null)).toBe(0);
  });
});

describe("stringifyUnknown", () => {
  it("returns string as-is", () => {
    expect(stringifyUnknown("hello")).toBe("hello");
  });
  it("serializes objects", () => {
    expect(stringifyUnknown({ a: 1 })).toBe('{"a":1}');
  });
  it("handles null", () => {
    expect(stringifyUnknown(null)).toBe("");
  });
});

describe("errorText", () => {
  it("returns string directly", () => {
    expect(errorText("error message")).toBe("error message");
  });
  it("extracts from message field", () => {
    expect(errorText({ message: "msg" })).toBe("msg");
  });
  it("extracts from data.message", () => {
    expect(errorText({ data: { message: "nested" } })).toBe("nested");
  });
});

describe("printTextMessage", () => {
  it("handles string messages", () => {
    printTextMessage("assistant", (s) => s, "hello world");
  });
  it("handles content array", () => {
    printTextMessage("assistant", (s) => s, {
      content: [{ type: "text", text: "hello" }],
    });
  });
});

describe("printUsage", () => {
  it("prints token usage", () => {
    printUsage({
      usage: { input_tokens: 10, output_tokens: 20, cached_input_tokens: 5, total_cost_usd: 0.01 },
    });
  });
});
