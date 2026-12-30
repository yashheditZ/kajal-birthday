# Kajal Ji Birthday Experience

A local-first birthday celebration for Kajal Ji, built with React, TypeScript, and Vite. The page uses original SVG and CSS decorations, a three-tier cake illustration, a cinematic invitation, and bilingual birthday messages. It has no backend and does not load images, audio, or fonts from external services.

## Run locally

```powershell
npm install
npm run dev
```

Create a production build with `npm run build`.

## Personalize

Edit [`src/data/birthday.ts`](./src/data/birthday.ts) to change the recipient name, English/Hindi wishes, letter, closing message, photo captions, or audio path. All six supplied portraits remain in `public/images/`; the hero, editorial and memory sections feature three portraits, and the six-photo gallery opens every supplied image in a swipeable viewer with previous/next controls and an optional slideshow.

The supplied soundtrack is bundled at `public/audio/Dilruba-Dilnasheen.mp3`. One audio element starts after the intro’s first interaction and continues as the reader moves through the page. The floating player includes playback, mute, volume, seek, time, and a visualizer.

The images in `public/images/` are the original supplied JPEGs. They keep their natural aspect ratios and open in a swipeable, keyboard-operable viewer. Decorative balloons, flowers, fairy lights, cake details, gifts, and confetti are drawn in the page with SVG and CSS, so they do not need external artwork or libraries.
