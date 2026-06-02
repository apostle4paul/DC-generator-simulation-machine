export function generateData({
  voltage,
  Ra,
  rotationalLoss,
  strayLoss,
  maxCurrent,
  step,
}) {
  const data = [];

  for (
    let current = step;
    current <= maxCurrent;
    current += step
  ) {
    const outputPower =
      voltage * current;

    const copperLoss =
      current * current * Ra;

    const totalLoss =
      copperLoss +
      rotationalLoss +
      strayLoss;

    const inputPower =
      outputPower + totalLoss;

    const efficiency =
      (outputPower /
        inputPower) *
      100;

    data.push({
      current,

      outputPower,

      copperLoss,

      rotationalLoss,

      strayLoss,

      totalLoss,

      inputPower,

      efficiency:
        Number(
          efficiency.toFixed(2)
        ),
    });
  }

  return data;
}