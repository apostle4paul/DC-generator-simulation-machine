import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import styles from "./Chart.module.css";

export default function PowerChart({ data }) {
  if (!data.length) return null;

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>
        Output Power Curve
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
            dataKey="outputPower"
            stroke="#22c55e"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}