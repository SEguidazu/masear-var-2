import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SystemType } from "@/types/electoral";

interface SystemSelectorProps {
  value: SystemType;
  onChange: (system: SystemType) => void;
}

const SYSTEM_LABELS: Record<SystemType, { text: string; src: string }> = {
  ejecutivo: {
    text: "Sistema Ejecutivo",
    src: "/casa-rosada.png",
  },
  legislativo: {
    text: "Sistema Legislativo",
    src: "/congreso.png",
  },
};

export function SystemSelector({ value, onChange }: SystemSelectorProps) {
  return (
    <Tabs value={value} onValueChange={(v) => onChange(v as SystemType)}>
      <TabsList className="system-tabs">
        {(Object.keys(SYSTEM_LABELS) as SystemType[]).map((system) => (
          <TabsTrigger key={system} value={system} className="system-tab">
            <img
              src={SYSTEM_LABELS[system].src}
              alt=""
              aria-hidden="true"
              className="system-icon"
            />
            {SYSTEM_LABELS[system].text}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
