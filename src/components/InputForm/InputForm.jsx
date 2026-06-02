import styles from "./InputForm.module.css";

export default function InputForm({
  form,
  setForm,
  liveMode = false,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value === "" ? "" : Number(value),
    });
  };

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>
        DC Generator Parameters
      </h2>

      <div className={styles.grid}>

        <div className={styles.field}>
          <label>Voltage (V)</label>
          <input
            type="number"
            name="voltage"
            value={form.voltage}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Armature Resistance (Ω)</label>
          <input
            type="number"
            name="Ra"
            value={form.Ra}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Rotational Loss (W)</label>
          <input
            type="number"
            name="rotationalLoss"
            value={form.rotationalLoss}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Stray Loss (W)</label>
          <input
            type="number"
            name="strayLoss"
            value={form.strayLoss}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Max Current (A)</label>
          <input
            type="number"
            name="maxCurrent"
            value={form.maxCurrent}
            onChange={handleChange}
          />
        </div>

        <div className={styles.field}>
          <label>Step Size</label>
          <input
            type="number"
            name="step"
            value={form.step}
            onChange={handleChange}
          />
        </div>

      </div>

      {liveMode && (
        <div className={styles.liveBadge}>
          ⚡ LIVE SIMULATION ACTIVE
        </div>
      )}
    </div>
  );
}