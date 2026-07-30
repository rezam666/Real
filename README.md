# Amber Room

A private, cinematic vinyl player for one music collection. Next.js 15 (App
Router), TypeScript, Tailwind CSS, Framer Motion, Howler.js, Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Add your music

1. Drop audio files into `public/assets/audio/` (see the README.txt there for
   expected filenames, or rename freely and update `data/tracks.ts`).
2. Drop a short, quiet needle-drop/crackle sample in as
   `public/assets/audio/vinyl-crackle.mp3`.
3. Edit `data/tracks.ts` — title, artist, album, and file path per track. The
   list can be any length; the playlist and vinyl label both read from it.

## About the opening moment

The brief calls for playback to start the instant the page loads. Browsers
won't allow that — audio can only begin after a person interacts with the
page at least once. So the experience opens on a quiet "Enter the Room"
gesture (`components/IntroGate.tsx`) that fades to black; the tap *is* the
gesture, and everything after it — tonearm dropping, the crackle, track one
fading in — plays out exactly as choreographed in the brief. If you're
embedding this behind a click that already happened (e.g. a splash page you
control), you can call `enterRoom()` from that click handler instead and
remove `IntroGate`.

## Architecture

- `context/PlayerContext.tsx` — all playback state and the Howler engine.
  Every component reads from `usePlayer()`; there's a single source of
  truth for what's playing, the tonearm's position, and transport state.
- `components/VinylPlayer.tsx` + `Tonearm.tsx` — the record and arm. Vinyl
  rotation uses a plain CSS animation with `animation-play-state`, so
  pausing and resuming always continues from the same angle instead of
  snapping.
- `components/Playlist.tsx` — hidden until 3s after playback starts, then
  slides in from the right (bottom sheet on mobile).
- `components/PlayerControls.tsx`, `ProgressBar.tsx`, `VolumeSlider.tsx` —
  transport.
- `data/tracks.ts` — the collection.

## Notes

- Reduced-motion is respected globally (`app/globals.css`).
- All interactive controls have visible keyboard focus states.
- No backend, auth, or upload flow — this is meant to run against a fixed,
  personal set of files you provide.
