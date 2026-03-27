import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SystemType } from "@/types/electoral";

interface SystemSelectorProps {
  value: SystemType;
  onChange: (system: SystemType) => void;
}

const SYSTEM_LABELS: Record<SystemType, string> = {
  ejecutivo: "Sistema Ejecutivo",
  legislativo: "Sistema Legislativo",
};

export function SystemSelector({ value, onChange }: SystemSelectorProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as SystemType)}>
      <TabsList className="system-tabs">
        {(Object.keys(SYSTEM_LABELS) as SystemType[]).map((system) => (
          <TabsTrigger key={system} value={system} className="system-tab">
            {SYSTEM_LABELS[system]}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
