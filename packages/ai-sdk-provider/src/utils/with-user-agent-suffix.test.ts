import { withUserAgentSuffix } from "./with-user-agent-suffix";

describe("withUserAgentSuffix", () => {
  it("drops headers with undefined values", () => {
    const result = withUserAgentSuffix(
      { "x-custom": undefined, authorization: "Bearer token" },
      "my-agent/1.0",
    );

    // `toEqual` alone ignores undefined-valued props, so this assertion is
    // the one that catches the bug: on the old code `x-custom` survives.
    expect("x-custom" in result).toBe(false);
    expect(result).toEqual({
      authorization: "Bearer token",
      "user-agent": "my-agent/1.0",
    });
  });

  it("appends the suffix to an existing user-agent header", () => {
    const result = withUserAgentSuffix({ "user-agent": "existing-agent" }, "my-agent/1.0");

    expect(result["user-agent"]).toBe("existing-agent my-agent/1.0");
  });

  it("creates a user-agent header when none exists", () => {
    const result = withUserAgentSuffix(undefined, "my-agent/1.0");

    expect(result).toEqual({ "user-agent": "my-agent/1.0" });
  });
});
