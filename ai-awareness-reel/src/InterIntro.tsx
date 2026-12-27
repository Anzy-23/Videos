import { Inter } from "@remotion/google-fonts/Inter";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

export const InterIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Intro text"
      style={{
        fontFamily: Inter.fontFamily,
        fontSize: interpolate(frame, [0, 2 * fps], [80, 120], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        color: interpolate(frame, [0, 2 * fps], ["#ff6b6b", "#ff8c42"], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        textAlign: "center",
        marginTop: "8vh",
      }}
    >
      AI Awareness
    </Interactive.Div>
  );
};