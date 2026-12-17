# HSK Pocket

A free web app for learning the vocabulary of **HSK 1 to HSK 4 on the HSK 3.0 syllabus (2025)**: 2,000 words in total (300 at level 1, 200 at level 2, 500 at level 3 and 1,000 at level 4), with spaced-repetition flashcards, listening, reading, writing and speaking practice, dialogues and games.

Everything runs in the browser and progress is saved in the browser's local storage, so the app works offline. Learners can download a backup file, or create an optional free account (Supabase) that syncs progress across their devices. See [docs/ACCOUNTS-SETUP.md](docs/ACCOUNTS-SETUP.md) to turn accounts on.

## What is real and what is not yet

| Feature | Status |
|---|---|
| Spaced repetition | Real. Flashcards use the [FSRS](https://github.com/open-spaced-repetition/ts-fsrs) scheduler (the same family Anki uses). Each word gets its own next review date. |
| Word list | Levels 1 to 4 checked word by word against the HSK 3.0 (2025) syllabus. See [src/data/SOURCES.md](src/data/SOURCES.md) for sources and checks. |
| Dialogues | 36 original dialogues (12 for HSK 1, 8 each for HSK 2, 3 and 4), 6-7 lines each. Every dialogue only uses words up to its own level. |
| Audio | Recorded natural Mandarin voices (Azure neural TTS), made once and served from `public/audio`. Falls back to the device's voice for anything not recorded. Setup: [docs/AUDIO-SETUP.md](docs/AUDIO-SETUP.md). |
| Speaking check | Uses the browser's speech recognition, which compares characters only. It cannot judge tones, and in Chrome it relies on a Google service that does not work in mainland China. |
| Writing | Stroke order for every HSK 1-4 character with [Hanzi Writer](https://hanziwriter.org) (MIT): watch the strokes, trace them, then write from memory. Each stroke is checked as you draw. Stroke shapes are in `public/strokes` (rebuild with `bun run strokes`) and work offline after the first use. Writing progress is in backups and syncs to accounts. |

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer, or [Bun](https://bun.sh).

```bash
bun install        # or: npm install
bun run dev        # opens on http://localhost:3000
bun run test       # runs the automated tests
bun run lint       # type-checks the code
bun run build      # builds the site into dist/
```

## Project layout

- `src/data/` word lists and dialogues
- `src/utils/srs.ts` spaced-repetition scheduling
- `src/utils/storage.ts` saving progress, streaks and backup files
- `src/utils/sync.ts` merging progress between devices; `src/utils/cloud.ts` optional accounts and sync (Supabase)
- `supabase/setup.sql` the database table and security rules for accounts
- `src/utils/date.ts` dates in the learner's own time zone
- `src/components/` the screens

## Loading in mainland China

The app does not load anything from Google: the Latin fonts are bundled with the app, and Chinese text uses the device's own Chinese font. A custom domain is still recommended instead of `*.vercel.app`, which is sometimes blocked in China.

## Credits

- Word list: HSK 3.0 syllabus (2025), Chinese Testing International. Meanings and example sentences are original to this project. Details in [src/data/SOURCES.md](src/data/SOURCES.md).
- Scheduler: [ts-fsrs](https://github.com/open-spaced-repetition/ts-fsrs) (MIT).
- Fonts: Plus Jakarta Sans and JetBrains Mono (SIL Open Font License), via Fontsource.
