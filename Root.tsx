
import React from "react";
import {
  Composition,
  Sequence,
  AbsoluteFill,
} from "remotion";

import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { Scene3 } from "./Scene3";

const HariIbuVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={300}>
        <Scene1 />
      </Sequence>

      <Sequence from={300} durationInFrames={300}>
        <Scene2 />
      </Sequence>

      <Sequence from={600} durationInFrames={300}>
        <Scene3 />
      </Sequence>
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="HariIbu"
      component={HariIbuVideo}
      durationInFrames={900}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
