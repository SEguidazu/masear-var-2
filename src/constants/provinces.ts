// Maps SVG path numeric id → Province name (as returned by API)
export const SVG_ID_TO_NAME: Record<string, string> = {
  "0": "CABA",
  "1": "Buenos Aires",
  "2": "Catamarca",
  "3": "Córdoba",
  "4": "Corrientes",
  "5": "Entre Ríos",
  "6": "Jujuy",
  "7": "Mendoza",
  "8": "La Rioja",
  "9": "Salta",
  "10": "San Juan",
  "11": "San Luis",
  "12": "Santa Fe",
  "13": "Santiago del Estero",
  "14": "Tucumán",
  "15": "Chaco",
  "16": "Chubut",
  "17": "Formosa",
  "18": "Misiones",
  "19": "Neuquén",
  "20": "La Pampa",
  "21": "Río Negro",
  "22": "Santa Cruz",
  "23": "Tierra del Fuego AIAS",
  "24": "Argentina", // national entry
  "no_def": "CABA", // fallback shape
  "1982": "Islas Malvinas",
};

export const NATIONAL_PROVINCE_NAME = "Argentina";

// Province names list (same order as API provincias, national first)
export const ORDERED_PROVINCES = [
  "Argentina",
  "Buenos Aires",
  "CABA",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego AIAS",
  "Tucumán",
];

// Fields excluded from the variable selector (structural, not informational)
export const EXCLUDED_FIELDS = new Set([
  "Provincia",
  "Observaciones",
  "Última Actualización",
  "Última actualización",
  "Última_Actualización",
]);
