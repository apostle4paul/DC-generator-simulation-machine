import styles from "./SummaryCards.module.css";

export default function SummaryCards({
  bestPoint,
}) {
  if (!bestPoint) return null;

  return (
    <div className={styles.grid}>
      <div className={styles.card}>
        <div className={styles.value}>
          {bestPoint.efficiency}%
        </div>

        <div className={styles.label}>
          Maximum Efficiency
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.value}>
          {bestPoint.current} A
        </div>

        <div className={styles.label}>
          Best Load Current
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.value}>
          {bestPoint.outputPower}
        </div>

        <div className={styles.label}>
          Output Power (W)
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.value}>
          {bestPoint.totalLoss}
        </div>

        <div className={styles.label}>
          Total Loss (W)
        </div>
      </div>
    </div>
  );
}