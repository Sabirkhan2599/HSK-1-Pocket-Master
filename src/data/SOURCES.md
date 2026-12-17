# Where the word lists come from

## The word list itself (all levels)

The headwords, their pinyin and their part of speech follow the **HSK 3.0 exam syllabus
(2025 revision)** published by Chinese Testing International (chinesetest.cn).
It has 300 words at level 1, 200 new words at level 2, 500 at level 3 and 1,000 at level 4
(2,000 in total by the end of HSK 4).

We read the list from the public data set
[chelsea6502/hsk-2025-data](https://github.com/chelsea6502/hsk-2025-data) (`vocabulary.tsv`),
which was transcribed from chinesetest.cn. That repository has no license file, so we only take
from it what the official syllabus itself states (which word belongs to which level, its pinyin
and its part of speech). This is factual information from a public exam standard, not creative
writing. We did not copy any other content from it.

## Meanings, example sentences and categories

Written for HSK Pocket. They are not copied from any dictionary or textbook, so they belong to
this project.

## How HSK 3 and HSK 4 were checked (December 2026)

- **Pinyin and tones**: every one of the 1,500 words was compared syllable by syllable with
  [CC-CEDICT](https://www.mdbg.net/chinese/dictionary?page=cc-cedict) and with the
  [pypinyin](https://github.com/mozillazg/python-pinyin) dictionary. All words agree with at
  least one of them, apart from 28 where the syllabus deliberately differs (tone changes of
  一 and 不 such as *yíyàng*, neutral tones such as *zǎochen*, erhua such as *yíkuàir*, and
  the official spoken readings 血 *xiě*, 嗯 *ǹg* and 好处 *hǎochù*). In every case the app
  follows the official syllabus.
- **Example sentences**: each sentence was checked automatically to make sure it contains its
  word and that its pinyin matches its characters one by one. The few differences the checker
  flagged were all correct readings it does not know (for example 一场 *yì chǎng*,
  照片 *zhàopiàn*, 得 *děi*).
- **Stroke counts** were counted from the open stroke data in
  [hanzi-writer-data](https://github.com/chanind/hanzi-writer-data). Only the number is used.

None of the tools above ship with the app; they were only used to check the data.

## Dialogues

All 36 dialogues in `situations.ts` (12 for HSK 1, 8 each for HSK 2, 3 and 4) were written for
HSK Pocket; the HSK 1 and HSK 2 ones were rewritten in December 2026 because some lines used
words from higher levels and their word links pointed at the wrong words. Each line was checked
automatically: its words must all be in the HSK list at or below the dialogue's level (names such
as 北京 or 云南 aside), and its pinyin must line up with its characters. The word links are
generated from the word lists, and tests check that every linked word appears in its line and is
at or below the dialogue's level.

## Ids

| Level | Words | Ids |
|---|---|---|
| HSK 1 | 300 | 1-300 |
| HSK 2 | 200 | 1001-1200 |
| HSK 3 | 500 | 3001-3500 |
| HSK 4 | 1,000 | 4001-5000 |

Ids never change once published, because saved progress is stored by id.

## Audio

Recorded audio in `public/audio` is generated with Microsoft Azure AI Speech
prebuilt neural voices (zh-CN Xiaochen, Xiaoxiao, Yunxi, Yunyang) by
`scripts/generate-audio.ts`. See `docs/AUDIO-SETUP.md`.

## Stories

The 40 graded stories in `stories.ts` (5 short and 5 long for each of HSK 1 to 4) were written
for HSK Pocket in December 2026. They are original and belong to this project.

They are written as plain text in `tools/stories/hsk1.txt` to `hsk4.txt` and turned into
`stories.ts` by `tools/stories/build_stories.py`. The script splits every sentence into words
using only the HSK words at or below the story's level (plus the names listed for that story,
such as 北京 or 王安) and stops if any character is left over, so a story cannot use a word above
its level. It also writes each word's pinyin from the official word list (with the tone changes
of 一 and 不) and links each word to its id. Tests in `__tests__/stories.test.ts` check the result
again: 5 short and 5 long stories per level, every linked word at or below the story's level,
and every sentence fully covered.

To change a story, edit the `.txt` file and run:

```
bun tools/stories/dump_words.ts
python3 tools/stories/build_stories.py
```

## Grammar guide (`src/data/grammar/`, `src/data/grammarSyllabus.ts`)

- The list of grammar points follows the official HSK 3.0 standard,
  国际中文教育中文水平等级标准 (GF0025-2021), as published for the 2025 syllabus on
  chinesetest.cn. The item list was taken from github.com/chelsea6502/hsk-2025-data
  (`grammar.tsv`): 70 / 78 / 96 / 95 points for HSK 1 / 2 / 3 / 4. Only the item names and
  categories are stored, in `grammarSyllabus.ts`.
- All 234 lessons (explanations, patterns, examples, mistakes and quizzes) are original.
  Each lesson lists the official points it teaches (`covers`); a test checks that every
  official point is taught at its own level.
- Example sentences use words from the lesson's level and below (checked word by word
  against the HSK 3.0 word list; a few split verbs such as 睡…觉 and names aside). Pinyin
  was checked against pinyin-pro, with polyphones (得 děi, 了 liǎo, 教 jiāo…) reviewed by hand.
- The "Time & tense" map is a teaching aid for English speakers. Chinese has no grammatical
  tense; the map shows which aspect markers and time words express each English tense.

## Stroke order (Writing practice)

The stroke shapes in `public/strokes/hsk1-4.json` come from
[hanzi-writer-data](https://github.com/chanind/hanzi-writer-data), which is built from the
[Make Me a Hanzi](https://github.com/skishore/makemeahanzi) project. The shapes are derived from
fonts released under the Arphic Public License, a free licence that allows sharing and changes;
its full text ships with the data as `public/strokes/LICENSE.txt`. The drawing and checking is done
by [Hanzi Writer](https://github.com/chanind/hanzi-writer) (MIT licence). Rebuild the files with
`bun run strokes` after the word lists change.
