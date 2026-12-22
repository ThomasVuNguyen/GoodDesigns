# Motion notes: Announcing our $130M Series A to build the Open Superintelligence Stack

Prime Intellect (@PrimeIntellect) · 01:46.45 · https://x.com/PrimeIntellect/status/2074899489190785419

The movement is mostly in the edit. Until 1:12 the camera on the wall does not move at all; panels switch, tear, flash and trade places inside a fixed grid. Then one slow pull-back runs for more than twenty seconds under everything else. The sequences below follow the wall going dark, the handoffs between corners, the drop, the fastest burst, and the pull-back into type.

## How to read this

Each sequence is a run of frames sampled at a fixed rate, listed in order with its timestamp, so stepping through the files is a flip book of the move. The bar after each frame is the motion energy from it to the next frame: the mean change in RGB between consecutive source frames (24 fps, downscaled to 96x54), on a log scale from the film's noise floor to its 99th percentile. ▁ is a hold, █ is a full-frame wipe or the fastest movement in the film, and a small shape gliding across a flat field sits around ▃–▅. A run like ▁▂▅█▅▂▁ is an ease-in-out; █▅▃▂▁ is an ease-out that lands and settles. `trail.webp`, where present, is an onion skin of the sequence: moving shapes from every frame over the static background, earlier positions fainter.

## Film timeline

One character per second.

```
00:00  ▃▃▄▃▃▃▂▂▄▂▂▂▂▂▃▁▁▁▅▁▁▂▂▅▂▂▂▅▁▁▁▄▁▁▁▂▂▄▄▆▅▆▆▆▆▆▅▆▅▆▇▅▆▇▅▃▅▆▄▅
01:00  ▅▆▆▆▅▆█▆▆▆▆▆▅▆▆▆▆▅▄▇▇▆▆▆▆▆▄▄▅▅▄▄▄▄▃▃▂▃▂▁▁▁▁▁▁▁▁
```

## Sequences

### 01. Three locked shots

00:02.00–00:09.00 (7.00 s) · 15 frames at 2 fps, 0.500 s apart · held shots, match to grid

The film starts slowly on purpose. Three near-still pictures, the astronaut, the empty ship and HAL's eye, fill 14 seconds with two hard cuts at 2.92 and 8.04. All four panels cut together, so for now the wall behaves as one screen.

Motion: `▂▅▃▃▃▃▂▃▂▂▂▃▅▂▂`

- 00:02.00 `motion/hal-cuts/f-001.webp` ▂
- 00:02.50 `motion/hal-cuts/f-002.webp` ▅
- 00:03.00 `motion/hal-cuts/f-003.webp` ▃
- 00:03.50 `motion/hal-cuts/f-004.webp` ▃
- 00:04.00 `motion/hal-cuts/f-005.webp` ▃
- 00:04.50 `motion/hal-cuts/f-006.webp` ▃
- 00:05.00 `motion/hal-cuts/f-007.webp` ▂
- 00:05.50 `motion/hal-cuts/f-008.webp` ▃
- 00:06.00 `motion/hal-cuts/f-009.webp` ▂
- 00:06.50 `motion/hal-cuts/f-010.webp` ▂
- 00:07.00 `motion/hal-cuts/f-011.webp` ▂
- 00:07.50 `motion/hal-cuts/f-012.webp` ▃
- 00:08.00 `motion/hal-cuts/f-013.webp` ▅
- 00:08.50 `motion/hal-cuts/f-014.webp` ▂
- 00:09.00 `motion/hal-cuts/f-015.webp` ▂

### 02. The wall switches off, one screen at a time

00:14.00–00:15.40 (1.40 s) · 15 frames at 10 fps, 0.100 s apart · panel by panel, music entrance

Top left goes at about 14.4, top right at about 14.5, bottom right by 14.7. HAL's eye is left as a corner of red, then becomes the astronaut at about 14.9. The song's first notes arrive with the first dark screen.

Motion: `▃▂▂▅▂▄▁▃▄▁▁▂▂▁▁`

- 00:14.00 `motion/shutdown/f-001.webp` ▃
- 00:14.10 `motion/shutdown/f-002.webp` ▂
- 00:14.20 `motion/shutdown/f-003.webp` ▂
- 00:14.30 `motion/shutdown/f-004.webp` ▅
- 00:14.40 `motion/shutdown/f-005.webp` ▂
- 00:14.50 `motion/shutdown/f-006.webp` ▄
- 00:14.60 `motion/shutdown/f-007.webp` ▁
- 00:14.70 `motion/shutdown/f-008.webp` ▃
- 00:14.80 `motion/shutdown/f-009.webp` ▄
- 00:14.90 `motion/shutdown/f-010.webp` ▁
- 00:15.00 `motion/shutdown/f-011.webp` ▁
- 00:15.10 `motion/shutdown/f-012.webp` ▂
- 00:15.20 `motion/shutdown/f-013.webp` ▂
- 00:15.30 `motion/shutdown/f-014.webp` ▁
- 00:15.40 `motion/shutdown/f-015.webp` ▁

### 03. The handoff between corners

00:18.00–00:18.80 (0.80 s) · 11 frames at 12 fps, 0.083 s apart · glitch, overexposure, position change

The outgoing picture tears into scan lines and blows out toward white; at 18.36 the next one arrives in the opposite corner just as torn and settles in a few frames. The same burst is used at 23.56, 27.64 and 31.20, so moving to a new corner always looks like a signal being switched.

Motion: `▂▁▂▁▇▇▅▅▂▂▁`

- 00:18.00 `motion/handoff/f-001.webp` ▂
- 00:18.08 `motion/handoff/f-002.webp` ▁
- 00:18.17 `motion/handoff/f-003.webp` ▂
- 00:18.25 `motion/handoff/f-004.webp` ▁
- 00:18.33 `motion/handoff/f-005.webp` ▇
- 00:18.42 `motion/handoff/f-006.webp` ▇
- 00:18.50 `motion/handoff/f-007.webp` ▅
- 00:18.58 `motion/handoff/f-008.webp` ▅
- 00:18.67 `motion/handoff/f-009.webp` ▂
- 00:18.75 `motion/handoff/f-010.webp` ▂
- 00:18.83 `motion/handoff/f-011.webp` ▁

### 04. The same burst, frame by frame

00:30.90–00:31.50 (0.60 s) · 16 frames at 25 fps, 0.040 s apart · glitch, source rate

At the film's own 25 frames a second: the clean face, then scan lines from about 31.08, a white-out by 31.16, and the next speaker torn at 31.20 and clean by 31.28. About five frames in all. The next caption comes up a frame before the picture does, so the words pull you across.

Motion: `▁▁▁▁▁▄▆▅█▆▆▁▂▁▁▁`

- 00:30.90 `motion/handoff-2/f-001.webp` ▁
- 00:30.94 `motion/handoff-2/f-002.webp` ▁
- 00:30.98 `motion/handoff-2/f-003.webp` ▁
- 00:31.02 `motion/handoff-2/f-004.webp` ▁
- 00:31.06 `motion/handoff-2/f-005.webp` ▁
- 00:31.10 `motion/handoff-2/f-006.webp` ▄
- 00:31.14 `motion/handoff-2/f-007.webp` ▆
- 00:31.18 `motion/handoff-2/f-008.webp` ▅
- 00:31.22 `motion/handoff-2/f-009.webp` █
- 00:31.26 `motion/handoff-2/f-010.webp` ▆
- 00:31.30 `motion/handoff-2/f-011.webp` ▆
- 00:31.34 `motion/handoff-2/f-012.webp` ▁
- 00:31.38 `motion/handoff-2/f-013.webp` ▂
- 00:31.42 `motion/handoff-2/f-014.webp` ▁
- 00:31.46 `motion/handoff-2/f-015.webp` ▁
- 00:31.50 `motion/handoff-2/f-016.webp` ▁

### 05. The drop: one panel becomes four

00:37.20–00:40.40 (3.20 s) · 27 frames at 8 fps, 0.125 s apart · build, music drop, joined horizons

The last word, 'good', runs over a sunset in the speaker's own panel. A dune replaces it, and at 38.28 a second dune lights beside it, its ridge lined up with the first. The song jumps by about 20 dB here. A third panel starts flicking through chips at 38.56 and the fourth joins at 39.2.

Motion: `▂▂▂▆▄▄▆▁▅▁▂▆▄▄▂▅▆▅▆▆▇▅█▅▅▇▆`

- 00:37.20 `motion/drop/f-001.webp` ▂
- 00:37.33 `motion/drop/f-002.webp` ▂
- 00:37.45 `motion/drop/f-003.webp` ▂
- 00:37.58 `motion/drop/f-004.webp` ▆
- 00:37.70 `motion/drop/f-005.webp` ▄
- 00:37.83 `motion/drop/f-006.webp` ▄
- 00:37.95 `motion/drop/f-007.webp` ▆
- 00:38.08 `motion/drop/f-008.webp` ▁
- 00:38.20 `motion/drop/f-009.webp` ▅
- 00:38.33 `motion/drop/f-010.webp` ▁
- 00:38.45 `motion/drop/f-011.webp` ▂
- 00:38.58 `motion/drop/f-012.webp` ▆
- 00:38.70 `motion/drop/f-013.webp` ▄
- 00:38.83 `motion/drop/f-014.webp` ▄
- 00:38.95 `motion/drop/f-015.webp` ▂
- 00:39.08 `motion/drop/f-016.webp` ▅
- 00:39.20 `motion/drop/f-017.webp` ▆
- 00:39.33 `motion/drop/f-018.webp` ▅
- 00:39.45 `motion/drop/f-019.webp` ▆
- 00:39.58 `motion/drop/f-020.webp` ▆
- 00:39.70 `motion/drop/f-021.webp` ▇
- 00:39.83 `motion/drop/f-022.webp` ▅
- 00:39.95 `motion/drop/f-023.webp` █
- 00:40.08 `motion/drop/f-024.webp` ▅
- 00:40.20 `motion/drop/f-025.webp` ▅
- 00:40.33 `motion/drop/f-026.webp` ▇
- 00:40.45 `motion/drop/f-027.webp` ▆

### 06. Running, four ways

00:41.00–00:43.40 (2.40 s) · 25 frames at 10 fps, 0.100 s apart · match on motion, subject across panels

An ape stands up and walks as a motion-capture skeleton runs above it. By 42.3 the runner is a two-panel figure made of green dots, then a trail of its own poses, then a wooden mannequin and a small blue simulation. The clips share nothing but the act of walking and running, and that carries the change from biology to machines.

Motion: `▂▃▆▇▄▄▄▅▇▆▆▇█▇▆▆▇▆▅▅▇▅▅▅█`

- 00:41.00 `motion/evolution/f-001.webp` ▂
- 00:41.10 `motion/evolution/f-002.webp` ▃
- 00:41.20 `motion/evolution/f-003.webp` ▆
- 00:41.30 `motion/evolution/f-004.webp` ▇
- 00:41.40 `motion/evolution/f-005.webp` ▄
- 00:41.50 `motion/evolution/f-006.webp` ▄
- 00:41.60 `motion/evolution/f-007.webp` ▄
- 00:41.70 `motion/evolution/f-008.webp` ▅
- 00:41.80 `motion/evolution/f-009.webp` ▇
- 00:41.90 `motion/evolution/f-010.webp` ▆
- 00:42.00 `motion/evolution/f-011.webp` ▆
- 00:42.10 `motion/evolution/f-012.webp` ▇
- 00:42.20 `motion/evolution/f-013.webp` █
- 00:42.30 `motion/evolution/f-014.webp` ▇
- 00:42.40 `motion/evolution/f-015.webp` ▆
- 00:42.50 `motion/evolution/f-016.webp` ▆
- 00:42.60 `motion/evolution/f-017.webp` ▇
- 00:42.70 `motion/evolution/f-018.webp` ▆
- 00:42.80 `motion/evolution/f-019.webp` ▅
- 00:42.90 `motion/evolution/f-020.webp` ▅
- 00:43.00 `motion/evolution/f-021.webp` ▇
- 00:43.10 `motion/evolution/f-022.webp` ▅
- 00:43.20 `motion/evolution/f-023.webp` ▅
- 00:43.30 `motion/evolution/f-024.webp` ▅
- 00:43.40 `motion/evolution/f-025.webp` █

### 07. A bloom, a crystal and a mirror field

00:44.90–00:47.60 (2.70 s) · 23 frames at 8 fps, 0.125 s apart · growth, staggered cuts

At 45.24 a pale form grows from the center over three screens on 'counterbalance'. The panels then leave it one at a time, for mushrooms, a crystal and rings of mirrors, so no single cut ends the shot.

Motion: `▆▇▇▇▅▆▃▃▃▄▇▄▅▆▄▄▄▄▇▇▆▅▄`

- 00:44.90 `motion/bloom/f-001.webp` ▆
- 00:45.02 `motion/bloom/f-002.webp` ▇
- 00:45.15 `motion/bloom/f-003.webp` ▇
- 00:45.27 `motion/bloom/f-004.webp` ▇
- 00:45.40 `motion/bloom/f-005.webp` ▅
- 00:45.52 `motion/bloom/f-006.webp` ▆
- 00:45.65 `motion/bloom/f-007.webp` ▃
- 00:45.77 `motion/bloom/f-008.webp` ▃
- 00:45.90 `motion/bloom/f-009.webp` ▃
- 00:46.02 `motion/bloom/f-010.webp` ▄
- 00:46.15 `motion/bloom/f-011.webp` ▇
- 00:46.27 `motion/bloom/f-012.webp` ▄
- 00:46.40 `motion/bloom/f-013.webp` ▅
- 00:46.52 `motion/bloom/f-014.webp` ▆
- 00:46.65 `motion/bloom/f-015.webp` ▄
- 00:46.77 `motion/bloom/f-016.webp` ▄
- 00:46.90 `motion/bloom/f-017.webp` ▄
- 00:47.02 `motion/bloom/f-018.webp` ▄
- 00:47.15 `motion/bloom/f-019.webp` ▇
- 00:47.27 `motion/bloom/f-020.webp` ▇
- 00:47.40 `motion/bloom/f-021.webp` ▆
- 00:47.52 `motion/bloom/f-022.webp` ▅
- 00:47.65 `motion/bloom/f-023.webp` ▄

### 08. Four pictures in a third of a second, then a fall

01:06.00–01:08.00 (2.00 s) · 26 frames at 12.5 fps, 0.080 s apart · flash cuts, contrast of pace, full wall

On 'alpha' the whole wall flashes a wireframe head, an infrared valley, figures drawn in text and a colored haze, all between 66.40 and 66.72. Straight after, a jumper leaves a capsule and drops down the left-hand panels for a second while the right side stays dark. The fall feels long because of what came before it.

Motion: `▇▇▇▇▇█████▆▆▆▅▄▄▆▅▄▄▇▄▄▅▇▆`

- 01:06.00 `motion/alpha-burst/f-001.webp` ▇
- 01:06.08 `motion/alpha-burst/f-002.webp` ▇
- 01:06.16 `motion/alpha-burst/f-003.webp` ▇
- 01:06.24 `motion/alpha-burst/f-004.webp` ▇
- 01:06.32 `motion/alpha-burst/f-005.webp` ▇
- 01:06.40 `motion/alpha-burst/f-006.webp` █
- 01:06.48 `motion/alpha-burst/f-007.webp` █
- 01:06.56 `motion/alpha-burst/f-008.webp` █
- 01:06.64 `motion/alpha-burst/f-009.webp` █
- 01:06.72 `motion/alpha-burst/f-010.webp` █
- 01:06.80 `motion/alpha-burst/f-011.webp` ▆
- 01:06.88 `motion/alpha-burst/f-012.webp` ▆
- 01:06.96 `motion/alpha-burst/f-013.webp` ▆
- 01:07.04 `motion/alpha-burst/f-014.webp` ▅
- 01:07.12 `motion/alpha-burst/f-015.webp` ▄
- 01:07.20 `motion/alpha-burst/f-016.webp` ▄
- 01:07.28 `motion/alpha-burst/f-017.webp` ▆
- 01:07.36 `motion/alpha-burst/f-018.webp` ▅
- 01:07.44 `motion/alpha-burst/f-019.webp` ▄
- 01:07.52 `motion/alpha-burst/f-020.webp` ▄
- 01:07.60 `motion/alpha-burst/f-021.webp` ▇
- 01:07.68 `motion/alpha-burst/f-022.webp` ▄
- 01:07.76 `motion/alpha-burst/f-023.webp` ▄
- 01:07.84 `motion/alpha-burst/f-024.webp` ▅
- 01:07.92 `motion/alpha-burst/f-025.webp` ▇
- 01:08.00 `motion/alpha-burst/f-026.webp` ▆

### 09. Dots, squares, neurons

01:13.60–01:16.40 (2.80 s) · 23 frames at 8 fps, 0.125 s apart · generative pattern, layering

On 'artificialization itself' a dotted pattern eats across a circuit board and a robot's vault. By 75 it is a field of squares that keep dividing. 'Intelligence' lands on the pattern and the person saying it, then the caption clears over ice.

Motion: `▅▇▆▆▇▆▇▆▇▆▇▆▆▇▆▅▆▇▆▇▆▅▅`

- 01:13.60 `motion/subdivide/f-001.webp` ▅
- 01:13.72 `motion/subdivide/f-002.webp` ▇
- 01:13.85 `motion/subdivide/f-003.webp` ▆
- 01:13.97 `motion/subdivide/f-004.webp` ▆
- 01:14.10 `motion/subdivide/f-005.webp` ▇
- 01:14.22 `motion/subdivide/f-006.webp` ▆
- 01:14.35 `motion/subdivide/f-007.webp` ▇
- 01:14.47 `motion/subdivide/f-008.webp` ▆
- 01:14.60 `motion/subdivide/f-009.webp` ▇
- 01:14.72 `motion/subdivide/f-010.webp` ▆
- 01:14.85 `motion/subdivide/f-011.webp` ▇
- 01:14.97 `motion/subdivide/f-012.webp` ▆
- 01:15.10 `motion/subdivide/f-013.webp` ▆
- 01:15.22 `motion/subdivide/f-014.webp` ▇
- 01:15.35 `motion/subdivide/f-015.webp` ▆
- 01:15.47 `motion/subdivide/f-016.webp` ▅
- 01:15.60 `motion/subdivide/f-017.webp` ▆
- 01:15.72 `motion/subdivide/f-018.webp` ▇
- 01:15.85 `motion/subdivide/f-019.webp` ▆
- 01:15.97 `motion/subdivide/f-020.webp` ▇
- 01:16.10 `motion/subdivide/f-021.webp` ▆
- 01:16.22 `motion/subdivide/f-022.webp` ▅
- 01:16.35 `motion/subdivide/f-023.webp` ▅

### 10. The camera backs away

01:20.50–01:27.50 (7.00 s) · 15 frames at 2 fps, 0.500 s apart · slow pull-back, reveal

The pull-back starts near 72 seconds, so slowly that you notice only when strips of other screens appear at the edges around 82. It keeps going under a rocket launch, a spacewalk and a capsule window. The four panels you have watched for a minute turn out to be the middle of a wall.

Motion: `▆▆▆▆▅▇▅▅▇▆▅▅▃▅▃`

- 01:20.50 `motion/pullback-start/f-001.webp` ▆
- 01:21.00 `motion/pullback-start/f-002.webp` ▆
- 01:21.50 `motion/pullback-start/f-003.webp` ▆
- 01:22.00 `motion/pullback-start/f-004.webp` ▆
- 01:22.50 `motion/pullback-start/f-005.webp` ▅
- 01:23.00 `motion/pullback-start/f-006.webp` ▇
- 01:23.50 `motion/pullback-start/f-007.webp` ▅
- 01:24.00 `motion/pullback-start/f-008.webp` ▅
- 01:24.50 `motion/pullback-start/f-009.webp` ▇
- 01:25.00 `motion/pullback-start/f-010.webp` ▆
- 01:25.50 `motion/pullback-start/f-011.webp` ▅
- 01:26.00 `motion/pullback-start/f-012.webp` ▅
- 01:26.50 `motion/pullback-start/f-013.webp` ▃
- 01:27.00 `motion/pullback-start/f-014.webp` ▅
- 01:27.50 `motion/pullback-start/f-015.webp` ▃

### 11. Footage turns into type

01:27.50–01:35.50 (8.00 s) · 17 frames at 2 fps, 0.500 s apart · tile by tile, type reveal, decelerating

'IGE' appears at about 88, 'YO' at 89, 'OWN' from 89.5. Each screen that stops showing footage either goes dark or takes its fragment of a letter. Because the pieces come out of order you try to read the line for about five seconds before it is whole, at around 94.5.

Motion: `▃▅▄▅▄▄▄▄▄▄▄▄▄▃▃▃▂`

- 01:27.50 `motion/letters/f-001.webp` ▃
- 01:28.00 `motion/letters/f-002.webp` ▅
- 01:28.50 `motion/letters/f-003.webp` ▄
- 01:29.00 `motion/letters/f-004.webp` ▅
- 01:29.50 `motion/letters/f-005.webp` ▄
- 01:30.00 `motion/letters/f-006.webp` ▄
- 01:30.50 `motion/letters/f-007.webp` ▄
- 01:31.00 `motion/letters/f-008.webp` ▄
- 01:31.50 `motion/letters/f-009.webp` ▄
- 01:32.00 `motion/letters/f-010.webp` ▄
- 01:32.50 `motion/letters/f-011.webp` ▄
- 01:33.00 `motion/letters/f-012.webp` ▄
- 01:33.50 `motion/letters/f-013.webp` ▄
- 01:34.00 `motion/letters/f-014.webp` ▃
- 01:34.50 `motion/letters/f-015.webp` ▃
- 01:35.00 `motion/letters/f-016.webp` ▃
- 01:35.50 `motion/letters/f-017.webp` ▂

### 12. Surge, then off

01:36.60–01:38.80 (2.20 s) · 23 frames at 10 fps, 0.100 s apart · light, CRT power-off

The letters brighten from grey to blue-white from about 97, streaks spill down the wall, and by 98.2 everything has dropped to black. The address fades up at about 98.4 in the same monospaced face at a fraction of the size.

Motion: `▂▂▂▂▃▂▂▂▂▂▃▄▄▄▃▃▂▂▁▁▁▁▁`

- 01:36.60 `motion/power-off/f-001.webp` ▂
- 01:36.70 `motion/power-off/f-002.webp` ▂
- 01:36.80 `motion/power-off/f-003.webp` ▂
- 01:36.90 `motion/power-off/f-004.webp` ▂
- 01:37.00 `motion/power-off/f-005.webp` ▃
- 01:37.10 `motion/power-off/f-006.webp` ▂
- 01:37.20 `motion/power-off/f-007.webp` ▂
- 01:37.30 `motion/power-off/f-008.webp` ▂
- 01:37.40 `motion/power-off/f-009.webp` ▂
- 01:37.50 `motion/power-off/f-010.webp` ▂
- 01:37.60 `motion/power-off/f-011.webp` ▃
- 01:37.70 `motion/power-off/f-012.webp` ▄
- 01:37.80 `motion/power-off/f-013.webp` ▄
- 01:37.90 `motion/power-off/f-014.webp` ▄
- 01:38.00 `motion/power-off/f-015.webp` ▃
- 01:38.10 `motion/power-off/f-016.webp` ▃
- 01:38.20 `motion/power-off/f-017.webp` ▂
- 01:38.30 `motion/power-off/f-018.webp` ▂
- 01:38.40 `motion/power-off/f-019.webp` ▁
- 01:38.50 `motion/power-off/f-020.webp` ▁
- 01:38.60 `motion/power-off/f-021.webp` ▁
- 01:38.70 `motion/power-off/f-022.webp` ▁
- 01:38.80 `motion/power-off/f-023.webp` ▁

### 13. The mark

01:41.40–01:43.00 (1.60 s) · 17 frames at 10 fps, 0.100 s apart · logo, fade through black

The address fades by about 101.9. The mark comes up from a blurred glow at 102.0 and is sharp by 102.4. It then holds without moving to the end.

Motion: `▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁`

- 01:41.40 `motion/mark/f-001.webp` ▁
- 01:41.50 `motion/mark/f-002.webp` ▁
- 01:41.60 `motion/mark/f-003.webp` ▁
- 01:41.70 `motion/mark/f-004.webp` ▁
- 01:41.80 `motion/mark/f-005.webp` ▁
- 01:41.90 `motion/mark/f-006.webp` ▁
- 01:42.00 `motion/mark/f-007.webp` ▁
- 01:42.10 `motion/mark/f-008.webp` ▁
- 01:42.20 `motion/mark/f-009.webp` ▁
- 01:42.30 `motion/mark/f-010.webp` ▁
- 01:42.40 `motion/mark/f-011.webp` ▁
- 01:42.50 `motion/mark/f-012.webp` ▁
- 01:42.60 `motion/mark/f-013.webp` ▁
- 01:42.70 `motion/mark/f-014.webp` ▁
- 01:42.80 `motion/mark/f-015.webp` ▁
- 01:42.90 `motion/mark/f-016.webp` ▁
- 01:43.00 `motion/mark/f-017.webp` ▁

## Key frames

One frame per visual idea, from the one-per-second set.

- 00:00.00 `seconds/second-00001.webp` An astronaut in a red suit, lit by his instruments, spread over a 2×2 block of monitors. The black gaps between screens cross his face, so the wall is established before anyone speaks.
- 00:01.00 `seconds/second-00002.webp` 'OPEN THE MODEL WEIGHTS, HAL'. The pod-bay scene from 2001: A Space Odyssey with one phrase swapped. The caption is small white capitals on a black tag, the only type style until the ending.
- 00:04.00 `seconds/second-00005.webp` HAL answers over the empty ship: 'I'M SORRY DAVE'. The white room is a hard change from the red cockpit, and nothing in it moves.
- 00:08.00 `seconds/second-00009.webp` HAL's eye across all four screens, its bright center almost exactly where they meet. That crossing point will later hold every caption.
- 00:09.00 `seconds/second-00010.webp` 'FRONTIER RESEARCH'. The joke is finished in a held shot, six seconds with no cut.
- 00:14.00 `seconds/second-00015.webp` The top-left screen goes dark first. The others follow at quarter-second steps, clearing the wall down to one panel as the music starts.
- 00:15.00 `seconds/second-00016.webp` Three screens off. The astronaut's face, whole again inside the bottom-left panel, at a quarter of its size.
- 00:16.00 `seconds/second-00017.webp` 'FEAR-BASED', then 'MARKETING', 'HAS', 'WON'. A new voice speaks over the silent face, and captions switch from phrases to single words.
- 00:18.00 `seconds/second-00019.webp` The first handoff: a burst of overexposure and scan lines as the picture lands in the opposite corner.
- 00:19.00 `seconds/second-00020.webp` A podcast clip in the top right, with a camcorder battery icon added in its corner. Three quarters of the frame is black.
- 00:23.00 `seconds/second-00024.webp` The same burst on the way out, with 'AUTHORITIES?' still up. The question is answered from the panel below.
- 00:24.00 `seconds/second-00025.webp` Bottom right: 'It's people who think…'. A different interview finishes the first speaker's thought, so two clips play as a conversation.
- 00:28.00 `seconds/second-00029.webp` Top left, and the first person to look down the lens: 'TO WHAT OR TO WHOM SHOULD THE AI'S BE ALIGNED?'
- 00:31.00 `seconds/second-00032.webp` Bottom left, a webcam. 'I'm not scared of AI.' Each speaker has now taken a corner, and the light has visited all four.
- 00:37.00 `seconds/second-00038.webp` 'FOR' 'OUR' 'OWN' 'GOOD', each word in quotation marks on its own card, matching his air quotes.
- 00:38.00 `seconds/second-00039.webp` The drop. A dune ridge runs from the left screen into a different dune on the right, joined at the bezel.
- 00:39.00 `seconds/second-00040.webp` Rock, circuit and canyon. The top-right panel flicks through chip photographs about six times a second while the desert beside it barely moves.
- 00:40.00 `seconds/second-00041.webp` A silicon wafer under a desert. The caption has moved to the crossing point of the four screens and stays there.
- 00:41.00 `seconds/second-00042.webp` A motion-capture skeleton runs above an ape walking upright. 'ECOSYSTEM'.
- 00:42.00 `seconds/second-00043.webp` A runner made of green dots, two panels tall, beside a brain scan filled with circuitry.
- 00:43.00 `seconds/second-00044.webp` A blue figure leaves the left screen for the right one while the runner below breaks into a trail.
- 00:44.00 `seconds/second-00045.webp` Night traffic across the bottom two screens on 'SAFER' 'PATH', with the figure tumbling above.
- 00:45.00 `seconds/second-00046.webp` A pale bloom grows from the center across three screens on 'COUNTERBALANCE'. The fourth cuts to two people in a car.
- 00:47.00 `seconds/second-00048.webp` 'COMPANIES': a man testifying at a microphone, a grid of eyes, and a figure facing a field of light.
- 00:48.00 `seconds/second-00049.webp` One green eye across the top pair, held for about a second: a rest between two sentences.
- 00:51.00 `seconds/second-00052.webp` 'CORPORATIONS' over a cold blue face in a headset and the back of an operator's head.
- 00:52.00 `seconds/second-00053.webp` 'HANDS'. Green grass and a speaker on a stage; the palette warms as the line turns to 'all of us'.
- 00:54.00 `seconds/second-00055.webp` No caption, four skies. A cockpit, a daytime moon and a jet's trail leave a breath in the script.
- 00:56.00 `seconds/second-00057.webp` 'TO BE' 'VERY' 'MULTIPOLAR', over radio dishes and the Milky Way.
- 00:57.00 `seconds/second-00058.webp` 'MULTIPOLAR': orbit diagrams and satellite links, the word drawn as a network.
- 01:01.00 `seconds/second-00062.webp` 'FIRMS'. The next speaker appears in one panel of an aerial view, treated as one more clip instead of a new scene.
- 01:03.00 `seconds/second-00064.webp` 'I WANT TO OWN MY DATA': a reader with a tablet beside points of light on water.
- 01:04.00 `seconds/second-00065.webp` A figure standing before a wall of images, itself split over two screens. The film pictures its own format.
- 01:06.00 `seconds/second-00067.webp` 'ALPHA' ends on four full-wall pictures in a third of a second. This pink infrared valley holds for two or three frames.
- 01:07.00 `seconds/second-00068.webp` The answer to the burst: a jump from a capsule at the edge of space, falling away for a second with two screens dark and no words.
- 01:08.00 `seconds/second-00069.webp` A branching growth pattern mirrored over two panels, a chip and a heat map, on 'SCIENCE'.
- 01:09.00 `seconds/second-00070.webp` 'DISCOVERY'. A keynote with 'Blackwell' behind the presenter, the one product name the film lets in.
- 01:10.00 `seconds/second-00071.webp` Machine vision of a street, a robot workshop and a ball-and-stick form on a lawn.
- 01:12.00 `seconds/second-00073.webp` 'ARTIFICIALIZING'. A head of hair from behind, mirrored by the bezel. The wall has begun to shrink from the edges of the frame.
- 01:13.00 `seconds/second-00074.webp` A humanoid robot mid-vault over two panels, with a depth-camera view beside it.
- 01:14.00 `seconds/second-00075.webp` 'ITSELF': dot patterns grow over the picture until the wall looks like the inside of a machine.
- 01:15.00 `seconds/second-00076.webp` 'INTELLIGENCE', and the person saying it, in one panel among squares that keep subdividing.
- 01:17.00 `seconds/second-00078.webp` 'PEOPLE' 'MADE' 'AI'. A video call with earphones, given the same space as every other source.
- 01:19.00 `seconds/second-00080.webp` 'IMPACTED BY AI' over someone sitting on a fence looking at a field, the calmest picture in the film.
- 01:22.00 `seconds/second-00083.webp` 'IN AI', the last words spoken. A hooded figure in front of a light, and faint new screens showing past the edges.
- 01:23.00 `seconds/second-00084.webp` Launch. One rocket across all four screens, the first full-wall picture since the infrared valley.
- 01:26.00 `seconds/second-00087.webp` A capsule window over Earth. The pull-back now shows neighbors on every side, HAL's eye at the left.
- 01:28.00 `seconds/second-00089.webp` The first letters, 'IGE', replace a picture. The word is cut by the edges of its own screen.
- 01:30.00 `seconds/second-00091.webp` Letters and footage share the wall: a rocket, a warehouse, a field, and pieces of two words.
- 01:32.00 `seconds/second-00093.webp` Clips seen earlier are now single tiles. Screens go dark or turn to type at different moments.
- 01:34.00 `seconds/second-00095.webp` Two words almost whole, with a silhouette still standing in for 'NT'.
- 01:35.00 `seconds/second-00096.webp` 'OWN YOUR INTELLIGENCE'. The last pictures are off, and the type is broken by bezels six screens across.
- 01:37.00 `seconds/second-00098.webp` The letters surge to blue-white just before the power cuts, like an old tube.
- 01:38.00 `seconds/second-00099.webp` 'PRIMEINTELLECT.AI', very small, alone on black.
- 01:43.00 `seconds/second-00104.webp` The mark by itself for the last four seconds, over the tail of the song.
