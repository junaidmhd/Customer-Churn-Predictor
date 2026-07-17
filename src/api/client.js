const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

async function handle(res) {
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || `Request failed (${res.status})`);
  }
  return res.json();
}

export async function predictChurn(customer) {
  const res = await fetch(`${BASE_URL}/api/predict`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(customer),
  });
  return handle(res);
}

export async function getModelInfo() {
  const res = await fetch(`${BASE_URL}/api/model-info`);
  return handle(res);
}

export async function getModelComparison() {
  const res = await fetch(`${BASE_URL}/api/model-comparison`);
  return handle(res);
}
