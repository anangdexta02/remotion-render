import React from "react";
import {useCurrentFrame} from "remotion";
import {COLORS, FACTS, NARRASI_4, SPEECH} from "../config";
import {lerp, mixColor, prog} from "../lib/anim";
import {Cutaway} from "../components/Cutaway";
import {Badge, Legend, TurnDial} from "../components/overlays";
import {SegmentShell} from "../components/SegmentShell";
import {KEY_TIP_FINAL_X, KEY_TIP_START_X} from "../lib/geometry";

/** 00:30 Kunci benar: semua sambungan sejajar di garis geser, garis jadi hijau, tidak ada yang melintang. */
export const Seg4RightKey: React.FC = () => {
  const f = useCurrentFrame();
  const tipX = lerp(KEY_TIP_START_X, KEY_TIP_FINAL_X, prog(f, 10, 110));
  const g = prog(f, 118, 140); // garis geser berubah hijau
  const shearColor = mixColor(COLORS.white, COLORS.green, g);
  const shearInk = mixColor(COLORS.navy, COLORS.green, g);
  const angle = 90 * prog(f, 195, 250);

  return (
    <SegmentShell text={NARRASI_4} speech={SPEECH[4]} fact={FACTS[4]}>
      <Cutaway variant="right" tipX={tipX} shearColor={shearColor} shearInk={shearInk}>
        <Legend opacity={1} />
        <TurnDial cx={250} cy={1520} angle={angle} tint={mixColor(COLORS.navy, COLORS.green, prog(f, 195, 215))} />
        <Badge cx={700} cy={1520} label="BISA DIPUTAR" color={COLORS.green} width={470} local={f - 205} />
      </Cutaway>
    </SegmentShell>
  );
};
