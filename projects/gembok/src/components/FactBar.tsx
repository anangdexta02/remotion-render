import React from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {COLORS} from "../config";
import {FONT} from "../fonts";

type Props = {text?: string; chips?: string[]};

const pill = (bg: string, fontSize: number): React.CSSProperties => ({
  background: bg,
  border: `7px solid ${COLORS.navy}`,
  borderRadius: 60,
  padding: "18px 40px",
  fontFamily: FONT,
  fontWeight: 800,
  fontSize,
  color: COLORS.navy,
  textAlign: "center",
  maxWidth: 960,
});

/** Baris fakta kecil di bagian bawah frame (atau chip fakta di segmen penutup). */
export const FactBar: React.FC<Props> = ({text, chips}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  if (chips && chips.length) {
    const colors = [COLORS.brass, COLORS.keyWrong];
    return (
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          bottom: 110,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
        }}
      >
        {chips.map((c, i) => {
          const local = frame - (40 + i * 24);
          const p = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 12, stiffness: 160}});
          return (
            <div
              key={c}
              style={{
                ...pill(colors[i % colors.length], 46),
                opacity: Math.min(1, p * 2),
                transform: `translateY(${(1 - p) * 50}px) scale(${0.9 + 0.1 * p})`,
              }}
            >
              {c}
            </div>
          );
        })}
      </div>
    );
  }

  if (!text) return null;
  const local = frame - 24;
  const p = local < 0 ? 0 : spring({frame: local, fps, config: {damping: 14, stiffness: 140}});
  return (
    <div
      style={{
        position: "absolute",
        left: 60,
        right: 60,
        bottom: 110,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          ...pill(COLORS.white, 34),
          opacity: Math.min(1, p * 2),
          transform: `translateY(${(1 - p) * 30}px)`,
        }}
      >
        {text}
      </div>
    </div>
  );
};
