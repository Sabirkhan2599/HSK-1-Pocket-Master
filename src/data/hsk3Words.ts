import { HSKWord } from '../types';
import { hsk3WordsPart1 } from './hsk3WordsPart1';
import { hsk3WordsPart2 } from './hsk3WordsPart2';

/** HSK 3.0 level 3: 500 new words (ids 3001-3500). */
export const ALL_HSK3_WORDS: HSKWord[] = [
  ...hsk3WordsPart1,
  ...hsk3WordsPart2
];
