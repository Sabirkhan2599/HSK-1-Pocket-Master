import { HSKWord } from '../types';
import { hsk4WordsPart1 } from './hsk4WordsPart1';
import { hsk4WordsPart2 } from './hsk4WordsPart2';
import { hsk4WordsPart3 } from './hsk4WordsPart3';
import { hsk4WordsPart4 } from './hsk4WordsPart4';

/** HSK 3.0 level 4: 1,000 new words (ids 4001-5000). */
export const ALL_HSK4_WORDS: HSKWord[] = [
  ...hsk4WordsPart1,
  ...hsk4WordsPart2,
  ...hsk4WordsPart3,
  ...hsk4WordsPart4
];
