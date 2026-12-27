import { Inter } from "@remotion/google-fonts/Inter";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";
import { Track, Audio, staticFile } from "remotion";
import { InterIntro } from "./InterIntro";
import { Outro } from "./Outro";

export const AIReel: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <>
      <Track name="Intro">
        <InterIntro />
      </Track>

      <Track name="Outro">
        <Outro />
      </Track>
    </>
  );
};