export function getMaxEfficiencyPoint(
  data
) {
  return data.reduce(
    (best, current) =>
      current.efficiency >
      best.efficiency
        ? current
        : best
  );
}