import Sidebar from "./Sidebar";

import styles from "./DashboardLayout.module.css";

export default function DashboardLayout({
  children,
}) {
  return (
    <div className={styles.container}>
      <Sidebar />

      <main className={styles.content}>
        {children}
      </main>
    </div>
  );
}