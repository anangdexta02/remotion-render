import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, FACTS, NARRASI_3, SPEECH} from "../config";
import {bump, lerp, mixColor, outCubic, prog} from "../lib/anim";
import {Cutaway} from "../components/Cutaway";
import {Badge, Legend, Ring, TurnDial} from "../components/overlays";
import {SegmentShell} from "../components/SegmentShell";
import {KEY_TIP_FINAL_X, KEY_TIP_START_X, PIN_X, SHEAR_Y, crossingFinal} from "../lib/geometry";

/** 00:20 Kunci salah: tepat SATU pin penggerak masih melintang (dilingkari merah). */
export const Seg3WrongKey: React.FC = () => {
  const f = useCurrentFrame();
  const crossing = crossingFinal("wrong"); // [2]

  const tipX = lerp(KEY_TIP_START_X, KEY_TIP_FINAL_X, prog(f, 10, 110));
  const b = Math.max(bump(f, 175, 26), bump(f, 217, 26));
  const angle = 15 * b + Math.sin(f * 2.4) * 1.6 * b;

  return (
    <SegmentShell text={NARRASI_3} speech={SPEECH[3]} fact={FACTS[3]}>
      <Cutaway variant="wrong" tipX={tipX}>
        <Legend opacity={1} />
        {crossing.map((i) => (
          <Ring key={i} cx={PIN_X[i]} cy={SHEAR_Y} r={64} progress={prog(f, 125, 150, outCubic)} />
        ))}
        <TurnDial cx={250} cy={1520} angle={angle} tint={mixColor(COLORS.navy, COLORS.red, b)} />
        <Badge cx={690} cy={1520} label="MACET" color={COLORS.red} width={300} local={f - 181} shakeX={b * Math.sin(f * 3) * 6} />
      </Cutaway>
    </SegmentShell>
  );
};
