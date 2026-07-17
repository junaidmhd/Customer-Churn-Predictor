import { useState } from "react";

const initialState = {
  gender: "Female",
  SeniorCitizen: 0,
  Partner: "Yes",
  Dependents: "No",
  tenure: 12,
  PhoneService: "Yes",
  MultipleLines: "No",
  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "No",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "No",
  StreamingMovies: "No",
  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
  MonthlyCharges: 70,
  TotalCharges: 840,
};

const yesNo = ["Yes", "No"];

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="text-xs uppercase tracking-wide text-mist">{label}</span>
      <div className="mt-1">{children}</div>
    </label>
  );
}

const selectCls =
  "w-full bg-panel-2 border border-line rounded-md px-3 py-2 text-sm text-fog focus:outline-none focus:ring-2 focus:ring-signal/60 focus:border-signal appearance-none";
const numberCls =
  "w-full bg-panel-2 border border-line rounded-md px-3 py-2 text-sm text-fog font-mono-data focus:outline-none focus:ring-2 focus:ring-signal/60 focus:border-signal";

export default function CustomerForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialState);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...form,
      SeniorCitizen: Number(form.SeniorCitizen),
      tenure: Number(form.tenure),
      MonthlyCharges: Number(form.MonthlyCharges),
      TotalCharges: Number(form.TotalCharges),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-signal mb-3">
          01 · Profile
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Gender">
            <select className={selectCls} value={form.gender} onChange={(e) => set("gender", e.target.value)}>
              <option>Female</option>
              <option>Male</option>
            </select>
          </Field>
          <Field label="Senior citizen">
            <select className={selectCls} value={form.SeniorCitizen} onChange={(e) => set("SeniorCitizen", e.target.value)}>
              <option value={0}>No</option>
              <option value={1}>Yes</option>
            </select>
          </Field>
          <Field label="Has partner">
            <select className={selectCls} value={form.Partner} onChange={(e) => set("Partner", e.target.value)}>
              {yesNo.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Has dependents">
            <select className={selectCls} value={form.Dependents} onChange={(e) => set("Dependents", e.target.value)}>
              {yesNo.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Tenure (months)">
            <input type="number" min={0} max={100} className={numberCls} value={form.tenure} onChange={(e) => set("tenure", e.target.value)} />
          </Field>
        </div>
      </section>

      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-signal mb-3">
          02 · Services
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Phone service">
            <select className={selectCls} value={form.PhoneService} onChange={(e) => set("PhoneService", e.target.value)}>
              {yesNo.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Multiple lines">
            <select className={selectCls} value={form.MultipleLines} onChange={(e) => set("MultipleLines", e.target.value)}>
              {yesNo.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Internet service">
            <select className={selectCls} value={form.InternetService} onChange={(e) => set("InternetService", e.target.value)}>
              <option>DSL</option>
              <option>Fiber optic</option>
              <option>No</option>
            </select>
          </Field>
          {["OnlineSecurity", "OnlineBackup", "DeviceProtection", "TechSupport", "StreamingTV", "StreamingMovies"].map((key) => (
            <Field key={key} label={key.replace(/([A-Z])/g, " $1").trim()}>
              <select className={selectCls} value={form[key]} onChange={(e) => set(key, e.target.value)}>
                {yesNo.map((v) => <option key={v}>{v}</option>)}
              </select>
            </Field>
          ))}
        </div>
      </section>

      <section>
        <h3 className="text-xs font-semibold uppercase tracking-widest text-signal mb-3">
          03 · Contract &amp; billing
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <Field label="Contract">
            <select className={selectCls} value={form.Contract} onChange={(e) => set("Contract", e.target.value)}>
              <option>Month-to-month</option>
              <option>One year</option>
              <option>Two year</option>
            </select>
          </Field>
          <Field label="Paperless billing">
            <select className={selectCls} value={form.PaperlessBilling} onChange={(e) => set("PaperlessBilling", e.target.value)}>
              {yesNo.map((v) => <option key={v}>{v}</option>)}
            </select>
          </Field>
          <Field label="Payment method">
            <select className={selectCls} value={form.PaymentMethod} onChange={(e) => set("PaymentMethod", e.target.value)}>
              <option>Electronic check</option>
              <option>Mailed check</option>
              <option>Bank transfer (automatic)</option>
              <option>Credit card (automatic)</option>
            </select>
          </Field>
          <Field label="Monthly charges ($)">
            <input type="number" min={0} step="0.01" className={numberCls} value={form.MonthlyCharges} onChange={(e) => set("MonthlyCharges", e.target.value)} />
          </Field>
          <Field label="Total charges ($)">
            <input type="number" min={0} step="0.01" className={numberCls} value={form.TotalCharges} onChange={(e) => set("TotalCharges", e.target.value)} />
          </Field>
        </div>
      </section>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-signal text-ink font-semibold text-sm uppercase tracking-widest rounded-md py-3 hover:brightness-110 active:brightness-95 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Scoring customer…" : "Predict churn risk"}
      </button>
    </form>
  );
}
