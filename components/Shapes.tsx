import { useId, type CSSProperties } from "react";

type ShapeProps = { size?: number; className?: string; style?: CSSProperties; color?: string };

export function HeartShape({ size = 24, className, style, color = "currentColor" }: ShapeProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        fill={color}
        d="M12 21.2s-7.6-4.6-10.1-9.4C.4 8.6 2.2 4.6 5.9 4.2c2.2-.2 4 .9 6.1 3.2 2.1-2.3 3.9-3.4 6.1-3.2 3.7.4 5.5 4.4 4 7.6-2.5 4.8-10.1 9.4-10.1 9.4z"
      />
    </svg>
  );
}

export function PetalShape({ size = 22, className, style }: ShapeProps) {
  const id = `petal${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE4EC" />
          <stop offset="55%" stopColor="#FFB6C1" />
          <stop offset="100%" stopColor="#FF69B4" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} d="M12 2C6.8 6.2 4.6 11.4 6.8 16.4 8.2 19.6 10.6 21.3 12 22c1.4-.7 3.8-2.4 5.2-5.6C19.4 11.4 17.2 6.2 12 2z" />
      <path d="M12 5v14" stroke="#fff" strokeOpacity=".5" strokeWidth=".8" />
    </svg>
  );
}

export function SparkleShape({ size = 16, className, style, color = "#fff" }: ShapeProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path fill={color} d="M12 0c.7 6.3 5.7 11.3 12 12-6.3.7-11.3 5.7-12 12-.7-6.3-5.7-11.3-12-12C6.3 11.3 11.3 6.3 12 0z" />
    </svg>
  );
}

export function ButterflyShape({ size = 34, className, style }: ShapeProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} style={style} aria-hidden="true">
      <g className="p-flap">
        <path fill="#FF69B4" fillOpacity=".85" d="M20 20C14 8 4 6 3 12s6 9 17 8z" />
        <path fill="#FFB6C1" fillOpacity=".9" d="M20 20c-8 2-13 8-10 12s9-2 10-12z" />
        <path fill="#FF69B4" fillOpacity=".85" d="M20 20c6-12 16-14 17-8s-6 9-17 8z" />
        <path fill="#FFB6C1" fillOpacity=".9" d="M20 20c8 2 13 8 10 12s-9-2-10-12z" />
      </g>
      <rect x="19.2" y="12" width="1.6" height="16" rx=".8" fill="#8B3A62" />
    </svg>
  );
}
