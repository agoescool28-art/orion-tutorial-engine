# ORION Tutorial Engine — Visual System

## Style Prompt
Hybrid cinematic tutorial system: precise editorial layouts, realistic software-interface demonstrations, restrained cinematic lighting, purposeful camera focus, and explanatory motion graphics. The interface action is the subject; decoration must never obscure the operation being taught.

## Colors
- Deep forest: #0D1713 — primary canvas
- Evergreen: #176B45 — interface and active states
- Warm signal: #F4C84A — cursor, focus, and key emphasis
- Soft white: #F4F7F5 — interface surfaces
- Muted sage: #9DB3A6 — secondary information

## Typography
- Arial / system sans-serif for current prototype compatibility.
- Use bold weights for hierarchy; avoid long all-caps paragraphs.

## Motion Rules
- Every movement must explain an action or direct attention.
- Prefer transform and opacity animation; use spring/easing with visible settle.
- Use stagger for grouped information and short camera/focus moves for important controls.
- Cursor movement must land on the actual target before click feedback appears.
- Kinetic typography must be synchronized to supplied VO timing, not guessed from scene duration.
- No infinite timelines; all animation durations must be deterministic.

## Audio Rules
- VO is the primary narrative track.
- Music and SFX remain subordinate to VO.
- Final render must be checked for an actual audio stream and audible levels.

## What NOT to Do
- No static slide deck disguised as a tutorial.
- No decorative cursor that does not match the demonstrated action.
- No fabricated software controls presented as real screen recordings.
- No random visual effects, excessive glow, or unnecessary transitions.
- No claim of VO synchronization when no timestamped transcript is supplied.

## Engine Boundaries
- Remotion: React-driven compositions, reusable components, frame-accurate timing.
- HyperFrames + GSAP: HTML/CSS scenes, kinetic typography, overlays, timeline-driven motion.
- FFmpeg: final media inspection, muxing, audio mix, and delivery encoding.
- Whisper: transcription and timestamp generation; transcript output must be reviewed before publication.
