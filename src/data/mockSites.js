const rows = [
  ["Houston Clinical Center", "South", 15, 50],
  ["Chicago Research Center", "Midwest", 20, 50],
  ["Austin Medical Research", "South", 38, 50],
  ["Boston Research Center", "East", 55, 50],
  ["Seattle Medical Center", "West", 52, 50],
  ["New York Clinical Site", "East", 48, 50],
  ["Denver Research Institute", "West", 44, 50],
  ["Miami Clinical Partners", "South", 39, 50],
  ["Phoenix Research Center", "West", 47, 50],
  ["Detroit Medical Research", "Midwest", 46, 50],
  ["Baltimore Clinical Center", "East", 51, 50],
  ["Dallas Research Institute", "South", 49, 50],
];

export const sites = rows.map(([name, region, enrolled, expected], i) => ({
  id: `SITE-${String(i + 1).padStart(3, "0")}`,
  name,
  region,
  enrolled,
  expected,
  target: 80,
  contacted: 100 + i * 3,
  screened: 60 + i * 2,
  eligible: Math.min(60 + i * 2, enrolled + 5),
  coordinator: ["Jordan Lee", "Sam Patel", "Taylor Kim"][i % 3],
}));
