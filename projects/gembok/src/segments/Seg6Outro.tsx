import React from "react";
import {FINAL_CHIPS, NARRASI_6, SPEECH} from "../config";
import {PadlockScene} from "../components/Padlock";
import {SegmentShell} from "../components/SegmentShell";

/** 00:50 Penutup: gembok terbuka + dua chip fakta. */
export const Seg6Outro: React.FC = () => (
  <SegmentShell text={NARRASI_6} speech={SPEECH[6]} chips={FINAL_CHIPS} fadeOut={false}>
    <PadlockScene keyProgress={1} keyVisible={false} turn={1} open={1} />
  </SegmentShell>
);
