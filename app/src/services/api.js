// app/src/services/api.js
import { BACKEND_URL } from "./config.js";

async function request(path, options = {}) {
  if (!BACKEND_URL) {
    throw new Error("BACKEND_URL is not set in app.json");
  }

  const { token, method = "GET", body, headers = {} } = options;

  const finalHeaders = {
    "Content-Type": "application/json",
    ...(headers || {}),
  };

  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${BACKEND_URL}${path}`, {
    method,
    headers: finalHeaders,
    body:
      body && typeof body !== "string"
        ? JSON.stringify(body)
        : body ?? undefined,
  });

  if (!response.ok) {
    let message = "";
    try {
      const text = await response.text();
      message = text || `Request failed with status ${response.status}`;
    } catch (e) {
      message = `Request failed with status ${response.status}`;
    }
    throw new Error(message);
  }

  if (response.status === 204) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}

export const Api = {
  // Monitoring – public
  getSensorReadings() {
    return request("/api/readings");
  },

  getThresholds() {
    return request("/api/thresholds");
  },

  // Control – protected (but bisa dipanggil tanpa token jika backend tidak cek)
  // panggil dari ControlScreen dengan Api.createThreshold(payload, token)
  createThreshold(payload, token) {
    return request("/api/thresholds", {
      method: "POST",
      body: payload,
      token,
    });
  },
};
