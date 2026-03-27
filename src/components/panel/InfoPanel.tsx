import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { EXCLUDED_FIELDS } from "@/constants/provinces";
import { BRAND_PRIMARY, BRAND_SECONDARY } from "@/lib/colors";
import type { ElectoralRecord, SystemType } from "@/types/electoral";
import { ExternalLink } from "lucide-react";

interface InfoPanelProps {
  record: ElectoralRecord | null;
  selectedVariable: string;
  system: SystemType;
  provinceName: string | null;
}

export function InfoPanel({
  record,
  selectedVariable,
  system,
  provinceName,
}: InfoPanelProps) {
  if (!provinceName) {
    return (
      <div className="info-panel info-panel--empty">
        <p className="info-panel-hint">
          Seleccioná una provincia en el mapa o en la lista para ver su información.
        </p>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="info-panel info-panel--empty">
        <p className="info-panel-hint">
          No hay datos disponibles para <strong>{provinceName}</strong> en el sistema{" "}
          {system}.
        </p>
      </div>
    );
  }

  const entries = getDisplayEntries(record);
  const linkEntry = getLinkEntry(record);
  const lastUpdated = getLastUpdated(record);

  return (
    <div className="info-panel">
      {/* Header */}
      <div className="info-panel-header">
        <h2 className="info-panel-title">{provinceName}</h2>
        <Badge
          className="system-badge"
          style={{ backgroundColor: system === "ejecutivo" ? BRAND_PRIMARY : BRAND_SECONDARY }}
        >
          {system === "ejecutivo" ? "Ejecutivo" : "Legislativo"}
        </Badge>
      </div>

      <Separator className="info-separator" />

      {/* Fields */}
      <ScrollArea className="info-scroll">
        <dl className="info-fields">
          {entries.map(([key, value]) => {
            const isHighlighted = key === selectedVariable;
            const displayValue = String(value === "" || value === null || value === undefined ? "—" : value);

            return (
              <div
                key={key}
                className={`info-field ${isHighlighted ? "info-field--highlighted" : ""}`}
                style={
                  isHighlighted
                    ? { borderLeftColor: system === "ejecutivo" ? BRAND_PRIMARY : BRAND_SECONDARY }
                    : undefined
                }
              >
                <dt className="info-field-key">{formatKey(key)}</dt>
                <dd className="info-field-value">{displayValue}</dd>
              </div>
            );
          })}
        </dl>

        {/* Observaciones */}
        {getObservaciones(record) && (
          <div className="info-observaciones">
            <p className="info-obs-title">Observaciones</p>
            <p className="info-obs-text">{getObservaciones(record)}</p>
          </div>
        )}

        {/* Link */}
        {linkEntry && (
          <a
            href={linkEntry}
            target="_blank"
            rel="noopener noreferrer"
            className="info-source-link"
            style={{ color: BRAND_PRIMARY }}
          >
            <ExternalLink size={14} />
            Ver fuente / documentación
          </a>
        )}

        {/* Last updated */}
        {lastUpdated && (
          <p className="info-updated">Última actualización: {lastUpdated}</p>
        )}
      </ScrollArea>
    </div>
  );
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const LINK_KEYS = new Set(["Links/Fuentes", "links/fuentes", "Links / Fuentes"]);
const OBSERVACIONES_KEYS = new Set(["Observaciones"]);
const LAST_UPDATED_KEYS = new Set(["Última Actualización", "Última actualización"]);

function getDisplayEntries(record: ElectoralRecord): [string, string | number][] {
  return Object.entries(record as Record<string, string | number>).filter(
    ([key]) =>
      !EXCLUDED_FIELDS.has(key) &&
      !LINK_KEYS.has(key) &&
      !OBSERVACIONES_KEYS.has(key) &&
      !LAST_UPDATED_KEYS.has(key) &&
      key !== "Provincia"
  ) as [string, string | number][];
}

function getLinkEntry(record: ElectoralRecord): string | null {
  for (const key of LINK_KEYS) {
    const val = (record as Record<string, string | number>)[key];
    if (val) return String(val);
  }
  return null;
}

function getObservaciones(record: ElectoralRecord): string {
  return String((record as Record<string, string | number>)["Observaciones"] ?? "");
}

function getLastUpdated(record: ElectoralRecord): string {
  for (const key of LAST_UPDATED_KEYS) {
    const val = (record as Record<string, string | number>)[key];
    if (val) return String(val);
  }
  return "";
}

function formatKey(key: string): string {
  return key.replace(/\n/g, " ").trim();
}
