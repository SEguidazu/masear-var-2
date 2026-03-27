// Allow any string key access (needed for dynamic variable lookups)
export type DataRecord = Record<string, string | number>;

export interface EjecutivoRecord extends DataRecord {
  Provincia: string;
  "Mayoría requerida para ser electo en primera vuelta": string;
  "Ballotage ": string;
  "Elecciones Primarias": string;
  "Mandatos inmediatos permitidos": number | string;
  "Simultaneidad con elecciones nacionales": string;
  "Instrumento de sufragio": string;
  "Tipo de boleta": string;
  "Doble voto simultáneo y acumulativo (Ley de lemas)": string;
  "Forma de elección de la máxima autoridad judicial del distrito": string;
  "Ficha Limpia": string;
  Observaciones: string;
  "Última actualización": string;
}

export interface LegislativoRecord extends DataRecord {
  Provincia: string;
  "Sistema legislativo ": string;
  "Cantidad de representantes\n(Diputados)": number | string;
  "Cantidad de representantes\n(Legisladores)": number | string;
  "Cantidad de distritos para la elección de Diputados": number | string;
  "Cantidad de distritos para la elección de Legisladores": number | string;
  "Magnitud de los distritos\n(Diputados)": string;
  "Magnitud de los Distritos (Legisladores)": string;
  "Magnitud efectiva de los distritos\n(Diputados)": string;
  "Magnitud efectiva de los distritos\n(Legisladores)": string;
  "Porcentaje de recambio (Diputados)": string;
  "Porcentaje de recambio (Legisladores)": string;
  "Forma de recambio (Diputados)": string;
  "Forma de recambio (Legisladores)": string;
  "Duración del mandato (Diputados)": number | string;
  "Duración del mandato (Legisladores)": number | string;
  "Formula electoral (Diputados) ": string;
  "Formula electoral (Legisladores) ": string;
  "Cantidad de representantes\n(Senadores)": number | string;
  "Cantidad de distritos para la elección de Senadores": number | string;
  "Magnitud de los distritos\n(Senadores)": string;
  "Magnitud efectiva de los distritos\n(Senadores)": string;
  "Porcentaje de recambio (Senadores)": string;
  "Forma de recambio\n(Senadores)": string;
  "Duración del mandato (Senadores)": number | string;
  "Formula electoral (Senadores)": string;
  "Elecciones Primarias": string;
  "Simultaneidad con elecciones nacionales": string;
  "Umbral de exclusión elecciones generales": string;
  "Doble voto simultáneo y acumulativo (Ley de lemas)": string;
  "Ficha Limpia": string;
  "Legislación de Género": string;
  "Otros Cupos": string;
  Observaciones: string;
  "Última Actualización": string;
}

export interface ProvinciaRef {
  name: string;
  id: number;
}

export interface ApiResponse {
  ejecutivo: EjecutivoRecord[];
  legislativo: LegislativoRecord[];
  provincias: ProvinciaRef[];
}

export type SystemType = "ejecutivo" | "legislativo";

export type ElectoralRecord = EjecutivoRecord | LegislativoRecord;
