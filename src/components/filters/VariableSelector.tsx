import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { EXCLUDED_FIELDS } from "@/constants/provinces";
import type { ElectoralRecord } from "@/types/electoral";

interface VariableSelectorProps {
  records: ElectoralRecord[];
  value: string;
  onChange: (variable: string) => void;
}

export function VariableSelector({
  records,
  value,
  onChange,
}: VariableSelectorProps) {
  const variables = getVariableKeys(records);

  if (variables.length === 0) {
    return <p className="no-variables">No hay variables disponibles</p>;
  }

  return (
    <div className="variable-selector">
      <label className="filter-label" htmlFor="variable-select">
        Variable a visualizar
      </label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger id="variable-select" className="variable-trigger">
          <SelectValue placeholder="Seleccionar variable…" />
        </SelectTrigger>
        <SelectContent className="variable-content">
          <SelectGroup>
            {variables.map((v) => (
              <SelectItem key={v} value={v} className="variable-item">
                {formatKey(v)}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}

function getVariableKeys(records: ElectoralRecord[]): string[] {
  if (records.length === 0) return [];
  const firstRecord = records[0] as Record<string, unknown>;
  return Object.keys(firstRecord).filter(
    (k) =>
      !EXCLUDED_FIELDS.has(k) &&
      // Skip keys where all values are empty
      records.some((r) => {
        const v = (r as Record<string, unknown>)[k];
        return v !== "" && v !== null && v !== undefined;
      }),
  );
}

function formatKey(key: string): string {
  return key.replace(/\n/g, " ").trim();
}
