import { useRef, useEffect, type MouseEvent } from "react";
import { SVG_ID_TO_NAME } from "@/constants/provinces";
import { COLOR_DEFAULT, COLOR_NO_DATA, BRAND_PRIMARY, BRAND_DARK } from "@/lib/colors";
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
  useEffect(() => {
    const svg = containerRef.current?.querySelector<SVGSVGElement>("svg");
    if (!svg) return;

    for (const [svgId, provinceName] of Object.entries(SVG_ID_TO_NAME)) {
      if (svgId === "1982") continue;

      const el = svg.querySelector<SVGElement>(`#${CSS.escape(svgId)}`);
      if (!el) continue;

      const isSelected = selectedProvince === provinceName;
      const fill =
        provinceName === "Islas Malvinas"
          ? COLOR_NO_DATA
          : (colorMap[provinceName] ?? COLOR_DEFAULT);

      (el as SVGElement & { style: CSSStyleDeclaration }).style.fill = fill;
      (el as SVGElement & { style: CSSStyleDeclaration }).style.stroke = isSelected
        ? BRAND_DARK
        : "#ffffff";
      (el as SVGElement & { style: CSSStyleDeclaration }).style.strokeWidth = isSelected
        ? "1.6"
        : "0.4";
      (el as SVGElement & { style: CSSStyleDeclaration }).style.cursor =
        provinceName !== "Islas Malvinas" ? "pointer" : "default";
    }
  });

  function getProvinceName(target: Element): string | null {
    const path = target.closest<SVGElement>("[id]");
    if (!path) return null;
    const id = path.id;
    if (!id || id === "1982" || id === "Layer_1_1_" || id === "Layer_2")
      return null;
    return SVG_ID_TO_NAME[id] ?? null;
  }

  function handleClick(e: MouseEvent<HTMLDivElement>) {
    const name = getProvinceName(e.target as Element);
    if (name && name !== "Islas Malvinas") {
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
