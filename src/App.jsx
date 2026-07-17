import { useEffect, useState } from "react";
import CustomerForm from "./components/CustomerForm";
import SignalGauge from "./components/SignalGauge";
import FactorsList from "./components/FactorsList";
import { predictChurn, getModelInfo } from "./api/client";

export default function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [modelInfo, setModelInfo] = useState(null);

  useEffect(() => {
    getModelInfo().then(setModelInfo).catch(() => {});
  }, []);

  const handleSubmit = async (customer) => {
    setLoading(true);
    setError(null);
    try {
      const data = await predictChurn(customer);
      setResult(data);
    } catch (err) {
      setError(err.message);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-ink">
      <header className="border-b border-line">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-signal font-mono-data">Retention Ops</div>
            <h1 className="text-xl font-bold text-white mt-0.5">Customer Churn Predictor</h1>
          </div>
          {modelInfo && (
            <div className="text-right font-mono-data text-xs text-mist">
              <div>model: <span className="text-fog">{modelInfo.model_name}</span></div>
              <div>ROC-AUC: <span className="text-signal">{modelInfo.metrics.roc_auc}</span></div>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 py-10 grid lg:grid-cols-[1fr_420px] gap-8">
        <div className="bg-panel border border-line rounded-xl p-6">
          <h2 className="text-sm font-semibold text-white mb-6">Customer account details</h2>
          <CustomerForm onSubmit={handleSubmit} loading={loading} />
        </div>

        <div className="space-y-6">
          <div className="bg-panel border border-line rounded-xl p-6 min-h-[180px] flex flex-col justify-center">
            <h2 className="text-xs uppercase tracking-widest text-mist mb-4">Prediction</h2>
            {error && <p className="text-risk text-sm">{error}</p>}
            {!error && !result && (
              <p className="text-mist text-sm">Fill in the customer's details and run a prediction to see their churn risk here.</p>
            )}
            {result && (
              <SignalGauge probability={result.churn_probability} riskLevel={result.risk_level} />
            )}
          </div>

          {result && (
            <>
              <div className="bg-panel border border-line rounded-xl p-6">
                <h2 className="text-xs uppercase tracking-widest text-mist mb-3">In plain terms</h2>
                <p className="text-sm text-fog leading-relaxed">{result.explanation}</p>
              </div>

              <div className="bg-panel border border-line rounded-xl p-6">
                <h2 className="text-xs uppercase tracking-widest text-mist mb-4">Top factors influencing this prediction</h2>
                <FactorsList factors={result.top_factors} />
              </div>
            </>
          )}
        </div>
      </main>

      <footer className="max-w-6xl mx-auto px-6 pb-10 text-xs text-mist font-mono-data">
        Trained on the IBM Telco Customer Churn dataset · FastAPI + scikit-learn backend
      </footer>
    </div>
  );
}
