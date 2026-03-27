import type { ApiResponse } from "@/types/electoral";

const API_URL =
  "https://script.google.com/macros/s/AKfycbxpaBMb01cDI0ssvALlGDhbtLhS43qzUQ1kWcacOQt1_gpn6J9iEodapqDBYZIUqeASsg/exec";

let cachedResponse: ApiResponse | null = null;

export async function fetchElectoralData(): Promise<ApiResponse> {
  if (cachedResponse) return cachedResponse;

  const response = await fetch(API_URL, { redirect: "follow" });
  if (!response.ok) {
    throw new Error(`Error fetching data: ${response.status}`);
  }

  const data: ApiResponse = await response.json();
  cachedResponse = data;
  return data;
}

export function clearCache(): void {
  cachedResponse = null;
}
