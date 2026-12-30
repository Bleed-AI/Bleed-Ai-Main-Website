# Lab studio: the pictures of first screens G and I

Created: 2026-12-30 · Last updated: 2026-12-30 · Author: Claude

Real 3D scenes, lit softly by averaging a few hundred passes with the lamp moved a little each time. A still takes a few seconds.

- `opts.cjs`: every setting (camera, size, which books are white, which piece hangs in the frame). Gd, Gp = the shelf, wide and phone. Id, Ip = the gallery, wide and phone.
- Still: `node run.cjs Gd 2 260 out.png`. First frame of the movement: add ` 1`. All frames: `node run.cjs Gd 1.33334 110 frames/Gd.png 60` (gallery: 68).
- Film: `bash enc.sh frames/Gd out.mp4 20`.
- Another piece in the frame: change `doors` in `opts.cjs` to any 16:9 picture under `/pub/` (= `public/`).
- The gallery needs `rig.js` next to these files: `src/components/lab/penn/rig.ts` turned into plain JavaScript with `typescript`'s `transpileModule` (target ES2022). It is not kept here so that it can never be an old Penn.
- Used by `src/components/lab/hero/Plate.tsx` through `public/images/lab-hero/shelf-*` and `gallery-*`.
