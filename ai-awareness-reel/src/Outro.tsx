import { Inter } from "@remotion/google-fonts/Inter";
import { useCurrentFrame, useVideoConfig, interpolate, Easing } from "remotion";

export const Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <Interactive.Div
      name="Outro text"
      style={{
        fontFamily: Inter.fontFamily,
        fontSize: interpolate(frame, [0, 2 * fps], [80, 120], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        color: interpolate(frame, [0, 2 * fps], ["#4ecdc4", "#ffe66d"], {
          easing: Easing.bezier(0.16, 1, 0.3, 1),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        textAlign: "center",
        marginBottom: "8vh",
        marginTop: "auto",
      }}
    >
      Stay informed. Stay safe.
    </Interactive.Div>
  );
};