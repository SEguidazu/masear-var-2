import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  ORDERED_PROVINCES,
  NATIONAL_PROVINCE_NAME,
} from "@/constants/provinces";
import { BRAND_PRIMARY } from "@/lib/colors";

interface ProvinceSelectorProps {
  selected: string | null;
  onSelect: (name: string) => void;
}

export function ProvinceSelector({
  selected,
  onSelect,
}: ProvinceSelectorProps) {
  return (
    <div className="province-selector">
      <Accordion type="single" collapsible>
        <AccordionItem value="scroll-provinces">
          <AccordionTrigger className="filter-label">
            Provincia / Nación
          </AccordionTrigger>
          <AccordionContent>
            <ScrollArea className="province-scroll">
              <ul
                className="province-list"
                role="listbox"
                aria-label="Lista de provincias"
              >
                {ORDERED_PROVINCES.map((name) => {
                  const isNational = name === NATIONAL_PROVINCE_NAME;
                  const isSelected = selected === name;
                  return (
                    <li
                      key={name}
                      role="option"
                      aria-selected={isSelected}
                      className={[
                        "province-item",
                        isSelected && "province-item--selected",
                        isNational && "province-item--national",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      style={
                        isSelected
                          ? { borderLeftColor: BRAND_PRIMARY }
                          : undefined
                      }
                      onClick={() => onSelect(name)}
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") onSelect(name);
                      }}
                    >
                      {name}
                    </li>
                  );
                })}
              </ul>
            </ScrollArea>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
