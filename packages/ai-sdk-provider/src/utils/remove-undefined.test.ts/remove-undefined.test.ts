import { removeUndefinedEntries } from "./remove-undefined";

describe("removeUndefinedEntries", () => {
  it("removes entries with undefined values", () => {
    const result = removeUndefinedEntries({
      a: "keep",
      b: undefined,
      c: "also-keep",
    });

    expect(result).toEqual({ a: "keep", c: "also-keep" });
  });

  it("removes entries with null values", () => {
    const result = removeUndefinedEntries({
      a: "keep",
      b: null,
    });

    expect(result).toEqual({ a: "keep" });
  });

  it("removes both null and undefined entries", () => {
    const result = removeUndefinedEntries({
      a: undefined,
      b: null,
      c: "keep",
    });

    expect(result).toEqual({ c: "keep" });
  });

  it("keeps falsy-but-defined values", () => {
    const result = removeUndefinedEntries({
      zero: 0,
      empty: "",
      no: false,
    });

    expect(result).toEqual({ zero: 0, empty: "", no: false });
  });

  it("returns an empty object for an empty record", () => {
    expect(removeUndefinedEntries({})).toEqual({});
  });

  it("does not mutate the input record", () => {
    const input: Record<string, string | undefined> = { a: "keep", b: undefined };
    const result = removeUndefinedEntries(input);

    expect(result).toEqual({ a: "keep" });
    expect("b" in input).toBe(true);
    expect(input.b).toBeUndefined();
  });
});
