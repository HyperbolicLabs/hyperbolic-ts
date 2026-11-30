import { removeUndefinedEntries } from "./remove-undefined";

describe("removeUndefinedEntries", () => {
  it("removes entries with undefined values", () => {
    expect(removeUndefinedEntries({ a: "keep", b: undefined })).toEqual({ a: "keep" });
  });

  it("removes entries with null values", () => {
    expect(
      removeUndefinedEntries({ a: "keep", b: null } as Record<string, string | null | undefined>),
    ).toEqual({ a: "keep" });
  });

  it("keeps falsy but defined values", () => {
    expect(removeUndefinedEntries({ a: 0, b: "", c: false })).toEqual({ a: 0, b: "", c: false });
  });

  it("returns an empty object when every entry is null or undefined", () => {
    expect(
      removeUndefinedEntries({ a: undefined, b: null } as Record<
        string,
        string | null | undefined
      >),
    ).toEqual({});
  });

  it("returns an empty object for an empty record", () => {
    expect(removeUndefinedEntries({})).toEqual({});
  });

  it("does not mutate the input record", () => {
    const input = { a: "keep", b: undefined };
    const result = removeUndefinedEntries(input);

    expect(result).toEqual({ a: "keep" });
    expect("b" in input).toBe(true);
  });
});
