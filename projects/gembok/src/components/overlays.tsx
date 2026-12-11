import React from "react";
import {spring, useVideoConfig} from "remotion";
import {COLORS} from "../config";
import {FONT} from "../fonts";

const N = COLORS.navy;

/** Lingkaran merah: pin penggerak yang masih melintang garis geser. */
export const Ring: React.FC<{cx: number; cy: number; progress: number; r?: number}> = ({
  cx,
  cy,
  progress,
  r = 58,
}) => {
  if (progress <= 0) return null;
  const c = 2 * Math.PI * r;
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="none"
      stroke={COLORS.red}
      strokeWidth={10}
      strokeLinecap="round"
      strokeDasharray={c}
      strokeDashoffset={c * (1 - progress)}
      transform={`rotate(-90 ${cx} ${cy})`}
    />
  );
};

/** Dial indikator putar silinder. angle = derajat searah jarum jam dari atas. */
export const TurnDial: React.FC<{cx: number; cy: number; angle: number; tint: string}> = ({
  cx,
  cy,
  angle,
  tint,
}) => {
  const pol = (rad: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return {x: cx + rad * Math.sin(a), y: cy - rad * Math.cos(a)};
  };
  const R = 96;
  const a0 = -50;
  const a1 = 60;
  const p0 = pol(R, a0);
  const p1 = pol(R, a1);
  const a = (a1 * Math.PI) / 180;
  const dir = {x: Math.cos(a), y: Math.sin(a)};
  const u = {x: Math.sin(a), y: -Math.cos(a)};
  const tip = {x: p1.x + dir.x * 26, y: p1.y + dir.y * 26};
  const b1 = {x: p1.x + u.x * 15, y: p1.y + u.y * 15};
  const b2 = {x: p1.x - u.x * 15, y: p1.y - u.y * 15};
  return (
    <g>
      <path d={`M ${p0.x} ${p0.y} A ${R} ${R} 0 0 1 ${p1.x} ${p1.y}`} fill="none" stroke={tint} strokeWidth={9} strokeLinecap="round" />
      <polygon points={`${tip.x},${tip.y} ${b1.x},${b1.y} ${b2.x},${b2.y}`} fill={tint} stroke={tint} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={cx} cy={cy} r={64} fill={COLORS.white} stroke={N} strokeWidth={9} />
      <g transform={`rotate(${angle} ${cx} ${cy})`}>
        <line x1={cx} y1={cy} x2={cx} y2={cy - 44} stroke={N} strokeWidth={12} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={11} fill={N} />
      </g>
      <text x={cx} y={cy + 150} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={28} fill={N}>
        Putar silinder
      </text>
    </g>
  );
};

/** Badge pop-up (MACET / BISA DIPUTAR). local = frame sejak muncul. */
export const Badge: React.FC<{
  cx: number;
  cy: number;
  label: string;
  color: string;
  width: number;
  local: number;
  shakeX?: number;
}> = ({cx, cy, label, color, width, local, shakeX = 0}) => {
  const {fps} = useVideoConfig();
  if (local < 0) return null;
  const s = spring({frame: local, fps, config: {damping: 9, stiffness: 220, mass: 0.6}});
  return (
    <g transform={`translate(${cx + shakeX} ${cy}) scale(${s})`}>
      <rect x={-width / 2} y={-50} width={width} height={100} rx={50} fill={color} stroke={N} strokeWidth={8} />
      <text textAnchor="middle" dy="0.35em" fontFamily={FONT} fontWeight={900} fontSize={54} fill={COLORS.white}>
        {label}
      </text>
    </g>
  );
};

/** Legenda warna: pegas, pin penggerak, pin kunci. */
export const Legend: React.FC<{opacity: number}> = ({opacity}) => {
  const items = [
    {x: 202, color: COLORS.spring, label: "Pegas"},
    {x: 379, color: COLORS.driverPin, label: "Pin penggerak"},
    {x: 686, color: COLORS.keyPin, label: "Pin kunci"},
  ];
  return (
    <g opacity={opacity}>
      {items.map((it) => (
        <g key={it.label}>
          <circle cx={it.x + 16} cy={455} r={16} fill={it.color} stroke={N} strokeWidth={6} />
          <text x={it.x + 42} y={455} dy="0.35em" fontFamily={FONT} fontWeight={800} fontSize={30} fill={N}>
            {it.label}
          </text>
        </g>
      ))}
    </g>
  );
};
