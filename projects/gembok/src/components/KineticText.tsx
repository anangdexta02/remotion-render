import React, {useMemo} from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {COLORS} from "../config";
import {FONT} from "../fonts";
import {clamp01} from "../lib/anim";
import {buildLines} from "../lib/narration";

type Props = {text: string; speechStart: number; speechEnd: number};

/** Teks kinetik satu baris di atas frame; kata muncul mengikuti waktu narasi. */
export const KineticText: React.FC<Props> = ({text, speechStart, speechEnd}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const lines = useMemo(
    () => buildLines(text, speechStart, speechEnd),
    [text, speechStart, speechEnd],
  );

  let lineIdx = -1;
  lines.forEach((l, i) => {
    if (frame >= l.start) lineIdx = i;
  });
  if (lineIdx < 0) return null;

  const line = lines[lineIdx];
  let active = 0;
  line.words.forEach((w, i) => {
    if (frame >= w.start) active = i;
  });
  const fontSize = Math.min(76, Math.floor(940 / (Math.max(line.text.length, 14) * 0.6)));

  return (
    <div
      style={{
        position: "absolute",
        top: 130,
        left: 0,
        right: 0,
        height: 190,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: fontSize * 0.28,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize,
        whiteSpace: "nowrap",
      }}
    >
      {line.words.map((w, i) => {
        const local = frame - w.start;
        const p =
          local < 0
            ? 0
            : spring({frame: local, fps, config: {damping: 12, stiffness: 210, mass: 0.5}});
        return (
          <span
            key={`${lineIdx}-${i}`}
            style={{
              display: "inline-block",
              opacity: clamp01(local / 3),
              transform: `translateY(${(1 - p) * 40}px) scale(${0.8 + 0.2 * p})`,
              color: i === active ? COLORS.accent : COLORS.navy,
            }}
          >
            {w.text}
          </span>
        );
      })}
    </div>
  );
};
