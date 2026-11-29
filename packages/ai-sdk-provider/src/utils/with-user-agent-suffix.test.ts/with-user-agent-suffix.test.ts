import { withUserAgentSuffix } from "./with-user-agent-suffix";

describe("withUserAgentSuffix", () => {
  it("drops headers with undefined values", () => {
    const result = withUserAgentSuffix(
      {
        "user-agent": "my-agent",
        "x-custom": undefined,
        "x-keep": "yes",
      },
      "ai-sdk/hyperbolic/1.0.0",
    );

    expect(result).toEqual({
      "user-agent": "my-agent ai-sdk/hyperbolic/1.0.0",
      "x-keep": "yes",
    });
    expect("x-custom" in result).toBe(false);
  });

  it("creates a user-agent header when none exists", () => {
    const result = withUserAgentSuffix(undefined, "ai-sdk/hyperbolic/1.0.0");

    expect(result).toEqual({ "user-agent": "ai-sdk/hyperbolic/1.0.0" });
  });

  it("keeps an existing user-agent and appends the suffix", () => {
    const result = withUserAgentSuffix({ "user-agent": "curl/8.0" }, "ai-sdk/hyperbolic/1.0.0");

    expect(result).toEqual({ "user-agent": "curl/8.0 ai-sdk/hyperbolic/1.0.0" });
  });
});
