import React from "react";
import {useCurrentFrame} from "remotion";
import {FACTS, NARRASI_5, SPEECH} from "../config";
import {outCubic, prog} from "../lib/anim";
import {PadlockScene} from "../components/Padlock";
import {SegmentShell} from "../components/SegmentShell";

/** 00:40 Tampilan normal: silinder berputar, cantolan terangkat dan terbuka. */
export const Seg5Unlock: React.FC = () => {
  const f = useCurrentFrame();
  const turn = prog(f, 20, 110);
  const open = prog(f, 125, 215, outCubic);
  return (
    <SegmentShell text={NARRASI_5} speech={SPEECH[5]} fact={FACTS[5]}>
      <PadlockScene keyProgress={1} keyVisible turn={turn} open={open} />
    </SegmentShell>
  );
};
