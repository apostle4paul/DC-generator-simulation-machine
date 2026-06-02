import { useNavigate } from "react-router-dom";

import styles from "./Overview.module.css";

import DCGenerator3D from "../components/DCGenerator3D/DCGenerator3D";

export default function Overview() {
  const navigate = useNavigate();

  return (
    <div className={styles.container}>

      {/* HERO SECTION */}

      <section className={styles.hero}>

        <div className={styles.heroContent}>

          <h1 className={styles.heading}>
            DC Generator Efficiency Mapping Simulator
          </h1>

          <p className={styles.subtitle}>
            A modern engineering simulation platform developed
            for analyzing DC Generator performance, calculating
            machine losses, generating efficiency curves, and
            determining the operating point where maximum
            efficiency occurs.
          </p>

          <div className={styles.buttonGroup}>
            <button
              className={styles.startButton}
              onClick={() => navigate("/simulation")}
            >
              Launch Simulation
            </button>
          </div>

        </div>

        {/* 3D MACHINE */}

        <div className={styles.machineArea}>

          <DCGenerator3D />

          <p className={styles.machineLabel}>
            Real-Time DC Generator Visualization
          </p>

        </div>

      </section>

      {/* ABOUT DC GENERATOR */}

      <section className={styles.section}>

        <div className={styles.infoCard}>

          <h2>What is a DC Generator?</h2>

          <p>
            A DC Generator is an electrical machine that converts
            mechanical energy into direct-current electrical
            energy through electromagnetic induction.
          </p>

          <p>
            As the armature rotates inside a magnetic field,
            conductors cut magnetic flux and an electromotive
            force (EMF) is induced according to Faraday's Law.
          </p>

          <p>
            The commutator acts as a mechanical rectifier,
            converting the internally generated alternating
            voltage into a unidirectional DC output voltage.
          </p>

        </div>

        <div className={styles.infoCard}>

          <h2>Generator Components</h2>

          <ul>
            <li>Field Poles</li>
            <li>Armature Core</li>
            <li>Armature Windings</li>
            <li>Commutator</li>
            <li>Carbon Brushes</li>
            <li>Shaft and Bearings</li>
            <li>Machine Frame</li>
          </ul>

        </div>

      </section>

      {/* PROJECT OBJECTIVES */}

      <section className={styles.grid}>

        <div className={styles.card}>
          <h3>Efficiency Mapping</h3>

          <p>
            Analyze generator efficiency across multiple load
            conditions and determine the optimum operating point.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Loss Analysis</h3>

          <p>
            Calculate Copper Loss, Rotational Loss and Stray
            Loss to evaluate machine performance.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Power Flow Study</h3>

          <p>
            Compare mechanical input power and electrical output
            power for different loading conditions.
          </p>
        </div>

        <div className={styles.card}>
          <h3>Engineering Visualization</h3>

          <p>
            Visualize efficiency curves, power curves and loss
            characteristics using interactive charts.
          </p>
        </div>

      </section>

      {/* THEORY SECTION */}

      <section className={styles.description}>

        <h2>Machine Losses Considered</h2>

        <div className={styles.lossGrid}>

          <div className={styles.lossCard}>
            <h3>Copper Loss</h3>

            <p>
              Power dissipated in armature windings due to
              resistance. Calculated using:
            </p>

            <p>
              Pcu = I²Ra
            </p>

          </div>

          <div className={styles.lossCard}>
            <h3>Rotational Loss</h3>

            <p>
              Losses caused by friction, bearings,
              windage and mechanical rotation.
            </p>

          </div>

          <div className={styles.lossCard}>
            <h3>Stray Loss</h3>

            <p>
              Additional losses due to leakage flux,
              harmonics and machine imperfections.
            </p>

          </div>

        </div>

      </section>

      {/* PROJECT SCOPE */}

      <section className={styles.description}>

        <h2>Project Scope</h2>

        <p>
          This simulator was developed as part of the
          Introduction to Electrical Machines course to
          bridge the gap between theoretical machine
          analysis and practical engineering applications.
        </p>

        <p>
          Users can modify machine parameters, generate
          efficiency maps, observe loss characteristics,
          compare power flow trends and identify the
          operating region that yields maximum efficiency.
        </p>

        <p>
          The project demonstrates how modern software
          tools can be used to understand machine behavior
          without requiring expensive laboratory equipment.
        </p>

      </section>

    </div>
  );
}