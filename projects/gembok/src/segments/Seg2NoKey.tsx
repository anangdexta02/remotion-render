import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, FACTS, NARRASI_2, SPEECH} from "../config";
import {bump, mixColor, outCubic, prog} from "../lib/anim";
import {Cutaway} from "../components/Cutaway";
import {Badge, Legend, Ring, TurnDial} from "../components/overlays";
import {SegmentShell} from "../components/SegmentShell";
import {PIN_X, SHEAR_Y, crossingFinal} from "../lib/geometry";

/** 00:10 Tanpa kunci: SEMUA (5) pin penggerak melintang garis geser, silinder macet. */
export const Seg2NoKey: React.FC = () => {
  const f = useCurrentFrame();
  const crossing = crossingFinal("none"); // [0,1,2,3,4]

  // pegas menekan pin ke bawah, memantul kecil lalu diam
  const raw = f < 4 ? 30 : 30 * Math.exp(-(f - 4) * 0.12) * Math.cos((f - 4) * 0.5);
  const lift = Math.max(0, raw);

  const shearReveal = prog(f, 55, 90);
  const b = Math.max(bump(f, 180, 26), bump(f, 222, 26));
  const angle = 15 * b + Math.sin(f * 2.4) * 1.6 * b;

  return (
    <SegmentShell text={NARRASI_2} speech={SPEECH[2]} fact={FACTS[2]}>
      <Cutaway variant="none" lift={lift} shearReveal={shearReveal}>
        <Legend opacity={prog(f, 8, 28)} />
        {crossing.map((i, n) => (
          <Ring key={i} cx={PIN_X[i]} cy={SHEAR_Y} progress={prog(f, 125 + n * 8, 145 + n * 8, outCubic)} />
        ))}
        <TurnDial cx={250} cy={1520} angle={angle} tint={mixColor(COLORS.navy, COLORS.red, b)} />
        <Badge cx={690} cy={1520} label="MACET" color={COLORS.red} width={300} local={f - 186} shakeX={b * Math.sin(f * 3) * 6} />
      </Cutaway>
    </SegmentShell>
  );
};
