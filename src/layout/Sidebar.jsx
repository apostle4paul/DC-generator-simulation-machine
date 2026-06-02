import { Link } from "react-router-dom";

import styles from "./Sidebar.module.css";

import ThemeToggle from "../components/ThemeToggle/ThemeToggle";

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.logo}>
        DC Generator
      </h2>

      <nav className={styles.nav}>
        <Link
          to="/"
          className={styles.link}
        >
          Overview
        </Link>

        <Link
          to="/simulation"
          className={styles.link}
        >
          Simulation
        </Link>
      </nav>

      <ThemeToggle />
    </aside>
  );
}