import dayjs from "dayjs";

const mockImpactSeries = Array.from({ length: 12 }).map((_, i) => ({
  month: dayjs()
    .subtract(11 - i, "month")
    .format("MMM YY"),
  trees: Math.round(50 + Math.random() * 150 + i * 8),
  carbon: Math.round(100 + Math.random() * 250 + i * 12),
}));

export default mockImpactSeries;
