const API_BASE = "/api";

export async function generateContent({ topic, tone, contentTypes, trendMode, domain }) {
  const response = await fetch(`${API_BASE}/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, tone, contentTypes, trendMode, domain }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to generate content");
  }

  return data;
}

export async function generateReelScripts({ topic, tone, trendMode, domain }) {
  const response = await fetch(`${API_BASE}/reel-scripts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic, tone, trendMode, domain }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Failed to generate reel scripts");
  }

  return data;
}
