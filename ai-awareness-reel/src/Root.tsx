import { Composition, Folder, Track } from "remotion";
import { AIReel } from "./AIReel";

export const RemotionRoot: React.FC = () => (
  <>
    <Folder name="AI-Reel">
      <Composition
        id="AIReel"
        component={AIReel}
        width={1280}
        height={720}
        fps={30}
        durationInFrames={180}
        defaultProps={{}}
      />
    </Folder>
  </>
);