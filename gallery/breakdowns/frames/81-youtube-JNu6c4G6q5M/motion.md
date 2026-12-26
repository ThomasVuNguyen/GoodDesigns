# Motion notes: This is New Media

a16z · 01:05.02 · https://www.youtube.com/watch?v=JNu6c4G6q5M

Almost everything here lasts less than a second, so the sequences are short and sampled closely, several of them at the film's own 30 frames a second. They cover how type arrives, how one object turns into another, the logo run, and the few places where the film stops.

## How to read this

Each sequence is a run of frames sampled at a fixed rate, listed in order with its timestamp, so stepping through the files is a flip book of the move. The bar after each frame is the motion energy from it to the next frame: the mean change in RGB between consecutive source frames (24 fps, downscaled to 96x54), on a log scale from the film's noise floor to its 99th percentile. ▁ is a hold, █ is a full-frame wipe or the fastest movement in the film, and a small shape gliding across a flat field sits around ▃–▅. A run like ▁▂▅█▅▂▁ is an ease-in-out; █▅▃▂▁ is an ease-out that lands and settles. `trail.webp`, where present, is an onion skin of the sequence: moving shapes from every frame over the static background, earlier positions fainter.

## Film timeline

One character per second.

```
00:00  ▆▃▅▅▅▆▂▆▂▆▄▆▃▃▆▄▅▄▅▆▆▅▅▅▄▆▆▆▅▅▅▅▅▅▅▆▁▆▄▅▄▅▆▄▂▃▄▅▅▆▂▆▆▆▃▆▆▆▅▃
01:00  ▅▃▅▁▁▁
```

## Sequences

### 01. The title, in eleven frames

00:00.00–00:00.50 (0.50 s) · 16 frames at 30 fps, 0.033 s apart · single-frame flash, cold open

Before the first shot, the film shows its own ending: a spinning logo, a blue screen, 'NEW MEDIA' for one frame, a white frame, then the logo on black. It is over at 0.37 seconds. The first caption, 'Old media', comes up before the speaker does.

Motion: `▁█▃▅▃▆██▁▇▁▇▄▄▄▂`

- 00:00.00 `motion/cold-flash/f-001.webp` ▁
- 00:00.03 `motion/cold-flash/f-002.webp` █
- 00:00.07 `motion/cold-flash/f-003.webp` ▃
- 00:00.10 `motion/cold-flash/f-004.webp` ▅
- 00:00.13 `motion/cold-flash/f-005.webp` ▃
- 00:00.17 `motion/cold-flash/f-006.webp` ▆
- 00:00.20 `motion/cold-flash/f-007.webp` █
- 00:00.23 `motion/cold-flash/f-008.webp` █
- 00:00.27 `motion/cold-flash/f-009.webp` ▁
- 00:00.30 `motion/cold-flash/f-010.webp` ▇
- 00:00.33 `motion/cold-flash/f-011.webp` ▁
- 00:00.37 `motion/cold-flash/f-012.webp` ▇
- 00:00.40 `motion/cold-flash/f-013.webp` ▄
- 00:00.43 `motion/cold-flash/f-014.webp` ▄
- 00:00.47 `motion/cold-flash/f-015.webp` ▄
- 00:00.50 `motion/cold-flash/f-016.webp` ▂

### 02. A pile of papers becomes one photograph

00:02.60–00:05.10 (2.50 s) · 31 frames at 12 fps, 0.083 s apart · cutouts, push in, match to black

The cutouts spread apart to fill the frame, hold for under a second, then slide back into one stack at about 3.8. The camera pushes into the top page and the paper falls away, leaving the photograph on black. One white frame at 5.0 clears the screen for the computer.

Motion: `▃▇▆▅▅▅▄▄▄▃▁▃▄▅▅▅▆▅▅▃▄▆▇▆▅▃▁▁▁█▂`

- 00:02.60 `motion/paper-stack/f-001.webp` ▃
- 00:02.68 `motion/paper-stack/f-002.webp` ▇
- 00:02.77 `motion/paper-stack/f-003.webp` ▆
- 00:02.85 `motion/paper-stack/f-004.webp` ▅
- 00:02.93 `motion/paper-stack/f-005.webp` ▅
- 00:03.02 `motion/paper-stack/f-006.webp` ▅
- 00:03.10 `motion/paper-stack/f-007.webp` ▄
- 00:03.18 `motion/paper-stack/f-008.webp` ▄
- 00:03.27 `motion/paper-stack/f-009.webp` ▄
- 00:03.35 `motion/paper-stack/f-010.webp` ▃
- 00:03.43 `motion/paper-stack/f-011.webp` ▁
- 00:03.52 `motion/paper-stack/f-012.webp` ▃
- 00:03.60 `motion/paper-stack/f-013.webp` ▄
- 00:03.68 `motion/paper-stack/f-014.webp` ▅
- 00:03.77 `motion/paper-stack/f-015.webp` ▅
- 00:03.85 `motion/paper-stack/f-016.webp` ▅
- 00:03.93 `motion/paper-stack/f-017.webp` ▆
- 00:04.02 `motion/paper-stack/f-018.webp` ▅
- 00:04.10 `motion/paper-stack/f-019.webp` ▅
- 00:04.18 `motion/paper-stack/f-020.webp` ▃
- 00:04.27 `motion/paper-stack/f-021.webp` ▄
- 00:04.35 `motion/paper-stack/f-022.webp` ▆
- 00:04.43 `motion/paper-stack/f-023.webp` ▇
- 00:04.52 `motion/paper-stack/f-024.webp` ▆
- 00:04.60 `motion/paper-stack/f-025.webp` ▅
- 00:04.68 `motion/paper-stack/f-026.webp` ▃
- 00:04.77 `motion/paper-stack/f-027.webp` ▁
- 00:04.85 `motion/paper-stack/f-028.webp` ▁
- 00:04.93 `motion/paper-stack/f-029.webp` ▁
- 00:05.02 `motion/paper-stack/f-030.webp` █
- 00:05.10 `motion/paper-stack/f-031.webp` ▂

### 03. Andreessen Horowitz to A16Z

00:05.10–00:07.30 (2.20 s) · 19 frames at 8 fps, 0.125 s apart · type, letters removed, slow push

Letters leave from the middle while the first A and the last Z stay in place, then close up into 'A16Z' at about 6.4. The camera drifts in throughout. The voice says 'the brands were the companies' over it.

Motion: `▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂▂█`

- 00:05.10 `motion/name-collapse/f-001.webp` ▂
- 00:05.22 `motion/name-collapse/f-002.webp` ▂
- 00:05.35 `motion/name-collapse/f-003.webp` ▂
- 00:05.47 `motion/name-collapse/f-004.webp` ▂
- 00:05.60 `motion/name-collapse/f-005.webp` ▂
- 00:05.72 `motion/name-collapse/f-006.webp` ▂
- 00:05.85 `motion/name-collapse/f-007.webp` ▂
- 00:05.97 `motion/name-collapse/f-008.webp` ▂
- 00:06.10 `motion/name-collapse/f-009.webp` ▂
- 00:06.22 `motion/name-collapse/f-010.webp` ▂
- 00:06.35 `motion/name-collapse/f-011.webp` ▂
- 00:06.47 `motion/name-collapse/f-012.webp` ▂
- 00:06.60 `motion/name-collapse/f-013.webp` ▂
- 00:06.72 `motion/name-collapse/f-014.webp` ▂
- 00:06.85 `motion/name-collapse/f-015.webp` ▂
- 00:06.97 `motion/name-collapse/f-016.webp` ▂
- 00:07.10 `motion/name-collapse/f-017.webp` ▂
- 00:07.22 `motion/name-collapse/f-018.webp` ▂
- 00:07.35 `motion/name-collapse/f-019.webp` █

### 04. Same desk, different light

00:07.10–00:09.60 (2.50 s) · 16 frames at 6 fps, 0.167 s apart · match cut, relight, counter-rotation

A match cut at 7.37 keeps the computer where it was and changes everything about its light. Two blue wedges then turn slowly around the logo while the camera keeps pushing at the same pace.

Motion: `▂▇▇▂▂▃▂▂▂▂▃▃▂▂▂█`

- 00:07.10 `motion/computer-swap/f-001.webp` ▂
- 00:07.27 `motion/computer-swap/f-002.webp` ▇
- 00:07.43 `motion/computer-swap/f-003.webp` ▇
- 00:07.60 `motion/computer-swap/f-004.webp` ▂
- 00:07.77 `motion/computer-swap/f-005.webp` ▂
- 00:07.93 `motion/computer-swap/f-006.webp` ▃
- 00:08.10 `motion/computer-swap/f-007.webp` ▂
- 00:08.27 `motion/computer-swap/f-008.webp` ▂
- 00:08.43 `motion/computer-swap/f-009.webp` ▂
- 00:08.60 `motion/computer-swap/f-010.webp` ▂
- 00:08.77 `motion/computer-swap/f-011.webp` ▃
- 00:08.93 `motion/computer-swap/f-012.webp` ▃
- 00:09.10 `motion/computer-swap/f-013.webp` ▂
- 00:09.27 `motion/computer-swap/f-014.webp` ▂
- 00:09.43 `motion/computer-swap/f-015.webp` ▂
- 00:09.60 `motion/computer-swap/f-016.webp` █

### 05. Fifteen screens wake up

00:09.60–00:12.00 (2.40 s) · 37 frames at 15 fps, 0.067 s apart · power on, array, flash

White dots open into lines, the lines into blue noise, and at 10.27 the noise becomes newsreaders. All the screens change together. At about 11.87 the whole room flashes blue for two or three frames on the way out: a preview of the room as it looks at 14.2.

Motion: `▂█▂▇▅▅▄▄▅▅▇▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▃▂▃▃▂▃▃█▇▃`

- 00:09.60 `motion/control-room/f-001.webp` ▂
- 00:09.67 `motion/control-room/f-002.webp` █
- 00:09.73 `motion/control-room/f-003.webp` ▂
- 00:09.80 `motion/control-room/f-004.webp` ▇
- 00:09.87 `motion/control-room/f-005.webp` ▅
- 00:09.93 `motion/control-room/f-006.webp` ▅
- 00:10.00 `motion/control-room/f-007.webp` ▄
- 00:10.07 `motion/control-room/f-008.webp` ▄
- 00:10.13 `motion/control-room/f-009.webp` ▅
- 00:10.20 `motion/control-room/f-010.webp` ▅
- 00:10.27 `motion/control-room/f-011.webp` ▇
- 00:10.33 `motion/control-room/f-012.webp` ▃
- 00:10.40 `motion/control-room/f-013.webp` ▃
- 00:10.47 `motion/control-room/f-014.webp` ▃
- 00:10.53 `motion/control-room/f-015.webp` ▃
- 00:10.60 `motion/control-room/f-016.webp` ▃
- 00:10.67 `motion/control-room/f-017.webp` ▃
- 00:10.73 `motion/control-room/f-018.webp` ▃
- 00:10.80 `motion/control-room/f-019.webp` ▃
- 00:10.87 `motion/control-room/f-020.webp` ▃
- 00:10.93 `motion/control-room/f-021.webp` ▃
- 00:11.00 `motion/control-room/f-022.webp` ▃
- 00:11.07 `motion/control-room/f-023.webp` ▃
- 00:11.13 `motion/control-room/f-024.webp` ▃
- 00:11.20 `motion/control-room/f-025.webp` ▃
- 00:11.27 `motion/control-room/f-026.webp` ▃
- 00:11.33 `motion/control-room/f-027.webp` ▃
- 00:11.40 `motion/control-room/f-028.webp` ▃
- 00:11.47 `motion/control-room/f-029.webp` ▂
- 00:11.53 `motion/control-room/f-030.webp` ▃
- 00:11.60 `motion/control-room/f-031.webp` ▃
- 00:11.67 `motion/control-room/f-032.webp` ▂
- 00:11.73 `motion/control-room/f-033.webp` ▃
- 00:11.80 `motion/control-room/f-034.webp` ▃
- 00:11.87 `motion/control-room/f-035.webp` █
- 00:11.93 `motion/control-room/f-036.webp` ▇
- 00:12.00 `motion/control-room/f-037.webp` ▃

### 06. From the room into the screen

00:14.20–00:16.60 (2.40 s) · 25 frames at 10 fps, 0.100 s apart · push through, layered text

'WORK', 'IS', 'NEVER' and the logo play on the center screen while the caption carries a different sentence. The camera closes in slowly, then a cut at 16.07 puts it inside the picture for 'OVER'.

Motion: `█▇▅▄▅▄▃▅▆▃▄▄▅▃▅▃▅▃▃▆▅▇▃▄▇`

- 00:14.20 `motion/into-the-screen/f-001.webp` █
- 00:14.30 `motion/into-the-screen/f-002.webp` ▇
- 00:14.40 `motion/into-the-screen/f-003.webp` ▅
- 00:14.50 `motion/into-the-screen/f-004.webp` ▄
- 00:14.60 `motion/into-the-screen/f-005.webp` ▅
- 00:14.70 `motion/into-the-screen/f-006.webp` ▄
- 00:14.80 `motion/into-the-screen/f-007.webp` ▃
- 00:14.90 `motion/into-the-screen/f-008.webp` ▅
- 00:15.00 `motion/into-the-screen/f-009.webp` ▆
- 00:15.10 `motion/into-the-screen/f-010.webp` ▃
- 00:15.20 `motion/into-the-screen/f-011.webp` ▄
- 00:15.30 `motion/into-the-screen/f-012.webp` ▄
- 00:15.40 `motion/into-the-screen/f-013.webp` ▅
- 00:15.50 `motion/into-the-screen/f-014.webp` ▃
- 00:15.60 `motion/into-the-screen/f-015.webp` ▅
- 00:15.70 `motion/into-the-screen/f-016.webp` ▃
- 00:15.80 `motion/into-the-screen/f-017.webp` ▅
- 00:15.90 `motion/into-the-screen/f-018.webp` ▃
- 00:16.00 `motion/into-the-screen/f-019.webp` ▃
- 00:16.10 `motion/into-the-screen/f-020.webp` ▆
- 00:16.20 `motion/into-the-screen/f-021.webp` ▅
- 00:16.30 `motion/into-the-screen/f-022.webp` ▇
- 00:16.40 `motion/into-the-screen/f-023.webp` ▃
- 00:16.50 `motion/into-the-screen/f-024.webp` ▄
- 00:16.60 `motion/into-the-screen/f-025.webp` ▇

### 07. The caption becomes the headline

00:16.50–00:18.95 (2.45 s) · 38 frames at 15 fps, 0.067 s apart · type, color reset, staccato

Blue cuts to white at 16.60. 'BECAUSE', 'THE', 'WORLD' and 'HAS CHANGED.' follow the voice exactly, each centered, with nothing moving except the words. Then come the logo and 'NEW MEDIA', one beat each, and the first picture.

Motion: `▄▇▅▂▂▁▁▁▄▁▁▃▄▁▁▁▁▁▆▇▁▁▁▁▁▁▁▅▇▄▁▁▁▁▁▆█▅`

- 00:16.50 `motion/white-cards/f-001.webp` ▄
- 00:16.57 `motion/white-cards/f-002.webp` ▇
- 00:16.63 `motion/white-cards/f-003.webp` ▅
- 00:16.70 `motion/white-cards/f-004.webp` ▂
- 00:16.77 `motion/white-cards/f-005.webp` ▂
- 00:16.83 `motion/white-cards/f-006.webp` ▁
- 00:16.90 `motion/white-cards/f-007.webp` ▁
- 00:16.97 `motion/white-cards/f-008.webp` ▁
- 00:17.03 `motion/white-cards/f-009.webp` ▄
- 00:17.10 `motion/white-cards/f-010.webp` ▁
- 00:17.17 `motion/white-cards/f-011.webp` ▁
- 00:17.23 `motion/white-cards/f-012.webp` ▃
- 00:17.30 `motion/white-cards/f-013.webp` ▄
- 00:17.37 `motion/white-cards/f-014.webp` ▁
- 00:17.43 `motion/white-cards/f-015.webp` ▁
- 00:17.50 `motion/white-cards/f-016.webp` ▁
- 00:17.57 `motion/white-cards/f-017.webp` ▁
- 00:17.63 `motion/white-cards/f-018.webp` ▁
- 00:17.70 `motion/white-cards/f-019.webp` ▆
- 00:17.77 `motion/white-cards/f-020.webp` ▇
- 00:17.83 `motion/white-cards/f-021.webp` ▁
- 00:17.90 `motion/white-cards/f-022.webp` ▁
- 00:17.97 `motion/white-cards/f-023.webp` ▁
- 00:18.03 `motion/white-cards/f-024.webp` ▁
- 00:18.10 `motion/white-cards/f-025.webp` ▁
- 00:18.17 `motion/white-cards/f-026.webp` ▁
- 00:18.23 `motion/white-cards/f-027.webp` ▁
- 00:18.30 `motion/white-cards/f-028.webp` ▅
- 00:18.37 `motion/white-cards/f-029.webp` ▇
- 00:18.43 `motion/white-cards/f-030.webp` ▄
- 00:18.50 `motion/white-cards/f-031.webp` ▁
- 00:18.57 `motion/white-cards/f-032.webp` ▁
- 00:18.63 `motion/white-cards/f-033.webp` ▁
- 00:18.70 `motion/white-cards/f-034.webp` ▁
- 00:18.77 `motion/white-cards/f-035.webp` ▁
- 00:18.83 `motion/white-cards/f-036.webp` ▆
- 00:18.90 `motion/white-cards/f-037.webp` █
- 00:18.97 `motion/white-cards/f-038.webp` ▅

### 08. One frame of 'FLOOD THE ZONE'

00:17.63–00:17.87 (0.24 s) · 8 frames at 30 fps, 0.033 s apart · single-frame flash, stretch, source rate

Frame by frame: 'HAS CHANGED.' holds, one frame of 'FLOOD THE ZONE' fills the height, the logo appears pulled wide for one frame, and then it is at rest. The change is too fast to read, but you feel it as a snap. The phrase comes from one of the talks the voiceover was cut from.

Motion: `▁▁▁▁▇▇▅▁`

- 00:17.63 `motion/stretch/f-001.webp` ▁
- 00:17.66 `motion/stretch/f-002.webp` ▁
- 00:17.70 `motion/stretch/f-003.webp` ▁
- 00:17.73 `motion/stretch/f-004.webp` ▁
- 00:17.76 `motion/stretch/f-005.webp` ▇
- 00:17.80 `motion/stretch/f-006.webp` ▇
- 00:17.83 `motion/stretch/f-007.webp` ▅
- 00:17.86 `motion/stretch/f-008.webp` ▁

### 09. One company per beat

00:18.80–00:22.40 (3.60 s) · 37 frames at 10 fps, 0.100 s apart · cut on the beat, fixed center

SpaceX, ElevenLabs, Kalshi, fal, EliseAI, Ideogram. Each picture moves in its own way, but the logo stays in the same place at about the same size, so your eye never has to search.

Motion: `▆▇▅▆▆▆▇▆▅▅▅▅▇▆▆▆▆▆▇▂▂▂▂▂▆▁▁▁▁▇▆▆▅▄▄▆▅`

- 00:18.80 `motion/first-logos/f-001.webp` ▆
- 00:18.90 `motion/first-logos/f-002.webp` ▇
- 00:19.00 `motion/first-logos/f-003.webp` ▅
- 00:19.10 `motion/first-logos/f-004.webp` ▆
- 00:19.20 `motion/first-logos/f-005.webp` ▆
- 00:19.30 `motion/first-logos/f-006.webp` ▆
- 00:19.40 `motion/first-logos/f-007.webp` ▇
- 00:19.50 `motion/first-logos/f-008.webp` ▆
- 00:19.60 `motion/first-logos/f-009.webp` ▅
- 00:19.70 `motion/first-logos/f-010.webp` ▅
- 00:19.80 `motion/first-logos/f-011.webp` ▅
- 00:19.90 `motion/first-logos/f-012.webp` ▅
- 00:20.00 `motion/first-logos/f-013.webp` ▇
- 00:20.10 `motion/first-logos/f-014.webp` ▆
- 00:20.20 `motion/first-logos/f-015.webp` ▆
- 00:20.30 `motion/first-logos/f-016.webp` ▆
- 00:20.40 `motion/first-logos/f-017.webp` ▆
- 00:20.50 `motion/first-logos/f-018.webp` ▆
- 00:20.60 `motion/first-logos/f-019.webp` ▇
- 00:20.70 `motion/first-logos/f-020.webp` ▂
- 00:20.80 `motion/first-logos/f-021.webp` ▂
- 00:20.90 `motion/first-logos/f-022.webp` ▂
- 00:21.00 `motion/first-logos/f-023.webp` ▂
- 00:21.10 `motion/first-logos/f-024.webp` ▂
- 00:21.20 `motion/first-logos/f-025.webp` ▆
- 00:21.30 `motion/first-logos/f-026.webp` ▁
- 00:21.40 `motion/first-logos/f-027.webp` ▁
- 00:21.50 `motion/first-logos/f-028.webp` ▁
- 00:21.60 `motion/first-logos/f-029.webp` ▁
- 00:21.70 `motion/first-logos/f-030.webp` ▇
- 00:21.80 `motion/first-logos/f-031.webp` ▆
- 00:21.90 `motion/first-logos/f-032.webp` ▆
- 00:22.00 `motion/first-logos/f-033.webp` ▅
- 00:22.10 `motion/first-logos/f-034.webp` ▄
- 00:22.20 `motion/first-logos/f-035.webp` ▄
- 00:22.30 `motion/first-logos/f-036.webp` ▆
- 00:22.40 `motion/first-logos/f-037.webp` ▅

### 10. The four-beat chorus

00:25.70–00:28.15 (2.45 s) · 38 frames at 15 fps, 0.067 s apart · type stretch, ident, single-frame flash

The logo spins up in the first beat. Then the words come faster than the beat, two in each, stretched to the height of the screen and changing width with every word. 'OVER' starts narrow and snaps wide at about 27.6.

Motion: `▆▄▄▇▅▆▆▆▄▃██▃▃▆▄▄▃▇▃█▇▂▇▃▃▃▆▃▆▁▇▂▃▃▅▇▃`

- 00:25.70 `motion/work-ident/f-001.webp` ▆
- 00:25.77 `motion/work-ident/f-002.webp` ▄
- 00:25.83 `motion/work-ident/f-003.webp` ▄
- 00:25.90 `motion/work-ident/f-004.webp` ▇
- 00:25.97 `motion/work-ident/f-005.webp` ▅
- 00:26.03 `motion/work-ident/f-006.webp` ▆
- 00:26.10 `motion/work-ident/f-007.webp` ▆
- 00:26.17 `motion/work-ident/f-008.webp` ▆
- 00:26.23 `motion/work-ident/f-009.webp` ▄
- 00:26.30 `motion/work-ident/f-010.webp` ▃
- 00:26.37 `motion/work-ident/f-011.webp` █
- 00:26.43 `motion/work-ident/f-012.webp` █
- 00:26.50 `motion/work-ident/f-013.webp` ▃
- 00:26.57 `motion/work-ident/f-014.webp` ▃
- 00:26.63 `motion/work-ident/f-015.webp` ▆
- 00:26.70 `motion/work-ident/f-016.webp` ▄
- 00:26.77 `motion/work-ident/f-017.webp` ▄
- 00:26.83 `motion/work-ident/f-018.webp` ▃
- 00:26.90 `motion/work-ident/f-019.webp` ▇
- 00:26.97 `motion/work-ident/f-020.webp` ▃
- 00:27.03 `motion/work-ident/f-021.webp` █
- 00:27.10 `motion/work-ident/f-022.webp` ▇
- 00:27.17 `motion/work-ident/f-023.webp` ▂
- 00:27.23 `motion/work-ident/f-024.webp` ▇
- 00:27.30 `motion/work-ident/f-025.webp` ▃
- 00:27.37 `motion/work-ident/f-026.webp` ▃
- 00:27.43 `motion/work-ident/f-027.webp` ▃
- 00:27.50 `motion/work-ident/f-028.webp` ▆
- 00:27.57 `motion/work-ident/f-029.webp` ▃
- 00:27.63 `motion/work-ident/f-030.webp` ▆
- 00:27.70 `motion/work-ident/f-031.webp` ▁
- 00:27.77 `motion/work-ident/f-032.webp` ▇
- 00:27.83 `motion/work-ident/f-033.webp` ▂
- 00:27.90 `motion/work-ident/f-034.webp` ▃
- 00:27.97 `motion/work-ident/f-035.webp` ▃
- 00:28.03 `motion/work-ident/f-036.webp` ▅
- 00:28.10 `motion/work-ident/f-037.webp` ▇
- 00:28.17 `motion/work-ident/f-038.webp` ▃

### 11. The stop

00:34.90–00:37.60 (2.70 s) · 28 frames at 10 fps, 0.100 s apart · silence, black, restart

The ident starts again at 35.07 as if a third set were coming. Black cuts it off at 35.50. The voice finishes its sentence, there is about half a second of near silence, and it starts the next one in the dark. The picture returns at 37.3 with a white frame and the first number already counting.

Motion: `▄▆▁▆▆▇█▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁█▄▄▄`

- 00:34.90 `motion/cut-to-black/f-001.webp` ▄
- 00:35.00 `motion/cut-to-black/f-002.webp` ▆
- 00:35.10 `motion/cut-to-black/f-003.webp` ▁
- 00:35.20 `motion/cut-to-black/f-004.webp` ▆
- 00:35.30 `motion/cut-to-black/f-005.webp` ▆
- 00:35.40 `motion/cut-to-black/f-006.webp` ▇
- 00:35.50 `motion/cut-to-black/f-007.webp` █
- 00:35.60 `motion/cut-to-black/f-008.webp` ▁
- 00:35.70 `motion/cut-to-black/f-009.webp` ▁
- 00:35.80 `motion/cut-to-black/f-010.webp` ▁
- 00:35.90 `motion/cut-to-black/f-011.webp` ▁
- 00:36.00 `motion/cut-to-black/f-012.webp` ▁
- 00:36.10 `motion/cut-to-black/f-013.webp` ▁
- 00:36.20 `motion/cut-to-black/f-014.webp` ▁
- 00:36.30 `motion/cut-to-black/f-015.webp` ▁
- 00:36.40 `motion/cut-to-black/f-016.webp` ▁
- 00:36.50 `motion/cut-to-black/f-017.webp` ▁
- 00:36.60 `motion/cut-to-black/f-018.webp` ▁
- 00:36.70 `motion/cut-to-black/f-019.webp` ▁
- 00:36.80 `motion/cut-to-black/f-020.webp` ▁
- 00:36.90 `motion/cut-to-black/f-021.webp` ▁
- 00:37.00 `motion/cut-to-black/f-022.webp` ▁
- 00:37.10 `motion/cut-to-black/f-023.webp` ▁
- 00:37.20 `motion/cut-to-black/f-024.webp` ▁
- 00:37.30 `motion/cut-to-black/f-025.webp` █
- 00:37.40 `motion/cut-to-black/f-026.webp` ▄
- 00:37.50 `motion/cut-to-black/f-027.webp` ▄
- 00:37.60 `motion/cut-to-black/f-028.webp` ▄

### 12. Three numbers, no pause

00:37.30–00:42.00 (4.70 s) · 29 frames at 6 fps, 0.167 s apart · count up, label from below

Each figure counts for roughly half a second, lands, and gets a small label sliding up from below. They run across the cuts, so the clips change under a number that is standing still. The third is over the person who tells the next story.

Motion: `█▄▄▅▄▃▃▅▄▄▅▃▃▅▂▆▁▁▆▂▂▃▄▂▁▁▁▁▇`

- 00:37.30 `motion/counters/f-001.webp` █
- 00:37.47 `motion/counters/f-002.webp` ▄
- 00:37.63 `motion/counters/f-003.webp` ▄
- 00:37.80 `motion/counters/f-004.webp` ▅
- 00:37.97 `motion/counters/f-005.webp` ▄
- 00:38.13 `motion/counters/f-006.webp` ▃
- 00:38.30 `motion/counters/f-007.webp` ▃
- 00:38.47 `motion/counters/f-008.webp` ▅
- 00:38.63 `motion/counters/f-009.webp` ▄
- 00:38.80 `motion/counters/f-010.webp` ▄
- 00:38.97 `motion/counters/f-011.webp` ▅
- 00:39.13 `motion/counters/f-012.webp` ▃
- 00:39.30 `motion/counters/f-013.webp` ▃
- 00:39.47 `motion/counters/f-014.webp` ▅
- 00:39.63 `motion/counters/f-015.webp` ▂
- 00:39.80 `motion/counters/f-016.webp` ▆
- 00:39.97 `motion/counters/f-017.webp` ▁
- 00:40.13 `motion/counters/f-018.webp` ▁
- 00:40.30 `motion/counters/f-019.webp` ▆
- 00:40.47 `motion/counters/f-020.webp` ▂
- 00:40.63 `motion/counters/f-021.webp` ▂
- 00:40.80 `motion/counters/f-022.webp` ▃
- 00:40.97 `motion/counters/f-023.webp` ▄
- 00:41.13 `motion/counters/f-024.webp` ▂
- 00:41.30 `motion/counters/f-025.webp` ▁
- 00:41.47 `motion/counters/f-026.webp` ▁
- 00:41.63 `motion/counters/f-027.webp` ▁
- 00:41.80 `motion/counters/f-028.webp` ▁
- 00:41.97 `motion/counters/f-029.webp` ▇

### 13. Four grounds under one tablet

00:52.10–00:53.60 (1.50 s) · 23 frames at 15 fps, 0.067 s apart · match cut, fixed foreground

Sand, grass, snow and stone go by in under half a second while the hands and the tablet hold the same position. Black frames fall between two of the pairs. Then the camera tips up off the tablet and flies forward.

Motion: `▅▅▇▄▇▂▆▇▄█▄▅▄▅▆▅▆▅▆▆▅█▁`

- 00:52.10 `motion/grounds/f-001.webp` ▅
- 00:52.17 `motion/grounds/f-002.webp` ▅
- 00:52.23 `motion/grounds/f-003.webp` ▇
- 00:52.30 `motion/grounds/f-004.webp` ▄
- 00:52.37 `motion/grounds/f-005.webp` ▇
- 00:52.43 `motion/grounds/f-006.webp` ▂
- 00:52.50 `motion/grounds/f-007.webp` ▆
- 00:52.57 `motion/grounds/f-008.webp` ▇
- 00:52.63 `motion/grounds/f-009.webp` ▄
- 00:52.70 `motion/grounds/f-010.webp` █
- 00:52.77 `motion/grounds/f-011.webp` ▄
- 00:52.83 `motion/grounds/f-012.webp` ▅
- 00:52.90 `motion/grounds/f-013.webp` ▄
- 00:52.97 `motion/grounds/f-014.webp` ▅
- 00:53.03 `motion/grounds/f-015.webp` ▆
- 00:53.10 `motion/grounds/f-016.webp` ▅
- 00:53.17 `motion/grounds/f-017.webp` ▆
- 00:53.23 `motion/grounds/f-018.webp` ▅
- 00:53.30 `motion/grounds/f-019.webp` ▆
- 00:53.37 `motion/grounds/f-020.webp` ▆
- 00:53.43 `motion/grounds/f-021.webp` ▅
- 00:53.50 `motion/grounds/f-022.webp` █
- 00:53.57 `motion/grounds/f-023.webp` ▁

### 14. Decision to title

00:54.60–00:58.30 (3.70 s) · 38 frames at 10 fps, 0.100 s apart · type beside speaker, step down, white flash

'LET'S', 'DO' and 'IT.' land with the spoken words. One flash of white, and the ident from the first second of the film plays again, this time long enough to read.

Motion: `▁▅▁▄▁▂▁▁▁▁▁▁█▇▇▄█▆▄▃▃▃▄▄▇▃▇▂▇▂▂▃▃▇▅▆▆▄`

- 00:54.60 `motion/lets-do-it/f-001.webp` ▁
- 00:54.70 `motion/lets-do-it/f-002.webp` ▅
- 00:54.80 `motion/lets-do-it/f-003.webp` ▁
- 00:54.90 `motion/lets-do-it/f-004.webp` ▄
- 00:55.00 `motion/lets-do-it/f-005.webp` ▁
- 00:55.10 `motion/lets-do-it/f-006.webp` ▂
- 00:55.20 `motion/lets-do-it/f-007.webp` ▁
- 00:55.30 `motion/lets-do-it/f-008.webp` ▁
- 00:55.40 `motion/lets-do-it/f-009.webp` ▁
- 00:55.50 `motion/lets-do-it/f-010.webp` ▁
- 00:55.60 `motion/lets-do-it/f-011.webp` ▁
- 00:55.70 `motion/lets-do-it/f-012.webp` ▁
- 00:55.80 `motion/lets-do-it/f-013.webp` █
- 00:55.90 `motion/lets-do-it/f-014.webp` ▇
- 00:56.00 `motion/lets-do-it/f-015.webp` ▇
- 00:56.10 `motion/lets-do-it/f-016.webp` ▄
- 00:56.20 `motion/lets-do-it/f-017.webp` █
- 00:56.30 `motion/lets-do-it/f-018.webp` ▆
- 00:56.40 `motion/lets-do-it/f-019.webp` ▄
- 00:56.50 `motion/lets-do-it/f-020.webp` ▃
- 00:56.60 `motion/lets-do-it/f-021.webp` ▃
- 00:56.70 `motion/lets-do-it/f-022.webp` ▃
- 00:56.80 `motion/lets-do-it/f-023.webp` ▄
- 00:56.90 `motion/lets-do-it/f-024.webp` ▄
- 00:57.00 `motion/lets-do-it/f-025.webp` ▇
- 00:57.10 `motion/lets-do-it/f-026.webp` ▃
- 00:57.20 `motion/lets-do-it/f-027.webp` ▇
- 00:57.30 `motion/lets-do-it/f-028.webp` ▂
- 00:57.40 `motion/lets-do-it/f-029.webp` ▇
- 00:57.50 `motion/lets-do-it/f-030.webp` ▂
- 00:57.60 `motion/lets-do-it/f-031.webp` ▂
- 00:57.70 `motion/lets-do-it/f-032.webp` ▃
- 00:57.80 `motion/lets-do-it/f-033.webp` ▃
- 00:57.90 `motion/lets-do-it/f-034.webp` ▇
- 00:58.00 `motion/lets-do-it/f-035.webp` ▅
- 00:58.10 `motion/lets-do-it/f-036.webp` ▆
- 00:58.20 `motion/lets-do-it/f-037.webp` ▆
- 00:58.30 `motion/lets-do-it/f-038.webp` ▄

## Key frames

One frame per visual idea, from the one-per-second set.

- 00:00.00 `seconds/second-00001.webp` Warm stage light, a blue curtain and a one-line caption in small white serif: 'Old media'. A third of a second of logo and blue light has already flashed past before this shot.
- 00:02.00 `seconds/second-00003.webp` 'very restricted' builds a word at a time in the same spot. The quiet type belongs to the old world the speaker is describing.
- 00:03.00 `seconds/second-00004.webp` Newspapers, a radio and a television set as cutouts on pale grey. 'Restricted channels' becomes a pile of objects.
- 00:04.00 `seconds/second-00005.webp` The pile slides together and the camera pushes into one front page, 'Netscape, Microsoft duel', until only its photograph is left on black.
- 00:05.00 `seconds/second-00006.webp` An old desktop computer in the dark. The screen reads 'ANDREESSEN HOROWITZ', already losing letters from the middle.
- 00:06.00 `seconds/second-00007.webp` The letters have closed up to 'A16Z', on the words 'the brands were the companies'. The firm's nickname is explained without a line about it.
- 00:07.00 `seconds/second-00008.webp` Same computer, same framing, new decade. The light turns from tungsten to blue and the serif name becomes the current logo.
- 00:10.00 `seconds/second-00011.webp` Fifteen screens of vintage news presenters, on 'where the respectability…'. The wall curves around the camera like a control room.
- 00:13.00 `seconds/second-00014.webp` 'I don't believe that anymore.' The film has just come back to a person after nine seconds of objects and screens, in time for the change of mind.
- 00:14.00 `seconds/second-00015.webp` The dark control room floods with blue-white light. The screens that carried newsreaders now carry the logo.
- 00:15.00 `seconds/second-00016.webp` 'NEVER' on the middle screen, part of 'WORK IS NEVER OVER'. The voice is still saying something else in the caption below.
- 00:16.00 `seconds/second-00017.webp` The camera is now inside the screen: 'OVER' fills it, with scan lines and a glow at the edges.
- 00:17.00 `seconds/second-00018.webp` White, silence in the bass, black condensed capitals: 'HAS CHANGED.' The spoken caption has become the headline.
- 00:18.00 `seconds/second-00019.webp` 'NEW MEDIA', one beat before the drums and the first logo.
- 00:19.00 `seconds/second-00020.webp` ElevenLabs over a tunnel at speed. Every company gets the same treatment: one moving picture, one white logo in the center.
- 00:20.00 `seconds/second-00021.webp` Kalshi over vintage basketball footage. The picture sets a mood; it does not explain the product.
- 00:21.00 `seconds/second-00022.webp` EliseAI over an interview set-up. The logo sits on the face, so you read the name first.
- 00:22.00 `seconds/second-00023.webp` Wabi over a painted landscape, with a text field typing behind the logo. A light frame after several dark ones.
- 00:23.00 `seconds/second-00024.webp` Lassie over a form being stamped 'PAID', the most literal picture in the run.
- 00:24.00 `seconds/second-00025.webp` QuiverAI drawn as its own selected object, with handles and a cursor. The logo is the picture.
- 00:25.00 `seconds/second-00026.webp` Sola over night traffic, the twelfth logo and the end of the first set.
- 00:26.00 `seconds/second-00027.webp` The ident between the two sets: 'WORK' stretched to nearly the full height of the screen.
- 00:27.00 `seconds/second-00028.webp` The logo again, inside a turning blue shape. For four beats the film is about the firm instead of its clients.
- 00:28.00 `seconds/second-00029.webp` Rillet opens the second set as a button on white, with a pixel cursor on its way to it.
- 00:30.00 `seconds/second-00031.webp` Unlimited Industries in grainy black and white: a figure mid-swing.
- 00:31.00 `seconds/second-00032.webp` Oboe over two people walking down a city street.
- 00:32.00 `seconds/second-00033.webp` Special over a grinning man in a tan jacket. Old video texture makes very different sources look related.
- 00:33.00 `seconds/second-00034.webp` Hilbert over a face pushed so close to a screen that it becomes colored lines.
- 00:34.00 `seconds/second-00035.webp` Endra, the twenty-fourth logo. 'You can't be half and half' starts over it.
- 00:36.00 `seconds/second-00037.webp` Black, with no music. Half a second here is close to digital silence.
- 00:37.00 `seconds/second-00038.webp` The count begins over a stage show, on its way to 317M+. 'The whole motion of the old world…' has started again in the dark.
- 00:38.00 `seconds/second-00039.webp` '317M+ ALL TIME IMPRESSIONS'. The number stays put while the clip under it changes.
- 00:39.00 `seconds/second-00040.webp` Second number: followers, stopping at 2.1M+. The label arrives from below as the count finishes.
- 00:41.00 `seconds/second-00042.webp` '2M+ TOTAL HOURS WATCHED' over someone who is already telling the next story.
- 00:42.00 `seconds/second-00043.webp` A hand reaches toward a rock arch and a sunlit valley, on 'this idea of working with a virtual production'.
- 00:43.00 `seconds/second-00044.webp` The same hand from behind. The rock is a real prop and the valley is a picture on an LED wall.
- 00:45.00 `seconds/second-00046.webp` 'This is, what, four weeks away?' The calmest stretch in the film: three seconds on one face, with a single move closer.
- 00:47.00 `seconds/second-00048.webp` The trick shown: a dark studio with one boulder in it, before the LED wall comes on.
- 00:48.00 `seconds/second-00049.webp` The crew at work, seen from behind the monitor.
- 00:49.00 `seconds/second-00050.webp` A spaceship cockpit in blue and magenta. The cuts tighten again as the story speeds up.
- 00:50.00 `seconds/second-00051.webp` 'IT'S SUCH A CRAZY…' The white card and condensed capitals return, now for the client's words.
- 00:52.00 `seconds/second-00053.webp` A tablet held over grass, showing a stone path. Four different grounds pass under the same two hands.
- 00:54.00 `seconds/second-00055.webp` Back to the speaker for the decision. Space is left on the right.
- 00:55.00 `seconds/second-00056.webp` 'LET'S DO IT.' steps down the empty side, a word at a time with the voice.
- 00:56.00 `seconds/second-00057.webp` The logo on a dark tube screen, under 'That's one small step for man'.
- 00:58.00 `seconds/second-00059.webp` 'NEW STORIES', slowly shrinking. After a film of half-second shots, a two-second hold feels long.
- 01:01.00 `seconds/second-00062.webp` 'FOR NEW FOUNDERS'. The last line says who the film is for.
- 01:03.00 `seconds/second-00064.webp` Black logo on white, still, for the last two seconds.
