// app/src/services/config.js
import Constants from "expo-constants";

const expoConfig = Constants.expoConfig ?? Constants.manifest ?? {};
const extra = expoConfig.extra ?? {};

function resolveBackendUrl() {
  // 1. Kalau ada di extra.backendUrl, pakai itu dulu
  if (extra.backendUrl) {
    return extra.backendUrl;
  }

  // 2. Coba ambil host dari expo (dev mode)
  const hostUri =
    expoConfig.hostUri ||
    expoConfig.debuggerHost || // manifest lama kadang pakai ini
    extra.hostUri;

  if (hostUri) {
    // contoh hostUri: "10.21.226.90:8081" atau "10.21.226.90:19000"
    const host = hostUri.split(":")[0];
    const backendPort = extra.backendPort || "5000"; // bisa diganti lewat extra.backendPort kalau mau

    return `http://${host}:${backendPort}`;
  }

  // 3. Kalau benar-benar nggak ketemu, null
  return null;
}

export const BACKEND_URL = resolveBackendUrl();
export const MQTT_BROKER_URL = extra.mqtt?.brokerUrl;
export const MQTT_TOPIC = extra.mqtt?.topic;

export function assertConfig() {
  if (!BACKEND_URL) {
    console.warn(
      "[CONFIG] BACKEND_URL tidak terdeteksi. " +
        "Set extra.backendUrl atau pastikan jalan di Expo dev (bukan standalone build)."
    );
  } else {
    console.log("[CONFIG] BACKEND_URL =", BACKEND_URL);
  }

  if (!MQTT_BROKER_URL || !MQTT_TOPIC) {
    console.warn("MQTT broker URL atau topic missing from Expo config.");
  }
}
