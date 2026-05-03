import { useEffect, useRef } from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

/** Tekent SVG-paden één keer in 2s (stroke-dashoffset per element). */
export function AnimatedStrokeGroup({ children, className }: Props) {
  const ref = useRef<SVGGElement>(null);

  useEffect(() => {
    const g = ref.current;
    if (!g) return;
    const els = g.querySelectorAll<SVGGeometryElement>("path, line, rect, polyline, circle, ellipse");
    els.forEach((el) => {
      try {
        const len = "getTotalLength" in el && typeof el.getTotalLength === "function" ? el.getTotalLength() : 0;
        el.style.strokeDasharray = String(len);
        el.style.strokeDashoffset = String(len);
        el.style.transition = "stroke-dashoffset 2s ease-in-out";
      } catch {
        /* ignore */
      }
    });
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.forEach((el) => {
          el.style.strokeDashoffset = "0";
        });
      });
    });
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <g ref={ref} className={className}>
      {children}
    </g>
  );
}
