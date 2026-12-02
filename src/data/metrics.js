export const shortfall = (s) => Math.max(0, s.expected - s.enrolled);

export const risk = (s) =>
  s.enrolled / s.expected < 0.6
    ? "Critical"
    : s.enrolled / s.expected < 0.85
      ? "At risk"
      : "On track";

export const totals = (sites) =>
  sites.reduce(
    (a, s) => ({
      enrolled: a.enrolled + s.enrolled,
      expected: a.expected + s.expected,
      target: a.target + s.target,
    }),
    { enrolled: 0, expected: 0, target: 0 },
  );
  
export function filterSites(sites, search, status, region, sort) {
  return sites
    .filter(
      (s) =>
        `${s.name} ${s.region}`.toLowerCase().includes(search.toLowerCase()) &&
        (status === "All" || risk(s) === status) &&
        (region === "All" || s.region === region),
    )
    .sort((a, b) =>
      sort === "Name"
        ? a.name.localeCompare(b.name)
        : sort === "Enrollment"
          ? b.enrolled - a.enrolled
          : shortfall(b) - shortfall(a),
    );
}
