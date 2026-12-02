import { describe, it, expect } from "vitest";
import { risk, shortfall, totals, filterSites } from "./metrics";
import { sites } from "./mockSites";

describe("recruitment metrics", () => {
  it("calculates shortfall and risk", () => {
    expect(shortfall(sites[0])).toBe(35);
    expect(risk(sites[0])).toBe("Critical");
    expect(shortfall(sites[3])).toBe(0);
  });
  it("aggregates expected enrollment", () =>
    expect(totals(sites).expected).toBe(600));
  it("filters critical sites", () =>
    expect(
      filterSites(sites, "", "Critical", "All", "Risk priority"),
    ).toHaveLength(2));
  it("does not mutate source ordering", () => {
    const ids = sites.map((s) => s.id);
    filterSites(sites, "", "All", "All", "Name");
    expect(sites.map((s) => s.id)).toEqual(ids);
  });
});
