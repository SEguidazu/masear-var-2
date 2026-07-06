import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { EXCLUDED_FIELDS } from "@/constants/provinces";
import { BRAND_PRIMARY, BRAND_SECONDARY } from "@/lib/colors";
import type { ElectoralRecord, SystemType } from "@/types/electoral";
import { BookOpen, Database, ExternalLink } from "lucide-react";

interface InfoPanelProps {
  record: ElectoralRecord | null;
  glossaryRecord: ElectoralRecord | null;
  selectedVariable: string;
  system: SystemType;
  provinceName: string | null;
}

export function InfoPanel({
  record,
  glossaryRecord,
  selectedVariable,
  system,
  provinceName,
}: InfoPanelProps) {
  const [view, setView] = useState<"data" | "glossary">("data");
  const glossaryEntries = useMemo(
    () => getGlossaryEntries(glossaryRecord),
    [glossaryRecord],
  );
  const hasGlossary = glossaryEntries.length > 0;
  const showGlossary = view === "glossary";
  const accentColor = system === "ejecutivo" ? BRAND_PRIMARY : BRAND_SECONDARY;
  const entries = record ? getDisplayEntries(record) : [];
  const linkEntry = record ? getLinkEntry(record) : null;
  const lastUpdated = record ? getLastUpdated(record) : "";

  return (
    <div className="info-panel">
      <div className="info-panel-header">
        <div className="info-panel-heading">
          <h2 className="info-panel-title">
            {showGlossary ? "Glosario" : provinceName ?? "Provincia"}
          </h2>
          <Badge className="system-badge" style={{ backgroundColor: accentColor }}>
            {system === "ejecutivo" ? "Ejecutivo" : "Legislativo"}
          </Badge>
        </div>

        <div className="info-panel-actions">
          {showGlossary ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="info-toggle-button"
              onClick={() => setView("data")}
            >
              <Database size={14} />
              Datos
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="info-toggle-button"
              onClick={() => setView("glossary")}
              disabled={!hasGlossary}
              title={hasGlossary ? "Ver glosario" : "Glosario no disponible"}
            >
              <BookOpen size={14} />
              Glosario
            </Button>
          )}
        </div>
      </div>

      <Separator className="info-separator" />

      <ScrollArea className="info-scroll">
        {showGlossary ? (
          <GlossaryView
            entries={glossaryEntries}
            selectedVariable={selectedVariable}
            accentColor={accentColor}
          />
        ) : (
          <DataView
            record={record}
            entries={entries}
            linkEntry={linkEntry}
            lastUpdated={lastUpdated}
            selectedVariable={selectedVariable}
            provinceName={provinceName}
            system={system}
            accentColor={accentColor}
          />
        )}
      </ScrollArea>
    </div>
  );
}

const LINK_KEYS = new Set(["Links/Fuentes", "links/fuentes", "Links / Fuentes"]);
const OBSERVACIONES_KEYS = new Set(["Observaciones"]);
const LAST_UPDATED_KEYS = new Set(["Ultima Actualizacion", "Ultima actualizacion"]);
const LAST_UPDATED_KEY_MATCHER = /^(ultima|última)[\s_]*(actualizacion|actualización)$/i;

type GlossaryEntry = [key: string, description: string];

interface DataViewProps {
  record: ElectoralRecord | null;
  entries: [string, string | number][];
  linkEntry: string | null;
  lastUpdated: string;
  selectedVariable: string;
  provinceName: string | null;
  system: SystemType;
  accentColor: string;
}

function DataView({
  record,
  entries,
  linkEntry,
  lastUpdated,
  selectedVariable,
  provinceName,
  system,
  accentColor,
}: DataViewProps) {
  if (!provinceName) {
    return (
      <div className="info-panel--empty">
        <p className="info-panel-hint">
          Selecciona una provincia en el mapa o en la lista para ver su informacion.
        </p>
      </div>
    );
  }

  if (!record) {
    return (
      <div className="info-panel--empty">
        <p className="info-panel-hint">
          No hay datos disponibles para <strong>{provinceName}</strong> en el sistema{" "}
          {system}.
        </p>
      </div>
    );
  }

  return (
    <>
      <dl className="info-fields">
        {entries.map(([key, value]) => {
          const isHighlighted = key === selectedVariable;
          const displayValue = String(
            value === "" || value === null || value === undefined ? "-" : value,
          );

          return (
            <div
              key={key}
              className={`info-field ${isHighlighted ? "info-field--highlighted" : ""}`}
              style={isHighlighted ? { borderLeftColor: accentColor } : undefined}
            >
              <dt className="info-field-key">{formatKey(key)}</dt>
              <dd className="info-field-value">{displayValue}</dd>
            </div>
          );
        })}
      </dl>

      {getObservaciones(record) && (
        <div className="info-observaciones">
          <p className="info-obs-title">Observaciones</p>
          <p className="info-obs-text">{getObservaciones(record)}</p>
        </div>
      )}

      {linkEntry && (
        <a
          href={linkEntry}
          target="_blank"
          rel="noopener noreferrer"
          className="info-source-link"
          style={{ color: BRAND_PRIMARY }}
        >
          <ExternalLink size={14} />
          Ver fuente / documentacion
        </a>
      )}

      {lastUpdated && (
        <p className="info-updated">Ultima actualizacion: {lastUpdated}</p>
      )}
    </>
  );
}

interface GlossaryViewProps {
  entries: GlossaryEntry[];
  selectedVariable: string;
  accentColor: string;
}

function GlossaryView({
  entries,
  selectedVariable,
  accentColor,
}: GlossaryViewProps) {
  if (entries.length === 0) {
    return (
      <div className="info-panel--empty">
        <p className="info-panel-hint">Glosario no disponible para este sistema.</p>
      </div>
    );
  }

  const selectedEntry = selectedVariable
    ? entries.find(([key]) => key === selectedVariable)
    : undefined;
  const restEntries = selectedEntry
    ? entries.filter(([key]) => key !== selectedVariable)
    : entries;

  return (
    <div className="glossary-panel">
      {selectedEntry && (
        <section
          className="glossary-featured"
          style={{ borderLeftColor: accentColor }}
        >
          <p className="glossary-eyebrow">Variable seleccionada</p>
          <h3 className="glossary-title">{formatKey(selectedEntry[0])}</h3>
          <p className="glossary-description">{selectedEntry[1]}</p>
        </section>
      )}

      <dl className="glossary-list">
        {restEntries.map(([key, description]) => (
          <div key={key} className="glossary-item">
            <dt className="glossary-term">{formatKey(key)}</dt>
            <dd className="glossary-description">{description}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function getDisplayEntries(record: ElectoralRecord): [string, string | number][] {
  return Object.entries(record as Record<string, string | number>).filter(
    ([key]) =>
      !isMetadataKey(key) &&
      key !== "Provincia",
  ) as [string, string | number][];
}

function getGlossaryEntries(record: ElectoralRecord | null): GlossaryEntry[] {
  if (!record) return [];

  return Object.entries(record as Record<string, string | number>)
    .filter(([key, value]) => {
      const description = String(value ?? "").trim();
      return (
        !isMetadataKey(key) &&
        key !== "Provincia" &&
        description !== "" &&
        description !== "-"
      );
    })
    .map(([key, value]) => [key, String(value).trim()]);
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
  for (const [key, val] of Object.entries(record as Record<string, string | number>)) {
    if ((LAST_UPDATED_KEYS.has(key) || LAST_UPDATED_KEY_MATCHER.test(key)) && val) {
      return String(val);
    }
  }
  return "";
}

function isMetadataKey(key: string): boolean {
  return (
    EXCLUDED_FIELDS.has(key) ||
    LINK_KEYS.has(key) ||
    OBSERVACIONES_KEYS.has(key) ||
    LAST_UPDATED_KEYS.has(key) ||
    LAST_UPDATED_KEY_MATCHER.test(key)
  );
}

function formatKey(key: string): string {
  return key.replace(/\n/g, " ").trim();
}
