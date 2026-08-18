import { HSKWord } from '../types';
import { hsk2WordsPart1 } from './hsk2WordsPart1';
import { hsk2WordsPart2 } from './hsk2WordsPart2';
import { hsk2WordsPart3 } from './hsk2WordsPart3';

export const ALL_HSK2_WORDS: HSKWord[] = [
  ...hsk2WordsPart1,
  ...hsk2WordsPart2,
  ...hsk2WordsPart3
];
