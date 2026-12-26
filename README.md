# ORION Tutorial Engine V3 — Hybrid Foundation

ORION is being developed as a hybrid tutorial-video production system. The current repository contains a working Remotion V2 prototype and a staged validation pipeline for HyperFrames, FFmpeg, and Whisper. The full hybrid composition workflow is being implemented incrementally.

## Engine responsibilities

| Engine | Responsibility |
|---|---|
| Remotion + React | Frame-accurate scenes, reusable components, UI simulations, React-based motion |
| HyperFrames + GSAP | HTML/CSS compositions, kinetic typography, overlays, transitions |
| Whisper | Speech transcription and timestamped text |
| FFmpeg / FFprobe | Media inspection, audio muxing, encoding, and delivery checks |

See [DESIGN.md](./DESIGN.md) for the visual identity, motion rules, and production constraints.

## Requirements

- Node.js 22+
- npm
- Python 3.11+
- FFmpeg
- Chrome/Chromium runtime for rendering

## Install

```bash
npm install
python -m pip install -r requirements-media.txt
```

## Remotion

```bash
npm run typecheck
npm run start
npm run render
```

Current Remotion composition: `ORIONTutorialV2`.

Output: `out/orion-tutorial-v2.mp4`.

## HyperFrames

Create a separate HTML/GSAP starter project:

```bash
npm run hf:init
```

Then validate and inspect it:

```bash
npm run hf:lint
npm run hf:inspect
cd orion-hyperframes
npx hyperframes preview
npx hyperframes render --quality draft --output ../out/orion-hyperframes-smoke.mp4
```

HyperFrames is kept in its own project directory. It is not silently mixed into the Remotion composition.

## Media tools

```bash
ffmpeg -version
ffprobe -version
whisper --help
npx hyperframes doctor
```

Whisper downloads its selected speech model on first transcription. Installing the Python package alone does not mean a model has already been downloaded or a transcript has been generated.

## Current limitations

- The Remotion V2 scene still uses a simulated spreadsheet UI, not a real screen recording.
- The current V2 composition does not yet connect a voice-over or timestamped captions.
- The cursor is a prototype indicator, not yet a semantic pointer bound to real UI actions.
- HyperFrames is being validated as a separate engine before production scenes are migrated.
- CI validation does not install software permanently on a phone or personal computer; GitHub-hosted runners are temporary.

## Production quality gates

A release candidate must pass:
1. TypeScript validation.
2. HyperFrames lint and visual inspection.
3. Render completion with expected dimensions and frame rate.
4. FFprobe verification of video and audio streams.
5. Manual visual review for clipping, timing, cursor accuracy, and scene continuity.
6. VO/transcript synchronization review when narration is supplied.

Do not mark a video as publish-ready solely because the render command exits successfully.
