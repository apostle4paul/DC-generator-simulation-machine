import styles from "./ResultsTable.module.css";

export default function ResultsTable({
  data,
  bestPoint,
}) {
  if (!data.length) return null;

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.heading}>
        Simulation Results
      </h2>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Current</th>
            <th>Output Power</th>
            <th>Copper Loss</th>
            <th>Total Loss</th>
            <th>Efficiency</th>
          </tr>
        </thead>

        <tbody>
          {data.map((row) => (
            <tr
              key={row.current}
              className={
                row.current ===
                bestPoint?.current
                  ? styles.highlight
                  : ""
              }
            >
              <td>{row.current}</td>

              <td>
                {row.outputPower}
              </td>

              <td>
                {row.copperLoss}
              </td>

              <td>
                {row.totalLoss}
              </td>

              <td>
                {row.efficiency}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}