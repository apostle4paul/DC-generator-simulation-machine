import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

import styles from "./Chart.module.css";

export default function LossChart({ data }) {
  if (!data.length) return null;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>
        Loss Analysis
      </h2>

      <ResponsiveContainer
        width="100%"
        height={350}
      >
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="current" />

          <YAxis />

          <Tooltip />

          <Legend />

          <Line
            dataKey="copperLoss"
            stroke="#ef4444"
            strokeWidth={3}
          />

          <Line
            dataKey="rotationalLoss"
            stroke="#f59e0b"
            strokeWidth={3}
          />

          <Line
            dataKey="strayLoss"
            stroke="#3b82f6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}