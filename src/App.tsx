import { useState, useMemo } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ArgentinaMap } from "@/components/map/ArgentinaMap";
import { MapLegend } from "@/components/map/MapLegend";
import { SystemSelector } from "@/components/filters/SystemSelector";
import { VariableSelector } from "@/components/filters/VariableSelector";
import { ProvinceSelector } from "@/components/filters/ProvinceSelector";
import { InfoPanel } from "@/components/panel/InfoPanel";
import { useElectoralData } from "@/hooks/useElectoralData";
import { useMapColors } from "@/hooks/useMapColors";

import type { ElectoralRecord, SystemType } from "@/types/electoral";
import { BRAND_PRIMARY } from "@/lib/colors";

export default function App() {
  const { data, loading, error } = useElectoralData();

  const [system, setSystem] = useState<SystemType>("ejecutivo");
  const [selectedVariable, setSelectedVariable] = useState<string>("");
  const [selectedProvince, setSelectedProvince] = useState<string | null>(null);
  const [hoveredProvince, setHoveredProvince] = useState<string | null>(null);

  // Get records and glossary metadata for the active system
  const activeSystemData = useMemo(() => {
    if (!data) return { records: [] as ElectoralRecord[], glossaryRecord: null as ElectoralRecord | null };

    const systemRecords = data[system] as ElectoralRecord[];
    const glossaryRecord =
      systemRecords.find((record) => isGlossaryRecord(record)) ?? null;
    const records = systemRecords.filter((record) => !isGlossaryRecord(record));

    return { records, glossaryRecord };
  }, [data, system]);

  const records = useMemo<ElectoralRecord[]>(() => {
    return activeSystemData.records;
  }, [activeSystemData.records]);

  const glossaryRecord = activeSystemData.glossaryRecord;

  // Reset variable when system changes
  function handleSystemChange(newSystem: SystemType) {
    setSystem(newSystem);
    setSelectedVariable("");
  }

  // Build color map
  const { colorMap } = useMapColors(records, selectedVariable);

  // Get record for selected province
  const selectedRecord = useMemo<ElectoralRecord | null>(() => {
    if (!selectedProvince || records.length === 0) return null;
    const match = (records as unknown as Array<Record<string, unknown>>).find(
      (r) => r["Provincia"] === selectedProvince
    );
    return (match as unknown as ElectoralRecord) ?? null;
  }, [records, selectedProvince]);

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loading-spinner" />
        <p>Cargando datos electorales…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app-error">
        <p>⚠️ Error al cargar los datos: {error}</p>
      </div>
    );
  }

  const displayHover = hoveredProvince && hoveredProvince !== selectedProvince;

  return (
    <TooltipProvider>
      <div className="app-layout">
        {/* ── Header ── */}
        <header className="app-header">
          <div className="header-brand">
            <span className="header-dot" style={{ background: BRAND_PRIMARY }} />
            <h1 className="header-title">Sistemas Electorales de Argentina</h1>
          </div>
          <p className="header-sub">
            Explorá y comparé los sistemas electorales de cada provincia y la Nación
          </p>
        </header>

        {/* ── Main ── */}
        <main className="app-main">
          {/* LEFT SIDEBAR */}
          <aside className="sidebar sidebar--left">
            <div className="sidebar-section">
              <SystemSelector value={system} onChange={handleSystemChange} />
            </div>
            <div className="sidebar-section">
              <VariableSelector
                records={records}
                value={selectedVariable}
                onChange={setSelectedVariable}
              />
            </div>
            <div className="sidebar-section sidebar-section--grow">
              <ProvinceSelector
                selected={selectedProvince}
                onSelect={setSelectedProvince}
              />
            </div>
          </aside>

          {/* CENTER: MAP */}
          <section className="map-section">
            {/* Hover label */}
            {displayHover && (
              <div className="hover-label">
                <span>{hoveredProvince}</span>
              </div>
            )}

            <ArgentinaMap
              colorMap={colorMap}
              selectedProvince={selectedProvince}
              onProvinceSelect={(name) => {
                setSelectedProvince((prev) => (prev === name ? null : name));
              }}
              onProvinceHover={setHoveredProvince}
            />

            {selectedVariable && records.length > 0 && (
              <MapLegend records={records} variable={selectedVariable} />
            )}
          </section>

          {/* RIGHT SIDEBAR */}
          <aside className="sidebar sidebar--right">
            <InfoPanel
              record={selectedRecord}
              glossaryRecord={glossaryRecord}
              selectedVariable={selectedVariable}
              system={system}
              provinceName={selectedProvince}
            />
          </aside>
        </main>

        {/* ── Footer ── */}
        <footer className="app-footer">
          <p>
            Datos actualizados al{" "}
            {selectedRecord
              ? ((selectedRecord as Record<string, string | number>)["Última Actualización"] ??
                  (selectedRecord as Record<string, string | number>)["Última actualización"] ??
                  "—")
              : "—"}
          </p>
        </footer>
      </div>
    </TooltipProvider>
  );
}

function isGlossaryRecord(record: ElectoralRecord): boolean {
  const province = String((record as Record<string, unknown>)["Provincia"] ?? "");
  return province.trim().toLowerCase() === "glosario";
}
