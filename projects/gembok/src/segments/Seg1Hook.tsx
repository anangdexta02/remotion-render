import React from "react";
import {useCurrentFrame} from "remotion";
import {FACTS, NARRASI_1, SPEECH} from "../config";
import {outCubic, prog} from "../lib/anim";
import {PadlockScene} from "../components/Padlock";
import {SegmentShell} from "../components/SegmentShell";

/** 00:00 Hook: kunci masuk, diputar, cantolan terangkat terbuka. */
export const Seg1Hook: React.FC = () => {
  const f = useCurrentFrame();
  const keyProgress = prog(f, 28, 100, outCubic);
  const turn = prog(f, 112, 160);
  const open = prog(f, 172, 236, outCubic);
  return (
    <SegmentShell text={NARRASI_1} speech={SPEECH[1]} fact={FACTS[1]} fadeIn={false}>
      <PadlockScene keyProgress={keyProgress} keyVisible turn={turn} open={open} />
    </SegmentShell>
  );
};
