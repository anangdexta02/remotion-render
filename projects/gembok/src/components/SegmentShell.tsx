import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {SEG_FRAMES, SpeechWindow, SPEECH_DEFAULT} from "../config";
import {linear, prog} from "../lib/anim";
import {FactBar} from "./FactBar";
import {KineticText} from "./KineticText";

type Props = {
  text: string;
  speech?: SpeechWindow;
  fact?: string;
  chips?: string[];
  fadeIn?: boolean;
  fadeOut?: boolean;
  children: React.ReactNode;
};

export const SegmentShell: React.FC<Props> = ({
  text,
  speech = SPEECH_DEFAULT,
  fact,
  chips,
  fadeIn = true,
  fadeOut = true,
  children,
}) => {
  const frame = useCurrentFrame();
  const a = fadeIn ? prog(frame, 0, 8, linear) : 1;
  const b = fadeOut ? 1 - prog(frame, SEG_FRAMES - 8, SEG_FRAMES, linear) : 1;
  return (
    <AbsoluteFill style={{opacity: a * b}}>
      {children}
      <KineticText text={text} speechStart={speech.start} speechEnd={speech.end} />
      <FactBar text={fact} chips={chips} />
    </AbsoluteFill>
  );
};
