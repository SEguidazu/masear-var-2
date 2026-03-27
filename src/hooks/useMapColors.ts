import { useMemo } from "react";
import { buildColorMap } from "@/lib/colors";
import type { ElectoralRecord } from "@/types/electoral";

interface UseMapColorsResult {
  colorMap: Record<string, string>;
}

export function useMapColors(
  records: ElectoralRecord[],
  variable: string
): UseMapColorsResult {
  const colorMap = useMemo(() => {
    if (!variable || records.length === 0) return {};
    // ElectoralRecord extends DataRecord (Record<string, string|number>), cast is safe
    return buildColorMap(records, variable);
  }, [records, variable]);

  return { colorMap };
}
