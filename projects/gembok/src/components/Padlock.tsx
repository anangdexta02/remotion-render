import React from "react";
import {COLORS} from "../config";
import {clamp01, inOut, outCubic} from "../lib/anim";

type Props = {
  keyProgress: number; // 0 = kunci jauh di depan lubang, 1 = masuk penuh
  keyVisible: boolean;
  turn: number; // 0..1 -> 0..90 derajat searah jarum jam
  open: number; // 0..1 cantolan terangkat dan terbuka
};

const N = COLORS.navy;
const K = {x: 540, y: 1110}; // pusat lubang kunci

/** Gembok kuningan tampilan normal, tergantung di pintu, selalu di tengah frame. */
export const PadlockScene: React.FC<Props> = ({keyProgress, keyVisible, turn, open}) => {
  const lift = 70 * outCubic(clamp01(open / 0.4));
  const swing = 26 * inOut(clamp01((open - 0.35) / 0.65));
  const angle = turn * 90;

  // Kunci terlihat "mendekat" dari arah penonton: kepala kunci mengecil & bergeser ke lubang
  const r = 1 - keyProgress;
  const H = {x: K.x + 330 * r, y: K.y + 350 * r};
  const s = 1 + 0.75 * r;

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{position: "absolute", left: 0, top: 0}}
    >
      <defs>
        <clipPath id="bodyClip">
          <rect x={270} y={880} width={540} height={420} rx={70} />
        </clipPath>
      </defs>

      {/* pintu */}
      <rect x={70} y={330} width={940} height={1170} rx={40} fill={COLORS.door} stroke={N} strokeWidth={12} />
      {[305, 540, 775].map((x) => (
        <line key={x} x1={x} y1={352} x2={x} y2={1478} stroke={COLORS.doorDark} strokeWidth={8} />
      ))}

      {/* cantolan (di belakang badan) */}
      <g transform={`translate(0 ${-lift}) rotate(${swing} 720 880)`}>
        <path d="M 360 968 V 720 A 180 180 0 0 1 720 720 V 968" fill="none" stroke={N} strokeWidth={76} />
        <path d="M 360 960 V 720 A 180 180 0 0 1 720 720 V 960" fill="none" stroke={COLORS.steel} strokeWidth={52} />
        <path d="M 384 940 V 720 A 156 156 0 0 1 696 720" fill="none" stroke={COLORS.steelLight} strokeWidth={8} strokeLinecap="round" opacity={0.8} />
      </g>

      {/* badan gembok */}
      <rect x={270} y={880} width={540} height={420} rx={70} fill={COLORS.brass} />
      <g clipPath="url(#bodyClip)">
        <rect x={270} y={880} width={540} height={110} fill={COLORS.brassLight} opacity={0.7} />
        <rect x={270} y={1220} width={540} height={90} fill={COLORS.brassDark} />
      </g>
      <rect x={270} y={880} width={540} height={420} rx={70} fill="none" stroke={N} strokeWidth={12} />
      <circle cx={318} cy={935} r={12} fill={COLORS.brassDark} stroke={N} strokeWidth={5} />
      <circle cx={762} cy={935} r={12} fill={COLORS.brassDark} stroke={N} strokeWidth={5} />
      <rect x={315} y={985} width={450} height={225} rx={44} fill={COLORS.brassLight} stroke={N} strokeWidth={8} />

      {/* lubang kunci: silinder (plug) yang berputar bersama kunci */}
      <circle cx={K.x} cy={K.y} r={90} fill={COLORS.steel} stroke={N} strokeWidth={10} />
      <g transform={`rotate(${angle} ${K.x} ${K.y})`}>
        <circle cx={K.x} cy={K.y} r={62} fill={COLORS.steelLight} stroke={N} strokeWidth={8} />
        <circle cx={K.x} cy={K.y - 14} r={14} fill={N} />
        <rect x={K.x - 11} y={K.y - 14} width={22} height={44} rx={6} fill={N} />
      </g>

      {/* kunci (kepala kunci tampak dari depan) */}
      {keyVisible && (
        <g>
          {r > 0.001 && (
            <>
              <line x1={K.x} y1={K.y} x2={H.x} y2={H.y} stroke={N} strokeWidth={46} strokeLinecap="round" />
              <line x1={K.x} y1={K.y} x2={H.x} y2={H.y} stroke={COLORS.keyRight} strokeWidth={30} strokeLinecap="round" />
            </>
          )}
          <g transform={`translate(${H.x} ${H.y}) rotate(${angle}) scale(${s})`}>
            <rect x={-52} y={-52} width={226} height={104} rx={52} fill={COLORS.keyRight} stroke={N} strokeWidth={9} vectorEffect="non-scaling-stroke" />
            <circle cx={120} cy={0} r={20} fill={COLORS.bg} stroke={N} strokeWidth={7} vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      )}
    </svg>
  );
};
