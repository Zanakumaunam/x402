import { describe, expect, it } from "vitest";
import { parsePaymentRequiredHeader } from "./parsePaymentRequiredHeader";

describe("parsePaymentRequiredHeader", () => {
  it("parses valid base64 JSON", () => {
    const payload = { foo: "bar" };
    const header = Buffer.from(JSON.stringify(payload), "utf8").toString("base64");
    expect(parsePaymentRequiredHeader(header)).toEqual(payload);
  });

  it("throws on missing header", () => {
    expect(() => parsePaymentRequiredHeader(undefined)).toThrow(/Missing PAYMENT-REQUIRED/);
  });

  it("throws on invalid base64/JSON", () => {
    expect(() => parsePaymentRequiredHeader("not-base64")).toThrow(/Invalid PAYMENT-REQUIRED/);
  });
});
