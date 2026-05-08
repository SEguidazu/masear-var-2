import type { DataRecord } from "@/types/electoral";


// Edit these 3 values to change the entire color palette globally.
export const BRAND_PRIMARY = "#29A9D6";   // Blue
export const BRAND_SECONDARY = "#A6C63A"; // Green
export const BRAND_DARK = "#3F3F3F";       // Dark (used for national / no-data)

// Default fill when no variable is selected or no data available
export const COLOR_DEFAULT = "#8C8C8C";   // neutral gray
export const COLOR_NATIONAL = BRAND_DARK;
export const COLOR_NO_DATA = "#F2E8D5";

// Categorical palette derived from brand colors + intermediate shades
const CATEGORICAL_PALETTE = [
  BRAND_PRIMARY,
  BRAND_SECONDARY,
  "#0f7ab0",  // darker blue
  "#6F8F2F",  // darker green
  "#4fc3f2",  // lighter blue
  "#c5e066",  // lighter green
  "#0B4F6C",  // deep blue
  "#3d5200",  // deep green
];

/**
 * Given an array of records and a variable key, returns a map of
 * provinceName → hex color string based on the value of that variable.
 */
export function buildColorMap(
  records: DataRecord[],
  variable: string
): Record<string, string> {
  if (!variable) return {};

  // Collect distinct non-empty values
  const valueSet = new Set<string>();
  for (const rec of records) {
    const raw = rec[variable];
    if (raw !== undefined && raw !== null && raw !== "") {
      valueSet.add(String(raw).trim());
    }
  }

  const uniqueValues = Array.from(valueSet);
  const isNumeric = uniqueValues.every((v) => !isNaN(Number(v)));

  // Build value → color mapping
  const valueToColor = new Map<string, string>();

  if (isNumeric && uniqueValues.length > 2) {
    // Gradient between BRAND_PRIMARY → BRAND_SECONDARY
    const nums = uniqueValues.map(Number).sort((a, b) => a - b);
    const min = nums[0];
    const max = nums[nums.length - 1];
    for (const v of uniqueValues) {
      const t = max === min ? 0 : (Number(v) - min) / (max - min);
      valueToColor.set(v, interpolateColor(BRAND_PRIMARY, BRAND_SECONDARY, t));
    }
  } else {
    uniqueValues.forEach((v, i) => {
      valueToColor.set(v, CATEGORICAL_PALETTE[i % CATEGORICAL_PALETTE.length]);
    });
  }

  // Build province → color
  const colorMap: Record<string, string> = {};
  for (const rec of records) {
    const name = String(rec["Provincia"] ?? "");
    const raw = rec[variable];
    if (raw !== undefined && raw !== null && raw !== "") {
      colorMap[name] = valueToColor.get(String(raw).trim()) ?? COLOR_DEFAULT;
    } else {
      colorMap[name] = COLOR_NO_DATA;
    }
  }

  return colorMap;
}

/**
 * Builds a legend array: [{ value, color }] sorted by value.
 */
export function buildLegend(
  records: DataRecord[],
  variable: string
): { value: string; color: string }[] {
  const colorMap = buildColorMap(records, variable);
  const seen = new Map<string, string>();

  for (const rec of records) {
    const raw = rec[variable];
    if (raw !== undefined && raw !== null && raw !== "") {
      const label = String(raw).trim();
      if (!seen.has(label)) {
        const name = String(rec["Provincia"] ?? "");
        seen.set(label, colorMap[name] ?? COLOR_DEFAULT);
      }
    }
  }

  return Array.from(seen.entries())
    .map(([value, color]) => ({ value, color }))
    .sort((a, b) => a.value.localeCompare(b.value, "es"));
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function hexToRgb(hex: string): [number, number, number] {
  const cleaned = hex.replace("#", "");
  const bigint = parseInt(cleaned, 16);
  return [(bigint >> 16) & 255, (bigint >> 8) & 255, bigint & 255];
}

function rgbToHex(r: number, g: number, b: number): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => Math.round(v).toString(16).padStart(2, "0"))
      .join("")
  );
}

function interpolateColor(hexA: string, hexB: string, t: number): string {
  const [r1, g1, b1] = hexToRgb(hexA);
  const [r2, g2, b2] = hexToRgb(hexB);
  return rgbToHex(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t);
}
