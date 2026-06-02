import { useState, useEffect } from "react";

import InputForm from "../components/InputForm/InputForm";
import SummaryCards from "../components/SummaryCards/SummaryCards";

import EfficiencyChart from "../components/Charts/EfficiencyChart";
import LossChart from "../components/Charts/LossChart";
import PowerChart from "../components/Charts/PowerChart";

import ResultsTable from "../components/ResultsTable/ResultsTable";

import { generateData } from "../utils/calculations";
import { getMaxEfficiencyPoint } from "../utils/analysis";

import styles from "./Simulation.module.css";

export default function Simulation() {
  const [form, setForm] = useState({
    voltage: 220,
    Ra: 0.5,
    rotationalLoss: 150,
    strayLoss: 50,
    maxCurrent: 50,
    step: 5,
  });

  const [data, setData] = useState([]);
  const [bestPoint, setBestPoint] = useState(null);

  // ⚡ LIVE ENGINE CORE
  useEffect(() => {
    const result = generateData(form);

    setData(result);
    setBestPoint(getMaxEfficiencyPoint(result));
  }, [form]); // 👈 every input change triggers simulation

  return (
    <div className={styles.page}>

      <h2 className={styles.title}>
        DC Generator Live Simulation
      </h2>

      <InputForm
        form={form}
        setForm={setForm}
        liveMode={true}
      />

      <SummaryCards bestPoint={bestPoint} />

      <div className={styles.graphGrid}>
        <EfficiencyChart data={data} />
        <LossChart data={data} />
        <PowerChart data={data} />
      </div>

      <ResultsTable
        data={data}
        bestPoint={bestPoint}
      />

    </div>
  );
}