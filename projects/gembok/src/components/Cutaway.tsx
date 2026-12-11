import React from "react";
import {COLORS} from "../config";
import {FONT} from "../fonts";
import {
  CAVITY,
  CEIL_Y,
  CHAMBER_W,
  DRIVER_LEN,
  HOUSING,
  KEY_BLADE_LEN,
  KEY_BOTTOM,
  KEY_PIN_LEN,
  KeyVariant,
  PIN_W,
  PIN_X,
  PLUG,
  SHEAR_Y,
  computePins,
  profilePoints,
  valleysFor,
} from "../lib/geometry";

const N = COLORS.navy;

type Props = {
  variant: KeyVariant;
  tipX?: number; // posisi ujung kunci (x dunia)
  lift?: number; // angkat pin (animasi settle tanpa kunci)
  shearReveal?: number; // 0..1 garis geser tergambar dari kiri
  shearColor?: string; // warna garis geser (putih / hijau)
  shearInk?: string; // warna tepi label
  children?: React.ReactNode; // overlay (lingkaran merah, dial, badge, legenda)
};

const springPath = (x: number, y1: number, y2: number) => {
  const n = 14; // 7 lilitan, jumlah konstan: makin pendek makin rapat
  const amp = 20;
  const len = y2 - y1;
  const pts = [`${x},${y1}`];
  for (let i = 1; i < n; i++) pts.push(`${x + (i % 2 ? amp : -amp)},${y1 + (len * i) / n}`);
  pts.push(`${x},${y2}`);
  return "M " + pts.join(" L ");
};

const KeyShape: React.FC<{variant: "wrong" | "right"; tipX: number}> = ({variant, tipX}) => {
  const pts = profilePoints(valleysFor(variant));
  const top = pts.map(([k, y]) => `${-k} ${y}`);
  const d =
    `M ${top[0]} ` +
    top.slice(1).map((p) => `L ${p}`).join(" ") +
    ` L ${-KEY_BLADE_LEN} ${KEY_BOTTOM} L -22 ${KEY_BOTTOM} L 0 1245 Z`;
  const fill = variant === "wrong" ? COLORS.keyWrong : COLORS.keyRight;
  return (
    <g transform={`translate(${tipX} 0)`}>
      <path d={d} fill={fill} stroke={N} strokeWidth={8} strokeLinejoin="round" />
      <line x1={-60} y1={1235} x2={-690} y2={1235} stroke={N} strokeWidth={5} opacity={0.3} />
      {/* gagang (bow) */}
      <rect x={-840} y={1040} width={150} height={220} rx={56} fill={fill} stroke={N} strokeWidth={8} />
      <circle cx={-790} cy={1150} r={28} fill={COLORS.bg} stroke={N} strokeWidth={7} />
    </g>
  );
};

/** Potongan silinder dengan 5 tumpukan pin. Kamera statis; geometri dari lib/geometry. */
export const Cutaway: React.FC<Props> = ({
  variant,
  tipX = 0,
  lift = 0,
  shearReveal = 1,
  shearColor = COLORS.white,
  shearInk = N,
  children,
}) => {
  const pins = computePins(variant, tipX, lift);
  const H = HOUSING;
  const lineX0 = 140;
  const lineX1 = 905;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{position: "absolute", left: 0, top: 0}}
    >
      <defs>
        <pattern id="hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="22" stroke={N} strokeWidth="3" opacity="0.13" />
        </pattern>
        <clipPath id="shearReveal">
          <rect x={lineX0 - 6} y={SHEAR_Y - 40} width={(lineX1 - lineX0 + 12) * shearReveal} height={80} />
        </clipPath>
      </defs>

      {/* rumah gembok + silinder (plug), permukaan potongan berarsir */}
      <rect x={H.x} y={H.y} width={H.w} height={H.h} rx={40} fill={COLORS.brassDark} />
      <rect x={H.x} y={H.y} width={H.w} height={H.h} rx={40} fill="url(#hatch)" />
      <rect x={PLUG.x} y={PLUG.y} width={PLUG.w} height={PLUG.h} fill={COLORS.brass} />
      <rect x={PLUG.x} y={PLUG.y} width={PLUG.w} height={PLUG.h} fill="url(#hatch)" />

      {/* rongga: ruang pin (menembus garis geser) + lubang kunci terbuka di muka silinder */}
      {PIN_X.map((x) => (
        <rect
          key={x}
          x={x - CHAMBER_W / 2}
          y={CEIL_Y}
          width={CHAMBER_W}
          height={CAVITY.y - CEIL_Y}
          fill={COLORS.interior}
          stroke={N}
          strokeWidth={6}
        />
      ))}
      <rect x={CAVITY.x} y={CAVITY.y} width={CAVITY.w} height={CAVITY.h} fill={COLORS.interior} />
      <path d={`M ${CAVITY.x} ${CAVITY.y} H ${CAVITY.x + CAVITY.w} V ${CAVITY.y + CAVITY.h} H ${CAVITY.x}`} fill="none" stroke={N} strokeWidth={6} />

      {/* garis tepi rumah + silinder (tanpa garis di y = SHEAR_Y; hanya garis geser putus-putus) */}
      <path
        d={`M 140 1010 V 580 Q 140 540 180 540 H 900 Q 940 540 940 580 V 1340 Q 940 1380 900 1380 H 180 Q 140 1380 140 1340 V 1290`}
        fill="none"
        stroke={N}
        strokeWidth={10}
        strokeLinejoin="round"
      />
      <path d="M 140 1010 V 900 M 140 1290 V 1320 H 900 V 900" fill="none" stroke={N} strokeWidth={8} strokeLinejoin="round" />

      {/* kunci */}
      {variant !== "none" && <KeyShape variant={variant} tipX={tipX} />}

      {/* tumpukan pin: pegas, pin penggerak, pin kunci */}
      {pins.map((p, i) => (
        <g key={i}>
          <path d={springPath(p.x, CEIL_Y, p.driverTop)} fill="none" stroke={N} strokeWidth={13} strokeLinejoin="round" />
          <path d={springPath(p.x, CEIL_Y, p.driverTop)} fill="none" stroke={COLORS.spring} strokeWidth={6} strokeLinejoin="round" />
          <rect x={p.x - PIN_W / 2} y={p.driverTop} width={PIN_W} height={DRIVER_LEN} rx={6} fill={COLORS.driverPin} stroke={N} strokeWidth={7} />
          <path
            d={`M ${p.x - PIN_W / 2} ${p.keyTop} H ${p.x + PIN_W / 2} V ${p.bottom - 26} L ${p.x} ${p.bottom} L ${p.x - PIN_W / 2} ${p.bottom - 26} Z`}
            fill={COLORS.keyPin}
            stroke={N}
            strokeWidth={7}
            strokeLinejoin="round"
          />
        </g>
      ))}

      {/* garis geser: SATU garis putus-putus lurus, posisi sama di segmen 2, 3, 4 */}
      <g clipPath="url(#shearReveal)">
        <line x1={lineX0} y1={SHEAR_Y} x2={lineX1} y2={SHEAR_Y} stroke={N} strokeWidth={14} strokeDasharray="30 12" strokeDashoffset={4} />
        <line x1={lineX0} y1={SHEAR_Y} x2={lineX1} y2={SHEAR_Y} stroke={shearColor} strokeWidth={7} strokeDasharray="22 20" />
      </g>
      <g opacity={Math.min(1, shearReveal * 1.5)}>
        <rect x={905} y={SHEAR_Y - 26} width={150} height={52} rx={26} fill={COLORS.white} stroke={shearInk} strokeWidth={6} />
        <text x={980} y={SHEAR_Y} textAnchor="middle" dy="0.35em" fontFamily={FONT} fontWeight={900} fontSize={19} fill={shearInk}>
          GARIS GESER
        </text>
      </g>

      {children}
    </svg>
  );
};

export const KEY_PIN_COUNT = KEY_PIN_LEN.length; // 5
