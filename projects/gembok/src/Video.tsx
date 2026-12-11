import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {COLORS, SEG_FRAMES} from "./config";
import {Seg1Hook} from "./segments/Seg1Hook";
import {Seg2NoKey} from "./segments/Seg2NoKey";
import {Seg3WrongKey} from "./segments/Seg3WrongKey";
import {Seg4RightKey} from "./segments/Seg4RightKey";
import {Seg5Unlock} from "./segments/Seg5Unlock";
import {Seg6Outro} from "./segments/Seg6Outro";

const SEGMENTS = [Seg1Hook, Seg2NoKey, Seg3WrongKey, Seg4RightKey, Seg5Unlock, Seg6Outro];

export const PinTumblerExplainer: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: COLORS.bg}}>
    {SEGMENTS.map((Seg, i) => (
      <Sequence key={i} from={i * SEG_FRAMES} durationInFrames={SEG_FRAMES}>
        <Seg />
      </Sequence>
    ))}
  </AbsoluteFill>
);
