"use client";

import { useState } from "react";
import { CopyButton, Field, ToolInput, ToolSelect } from "../_components/tool-fields";
import styles from "../tools.module.css";

type Unit = [id: string, name: string, scale: number, offset?: number];
const units: Record<string, Unit[]> = {
  Length: [["m", "Meters", 1], ["km", "Kilometers", 1000], ["cm", "Centimeters", .01], ["mm", "Millimeters", .001], ["in", "Inches", .0254], ["ft", "Feet", .3048], ["mi", "Miles", 1609.344]],
  Mass: [["kg", "Kilograms", 1], ["g", "Grams", .001], ["mg", "Milligrams", .000001], ["lb", "Pounds", .45359237], ["oz", "Ounces", .028349523125]],
  Volume: [["L", "Liters", 1], ["mL", "Milliliters", .001], ["gal", "US gallons", 3.785411784], ["cup", "US cups", .2365882365], ["fl oz", "US fluid ounces", .0295735295625]],
  Time: [["s", "Seconds", 1], ["min", "Minutes", 60], ["h", "Hours", 3600], ["d", "Days", 86400]],
  Temperature: [["°C", "Celsius", 1], ["°F", "Fahrenheit", 5 / 9, -160 / 9], ["K", "Kelvin", 1, -273.15]],
};

export default function UnitConverter() {
  const [group, setGroup] = useState("Length");
  const [value, setValue] = useState("1000");
  const [from, setFrom] = useState("m");
  const [to, setTo] = useState("km");
  const options = units[group];
  const unitFrom = options.find(([id]) => id === from) ?? options[0];
  const unitTo = options.find(([id]) => id === to) ?? options[1];
  const metric = Number(value) * unitFrom[2] + (unitFrom[3] ?? 0);
  const result = (metric - (unitTo[3] ?? 0)) / unitTo[2];
  const output = value.trim() && Number.isFinite(result) ? `${Number(result.toPrecision(10))} ${to}` : "";

  return (
    <div className={styles.toolGrid}>
      <div className={styles.toolForm}>
        <Field label="Measurement">
          <ToolSelect value={group} onChange={event => { const key = event.target.value; setGroup(key); setFrom(units[key][0][0]); setTo(units[key][1][0]); }}>
            {Object.keys(units).map(key => <option key={key}>{key}</option>)}
          </ToolSelect>
        </Field>
        <Field label="Amount">
          <ToolInput type="number" step="any" value={value} onChange={event => setValue(event.target.value)} />
        </Field>
        <div className={styles.formSplit}>
          <Field label="From">
            <ToolSelect value={from} onChange={event => setFrom(event.target.value)}>{options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</ToolSelect>
          </Field>
          <Field label="To">
            <ToolSelect value={to} onChange={event => setTo(event.target.value)}>{options.map(([id, name]) => <option key={id} value={id}>{name}</option>)}</ToolSelect>
          </Field>
        </div>
        <div className={styles.toolRow}><button type="button" className={styles.toolButtonAlt} onClick={() => { setFrom(to); setTo(from); }}>Swap units</button></div>
      </div>
      <section className={styles.toolOutput} aria-label="Conversion result">
        <div className={styles.outputHead}><h2>Conversion result</h2></div>
        <output aria-live="polite">{output || "Enter an amount."}</output>
        <CopyButton label="Copy result" value={output} />
      </section>
    </div>
  );
}
