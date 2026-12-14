import { HSKWord } from '../types';

// HSK 3.0 (2025 syllabus) words. Headword, pinyin and part of speech follow the
// official list; meanings and example sentences are original to HSK Pocket.
// See src/data/SOURCES.md.
export const hsk4WordsPart1: HSKWord[] = [
  {
    id: 4001,
    level: 4,
    hanzi: '啊',
    pinyin: 'ā',
    english: 'ah (exclamation of surprise or admiration)',
    partOfSpeech: 'interjection',
    category: 'Greetings & Polite',
    tones: [1],
    strokes: 10,
    example: {
      hanzi: '啊，这里的风景真美！',
      pinyin: 'Ā, zhèli de fēngjǐng zhēn měi!',
      english: 'Ah, the scenery here is so beautiful!'
    }
  },
  {
    id: 4002,
    level: 4,
    hanzi: '爱情',
    pinyin: 'àiqíng',
    english: 'love (romantic)',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 2],
    strokes: 21,
    example: {
      hanzi: '这是一个关于爱情的故事。',
      pinyin: 'Zhè shì yí gè guānyú àiqíng de gùshi.',
      english: 'This is a love story.'
    }
  },
  {
    id: 4003,
    level: 4,
    hanzi: '爱心',
    pinyin: 'àixīn',
    english: 'kindness, compassion',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 1],
    strokes: 14,
    example: {
      hanzi: '她是一个很有爱心的人。',
      pinyin: 'Tā shì yí gè hěn yǒu àixīn de rén.',
      english: 'She is a very caring person.'
    }
  },
  {
    id: 4004,
    level: 4,
    hanzi: '安检',
    pinyin: 'ānjiǎn',
    english: 'to do a security check; security check',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1, 3],
    strokes: 17,
    example: {
      hanzi: '坐飞机以前要先安检。',
      pinyin: 'Zuò fēijī yǐqián yào xiān ānjiǎn.',
      english: 'You have to go through security before flying.'
    }
  },
  {
    id: 4005,
    level: 4,
    hanzi: '安排',
    pinyin: 'ānpái',
    english: 'to arrange, to plan',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [1, 2],
    strokes: 17,
    example: {
      hanzi: '经理安排我去上海出差。',
      pinyin: 'Jīnglǐ ānpái wǒ qù Shànghǎi chūchāi.',
      english: 'The manager arranged for me to go to Shanghai on business.'
    }
  },
  {
    id: 4006,
    level: 4,
    hanzi: '按',
    pinyin: 'àn',
    english: 'to press; according to',
    partOfSpeech: 'verb, preposition',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 9,
    example: {
      hanzi: '请按一下这个按钮。',
      pinyin: 'Qǐng àn yíxià zhège ànniǔ.',
      english: 'Please press this button.'
    }
  },
  {
    id: 4007,
    level: 4,
    hanzi: '按时',
    pinyin: 'ànshí',
    english: 'on time',
    partOfSpeech: 'adverb',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 16,
    example: {
      hanzi: '请按时交作业。',
      pinyin: 'Qǐng ànshí jiāo zuòyè.',
      english: 'Please hand in your homework on time.'
    }
  },
  {
    id: 4008,
    level: 4,
    hanzi: '按照',
    pinyin: 'ànzhào',
    english: 'according to, in accordance with',
    partOfSpeech: 'preposition',
    category: 'Grammar & Core Words',
    tones: [4, 4],
    strokes: 22,
    example: {
      hanzi: '请按照老师说的做。',
      pinyin: 'Qǐng ànzhào lǎoshī shuō de zuò.',
      english: 'Please do as the teacher said.'
    }
  },
  {
    id: 4009,
    level: 4,
    hanzi: '白酒',
    pinyin: 'báijiǔ',
    english: 'baijiu (Chinese liquor)',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [2, 3],
    strokes: 15,
    example: {
      hanzi: '白酒很容易喝醉。',
      pinyin: 'Báijiǔ hěn róngyì hē zuì.',
      english: 'It\'s easy to get drunk on baijiu.'
    }
  },
  {
    id: 4010,
    level: 4,
    hanzi: '办公',
    pinyin: 'bàngōng',
    english: 'to work (in an office), to handle official business',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 1],
    strokes: 8,
    example: {
      hanzi: '经理正在办公，请等一下。',
      pinyin: 'Jīnglǐ zhèngzài bàngōng, qǐng děng yíxià.',
      english: 'The manager is working; please wait a moment.'
    }
  },
  {
    id: 4011,
    level: 4,
    hanzi: '办理',
    pinyin: 'bànlǐ',
    english: 'to handle, to go through (procedures)',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 3],
    strokes: 15,
    example: {
      hanzi: '我去银行办理一张银行卡。',
      pinyin: 'Wǒ qù yínháng bànlǐ yì zhāng yínhángkǎ.',
      english: 'I\'m going to the bank to get a bank card.'
    }
  },
  {
    id: 4012,
    level: 4,
    hanzi: '办事',
    pinyin: 'bànshì',
    english: 'to handle affairs, to get things done',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 4],
    strokes: 12,
    example: {
      hanzi: '他办事很认真。',
      pinyin: 'Tā bànshì hěn rènzhēn.',
      english: 'He is very conscientious in getting things done.'
    }
  },
  {
    id: 4013,
    level: 4,
    hanzi: '棒',
    pinyin: 'bàng',
    english: 'great, excellent (spoken); stick',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 12,
    example: {
      hanzi: '你说得真棒！',
      pinyin: 'Nǐ shuō de zhēn bàng!',
      english: 'You speak really well!'
    }
  },
  {
    id: 4014,
    level: 4,
    hanzi: '保护',
    pinyin: 'bǎohù',
    english: 'to protect',
    partOfSpeech: 'verb',
    category: 'Nature & Weather',
    tones: [3, 4],
    strokes: 16,
    example: {
      hanzi: '我们要保护环境。',
      pinyin: 'Wǒmen yào bǎohù huánjìng.',
      english: 'We must protect the environment.'
    }
  },
  {
    id: 4015,
    level: 4,
    hanzi: '保证',
    pinyin: 'bǎozhèng',
    english: 'to guarantee, to promise; guarantee',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 16,
    example: {
      hanzi: '我保证明天不迟到。',
      pinyin: 'Wǒ bǎozhèng míngtiān bù chídào.',
      english: 'I promise I won\'t be late tomorrow.'
    }
  },
  {
    id: 4016,
    level: 4,
    hanzi: '抱',
    pinyin: 'bào',
    english: 'to hug, to hold in one\'s arms',
    partOfSpeech: 'verb',
    category: 'Family & Friends',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '妈妈抱着孩子。',
      pinyin: 'Māma bàozhe háizi.',
      english: 'The mother is holding her child.'
    }
  },
  {
    id: 4017,
    level: 4,
    hanzi: '报考',
    pinyin: 'bàokǎo',
    english: 'to apply for an exam',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 3],
    strokes: 13,
    example: {
      hanzi: '他报考了北京大学。',
      pinyin: 'Tā bàokǎole Běijīng Dàxué.',
      english: 'He applied to sit the entrance exam for Peking University.'
    }
  },
  {
    id: 4018,
    level: 4,
    hanzi: '报名',
    pinyin: 'bàomíng',
    english: 'to sign up, to register',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 2],
    strokes: 13,
    example: {
      hanzi: '我已经报名参加比赛了。',
      pinyin: 'Wǒ yǐjīng bàomíng cānjiā bǐsài le.',
      english: 'I\'ve already signed up for the competition.'
    }
  },
  {
    id: 4019,
    level: 4,
    hanzi: '抱歉',
    pinyin: 'bàoqiàn',
    english: 'sorry, regretful',
    partOfSpeech: 'adjective',
    category: 'Greetings & Polite',
    tones: [4, 4],
    strokes: 22,
    example: {
      hanzi: '很抱歉，我来晚了。',
      pinyin: 'Hěn bàoqiàn, wǒ lái wǎn le.',
      english: 'I\'m very sorry I\'m late.'
    }
  },
  {
    id: 4020,
    level: 4,
    hanzi: '背',
    pinyin: 'bēi',
    english: 'to carry on one\'s back',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 9,
    example: {
      hanzi: '他背着一个大书包。',
      pinyin: 'Tā bēizhe yí gè dà shūbāo.',
      english: 'He is carrying a big schoolbag on his back.'
    }
  },
  {
    id: 4021,
    level: 4,
    hanzi: '背包',
    pinyin: 'bēibāo',
    english: 'backpack',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 1],
    strokes: 14,
    example: {
      hanzi: '我的背包里有水和吃的。',
      pinyin: 'Wǒ de bēibāo li yǒu shuǐ hé chī de.',
      english: 'There\'s water and food in my backpack.'
    }
  },
  {
    id: 4022,
    level: 4,
    hanzi: '北部',
    pinyin: 'běibù',
    english: 'northern part',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [3, 4],
    strokes: 15,
    example: {
      hanzi: '他住在城市的北部。',
      pinyin: 'Tā zhù zài chéngshì de běibù.',
      english: 'He lives in the northern part of the city.'
    }
  },
  {
    id: 4023,
    level: 4,
    hanzi: '倍',
    pinyin: 'bèi',
    english: 'times, -fold',
    partOfSpeech: 'classifier',
    category: 'Numbers & Shopping',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '这个房间是那个的两倍大。',
      pinyin: 'Zhège fángjiān shì nàge de liǎng bèi dà.',
      english: 'This room is twice as big as that one.'
    }
  },
  {
    id: 4024,
    level: 4,
    hanzi: '本科',
    pinyin: 'běnkē',
    english: 'undergraduate course, bachelor\'s degree',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [3, 1],
    strokes: 14,
    example: {
      hanzi: '我姐姐是本科毕业。',
      pinyin: 'Wǒ jiějie shì běnkē bìyè.',
      english: 'My older sister has a bachelor\'s degree.'
    }
  },
  {
    id: 4025,
    level: 4,
    hanzi: '本来',
    pinyin: 'běnlái',
    english: 'originally, at first; of course',
    partOfSpeech: 'adjective, adverb',
    category: 'Grammar & Core Words',
    tones: [3, 2],
    strokes: 12,
    example: {
      hanzi: '我本来想去，后来没时间了。',
      pinyin: 'Wǒ běnlái xiǎng qù, hòulái méi shíjiān le.',
      english: 'I originally wanted to go, but later I didn\'t have time.'
    }
  },
  {
    id: 4026,
    level: 4,
    hanzi: '笨',
    pinyin: 'bèn',
    english: 'stupid, clumsy',
    partOfSpeech: 'adjective',
    category: 'Self & People',
    tones: [4],
    strokes: 11,
    example: {
      hanzi: '我太笨了，又忘了带钥匙。',
      pinyin: 'Wǒ tài bèn le, yòu wàngle dài yàoshi.',
      english: 'I\'m so silly, I forgot my keys again.'
    }
  },
  {
    id: 4027,
    level: 4,
    hanzi: '鼻子',
    pinyin: 'bízi',
    english: 'nose',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [2, 5],
    strokes: 17,
    example: {
      hanzi: '我感冒了，鼻子不舒服。',
      pinyin: 'Wǒ gǎnmào le, bízi bù shūfu.',
      english: 'I have a cold and my nose feels bad.'
    }
  },
  {
    id: 4028,
    level: 4,
    hanzi: '笔试',
    pinyin: 'bǐshì',
    english: 'written exam',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [3, 4],
    strokes: 18,
    example: {
      hanzi: '明天上午是笔试，下午是口试。',
      pinyin: 'Míngtiān shàngwǔ shì bǐshì, xiàwǔ shì kǒushì.',
      english: 'Tomorrow morning is the written exam and the afternoon is the oral.'
    }
  },
  {
    id: 4029,
    level: 4,
    hanzi: '毕业',
    pinyin: 'bìyè',
    english: 'to graduate',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [4, 4],
    strokes: 11,
    example: {
      hanzi: '他去年大学毕业了。',
      pinyin: 'Tā qùnián dàxué bìyè le.',
      english: 'He graduated from university last year.'
    }
  },
  {
    id: 4030,
    level: 4,
    hanzi: '毕业生',
    pinyin: 'bìyèshēng',
    english: 'graduate (person)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [4, 4, 1],
    strokes: 16,
    example: {
      hanzi: '今年的毕业生找工作不容易。',
      pinyin: 'Jīnnián de bìyèshēng zhǎo gōngzuò bù róngyì.',
      english: 'It\'s not easy for this year\'s graduates to find jobs.'
    }
  },
  {
    id: 4031,
    level: 4,
    hanzi: '便于',
    pinyin: 'biànyú',
    english: 'to be easy to, to make it easy to',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 12,
    example: {
      hanzi: '这样写便于大家理解。',
      pinyin: 'Zhèyàng xiě biànyú dàjiā lǐjiě.',
      english: 'Writing it this way makes it easy for everyone to understand.'
    }
  },
  {
    id: 4032,
    level: 4,
    hanzi: '标准',
    pinyin: 'biāozhǔn',
    english: 'standard; standard (adj.)',
    partOfSpeech: 'noun, adjective',
    category: 'School & Learning',
    tones: [1, 3],
    strokes: 19,
    example: {
      hanzi: '他的普通话很标准。',
      pinyin: 'Tā de pǔtōnghuà hěn biāozhǔn.',
      english: 'His Mandarin is very standard.'
    }
  },
  {
    id: 4033,
    level: 4,
    hanzi: '表',
    pinyin: 'biǎo',
    english: 'form, table; watch',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [3],
    strokes: 8,
    example: {
      hanzi: '请填一下这张表。',
      pinyin: 'Qǐng tián yíxià zhè zhāng biǎo.',
      english: 'Please fill in this form.'
    }
  },
  {
    id: 4034,
    level: 4,
    hanzi: '表格',
    pinyin: 'biǎogé',
    english: 'form, table (to fill in)',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3, 2],
    strokes: 18,
    example: {
      hanzi: '请在表格里写上你的名字。',
      pinyin: 'Qǐng zài biǎogé li xiěshang nǐ de míngzi.',
      english: 'Please write your name in the form.'
    }
  },
  {
    id: 4035,
    level: 4,
    hanzi: '表示',
    pinyin: 'biǎoshì',
    english: 'to express, to show; to indicate',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 13,
    example: {
      hanzi: '他点头表示同意。',
      pinyin: 'Tā diǎntóu biǎoshì tóngyì.',
      english: 'He nodded to show he agreed.'
    }
  },
  {
    id: 4036,
    level: 4,
    hanzi: '表现',
    pinyin: 'biǎoxiàn',
    english: 'to behave, to perform; to show',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 16,
    example: {
      hanzi: '她在比赛中表现得很好。',
      pinyin: 'Tā zài bǐsài zhōng biǎoxiàn de hěn hǎo.',
      english: 'She performed very well in the competition.'
    }
  },
  {
    id: 4037,
    level: 4,
    hanzi: '表扬',
    pinyin: 'biǎoyáng',
    english: 'to praise',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [3, 2],
    strokes: 14,
    example: {
      hanzi: '老师表扬了他。',
      pinyin: 'Lǎoshī biǎoyángle tā.',
      english: 'The teacher praised him.'
    }
  },
  {
    id: 4038,
    level: 4,
    hanzi: '饼干',
    pinyin: 'bǐnggān',
    english: 'biscuit, cracker',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [3, 1],
    strokes: 12,
    example: {
      hanzi: '我早上吃了几块饼干。',
      pinyin: 'Wǒ zǎoshang chīle jǐ kuài bǐnggān.',
      english: 'I ate a few biscuits this morning.'
    }
  },
  {
    id: 4039,
    level: 4,
    hanzi: '并',
    pinyin: 'bìng',
    english: 'and, also; (used before a negative) not at all',
    partOfSpeech: 'verb, adverb, conjunction',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 6,
    example: {
      hanzi: '事情并不像你想的那么简单。',
      pinyin: 'Shìqing bìng bú xiàng nǐ xiǎng de nàme jiǎndān.',
      english: 'Things are not as simple as you think.'
    }
  },
  {
    id: 4040,
    level: 4,
    hanzi: '并且',
    pinyin: 'bìngqiě',
    english: 'and, besides',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 11,
    example: {
      hanzi: '他通过了考试，并且成绩很好。',
      pinyin: 'Tā tōngguòle kǎoshì, bìngqiě chéngjì hěn hǎo.',
      english: 'He passed the exam, and with good marks too.'
    }
  },
  {
    id: 4041,
    level: 4,
    hanzi: '播放',
    pinyin: 'bōfàng',
    english: 'to broadcast, to play (audio or video)',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 23,
    example: {
      hanzi: '电视里正在播放新闻。',
      pinyin: 'Diànshì li zhèngzài bōfàng xīnwén.',
      english: 'The news is on TV.'
    }
  },
  {
    id: 4042,
    level: 4,
    hanzi: '博士',
    pinyin: 'bóshì',
    english: 'doctor (PhD)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '她是一位博士。',
      pinyin: 'Tā shì yí wèi bóshì.',
      english: 'She has a PhD.'
    }
  },
  {
    id: 4043,
    level: 4,
    hanzi: '不必',
    pinyin: 'búbì',
    english: 'need not, not necessary',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 9,
    example: {
      hanzi: '你不必担心。',
      pinyin: 'Nǐ búbì dānxīn.',
      english: 'You don\'t need to worry.'
    }
  },
  {
    id: 4044,
    level: 4,
    hanzi: '不便',
    pinyin: 'búbiàn',
    english: 'inconvenient',
    partOfSpeech: 'adjective, verb',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 13,
    example: {
      hanzi: '现在说话不便，我一会儿给你打电话。',
      pinyin: 'Xiànzài shuōhuà búbiàn, wǒ yíhuìr gěi nǐ dǎ diànhuà.',
      english: 'It\'s not convenient to talk now; I\'ll call you in a bit.'
    }
  },
  {
    id: 4045,
    level: 4,
    hanzi: '不断',
    pinyin: 'búduàn',
    english: 'continuous; continuously',
    partOfSpeech: 'verb, adverb',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '他的汉语水平不断提高。',
      pinyin: 'Tā de Hànyǔ shuǐpíng búduàn tígāo.',
      english: 'His Chinese keeps improving.'
    }
  },
  {
    id: 4046,
    level: 4,
    hanzi: '不够',
    pinyin: 'búgòu',
    english: 'not enough',
    partOfSpeech: 'verb, adverb',
    category: 'Numbers & Shopping',
    tones: [2, 4],
    strokes: 15,
    example: {
      hanzi: '钱不够，我们少买一点儿吧。',
      pinyin: 'Qián búgòu, wǒmen shǎo mǎi yìdiǎnr ba.',
      english: 'We don\'t have enough money; let\'s buy a bit less.'
    }
  },
  {
    id: 4047,
    level: 4,
    hanzi: '不过',
    pinyin: 'búguò',
    english: 'but, however; only',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 10,
    example: {
      hanzi: '这件衣服很好看，不过有点儿贵。',
      pinyin: 'Zhè jiàn yīfu hěn hǎokàn, búguò yǒudiǎnr guì.',
      english: 'This piece of clothing looks nice, but it\'s a bit expensive.'
    }
  },
  {
    id: 4048,
    level: 4,
    hanzi: '不论',
    pinyin: 'búlùn',
    english: 'no matter (what, how, who)',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [2, 4],
    strokes: 10,
    example: {
      hanzi: '不论多忙，他每天都锻炼。',
      pinyin: 'Búlùn duō máng, tā měi tiān dōu duànliàn.',
      english: 'No matter how busy he is, he exercises every day.'
    }
  },
  {
    id: 4049,
    level: 4,
    hanzi: '步',
    pinyin: 'bù',
    english: 'step, pace',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 7,
    example: {
      hanzi: '往前走两步。',
      pinyin: 'Wǎng qián zǒu liǎng bù.',
      english: 'Take two steps forward.'
    }
  },
  {
    id: 4050,
    level: 4,
    hanzi: '部',
    pinyin: 'bù',
    english: 'part; department; (measure word for films, phones)',
    partOfSpeech: 'noun, classifier',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '这部电影很好看。',
      pinyin: 'Zhè bù diànyǐng hěn hǎokàn.',
      english: 'This film is very good.'
    }
  },
  {
    id: 4051,
    level: 4,
    hanzi: '不得不',
    pinyin: 'bùdébù',
    english: 'have to, cannot but',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4, 2, 4],
    strokes: 19,
    example: {
      hanzi: '下大雨了，我们不得不回家。',
      pinyin: 'Xià dà yǔ le, wǒmen bùdébù huí jiā.',
      english: 'It\'s pouring, so we have to go home.'
    }
  },
  {
    id: 4052,
    level: 4,
    hanzi: '部分',
    pinyin: 'bùfen',
    english: 'part, section',
    partOfSpeech: 'noun',
    category: 'Grammar & Core Words',
    tones: [4, 5],
    strokes: 14,
    example: {
      hanzi: '这本书的第一部分很有意思。',
      pinyin: 'Zhè běn shū de dì-yī bùfen hěn yǒu yìsi.',
      english: 'The first part of this book is very interesting.'
    }
  },
  {
    id: 4053,
    level: 4,
    hanzi: '不管',
    pinyin: 'bùguǎn',
    english: 'no matter, regardless of',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 18,
    example: {
      hanzi: '不管刮风下雨，他都去上班。',
      pinyin: 'Bùguǎn guā fēng xià yǔ, tā dōu qù shàngbān.',
      english: 'Rain or shine, he goes to work.'
    }
  },
  {
    id: 4054,
    level: 4,
    hanzi: '不光',
    pinyin: 'bùguāng',
    english: 'not only',
    partOfSpeech: 'adverb, conjunction',
    category: 'Grammar & Core Words',
    tones: [4, 1],
    strokes: 10,
    example: {
      hanzi: '不光我喜欢，我的朋友也喜欢。',
      pinyin: 'Bùguāng wǒ xǐhuan, wǒ de péngyou yě xǐhuan.',
      english: 'Not only do I like it, my friends do too.'
    }
  },
  {
    id: 4055,
    level: 4,
    hanzi: '不仅',
    pinyin: 'bùjǐn',
    english: 'not only',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 8,
    example: {
      hanzi: '他不仅会唱歌，还会跳舞。',
      pinyin: 'Tā bùjǐn huì chàng gē, hái huì tiàowǔ.',
      english: 'He can not only sing but also dance.'
    }
  },
  {
    id: 4056,
    level: 4,
    hanzi: '不满',
    pinyin: 'bùmǎn',
    english: 'dissatisfied',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [4, 3],
    strokes: 17,
    example: {
      hanzi: '顾客对服务很不满。',
      pinyin: 'Gùkè duì fúwù hěn bùmǎn.',
      english: 'The customer is very unhappy with the service.'
    }
  },
  {
    id: 4057,
    level: 4,
    hanzi: '部门',
    pinyin: 'bùmén',
    english: 'department',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 2],
    strokes: 13,
    example: {
      hanzi: '你在哪个部门工作？',
      pinyin: 'Nǐ zài nǎge bùmén gōngzuò?',
      english: 'Which department do you work in?'
    }
  },
  {
    id: 4058,
    level: 4,
    hanzi: '不如',
    pinyin: 'bùrú',
    english: 'to be not as good as',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 10,
    example: {
      hanzi: '坐公共汽车不如坐地铁快。',
      pinyin: 'Zuò gōnggòng qìchē bùrú zuò dìtiě kuài.',
      english: 'Taking the bus isn\'t as fast as taking the subway.'
    }
  },
  {
    id: 4059,
    level: 4,
    hanzi: '擦',
    pinyin: 'cā',
    english: 'to wipe, to rub',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1],
    strokes: 17,
    example: {
      hanzi: '请把桌子擦干净。',
      pinyin: 'Qǐng bǎ zhuōzi cā gānjìng.',
      english: 'Please wipe the table clean.'
    }
  },
  {
    id: 4060,
    level: 4,
    hanzi: '猜',
    pinyin: 'cāi',
    english: 'to guess',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 11,
    example: {
      hanzi: '你猜我买了什么？',
      pinyin: 'Nǐ cāi wǒ mǎile shénme?',
      english: 'Guess what I bought?'
    }
  },
  {
    id: 4061,
    level: 4,
    hanzi: '材料',
    pinyin: 'cáiliào',
    english: 'material; data, information',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [2, 4],
    strokes: 17,
    example: {
      hanzi: '开会以前请看一下这些材料。',
      pinyin: 'Kāihuì yǐqián qǐng kàn yíxià zhèxiē cáiliào.',
      english: 'Please look at these materials before the meeting.'
    }
  },
  {
    id: 4062,
    level: 4,
    hanzi: '参观',
    pinyin: 'cānguān',
    english: 'to visit (a place), to look around',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1, 1],
    strokes: 14,
    example: {
      hanzi: '我们去参观了博物馆。',
      pinyin: 'Wǒmen qù cānguānle bówùguǎn.',
      english: 'We went to visit the museum.'
    }
  },
  {
    id: 4063,
    level: 4,
    hanzi: '参赛',
    pinyin: 'cānsài',
    english: 'to take part in a competition',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 22,
    example: {
      hanzi: '这次比赛有一百多人参赛。',
      pinyin: 'Zhè cì bǐsài yǒu yìbǎi duō rén cānsài.',
      english: 'More than a hundred people are taking part in this competition.'
    }
  },
  {
    id: 4064,
    level: 4,
    hanzi: '餐厅',
    pinyin: 'cāntīng',
    english: 'restaurant, dining hall',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [1, 1],
    strokes: 20,
    example: {
      hanzi: '我们在学校的餐厅吃午饭。',
      pinyin: 'Wǒmen zài xuéxiào de cāntīng chī wǔfàn.',
      english: 'We eat lunch in the school dining hall.'
    }
  },
  {
    id: 4065,
    level: 4,
    hanzi: '操场',
    pinyin: 'cāochǎng',
    english: 'sports ground, playground',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 3],
    strokes: 22,
    example: {
      hanzi: '学生们在操场上跑步。',
      pinyin: 'Xuéshengmen zài cāochǎng shang pǎobù.',
      english: 'The students are running on the sports field.'
    }
  },
  {
    id: 4066,
    level: 4,
    hanzi: '厕所',
    pinyin: 'cèsuǒ',
    english: 'toilet, restroom',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [4, 3],
    strokes: 16,
    example: {
      hanzi: '请问厕所在哪儿？',
      pinyin: 'Qǐngwèn cèsuǒ zài nǎr?',
      english: 'Excuse me, where is the toilet?'
    }
  },
  {
    id: 4067,
    level: 4,
    hanzi: '查看',
    pinyin: 'chákàn',
    english: 'to look over, to examine',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [2, 4],
    strokes: 18,
    example: {
      hanzi: '请查看一下你的邮件。',
      pinyin: 'Qǐng chákàn yíxià nǐ de yóujiàn.',
      english: 'Please check your email.'
    }
  },
  {
    id: 4068,
    level: 4,
    hanzi: '茶叶',
    pinyin: 'cháyè',
    english: 'tea leaves',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [2, 4],
    strokes: 14,
    example: {
      hanzi: '这是今年的新茶叶。',
      pinyin: 'Zhè shì jīnnián de xīn cháyè.',
      english: 'These are this year\'s fresh tea leaves.'
    }
  },
  {
    id: 4069,
    level: 4,
    hanzi: '查找',
    pinyin: 'cházhǎo',
    english: 'to search for, to look up',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [2, 3],
    strokes: 16,
    example: {
      hanzi: '我在网上查找资料。',
      pinyin: 'Wǒ zài wǎng shang cházhǎo zīliào.',
      english: 'I\'m looking up information online.'
    }
  },
  {
    id: 4070,
    level: 4,
    hanzi: '差点儿',
    pinyin: 'chàdiǎnr',
    english: 'almost, nearly (something happened)',
    partOfSpeech: 'adjective, adverb',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 20,
    example: {
      hanzi: '我今天差点儿迟到。',
      pinyin: 'Wǒ jīntiān chàdiǎnr chídào.',
      english: 'I was almost late today.'
    }
  },
  {
    id: 4071,
    level: 4,
    hanzi: '产生',
    pinyin: 'chǎnshēng',
    english: 'to produce, to bring about',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 1],
    strokes: 11,
    example: {
      hanzi: '他对中文产生了兴趣。',
      pinyin: 'Tā duì Zhōngwén chǎnshēngle xìngqù.',
      english: 'He became interested in Chinese.'
    }
  },
  {
    id: 4072,
    level: 4,
    hanzi: '厂',
    pinyin: 'chǎng',
    english: 'factory',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3],
    strokes: 2,
    example: {
      hanzi: '他在一家汽车厂工作。',
      pinyin: 'Tā zài yì jiā qìchē chǎng gōngzuò.',
      english: 'He works at a car factory.'
    }
  },
  {
    id: 4073,
    level: 4,
    hanzi: '场',
    pinyin: 'chǎng',
    english: '(measure word for games, films, events)',
    partOfSpeech: 'classifier',
    category: 'Feelings & Actions',
    tones: [3],
    strokes: 6,
    example: {
      hanzi: '我们去看一场电影吧。',
      pinyin: 'Wǒmen qù kàn yì chǎng diànyǐng ba.',
      english: 'Let\'s go and see a film.'
    }
  },
  {
    id: 4074,
    level: 4,
    hanzi: '超过',
    pinyin: 'chāoguò',
    english: 'to exceed, to surpass',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [1, 4],
    strokes: 18,
    example: {
      hanzi: '今天的气温超过了三十五度。',
      pinyin: 'Jīntiān de qìwēn chāoguòle sānshíwǔ dù.',
      english: 'Today\'s temperature went over thirty-five degrees.'
    }
  },
  {
    id: 4075,
    level: 4,
    hanzi: '车速',
    pinyin: 'chēsù',
    english: 'vehicle speed',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 14,
    example: {
      hanzi: '在学校附近车速不能太快。',
      pinyin: 'Zài xuéxiào fùjìn chēsù bù néng tài kuài.',
      english: 'You can\'t drive too fast near a school.'
    }
  },
  {
    id: 4076,
    level: 4,
    hanzi: '车位',
    pinyin: 'chēwèi',
    english: 'parking space',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 11,
    example: {
      hanzi: '这里没有车位了。',
      pinyin: 'Zhèli méiyǒu chēwèi le.',
      english: 'There are no parking spaces left here.'
    }
  },
  {
    id: 4077,
    level: 4,
    hanzi: '城',
    pinyin: 'chéng',
    english: 'city, town; city wall',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [2],
    strokes: 9,
    example: {
      hanzi: '他每天进城上班。',
      pinyin: 'Tā měi tiān jìn chéng shàngbān.',
      english: 'He goes into town for work every day.'
    }
  },
  {
    id: 4078,
    level: 4,
    hanzi: '乘',
    pinyin: 'chéng',
    english: 'to ride, to take (transport); to multiply',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [2],
    strokes: 10,
    example: {
      hanzi: '我们乘飞机去北京。',
      pinyin: 'Wǒmen chéng fēijī qù Běijīng.',
      english: 'We are flying to Beijing.'
    }
  },
  {
    id: 4079,
    level: 4,
    hanzi: '成功',
    pinyin: 'chénggōng',
    english: 'to succeed; successful',
    partOfSpeech: 'verb, adjective',
    category: 'Feelings & Actions',
    tones: [2, 1],
    strokes: 11,
    example: {
      hanzi: '祝你成功！',
      pinyin: 'Zhù nǐ chénggōng!',
      english: 'I wish you success!'
    }
  },
  {
    id: 4080,
    level: 4,
    hanzi: '乘客',
    pinyin: 'chéngkè',
    english: 'passenger',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [2, 4],
    strokes: 19,
    example: {
      hanzi: '请各位乘客按时登机。',
      pinyin: 'Qǐng gèwèi chéngkè ànshí dēngjī.',
      english: 'All passengers, please board on time.'
    }
  },
  {
    id: 4081,
    level: 4,
    hanzi: '诚实',
    pinyin: 'chéngshí',
    english: 'honest',
    partOfSpeech: 'adjective',
    category: 'Self & People',
    tones: [2, 2],
    strokes: 16,
    example: {
      hanzi: '他是一个诚实的孩子。',
      pinyin: 'Tā shì yí gè chéngshí de háizi.',
      english: 'He is an honest child.'
    }
  },
  {
    id: 4082,
    level: 4,
    hanzi: '成为',
    pinyin: 'chéngwéi',
    english: 'to become',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2, 2],
    strokes: 10,
    example: {
      hanzi: '她成为了一名医生。',
      pinyin: 'Tā chéngwéile yì míng yīshēng.',
      english: 'She became a doctor.'
    }
  },
  {
    id: 4083,
    level: 4,
    hanzi: '乘坐',
    pinyin: 'chéngzuò',
    english: 'to ride, to take (transport)',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [2, 4],
    strokes: 17,
    example: {
      hanzi: '欢迎乘坐本次航班。',
      pinyin: 'Huānyíng chéngzuò běn cì hángbān.',
      english: 'Welcome aboard this flight.'
    }
  },
  {
    id: 4084,
    level: 4,
    hanzi: '吃惊',
    pinyin: 'chījīng',
    english: 'to be surprised, to be shocked',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 17,
    example: {
      hanzi: '听到这个消息，大家都很吃惊。',
      pinyin: 'Tīngdào zhège xiāoxi, dàjiā dōu hěn chījīng.',
      english: 'Everyone was shocked to hear the news.'
    }
  },
  {
    id: 4085,
    level: 4,
    hanzi: '迟',
    pinyin: 'chí',
    english: 'late',
    partOfSpeech: 'adjective',
    category: 'Time & Dates',
    tones: [2],
    strokes: 7,
    example: {
      hanzi: '对不起，我来迟了。',
      pinyin: 'Duìbuqǐ, wǒ lái chí le.',
      english: 'Sorry, I\'m late.'
    }
  },
  {
    id: 4086,
    level: 4,
    hanzi: '重',
    pinyin: 'chóng',
    english: 'again, once more',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2],
    strokes: 9,
    example: {
      hanzi: '这个字写错了，重写一遍。',
      pinyin: 'Zhège zì xiěcuò le, chóng xiě yí biàn.',
      english: 'This character is wrong; write it again.'
    }
  },
  {
    id: 4087,
    level: 4,
    hanzi: '重新',
    pinyin: 'chóngxīn',
    english: 'again, anew, afresh',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 1],
    strokes: 22,
    example: {
      hanzi: '电脑坏了，我只能重新写。',
      pinyin: 'Diànnǎo huài le, wǒ zhǐ néng chóngxīn xiě.',
      english: 'My computer broke, so I have to write it again.'
    }
  },
  {
    id: 4088,
    level: 4,
    hanzi: '出差',
    pinyin: 'chūchāi',
    english: 'to go on a business trip',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [1, 1],
    strokes: 14,
    example: {
      hanzi: '爸爸下周去广州出差。',
      pinyin: 'Bàba xià zhōu qù Guǎngzhōu chūchāi.',
      english: 'Dad is going to Guangzhou on business next week.'
    }
  },
  {
    id: 4089,
    level: 4,
    hanzi: '出口',
    pinyin: 'chūkǒu',
    english: 'exit',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 3],
    strokes: 8,
    example: {
      hanzi: '地铁站的出口在哪儿？',
      pinyin: 'Dìtiězhàn de chūkǒu zài nǎr?',
      english: 'Where is the subway station exit?'
    }
  },
  {
    id: 4090,
    level: 4,
    hanzi: '出现',
    pinyin: 'chūxiàn',
    english: 'to appear, to emerge',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '他突然出现在我面前。',
      pinyin: 'Tā tūrán chūxiàn zài wǒ miànqián.',
      english: 'He suddenly appeared in front of me.'
    }
  },
  {
    id: 4091,
    level: 4,
    hanzi: '出行',
    pinyin: 'chūxíng',
    english: 'to go on a trip, to travel',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1, 2],
    strokes: 11,
    example: {
      hanzi: '节假日出行的人很多。',
      pinyin: 'Jiéjiàrì chūxíng de rén hěn duō.',
      english: 'Lots of people travel during the holidays.'
    }
  },
  {
    id: 4092,
    level: 4,
    hanzi: '出租',
    pinyin: 'chūzū',
    english: 'to rent out',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [1, 1],
    strokes: 15,
    example: {
      hanzi: '这套房子出租吗？',
      pinyin: 'Zhè tào fángzi chūzū ma?',
      english: 'Is this flat for rent?'
    }
  },
  {
    id: 4093,
    level: 4,
    hanzi: '厨房',
    pinyin: 'chúfáng',
    english: 'kitchen',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [2, 2],
    strokes: 20,
    example: {
      hanzi: '妈妈在厨房做饭。',
      pinyin: 'Māma zài chúfáng zuò fàn.',
      english: 'Mom is cooking in the kitchen.'
    }
  },
  {
    id: 4094,
    level: 4,
    hanzi: '厨师',
    pinyin: 'chúshī',
    english: 'cook, chef',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [2, 1],
    strokes: 18,
    example: {
      hanzi: '这家饭馆的厨师很有名。',
      pinyin: 'Zhè jiā fànguǎn de chúshī hěn yǒumíng.',
      english: 'The chef at this restaurant is very famous.'
    }
  },
  {
    id: 4095,
    level: 4,
    hanzi: '窗',
    pinyin: 'chuāng',
    english: 'window',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1],
    strokes: 12,
    example: {
      hanzi: '窗外下着雪。',
      pinyin: 'Chuāng wài xiàzhe xuě.',
      english: 'It\'s snowing outside the window.'
    }
  },
  {
    id: 4096,
    level: 4,
    hanzi: '窗户',
    pinyin: 'chuānghu',
    english: 'window',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [1, 5],
    strokes: 16,
    example: {
      hanzi: '请把窗户打开。',
      pinyin: 'Qǐng bǎ chuānghu dǎkāi.',
      english: 'Please open the window.'
    }
  },
  {
    id: 4097,
    level: 4,
    hanzi: '吹',
    pinyin: 'chuī',
    english: 'to blow',
    partOfSpeech: 'verb',
    category: 'Nature & Weather',
    tones: [1],
    strokes: 7,
    example: {
      hanzi: '外面吹着大风。',
      pinyin: 'Wàimian chuīzhe dà fēng.',
      english: 'A strong wind is blowing outside.'
    }
  },
  {
    id: 4098,
    level: 4,
    hanzi: '词语',
    pinyin: 'cíyǔ',
    english: 'words and expressions',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 3],
    strokes: 16,
    example: {
      hanzi: '这课有很多新词语。',
      pinyin: 'Zhè kè yǒu hěn duō xīn cíyǔ.',
      english: 'This lesson has lots of new words.'
    }
  },
  {
    id: 4099,
    level: 4,
    hanzi: '此',
    pinyin: 'cǐ',
    english: 'this (formal)',
    partOfSpeech: 'pronoun',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 6,
    example: {
      hanzi: '此处不能停车。',
      pinyin: 'Cǐ chù bù néng tíngchē.',
      english: 'No parking here.'
    }
  },
  {
    id: 4100,
    level: 4,
    hanzi: '此次',
    pinyin: 'cǐ cì',
    english: 'this time (formal)',
    partOfSpeech: 'phrase',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 12,
    example: {
      hanzi: '此次会议很重要。',
      pinyin: 'Cǐ cì huìyì hěn zhòngyào.',
      english: 'This meeting is very important.'
    }
  },
  {
    id: 4101,
    level: 4,
    hanzi: '此外',
    pinyin: 'cǐwài',
    english: 'besides, in addition',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 11,
    example: {
      hanzi: '我会说汉语，此外还会说一点儿日语。',
      pinyin: 'Wǒ huì shuō Hànyǔ, cǐwài hái huì shuō yìdiǎnr Rìyǔ.',
      english: 'I speak Chinese, and besides that, a little Japanese.'
    }
  },
  {
    id: 4102,
    level: 4,
    hanzi: '从此',
    pinyin: 'cóngcǐ',
    english: 'from then on, since then',
    partOfSpeech: 'adverb',
    category: 'Time & Dates',
    tones: [2, 3],
    strokes: 10,
    example: {
      hanzi: '从此以后，他每天都锻炼。',
      pinyin: 'Cóngcǐ yǐhòu, tā měi tiān dōu duànliàn.',
      english: 'From then on, he exercised every day.'
    }
  },
  {
    id: 4103,
    level: 4,
    hanzi: '从来',
    pinyin: 'cónglái',
    english: 'always; (with a negative) never',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 2],
    strokes: 11,
    example: {
      hanzi: '我从来没去过上海。',
      pinyin: 'Wǒ cónglái méi qùguo Shànghǎi.',
      english: 'I have never been to Shanghai.'
    }
  },
  {
    id: 4104,
    level: 4,
    hanzi: '从中',
    pinyin: 'cóngzhōng',
    english: 'from it, therefrom',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [2, 1],
    strokes: 8,
    example: {
      hanzi: '他从中学到了很多。',
      pinyin: 'Tā cóngzhōng xuédàole hěn duō.',
      english: 'He learned a lot from it.'
    }
  },
  {
    id: 4105,
    level: 4,
    hanzi: '粗',
    pinyin: 'cū',
    english: 'thick, wide; rough',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [1],
    strokes: 11,
    example: {
      hanzi: '这棵树很粗。',
      pinyin: 'Zhè kē shù hěn cū.',
      english: 'This tree has a very thick trunk.'
    }
  },
  {
    id: 4106,
    level: 4,
    hanzi: '粗心',
    pinyin: 'cūxīn',
    english: 'careless',
    partOfSpeech: 'adjective',
    category: 'Self & People',
    tones: [1, 1],
    strokes: 15,
    example: {
      hanzi: '你太粗心了，又写错了。',
      pinyin: 'Nǐ tài cūxīn le, yòu xiěcuò le.',
      english: 'You\'re so careless; you wrote it wrong again.'
    }
  },
  {
    id: 4107,
    level: 4,
    hanzi: '村',
    pinyin: 'cūn',
    english: 'village',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1],
    strokes: 7,
    example: {
      hanzi: '他住在一个小村里。',
      pinyin: 'Tā zhù zài yí gè xiǎo cūn li.',
      english: 'He lives in a small village.'
    }
  },
  {
    id: 4108,
    level: 4,
    hanzi: '存',
    pinyin: 'cún',
    english: 'to deposit, to store, to save',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [2],
    strokes: 6,
    example: {
      hanzi: '我每个月都存一点儿钱。',
      pinyin: 'Wǒ měi gè yuè dōu cún yìdiǎnr qián.',
      english: 'I save a little money every month.'
    }
  },
  {
    id: 4109,
    level: 4,
    hanzi: '错过',
    pinyin: 'cuòguò',
    english: 'to miss (a chance, a train)',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 19,
    example: {
      hanzi: '快走，别错过了火车。',
      pinyin: 'Kuài zǒu, bié cuòguòle huǒchē.',
      english: 'Hurry, don\'t miss the train.'
    }
  },
  {
    id: 4110,
    level: 4,
    hanzi: '错误',
    pinyin: 'cuòwù',
    english: 'mistake, error; wrong',
    partOfSpeech: 'adjective, noun',
    category: 'School & Learning',
    tones: [4, 4],
    strokes: 22,
    example: {
      hanzi: '这个句子有一个错误。',
      pinyin: 'Zhège jùzi yǒu yí gè cuòwù.',
      english: 'There\'s a mistake in this sentence.'
    }
  },
  {
    id: 4111,
    level: 4,
    hanzi: '答应',
    pinyin: 'dāying',
    english: 'to agree, to promise',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 5],
    strokes: 19,
    example: {
      hanzi: '他答应明天来帮我。',
      pinyin: 'Tā dāying míngtiān lái bāng wǒ.',
      english: 'He promised to come and help me tomorrow.'
    }
  },
  {
    id: 4112,
    level: 4,
    hanzi: '答',
    pinyin: 'dá',
    english: 'to answer, to reply',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [2],
    strokes: 12,
    example: {
      hanzi: '这个问题我答不出来。',
      pinyin: 'Zhège wèntí wǒ dá bù chūlai.',
      english: 'I can\'t answer this question.'
    }
  },
  {
    id: 4113,
    level: 4,
    hanzi: '答案',
    pinyin: 'dá\'àn',
    english: 'answer (to a question)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 4],
    strokes: 22,
    example: {
      hanzi: '这道题的答案是什么？',
      pinyin: 'Zhè dào tí de dá\'àn shì shénme?',
      english: 'What\'s the answer to this question?'
    }
  },
  {
    id: 4114,
    level: 4,
    hanzi: '达到',
    pinyin: 'dádào',
    english: 'to reach, to achieve',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 14,
    example: {
      hanzi: '他的汉语已经达到了四级水平。',
      pinyin: 'Tā de Hànyǔ yǐjīng dádàole sì jí shuǐpíng.',
      english: 'His Chinese has already reached level four.'
    }
  },
  {
    id: 4115,
    level: 4,
    hanzi: '打招呼',
    pinyin: 'dǎ zhāohu',
    english: 'to greet, to say hello',
    partOfSpeech: 'phrase',
    category: 'Greetings & Polite',
    tones: [3, 1, 5],
    strokes: 21,
    example: {
      hanzi: '见到老师要打招呼。',
      pinyin: 'Jiàndào lǎoshī yào dǎ zhāohu.',
      english: 'You should say hello when you see your teacher.'
    }
  },
  {
    id: 4116,
    level: 4,
    hanzi: '打败',
    pinyin: 'dǎbài',
    english: 'to defeat, to beat',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 13,
    example: {
      hanzi: '我们打败了对手。',
      pinyin: 'Wǒmen dǎbàile duìshǒu.',
      english: 'We beat our opponents.'
    }
  },
  {
    id: 4117,
    level: 4,
    hanzi: '打工',
    pinyin: 'dǎgōng',
    english: 'to work a part-time or temporary job',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [3, 1],
    strokes: 8,
    example: {
      hanzi: '暑假我在饭馆打工。',
      pinyin: 'Shǔjià wǒ zài fànguǎn dǎgōng.',
      english: 'I work part-time at a restaurant during the summer holiday.'
    }
  },
  {
    id: 4118,
    level: 4,
    hanzi: '打扰',
    pinyin: 'dǎrǎo',
    english: 'to disturb, to bother',
    partOfSpeech: 'verb',
    category: 'Greetings & Polite',
    tones: [3, 3],
    strokes: 12,
    example: {
      hanzi: '对不起，打扰一下。',
      pinyin: 'Duìbuqǐ, dǎrǎo yíxià.',
      english: 'Sorry to bother you.'
    }
  },
  {
    id: 4119,
    level: 4,
    hanzi: '打印',
    pinyin: 'dǎyìn',
    english: 'to print',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [3, 4],
    strokes: 10,
    example: {
      hanzi: '请帮我打印这份材料。',
      pinyin: 'Qǐng bāng wǒ dǎyìn zhè fèn cáiliào.',
      english: 'Please print this document for me.'
    }
  },
  {
    id: 4120,
    level: 4,
    hanzi: '打印机',
    pinyin: 'dǎyìnjī',
    english: 'printer',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3, 4, 1],
    strokes: 16,
    example: {
      hanzi: '打印机没有纸了。',
      pinyin: 'Dǎyìnjī méiyǒu zhǐ le.',
      english: 'The printer is out of paper.'
    }
  },
  {
    id: 4121,
    level: 4,
    hanzi: '打折',
    pinyin: 'dǎzhé',
    english: 'to give a discount',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [3, 2],
    strokes: 12,
    example: {
      hanzi: '商店正在打折，衣服很便宜。',
      pinyin: 'Shāngdiàn zhèngzài dǎzhé, yīfu hěn piányi.',
      english: 'The shop is having a sale, so clothes are cheap.'
    }
  },
  {
    id: 4122,
    level: 4,
    hanzi: '打针',
    pinyin: 'dǎzhēn',
    english: 'to give or get an injection',
    partOfSpeech: 'verb',
    category: 'Hospital & Health',
    tones: [3, 1],
    strokes: 12,
    example: {
      hanzi: '孩子害怕打针。',
      pinyin: 'Háizi hàipà dǎzhēn.',
      english: 'The child is afraid of injections.'
    }
  },
  {
    id: 4123,
    level: 4,
    hanzi: '大巴',
    pinyin: 'dàbā',
    english: 'coach, large bus',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 1],
    strokes: 7,
    example: {
      hanzi: '我们坐大巴去机场。',
      pinyin: 'Wǒmen zuò dàbā qù jīchǎng.',
      english: 'We\'re taking a coach to the airport.'
    }
  },
  {
    id: 4124,
    level: 4,
    hanzi: '大大',
    pinyin: 'dàdà',
    english: 'greatly, enormously',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4, 4],
    strokes: 6,
    example: {
      hanzi: '新方法大大提高了速度。',
      pinyin: 'Xīn fāngfǎ dàdà tígāole sùdù.',
      english: 'The new method greatly increased the speed.'
    }
  },
  {
    id: 4125,
    level: 4,
    hanzi: '大夫',
    pinyin: 'dàifu',
    english: 'doctor (spoken)',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [4, 5],
    strokes: 7,
    example: {
      hanzi: '大夫，我头疼。',
      pinyin: 'Dàifu, wǒ tóuténg.',
      english: 'Doctor, I have a headache.'
    }
  },
  {
    id: 4126,
    level: 4,
    hanzi: '大量',
    pinyin: 'dàliàng',
    english: 'a large number of, a great quantity',
    partOfSpeech: 'adjective',
    category: 'Numbers & Shopping',
    tones: [4, 4],
    strokes: 15,
    example: {
      hanzi: '他每天要看大量的材料。',
      pinyin: 'Tā měi tiān yào kàn dàliàng de cáiliào.',
      english: 'He has to read a large amount of material every day.'
    }
  },
  {
    id: 4127,
    level: 4,
    hanzi: '大赛',
    pinyin: 'dàsài',
    english: 'big competition, contest',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 4],
    strokes: 17,
    example: {
      hanzi: '他在歌唱大赛中得了第一名。',
      pinyin: 'Tā zài gēchàng dàsài zhōng déle dì-yī míng.',
      english: 'He won first place in the singing contest.'
    }
  },
  {
    id: 4128,
    level: 4,
    hanzi: '大厅',
    pinyin: 'dàtīng',
    english: 'hall, lobby',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 1],
    strokes: 7,
    example: {
      hanzi: '我在宾馆大厅等你。',
      pinyin: 'Wǒ zài bīnguǎn dàtīng děng nǐ.',
      english: 'I\'ll wait for you in the hotel lobby.'
    }
  },
  {
    id: 4129,
    level: 4,
    hanzi: '大约',
    pinyin: 'dàyuē',
    english: 'about, approximately',
    partOfSpeech: 'adverb',
    category: 'Numbers & Shopping',
    tones: [4, 1],
    strokes: 9,
    example: {
      hanzi: '从这儿到机场大约要一个小时。',
      pinyin: 'Cóng zhèr dào jīchǎng dàyuē yào yí gè xiǎoshí.',
      english: 'It takes about an hour to get from here to the airport.'
    }
  },
  {
    id: 4130,
    level: 4,
    hanzi: '大自然',
    pinyin: 'dàzìrán',
    english: 'nature',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [4, 4, 2],
    strokes: 21,
    example: {
      hanzi: '我喜欢去山里感受大自然。',
      pinyin: 'Wǒ xǐhuan qù shān li gǎnshòu dàzìrán.',
      english: 'I like going to the mountains to enjoy nature.'
    }
  },
  {
    id: 4131,
    level: 4,
    hanzi: '待',
    pinyin: 'dāi',
    english: 'to stay',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1],
    strokes: 9,
    example: {
      hanzi: '周末我一直待在家里。',
      pinyin: 'Zhōumò wǒ yìzhí dāi zài jiā li.',
      english: 'I stayed at home all weekend.'
    }
  },
  {
    id: 4132,
    level: 4,
    hanzi: '戴',
    pinyin: 'dài',
    english: 'to wear (glasses, a hat, a watch)',
    partOfSpeech: 'verb',
    category: 'Home & Living',
    tones: [4],
    strokes: 17,
    example: {
      hanzi: '他戴着一顶帽子。',
      pinyin: 'Tā dàizhe yì dǐng màozi.',
      english: 'He is wearing a hat.'
    }
  },
  {
    id: 4133,
    level: 4,
    hanzi: '袋子',
    pinyin: 'dàizi',
    english: 'bag, sack',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [4, 5],
    strokes: 14,
    example: {
      hanzi: '给我一个袋子装东西。',
      pinyin: 'Gěi wǒ yí gè dàizi zhuāng dōngxi.',
      english: 'Give me a bag to put things in.'
    }
  },
  {
    id: 4134,
    level: 4,
    hanzi: '单位',
    pinyin: 'dānwèi',
    english: 'work unit, employer; unit (of measure)',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [1, 4],
    strokes: 15,
    example: {
      hanzi: '你在哪个单位工作？',
      pinyin: 'Nǐ zài nǎge dānwèi gōngzuò?',
      english: 'Where do you work?'
    }
  },
  {
    id: 4135,
    level: 4,
    hanzi: '当',
    pinyin: 'dāng',
    english: 'to serve as, to be; when, at (a time)',
    partOfSpeech: 'verb, preposition',
    category: 'Work & Society',
    tones: [1],
    strokes: 6,
    example: {
      hanzi: '他想当一名老师。',
      pinyin: 'Tā xiǎng dāng yì míng lǎoshī.',
      english: 'He wants to be a teacher.'
    }
  },
  {
    id: 4136,
    level: 4,
    hanzi: '当时',
    pinyin: 'dāngshí',
    english: 'at that time, then',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [1, 2],
    strokes: 13,
    example: {
      hanzi: '当时我还在上大学。',
      pinyin: 'Dāngshí wǒ hái zài shàng dàxué.',
      english: 'At that time I was still at university.'
    }
  },
  {
    id: 4137,
    level: 4,
    hanzi: '刀',
    pinyin: 'dāo',
    english: 'knife',
    partOfSpeech: 'noun',
    category: 'Food & Dining',
    tones: [1],
    strokes: 2,
    example: {
      hanzi: '小心，这把刀很快。',
      pinyin: 'Xiǎoxīn, zhè bǎ dāo hěn kuài.',
      english: 'Careful, this knife is very sharp.'
    }
  },
  {
    id: 4138,
    level: 4,
    hanzi: '导游',
    pinyin: 'dǎoyóu',
    english: 'tour guide; to guide a tour',
    partOfSpeech: 'verb, noun',
    category: 'Places & Transport',
    tones: [3, 2],
    strokes: 18,
    example: {
      hanzi: '导游带我们参观了长城。',
      pinyin: 'Dǎoyóu dài wǒmen cānguānle Chángchéng.',
      english: 'The guide showed us around the Great Wall.'
    }
  },
  {
    id: 4139,
    level: 4,
    hanzi: '倒',
    pinyin: 'dào',
    english: 'to pour; to go backwards; (adverb) actually, contrary to expectation',
    partOfSpeech: 'verb',
    category: 'Food & Dining',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我给你倒一杯茶。',
      pinyin: 'Wǒ gěi nǐ dào yì bēi chá.',
      english: 'Let me pour you a cup of tea.'
    }
  },
  {
    id: 4140,
    level: 4,
    hanzi: '道',
    pinyin: 'dào',
    english: 'road, way; (measure word for questions, dishes)',
    partOfSpeech: 'noun, classifier',
    category: 'School & Learning',
    tones: [4],
    strokes: 12,
    example: {
      hanzi: '这道题很难。',
      pinyin: 'Zhè dào tí hěn nán.',
      english: 'This question is very hard.'
    }
  },
  {
    id: 4141,
    level: 4,
    hanzi: '到底',
    pinyin: 'dàodǐ',
    english: 'after all, on earth',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 16,
    example: {
      hanzi: '你到底想去哪儿？',
      pinyin: 'Nǐ dàodǐ xiǎng qù nǎr?',
      english: 'Where on earth do you want to go?'
    }
  },
  {
    id: 4142,
    level: 4,
    hanzi: '到来',
    pinyin: 'dàolái',
    english: 'to arrive; arrival',
    partOfSpeech: 'verb',
    category: 'Time & Dates',
    tones: [4, 2],
    strokes: 15,
    example: {
      hanzi: '大家都在等待春节的到来。',
      pinyin: 'Dàjiā dōu zài děngdài Chūnjié de dàolái.',
      english: 'Everyone is waiting for the Spring Festival to arrive.'
    }
  },
  {
    id: 4143,
    level: 4,
    hanzi: '道路',
    pinyin: 'dàolù',
    english: 'road, path',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 25,
    example: {
      hanzi: '这条道路很宽。',
      pinyin: 'Zhè tiáo dàolù hěn kuān.',
      english: 'This road is very wide.'
    }
  },
  {
    id: 4144,
    level: 4,
    hanzi: '道歉',
    pinyin: 'dàoqiàn',
    english: 'to apologize',
    partOfSpeech: 'verb',
    category: 'Greetings & Polite',
    tones: [4, 4],
    strokes: 26,
    example: {
      hanzi: '你应该向他道歉。',
      pinyin: 'Nǐ yīnggāi xiàng tā dàoqiàn.',
      english: 'You should apologize to him.'
    }
  },
  {
    id: 4145,
    level: 4,
    hanzi: '得意',
    pinyin: 'déyì',
    english: 'pleased with oneself, proud',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [2, 4],
    strokes: 24,
    example: {
      hanzi: '考了第一名，他很得意。',
      pinyin: 'Kǎole dì-yī míng, tā hěn déyì.',
      english: 'He\'s very pleased with himself for coming first.'
    }
  },
  {
    id: 4146,
    level: 4,
    hanzi: '登机',
    pinyin: 'dēngjī',
    english: 'to board a plane',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [1, 1],
    strokes: 18,
    example: {
      hanzi: '我们几点登机？',
      pinyin: 'Wǒmen jǐ diǎn dēngjī?',
      english: 'What time do we board?'
    }
  },
  {
    id: 4147,
    level: 4,
    hanzi: '等',
    pinyin: 'děng',
    english: 'and so on, etc.',
    partOfSpeech: 'particle',
    category: 'Grammar & Core Words',
    tones: [3],
    strokes: 12,
    example: {
      hanzi: '我去过北京、上海、广州等城市。',
      pinyin: 'Wǒ qùguo Běijīng, Shànghǎi, Guǎngzhōu děng chéngshì.',
      english: 'I\'ve been to Beijing, Shanghai, Guangzhou and other cities.'
    }
  },
  {
    id: 4148,
    level: 4,
    hanzi: '等到',
    pinyin: 'děngdào',
    english: 'by the time, when',
    partOfSpeech: 'preposition',
    category: 'Time & Dates',
    tones: [3, 4],
    strokes: 20,
    example: {
      hanzi: '等到他来，饭都凉了。',
      pinyin: 'Děngdào tā lái, fàn dōu liáng le.',
      english: 'By the time he came, the food had gone cold.'
    }
  },
  {
    id: 4149,
    level: 4,
    hanzi: '低',
    pinyin: 'dī',
    english: 'low; to lower',
    partOfSpeech: 'adjective, verb',
    category: 'Grammar & Core Words',
    tones: [1],
    strokes: 7,
    example: {
      hanzi: '这张桌子太低了。',
      pinyin: 'Zhè zhāng zhuōzi tài dī le.',
      english: 'This table is too low.'
    }
  },
  {
    id: 4150,
    level: 4,
    hanzi: '低价',
    pinyin: 'dījià',
    english: 'low price',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '这家店低价卖衣服。',
      pinyin: 'Zhè jiā diàn dījià mài yīfu.',
      english: 'This shop sells clothes at low prices.'
    }
  },
  {
    id: 4151,
    level: 4,
    hanzi: '低温',
    pinyin: 'dīwēn',
    english: 'low temperature',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [1, 1],
    strokes: 19,
    example: {
      hanzi: '明天有大风和低温。',
      pinyin: 'Míngtiān yǒu dà fēng hé dīwēn.',
      english: 'Tomorrow will be windy and cold.'
    }
  },
  {
    id: 4152,
    level: 4,
    hanzi: '低于',
    pinyin: 'dīyú',
    english: 'to be lower than, to be below',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [1, 2],
    strokes: 10,
    example: {
      hanzi: '今天的气温低于零度。',
      pinyin: 'Jīntiān de qìwēn dīyú líng dù.',
      english: 'Today\'s temperature is below zero.'
    }
  },
  {
    id: 4153,
    level: 4,
    hanzi: '底',
    pinyin: 'dǐ',
    english: 'bottom; end (of a month, year)',
    partOfSpeech: 'noun',
    category: 'Time & Dates',
    tones: [3],
    strokes: 8,
    example: {
      hanzi: '我月底回国。',
      pinyin: 'Wǒ yuèdǐ huí guó.',
      english: 'I\'m going back to my country at the end of the month.'
    }
  },
  {
    id: 4154,
    level: 4,
    hanzi: '底下',
    pinyin: 'dǐxia',
    english: 'under, beneath',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [3, 5],
    strokes: 11,
    example: {
      hanzi: '猫在桌子底下睡觉。',
      pinyin: 'Māo zài zhuōzi dǐxia shuìjiào.',
      english: 'The cat is sleeping under the table.'
    }
  },
  {
    id: 4155,
    level: 4,
    hanzi: '地球',
    pinyin: 'dìqiú',
    english: 'the earth',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [4, 2],
    strokes: 17,
    example: {
      hanzi: '我们只有一个地球。',
      pinyin: 'Wǒmen zhǐ yǒu yí gè dìqiú.',
      english: 'We only have one Earth.'
    }
  },
  {
    id: 4156,
    level: 4,
    hanzi: '地址',
    pinyin: 'dìzhǐ',
    english: 'address',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 3],
    strokes: 13,
    example: {
      hanzi: '请告诉我你的地址。',
      pinyin: 'Qǐng gàosu wǒ nǐ de dìzhǐ.',
      english: 'Please tell me your address.'
    }
  },
  {
    id: 4157,
    level: 4,
    hanzi: '点名',
    pinyin: 'diǎnmíng',
    english: 'to call the roll, to take attendance',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [3, 2],
    strokes: 15,
    example: {
      hanzi: '老师每天上课都点名。',
      pinyin: 'Lǎoshī měi tiān shàngkè dōu diǎnmíng.',
      english: 'The teacher takes attendance at every class.'
    }
  },
  {
    id: 4158,
    level: 4,
    hanzi: '点头',
    pinyin: 'diǎntóu',
    english: 'to nod',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 2],
    strokes: 14,
    example: {
      hanzi: '他点头说："好的。"',
      pinyin: 'Tā diǎntóu shuō: "Hǎo de."',
      english: 'He nodded and said, "OK."'
    }
  },
  {
    id: 4159,
    level: 4,
    hanzi: '电动车',
    pinyin: 'diàndòngchē',
    english: 'electric bike, e-scooter',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4, 1],
    strokes: 15,
    example: {
      hanzi: '他骑电动车去上班。',
      pinyin: 'Tā qí diàndòngchē qù shàngbān.',
      english: 'He rides an e-bike to work.'
    }
  },
  {
    id: 4160,
    level: 4,
    hanzi: '电视剧',
    pinyin: 'diànshìjù',
    english: 'TV series, TV drama',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 4, 4],
    strokes: 23,
    example: {
      hanzi: '我最近在看一部电视剧。',
      pinyin: 'Wǒ zuìjìn zài kàn yí bù diànshìjù.',
      english: 'I\'ve been watching a TV series lately.'
    }
  },
  {
    id: 4161,
    level: 4,
    hanzi: '掉',
    pinyin: 'diào',
    english: 'to fall, to drop; to lose',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 11,
    example: {
      hanzi: '我的手机掉在地上了。',
      pinyin: 'Wǒ de shǒujī diào zài dì shang le.',
      english: 'My phone fell on the floor.'
    }
  },
  {
    id: 4162,
    level: 4,
    hanzi: '调查',
    pinyin: 'diàochá',
    english: 'to investigate, to survey; survey',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 2],
    strokes: 19,
    example: {
      hanzi: '我们做了一个调查。',
      pinyin: 'Wǒmen zuòle yí gè diàochá.',
      english: 'We did a survey.'
    }
  },
  {
    id: 4163,
    level: 4,
    hanzi: '订',
    pinyin: 'dìng',
    english: 'to book, to reserve; to order',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [4],
    strokes: 4,
    example: {
      hanzi: '我已经订好了酒店。',
      pinyin: 'Wǒ yǐjīng dìnghǎole jiǔdiàn.',
      english: 'I\'ve already booked the hotel.'
    }
  },
  {
    id: 4164,
    level: 4,
    hanzi: '定',
    pinyin: 'dìng',
    english: 'to decide, to fix, to set',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 8,
    example: {
      hanzi: '开会的时间定了吗？',
      pinyin: 'Kāihuì de shíjiān dìng le ma?',
      english: 'Has the meeting time been set?'
    }
  },
  {
    id: 4165,
    level: 4,
    hanzi: '东部',
    pinyin: 'dōngbù',
    english: 'eastern part',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 15,
    example: {
      hanzi: '他家在城市的东部。',
      pinyin: 'Tā jiā zài chéngshì de dōngbù.',
      english: 'His home is in the east of the city.'
    }
  },
  {
    id: 4166,
    level: 4,
    hanzi: '动车',
    pinyin: 'dòngchē',
    english: 'bullet train (D-series train)',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 1],
    strokes: 10,
    example: {
      hanzi: '坐动车去杭州很方便。',
      pinyin: 'Zuò dòngchē qù Hángzhōu hěn fāngbiàn.',
      english: 'Taking the bullet train to Hangzhou is very convenient.'
    }
  },
  {
    id: 4167,
    level: 4,
    hanzi: '动作',
    pinyin: 'dòngzuò',
    english: 'movement, action',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 4],
    strokes: 13,
    example: {
      hanzi: '这个动作有点儿难。',
      pinyin: 'Zhège dòngzuò yǒudiǎnr nán.',
      english: 'This movement is a bit difficult.'
    }
  },
  {
    id: 4168,
    level: 4,
    hanzi: '读者',
    pinyin: 'dúzhě',
    english: 'reader',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [2, 3],
    strokes: 18,
    example: {
      hanzi: '这本书很受读者欢迎。',
      pinyin: 'Zhè běn shū hěn shòu dúzhě huānyíng.',
      english: 'This book is very popular with readers.'
    }
  },
  {
    id: 4169,
    level: 4,
    hanzi: '堵车',
    pinyin: 'dǔchē',
    english: 'to be in a traffic jam',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [3, 1],
    strokes: 15,
    example: {
      hanzi: '早上上班的时候经常堵车。',
      pinyin: 'Zǎoshang shàngbān de shíhou jīngcháng dǔchē.',
      english: 'There are often traffic jams on the way to work in the morning.'
    }
  },
  {
    id: 4170,
    level: 4,
    hanzi: '度假',
    pinyin: 'dùjià',
    english: 'to go on holiday',
    partOfSpeech: 'verb',
    category: 'Time & Dates',
    tones: [4, 4],
    strokes: 20,
    example: {
      hanzi: '我们打算去海边度假。',
      pinyin: 'Wǒmen dǎsuàn qù hǎibiān dùjià.',
      english: 'We plan to go on holiday by the sea.'
    }
  },
  {
    id: 4171,
    level: 4,
    hanzi: '肚子',
    pinyin: 'dùzi',
    english: 'belly, stomach',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [4, 5],
    strokes: 10,
    example: {
      hanzi: '我肚子疼。',
      pinyin: 'Wǒ dùzi téng.',
      english: 'I have a stomach ache.'
    }
  },
  {
    id: 4172,
    level: 4,
    hanzi: '短信',
    pinyin: 'duǎnxìn',
    english: 'text message',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3, 4],
    strokes: 21,
    example: {
      hanzi: '到了以后给我发个短信。',
      pinyin: 'Dàole yǐhòu gěi wǒ fā gè duǎnxìn.',
      english: 'Send me a text when you arrive.'
    }
  },
  {
    id: 4173,
    level: 4,
    hanzi: '队',
    pinyin: 'duì',
    english: 'team; line, queue',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4],
    strokes: 4,
    example: {
      hanzi: '我们队赢了。',
      pinyin: 'Wǒmen duì yíng le.',
      english: 'Our team won.'
    }
  },
  {
    id: 4174,
    level: 4,
    hanzi: '对方',
    pinyin: 'duìfāng',
    english: 'the other side, the other party',
    partOfSpeech: 'noun',
    category: 'Self & People',
    tones: [4, 1],
    strokes: 9,
    example: {
      hanzi: '打电话的时候要听清楚对方说什么。',
      pinyin: 'Dǎ diànhuà de shíhou yào tīng qīngchu duìfāng shuō shénme.',
      english: 'On the phone, listen carefully to what the other person says.'
    }
  },
  {
    id: 4175,
    level: 4,
    hanzi: '对面',
    pinyin: 'duìmiàn',
    english: 'opposite, across the street',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 14,
    example: {
      hanzi: '银行就在超市对面。',
      pinyin: 'Yínháng jiù zài chāoshì duìmiàn.',
      english: 'The bank is right across from the supermarket.'
    }
  },
  {
    id: 4176,
    level: 4,
    hanzi: '对于',
    pinyin: 'duìyú',
    english: 'regarding, as for',
    partOfSpeech: 'preposition',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 8,
    example: {
      hanzi: '对于这个问题，你有什么看法？',
      pinyin: 'Duìyú zhège wèntí, nǐ yǒu shénme kànfǎ?',
      english: 'What\'s your view on this question?'
    }
  },
  {
    id: 4177,
    level: 4,
    hanzi: '队员',
    pinyin: 'duìyuán',
    english: 'team member',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 2],
    strokes: 11,
    example: {
      hanzi: '他是我们足球队的队员。',
      pinyin: 'Tā shì wǒmen zúqiú duì de duìyuán.',
      english: 'He is a member of our football team.'
    }
  },
  {
    id: 4178,
    level: 4,
    hanzi: '队长',
    pinyin: 'duìzhǎng',
    english: 'team captain, team leader',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [4, 3],
    strokes: 8,
    example: {
      hanzi: '大家都听队长的。',
      pinyin: 'Dàjiā dōu tīng duìzhǎng de.',
      english: 'Everyone listens to the captain.'
    }
  },
  {
    id: 4179,
    level: 4,
    hanzi: '顿',
    pinyin: 'dùn',
    english: '(measure word for meals)',
    partOfSpeech: 'classifier',
    category: 'Food & Dining',
    tones: [4],
    strokes: 10,
    example: {
      hanzi: '我请你吃一顿饭。',
      pinyin: 'Wǒ qǐng nǐ chī yí dùn fàn.',
      english: 'Let me treat you to a meal.'
    }
  },
  {
    id: 4180,
    level: 4,
    hanzi: '多么',
    pinyin: 'duōme',
    english: 'how (very), what (exclamatory)',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [1, 5],
    strokes: 9,
    example: {
      hanzi: '今天的天气多么好啊！',
      pinyin: 'Jīntiān de tiānqì duōme hǎo a!',
      english: 'What lovely weather today!'
    }
  },
  {
    id: 4181,
    level: 4,
    hanzi: '多数',
    pinyin: 'duōshù',
    english: 'majority, most',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [1, 4],
    strokes: 19,
    example: {
      hanzi: '多数人同意这个计划。',
      pinyin: 'Duōshù rén tóngyì zhège jìhuà.',
      english: 'Most people agree with this plan.'
    }
  },
  {
    id: 4182,
    level: 4,
    hanzi: '多样',
    pinyin: 'duōyàng',
    english: 'varied, diverse',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 16,
    example: {
      hanzi: '这里的菜品种很多样。',
      pinyin: 'Zhèli de cài pǐnzhǒng hěn duōyàng.',
      english: 'There\'s a wide variety of dishes here.'
    }
  },
  {
    id: 4183,
    level: 4,
    hanzi: '而',
    pinyin: 'ér',
    english: 'and; but (formal)',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [2],
    strokes: 6,
    example: {
      hanzi: '他的话简单而清楚。',
      pinyin: 'Tā de huà jiǎndān ér qīngchu.',
      english: 'What he said was simple and clear.'
    }
  },
  {
    id: 4184,
    level: 4,
    hanzi: '儿童',
    pinyin: 'értóng',
    english: 'child, children',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [2, 2],
    strokes: 14,
    example: {
      hanzi: '六月一日是儿童节。',
      pinyin: 'Liù yuè yī rì shì Értóng Jié.',
      english: 'June 1st is Children\'s Day.'
    }
  },
  {
    id: 4185,
    level: 4,
    hanzi: '发出',
    pinyin: 'fāchū',
    english: 'to send out, to give out (a sound)',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 10,
    example: {
      hanzi: '手机发出了奇怪的声音。',
      pinyin: 'Shǒujī fāchūle qíguài de shēngyīn.',
      english: 'The phone made a strange sound.'
    }
  },
  {
    id: 4186,
    level: 4,
    hanzi: '发送',
    pinyin: 'fāsòng',
    english: 'to send (a message, file)',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [1, 4],
    strokes: 14,
    example: {
      hanzi: '我把照片发送给你了。',
      pinyin: 'Wǒ bǎ zhàopiàn fāsòng gěi nǐ le.',
      english: 'I\'ve sent you the photos.'
    }
  },
  {
    id: 4187,
    level: 4,
    hanzi: '法',
    pinyin: 'fǎ',
    english: 'law; method, way',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3],
    strokes: 8,
    example: {
      hanzi: '我们要遵守国家的法。',
      pinyin: 'Wǒmen yào zūnshǒu guójiā de fǎ.',
      english: 'We must obey the country\'s laws.'
    }
  },
  {
    id: 4188,
    level: 4,
    hanzi: '法律',
    pinyin: 'fǎlǜ',
    english: 'law',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [3, 4],
    strokes: 17,
    example: {
      hanzi: '他在大学学法律。',
      pinyin: 'Tā zài dàxué xué fǎlǜ.',
      english: 'He studies law at university.'
    }
  },
  {
    id: 4189,
    level: 4,
    hanzi: '翻译',
    pinyin: 'fānyì',
    english: 'to translate; translator, translation',
    partOfSpeech: 'verb, noun',
    category: 'School & Learning',
    tones: [1, 4],
    strokes: 25,
    example: {
      hanzi: '你能帮我翻译这句话吗？',
      pinyin: 'Nǐ néng bāng wǒ fānyì zhè jù huà ma?',
      english: 'Can you help me translate this sentence?'
    }
  },
  {
    id: 4190,
    level: 4,
    hanzi: '烦',
    pinyin: 'fán',
    english: 'annoyed, fed up; to bother',
    partOfSpeech: 'adjective, verb',
    category: 'Feelings & Actions',
    tones: [2],
    strokes: 10,
    example: {
      hanzi: '别烦我，我在学习。',
      pinyin: 'Bié fán wǒ, wǒ zài xuéxí.',
      english: 'Don\'t bother me, I\'m studying.'
    }
  },
  {
    id: 4191,
    level: 4,
    hanzi: '烦恼',
    pinyin: 'fánnǎo',
    english: 'worried, troubled; worry',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [2, 3],
    strokes: 19,
    example: {
      hanzi: '他最近有很多烦恼。',
      pinyin: 'Tā zuìjìn yǒu hěn duō fánnǎo.',
      english: 'He has a lot of worries lately.'
    }
  },
  {
    id: 4192,
    level: 4,
    hanzi: '反对',
    pinyin: 'fǎnduì',
    english: 'to oppose, to be against',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 9,
    example: {
      hanzi: '爸爸反对我一个人去旅行。',
      pinyin: 'Bàba fǎnduì wǒ yí gè rén qù lǚxíng.',
      english: 'Dad is against me travelling alone.'
    }
  },
  {
    id: 4193,
    level: 4,
    hanzi: '方面',
    pinyin: 'fāngmiàn',
    english: 'aspect, side, respect',
    partOfSpeech: 'noun',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 13,
    example: {
      hanzi: '在学习方面，他很努力。',
      pinyin: 'Zài xuéxí fāngmiàn, tā hěn nǔlì.',
      english: 'When it comes to studying, he works very hard.'
    }
  },
  {
    id: 4194,
    level: 4,
    hanzi: '方式',
    pinyin: 'fāngshì',
    english: 'way, manner, method',
    partOfSpeech: 'noun',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 10,
    example: {
      hanzi: '每个人的生活方式不一样。',
      pinyin: 'Měi gè rén de shēnghuó fāngshì bù yíyàng.',
      english: 'Everyone\'s way of life is different.'
    }
  },
  {
    id: 4195,
    level: 4,
    hanzi: '房东',
    pinyin: 'fángdōng',
    english: 'landlord',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [2, 1],
    strokes: 13,
    example: {
      hanzi: '房东人很好。',
      pinyin: 'Fángdōng rén hěn hǎo.',
      english: 'The landlord is very nice.'
    }
  },
  {
    id: 4196,
    level: 4,
    hanzi: '房租',
    pinyin: 'fángzū',
    english: 'rent (for housing)',
    partOfSpeech: 'noun',
    category: 'Home & Living',
    tones: [2, 1],
    strokes: 18,
    example: {
      hanzi: '这里的房租太贵了。',
      pinyin: 'Zhèli de fángzū tài guì le.',
      english: 'The rent here is too expensive.'
    }
  },
  {
    id: 4197,
    level: 4,
    hanzi: '放弃',
    pinyin: 'fàngqì',
    english: 'to give up',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4, 4],
    strokes: 15,
    example: {
      hanzi: '不要放弃，再试一次。',
      pinyin: 'Búyào fàngqì, zài shì yí cì.',
      english: 'Don\'t give up; try once more.'
    }
  },
  {
    id: 4198,
    level: 4,
    hanzi: '放松',
    pinyin: 'fàngsōng',
    english: 'to relax',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [4, 1],
    strokes: 16,
    example: {
      hanzi: '周末好好放松一下。',
      pinyin: 'Zhōumò hǎohǎo fàngsōng yíxià.',
      english: 'Relax properly this weekend.'
    }
  },
  {
    id: 4199,
    level: 4,
    hanzi: '费',
    pinyin: 'fèi',
    english: 'fee, expense; to cost, to use up',
    partOfSpeech: 'noun, verb',
    category: 'Numbers & Shopping',
    tones: [4],
    strokes: 9,
    example: {
      hanzi: '学费是多少？',
      pinyin: 'Xuéfèi shì duōshao?',
      english: 'How much are the tuition fees?'
    }
  },
  {
    id: 4200,
    level: 4,
    hanzi: '费用',
    pinyin: 'fèiyong',
    english: 'cost, expenses',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [4, 5],
    strokes: 14,
    example: {
      hanzi: '这次旅行的费用是多少？',
      pinyin: 'Zhè cì lǚxíng de fèiyong shì duōshao?',
      english: 'How much does this trip cost?'
    }
  },
  {
    id: 4201,
    level: 4,
    hanzi: '分数',
    pinyin: 'fēnshù',
    english: 'score, mark',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 4],
    strokes: 17,
    example: {
      hanzi: '这次考试你的分数是多少？',
      pinyin: 'Zhè cì kǎoshì nǐ de fēnshù shì duōshao?',
      english: 'What score did you get on this exam?'
    }
  },
  {
    id: 4202,
    level: 4,
    hanzi: '分为',
    pinyin: 'fēnwéi',
    english: 'to divide into',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [1, 2],
    strokes: 8,
    example: {
      hanzi: '这本书分为三个部分。',
      pinyin: 'Zhè běn shū fēnwéi sān gè bùfen.',
      english: 'This book is divided into three parts.'
    }
  },
  {
    id: 4203,
    level: 4,
    hanzi: '份',
    pinyin: 'fèn',
    english: 'portion, share; (measure word for documents, newspapers, meals)',
    partOfSpeech: 'classifier',
    category: 'Food & Dining',
    tones: [4],
    strokes: 6,
    example: {
      hanzi: '我要一份炒饭。',
      pinyin: 'Wǒ yào yí fèn chǎofàn.',
      english: 'I\'d like a portion of fried rice.'
    }
  },
  {
    id: 4204,
    level: 4,
    hanzi: '丰富',
    pinyin: 'fēngfù',
    english: 'rich, abundant',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [1, 4],
    strokes: 16,
    example: {
      hanzi: '他的经验很丰富。',
      pinyin: 'Tā de jīngyàn hěn fēngfù.',
      english: 'He is very experienced.'
    }
  },
  {
    id: 4205,
    level: 4,
    hanzi: '风景',
    pinyin: 'fēngjǐng',
    english: 'scenery, landscape',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [1, 3],
    strokes: 16,
    example: {
      hanzi: '这里的风景太美了！',
      pinyin: 'Zhèli de fēngjǐng tài měi le!',
      english: 'The scenery here is so beautiful!'
    }
  },
  {
    id: 4206,
    level: 4,
    hanzi: '否则',
    pinyin: 'fǒuzé',
    english: 'otherwise, or else',
    partOfSpeech: 'conjunction',
    category: 'Grammar & Core Words',
    tones: [3, 2],
    strokes: 13,
    example: {
      hanzi: '快点儿走，否则就迟到了。',
      pinyin: 'Kuài diǎnr zǒu, fǒuzé jiù chídào le.',
      english: 'Hurry up, or we\'ll be late.'
    }
  },
  {
    id: 4207,
    level: 4,
    hanzi: '幅',
    pinyin: 'fú',
    english: '(measure word for paintings, pictures)',
    partOfSpeech: 'classifier',
    category: 'Feelings & Actions',
    tones: [2],
    strokes: 12,
    example: {
      hanzi: '墙上挂着一幅画。',
      pinyin: 'Qiáng shang guàzhe yì fú huà.',
      english: 'There\'s a painting hanging on the wall.'
    }
  },
  {
    id: 4208,
    level: 4,
    hanzi: '符合',
    pinyin: 'fúhé',
    english: 'to accord with, to conform to',
    partOfSpeech: 'verb',
    category: 'Grammar & Core Words',
    tones: [2, 2],
    strokes: 17,
    example: {
      hanzi: '这个答案不符合要求。',
      pinyin: 'Zhège dá\'àn bù fúhé yāoqiú.',
      english: 'This answer doesn\'t meet the requirements.'
    }
  },
  {
    id: 4209,
    level: 4,
    hanzi: '付',
    pinyin: 'fù',
    english: 'to pay',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [4],
    strokes: 5,
    example: {
      hanzi: '我用手机付钱。',
      pinyin: 'Wǒ yòng shǒujī fù qián.',
      english: 'I pay with my phone.'
    }
  },
  {
    id: 4210,
    level: 4,
    hanzi: '父母',
    pinyin: 'fùmǔ',
    english: 'parents, father and mother',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 3],
    strokes: 9,
    example: {
      hanzi: '我的父母都是老师。',
      pinyin: 'Wǒ de fùmǔ dōu shì lǎoshī.',
      english: 'Both my parents are teachers.'
    }
  },
  {
    id: 4211,
    level: 4,
    hanzi: '父女',
    pinyin: 'fùnǚ',
    english: 'father and daughter',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 3],
    strokes: 7,
    example: {
      hanzi: '他们父女俩关系很好。',
      pinyin: 'Tāmen fùnǚ liǎ guānxì hěn hǎo.',
      english: 'The father and daughter get along very well.'
    }
  },
  {
    id: 4212,
    level: 4,
    hanzi: '父亲',
    pinyin: 'fùqīn',
    english: 'father',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 1],
    strokes: 13,
    example: {
      hanzi: '我父亲今年五十岁。',
      pinyin: 'Wǒ fùqīn jīnnián wǔshí suì.',
      english: 'My father is fifty this year.'
    }
  },
  {
    id: 4213,
    level: 4,
    hanzi: '复印',
    pinyin: 'fùyìn',
    english: 'to photocopy',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 4],
    strokes: 14,
    example: {
      hanzi: '请帮我复印一下护照。',
      pinyin: 'Qǐng bāng wǒ fùyìn yíxià hùzhào.',
      english: 'Please photocopy my passport for me.'
    }
  },
  {
    id: 4214,
    level: 4,
    hanzi: '复杂',
    pinyin: 'fùzá',
    english: 'complicated, complex',
    partOfSpeech: 'adjective',
    category: 'Grammar & Core Words',
    tones: [4, 2],
    strokes: 15,
    example: {
      hanzi: '这个问题很复杂。',
      pinyin: 'Zhège wèntí hěn fùzá.',
      english: 'This problem is very complicated.'
    }
  },
  {
    id: 4215,
    level: 4,
    hanzi: '负责',
    pinyin: 'fùzé',
    english: 'to be in charge of; responsible, conscientious',
    partOfSpeech: 'verb, adjective',
    category: 'Work & Society',
    tones: [4, 2],
    strokes: 14,
    example: {
      hanzi: '这件事由我负责。',
      pinyin: 'Zhè jiàn shì yóu wǒ fùzé.',
      english: 'I\'m in charge of this matter.'
    }
  },
  {
    id: 4216,
    level: 4,
    hanzi: '负责人',
    pinyin: 'fùzérén',
    english: 'person in charge',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [4, 2, 2],
    strokes: 16,
    example: {
      hanzi: '请问这里的负责人是谁？',
      pinyin: 'Qǐngwèn zhèli de fùzérén shì shéi?',
      english: 'Excuse me, who is in charge here?'
    }
  },
  {
    id: 4217,
    level: 4,
    hanzi: '父子',
    pinyin: 'fùzǐ',
    english: 'father and son',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [4, 3],
    strokes: 7,
    example: {
      hanzi: '他们父子俩长得很像。',
      pinyin: 'Tāmen fùzǐ liǎ zhǎng de hěn xiàng.',
      english: 'The father and son look very alike.'
    }
  },
  {
    id: 4218,
    level: 4,
    hanzi: '改',
    pinyin: 'gǎi',
    english: 'to change, to correct',
    partOfSpeech: 'verb',
    category: 'School & Learning',
    tones: [3],
    strokes: 7,
    example: {
      hanzi: '老师帮我改作业。',
      pinyin: 'Lǎoshī bāng wǒ gǎi zuòyè.',
      english: 'The teacher corrected my homework.'
    }
  },
  {
    id: 4219,
    level: 4,
    hanzi: '改变',
    pinyin: 'gǎibiàn',
    english: 'to change, to transform',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 15,
    example: {
      hanzi: '他改变了主意。',
      pinyin: 'Tā gǎibiànle zhǔyi.',
      english: 'He changed his mind.'
    }
  },
  {
    id: 4220,
    level: 4,
    hanzi: '干',
    pinyin: 'gān',
    english: 'dry',
    partOfSpeech: 'adjective',
    category: 'Nature & Weather',
    tones: [1],
    strokes: 3,
    example: {
      hanzi: '这里的天气很干。',
      pinyin: 'Zhèli de tiānqì hěn gān.',
      english: 'The weather here is very dry.'
    }
  },
  {
    id: 4221,
    level: 4,
    hanzi: '干杯',
    pinyin: 'gānbēi',
    english: 'to drink a toast; cheers!',
    partOfSpeech: 'verb',
    category: 'Food & Dining',
    tones: [1, 1],
    strokes: 11,
    example: {
      hanzi: '为我们的友谊干杯！',
      pinyin: 'Wèi wǒmen de yǒuyì gānbēi!',
      english: 'Cheers to our friendship!'
    }
  },
  {
    id: 4222,
    level: 4,
    hanzi: '赶',
    pinyin: 'gǎn',
    english: 'to rush, to hurry; to catch (a train)',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [3],
    strokes: 10,
    example: {
      hanzi: '我得赶八点的火车。',
      pinyin: 'Wǒ děi gǎn bā diǎn de huǒchē.',
      english: 'I have to catch the eight o\'clock train.'
    }
  },
  {
    id: 4223,
    level: 4,
    hanzi: '敢',
    pinyin: 'gǎn',
    english: 'to dare',
    partOfSpeech: 'verb',
    category: 'Feelings & Actions',
    tones: [3],
    strokes: 11,
    example: {
      hanzi: '我不敢一个人走夜路。',
      pinyin: 'Wǒ bù gǎn yí gè rén zǒu yè lù.',
      english: 'I don\'t dare walk alone at night.'
    }
  },
  {
    id: 4224,
    level: 4,
    hanzi: '感',
    pinyin: 'gǎn',
    english: 'sense, feeling (suffix, e.g. 幸福感)',
    partOfSpeech: 'suffix',
    category: 'Feelings & Actions',
    tones: [3],
    strokes: 13,
    example: {
      hanzi: '这件衣服很有设计感。',
      pinyin: 'Zhè jiàn yīfu hěn yǒu shèjìgǎn.',
      english: 'This piece of clothing has a real sense of design.'
    }
  },
  {
    id: 4225,
    level: 4,
    hanzi: '感动',
    pinyin: 'gǎndòng',
    english: 'moved, touched; to move (someone)',
    partOfSpeech: 'adjective, verb',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 19,
    example: {
      hanzi: '这个故事很感动人。',
      pinyin: 'Zhège gùshi hěn gǎndòng rén.',
      english: 'This story is very moving.'
    }
  },
  {
    id: 4226,
    level: 4,
    hanzi: '赶紧',
    pinyin: 'gǎnjǐn',
    english: 'hurriedly, quickly',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [3, 3],
    strokes: 20,
    example: {
      hanzi: '下雨了，赶紧回家吧。',
      pinyin: 'Xià yǔ le, gǎnjǐn huí jiā ba.',
      english: 'It\'s raining; hurry home.'
    }
  },
  {
    id: 4227,
    level: 4,
    hanzi: '感觉',
    pinyin: 'gǎnjué',
    english: 'feeling; to feel',
    partOfSpeech: 'noun, verb',
    category: 'Feelings & Actions',
    tones: [3, 2],
    strokes: 22,
    example: {
      hanzi: '我感觉有点儿冷。',
      pinyin: 'Wǒ gǎnjué yǒudiǎnr lěng.',
      english: 'I feel a bit cold.'
    }
  },
  {
    id: 4228,
    level: 4,
    hanzi: '赶快',
    pinyin: 'gǎnkuài',
    english: 'quickly, at once',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [3, 4],
    strokes: 17,
    example: {
      hanzi: '赶快上车，车要开了。',
      pinyin: 'Gǎnkuài shàng chē, chē yào kāi le.',
      english: 'Get on quickly, the bus is about to leave.'
    }
  },
  {
    id: 4229,
    level: 4,
    hanzi: '感情',
    pinyin: 'gǎnqíng',
    english: 'emotion, feeling; affection',
    partOfSpeech: 'noun',
    category: 'Family & Friends',
    tones: [3, 2],
    strokes: 24,
    example: {
      hanzi: '他们俩的感情很好。',
      pinyin: 'Tāmen liǎ de gǎnqíng hěn hǎo.',
      english: 'The two of them have a close relationship.'
    }
  },
  {
    id: 4230,
    level: 4,
    hanzi: '感人',
    pinyin: 'gǎnrén',
    english: 'touching, moving',
    partOfSpeech: 'adjective',
    category: 'Feelings & Actions',
    tones: [3, 2],
    strokes: 15,
    example: {
      hanzi: '这是一部很感人的电影。',
      pinyin: 'Zhè shì yí bù hěn gǎnrén de diànyǐng.',
      english: 'This is a very moving film.'
    }
  },
  {
    id: 4231,
    level: 4,
    hanzi: '赶上',
    pinyin: 'gǎnshàng',
    english: 'to catch up with; to catch (a bus)',
    partOfSpeech: 'verb',
    category: 'Places & Transport',
    tones: [3, 4],
    strokes: 13,
    example: {
      hanzi: '我们终于赶上了最后一班车。',
      pinyin: 'Wǒmen zhōngyú gǎnshàngle zuìhòu yì bān chē.',
      english: 'We finally caught the last bus.'
    }
  },
  {
    id: 4232,
    level: 4,
    hanzi: '感受',
    pinyin: 'gǎnshòu',
    english: 'to feel, to experience; feeling',
    partOfSpeech: 'verb, noun',
    category: 'Feelings & Actions',
    tones: [3, 4],
    strokes: 21,
    example: {
      hanzi: '我想去中国感受一下那里的文化。',
      pinyin: 'Wǒ xiǎng qù Zhōngguó gǎnshòu yíxià nàli de wénhuà.',
      english: 'I want to go to China and experience the culture there.'
    }
  },
  {
    id: 4233,
    level: 4,
    hanzi: '感谢',
    pinyin: 'gǎnxiè',
    english: 'to thank; thanks',
    partOfSpeech: 'verb',
    category: 'Greetings & Polite',
    tones: [3, 4],
    strokes: 25,
    example: {
      hanzi: '非常感谢你的帮助。',
      pinyin: 'Fēicháng gǎnxiè nǐ de bāngzhù.',
      english: 'Thank you very much for your help.'
    }
  },
  {
    id: 4234,
    level: 4,
    hanzi: '干活儿',
    pinyin: 'gànhuór',
    english: 'to work, to do manual work',
    partOfSpeech: 'verb',
    category: 'Work & Society',
    tones: [4, 2],
    strokes: 14,
    example: {
      hanzi: '他们在地里干活儿。',
      pinyin: 'Tāmen zài dì li gànhuór.',
      english: 'They are working in the fields.'
    }
  },
  {
    id: 4235,
    level: 4,
    hanzi: '钢琴',
    pinyin: 'gāngqín',
    english: 'piano',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [1, 2],
    strokes: 21,
    example: {
      hanzi: '她会弹钢琴。',
      pinyin: 'Tā huì tán gāngqín.',
      english: 'She can play the piano.'
    }
  },
  {
    id: 4236,
    level: 4,
    hanzi: '高价',
    pinyin: 'gāojià',
    english: 'high price',
    partOfSpeech: 'noun',
    category: 'Numbers & Shopping',
    tones: [1, 4],
    strokes: 16,
    example: {
      hanzi: '他高价买了一张票。',
      pinyin: 'Tā gāojià mǎile yì zhāng piào.',
      english: 'He paid a high price for a ticket.'
    }
  },
  {
    id: 4237,
    level: 4,
    hanzi: '高考',
    pinyin: 'gāokǎo',
    english: 'college entrance exam (gaokao)',
    partOfSpeech: 'noun',
    category: 'School & Learning',
    tones: [1, 3],
    strokes: 16,
    example: {
      hanzi: '她今年参加高考。',
      pinyin: 'Tā jīnnián cānjiā gāokǎo.',
      english: 'She is taking the gaokao this year.'
    }
  },
  {
    id: 4238,
    level: 4,
    hanzi: '高速',
    pinyin: 'gāosù',
    english: 'high-speed',
    partOfSpeech: 'adjective',
    category: 'Places & Transport',
    tones: [1, 4],
    strokes: 20,
    example: {
      hanzi: '高速公路上车很多。',
      pinyin: 'Gāosù gōnglù shang chē hěn duō.',
      english: 'There\'s a lot of traffic on the highway.'
    }
  },
  {
    id: 4239,
    level: 4,
    hanzi: '高温',
    pinyin: 'gāowēn',
    english: 'high temperature',
    partOfSpeech: 'noun',
    category: 'Nature & Weather',
    tones: [1, 1],
    strokes: 22,
    example: {
      hanzi: '这几天一直是高温天气。',
      pinyin: 'Zhè jǐ tiān yìzhí shì gāowēn tiānqì.',
      english: 'It\'s been very hot these past few days.'
    }
  },
  {
    id: 4240,
    level: 4,
    hanzi: '高于',
    pinyin: 'gāoyú',
    english: 'to be higher than',
    partOfSpeech: 'verb',
    category: 'Numbers & Shopping',
    tones: [1, 2],
    strokes: 13,
    example: {
      hanzi: '今年的工资高于去年。',
      pinyin: 'Jīnnián de gōngzī gāoyú qùnián.',
      english: 'This year\'s salary is higher than last year\'s.'
    }
  },
  {
    id: 4241,
    level: 4,
    hanzi: '胳膊',
    pinyin: 'gēbo',
    english: 'arm',
    partOfSpeech: 'noun',
    category: 'Hospital & Health',
    tones: [1, 5],
    strokes: 24,
    example: {
      hanzi: '我的胳膊有点儿疼。',
      pinyin: 'Wǒ de gēbo yǒudiǎnr téng.',
      english: 'My arm hurts a bit.'
    }
  },
  {
    id: 4242,
    level: 4,
    hanzi: '歌声',
    pinyin: 'gēshēng',
    english: 'singing voice, singing',
    partOfSpeech: 'noun',
    category: 'Feelings & Actions',
    tones: [1, 1],
    strokes: 21,
    example: {
      hanzi: '她的歌声很好听。',
      pinyin: 'Tā de gēshēng hěn hǎotīng.',
      english: 'Her singing is lovely.'
    }
  },
  {
    id: 4243,
    level: 4,
    hanzi: '歌手',
    pinyin: 'gēshǒu',
    english: 'singer',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [1, 3],
    strokes: 18,
    example: {
      hanzi: '他是一位有名的歌手。',
      pinyin: 'Tā shì yí wèi yǒumíng de gēshǒu.',
      english: 'He is a famous singer.'
    }
  },
  {
    id: 4244,
    level: 4,
    hanzi: '各',
    pinyin: 'gè',
    english: 'each, every; various',
    partOfSpeech: 'pronoun, adverb',
    category: 'Grammar & Core Words',
    tones: [4],
    strokes: 6,
    example: {
      hanzi: '各班的学生都来了。',
      pinyin: 'Gè bān de xuésheng dōu lái le.',
      english: 'Students from every class came.'
    }
  },
  {
    id: 4245,
    level: 4,
    hanzi: '各地',
    pinyin: 'gèdì',
    english: 'everywhere, various places',
    partOfSpeech: 'noun',
    category: 'Places & Transport',
    tones: [4, 4],
    strokes: 12,
    example: {
      hanzi: '各地的游客都来这里参观。',
      pinyin: 'Gèdì de yóukè dōu lái zhèli cānguān.',
      english: 'Tourists from all over come to visit here.'
    }
  },
  {
    id: 4246,
    level: 4,
    hanzi: '各个',
    pinyin: 'gègè',
    english: 'each, every',
    partOfSpeech: 'pronoun, adverb',
    category: 'Grammar & Core Words',
    tones: [4, 4],
    strokes: 9,
    example: {
      hanzi: '各个部门都要参加会议。',
      pinyin: 'Gègè bùmén dōu yào cānjiā huìyì.',
      english: 'Every department must attend the meeting.'
    }
  },
  {
    id: 4247,
    level: 4,
    hanzi: '各位',
    pinyin: 'gèwèi',
    english: 'everybody (polite form of address)',
    partOfSpeech: 'pronoun',
    category: 'Greetings & Polite',
    tones: [4, 4],
    strokes: 13,
    example: {
      hanzi: '各位朋友，大家好！',
      pinyin: 'Gèwèi péngyou, dàjiā hǎo!',
      english: 'Hello, everyone!'
    }
  },
  {
    id: 4248,
    level: 4,
    hanzi: '各种',
    pinyin: 'gèzhǒng',
    english: 'all kinds of, various',
    partOfSpeech: 'pronoun',
    category: 'Grammar & Core Words',
    tones: [4, 3],
    strokes: 15,
    example: {
      hanzi: '超市里有各种水果。',
      pinyin: 'Chāoshì li yǒu gè zhǒng shuǐguǒ.',
      english: 'There are all kinds of fruit in the supermarket.'
    }
  },
  {
    id: 4249,
    level: 4,
    hanzi: '更加',
    pinyin: 'gèngjiā',
    english: 'even more',
    partOfSpeech: 'adverb',
    category: 'Grammar & Core Words',
    tones: [4, 1],
    strokes: 12,
    example: {
      hanzi: '雨下得更加大了。',
      pinyin: 'Yǔ xià de gèngjiā dà le.',
      english: 'The rain got even heavier.'
    }
  },
  {
    id: 4250,
    level: 4,
    hanzi: '工厂',
    pinyin: 'gōngchǎng',
    english: 'factory',
    partOfSpeech: 'noun',
    category: 'Work & Society',
    tones: [1, 3],
    strokes: 5,
    example: {
      hanzi: '这家工厂有五百个工人。',
      pinyin: 'Zhè jiā gōngchǎng yǒu wǔbǎi gè gōngrén.',
      english: 'This factory has five hundred workers.'
    }
  }
];
