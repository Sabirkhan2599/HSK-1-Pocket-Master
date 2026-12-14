import { HSKWord } from '../types';

// HSK 3.0 (2025 syllabus) words. Headword, pinyin and part of speech follow the
// official list; meanings and example sentences are original to HSK Pocket.
// See src/data/SOURCES.md.
export const hsk3WordsPart1: HSKWord[] = [
  {
    id: 3001,
    level: 3,
    hanzi: '阿姨',
    pinyin: 'āyí',
    english: 'aunt (polite term for an older woman); nanny',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [1, 2],
    strokes: 16,
    example: {
      hanzi: '阿姨，请问洗手间在哪儿？',
      pinyin: 'Āyí, qǐngwèn xǐshǒujiān zài nǎr?',
      english: 'Excuse me, ma\'am, where is the restroom?'
    }
  },
  {
    id: 3002,
    level: 3,
    hanzi: '矮',
    pinyin: 'ǎi',
    english: 'short (in height); low',
    partOfSpeech: 'adjective',
    category: 'Self & People',
    tones: [3],
    strokes: 13,
    example: {
      hanzi: '我比哥哥矮一点儿。',
      pinyin: 'Wǒ bǐ gēge ǎi yìdiǎnr.',
      english: 'I am a little shorter than my older brother.'
    }
  },
  {
    id: 3003,
    level: 3,
    hanzi: '爱人',
    pinyin: 'àiren',
    english: 'husband or wife, spouse',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 5],
    strokes: 12,
    example: {
      hanzi: '这是我爱人，她是医生。',
      pinyin: 'Zhè shì wǒ àiren, tā shì yīshēng.',
      english: 'This is my wife; she is a doctor.'
    }
  },
  {
    id: 3004,
    level: 3,
    hanzi: '安静',
    pinyin: 'ānjìng',
    english: 'quiet, peaceful',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 20,
    example: {
      hanzi: '图书馆里很安静。',
      pinyin: 'Túshūguǎn li hěn ānjìng.',
      english: 'It is very quiet in the library.'
    }
  },
  {
    id: 3005,
    level: 3,
    hanzi: '安全',
    pinyin: 'ānquán',
    english: 'safe; safety',
    partOfSpeech: 'adjective',
    category: 'Places & Transport',
    tones: [1, 2],
    strokes: 12,
    example: {
      hanzi: '晚上一个人走路不太安全。',
      pinyin: 'Wǎnshang yí gè rén zǒu lù bú tài ānquán.',
      english: 'Walking alone at night is not very safe.'
    }
  },
  {
    id: 3006,
    level: 3,
    hanzi: '把',
    pinyin: 'bǎ',
    english: '(measure word for things with handles, chairs); (marks the object before the verb)',
    partOfSpeech: 'classifier, preposition',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 7,
    example: {
      hanzi: '请把门关上。',
      pinyin: 'Qǐng bǎ mén guānshang.',
      english: 'Please close the door.'
    }
  },
  {
    id: 3007,
    level: 3,
    hanzi: '搬',
    pinyin: 'bān',
    english: 'to move (an object); to move house',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1],
    strokes: 13,
    example: {
      hanzi: '你能帮我搬这张桌子吗？',
      pinyin: 'Nǐ néng bāng wǒ bān zhè zhāng zhuōzi ma?',
      english: 'Can you help me move this table?'
    }
  },
  {
    id: 3008,
    level: 3,
    hanzi: '班级',
    pinyin: 'bānjí',
    english: 'class (group of students)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 2],
    strokes: 16,
    example: {
      hanzi: '我们班级有三十个学生。',
      pinyin: 'Wǒmen bānjí yǒu sānshí gè xuésheng.',
      english: 'Our class has thirty students.'
    }
  },
  {
    id: 3009,
    level: 3,
    hanzi: '搬家',
    pinyin: 'bānjiā',
    english: 'to move house',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1, 1],
    strokes: 23,
    example: {
      hanzi: '我们下个月搬家。',
      pinyin: 'Wǒmen xià gè yuè bānjiā.',
      english: 'We are moving house next month.'
    }
  },
  {
    id: 3010,
    level: 3,
    hanzi: '办',
    pinyin: 'bàn',
    english: 'to do, to handle, to deal with',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4],
    strokes: 4,
    example: {
      hanzi: '这件事我明天去办。',
      pinyin: 'Zhè jiàn shì wǒ míngtiān qù bàn.',
      english: 'I will take care of this matter tomorrow.'
    }
  },
  {
    id: 3011,
    level: 3,
    hanzi: '办法',
    pinyin: 'bànfǎ',
    english: 'way, method, means',
    partOfSpeech: 'noun',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 12,
    example: {
      hanzi: '你有什么好办法吗？',
      pinyin: 'Nǐ yǒu shénme hǎo bànfǎ ma?',
      english: 'Do you have any good ideas?'
    }
  },
  {
    id: 3012,
    level: 3,
    hanzi: '办公室',
    pinyin: 'bàngōngshì',
    english: 'office',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 1, 4],
    strokes: 17,
    example: {
      hanzi: '经理在办公室里。',
      pinyin: 'Jīnglǐ zài bàngōngshì li.',
      english: 'The manager is in the office.'
    }
  },
  {
    id: 3013,
    level: 3,
    hanzi: '半天',
    pinyin: 'bàntiān',
    english: 'half a day; a long time',
    partOfSpeech: 'numeral-classifier',
    category: 'Time & Dates',
    tones: [4, 1],
    strokes: 9,
    example: {
      hanzi: '我等了你半天了。',
      pinyin: 'Wǒ děngle nǐ bàntiān le.',
      english: 'I have been waiting for you for ages.'
    }
  },
  {
    id: 3014,
    level: 3,
    hanzi: '帮助',
    pinyin: 'bāngzhù',
    english: 'to help; help',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 16,
    example: {
      hanzi: '谢谢你的帮助。',
      pinyin: 'Xièxie nǐ de bāngzhù.',
      english: 'Thank you for your help.'
    }
  },
  {
    id: 3015,
    level: 3,
    hanzi: '饱',
    pinyin: 'bǎo',
    english: 'full (after eating)',
    partOfSpeech: 'adjective',
    category: 'Food & Dining',
    tones: [3],
    strokes: 8,
    example: {
      hanzi: '我吃饱了，谢谢。',
      pinyin: 'Wǒ chībǎo le, xièxie.',
      english: 'I\'m full, thank you.'
    }
  },
  {
    id: 3016,
    level: 3,
    hanzi: '报纸',
    pinyin: 'bàozhǐ',
    english: 'newspaper',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 3],
    strokes: 14,
    example: {
      hanzi: '爷爷每天早上看报纸。',
      pinyin: 'Yéye měi tiān zǎoshang kàn bàozhǐ.',
      english: 'Grandpa reads the newspaper every morning.'
    }
  },
  {
    id: 3017,
    level: 3,
    hanzi: '北',
    pinyin: 'běi',
    english: 'north',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [3],
    strokes: 5,
    example: {
      hanzi: '学校在公园的北边。',
      pinyin: 'Xuéxiào zài gōngyuán de běibian.',
      english: 'The school is north of the park.'
    }
  },
  {
    id: 3018,
    level: 3,
    hanzi: '北方',
    pinyin: 'běifāng',
    english: 'the north; northern part',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [3, 1],
    strokes: 9,
    example: {
      hanzi: '北方的冬天很冷。',
      pinyin: 'Běifāng de dōngtiān hěn lěng.',
      english: 'Winters in the north are very cold.'
    }
  },
  {
    id: 3019,
    level: 3,
    hanzi: '被',
    pinyin: 'bèi',
    english: 'by (marks the passive voice)',
    partOfSpeech: 'preposition',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我的手机被弟弟拿走了。',
      pinyin: 'Wǒ de shǒujī bèi dìdi názǒu le.',
      english: 'My phone was taken by my younger brother.'
    }
  },
  {
    id: 3020,
    level: 3,
    hanzi: '笔记',
    pinyin: 'bǐjì',
    english: 'notes (written)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [3, 4],
    strokes: 15,
    example: {
      hanzi: '上课的时候要记笔记。',
      pinyin: 'Shàngkè de shíhou yào jì bǐjì.',
      english: 'You should take notes in class.'
    }
  },
  {
    id: 3021,
    level: 3,
    hanzi: '比较',
    pinyin: 'bǐjiào',
    english: 'to compare; relatively, fairly; compared with',
    partOfSpeech: 'verb, preposition, adverb',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 14,
    example: {
      hanzi: '今天比较冷。',
      pinyin: 'Jīntiān bǐjiào lěng.',
      english: 'It\'s fairly cold today.'
    }
  },
  {
    id: 3022,
    level: 3,
    hanzi: '笔记本',
    pinyin: 'bǐjìběn',
    english: 'notebook; laptop',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [3, 4, 3],
    strokes: 20,
    example: {
      hanzi: '我买了一个新笔记本。',
      pinyin: 'Wǒ mǎile yí gè xīn bǐjìběn.',
      english: 'I bought a new notebook.'
    }
  },
  {
    id: 3023,
    level: 3,
    hanzi: '比如',
    pinyin: 'bǐrú',
    english: 'for example, such as',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [3, 2],
    strokes: 10,
    example: {
      hanzi: '我喜欢水果，比如苹果和西瓜。',
      pinyin: 'Wǒ xǐhuan shuǐguǒ, bǐrú píngguǒ hé xīguā.',
      english: 'I like fruit, for example apples and watermelon.'
    }
  },
  {
    id: 3024,
    level: 3,
    hanzi: '比赛',
    pinyin: 'bǐsài',
    english: 'to compete; match, competition',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 18,
    example: {
      hanzi: '明天有一场足球比赛。',
      pinyin: 'Míngtiān yǒu yì chǎng zúqiú bǐsài.',
      english: 'There is a football match tomorrow.'
    }
  },
  {
    id: 3025,
    level: 3,
    hanzi: '必须',
    pinyin: 'bìxū',
    english: 'must, have to',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4, 1],
    strokes: 14,
    example: {
      hanzi: '你必须按时吃药。',
      pinyin: 'Nǐ bìxū ànshí chī yào.',
      english: 'You must take your medicine on time.'
    }
  },
  {
    id: 3026,
    level: 3,
    hanzi: '变',
    pinyin: 'biàn',
    english: 'to change, to become different',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '他变了很多。',
      pinyin: 'Tā biànle hěn duō.',
      english: 'He has changed a lot.'
    }
  },
  {
    id: 3027,
    level: 3,
    hanzi: '遍',
    pinyin: 'biàn',
    english: '(measure word for times, from beginning to end)',
    partOfSpeech: 'classifier',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 12,
    example: {
      hanzi: '请再说一遍。',
      pinyin: 'Qǐng zài shuō yí biàn.',
      english: 'Please say it once more.'
    }
  },
  {
    id: 3028,
    level: 3,
    hanzi: '变成',
    pinyin: 'biànchéng',
    english: 'to become, to turn into',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4, 2],
    strokes: 14,
    example: {
      hanzi: '水变成了冰。',
      pinyin: 'Shuǐ biànchéngle bīng.',
      english: 'The water turned into ice.'
    }
  },
  {
    id: 3029,
    level: 3,
    hanzi: '变化',
    pinyin: 'biànhuà',
    english: 'to change; change',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [4, 4],
    strokes: 12,
    example: {
      hanzi: '这几年城市变化很大。',
      pinyin: 'Zhè jǐ nián chéngshì biànhuà hěn dà.',
      english: 'The city has changed a lot in the last few years.'
    }
  },
  {
    id: 3030,
    level: 3,
    hanzi: '表演',
    pinyin: 'biǎoyǎn',
    english: 'to perform; performance',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 3],
    strokes: 22,
    example: {
      hanzi: '孩子们在台上表演。',
      pinyin: 'Háizimen zài tái shang biǎoyǎn.',
      english: 'The children are performing on stage.'
    }
  },
  {
    id: 3031,
    level: 3,
    hanzi: '别的',
    pinyin: 'biéde',
    english: 'other, else',
    partOfSpeech: 'pronoun',
    category: 'Grammar & Core Words',
    tones: [2, 5],
    strokes: 15,
    example: {
      hanzi: '你还想要别的吗？',
      pinyin: 'Nǐ hái xiǎng yào biéde ma?',
      english: 'Do you want anything else?'
    }
  },
  {
    id: 3032,
    level: 3,
    hanzi: '别人',
    pinyin: 'biérén',
    english: 'other people, others',
    partOfSpeech: 'pronoun',
    category: 'Self & People',
    tones: [2, 2],
    strokes: 9,
    example: {
      hanzi: '不要随便拿别人的东西。',
      pinyin: 'Búyào suíbiàn ná biérén de dōngxi.',
      english: 'Don\'t take other people\'s things without asking.'
    }
  },
  {
    id: 3033,
    level: 3,
    hanzi: '宾馆',
    pinyin: 'bīnguǎn',
    english: 'hotel',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 3],
    strokes: 21,
    example: {
      hanzi: '我们住在一家宾馆。',
      pinyin: 'Wǒmen zhù zài yì jiā bīnguǎn.',
      english: 'We are staying at a hotel.'
    }
  },
  {
    id: 3034,
    level: 3,
    hanzi: '冰',
    pinyin: 'bīng',
    english: 'ice',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '冬天河上有冰。',
      pinyin: 'Dōngtiān hé shang yǒu bīng.',
      english: 'In winter there is ice on the river.'
    }
  },
  {
    id: 3035,
    level: 3,
    hanzi: '冰激凌',
    pinyin: 'bīngjīlíng',
    english: 'ice cream',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [1, 1, 2],
    strokes: 32,
    example: {
      hanzi: '夏天我常吃冰激凌。',
      pinyin: 'Xiàtiān wǒ cháng chī bīngjīlíng.',
      english: 'I often eat ice cream in summer.'
    }
  },
  {
    id: 3036,
    level: 3,
    hanzi: '冰箱',
    pinyin: 'bīngxiāng',
    english: 'refrigerator',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1, 1],
    strokes: 21,
    example: {
      hanzi: '牛奶在冰箱里。',
      pinyin: 'Niúnǎi zài bīngxiāng li.',
      english: 'The milk is in the fridge.'
    }
  },
  {
    id: 3037,
    level: 3,
    hanzi: '病人',
    pinyin: 'bìngrén',
    english: 'patient, sick person',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [4, 2],
    strokes: 12,
    example: {
      hanzi: '医生正在给病人看病。',
      pinyin: 'Yīshēng zhèngzài gěi bìngrén kànbìng.',
      english: 'The doctor is seeing a patient.'
    }
  },
  {
    id: 3038,
    level: 3,
    hanzi: '不但',
    pinyin: 'búdàn',
    english: 'not only (... but also)',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 11,
    example: {
      hanzi: '他不但会说汉语，而且会写汉字。',
      pinyin: 'Tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì.',
      english: 'He can not only speak Chinese but also write characters.'
    }
  },
  {
    id: 3039,
    level: 3,
    hanzi: '不见',
    pinyin: 'bújiàn',
    english: 'to not see; to be missing',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 8,
    example: {
      hanzi: '我的钥匙不见了。',
      pinyin: 'Wǒ de yàoshi bújiàn le.',
      english: 'My keys are missing.'
    }
  },
  {
    id: 3040,
    level: 3,
    hanzi: '不用',
    pinyin: 'búyòng',
    english: 'need not, no need to',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 9,
    example: {
      hanzi: '不用谢！',
      pinyin: 'Búyòng xiè!',
      english: 'No need to thank me!'
    }
  },
  {
    id: 3041,
    level: 3,
    hanzi: '不同',
    pinyin: 'bù tóng',
    english: 'different; not the same',
    partOfSpeech: 'phrase',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 10,
    example: {
      hanzi: '我们的想法不同。',
      pinyin: 'Wǒmen de xiǎngfǎ bù tóng.',
      english: 'We have different ideas.'
    }
  },
  {
    id: 3042,
    level: 3,
    hanzi: '不久',
    pinyin: 'bùjiǔ',
    english: 'soon, not long after',
    partOfSpeech: 'adjective',
    category: 'Time & Dates',
    tones: [4, 3],
    strokes: 7,
    example: {
      hanzi: '他不久就回来了。',
      pinyin: 'Tā bùjiǔ jiù huílai le.',
      english: 'He came back soon after.'
    }
  },
  {
    id: 3043,
    level: 3,
    hanzi: '不行',
    pinyin: 'bùxíng',
    english: 'won\'t do, not OK; not good at',
    partOfSpeech: 'verb, adjective',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 10,
    example: {
      hanzi: '明天不行，后天可以吗？',
      pinyin: 'Míngtiān bùxíng, hòutiān kěyǐ ma?',
      english: 'Tomorrow won\'t work. Is the day after OK?'
    }
  },
  {
    id: 3044,
    level: 3,
    hanzi: '才',
    pinyin: 'cái',
    english: 'only then; only, just (later or less than expected)',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2],
    strokes: 3,
    example: {
      hanzi: '他十点才起床。',
      pinyin: 'Tā shí diǎn cái qǐchuáng.',
      english: 'He didn\'t get up until ten o\'clock.'
    }
  },
  {
    id: 3045,
    level: 3,
    hanzi: '菜单',
    pinyin: 'càidān',
    english: 'menu',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [4, 1],
    strokes: 19,
    example: {
      hanzi: '服务员，请给我菜单。',
      pinyin: 'Fúwùyuán, qǐng gěi wǒ càidān.',
      english: 'Waiter, please give me the menu.'
    }
  },
  {
    id: 3046,
    level: 3,
    hanzi: '参加',
    pinyin: 'cānjiā',
    english: 'to take part in, to join',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 13,
    example: {
      hanzi: '我想参加这次比赛。',
      pinyin: 'Wǒ xiǎng cānjiā zhè cì bǐsài.',
      english: 'I want to take part in this competition.'
    }
  },
  {
    id: 3047,
    level: 3,
    hanzi: '草',
    pinyin: 'cǎo',
    english: 'grass',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [3],
    strokes: 9,
    example: {
      hanzi: '春天草都绿了。',
      pinyin: 'Chūntiān cǎo dōu lǜ le.',
      english: 'In spring the grass turns green.'
    }
  },
  {
    id: 3048,
    level: 3,
    hanzi: '草地',
    pinyin: 'cǎodì',
    english: 'lawn, meadow',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [3, 4],
    strokes: 15,
    example: {
      hanzi: '孩子们在草地上玩儿。',
      pinyin: 'Háizimen zài cǎodì shang wánr.',
      english: 'The children are playing on the lawn.'
    }
  },
  {
    id: 3049,
    level: 3,
    hanzi: '层',
    pinyin: 'céng',
    english: 'floor, storey; layer',
    partOfSpeech: 'classifier',
    category: 'Home & Living',
    tones: [2],
    strokes: 7,
    example: {
      hanzi: '我家住在五层。',
      pinyin: 'Wǒ jiā zhù zài wǔ céng.',
      english: 'My family lives on the fifth floor.'
    }
  },
  {
    id: 3050,
    level: 3,
    hanzi: '查',
    pinyin: 'chá',
    english: 'to check, to look up',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [2],
    strokes: 9,
    example: {
      hanzi: '我用手机查一下这个字。',
      pinyin: 'Wǒ yòng shǒujī chá yíxià zhège zì.',
      english: 'Let me look up this character on my phone.'
    }
  },
  {
    id: 3051,
    level: 3,
    hanzi: '差',
    pinyin: 'chà',
    english: 'poor, bad; to be short of',
    partOfSpeech: 'adjective, verb',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 9,
    example: {
      hanzi: '他的成绩有点儿差。',
      pinyin: 'Tā de chéngjì yǒudiǎnr chà.',
      english: 'His grades are a bit poor.'
    }
  },
  {
    id: 3052,
    level: 3,
    hanzi: '差不多',
    pinyin: 'chàbuduō',
    english: 'almost, nearly; about the same',
    partOfSpeech: 'adjective, adverb',
    category: 'Grammar & Core Words',
    tones: [4, 5, 1],
    strokes: 19,
    example: {
      hanzi: '我们俩差不多高。',
      pinyin: 'Wǒmen liǎ chàbuduō gāo.',
      english: 'We two are about the same height.'
    }
  },
  {
    id: 3053,
    level: 3,
    hanzi: '尝',
    pinyin: 'cháng',
    english: 'to taste, to try (food)',
    partOfSpeech: 'verb',
    category: 'Food & Dining',
    tones: [2],
    strokes: 9,
    example: {
      hanzi: '你尝一下这个菜。',
      pinyin: 'Nǐ cháng yíxià zhège cài.',
      english: 'Have a taste of this dish.'
    }
  },
  {
    id: 3054,
    level: 3,
    hanzi: '常',
    pinyin: 'cháng',
    english: 'often, frequently',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2],
    strokes: 11,
    example: {
      hanzi: '我常去那家饭馆。',
      pinyin: 'Wǒ cháng qù nà jiā fànguǎn.',
      english: 'I often go to that restaurant.'
    }
  },
  {
    id: 3055,
    level: 3,
    hanzi: '常见',
    pinyin: 'cháng jiàn',
    english: 'common, often seen',
    partOfSpeech: 'phrase',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '这是一个常见的问题。',
      pinyin: 'Zhè shì yí gè chángjiàn de wèntí.',
      english: 'This is a common problem.'
    }
  },
  {
    id: 3056,
    level: 3,
    hanzi: '常用',
    pinyin: 'cháng yòng',
    english: 'commonly used',
    partOfSpeech: 'phrase',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 16,
    example: {
      hanzi: '这些是常用的汉字。',
      pinyin: 'Zhèxiē shì chángyòng de Hànzì.',
      english: 'These are commonly used characters.'
    }
  },
  {
    id: 3057,
    level: 3,
    hanzi: '常常',
    pinyin: 'chángcháng',
    english: 'often, frequently',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 2],
    strokes: 22,
    example: {
      hanzi: '周末我常常去游泳。',
      pinyin: 'Zhōumò wǒ chángcháng qù yóuyǒng.',
      english: 'I often go swimming on weekends.'
    }
  },
  {
    id: 3058,
    level: 3,
    hanzi: '衬衫',
    pinyin: 'chènshān',
    english: 'shirt, blouse',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4, 1],
    strokes: 16,
    example: {
      hanzi: '他穿了一件白衬衫。',
      pinyin: 'Tā chuānle yí jiàn bái chènshān.',
      english: 'He is wearing a white shirt.'
    }
  },
  {
    id: 3059,
    level: 3,
    hanzi: '成绩',
    pinyin: 'chéngjì',
    english: 'result, grade, score',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 4],
    strokes: 17,
    example: {
      hanzi: '这次考试他的成绩很好。',
      pinyin: 'Zhè cì kǎoshì tā de chéngjì hěn hǎo.',
      english: 'He got a good score on this exam.'
    }
  },
  {
    id: 3060,
    level: 3,
    hanzi: '城市',
    pinyin: 'chéngshì',
    english: 'city',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [2, 4],
    strokes: 14,
    example: {
      hanzi: '上海是一个大城市。',
      pinyin: 'Shànghǎi shì yí gè dà chéngshì.',
      english: 'Shanghai is a big city.'
    }
  },
  {
    id: 3061,
    level: 3,
    hanzi: '迟到',
    pinyin: 'chídào',
    english: 'to be late',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '对不起，我迟到了。',
      pinyin: 'Duìbuqǐ, wǒ chídào le.',
      english: 'Sorry, I\'m late.'
    }
  },
  {
    id: 3062,
    level: 3,
    hanzi: '出发',
    pinyin: 'chūfā',
    english: 'to set off, to start out',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '我们早上八点出发。',
      pinyin: 'Wǒmen zǎoshang bā diǎn chūfā.',
      english: 'We set off at eight in the morning.'
    }
  },
  {
    id: 3063,
    level: 3,
    hanzi: '出生',
    pinyin: 'chūshēng',
    english: 'to be born',
    partOfSpeech: 'verb',
    category: 'Self & People',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '我是二〇〇五年出生的。',
      pinyin: 'Wǒ shì èr líng líng wǔ nián chūshēng de.',
      english: 'I was born in 2005.'
    }
  },
  {
    id: 3064,
    level: 3,
    hanzi: '出院',
    pinyin: 'chūyuàn',
    english: 'to leave hospital',
    partOfSpeech: 'verb',
    category: 'Hospital & Health',
    tones: [1, 4],
    strokes: 14,
    example: {
      hanzi: '奶奶明天可以出院了。',
      pinyin: 'Nǎinai míngtiān kěyǐ chūyuàn le.',
      english: 'Grandma can leave the hospital tomorrow.'
    }
  },
  {
    id: 3065,
    level: 3,
    hanzi: '初中',
    pinyin: 'chūzhōng',
    english: 'junior high school',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 1],
    strokes: 11,
    example: {
      hanzi: '我弟弟在上初中。',
      pinyin: 'Wǒ dìdi zài shàng chūzhōng.',
      english: 'My younger brother is in junior high school.'
    }
  },
  {
    id: 3066,
    level: 3,
    hanzi: '除了',
    pinyin: 'chúle',
    english: 'besides, except',
    partOfSpeech: 'preposition',
    category: 'Grammar & Core Words',
    tones: [2, 5],
    strokes: 11,
    example: {
      hanzi: '除了他，大家都来了。',
      pinyin: 'Chúle tā, dàjiā dōu lái le.',
      english: 'Everyone came except him.'
    }
  },
  {
    id: 3067,
    level: 3,
    hanzi: '船',
    pinyin: 'chuán',
    english: 'boat, ship',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [2],
    strokes: 11,
    example: {
      hanzi: '我们坐船过河。',
      pinyin: 'Wǒmen zuò chuán guò hé.',
      english: 'We crossed the river by boat.'
    }
  },
  {
    id: 3068,
    level: 3,
    hanzi: '春天',
    pinyin: 'chūntiān',
    english: 'spring (season)',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [1, 1],
    strokes: 13,
    example: {
      hanzi: '春天来了，天气暖和了。',
      pinyin: 'Chūntiān lái le, tiānqì nuǎnhuo le.',
      english: 'Spring has come and the weather is warmer.'
    }
  },
  {
    id: 3069,
    level: 3,
    hanzi: '词典',
    pinyin: 'cídiǎn',
    english: 'dictionary',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 3],
    strokes: 15,
    example: {
      hanzi: '这本词典很有用。',
      pinyin: 'Zhè běn cídiǎn hěn yǒuyòng.',
      english: 'This dictionary is very useful.'
    }
  },
  {
    id: 3070,
    level: 3,
    hanzi: '聪明',
    pinyin: 'cōngmíng',
    english: 'clever, smart',
    partOfSpeech: 'adjective',
    category: 'Self & People',
    tones: [1, 2],
    strokes: 23,
    example: {
      hanzi: '这个孩子很聪明。',
      pinyin: 'Zhège háizi hěn cōngmíng.',
      english: 'This child is very clever.'
    }
  },
  {
    id: 3071,
    level: 3,
    hanzi: '打扫',
    pinyin: 'dǎsǎo',
    english: 'to clean, to sweep',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [3, 3],
    strokes: 11,
    example: {
      hanzi: '周末我要打扫房间。',
      pinyin: 'Zhōumò wǒ yào dǎsǎo fángjiān.',
      english: 'I\'m going to clean my room this weekend.'
    }
  },
  {
    id: 3072,
    level: 3,
    hanzi: '打算',
    pinyin: 'dǎsuàn',
    english: 'to plan, to intend; plan',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 19,
    example: {
      hanzi: '你暑假打算去哪儿？',
      pinyin: 'Nǐ shǔjià dǎsuàn qù nǎr?',
      english: 'Where do you plan to go for the summer holiday?'
    }
  },
  {
    id: 3073,
    level: 3,
    hanzi: '大概',
    pinyin: 'dàgài',
    english: 'roughly, probably; approximate',
    partOfSpeech: 'adjective, adverb',
    category: 'Grammar & Core Words',
    tones: [4, 4],
    strokes: 16,
    example: {
      hanzi: '他大概八点到。',
      pinyin: 'Tā dàgài bā diǎn dào.',
      english: 'He will probably arrive around eight.'
    }
  },
  {
    id: 3074,
    level: 3,
    hanzi: '大人',
    pinyin: 'dàren',
    english: 'adult, grown-up',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 5],
    strokes: 5,
    example: {
      hanzi: '这个电影大人和孩子都喜欢。',
      pinyin: 'Zhège diànyǐng dàren hé háizi dōu xǐhuan.',
      english: 'Both adults and children like this film.'
    }
  },
  {
    id: 3075,
    level: 3,
    hanzi: '大小',
    pinyin: 'dàxiǎo',
    english: 'size',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [4, 3],
    strokes: 6,
    example: {
      hanzi: '这双鞋大小正合适。',
      pinyin: 'Zhè shuāng xié dàxiǎo zhèng héshì.',
      english: 'These shoes are just the right size.'
    }
  },
  {
    id: 3076,
    level: 3,
    hanzi: '大熊猫',
    pinyin: 'dàxióngmāo',
    english: 'giant panda',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [4, 2, 1],
    strokes: 28,
    example: {
      hanzi: '我在动物园看到了大熊猫。',
      pinyin: 'Wǒ zài dòngwùyuán kàndàole dàxióngmāo.',
      english: 'I saw a giant panda at the zoo.'
    }
  },
  {
    id: 3077,
    level: 3,
    hanzi: '大衣',
    pinyin: 'dàyī',
    english: 'overcoat',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4, 1],
    strokes: 9,
    example: {
      hanzi: '天冷了，穿上大衣吧。',
      pinyin: 'Tiān lěng le, chuānshang dàyī ba.',
      english: 'It\'s getting cold; put on your coat.'
    }
  },
  {
    id: 3078,
    level: 3,
    hanzi: '带',
    pinyin: 'dài',
    english: 'to bring, to take, to carry; belt, band',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 9,
    example: {
      hanzi: '出门别忘了带伞。',
      pinyin: 'Chūmén bié wàngle dài sǎn.',
      english: 'Don\'t forget to take an umbrella when you go out.'
    }
  },
  {
    id: 3079,
    level: 3,
    hanzi: '担心',
    pinyin: 'dānxīn',
    english: 'to worry',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 12,
    example: {
      hanzi: '别担心，我很好。',
      pinyin: 'Bié dānxīn, wǒ hěn hǎo.',
      english: 'Don\'t worry, I\'m fine.'
    }
  },
  {
    id: 3080,
    level: 3,
    hanzi: '蛋糕',
    pinyin: 'dàngāo',
    english: 'cake',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [4, 1],
    strokes: 27,
    example: {
      hanzi: '妈妈做了一个生日蛋糕。',
      pinyin: 'Māma zuòle yí gè shēngrì dàngāo.',
      english: 'Mom made a birthday cake.'
    }
  },
  {
    id: 3081,
    level: 3,
    hanzi: '当然',
    pinyin: 'dāngrán',
    english: 'of course, certainly',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [1, 2],
    strokes: 18,
    example: {
      hanzi: '我当然愿意帮你。',
      pinyin: 'Wǒ dāngrán yuànyì bāng nǐ.',
      english: 'Of course I\'m willing to help you.'
    }
  },
  {
    id: 3082,
    level: 3,
    hanzi: '到处',
    pinyin: 'dàochù',
    english: 'everywhere',
    partOfSpeech: 'adverb',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 13,
    example: {
      hanzi: '公园里到处都是花。',
      pinyin: 'Gōngyuán li dàochù dōu shì huā.',
      english: 'There are flowers everywhere in the park.'
    }
  },
  {
    id: 3083,
    level: 3,
    hanzi: '得',
    pinyin: 'dé',
    english: 'to get, to obtain',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2],
    strokes: 11,
    example: {
      hanzi: '他得了第一名。',
      pinyin: 'Tā déle dì-yī míng.',
      english: 'He won first place.'
    }
  },
  {
    id: 3084,
    level: 3,
    hanzi: '得到',
    pinyin: 'dédào',
    english: 'to get, to receive, to gain',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 19,
    example: {
      hanzi: '他得到了大家的帮助。',
      pinyin: 'Tā dédàole dàjiā de bāngzhù.',
      english: 'He received help from everyone.'
    }
  },
  {
    id: 3085,
    level: 3,
    hanzi: '得分',
    pinyin: 'défēn',
    english: 'to score; score',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [2, 1],
    strokes: 15,
    example: {
      hanzi: '他这场比赛得分最多。',
      pinyin: 'Tā zhè chǎng bǐsài défēn zuì duō.',
      english: 'He scored the most points in this game.'
    }
  },
  {
    id: 3086,
    level: 3,
    hanzi: '的话',
    pinyin: 'dehuà',
    english: 'if (placed after a condition)',
    partOfSpeech: 'particle',
    category: 'Grammar & Core Words',
    tones: [5, 4],
    strokes: 16,
    example: {
      hanzi: '明天下雨的话，我们就不去了。',
      pinyin: 'Míngtiān xià yǔ dehuà, wǒmen jiù bú qù le.',
      english: 'If it rains tomorrow, we won\'t go.'
    }
  },
  {
    id: 3087,
    level: 3,
    hanzi: '得',
    pinyin: 'děi',
    english: 'must, have to (spoken)',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 11,
    example: {
      hanzi: '太晚了，我得走了。',
      pinyin: 'Tài wǎn le, wǒ děi zǒu le.',
      english: 'It\'s too late; I have to go.'
    }
  },
  {
    id: 3088,
    level: 3,
    hanzi: '灯',
    pinyin: 'dēng',
    english: 'lamp, light',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '请把灯打开。',
      pinyin: 'Qǐng bǎ dēng dǎkāi.',
      english: 'Please turn on the light.'
    }
  },
  {
    id: 3089,
    level: 3,
    hanzi: '地',
    pinyin: 'dì',
    english: 'ground, floor; land',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4],
    strokes: 6,
    example: {
      hanzi: '地上有很多水。',
      pinyin: 'Dì shang yǒu hěn duō shuǐ.',
      english: 'There\'s a lot of water on the floor.'
    }
  },
  {
    id: 3090,
    level: 3,
    hanzi: '地点',
    pinyin: 'dìdiǎn',
    english: 'place, location, venue',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 3],
    strokes: 15,
    example: {
      hanzi: '开会的时间和地点都定了。',
      pinyin: 'Kāihuì de shíjiān hé dìdiǎn dōu dìng le.',
      english: 'The meeting time and place are both set.'
    }
  },
  {
    id: 3091,
    level: 3,
    hanzi: '地方',
    pinyin: 'dìfang',
    english: 'place; part',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 5],
    strokes: 10,
    example: {
      hanzi: '这是什么地方？',
      pinyin: 'Zhè shì shénme dìfang?',
      english: 'What place is this?'
    }
  },
  {
    id: 3092,
    level: 3,
    hanzi: '地图',
    pinyin: 'dìtú',
    english: 'map',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 2],
    strokes: 14,
    example: {
      hanzi: '我在手机上看地图。',
      pinyin: 'Wǒ zài shǒujī shang kàn dìtú.',
      english: 'I\'m looking at the map on my phone.'
    }
  },
  {
    id: 3093,
    level: 3,
    hanzi: '电',
    pinyin: 'diàn',
    english: 'electricity',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4],
    strokes: 5,
    example: {
      hanzi: '手机没电了。',
      pinyin: 'Shǒujī méi diàn le.',
      english: 'My phone\'s battery is dead.'
    }
  },
  {
    id: 3094,
    level: 3,
    hanzi: '电梯',
    pinyin: 'diàntī',
    english: 'elevator, lift',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4, 1],
    strokes: 16,
    example: {
      hanzi: '我们坐电梯上楼吧。',
      pinyin: 'Wǒmen zuò diàntī shàng lóu ba.',
      english: 'Let\'s take the elevator upstairs.'
    }
  },
  {
    id: 3095,
    level: 3,
    hanzi: '电子书',
    pinyin: 'diànzǐshū',
    english: 'e-book',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 3, 1],
    strokes: 12,
    example: {
      hanzi: '我喜欢在手机上看电子书。',
      pinyin: 'Wǒ xǐhuan zài shǒujī shang kàn diànzǐshū.',
      english: 'I like reading e-books on my phone.'
    }
  },
  {
    id: 3096,
    level: 3,
    hanzi: '丢',
    pinyin: 'diū',
    english: 'to lose; to throw away',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '我的钱包丢了。',
      pinyin: 'Wǒ de qiánbāo diū le.',
      english: 'I lost my wallet.'
    }
  },
  {
    id: 3097,
    level: 3,
    hanzi: '东',
    pinyin: 'dōng',
    english: 'east',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1],
    strokes: 5,
    example: {
      hanzi: '太阳从东边出来。',
      pinyin: 'Tàiyáng cóng dōngbian chūlai.',
      english: 'The sun rises in the east.'
    }
  },
  {
    id: 3098,
    level: 3,
    hanzi: '东北',
    pinyin: 'dōngběi',
    english: 'northeast; Northeast China',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 3],
    strokes: 10,
    example: {
      hanzi: '哈尔滨在中国的东北。',
      pinyin: 'Hā\'ěrbīn zài Zhōngguó de dōngběi.',
      english: 'Harbin is in the northeast of China.'
    }
  },
  {
    id: 3099,
    level: 3,
    hanzi: '东方',
    pinyin: 'dōngfāng',
    english: 'the east; the East',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 1],
    strokes: 9,
    example: {
      hanzi: '太阳从东方升起来。',
      pinyin: 'Tàiyáng cóng dōngfāng shēng qǐlai.',
      english: 'The sun rises in the east.'
    }
  },
  {
    id: 3100,
    level: 3,
    hanzi: '东南',
    pinyin: 'dōngnán',
    english: 'southeast',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 2],
    strokes: 14,
    example: {
      hanzi: '这个城市在中国东南。',
      pinyin: 'Zhège chéngshì zài Zhōngguó dōngnán.',
      english: 'This city is in southeast China.'
    }
  },
  {
    id: 3101,
    level: 3,
    hanzi: '冬天',
    pinyin: 'dōngtiān',
    english: 'winter',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [1, 1],
    strokes: 9,
    example: {
      hanzi: '北京的冬天很冷。',
      pinyin: 'Běijīng de dōngtiān hěn lěng.',
      english: 'Winters in Beijing are very cold.'
    }
  },
  {
    id: 3102,
    level: 3,
    hanzi: '懂得',
    pinyin: 'dǒngde',
    english: 'to understand, to know',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 5],
    strokes: 26,
    example: {
      hanzi: '他懂得怎么照顾别人。',
      pinyin: 'Tā dǒngde zěnme zhàogù biérén.',
      english: 'He knows how to take care of others.'
    }
  },
  {
    id: 3103,
    level: 3,
    hanzi: '动物',
    pinyin: 'dòngwù',
    english: 'animal',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [4, 4],
    strokes: 14,
    example: {
      hanzi: '你最喜欢什么动物？',
      pinyin: 'Nǐ zuì xǐhuan shénme dòngwù?',
      english: 'What animal do you like best?'
    }
  },
  {
    id: 3104,
    level: 3,
    hanzi: '动物园',
    pinyin: 'dòngwùyuán',
    english: 'zoo',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4, 2],
    strokes: 21,
    example: {
      hanzi: '周末我们去动物园吧。',
      pinyin: 'Zhōumò wǒmen qù dòngwùyuán ba.',
      english: 'Let\'s go to the zoo this weekend.'
    }
  },
  {
    id: 3105,
    level: 3,
    hanzi: '短',
    pinyin: 'duǎn',
    english: 'short',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 12,
    example: {
      hanzi: '这条裤子太短了。',
      pinyin: 'Zhè tiáo kùzi tài duǎn le.',
      english: 'These trousers are too short.'
    }
  },
  {
    id: 3106,
    level: 3,
    hanzi: '短裤',
    pinyin: 'duǎnkù',
    english: 'shorts',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [3, 4],
    strokes: 24,
    example: {
      hanzi: '夏天他常穿短裤。',
      pinyin: 'Xiàtiān tā cháng chuān duǎnkù.',
      english: 'He often wears shorts in summer.'
    }
  },
  {
    id: 3107,
    level: 3,
    hanzi: '段',
    pinyin: 'duàn',
    english: 'section, segment; period (of time)',
    partOfSpeech: 'classifier',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 9,
    example: {
      hanzi: '这段路不太好走。',
      pinyin: 'Zhè duàn lù bú tài hǎo zǒu.',
      english: 'This stretch of road is hard to walk on.'
    }
  },
  {
    id: 3108,
    level: 3,
    hanzi: '锻炼',
    pinyin: 'duànliàn',
    english: 'to exercise, to work out',
    partOfSpeech: 'verb',
    category: 'Hospital & Health',
    tones: [4, 4],
    strokes: 23,
    example: {
      hanzi: '我每天早上锻炼身体。',
      pinyin: 'Wǒ měi tiān zǎoshang duànliàn shēntǐ.',
      english: 'I exercise every morning.'
    }
  },
  {
    id: 3109,
    level: 3,
    hanzi: '对话',
    pinyin: 'duìhuà',
    english: 'to have a dialogue; conversation',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 4],
    strokes: 13,
    example: {
      hanzi: '请两个人一组练习对话。',
      pinyin: 'Qǐng liǎng gè rén yì zǔ liànxí duìhuà.',
      english: 'Please practise the dialogue in pairs.'
    }
  },
  {
    id: 3110,
    level: 3,
    hanzi: '饿',
    pinyin: 'è',
    english: 'hungry',
    partOfSpeech: 'adjective',
    category: 'Food & Dining',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我饿了，我们去吃饭吧。',
      pinyin: 'Wǒ è le, wǒmen qù chīfàn ba.',
      english: 'I\'m hungry; let\'s go eat.'
    }
  },
  {
    id: 3111,
    level: 3,
    hanzi: '而且',
    pinyin: 'érqiě',
    english: 'and also, moreover',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [2, 3],
    strokes: 11,
    example: {
      hanzi: '这家饭馆便宜，而且很好吃。',
      pinyin: 'Zhè jiā fànguǎn piányi, érqiě hěn hǎochī.',
      english: 'This restaurant is cheap, and the food is good too.'
    }
  },
  {
    id: 3112,
    level: 3,
    hanzi: '耳朵',
    pinyin: 'ěrduo',
    english: 'ear',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [3, 5],
    strokes: 12,
    example: {
      hanzi: '我的耳朵有点儿疼。',
      pinyin: 'Wǒ de ěrduo yǒudiǎnr téng.',
      english: 'My ear hurts a little.'
    }
  },
  {
    id: 3113,
    level: 3,
    hanzi: '耳机',
    pinyin: 'ěrjī',
    english: 'earphones, headphones',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [3, 1],
    strokes: 12,
    example: {
      hanzi: '他戴着耳机听音乐。',
      pinyin: 'Tā dàizhe ěrjī tīng yīnyuè.',
      english: 'He is listening to music with headphones on.'
    }
  },
  {
    id: 3114,
    level: 3,
    hanzi: '发',
    pinyin: 'fā',
    english: 'to send; to issue',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 5,
    example: {
      hanzi: '我给你发了一个短信。',
      pinyin: 'Wǒ gěi nǐ fāle yí gè duǎnxìn.',
      english: 'I sent you a text message.'
    }
  },
  {
    id: 3115,
    level: 3,
    hanzi: '发烧',
    pinyin: 'fāshāo',
    english: 'to have a fever',
    partOfSpeech: 'verb',
    category: 'Hospital & Health',
    tones: [1, 1],
    strokes: 15,
    example: {
      hanzi: '孩子发烧了，要去医院。',
      pinyin: 'Háizi fāshāo le, yào qù yīyuàn.',
      english: 'The child has a fever and needs to go to the hospital.'
    }
  },
  {
    id: 3116,
    level: 3,
    hanzi: '发生',
    pinyin: 'fāshēng',
    english: 'to happen, to occur',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '这里发生了什么事？',
      pinyin: 'Zhèli fāshēngle shénme shì?',
      english: 'What happened here?'
    }
  },
  {
    id: 3117,
    level: 3,
    hanzi: '发现',
    pinyin: 'fāxiàn',
    english: 'to discover, to find; to notice',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '我发现他今天不太高兴。',
      pinyin: 'Wǒ fāxiàn tā jīntiān bú tài gāoxìng.',
      english: 'I noticed he wasn\'t very happy today.'
    }
  },
  {
    id: 3118,
    level: 3,
    hanzi: '发展',
    pinyin: 'fāzhǎn',
    english: 'to develop, to grow',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [1, 3],
    strokes: 15,
    example: {
      hanzi: '这个城市发展得很快。',
      pinyin: 'Zhège chéngshì fāzhǎn de hěn kuài.',
      english: 'This city is developing very fast.'
    }
  },
  {
    id: 3119,
    level: 3,
    hanzi: '方便',
    pinyin: 'fāngbiàn',
    english: 'convenient',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '住在这儿买东西很方便。',
      pinyin: 'Zhù zài zhèr mǎi dōngxi hěn fāngbiàn.',
      english: 'Shopping is very convenient if you live here.'
    }
  },
  {
    id: 3120,
    level: 3,
    hanzi: '方便面',
    pinyin: 'fāngbiànmiàn',
    english: 'instant noodles',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [1, 4, 4],
    strokes: 22,
    example: {
      hanzi: '太忙了，我只吃了一包方便面。',
      pinyin: 'Tài máng le, wǒ zhǐ chīle yì bāo fāngbiànmiàn.',
      english: 'I was so busy I only had a pack of instant noodles.'
    }
  },
  {
    id: 3121,
    level: 3,
    hanzi: '方法',
    pinyin: 'fāngfǎ',
    english: 'method, way',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 3],
    strokes: 12,
    example: {
      hanzi: '学汉语有什么好方法？',
      pinyin: 'Xué Hànyǔ yǒu shénme hǎo fāngfǎ?',
      english: 'What are some good ways to learn Chinese?'
    }
  },
  {
    id: 3122,
    level: 3,
    hanzi: '方向',
    pinyin: 'fāngxiàng',
    english: 'direction',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 10,
    example: {
      hanzi: '火车站在哪个方向？',
      pinyin: 'Huǒchēzhàn zài nǎge fāngxiàng?',
      english: 'Which direction is the train station?'
    }
  },
  {
    id: 3123,
    level: 3,
    hanzi: '房子',
    pinyin: 'fángzi',
    english: 'house',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [2, 5],
    strokes: 11,
    example: {
      hanzi: '他们买了一套新房子。',
      pinyin: 'Tāmen mǎile yí tào xīn fángzi.',
      english: 'They bought a new house.'
    }
  },
  {
    id: 3124,
    level: 3,
    hanzi: '放',
    pinyin: 'fàng',
    english: 'to put, to place; to let go',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '把书放在桌子上吧。',
      pinyin: 'Bǎ shū fàng zài zhuōzi shang ba.',
      english: 'Put the books on the table.'
    }
  },
  {
    id: 3125,
    level: 3,
    hanzi: '放假',
    pinyin: 'fàngjià',
    english: 'to have a holiday or vacation',
    partOfSpeech: 'verb',
    category: 'Time & Dates',
    tones: [4, 4],
    strokes: 19,
    example: {
      hanzi: '学校下周开始放假。',
      pinyin: 'Xuéxiào xià zhōu kāishǐ fàngjià.',
      english: 'School holidays start next week.'
    }
  },
  {
    id: 3126,
    level: 3,
    hanzi: '放心',
    pinyin: 'fàngxīn',
    english: 'to feel relieved, to stop worrying',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4, 1],
    strokes: 12,
    example: {
      hanzi: '你放心，我会照顾好自己。',
      pinyin: 'Nǐ fàngxīn, wǒ huì zhàogù hǎo zìjǐ.',
      english: 'Don\'t worry, I\'ll take good care of myself.'
    }
  },
  {
    id: 3127,
    level: 3,
    hanzi: '放学',
    pinyin: 'fàngxué',
    english: 'to finish school for the day',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 2],
    strokes: 16,
    example: {
      hanzi: '孩子们四点放学。',
      pinyin: 'Háizimen sì diǎn fàngxué.',
      english: 'The children finish school at four.'
    }
  },
  {
    id: 3128,
    level: 3,
    hanzi: '分开',
    pinyin: 'fēnkāi',
    english: 'to separate, to part',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 8,
    example: {
      hanzi: '我们分开以后常常打电话。',
      pinyin: 'Wǒmen fēnkāi yǐhòu chángcháng dǎ diànhuà.',
      english: 'We often called each other after we parted.'
    }
  },
  {
    id: 3129,
    level: 3,
    hanzi: '风',
    pinyin: 'fēng',
    english: 'wind',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [1],
    strokes: 4,
    example: {
      hanzi: '今天外面风很大。',
      pinyin: 'Jīntiān wàimian fēng hěn dà.',
      english: 'It\'s very windy outside today.'
    }
  },
  {
    id: 3130,
    level: 3,
    hanzi: '封',
    pinyin: 'fēng',
    english: '(measure word for letters)',
    partOfSpeech: 'classifier',
    category: 'Grammar & Core Words',
    tones: [1],
    strokes: 9,
    example: {
      hanzi: '我收到了一封信。',
      pinyin: 'Wǒ shōudàole yì fēng xìn.',
      english: 'I received a letter.'
    }
  },
  {
    id: 3131,
    level: 3,
    hanzi: '夫妻',
    pinyin: 'fūqī',
    english: 'husband and wife, couple',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [1, 1],
    strokes: 12,
    example: {
      hanzi: '他们是一对年轻的夫妻。',
      pinyin: 'Tāmen shì yí duì niánqīng de fūqī.',
      english: 'They are a young married couple.'
    }
  },
  {
    id: 3132,
    level: 3,
    hanzi: '服务',
    pinyin: 'fúwù',
    english: 'to serve; service',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [2, 4],
    strokes: 13,
    example: {
      hanzi: '这家宾馆的服务很好。',
      pinyin: 'Zhè jiā bīnguǎn de fúwù hěn hǎo.',
      english: 'The service at this hotel is very good.'
    }
  },
  {
    id: 3133,
    level: 3,
    hanzi: '附近',
    pinyin: 'fùjìn',
    english: 'nearby, vicinity',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 14,
    example: {
      hanzi: '附近有超市吗？',
      pinyin: 'Fùjìn yǒu chāoshì ma?',
      english: 'Is there a supermarket nearby?'
    }
  },
  {
    id: 3134,
    level: 3,
    hanzi: '复习',
    pinyin: 'fùxí',
    english: 'to review (lessons), to revise',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 2],
    strokes: 12,
    example: {
      hanzi: '考试以前要好好复习。',
      pinyin: 'Kǎoshì yǐqián yào hǎohǎo fùxí.',
      english: 'You should revise well before the exam.'
    }
  },
  {
    id: 3135,
    level: 3,
    hanzi: '该',
    pinyin: 'gāi',
    english: 'should, ought to; to be one\'s turn',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [1],
    strokes: 8,
    example: {
      hanzi: '该你了。',
      pinyin: 'Gāi nǐ le.',
      english: 'It\'s your turn.'
    }
  },
  {
    id: 3136,
    level: 3,
    hanzi: '干净',
    pinyin: 'gānjìng',
    english: 'clean',
    partOfSpeech: 'adjective',
    category: 'Home & Living',
    tones: [1, 4],
    strokes: 11,
    example: {
      hanzi: '房间打扫得很干净。',
      pinyin: 'Fángjiān dǎsǎo de hěn gānjìng.',
      english: 'The room has been cleaned very well.'
    }
  },
  {
    id: 3137,
    level: 3,
    hanzi: '感兴趣',
    pinyin: 'gǎn xìngqù',
    english: 'to be interested (in)',
    partOfSpeech: 'phrase',
    category: 'Feelings & Actions',
    tones: [3, 4, 4],
    strokes: 34,
    example: {
      hanzi: '我对中国文化很感兴趣。',
      pinyin: 'Wǒ duì Zhōngguó wénhuà hěn gǎn xìngqù.',
      english: 'I\'m very interested in Chinese culture.'
    }
  },
  {
    id: 3138,
    level: 3,
    hanzi: '感到',
    pinyin: 'gǎndào',
    english: 'to feel',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 21,
    example: {
      hanzi: '听到这个消息，我感到很高兴。',
      pinyin: 'Tīngdào zhège xiāoxi, wǒ gǎndào hěn gāoxìng.',
      english: 'I was very happy to hear this news.'
    }
  },
  {
    id: 3139,
    level: 3,
    hanzi: '感冒',
    pinyin: 'gǎnmào',
    english: 'a cold; to catch a cold',
    partOfSpeech: 'noun, verb',
    category: 'Hospital & Health',
    tones: [3, 4],
    strokes: 22,
    example: {
      hanzi: '我感冒了，有点儿头疼。',
      pinyin: 'Wǒ gǎnmào le, yǒudiǎnr tóuténg.',
      english: 'I have a cold and a bit of a headache.'
    }
  },
  {
    id: 3140,
    level: 3,
    hanzi: '干',
    pinyin: 'gàn',
    english: 'to do, to work',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4],
    strokes: 3,
    example: {
      hanzi: '你在干什么？',
      pinyin: 'Nǐ zài gàn shénme?',
      english: 'What are you doing?'
    }
  },
  {
    id: 3141,
    level: 3,
    hanzi: '刚',
    pinyin: 'gāng',
    english: 'just, only just',
    partOfSpeech: 'adverb',
    category: 'Time & Dates',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '我刚到家。',
      pinyin: 'Wǒ gāng dào jiā.',
      english: 'I just got home.'
    }
  },
  {
    id: 3142,
    level: 3,
    hanzi: '刚才',
    pinyin: 'gāngcái',
    english: 'just now, a moment ago',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [1, 2],
    strokes: 9,
    example: {
      hanzi: '刚才有人给你打电话。',
      pinyin: 'Gāngcái yǒu rén gěi nǐ dǎ diànhuà.',
      english: 'Someone called you just now.'
    }
  },
  {
    id: 3143,
    level: 3,
    hanzi: '刚刚',
    pinyin: 'gānggāng',
    english: 'just now; exactly',
    partOfSpeech: 'adverb',
    category: 'Time & Dates',
    tones: [1, 1],
    strokes: 12,
    example: {
      hanzi: '电影刚刚开始。',
      pinyin: 'Diànyǐng gānggāng kāishǐ.',
      english: 'The film has only just started.'
    }
  },
  {
    id: 3144,
    level: 3,
    hanzi: '高铁',
    pinyin: 'gāotiě',
    english: 'high-speed rail',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 3],
    strokes: 20,
    example: {
      hanzi: '我们坐高铁去上海。',
      pinyin: 'Wǒmen zuò gāotiě qù Shànghǎi.',
      english: 'We are taking the high-speed train to Shanghai.'
    }
  },
  {
    id: 3145,
    level: 3,
    hanzi: '根据',
    pinyin: 'gēnjù',
    english: 'according to; on the basis of',
    partOfSpeech: 'verb, preposition',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 21,
    example: {
      hanzi: '根据天气预报，明天有雨。',
      pinyin: 'Gēnjù tiānqì yùbào, míngtiān yǒu yǔ.',
      english: 'According to the weather forecast, it will rain tomorrow.'
    }
  },
  {
    id: 3146,
    level: 3,
    hanzi: '更',
    pinyin: 'gèng',
    english: 'even more, still more',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 7,
    example: {
      hanzi: '今天比昨天更冷。',
      pinyin: 'Jīntiān bǐ zuótiān gèng lěng.',
      english: 'Today is even colder than yesterday.'
    }
  },
  {
    id: 3147,
    level: 3,
    hanzi: '公斤',
    pinyin: 'gōngjīn',
    english: 'kilogram',
    partOfSpeech: 'classifier',
    category: 'Numbers & Shopping',
    tones: [1, 1],
    strokes: 8,
    example: {
      hanzi: '这些苹果一共两公斤。',
      pinyin: 'Zhèxiē píngguǒ yígòng liǎng gōngjīn.',
      english: 'These apples weigh two kilograms in total.'
    }
  },
  {
    id: 3148,
    level: 3,
    hanzi: '公园',
    pinyin: 'gōngyuán',
    english: 'park',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 2],
    strokes: 11,
    example: {
      hanzi: '我们去公园散步吧。',
      pinyin: 'Wǒmen qù gōngyuán sànbù ba.',
      english: 'Let\'s go for a walk in the park.'
    }
  },
  {
    id: 3149,
    level: 3,
    hanzi: '工作日',
    pinyin: 'gōngzuòrì',
    english: 'working day, weekday',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [1, 4, 4],
    strokes: 14,
    example: {
      hanzi: '工作日我很早起床。',
      pinyin: 'Gōngzuòrì wǒ hěn zǎo qǐchuáng.',
      english: 'I get up early on weekdays.'
    }
  },
  {
    id: 3150,
    level: 3,
    hanzi: '故事',
    pinyin: 'gùshi',
    english: 'story',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 5],
    strokes: 17,
    example: {
      hanzi: '妈妈每天晚上给我讲故事。',
      pinyin: 'Māma měi tiān wǎnshang gěi wǒ jiǎng gùshi.',
      english: 'Mom tells me a story every night.'
    }
  },
  {
    id: 3151,
    level: 3,
    hanzi: '刮',
    pinyin: 'guā',
    english: 'to blow (wind); to scrape',
    partOfSpeech: 'verb',
    category: 'Nature & Weather',
    tones: [1],
    strokes: 8,
    example: {
      hanzi: '外面刮大风了。',
      pinyin: 'Wàimian guā dà fēng le.',
      english: 'A strong wind is blowing outside.'
    }
  },
  {
    id: 3152,
    level: 3,
    hanzi: '关',
    pinyin: 'guān',
    english: 'to close, to turn off',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '出门的时候请关灯。',
      pinyin: 'Chūmén de shíhou qǐng guān dēng.',
      english: 'Please turn off the lights when you go out.'
    }
  },
  {
    id: 3153,
    level: 3,
    hanzi: '关机',
    pinyin: 'guānjī',
    english: 'to turn off (a phone or computer)',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1, 1],
    strokes: 12,
    example: {
      hanzi: '开会的时候请关机。',
      pinyin: 'Kāihuì de shíhou qǐng guānjī.',
      english: 'Please turn off your phone during the meeting.'
    }
  },
  {
    id: 3154,
    level: 3,
    hanzi: '关系',
    pinyin: 'guānxì',
    english: 'relationship, connection',
    partOfSpeech: 'noun',
    category: 'Self & People',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '我们俩的关系很好。',
      pinyin: 'Wǒmen liǎ de guānxì hěn hǎo.',
      english: 'The two of us get on very well.'
    }
  },
  {
    id: 3155,
    level: 3,
    hanzi: '关心',
    pinyin: 'guānxīn',
    english: 'to care about, to be concerned about',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '谢谢你的关心。',
      pinyin: 'Xièxie nǐ de guānxīn.',
      english: 'Thank you for your concern.'
    }
  },
  {
    id: 3156,
    level: 3,
    hanzi: '关于',
    pinyin: 'guānyú',
    english: 'about, concerning',
    partOfSpeech: 'preposition',
    category: 'Grammar & Core Words',
    tones: [1, 2],
    strokes: 9,
    example: {
      hanzi: '这是一本关于中国历史的书。',
      pinyin: 'Zhè shì yì běn guānyú Zhōngguó lìshǐ de shū.',
      english: 'This is a book about Chinese history.'
    }
  },
  {
    id: 3157,
    level: 3,
    hanzi: '关注',
    pinyin: 'guānzhù',
    english: 'to pay attention to, to follow',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 14,
    example: {
      hanzi: '很多人关注这个新闻。',
      pinyin: 'Hěn duō rén guānzhù zhège xīnwén.',
      english: 'Many people are following this news.'
    }
  },
  {
    id: 3158,
    level: 3,
    hanzi: '国家',
    pinyin: 'guójiā',
    english: 'country, nation',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [2, 1],
    strokes: 18,
    example: {
      hanzi: '你去过哪些国家？',
      pinyin: 'Nǐ qùguo nǎxiē guójiā?',
      english: 'Which countries have you been to?'
    }
  },
  {
    id: 3159,
    level: 3,
    hanzi: '过节',
    pinyin: 'guòjié',
    english: 'to celebrate a festival',
    partOfSpeech: 'verb',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 11,
    example: {
      hanzi: '春节我们回老家过节。',
      pinyin: 'Chūnjié wǒmen huí lǎojiā guòjié.',
      english: 'We go back to our hometown for the Spring Festival.'
    }
  },
  {
    id: 3160,
    level: 3,
    hanzi: '过去',
    pinyin: 'guòqù',
    english: 'the past',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 4],
    strokes: 11,
    example: {
      hanzi: '过去的事就别想了。',
      pinyin: 'Guòqù de shì jiù bié xiǎng le.',
      english: 'Don\'t dwell on the past.'
    }
  },
  {
    id: 3161,
    level: 3,
    hanzi: '海',
    pinyin: 'hǎi',
    english: 'sea',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [3],
    strokes: 10,
    example: {
      hanzi: '我想去海边玩儿。',
      pinyin: 'Wǒ xiǎng qù hǎibiān wánr.',
      english: 'I want to go to the seaside.'
    }
  },
  {
    id: 3162,
    level: 3,
    hanzi: '害怕',
    pinyin: 'hàipà',
    english: 'to be afraid, to fear',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4, 4],
    strokes: 18,
    example: {
      hanzi: '我妹妹害怕狗。',
      pinyin: 'Wǒ mèimei hàipà gǒu.',
      english: 'My younger sister is afraid of dogs.'
    }
  },
  {
    id: 3163,
    level: 3,
    hanzi: '好多',
    pinyin: 'hǎoduō',
    english: 'a lot of, many',
    partOfSpeech: 'numeral',
    category: 'Numbers & Shopping',
    tones: [3, 1],
    strokes: 12,
    example: {
      hanzi: '他有好多朋友。',
      pinyin: 'Tā yǒu hǎoduō péngyou.',
      english: 'He has lots of friends.'
    }
  },
  {
    id: 3164,
    level: 3,
    hanzi: '好久',
    pinyin: 'hǎojiǔ',
    english: 'a long time',
    partOfSpeech: 'adjective',
    category: 'Time & Dates',
    tones: [3, 3],
    strokes: 9,
    example: {
      hanzi: '好久不见！',
      pinyin: 'Hǎojiǔ bú jiàn!',
      english: 'Long time no see!'
    }
  },
  {
    id: 3165,
    level: 3,
    hanzi: '好像',
    pinyin: 'hǎoxiàng',
    english: 'to seem, to be like',
    partOfSpeech: 'verb, adverb',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 19,
    example: {
      hanzi: '他好像不太舒服。',
      pinyin: 'Tā hǎoxiàng bú tài shūfu.',
      english: 'He doesn\'t seem to be feeling well.'
    }
  },
  {
    id: 3166,
    level: 3,
    hanzi: '号码',
    pinyin: 'hàomǎ',
    english: 'number',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [4, 3],
    strokes: 13,
    example: {
      hanzi: '你的电话号码是多少？',
      pinyin: 'Nǐ de diànhuà hàomǎ shì duōshao?',
      english: 'What is your phone number?'
    }
  },
  {
    id: 3167,
    level: 3,
    hanzi: '河',
    pinyin: 'hé',
    english: 'river',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [2],
    strokes: 8,
    example: {
      hanzi: '河里有很多鱼。',
      pinyin: 'Hé li yǒu hěn duō yú.',
      english: 'There are lots of fish in the river.'
    }
  },
  {
    id: 3168,
    level: 3,
    hanzi: '合适',
    pinyin: 'héshì',
    english: 'suitable, appropriate',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '这件衣服你穿很合适。',
      pinyin: 'Zhè jiàn yīfu nǐ chuān hěn héshì.',
      english: 'This piece of clothing suits you well.'
    }
  },
  {
    id: 3169,
    level: 3,
    hanzi: '黑板',
    pinyin: 'hēibǎn',
    english: 'blackboard',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 3],
    strokes: 20,
    example: {
      hanzi: '老师在黑板上写字。',
      pinyin: 'Lǎoshī zài hēibǎn shang xiě zì.',
      english: 'The teacher is writing on the blackboard.'
    }
  },
  {
    id: 3170,
    level: 3,
    hanzi: '红绿灯',
    pinyin: 'hóng-lǜdēng',
    english: 'traffic lights',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [2, 4, 1],
    strokes: 23,
    example: {
      hanzi: '过马路要看红绿灯。',
      pinyin: 'Guò mǎlù yào kàn hóng-lǜdēng.',
      english: 'Watch the traffic lights when you cross the road.'
    }
  },
  {
    id: 3171,
    level: 3,
    hanzi: '后来',
    pinyin: 'hòulái',
    english: 'afterwards, later',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 13,
    example: {
      hanzi: '后来我们成了好朋友。',
      pinyin: 'Hòulái wǒmen chéngle hǎo péngyou.',
      english: 'Later we became good friends.'
    }
  },
  {
    id: 3172,
    level: 3,
    hanzi: '后年',
    pinyin: 'hòunián',
    english: 'the year after next',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 12,
    example: {
      hanzi: '我后年大学毕业。',
      pinyin: 'Wǒ hòunián dàxué bìyè.',
      english: 'I will graduate from university the year after next.'
    }
  },
  {
    id: 3173,
    level: 3,
    hanzi: '后天',
    pinyin: 'hòutiān',
    english: 'the day after tomorrow',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 1],
    strokes: 10,
    example: {
      hanzi: '我们后天见。',
      pinyin: 'Wǒmen hòutiān jiàn.',
      english: 'See you the day after tomorrow.'
    }
  },
  {
    id: 3174,
    level: 3,
    hanzi: '护照',
    pinyin: 'hùzhào',
    english: 'passport',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 20,
    example: {
      hanzi: '出国要带护照。',
      pinyin: 'Chūguó yào dài hùzhào.',
      english: 'You need to bring your passport when you go abroad.'
    }
  },
  {
    id: 3175,
    level: 3,
    hanzi: '花园',
    pinyin: 'huāyuán',
    english: 'garden',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1, 2],
    strokes: 14,
    example: {
      hanzi: '我家后面有个小花园。',
      pinyin: 'Wǒ jiā hòumian yǒu gè xiǎo huāyuán.',
      english: 'There\'s a small garden behind my house.'
    }
  },
  {
    id: 3176,
    level: 3,
    hanzi: '画家',
    pinyin: 'huàjiā',
    english: 'painter, artist',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 1],
    strokes: 18,
    example: {
      hanzi: '他是一位有名的画家。',
      pinyin: 'Tā shì yí wèi yǒumíng de huàjiā.',
      english: 'He is a famous painter.'
    }
  },
  {
    id: 3177,
    level: 3,
    hanzi: '欢迎',
    pinyin: 'huānyíng',
    english: 'to welcome',
    partOfSpeech: 'verb',
    category: 'Greetings & Polite',
    tones: [1, 2],
    strokes: 13,
    example: {
      hanzi: '欢迎你来中国！',
      pinyin: 'Huānyíng nǐ lái Zhōngguó!',
      english: 'Welcome to China!'
    }
  },
  {
    id: 3178,
    level: 3,
    hanzi: '还',
    pinyin: 'huán',
    english: 'to give back, to return',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2],
    strokes: 7,
    example: {
      hanzi: '这本书我明天还你。',
      pinyin: 'Zhè běn shū wǒ míngtiān huán nǐ.',
      english: 'I\'ll return this book to you tomorrow.'
    }
  },
  {
    id: 3179,
    level: 3,
    hanzi: '环境',
    pinyin: 'huánjìng',
    english: 'environment, surroundings',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [2, 4],
    strokes: 22,
    example: {
      hanzi: '这里的环境很好。',
      pinyin: 'Zhèli de huánjìng hěn hǎo.',
      english: 'The environment here is very nice.'
    }
  },
  {
    id: 3180,
    level: 3,
    hanzi: '换',
    pinyin: 'huàn',
    english: 'to change, to exchange',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我想换一件大一点儿的。',
      pinyin: 'Wǒ xiǎng huàn yí jiàn dà yìdiǎnr de.',
      english: 'I\'d like to change it for a slightly bigger one.'
    }
  },
  {
    id: 3181,
    level: 3,
    hanzi: '黄色',
    pinyin: 'huángsè',
    english: 'yellow',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [2, 4],
    strokes: 17,
    example: {
      hanzi: '她穿着一件黄色的裙子。',
      pinyin: 'Tā chuānzhe yí jiàn huángsè de qúnzi.',
      english: 'She is wearing a yellow skirt.'
    }
  },
  {
    id: 3182,
    level: 3,
    hanzi: '回答',
    pinyin: 'huídá',
    english: 'to answer, to reply',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [2, 2],
    strokes: 18,
    example: {
      hanzi: '请回答我的问题。',
      pinyin: 'Qǐng huídá wǒ de wèntí.',
      english: 'Please answer my question.'
    }
  },
  {
    id: 3183,
    level: 3,
    hanzi: '会',
    pinyin: 'huì',
    english: 'meeting, gathering',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4],
    strokes: 6,
    example: {
      hanzi: '下午有个会。',
      pinyin: 'Xiàwǔ yǒu gè huì.',
      english: 'There\'s a meeting this afternoon.'
    }
  },
  {
    id: 3184,
    level: 3,
    hanzi: '会议',
    pinyin: 'huìyì',
    english: 'meeting, conference',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 4],
    strokes: 11,
    example: {
      hanzi: '会议九点开始。',
      pinyin: 'Huìyì jiǔ diǎn kāishǐ.',
      english: 'The meeting starts at nine.'
    }
  },
  {
    id: 3185,
    level: 3,
    hanzi: '或',
    pinyin: 'huò',
    english: 'or',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '你明天或后天来都行。',
      pinyin: 'Nǐ míngtiān huò hòutiān lái dōu xíng.',
      english: 'You can come tomorrow or the day after.'
    }
  },
  {
    id: 3186,
    level: 3,
    hanzi: '或者',
    pinyin: 'huòzhě',
    english: 'or',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 16,
    example: {
      hanzi: '我们周末去看电影或者去公园。',
      pinyin: 'Wǒmen zhōumò qù kàn diànyǐng huòzhě qù gōngyuán.',
      english: 'This weekend we\'ll see a film or go to the park.'
    }
  },
  {
    id: 3187,
    level: 3,
    hanzi: '鸡',
    pinyin: 'jī',
    english: 'chicken',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [1],
    strokes: 7,
    example: {
      hanzi: '我想吃鸡肉。',
      pinyin: 'Wǒ xiǎng chī jīròu.',
      english: 'I want to eat chicken.'
    }
  },
  {
    id: 3188,
    level: 3,
    hanzi: '几乎',
    pinyin: 'jīhū',
    english: 'almost, nearly',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [1, 1],
    strokes: 7,
    example: {
      hanzi: '他几乎每天都跑步。',
      pinyin: 'Tā jīhū měi tiān dōu pǎobù.',
      english: 'He runs almost every day.'
    }
  },
  {
    id: 3189,
    level: 3,
    hanzi: '机会',
    pinyin: 'jīhuì',
    english: 'chance, opportunity',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [1, 4],
    strokes: 12,
    example: {
      hanzi: '这是一个很好的机会。',
      pinyin: 'Zhè shì yí gè hěn hǎo de jīhuì.',
      english: 'This is a great opportunity.'
    }
  },
  {
    id: 3190,
    level: 3,
    hanzi: '极',
    pinyin: 'jí',
    english: 'extremely',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2],
    strokes: 7,
    example: {
      hanzi: '这个主意好极了！',
      pinyin: 'Zhège zhǔyi hǎo jí le!',
      english: 'This idea is fantastic!'
    }
  },
  {
    id: 3191,
    level: 3,
    hanzi: '急',
    pinyin: 'jí',
    english: 'urgent; anxious; to worry',
    partOfSpeech: 'adjective, verb',
    category: 'Feelings & Actions',
    tones: [2],
    strokes: 9,
    example: {
      hanzi: '别急，慢慢说。',
      pinyin: 'Bié jí, mànmàn shuō.',
      english: 'Don\'t rush; speak slowly.'
    }
  },
  {
    id: 3192,
    level: 3,
    hanzi: '记',
    pinyin: 'jì',
    english: 'to remember; to note down',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4],
    strokes: 5,
    example: {
      hanzi: '我记不清他的名字了。',
      pinyin: 'Wǒ jì bù qīng tā de míngzi le.',
      english: 'I can\'t remember his name clearly.'
    }
  },
  {
    id: 3193,
    level: 3,
    hanzi: '季',
    pinyin: 'jì',
    english: 'season; quarter',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '一年有四季。',
      pinyin: 'Yì nián yǒu sì jì.',
      english: 'A year has four seasons.'
    }
  },
  {
    id: 3194,
    level: 3,
    hanzi: '季节',
    pinyin: 'jìjié',
    english: 'season',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 13,
    example: {
      hanzi: '你最喜欢哪个季节？',
      pinyin: 'Nǐ zuì xǐhuan nǎge jìjié?',
      english: 'Which season do you like best?'
    }
  },
  {
    id: 3195,
    level: 3,
    hanzi: '加',
    pinyin: 'jiā',
    english: 'to add, to plus',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [1],
    strokes: 5,
    example: {
      hanzi: '二加三等于五。',
      pinyin: 'Èr jiā sān děngyú wǔ.',
      english: 'Two plus three equals five.'
    }
  },
  {
    id: 3196,
    level: 3,
    hanzi: '假期',
    pinyin: 'jiàqī',
    english: 'holiday, vacation period',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [4, 1],
    strokes: 23,
    example: {
      hanzi: '假期你打算做什么？',
      pinyin: 'Jiàqī nǐ dǎsuàn zuò shénme?',
      english: 'What are you planning to do during the holiday?'
    }
  },
  {
    id: 3197,
    level: 3,
    hanzi: '坚持',
    pinyin: 'jiānchí',
    english: 'to persist, to keep on',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 2],
    strokes: 16,
    example: {
      hanzi: '学汉语要坚持。',
      pinyin: 'Xué Hànyǔ yào jiānchí.',
      english: 'You have to keep at it when learning Chinese.'
    }
  },
  {
    id: 3198,
    level: 3,
    hanzi: '检查',
    pinyin: 'jiǎnchá',
    english: 'to check, to examine; check-up',
    partOfSpeech: 'verb',
    category: 'Hospital & Health',
    tones: [3, 2],
    strokes: 20,
    example: {
      hanzi: '医生给我检查了身体。',
      pinyin: 'Yīshēng gěi wǒ jiǎnchále shēntǐ.',
      english: 'The doctor gave me a physical check-up.'
    }
  },
  {
    id: 3199,
    level: 3,
    hanzi: '简单',
    pinyin: 'jiǎndān',
    english: 'simple, easy',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [3, 1],
    strokes: 21,
    example: {
      hanzi: '这个问题很简单。',
      pinyin: 'Zhège wèntí hěn jiǎndān.',
      english: 'This question is very simple.'
    }
  },
  {
    id: 3200,
    level: 3,
    hanzi: '检票',
    pinyin: 'jiǎnpiào',
    english: 'to check tickets',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [3, 4],
    strokes: 22,
    example: {
      hanzi: '火车站开始检票了。',
      pinyin: 'Huǒchēzhàn kāishǐ jiǎnpiào le.',
      english: 'Ticket checking has started at the station.'
    }
  },
  {
    id: 3201,
    level: 3,
    hanzi: '健康',
    pinyin: 'jiànkāng',
    english: 'healthy; health',
    partOfSpeech: 'adjective',
    category: 'Hospital & Health',
    tones: [4, 1],
    strokes: 21,
    example: {
      hanzi: '祝你身体健康！',
      pinyin: 'Zhù nǐ shēntǐ jiànkāng!',
      english: 'Wishing you good health!'
    }
  },
  {
    id: 3202,
    level: 3,
    hanzi: '见面',
    pinyin: 'jiànmiàn',
    english: 'to meet, to see each other',
    partOfSpeech: 'verb',
    category: 'Family & Friends',
    tones: [4, 4],
    strokes: 13,
    example: {
      hanzi: '我们在哪儿见面？',
      pinyin: 'Wǒmen zài nǎr jiànmiàn?',
      english: 'Where shall we meet?'
    }
  },
  {
    id: 3203,
    level: 3,
    hanzi: '讲',
    pinyin: 'jiǎng',
    english: 'to speak, to tell; to explain',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [3],
    strokes: 6,
    example: {
      hanzi: '老师给我们讲了一个故事。',
      pinyin: 'Lǎoshī gěi wǒmen jiǎngle yí gè gùshi.',
      english: 'The teacher told us a story.'
    }
  },
  {
    id: 3204,
    level: 3,
    hanzi: '角',
    pinyin: 'jiǎo',
    english: 'jiao (0.1 yuan); angle, corner',
    partOfSpeech: 'classifier',
    category: 'Numbers & Shopping',
    tones: [3],
    strokes: 7,
    example: {
      hanzi: '这个一块五角。',
      pinyin: 'Zhège yí kuài wǔ jiǎo.',
      english: 'This one is one yuan fifty.'
    }
  },
  {
    id: 3205,
    level: 3,
    hanzi: '脚',
    pinyin: 'jiǎo',
    english: 'foot',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [3],
    strokes: 11,
    example: {
      hanzi: '我的脚很疼。',
      pinyin: 'Wǒ de jiǎo hěn téng.',
      english: 'My foot really hurts.'
    }
  },
  {
    id: 3206,
    level: 3,
    hanzi: '接',
    pinyin: 'jiē',
    english: 'to pick up (someone); to receive; to answer (the phone)',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1],
    strokes: 11,
    example: {
      hanzi: '我去机场接你。',
      pinyin: 'Wǒ qù jīchǎng jiē nǐ.',
      english: 'I\'ll pick you up at the airport.'
    }
  },
  {
    id: 3207,
    level: 3,
    hanzi: '街',
    pinyin: 'jiē',
    english: 'street',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1],
    strokes: 12,
    example: {
      hanzi: '这条街上有很多商店。',
      pinyin: 'Zhè tiáo jiē shang yǒu hěn duō shāngdiàn.',
      english: 'There are many shops on this street.'
    }
  },
  {
    id: 3208,
    level: 3,
    hanzi: '节',
    pinyin: 'jié',
    english: '(measure word for classes, sections); festival',
    partOfSpeech: 'classifier, noun',
    category: 'School & Learning',
    tones: [2],
    strokes: 5,
    example: {
      hanzi: '今天上午有四节课。',
      pinyin: 'Jīntiān shàngwǔ yǒu sì jié kè.',
      english: 'There are four classes this morning.'
    }
  },
  {
    id: 3209,
    level: 3,
    hanzi: '结婚',
    pinyin: 'jiéhūn',
    english: 'to get married',
    partOfSpeech: 'verb',
    category: 'Family & Friends',
    tones: [2, 1],
    strokes: 20,
    example: {
      hanzi: '他们去年结婚了。',
      pinyin: 'Tāmen qùnián jiéhūn le.',
      english: 'They got married last year.'
    }
  },
  {
    id: 3210,
    level: 3,
    hanzi: '节目',
    pinyin: 'jiémù',
    english: 'program, show',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 10,
    example: {
      hanzi: '这个电视节目很有意思。',
      pinyin: 'Zhège diànshì jiémù hěn yǒu yìsi.',
      english: 'This TV programme is very interesting.'
    }
  },
  {
    id: 3211,
    level: 3,
    hanzi: '节日',
    pinyin: 'jiérì',
    english: 'festival, holiday',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [2, 4],
    strokes: 9,
    example: {
      hanzi: '春节是中国最重要的节日。',
      pinyin: 'Chūnjié shì Zhōngguó zuì zhòngyào de jiérì.',
      english: 'The Spring Festival is China\'s most important holiday.'
    }
  },
  {
    id: 3212,
    level: 3,
    hanzi: '结束',
    pinyin: 'jiéshù',
    english: 'to end, to finish',
    partOfSpeech: 'verb',
    category: 'Time & Dates',
    tones: [2, 4],
    strokes: 16,
    example: {
      hanzi: '会议几点结束？',
      pinyin: 'Huìyì jǐ diǎn jiéshù?',
      english: 'What time does the meeting end?'
    }
  },
  {
    id: 3213,
    level: 3,
    hanzi: '解决',
    pinyin: 'jiějué',
    english: 'to solve, to resolve',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [3, 2],
    strokes: 19,
    example: {
      hanzi: '这个问题已经解决了。',
      pinyin: 'Zhège wèntí yǐjīng jiějué le.',
      english: 'This problem has already been solved.'
    }
  },
  {
    id: 3214,
    level: 3,
    hanzi: '姐妹',
    pinyin: 'jiěmèi',
    english: 'sisters',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [3, 4],
    strokes: 16,
    example: {
      hanzi: '她们姐妹俩长得很像。',
      pinyin: 'Tāmen jiěmèi liǎ zhǎng de hěn xiàng.',
      english: 'The two sisters look very alike.'
    }
  },
  {
    id: 3215,
    level: 3,
    hanzi: '借',
    pinyin: 'jiè',
    english: 'to borrow; to lend',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我可以借你的笔吗？',
      pinyin: 'Wǒ kěyǐ jiè nǐ de bǐ ma?',
      english: 'Can I borrow your pen?'
    }
  },
  {
    id: 3216,
    level: 3,
    hanzi: '斤',
    pinyin: 'jīn',
    english: 'jin (half a kilogram)',
    partOfSpeech: 'classifier',
    category: 'Numbers & Shopping',
    tones: [1],
    strokes: 4,
    example: {
      hanzi: '我买了两斤苹果。',
      pinyin: 'Wǒ mǎile liǎng jīn píngguǒ.',
      english: 'I bought a kilo of apples.'
    }
  },
  {
    id: 3217,
    level: 3,
    hanzi: '经过',
    pinyin: 'jīngguò',
    english: 'to pass by, to go through; process',
    partOfSpeech: 'verb, noun',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 14,
    example: {
      hanzi: '我每天都经过这家商店。',
      pinyin: 'Wǒ měi tiān dōu jīngguò zhè jiā shāngdiàn.',
      english: 'I pass this shop every day.'
    }
  },
  {
    id: 3218,
    level: 3,
    hanzi: '经理',
    pinyin: 'jīnglǐ',
    english: 'manager',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [1, 3],
    strokes: 19,
    example: {
      hanzi: '他是我们公司的经理。',
      pinyin: 'Tā shì wǒmen gōngsī de jīnglǐ.',
      english: 'He is our company\'s manager.'
    }
  },
  {
    id: 3219,
    level: 3,
    hanzi: '久',
    pinyin: 'jiǔ',
    english: 'long (time)',
    partOfSpeech: 'adjective',
    category: 'Time & Dates',
    tones: [3],
    strokes: 3,
    example: {
      hanzi: '你等了多久？',
      pinyin: 'Nǐ děngle duō jiǔ?',
      english: 'How long did you wait?'
    }
  },
  {
    id: 3220,
    level: 3,
    hanzi: '酒',
    pinyin: 'jiǔ',
    english: 'alcohol, wine, liquor',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [3],
    strokes: 10,
    example: {
      hanzi: '开车不能喝酒。',
      pinyin: 'Kāichē bù néng hē jiǔ.',
      english: 'You can\'t drink alcohol if you\'re driving.'
    }
  },
  {
    id: 3221,
    level: 3,
    hanzi: '旧',
    pinyin: 'jiù',
    english: 'old, used, worn',
    partOfSpeech: 'adjective',
    category: 'Home & Living',
    tones: [4],
    strokes: 5,
    example: {
      hanzi: '这件衣服太旧了。',
      pinyin: 'Zhè jiàn yīfu tài jiù le.',
      english: 'This piece of clothing is too worn out.'
    }
  },
  {
    id: 3222,
    level: 3,
    hanzi: '句',
    pinyin: 'jù',
    english: '(measure word for sentences)',
    partOfSpeech: 'classifier',
    category: 'School & Learning',
    tones: [4],
    strokes: 5,
    example: {
      hanzi: '我说几句话。',
      pinyin: 'Wǒ shuō jǐ jù huà.',
      english: 'Let me say a few words.'
    }
  },
  {
    id: 3223,
    level: 3,
    hanzi: '句子',
    pinyin: 'jùzi',
    english: 'sentence',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 5],
    strokes: 8,
    example: {
      hanzi: '请用这个词说一个句子。',
      pinyin: 'Qǐng yòng zhège cí shuō yí gè jùzi.',
      english: 'Please make a sentence with this word.'
    }
  },
  {
    id: 3224,
    level: 3,
    hanzi: '决定',
    pinyin: 'juédìng',
    english: 'to decide; decision',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 14,
    example: {
      hanzi: '我决定明天去北京。',
      pinyin: 'Wǒ juédìng míngtiān qù Běijīng.',
      english: 'I\'ve decided to go to Beijing tomorrow.'
    }
  },
  {
    id: 3225,
    level: 3,
    hanzi: '卡',
    pinyin: 'kǎ',
    english: 'card',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [3],
    strokes: 5,
    example: {
      hanzi: '这里可以刷卡吗？',
      pinyin: 'Zhèli kěyǐ shuā kǎ ma?',
      english: 'Can I pay by card here?'
    }
  },
  {
    id: 3226,
    level: 3,
    hanzi: '开花',
    pinyin: 'kāihuā',
    english: 'to bloom, to blossom',
    partOfSpeech: 'verb',
    category: 'Nature & Weather',
    tones: [1, 1],
    strokes: 11,
    example: {
      hanzi: '春天花都开花了。',
      pinyin: 'Chūntiān huā dōu kāihuā le.',
      english: 'In spring all the flowers bloom.'
    }
  },
  {
    id: 3227,
    level: 3,
    hanzi: '开会',
    pinyin: 'kāihuì',
    english: 'to hold a meeting',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [1, 4],
    strokes: 10,
    example: {
      hanzi: '我们下午两点开会。',
      pinyin: 'Wǒmen xiàwǔ liǎng diǎn kāihuì.',
      english: 'We have a meeting at two in the afternoon.'
    }
  },
  {
    id: 3228,
    level: 3,
    hanzi: '开机',
    pinyin: 'kāijī',
    english: 'to turn on (a phone or computer)',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '飞机落地以后才可以开机。',
      pinyin: 'Fēijī luòdì yǐhòu cái kěyǐ kāijī.',
      english: 'You can only turn your phone on after the plane lands.'
    }
  },
  {
    id: 3229,
    level: 3,
    hanzi: '开心',
    pinyin: 'kāixīn',
    english: 'happy, joyful',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 8,
    example: {
      hanzi: '祝你每天都开心！',
      pinyin: 'Zhù nǐ měi tiān dōu kāixīn!',
      english: 'I hope you\'re happy every day!'
    }
  },
  {
    id: 3230,
    level: 3,
    hanzi: '看来',
    pinyin: 'kànlái',
    english: 'it seems, it looks as if',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 16,
    example: {
      hanzi: '看来今天要下雨。',
      pinyin: 'Kànlái jīntiān yào xià yǔ.',
      english: 'It looks like it\'s going to rain today.'
    }
  },
  {
    id: 3231,
    level: 3,
    hanzi: '可',
    pinyin: 'kě',
    english: 'but, however',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 5,
    example: {
      hanzi: '这件衣服很好看，可太贵了。',
      pinyin: 'Zhè jiàn yīfu hěn hǎokàn, kě tài guì le.',
      english: 'This piece of clothing is nice, but it\'s too expensive.'
    }
  },
  {
    id: 3232,
    level: 3,
    hanzi: '渴',
    pinyin: 'kě',
    english: 'thirsty',
    partOfSpeech: 'adjective',
    category: 'Food & Dining',
    tones: [3],
    strokes: 12,
    example: {
      hanzi: '我渴了，想喝水。',
      pinyin: 'Wǒ kě le, xiǎng hē shuǐ.',
      english: 'I\'m thirsty and want some water.'
    }
  },
  {
    id: 3233,
    level: 3,
    hanzi: '可爱',
    pinyin: 'kě\'ài',
    english: 'cute, lovely',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 15,
    example: {
      hanzi: '这只小猫真可爱。',
      pinyin: 'Zhè zhī xiǎo māo zhēn kě\'ài.',
      english: 'This kitten is so cute.'
    }
  },
  {
    id: 3234,
    level: 3,
    hanzi: '可是',
    pinyin: 'kěshì',
    english: 'but, however',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 14,
    example: {
      hanzi: '我很想去，可是没有时间。',
      pinyin: 'Wǒ hěn xiǎng qù, kěshì méiyǒu shíjiān.',
      english: 'I really want to go, but I don\'t have time.'
    }
  },
  {
    id: 3235,
    level: 3,
    hanzi: '刻',
    pinyin: 'kè',
    english: 'quarter (of an hour)',
    partOfSpeech: 'classifier',
    category: 'Time & Dates',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '现在八点一刻。',
      pinyin: 'Xiànzài bā diǎn yí kè.',
      english: 'It\'s a quarter past eight now.'
    }
  },
  {
    id: 3236,
    level: 3,
    hanzi: '课本',
    pinyin: 'kèběn',
    english: 'textbook',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 3],
    strokes: 15,
    example: {
      hanzi: '请打开课本。',
      pinyin: 'Qǐng dǎkāi kèběn.',
      english: 'Please open your textbooks.'
    }
  },
  {
    id: 3237,
    level: 3,
    hanzi: '客人',
    pinyin: 'kèrén',
    english: 'guest, visitor',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 2],
    strokes: 11,
    example: {
      hanzi: '今天家里来了很多客人。',
      pinyin: 'Jīntiān jiā li láile hěn duō kèrén.',
      english: 'Lots of guests came to our home today.'
    }
  },
  {
    id: 3238,
    level: 3,
    hanzi: '课文',
    pinyin: 'kèwén',
    english: 'text of a lesson',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 2],
    strokes: 14,
    example: {
      hanzi: '我们来读一下课文。',
      pinyin: 'Wǒmen lái dú yíxià kèwén.',
      english: 'Let\'s read the lesson text.'
    }
  },
  {
    id: 3239,
    level: 3,
    hanzi: '空调',
    pinyin: 'kōngtiáo',
    english: 'air conditioner',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1, 2],
    strokes: 18,
    example: {
      hanzi: '太热了，开空调吧。',
      pinyin: 'Tài rè le, kāi kōngtiáo ba.',
      english: 'It\'s too hot; turn on the air conditioning.'
    }
  },
  {
    id: 3240,
    level: 3,
    hanzi: '哭',
    pinyin: 'kū',
    english: 'to cry, to weep',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 10,
    example: {
      hanzi: '孩子哭了。',
      pinyin: 'Háizi kū le.',
      english: 'The child is crying.'
    }
  },
  {
    id: 3241,
    level: 3,
    hanzi: '筷子',
    pinyin: 'kuàizi',
    english: 'chopsticks',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [4, 5],
    strokes: 16,
    example: {
      hanzi: '你会用筷子吗？',
      pinyin: 'Nǐ huì yòng kuàizi ma?',
      english: 'Can you use chopsticks?'
    }
  },
  {
    id: 3242,
    level: 3,
    hanzi: '矿泉水',
    pinyin: 'kuàngquánshuǐ',
    english: 'mineral water',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [4, 2, 3],
    strokes: 21,
    example: {
      hanzi: '给我一瓶矿泉水。',
      pinyin: 'Gěi wǒ yì píng kuàngquánshuǐ.',
      english: 'Give me a bottle of mineral water.'
    }
  },
  {
    id: 3243,
    level: 3,
    hanzi: '来自',
    pinyin: 'láizì',
    english: 'to come from',
    partOfSpeech: 'verb',
    category: 'Self & People',
    tones: [2, 4],
    strokes: 13,
    example: {
      hanzi: '我来自美国。',
      pinyin: 'Wǒ láizì Měiguó.',
      english: 'I come from the United States.'
    }
  },
  {
    id: 3244,
    level: 3,
    hanzi: '蓝',
    pinyin: 'lán',
    english: 'blue',
    partOfSpeech: 'adjective',
    category: 'Nature & Weather',
    tones: [2],
    strokes: 13,
    example: {
      hanzi: '今天的天很蓝。',
      pinyin: 'Jīntiān de tiān hěn lán.',
      english: 'The sky is very blue today.'
    }
  },
  {
    id: 3245,
    level: 3,
    hanzi: '老',
    pinyin: 'lǎo',
    english: 'old; (prefix used before surnames and family order)',
    partOfSpeech: 'adjective, prefix',
    category: 'Self & People',
    tones: [3],
    strokes: 6,
    example: {
      hanzi: '他是我的老朋友。',
      pinyin: 'Tā shì wǒ de lǎo péngyou.',
      english: 'He is my old friend.'
    }
  },
  {
    id: 3246,
    level: 3,
    hanzi: '老人',
    pinyin: 'lǎorén',
    english: 'old person, the elderly',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [3, 2],
    strokes: 8,
    example: {
      hanzi: '我们应该照顾老人。',
      pinyin: 'Wǒmen yīnggāi zhàogù lǎorén.',
      english: 'We should take care of the elderly.'
    }
  },
  {
    id: 3247,
    level: 3,
    hanzi: '离开',
    pinyin: 'líkāi',
    english: 'to leave, to depart',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [2, 1],
    strokes: 14,
    example: {
      hanzi: '他昨天离开了北京。',
      pinyin: 'Tā zuótiān líkāile Běijīng.',
      english: 'He left Beijing yesterday.'
    }
  },
  {
    id: 3248,
    level: 3,
    hanzi: '礼物',
    pinyin: 'lǐwù',
    english: 'gift, present',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [3, 4],
    strokes: 13,
    example: {
      hanzi: '这是给你的生日礼物。',
      pinyin: 'Zhè shì gěi nǐ de shēngrì lǐwù.',
      english: 'This is your birthday present.'
    }
  },
  {
    id: 3249,
    level: 3,
    hanzi: '历史',
    pinyin: 'lìshǐ',
    english: 'history',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 3],
    strokes: 9,
    example: {
      hanzi: '中国的历史很长。',
      pinyin: 'Zhōngguó de lìshǐ hěn cháng.',
      english: 'China has a very long history.'
    }
  },
  {
    id: 3250,
    level: 3,
    hanzi: '脸',
    pinyin: 'liǎn',
    english: 'face',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [3],
    strokes: 11,
    example: {
      hanzi: '他的脸红了。',
      pinyin: 'Tā de liǎn hóng le.',
      english: 'His face turned red.'
    }
  }
];
