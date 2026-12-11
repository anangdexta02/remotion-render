import React from "react";
import {Composition} from "remotion";
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from "./config";
import {PinTumblerExplainer} from "./Video";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="PinTumblerExplainer"
    component={PinTumblerExplainer}
    durationInFrames={TOTAL_FRAMES} // 1800
    fps={FPS} // 30
    width={WIDTH} // 1080
    height={HEIGHT} // 1920
  />
);
