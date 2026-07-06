import { useRef, type MouseEvent, useLayoutEffect } from "react";
import { SVG_ID_TO_NAME } from "@/constants/provinces";
import { COLOR_DEFAULT } from "@/lib/colors";
import ArgentinaSVGRaw from "@/assets/argentina.svg?raw";

interface ArgentinaMapProps {
  colorMap: Record<string, string>;
  selectedProvince: string | null;
  onProvinceSelect: (provinceName: string) => void;
  onProvinceHover?: (provinceName: string | null) => void;
}

export function ArgentinaMap({
  colorMap,
  selectedProvince,
  onProvinceSelect,
  onProvinceHover,
}: ArgentinaMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Apply fill colors to SVG paths imperatively
  useLayoutEffect(() => {
    const svg = containerRef.current?.querySelector<SVGSVGElement>("svg");
    if (!svg) return;

    for (const [svgId, provinceName] of Object.entries(SVG_ID_TO_NAME)) {
      const el = svg.querySelector<SVGElement>(`#${CSS.escape(svgId)}`);
      if (!el) continue;

      // Malvinas follows Tierra del Fuego logic
      const effectiveName =
        provinceName === "Islas Malvinas"
          ? "Tierra del Fuego AIAS"
          : provinceName;

      const isSelected = selectedProvince === effectiveName;
      const fill = colorMap[effectiveName] ?? COLOR_DEFAULT;

      (el as SVGElement & { style: CSSStyleDeclaration }).style.fill = fill;
      (el as SVGElement & { style: CSSStyleDeclaration }).style.stroke =
        "#ffffff";
      (el as SVGElement & { style: CSSStyleDeclaration }).style.strokeWidth =
        "0.4";
      (el as SVGElement & { style: CSSStyleDeclaration }).style.cursor =
        "pointer";
      el.classList.toggle("map-province--selected", isSelected);
    }
  });

  function getProvinceName(target: Element): string | null {
    const path = target.closest<SVGElement>("[id]");
    if (!path) return null;
    const id = path.id;
    if (!id || id === "Layer_1_1_" || id === "Layer_2") return null;

    // Malvinas acts as Tierra del Fuego
    if (id === "1982") return "Tierra del Fuego AIAS";

    return SVG_ID_TO_NAME[id] ?? null;
  }

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    const name = getProvinceName(e.target as Element);
    if (name) {
      onProvinceSelect(name);
    }
  }

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (!onProvinceHover) return;
    const name = getProvinceName(e.target as Element);
    onProvinceHover(name ?? null);
  }

  function handleMouseLeave() {
    onProvinceHover?.(null);
  }

  return (
    <div
      ref={containerRef}
      className="map-container"
      onClick={handleClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Mapa interactivo de Argentina"
      // Inline the SVG as raw HTML for full DOM access
      dangerouslySetInnerHTML={{ __html: ArgentinaSVGRaw }}
    />
  );
}
