import { useEffect, useRef, useState } from "react";

function AnimatedPathSvg({ d, strokeWidth = 2 }) {
  const pathRef = useRef(null);
  const [ready, setReady] = useState(false);
  const [length, setLength] = useState(1000);

  useEffect(() => {
    if (!pathRef.current) return;
    const measured = pathRef.current.getTotalLength();
    setLength(measured);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [d]);

  return (
    <path
      ref={pathRef}
      d={d}
      stroke="#FF6B00"
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        strokeDasharray: length,
        strokeDashoffset: ready ? 0 : length,
        transition: "stroke-dashoffset 2s ease-in-out",
      }}
    />
  );
}

export default AnimatedPathSvg;
