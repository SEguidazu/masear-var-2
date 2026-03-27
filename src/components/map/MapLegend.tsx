import { buildLegend } from "@/lib/colors";
import type { ElectoralRecord } from "@/types/electoral";

interface MapLegendProps {
  records: ElectoralRecord[];
  variable: string;
}

export function MapLegend({ records, variable }: MapLegendProps) {
  if (!variable) return null;

  const entries = buildLegend(
    records as Record<string, string | number>[],
    variable
  );

  if (entries.length === 0) return null;

  return (
    <div className="map-legend">
      <p className="legend-title">{formatVariableName(variable)}</p>
      <ul className="legend-list">
        {entries.map(({ value, color }) => (
          <li key={value} className="legend-item">
            <span
              className="legend-swatch"
              style={{ backgroundColor: color }}
              aria-hidden="true"
            />
            <span className="legend-label">{value}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function formatVariableName(key: string): string {
  return key.replace(/\n/g, " ").trim();
}
