# Kajal Ji Birthday Experience — Project Plan

## Workspace inspection

- The active workspace, `C:\Users\Me\Music\New folder`, had no existing application source or package manifest. The neighboring `russianmarket-shop` app is outside this project scope and will remain untouched.
- The initial two archives contained 13 celebration graphics. The project update supplied a new ZIP containing six JPEG portraits and the original track `Dilruba Dilnasheen.mp3.mpeg`.
- Windows media metadata reports the supplied soundtrack as 2:53 at 128 kbps. It is bundled without transcoding at `public/audio/Dilruba-Dilnasheen.mp3`.
- The six portraits are all present locally. The hero uses `kajal-01.jpeg`, the editorial portrait uses `kajal-02.jpeg`, the memory section uses `kajal-06.jpeg`, and `kajal-03.jpeg`, `kajal-04.jpeg`, and `kajal-05.jpeg` fill the gallery. No face or appearance is generated or altered.
- The recipient is Kajal Ji. English and Hindi birthday wishes are editable in the central content file.

## Art direction

Create a warm editorial celebration: deep espresso and wine-red opening, softened into candlelit ivory, champagne, blush, and muted rose gold. Pair an expressive serif display face with quiet sans-serif labels; use a script accent sparingly for the letter. Build depth from restrained paper grain, hairline gold rules, layered light, floral linework, and generous negative space rather than generic gradients or busy confetti. Motion is short, deliberate, and reduced for `prefers-reduced-motion`.

## Page structure

1. **Cinematic envelope intro** — full-viewport dark-to-warm reveal, restrained gold dust, “A Special Day. For Kajal Ji.”, an accessible skip control, and “Open Your Surprise ❤️”. Opening or skipping dismisses the intro and starts the supplied local soundtrack.
2. **Birthday hero** — “HAPPY BIRTHDAY KAJAL”, a real portrait with its natural ratio, an English birthday line, and Kajal Ji’s Hindi wish.
3. **Editorial portrait** — a second real portrait in a refined satin-and-paper frame.
4. **Cinematic memory** — the third selected portrait with a quiet bilingual memory caption.
5. **Personal photo gallery** — an asymmetric, responsive layout for the remaining three portraits. Click/tap opens a keyboard-accessible lightbox with previous/next, close, swipe navigation, and optional slideshow pause/resume.
6. **Birthday letter** — textured-paper treatment and an envelope interaction that reveals editable Hindi/English wishes.
7. **Finale** — animated cake and candles, restrained particles/confetti, the closing message, and a subtle return to the hero portrait.
8. **Persistent music control** — one native audio element for the supplied 2:53 song, with play/pause, mute, volume, and progress. Playback starts from the intro interaction and continues across sections.

## Asset requirements and handling

- Bundle all six provided JPEGs locally under `public/images/`; retain their source pixels and natural aspect ratio.
- Bundle the supplied soundtrack locally under `public/audio/Dilruba-Dilnasheen.mp3`; no other audio is used.
- Keep recipient name, bilingual messages, letter, photo roles/captions, and audio path together in `src/data/birthday.ts`.

## Implementation plan

1. Establish a small TypeScript + React + Vite static app in this folder; no backend, paid service, or animation dependency.
2. Add all local portraits and the original song; implement the cinematic intro, image-led story, interactive gallery/lightbox, letter reveal, finale, and single-instance audio controls.
3. Art-direct responsive CSS for narrow screens first, add accessible controls, reduced-motion handling, semantic metadata, local favicon, loading/error states, and no-overflow safeguards.
4. Validate the build and browser interactions at mobile and desktop sizes, verify all six images and real audio playback/metadata, and fix issues before handoff.
