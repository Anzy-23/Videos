# AI Awareness Remotion Reel

A Remotion-generated video reel about AI awareness. This project was scaffolded in Termux using the Claude Code plugin `remotion@remotion`.

## Project Structure

```
src/
├─ Root.tsx          ← Root composition with Folder + Composition registration
├─ AIReel.tsx        ← Main composition with two Tracks (Intro + Outro)
├─ InterIntro.tsx    ← Intro text component with Google Font "Inter"
├─ Outro.tsx         ← Outro text component with animated colors/sizing
└─ index.ts          ← Root registration

package.json
remotion.config.ts
```

## What This Reel Contains

- **Intro** (0–30s): "AI Awareness" fades in using the Google Font **Inter** — color animates from `#ff6b6b` to `#ff8c42`; font size animates 80 → 120.
- **Outro** (30–60s): "Stay informed. Stay safe." fades in with color animating from `#4ecdc4` to `#ffe66d`; font size animates 80 → 120.
- Both sections use `useCurrentFrame()`, `useVideoConfig()`, and `interpolate()` for frame-accurate, editable animations.
- All typography is via the `@remotion/google-fonts/Inter` module.
- Timing: 30 fps, 180 frames total (6 seconds). Each section is 90 frames (3 seconds).
- Studio-friendly: each `<Interactive.Div>` has a `name` prop, making text, color, and size editable in Remotion Studio.

## How to Render (Normal Environment)

This project requires a desktop/laptop with Chrome/Chromium to render via Remotion's built‑in browser. Commands:

```bash
# From the project root
npx remotion render src/Root.tsx AIReel    # renders AIReel composition
npx remotion render src/Root.tsx AIReel --output my-reel.mp4  # with custom output name
```

Or via the CLI:

```bash
remotion render AIReel
```

## Remotion Studio (for editing)

```bash
npm run dev   # starts the dev server + Studio at http://localhost:3000
```

- Select the **AIReel** composition.
- Use the Timeline editor to adjust timing, colors, font sizes, or text content.
- Edits are saved back to the source files (thanks to inline `defaultProps` and `Interactive` names).

## Why It Doesn't Render Directly in Termux

The `@remotion/renderer` package under the hood launches a headless Chrome instance to render each frame, then uses `ffmpeg` to assemble the video. Android/Termux does not have a full Chrome binary available, so the render command fails with:

```
Error: Unsupported platform: android
```

## Workaround

If you have access to a laptop/desktop:

1. Copy the `ai-awareness-reel` folder to that machine.
2. Ensure Node ≥ 20 and `npm` are available.
3. Run `npm install` (or just use the existing `node_modules`).
4. Run `npx remotion render` as shown above.
5. The output `.mp4` will be placed in the project folder and can be transferred back to Android via `termux-open` or `adb push`.

## Dependencies (already installed)

- `@remotion/google-fonts/Inter` — Google Font for clean sans‑serif typography.
- `@remotion/transitions` — for future transition effects.
- `react 19.3.1`, `react-dom 19.3.1`, `remotion 4.0.551`.

## Next Steps You Might Take

- Add background music via `<Audio src={staticFile("music.mp3")}>` in a `Track`.
- Extend the reel with more scenes (use `TransitionSeries` + transitions).
- Add captions using the `remotion-captions` skill.
- Render on a workstation and copy the `.mp4` back to Termux.