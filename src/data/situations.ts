import { SituationDialogue } from '../types';

// Original dialogues for HSK Pocket, 6-7 lines each. Every line only uses words
// at or below the dialogue's HSK level (names aside). relatedWordIds and
// keyVocabIds link to the word lists; see src/data/SOURCES.md.
export const SITUATIONAL_PACKS: SituationDialogue[] = [
  {
    id: 'greetings',
    level: 1,
    title: '问候与客套',
    titleEn: 'Greetings & Politeness',
    category: 'Greetings',
    description: 'Say hello, introduce a friend, thank someone and say goodbye.',
    icon: 'HandHeart',
    keyVocabIds: [150, 71, 221, 91, 147, 79, 57, 171],
    lines: [
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '您好！我叫王朋。',
        pinyin: 'Nín hǎo! Wǒ jiào Wáng Péng.',
        english: 'Hello! My name is Wang Peng.',
        relatedWordIds: [150, 71, 221, 91]
      },
      {
        speaker: '李友 (Li You)',
        hanzi: '你好！我叫李友，很高兴认识你。',
        pinyin: 'Nǐ hǎo! Wǒ jiào Lǐ Yǒu, hěn gāoxìng rènshi nǐ.',
        english: 'Hi! I\'m Li You. Very glad to meet you.',
        relatedWordIds: [147, 221, 91, 79, 57, 171, 146]
      },
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '认识你我也很高兴。请坐，请喝茶。',
        pinyin: 'Rènshi nǐ wǒ yě hěn gāoxìng. Qǐng zuò, qǐng hē chá.',
        english: 'I\'m very glad to meet you too. Please sit down and have some tea.',
        relatedWordIds: [171, 146, 221, 253, 79, 57, 165, 298, 77, 17]
      },
      {
        speaker: '李友 (Li You)',
        hanzi: '谢谢！',
        pinyin: 'Xièxie!',
        english: 'Thank you!',
        relatedWordIds: [241]
      },
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '不客气。对不起，我现在要去上课了。',
        pinyin: 'Búkèqi. Duìbuqǐ, wǒ xiànzài yào qù shàngkè le.',
        english: 'You\'re welcome. Sorry, I have to go to class now.',
        relatedWordIds: [14, 45, 221, 232, 252, 167, 177, 108]
      },
      {
        speaker: '李友 (Li You)',
        hanzi: '没关系。明天见！',
        pinyin: 'Méi guānxi. Míngtiān jiàn!',
        english: 'No problem. See you tomorrow!',
        relatedWordIds: [120, 129, 88]
      }
    ]
  },
  {
    id: 'self-intro',
    level: 1,
    title: '自我介绍',
    titleEn: 'Self Introduction',
    category: 'Self Introduction',
    description: 'Say your name, where you are from, what you do and what you like.',
    icon: 'UserCheck',
    keyVocabIds: [147, 221, 91, 25, 146, 182, 130, 188],
    lines: [
      {
        speaker: '大卫 (David)',
        hanzi: '你好！我叫大卫，你叫什么名字？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Dàwèi, nǐ jiào shénme míngzi?',
        english: 'Hello! My name is David. What\'s your name?',
        relatedWordIds: [147, 221, 91, 25, 146, 182, 130]
      },
      {
        speaker: '张华 (Zhang Hua)',
        hanzi: '我叫张华。你是哪国人？',
        pinyin: 'Wǒ jiào Zhāng Huá. Nǐ shì nǎ guó rén?',
        english: 'My name is Zhang Hua. Which country are you from?',
        relatedWordIds: [221, 91, 146, 188, 131, 66, 170]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我是美国人。我今年二十岁，是大学生。',
        pinyin: 'Wǒ shì Měiguórén. Wǒ jīnnián èrshí suì, shì dàxuéshēng.',
        english: 'I\'m American. I\'m twenty this year and I\'m a university student.',
        relatedWordIds: [221, 188, 66, 170, 93, 49, 184, 199, 28]
      },
      {
        speaker: '张华 (Zhang Hua)',
        hanzi: '你在大学学习什么？',
        pinyin: 'Nǐ zài dàxué xuéxí shénme?',
        english: 'What do you study at university?',
        relatedWordIds: [146, 271, 27, 249, 182]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我学习汉语。我很喜欢中国，也喜欢唱歌。你呢？',
        pinyin: 'Wǒ xuéxí Hànyǔ. Wǒ hěn xǐhuan Zhōngguó, yě xǐhuan chàng gē. Nǐ ne?',
        english: 'I study Chinese. I really like China, and I also like singing. And you?',
        relatedWordIds: [221, 249, 69, 79, 225, 289, 253, 18, 58, 146, 144]
      },
      {
        speaker: '张华 (Zhang Hua)',
        hanzi: '我在一个公司工作。我喜欢看电影。',
        pinyin: 'Wǒ zài yí gè gōngsī gōngzuò. Wǒ xǐhuan kàn diànyǐng.',
        english: 'I work at a company. I like watching films.',
        relatedWordIds: [221, 271, 254, 60, 62, 63, 225, 99, 38]
      }
    ]
  },
  {
    id: 'school',
    level: 1,
    title: '学校与课堂',
    titleEn: 'School & Classroom',
    category: 'School',
    description: 'Talk in class: what you are learning today and how to read a character.',
    icon: 'GraduationCap',
    keyVocabIds: [211, 124, 71, 232, 177, 107, 94, 222],
    lines: [
      {
        speaker: '老师 (Teacher)',
        hanzi: '同学们好！现在上课。',
        pinyin: 'Tóngxuémen hǎo! Xiànzài shàngkè.',
        english: 'Hello, everyone! Let\'s start the class.',
        relatedWordIds: [211, 124, 71, 232, 177]
      },
      {
        speaker: '学生 (Student)',
        hanzi: '老师好！今天我们学习什么？',
        pinyin: 'Lǎoshī hǎo! Jīntiān wǒmen xuéxí shénme?',
        english: 'Hello, teacher! What are we learning today?',
        relatedWordIds: [107, 71, 94, 222, 249, 182]
      },
      {
        speaker: '老师 (Teacher)',
        hanzi: '今天我们读书，写汉字。',
        pinyin: 'Jīntiān wǒmen dú shū, xiě Hànzì.',
        english: 'Today we\'ll read and write Chinese characters.',
        relatedWordIds: [94, 222, 43, 240, 70]
      },
      {
        speaker: '学生 (Student)',
        hanzi: '老师，这个字怎么读？',
        pinyin: 'Lǎoshī, zhège zì zěnme dú?',
        english: 'Teacher, how do you read this character?',
        relatedWordIds: [107, 281, 296, 276, 42]
      },
      {
        speaker: '老师 (Teacher)',
        hanzi: '这个字读"家"，是"家人"的"家"。',
        pinyin: 'Zhège zì dú "jiā", shì "jiārén" de "jiā".',
        english: 'This character is read "jiā", the "jiā" in "jiārén" (family).',
        relatedWordIds: [281, 296, 42, 86, 188, 87, 30]
      },
      {
        speaker: '学生 (Student)',
        hanzi: '谢谢老师！我会写了。',
        pinyin: 'Xièxie lǎoshī! Wǒ huì xiě le.',
        english: 'Thank you, teacher! Now I can write it.',
        relatedWordIds: [241, 107, 221, 82, 240, 108]
      }
    ]
  },
  {
    id: 'shopping',
    level: 1,
    title: '商店买东西',
    titleEn: 'Shopping in a Shop',
    category: 'Shopping',
    description: 'Ask prices, say something is expensive and buy what you need.',
    icon: 'ShoppingBag',
    keyVocabIds: [147, 281, 9, 47, 164, 173, 184, 223],
    lines: [
      {
        speaker: '顾客 (Customer)',
        hanzi: '你好！这个杯子多少钱？',
        pinyin: 'Nǐ hǎo! Zhège bēizi duōshao qián?',
        english: 'Hello! How much is this cup?',
        relatedWordIds: [147, 281, 9, 47, 164]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '这个杯子三十五块。',
        pinyin: 'Zhège bēizi sānshíwǔ kuài.',
        english: 'This cup is thirty-five yuan.',
        relatedWordIds: [281, 9, 173, 184, 223, 105]
      },
      {
        speaker: '顾客 (Customer)',
        hanzi: '有点儿贵。那个呢？',
        pinyin: 'Yǒudiǎnr guì. Nàge ne?',
        english: 'That\'s a bit expensive. What about that one?',
        relatedWordIds: [265, 65, 138, 144]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '那个杯子很便宜，十块钱。',
        pinyin: 'Nàge bēizi hěn piányi, shí kuài qián.',
        english: 'That cup is very cheap, ten yuan.',
        relatedWordIds: [138, 9, 79, 157, 184, 105, 164]
      },
      {
        speaker: '顾客 (Customer)',
        hanzi: '好，我要两个。还要一些苹果。',
        pinyin: 'Hǎo, wǒ yào liǎng gè. Hái yào yìxiē píngguǒ.',
        english: 'OK, I\'ll take two. I\'d also like some apples.',
        relatedWordIds: [71, 221, 252, 111, 60, 67, 262, 159]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '好的。苹果在那边，你去看看吧。',
        pinyin: 'Hǎo de. Píngguǒ zài nàbian, nǐ qù kànkan ba.',
        english: 'Sure. The apples are over there; go and have a look.',
        relatedWordIds: [71, 30, 159, 271, 137, 146, 167, 99, 4]
      }
    ]
  },
  {
    id: 'restaurant',
    level: 1,
    title: '饭店点菜',
    titleEn: 'Restaurant & Dining',
    category: 'Dining',
    description: 'Order food and drinks in a restaurant and talk about the taste.',
    icon: 'Utensils',
    keyVocabIds: [150, 71, 166, 148, 85, 60, 170, 111],
    lines: [
      {
        speaker: '服务员 (Waiter)',
        hanzi: '您好！请问你们几个人？',
        pinyin: 'Nín hǎo! Qǐngwèn nǐmen jǐ gè rén?',
        english: 'Hello! How many of you are there?',
        relatedWordIds: [150, 71, 166, 148, 85, 60, 170]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '两个人。我们想吃饺子和面条儿。',
        pinyin: 'Liǎng gè rén. Wǒmen xiǎng chī jiǎozi hé miàntiáor.',
        english: 'Two. We\'d like dumplings and noodles.',
        relatedWordIds: [111, 60, 170, 222, 233, 21, 90, 78, 127]
      },
      {
        speaker: '服务员 (Waiter)',
        hanzi: '好的。你们喝什么？喝茶吗？',
        pinyin: 'Hǎo de. Nǐmen hē shénme? Hē chá ma?',
        english: 'Sure. What would you like to drink? Some tea?',
        relatedWordIds: [71, 30, 148, 77, 182, 17, 115]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '要两杯热茶，谢谢。',
        pinyin: 'Yào liǎng bēi rè chá, xièxie.',
        english: 'Two cups of hot tea, thank you.',
        relatedWordIds: [252, 111, 169, 17, 241]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '这里的饺子真好吃！',
        pinyin: 'Zhèli de jiǎozi zhēn hǎochī!',
        english: 'The dumplings here are really tasty!',
        relatedWordIds: [282, 30, 90, 285, 72]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '对，我们明天再来吧。',
        pinyin: 'Duì, wǒmen míngtiān zài lái ba.',
        english: 'Yes, let\'s come again tomorrow.',
        relatedWordIds: [44, 222, 129, 270, 106, 4]
      }
    ]
  },
  {
    id: 'hospital',
    level: 1,
    title: '生病看医生',
    titleEn: 'Seeing a Doctor',
    category: 'Health',
    description: 'Say you feel ill, answer the doctor and understand simple advice.',
    icon: 'HeartPulse',
    keyVocabIds: [146, 276, 108, 256, 221, 183, 79, 169],
    lines: [
      {
        speaker: '医生 (Doctor)',
        hanzi: '你怎么了？',
        pinyin: 'Nǐ zěnme le?',
        english: 'What\'s the matter?',
        relatedWordIds: [146, 276, 108]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '医生，我生病了。我很热，不想吃饭。',
        pinyin: 'Yīshēng, wǒ shēngbìng le. Wǒ hěn rè, bù xiǎng chīfàn.',
        english: 'Doctor, I\'m ill. I feel very hot and don\'t want to eat.',
        relatedWordIds: [256, 221, 183, 108, 79, 169, 13, 233, 21, 50]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '你什么时候生病的？',
        pinyin: 'Nǐ shénme shíhou shēngbìng de?',
        english: 'When did you get ill?',
        relatedWordIds: [146, 182, 185, 183, 30]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '昨天晚上。',
        pinyin: 'Zuótiān wǎnshang.',
        english: 'Last night.',
        relatedWordIds: [297, 217]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '没事，你要多喝水，多睡觉，明天不要去上班了。',
        pinyin: 'Méi shì, nǐ yào duō hē shuǐ, duō shuìjiào, míngtiān búyào qù shàngbān le.',
        english: 'It\'s nothing serious. Drink lots of water, sleep a lot, and don\'t go to work tomorrow.',
        relatedWordIds: [121, 146, 252, 46, 77, 192, 195, 129, 15, 167, 176, 108]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '好的，谢谢医生！',
        pinyin: 'Hǎo de, xièxie yīshēng!',
        english: 'OK, thank you, doctor!',
        relatedWordIds: [71, 30, 241, 256]
      }
    ]
  },
  {
    id: 'transport',
    level: 1,
    title: '坐车去火车站',
    titleEn: 'Getting to the Station',
    category: 'Transport',
    description: 'Ask how to get somewhere and choose between a taxi and the train.',
    icon: 'Compass',
    keyVocabIds: [166, 167, 27, 276, 146, 102, 298, 22],
    lines: [
      {
        speaker: '大卫 (David)',
        hanzi: '请问，去北京大学怎么去？',
        pinyin: 'Qǐngwèn, qù Běijīng Dàxué zěnme qù?',
        english: 'Excuse me, how do I get to Peking University?',
        relatedWordIds: [166, 167, 27, 276]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '你可以坐出租车，二十分钟能到。',
        pinyin: 'Nǐ kěyǐ zuò chūzūchē, èrshí fēnzhōng néng dào.',
        english: 'You can take a taxi; you\'ll be there in twenty minutes.',
        relatedWordIds: [146, 102, 298, 22, 49, 184, 56, 145, 29]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '坐出租车贵不贵？',
        pinyin: 'Zuò chūzūchē guì bu guì?',
        english: 'Is a taxi expensive?',
        relatedWordIds: [298, 22, 65, 13]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '不太贵，四十块钱。',
        pinyin: 'Bú tài guì, sìshí kuài qián.',
        english: 'Not too expensive, forty yuan.',
        relatedWordIds: [13, 206, 65, 198, 184, 105, 164]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '好的。我下午两点上课，现在去能到吗？',
        pinyin: 'Hǎo de. Wǒ xiàwǔ liǎng diǎn shàngkè, xiànzài qù néng dào ma?',
        english: 'OK. My class is at two this afternoon. Can I make it if I go now?',
        relatedWordIds: [71, 30, 221, 230, 111, 33, 177, 232, 167, 145, 29, 115]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '能，现在是一点。',
        pinyin: 'Néng, xiànzài shì yī diǎn.',
        english: 'Yes, it\'s one o\'clock now.',
        relatedWordIds: [145, 232, 188, 254, 33]
      }
    ]
  },
  {
    id: 'family',
    level: 1,
    title: '我的家人',
    titleEn: 'My Family',
    category: 'Family',
    description: 'Talk about how many people are in your family and what they do.',
    icon: 'Users',
    keyVocabIds: [146, 86, 263, 85, 104, 170, 221, 223],
    lines: [
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你家有几口人？',
        pinyin: 'Nǐ jiā yǒu jǐ kǒu rén?',
        english: 'How many people are in your family?',
        relatedWordIds: [146, 86, 263, 85, 104, 170]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我家有五口人：爸爸、妈妈、姐姐、弟弟和我。',
        pinyin: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, jiějie, dìdi hé wǒ.',
        english: 'There are five of us: Dad, Mum, my older sister, my younger brother and me.',
        relatedWordIds: [221, 86, 263, 223, 104, 170, 3, 114, 92, 32, 78]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你爸爸妈妈做什么工作？',
        pinyin: 'Nǐ bàba māma zuò shénme gōngzuò?',
        english: 'What do your parents do?',
        relatedWordIds: [146, 3, 114, 299, 182, 63]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我爸爸是医生，妈妈是老师。',
        pinyin: 'Wǒ bàba shì yīshēng, māma shì lǎoshī.',
        english: 'My dad is a doctor and my mum is a teacher.',
        relatedWordIds: [221, 3, 188, 256, 114, 107]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你弟弟多大了？',
        pinyin: 'Nǐ dìdi duō dà le?',
        english: 'How old is your younger brother?',
        relatedWordIds: [146, 32, 46, 25, 108]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '他八岁，是小学生。他很喜欢猫和狗。',
        pinyin: 'Tā bā suì, shì xiǎoxuéshēng. Tā hěn xǐhuan māo hé gǒu.',
        english: 'He\'s eight and in primary school. He loves cats and dogs.',
        relatedWordIds: [200, 2, 199, 188, 238, 79, 225, 119, 78, 64]
      }
    ]
  },
  {
    id: 'home',
    level: 1,
    title: '一天的生活',
    titleEn: 'My Daily Routine',
    category: 'Daily Life',
    description: 'Describe your day: getting up, meals, work and what you do in the evening.',
    icon: 'Home',
    keyVocabIds: [146, 275, 85, 33, 161, 221, 113, 7],
    lines: [
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你早上几点起床？',
        pinyin: 'Nǐ zǎoshang jǐ diǎn qǐchuáng?',
        english: 'What time do you get up in the morning?',
        relatedWordIds: [146, 275, 85, 33, 161]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我六点半起床，七点吃早饭。',
        pinyin: 'Wǒ liù diǎn bàn qǐchuáng, qī diǎn chī zǎofàn.',
        english: 'I get up at half past six and have breakfast at seven.',
        relatedWordIds: [221, 113, 33, 7, 161, 160, 21, 274]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你中午在哪儿吃午饭？',
        pinyin: 'Nǐ zhōngwǔ zài nǎr chī wǔfàn?',
        english: 'Where do you have lunch?',
        relatedWordIds: [146, 291, 271, 134, 21, 224]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '在公司吃。我下午五点下班。',
        pinyin: 'Zài gōngsī chī. Wǒ xiàwǔ wǔ diǎn xiàbān.',
        english: 'At my company. I finish work at five in the afternoon.',
        relatedWordIds: [271, 62, 21, 221, 230, 223, 33, 228]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '晚上你做什么？',
        pinyin: 'Wǎnshang nǐ zuò shénme?',
        english: 'What do you do in the evening?',
        relatedWordIds: [217, 146, 299, 182]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我做饭，看电视，十一点睡觉。',
        pinyin: 'Wǒ zuò fàn, kàn diànshì, shíyī diǎn shuìjiào.',
        english: 'I cook, watch TV and go to bed at eleven.',
        relatedWordIds: [221, 300, 99, 37, 184, 254, 33, 195]
      }
    ]
  },
  {
    id: 'time-dates',
    level: 1,
    title: '时间和日期',
    titleEn: 'Time, Dates & Plans',
    category: 'Time',
    description: 'Ask the time and the date, and make a plan to meet.',
    icon: 'Calendar',
    keyVocabIds: [166, 232, 85, 33, 188, 178, 184, 49],
    lines: [
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '请问，现在几点？',
        pinyin: 'Qǐngwèn, xiànzài jǐ diǎn?',
        english: 'Excuse me, what time is it now?',
        relatedWordIds: [166, 232, 85, 33]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '现在是上午十点二十分。',
        pinyin: 'Xiànzài shì shàngwǔ shí diǎn èrshí fēn.',
        english: 'It\'s twenty past ten in the morning.',
        relatedWordIds: [232, 188, 178, 184, 33, 49, 55]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '明天是几月几号？',
        pinyin: 'Míngtiān shì jǐ yuè jǐ hào?',
        english: 'What\'s the date tomorrow?',
        relatedWordIds: [129, 188, 85, 269, 76]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '明天是九月八号，星期六。',
        pinyin: 'Míngtiān shì jiǔ yuè bā hào, xīngqīliù.',
        english: 'Tomorrow is the eighth of September, Saturday.',
        relatedWordIds: [129, 188, 95, 269, 2, 76, 243, 113]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '明天下午你有时间吗？我们去书店吧。',
        pinyin: 'Míngtiān xiàwǔ nǐ yǒu shíjiān ma? Wǒmen qù shūdiàn ba.',
        english: 'Are you free tomorrow afternoon? Let\'s go to the bookshop.',
        relatedWordIds: [129, 230, 146, 263, 186, 115, 222, 167, 191, 4]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '好！下午两点在书店见。',
        pinyin: 'Hǎo! Xiàwǔ liǎng diǎn zài shūdiàn jiàn.',
        english: 'Sure! See you at the bookshop at two.',
        relatedWordIds: [71, 230, 111, 33, 271, 191, 88]
      }
    ]
  },
  {
    id: 'phone-call',
    level: 1,
    title: '打电话',
    titleEn: 'Making a Phone Call',
    category: 'Phone',
    description: 'Answer the phone, ask for someone and leave a simple message.',
    icon: 'Phone',
    keyVocabIds: [218, 147, 166, 107, 271, 115, 200, 13],
    lines: [
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '喂，你好！请问李老师在吗？',
        pinyin: 'Wéi, nǐ hǎo! Qǐngwèn Lǐ lǎoshī zài ma?',
        english: 'Hello! Is Teacher Li there, please?',
        relatedWordIds: [218, 147, 166, 107, 271, 115]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '他不在，他去医院了。你是谁？',
        pinyin: 'Tā bú zài, tā qù yīyuàn le. Nǐ shì shéi?',
        english: 'He isn\'t here; he\'s gone to the hospital. Who is this?',
        relatedWordIds: [200, 13, 271, 167, 257, 108, 146, 188, 181]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '我是他的学生，我叫王小明。',
        pinyin: 'Wǒ shì tā de xuésheng, wǒ jiào Wáng Xiǎomíng.',
        english: 'I\'m his student. My name is Wang Xiaoming.',
        relatedWordIds: [221, 188, 200, 30, 248, 91, 234]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '他下午回学校。你有什么事？',
        pinyin: 'Tā xiàwǔ huí xuéxiào. Nǐ yǒu shénme shì?',
        english: 'He\'ll be back at school this afternoon. What\'s it about?',
        relatedWordIds: [200, 230, 81, 250, 146, 263, 182, 187]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '明天我不能去上课了，我想给他打电话说一下。',
        pinyin: 'Míngtiān wǒ bù néng qù shàngkè le, wǒ xiǎng gěi tā dǎ diànhuà shuō yíxià.',
        english: 'I can\'t come to class tomorrow, and I wanted to call and tell him.',
        relatedWordIds: [129, 221, 13, 145, 167, 177, 108, 233, 61, 200, 24, 196, 259]
      },
      {
        speaker: '女士 (Lady)',
        hanzi: '好的，我下午和他说。再见！',
        pinyin: 'Hǎo de, wǒ xiàwǔ hé tā shuō. Zàijiàn!',
        english: 'OK, I\'ll tell him this afternoon. Goodbye!',
        relatedWordIds: [71, 30, 221, 230, 78, 200, 196, 272]
      }
    ]
  },
  {
    id: 'weather-movie',
    level: 1,
    title: '天气和看电影',
    titleEn: 'Weather & a Film',
    category: 'Weather',
    description: 'Talk about cold, rainy weather and decide to watch a film instead.',
    icon: 'CloudRain',
    keyVocabIds: [94, 208, 277, 79, 109, 213, 271, 227],
    lines: [
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '今天天气怎么样？',
        pinyin: 'Jīntiān tiānqì zěnmeyàng?',
        english: 'What\'s the weather like today?',
        relatedWordIds: [94, 208, 277]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '很冷，外边在下雨。',
        pinyin: 'Hěn lěng, wàibian zài xià yǔ.',
        english: 'It\'s very cold, and it\'s raining outside.',
        relatedWordIds: [79, 109, 213, 271, 227]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '下雨了？那我们不去玩儿了。',
        pinyin: 'Xià yǔ le? Nà wǒmen bú qù wánr le.',
        english: 'It\'s raining? Then we won\'t go out to play.',
        relatedWordIds: [227, 108, 136, 222, 13, 167, 214]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我们去电影院看电影吧，我知道一个很好看的电影。',
        pinyin: 'Wǒmen qù diànyǐngyuàn kàn diànyǐng ba, wǒ zhīdào yí gè hěn hǎokàn de diànyǐng.',
        english: 'Let\'s go to the cinema. I know a really good film.',
        relatedWordIds: [222, 167, 39, 99, 38, 4, 221, 288, 254, 60, 79, 73, 30]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '好！我们几点去？',
        pinyin: 'Hǎo! Wǒmen jǐ diǎn qù?',
        english: 'Sure! What time shall we go?',
        relatedWordIds: [71, 222, 85, 33, 167]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '下午四点。我们坐出租车去，不冷。',
        pinyin: 'Xiàwǔ sì diǎn. Wǒmen zuò chūzūchē qù, bù lěng.',
        english: 'At four this afternoon. We\'ll take a taxi, so we won\'t be cold.',
        relatedWordIds: [230, 198, 33, 222, 298, 22, 167, 13, 109]
      }
    ]
  },
  {
    id: 'hotel-service',
    level: 2,
    title: '酒店入住',
    titleEn: 'Hotel Check-in',
    category: 'Hotel',
    description: 'Check in at a hotel, give your name and ask where things are.',
    icon: 'Building2',
    keyVocabIds: [1153, 1151, 1172, 1193, 1043, 1165, 1164, 1157],
    lines: [
      {
        speaker: '服务员 (Receptionist)',
        hanzi: '您好！请问您几位？',
        pinyin: 'Nín hǎo! Qǐngwèn nín jǐ wèi?',
        english: 'Hello! How many people?',
        relatedWordIds: [150, 71, 166, 85, 1153]
      },
      {
        speaker: '张明 (Zhang Ming)',
        hanzi: '两位。我在网上已经准备好了一个房间。',
        pinyin: 'Liǎng wèi. Wǒ zài wǎng shang yǐjīng zhǔnbèi hǎole yí gè fángjiān.',
        english: 'Two. I already arranged a room online.',
        relatedWordIds: [111, 1153, 221, 271, 1151, 1172, 1193, 71, 108, 254, 60, 52]
      },
      {
        speaker: '服务员 (Receptionist)',
        hanzi: '好的，请告诉我您的姓名。',
        pinyin: 'Hǎo de, qǐng gàosu wǒ nín de xìngmíng.',
        english: 'OK, please tell me your full name.',
        relatedWordIds: [71, 30, 165, 1043, 221, 150, 1165]
      },
      {
        speaker: '张明 (Zhang Ming)',
        hanzi: '我姓张，叫张明。请问洗手间在哪儿？',
        pinyin: 'Wǒ xìng Zhāng, jiào Zhāng Míng. Qǐngwèn xǐshǒujiān zài nǎr?',
        english: 'My surname is Zhang, Zhang Ming. Where is the restroom, please?',
        relatedWordIds: [221, 1164, 91, 166, 1157, 271, 134]
      },
      {
        speaker: '服务员 (Receptionist)',
        hanzi: '在左边，门口旁边。您的房间在五楼，五〇八号。',
        pinyin: 'Zài zuǒbian, ménkǒu pángbiān. Nín de fángjiān zài wǔ lóu, wǔ líng bā hào.',
        english: 'On the left, next to the entrance. Your room is on the fifth floor, number 508.',
        relatedWordIds: [271, 1200, 1101, 1113, 150, 30, 52, 223, 1091, 2, 76]
      },
      {
        speaker: '张明 (Zhang Ming)',
        hanzi: '谢谢！早饭几点开始？',
        pinyin: 'Xièxie! Zǎofàn jǐ diǎn kāishǐ?',
        english: 'Thanks! What time does breakfast start?',
        relatedWordIds: [241, 274, 85, 33, 1078]
      },
      {
        speaker: '服务员 (Receptionist)',
        hanzi: '早上七点。您有事可以给我们打电话。',
        pinyin: 'Zǎoshang qī diǎn. Nín yǒu shì kěyǐ gěi wǒmen dǎ diànhuà.',
        english: 'Seven in the morning. If you need anything, just call us.',
        relatedWordIds: [275, 160, 33, 150, 263, 187, 102, 61, 222, 24]
      }
    ]
  },
  {
    id: 'taking-taxi-metro',
    level: 2,
    title: '打车和坐地铁',
    titleEn: 'Taking a Taxi or the Metro',
    category: 'Transport',
    description: 'Take a taxi, talk about traffic and choose the metro instead.',
    icon: 'Car',
    keyVocabIds: [1063, 1024, 1014, 1093, 1082, 1076, 1040, 1035],
    lines: [
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '您好，去机场。从这儿到机场要多长时间？',
        pinyin: 'Nín hǎo, qù jīchǎng. Cóng zhèr dào jīchǎng yào duō cháng shíjiān?',
        english: 'Hello, to the airport please. How long does it take from here?',
        relatedWordIds: [150, 71, 167, 1063, 1024, 283, 29, 252, 46, 1014, 186]
      },
      {
        speaker: '司机 (Driver)',
        hanzi: '路上车很多，可能要一个小时。',
        pinyin: 'Lù shang chē hěn duō, kěnéng yào yí gè xiǎoshí.',
        english: 'There\'s a lot of traffic, so it might take an hour.',
        relatedWordIds: [1093, 20, 79, 46, 1082, 252, 254, 60, 236]
      },
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '一个小时？我的飞机两点就要飞了。',
        pinyin: 'Yí gè xiǎoshí? Wǒ de fēijī liǎng diǎn jiù yào fēi le.',
        english: 'An hour? My plane leaves at two.',
        relatedWordIds: [254, 60, 236, 221, 30, 54, 111, 33, 1076, 252, 1040, 108]
      },
      {
        speaker: '司机 (Driver)',
        hanzi: '那你坐地铁吧，地铁比打车快。地铁站就在前面。',
        pinyin: 'Nà nǐ zuò dìtiě ba, dìtiě bǐ dǎchē kuài. Dìtiězhàn jiù zài qiánmian.',
        english: 'Then take the metro; it\'s faster than a taxi. The metro station is just ahead.',
        relatedWordIds: [136, 146, 298, 1035, 4, 1009, 1028, 1084, 1186, 1076, 271, 1119]
      },
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '好，我就在这儿下车。谢谢您！',
        pinyin: 'Hǎo, wǒ jiù zài zhèr xià chē. Xièxie nín!',
        english: 'OK, I\'ll get out here. Thank you!',
        relatedWordIds: [71, 221, 1076, 271, 283, 226, 20, 241, 150]
      },
      {
        speaker: '司机 (Driver)',
        hanzi: '不客气，路上慢点儿！',
        pinyin: 'Búkèqi, lù shang màn diǎnr!',
        english: 'You\'re welcome. Take care!',
        relatedWordIds: [14, 1093, 1097, 33]
      }
    ]
  },
  {
    id: 'shopping-clothes',
    level: 2,
    title: '商场买衣服',
    titleEn: 'Buying Clothes at the Mall',
    category: 'Shopping',
    description: 'Compare colours and sizes, try something on and decide what to buy.',
    icon: 'ShoppingBag',
    keyVocabIds: [1143, 1083, 1053, 1032, 1198, 1003, 1012, 1190],
    lines: [
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '您好！您想买什么衣服？',
        pinyin: 'Nín hǎo! Nín xiǎng mǎi shénme yīfu?',
        english: 'Hello! What kind of clothes are you looking for?',
        relatedWordIds: [150, 71, 233, 116, 182, 255]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '我想买一条裤子。有黑色的吗？',
        pinyin: 'Wǒ xiǎng mǎi yì tiáo kùzi. Yǒu hēisè de ma?',
        english: 'I\'d like a pair of trousers. Do you have black ones?',
        relatedWordIds: [221, 233, 116, 254, 1143, 1083, 263, 1053, 30, 115]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '有。这条黑色的卖得最好，白色的也不错。',
        pinyin: 'Yǒu. Zhè tiáo hēisè de mài de zuì hǎo, báisè de yě búcuò.',
        english: 'Yes. This black pair sells best, and the white ones are nice too.',
        relatedWordIds: [263, 279, 1143, 1053, 30, 117, 1032, 1198, 71, 1003, 253, 1012]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '我可以穿一下吗？',
        pinyin: 'Wǒ kěyǐ chuān yíxià ma?',
        english: 'Can I try them on?',
        relatedWordIds: [221, 102, 23, 259, 115]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '可以，在那边。您穿着很好看！',
        pinyin: 'Kěyǐ, zài nàbian. Nín chuānzhe hěn hǎokàn!',
        english: 'Of course, it\'s over there. They look great on you!',
        relatedWordIds: [102, 271, 137, 150, 23, 1190, 79, 73]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '但是有点儿长。有没有小一点儿的？',
        pinyin: 'Dànshì yǒudiǎnr cháng. Yǒu méiyǒu xiǎo yìdiǎnr de?',
        english: 'But they\'re a bit long. Do you have a smaller size?',
        relatedWordIds: [1031, 265, 1014, 263, 122, 234, 261, 30]
      },
      {
        speaker: '店员 (Shop assistant)',
        hanzi: '有，我去给您拿。',
        pinyin: 'Yǒu, wǒ qù gěi nín ná.',
        english: 'Yes, I\'ll go and get them for you.',
        relatedWordIds: [263, 221, 167, 61, 150, 1105]
      }
    ]
  },
  {
    id: 'pharmacy-health',
    level: 2,
    title: '去药店买药',
    titleEn: 'At the Pharmacy',
    category: 'Health',
    description: 'Describe how you feel, buy medicine and understand when to take it.',
    icon: 'Stethoscope',
    keyVocabIds: [1136, 1145, 1140, 1129, 1088, 1082, 1168, 1099],
    lines: [
      {
        speaker: '店员 (Pharmacist)',
        hanzi: '您好，您哪儿不舒服？',
        pinyin: 'Nín hǎo, nín nǎr bù shūfu?',
        english: 'Hello, how are you feeling?',
        relatedWordIds: [150, 71, 134, 13, 1136]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '我头疼，身体也很累，晚上睡不好。',
        pinyin: 'Wǒ tóu téng, shēntǐ yě hěn lèi, wǎnshang shuì bu hǎo.',
        english: 'I have a headache, I feel very tired and I can\'t sleep well at night.',
        relatedWordIds: [221, 1145, 1140, 1129, 253, 79, 1088, 217, 194, 13, 71]
      },
      {
        speaker: '店员 (Pharmacist)',
        hanzi: '您可能是太累了。这个药每天吃两次，早上一次，晚上一次。',
        pinyin: 'Nín kěnéng shì tài lèi le. Zhège yào měi tiān chī liǎng cì, zǎoshang yí cì, wǎnshang yí cì.',
        english: 'You might just be overtired. Take this medicine twice a day, once in the morning and once in the evening.',
        relatedWordIds: [150, 1082, 188, 206, 1088, 108, 281, 1168, 1099, 207, 21, 111, 1023, 275, 254, 217]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '吃了药，还要做什么？',
        pinyin: 'Chīle yào, hái yào zuò shénme?',
        english: 'What else should I do after taking the medicine?',
        relatedWordIds: [21, 108, 1168, 67, 252, 299, 182]
      },
      {
        speaker: '店员 (Pharmacist)',
        hanzi: '多喝热水，早点儿睡觉。两天还不好，就去医院。',
        pinyin: 'Duō hē rè shuǐ, zǎo diǎnr shuìjiào. Liǎng tiān hái bù hǎo, jiù qù yīyuàn.',
        english: 'Drink plenty of hot water and go to bed early. If you\'re not better in two days, go to the hospital.',
        relatedWordIds: [46, 77, 169, 192, 273, 33, 195, 111, 207, 67, 13, 71, 1076, 167, 257]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '好的，我记得了。谢谢！',
        pinyin: 'Hǎo de, wǒ jìde le. Xièxie!',
        english: 'OK, I\'ll remember. Thank you!',
        relatedWordIds: [71, 30, 221, 1065, 108, 241]
      }
    ]
  },
  {
    id: 'birthday',
    level: 2,
    title: '过生日',
    titleEn: 'A Birthday Celebration',
    category: 'Friends',
    description: 'Wish someone a happy birthday, give a present and talk about plans.',
    icon: 'Cake',
    keyVocabIds: [1130, 1085, 1137, 1029, 1001, 1155, 1134, 1193],
    lines: [
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '生日快乐！这是我送你的。',
        pinyin: 'Shēngrì kuàilè! Zhè shì wǒ sòng nǐ de.',
        english: 'Happy birthday! This is for you.',
        relatedWordIds: [1130, 1085, 279, 188, 221, 1137, 146, 30]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '谢谢！我可以现在打开吗？',
        pinyin: 'Xièxie! Wǒ kěyǐ xiànzài dǎkāi ma?',
        english: 'Thank you! Can I open it now?',
        relatedWordIds: [241, 221, 102, 232, 1029, 115]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '可以啊。希望你喜欢。',
        pinyin: 'Kěyǐ a. Xīwàng nǐ xǐhuan.',
        english: 'Of course. I hope you like it.',
        relatedWordIds: [102, 1001, 1155, 146, 225]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '是一个手表！太漂亮了，我很喜欢。',
        pinyin: 'Shì yí gè shǒubiǎo! Tài piàoliang le, wǒ hěn xǐhuan.',
        english: 'It\'s a watch! It\'s beautiful, I love it.',
        relatedWordIds: [188, 254, 60, 1134, 206, 158, 108, 221, 79, 225]
      },
      {
        speaker: '小红 (Xiao Hong)',
        hanzi: '你今天晚上准备做什么？',
        pinyin: 'Nǐ jīntiān wǎnshang zhǔnbèi zuò shénme?',
        english: 'What are you planning to do tonight?',
        relatedWordIds: [146, 94, 217, 1193, 299, 182]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '我和家人一起去饭馆吃饭。你也一起来吧！',
        pinyin: 'Wǒ hé jiārén yìqǐ qù fànguǎn chīfàn. Nǐ yě yìqǐ lái ba!',
        english: 'I\'m going to a restaurant with my family. Come with us!',
        relatedWordIds: [221, 78, 87, 1173, 167, 1039, 21, 50, 146, 253, 106, 4]
      }
    ]
  },
  {
    id: 'asking-directions',
    level: 2,
    title: '问路',
    titleEn: 'Asking for Directions',
    category: 'Directions',
    description: 'Ask the way, understand left, right and straight on, and how far it is.',
    icon: 'MapPin',
    keyVocabIds: [1013, 1169, 1150, 1195, 1124, 1101, 1181, 1089],
    lines: [
      {
        speaker: '大卫 (David)',
        hanzi: '不好意思，请问哪儿有药店？',
        pinyin: 'Bù hǎoyìsi, qǐngwèn nǎr yǒu yàodiàn?',
        english: 'Excuse me, where can I find a pharmacy?',
        relatedWordIds: [1013, 166, 134, 263, 1169]
      },
      {
        speaker: '女孩儿 (Girl)',
        hanzi: '你往前走，到商场门口往右走。',
        pinyin: 'Nǐ wǎng qián zǒu, dào shāngchǎng ménkǒu wǎng yòu zǒu.',
        english: 'Go straight ahead, and turn right at the entrance of the mall.',
        relatedWordIds: [146, 1150, 163, 1195, 29, 1124, 1101, 1181]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '离这儿远吗？',
        pinyin: 'Lí zhèr yuǎn ma?',
        english: 'Is it far from here?',
        relatedWordIds: [1089, 283, 1184, 115]
      },
      {
        speaker: '女孩儿 (Girl)',
        hanzi: '不远，走路五分钟就到了。药店就在商场的旁边。',
        pinyin: 'Bù yuǎn, zǒu lù wǔ fēnzhōng jiù dào le. Yàodiàn jiù zài shāngchǎng de pángbiān.',
        english: 'Not far, five minutes on foot. The pharmacy is right next to the mall.',
        relatedWordIds: [13, 1184, 1196, 223, 56, 1076, 29, 108, 1169, 271, 1124, 30, 1113]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我懂了，谢谢你！',
        pinyin: 'Wǒ dǒng le, xièxie nǐ!',
        english: 'I understand, thank you!',
        relatedWordIds: [221, 1037, 108, 241, 146]
      },
      {
        speaker: '女孩儿 (Girl)',
        hanzi: '不客气。',
        pinyin: 'Búkèqi.',
        english: 'You\'re welcome.',
        relatedWordIds: [14]
      }
    ]
  },
  {
    id: 'sports',
    level: 2,
    title: '一起运动',
    titleEn: 'Doing Sport Together',
    category: 'Sport',
    description: 'Talk about which sports you like, how often you exercise and make a plan.',
    icon: 'Dumbbell',
    keyVocabIds: [1185, 1141, 1197, 1074, 1178, 1099, 1115, 1180],
    lines: [
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '你喜欢什么运动？',
        pinyin: 'Nǐ xǐhuan shénme yùndòng?',
        english: 'What sports do you like?',
        relatedWordIds: [146, 225, 182, 1185]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我喜欢踢足球，也经常去游泳。你呢？',
        pinyin: 'Wǒ xǐhuan tī zúqiú, yě jīngcháng qù yóuyǒng. Nǐ ne?',
        english: 'I like playing football, and I often go swimming. What about you?',
        relatedWordIds: [221, 225, 1141, 1197, 253, 1074, 167, 1178, 146, 144]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我每天早上跑步，有时候打篮球。',
        pinyin: 'Wǒ měi tiān zǎoshang pǎobù, yǒu shíhou dǎ lánqiú.',
        english: 'I run every morning and sometimes play basketball.',
        relatedWordIds: [221, 1099, 207, 275, 1115, 1180, 1027, 1087]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '运动对身体很好。这个周六我们一起去打篮球吧！',
        pinyin: 'Yùndòng duì shēntǐ hěn hǎo. Zhège zhōuliù wǒmen yìqǐ qù dǎ lánqiú ba!',
        english: 'Exercise is good for you. Let\'s play basketball together this Saturday!',
        relatedWordIds: [1185, 44, 1129, 79, 71, 281, 1192, 113, 222, 1173, 167, 1027, 1087, 4]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '好啊！我们几点在哪儿见？',
        pinyin: 'Hǎo a! Wǒmen jǐ diǎn zài nǎr jiàn?',
        english: 'Sure! When and where shall we meet?',
        relatedWordIds: [71, 1001, 222, 85, 33, 271, 134, 88]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '上午九点，在学校门口见。',
        pinyin: 'Shàngwǔ jiǔ diǎn, zài xuéxiào ménkǒu jiàn.',
        english: 'Nine in the morning at the school gate.',
        relatedWordIds: [178, 95, 33, 271, 250, 1101, 88]
      }
    ]
  },
  {
    id: 'airport-travel',
    level: 2,
    title: '去机场旅游',
    titleEn: 'Off on a Trip',
    category: 'Travel',
    description: 'Get ready for a trip: tickets, the time of the flight and what to bring.',
    icon: 'Plane',
    keyVocabIds: [1064, 1040, 1019, 1011, 1152, 1105, 1134, 1168],
    lines: [
      {
        speaker: '妻子 (Wife)',
        hanzi: '机票在你那儿吗？',
        pinyin: 'Jīpiào zài nǐ nàr ma?',
        english: 'Do you have the plane tickets?',
        relatedWordIds: [1064, 271, 146, 140, 115]
      },
      {
        speaker: '丈夫 (Husband)',
        hanzi: '在我手机上。飞机下午三点飞，我们一点出门吧。',
        pinyin: 'Zài wǒ shǒujī shang. Fēijī xiàwǔ sān diǎn fēi, wǒmen yī diǎn chūmén ba.',
        english: 'They\'re on my phone. The plane leaves at three this afternoon, so let\'s leave home at one.',
        relatedWordIds: [271, 221, 189, 175, 54, 230, 173, 33, 1040, 222, 254, 1019, 4]
      },
      {
        speaker: '妻子 (Wife)',
        hanzi: '好。你别忘了拿手表和药。',
        pinyin: 'Hǎo. Nǐ bié wàngle ná shǒubiǎo hé yào.',
        english: 'OK. Don\'t forget your watch and medicine.',
        relatedWordIds: [71, 146, 1011, 1152, 108, 1105, 1134, 78, 1168]
      },
      {
        speaker: '丈夫 (Husband)',
        hanzi: '已经准备好了。这次旅游我们去几天？',
        pinyin: 'Yǐjīng zhǔnbèi hǎo le. Zhè cì lǚyóu wǒmen qù jǐ tiān?',
        english: 'All ready. How many days is this trip?',
        relatedWordIds: [1172, 1193, 71, 108, 279, 1023, 1094, 222, 167, 85, 207]
      },
      {
        speaker: '妻子 (Wife)',
        hanzi: '七天。那儿天气很好，每天都是晴天。',
        pinyin: 'Qī tiān. Nàr tiānqì hěn hǎo, měi tiān dōu shì qíngtiān.',
        english: 'Seven days. The weather there is lovely, sunny every day.',
        relatedWordIds: [160, 207, 140, 208, 79, 71, 1099, 41, 188, 1120]
      },
      {
        speaker: '丈夫 (Husband)',
        hanzi: '太好了！我们可以每天去游泳。',
        pinyin: 'Tài hǎo le! Wǒmen kěyǐ měi tiān qù yóuyǒng.',
        english: 'Great! We can go swimming every day.',
        relatedWordIds: [206, 71, 108, 222, 102, 1099, 207, 167, 1178]
      }
    ]
  },
  {
    id: 'moving-house',
    level: 3,
    title: '搬家与找房子',
    titleEn: 'Moving to a New Flat',
    category: 'Home & Living',
    description: 'Talk about moving house, a new neighbourhood and asking a friend for help.',
    icon: 'Home',
    keyVocabIds: [3009, 3081, 3133, 3397, 3119, 3123, 3049, 3094],
    lines: [
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '你好，下个星期我要搬家了，你有时间帮我吗？',
        pinyin: 'Nǐ hǎo, xià gè xīngqī wǒ yào bānjiā le, nǐ yǒu shíjiān bāng wǒ ma?',
        english: 'Hi, I\'m moving house next week. Do you have time to help me?',
        relatedWordIds: [147, 226, 60, 243, 221, 252, 3009, 108, 146, 1180, 1066, 1005, 115]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '当然可以！你的新家在哪儿？',
        pinyin: 'Dāngrán kěyǐ! Nǐ de xīn jiā zài nǎr?',
        english: 'Of course! Where is your new place?',
        relatedWordIds: [3081, 102, 146, 30, 242, 86, 271, 134]
      },
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '在公司附近的一个小区，离地铁站很近，上班方便多了。',
        pinyin: 'Zài gōngsī fùjìn de yí gè xiǎoqū, lí dìtiězhàn hěn jìn, shàngbān fāngbiàn duō le.',
        english: 'In a housing estate near my company, very close to the subway station. Getting to work will be much easier.',
        relatedWordIds: [271, 62, 3133, 30, 254, 60, 3397, 1089, 1035, 1186, 79, 1071, 176, 3119, 46, 108]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '太好了。房子有几层？有电梯吗？',
        pinyin: 'Tài hǎo le. Fángzi yǒu jǐ céng? Yǒu diàntī ma?',
        english: 'Great. How many floors does the building have? Is there an elevator?',
        relatedWordIds: [206, 71, 108, 3123, 263, 85, 3049, 3094, 115]
      },
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '一共十二层，我住在八层，有电梯，不用走楼梯。',
        pinyin: 'Yígòng shí\'èr céng, wǒ zhù zài bā céng, yǒu diàntī, búyòng zǒu lóutī.',
        english: 'Twelve floors in total. I live on the eighth, and there\'s an elevator, so no need to take the stairs.',
        relatedWordIds: [3423, 184, 49, 3049, 221, 294, 271, 2, 263, 3094, 3040, 1195, 3261]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '那就好。搬完家以后，我们一起去吃饭吧，我请客！',
        pinyin: 'Nà jiù hǎo. Bānwán jiā yǐhòu, wǒmen yìqǐ qù chīfàn ba, wǒ qǐngkè!',
        english: 'Good. After the move, let\'s go out to eat together. My treat!',
        relatedWordIds: [136, 1076, 71, 3007, 1148, 86, 3426, 222, 1173, 167, 21, 50, 4, 221, 3309]
      }
    ]
  },
  {
    id: 'seeing-doctor',
    level: 3,
    title: '医院看感冒',
    titleEn: 'Seeing a Doctor for a Cold',
    category: 'Hospital & Health',
    description: 'Describe symptoms, understand the doctor\'s advice and talk about rest and medicine.',
    icon: 'Stethoscope',
    keyVocabIds: [3139, 3115, 3390, 3198, 3079, 3412, 3489, 3046],
    lines: [
      {
        speaker: '医生 (Doctor)',
        hanzi: '你好，你哪儿不舒服？',
        pinyin: 'Nǐ hǎo, nǐ nǎr bù shūfu?',
        english: 'Hello, what seems to be the problem?',
        relatedWordIds: [147, 146, 134, 13, 1136]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '我感冒了，从昨天晚上开始发烧，头也很疼。',
        pinyin: 'Wǒ gǎnmào le, cóng zuótiān wǎnshang kāishǐ fāshāo, tóu yě hěn téng.',
        english: 'I have a cold. I\'ve had a fever since last night and my head hurts a lot.',
        relatedWordIds: [221, 3139, 108, 1024, 297, 217, 1078, 3115, 1145, 253, 79, 1140]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '我先给你检查一下。别担心，问题不大。',
        pinyin: 'Wǒ xiān gěi nǐ jiǎnchá yíxià. Bié dānxīn, wèntí bú dà.',
        english: 'Let me examine you first. Don\'t worry, it\'s nothing serious.',
        relatedWordIds: [221, 3390, 61, 146, 3198, 259, 1011, 3079, 220, 13, 25]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '需要住院吗？我明天还要参加一个重要的会议。',
        pinyin: 'Xūyào zhùyuàn ma? Wǒ míngtiān hái yào cānjiā yí gè zhòngyào de huìyì.',
        english: 'Do I need to stay in hospital? I have an important meeting tomorrow.',
        relatedWordIds: [3412, 3489, 115, 221, 129, 67, 252, 3046, 254, 60, 3485, 30, 3184]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '不用住院，但是你必须多休息，多喝水，每天记得吃药。',
        pinyin: 'Búyòng zhùyuàn, dànshì nǐ bìxū duō xiūxi, duō hē shuǐ, měi tiān jìde chī yào.',
        english: 'No need to stay in hospital, but you must rest more, drink plenty of water and remember to take your medicine every day.',
        relatedWordIds: [3040, 3489, 1031, 146, 3025, 46, 246, 77, 192, 1099, 207, 1065, 21, 1168]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '好的，我明白了。我会跟经理请假的。谢谢医生！',
        pinyin: 'Hǎo de, wǒ míngbai le. Wǒ huì gēn jīnglǐ qǐngjià de. Xièxie yīshēng!',
        english: 'OK, I understand. I\'ll ask my manager for time off. Thank you, doctor!',
        relatedWordIds: [71, 30, 221, 3271, 108, 82, 1045, 3218, 3308, 241, 256]
      }
    ]
  },
  {
    id: 'weekend-weather',
    level: 3,
    title: '周末计划和天气',
    titleEn: 'Weekend Plans & Weather',
    category: 'Weather',
    description: 'Make weekend plans, talk about the weather and change plans when it rains.',
    icon: 'CloudSun',
    keyVocabIds: [3486, 3072, 3289, 3323, 3357, 3351, 3404, 3151],
    lines: [
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '这个周末你打算做什么？',
        pinyin: 'Zhège zhōumò nǐ dǎsuàn zuò shénme?',
        english: 'What are you planning to do this weekend?',
        relatedWordIds: [281, 3486, 146, 3072, 299, 182]
      },
      {
        speaker: '丽丽 (Lili)',
        hanzi: '我想去爬山，听说山上的花特别漂亮。你想一起去吗？',
        pinyin: 'Wǒ xiǎng qù pá shān, tīngshuō shān shang de huā tèbié piàoliang. Nǐ xiǎng yìqǐ qù ma?',
        english: 'I want to go hiking. I hear the flowers on the mountain are especially beautiful. Do you want to come?',
        relatedWordIds: [221, 233, 167, 3289, 3323, 3357, 175, 30, 1057, 3351, 158, 146, 1173, 115]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '好啊！但是新闻说周六可能会下雨，还会刮大风。',
        pinyin: 'Hǎo a! Dànshì xīnwén shuō zhōuliù kěnéng huì xià yǔ, hái huì guā dà fēng.',
        english: 'Sure! But the news says it might rain on Saturday, and it will be windy too.',
        relatedWordIds: [71, 1001, 1031, 3404, 196, 1192, 113, 1082, 82, 227, 67, 3151, 25, 3129]
      },
      {
        speaker: '丽丽 (Lili)',
        hanzi: '那我们周日去吧。如果周日也下雨，我们就去看电影。',
        pinyin: 'Nà wǒmen zhōurì qù ba. Rúguǒ zhōurì yě xià yǔ, wǒmen jiù qù kàn diànyǐng.',
        english: 'Then let\'s go on Sunday. If it rains on Sunday too, we\'ll go to the cinema instead.',
        relatedWordIds: [136, 222, 1192, 172, 167, 4, 3319, 253, 227, 1076, 99, 38]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '这个办法好。我们几点出发？',
        pinyin: 'Zhège bànfǎ hǎo. Wǒmen jǐ diǎn chūfā?',
        english: 'Good idea. What time shall we set off?',
        relatedWordIds: [281, 3011, 71, 222, 85, 33, 3062]
      },
      {
        speaker: '丽丽 (Lili)',
        hanzi: '早上八点吧，别忘了带水和伞。',
        pinyin: 'Zǎoshang bā diǎn ba, bié wàngle dài shuǐ hé sǎn.',
        english: 'Eight in the morning. Don\'t forget to bring water and an umbrella.',
        relatedWordIds: [275, 2, 33, 4, 1011, 1152, 108, 3078, 192, 78, 3320]
      }
    ]
  },
  {
    id: 'bank-card',
    level: 3,
    title: '在银行办银行卡',
    titleEn: 'Opening a Bank Card',
    category: 'Banking',
    description: 'Open a bank card, show your passport and set up payments on your phone.',
    icon: 'CreditCard',
    keyVocabIds: [3010, 3260, 3467, 3437, 3174, 3225, 3412, 3073],
    lines: [
      {
        speaker: '职员 (Clerk)',
        hanzi: '您好，请问您要办什么？',
        pinyin: 'Nín hǎo, qǐngwèn nín yào bàn shénme?',
        english: 'Hello, what can I do for you?',
        relatedWordIds: [150, 71, 166, 252, 3010, 182]
      },
      {
        speaker: '马克 (Mark)',
        hanzi: '我是留学生，我想办一张银行卡。',
        pinyin: 'Wǒ shì liúxuéshēng, wǒ xiǎng bàn yì zhāng yínhángkǎ.',
        english: 'I\'m an international student and I\'d like to open a bank card.',
        relatedWordIds: [221, 188, 3260, 233, 3010, 254, 3467, 3437]
      },
      {
        speaker: '职员 (Clerk)',
        hanzi: '好的，请给我看一下您的护照。',
        pinyin: 'Hǎo de, qǐng gěi wǒ kàn yíxià nín de hùzhào.',
        english: 'Sure, please show me your passport.',
        relatedWordIds: [71, 30, 165, 61, 221, 99, 259, 150, 3174]
      },
      {
        speaker: '马克 (Mark)',
        hanzi: '给您。办卡需要多长时间？',
        pinyin: 'Gěi nín. Bàn kǎ xūyào duō cháng shíjiān?',
        english: 'Here you are. How long does it take to get the card?',
        relatedWordIds: [61, 150, 3010, 3225, 3412, 46, 1014, 186]
      },
      {
        speaker: '职员 (Clerk)',
        hanzi: '大概二十分钟。办好以后，您可以在手机上用这张卡买东西。',
        pinyin: 'Dàgài èrshí fēnzhōng. Bànhǎo yǐhòu, nín kěyǐ zài shǒujī shang yòng zhè zhāng kǎ mǎi dōngxi.',
        english: 'About twenty minutes. Once it\'s done, you can use this card to buy things on your phone.',
        relatedWordIds: [3073, 49, 184, 56, 3010, 71, 3426, 150, 102, 271, 189, 175, 3441, 279, 3467, 3225, 116, 40]
      },
      {
        speaker: '马克 (Mark)',
        hanzi: '太方便了！还有一个问题，我的电话号码要写在这儿吗？',
        pinyin: 'Tài fāngbiàn le! Hái yǒu yí gè wèntí, wǒ de diànhuà hàomǎ yào xiě zài zhèr ma?',
        english: 'That\'s so convenient! One more question: should I write my phone number here?',
        relatedWordIds: [206, 3119, 108, 67, 263, 254, 60, 220, 221, 30, 35, 3166, 252, 240, 271, 283, 115]
      },
      {
        speaker: '职员 (Clerk)',
        hanzi: '对，请写清楚，有问题我们会给您打电话。',
        pinyin: 'Duì, qǐng xiě qīngchu, yǒu wèntí wǒmen huì gěi nín dǎ diànhuà.',
        english: 'Yes, please write it clearly. We\'ll call you if there\'s a problem.',
        relatedWordIds: [44, 165, 240, 3307, 263, 220, 222, 82, 61, 150, 24]
      }
    ]
  },
  {
    id: 'exam-prep',
    level: 3,
    title: '准备考试',
    titleEn: 'Preparing for an Exam',
    category: 'School & Study',
    description: 'Talk about studying, grades and how to review for a test.',
    icon: 'BookOpen',
    keyVocabIds: [3134, 3363, 3343, 3275, 3390, 3236, 3252, 3091],
    lines: [
      {
        speaker: '老师 (Teacher)',
        hanzi: '下个星期就要考试了，你复习得怎么样了？',
        pinyin: 'Xià gè xīngqī jiù yào kǎoshì le, nǐ fùxí de zěnmeyàng le?',
        english: 'The exam is next week. How is your revision going?',
        relatedWordIds: [226, 60, 243, 1076, 252, 1081, 108, 146, 3134, 1032, 277]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我每天都在图书馆复习，但是数学还是有点儿难。',
        pinyin: 'Wǒ měi tiān dōu zài túshūguǎn fùxí, dànshì shùxué háishi yǒudiǎnr nán.',
        english: 'I revise in the library every day, but maths is still a bit hard.',
        relatedWordIds: [221, 1099, 207, 41, 271, 3363, 3134, 1031, 3343, 1052, 265, 3275]
      },
      {
        speaker: '老师 (Teacher)',
        hanzi: '你可以先看看课本上的练习，有不懂的地方就来问我。',
        pinyin: 'Nǐ kěyǐ xiān kànkan kèběn shang de liànxí, yǒu bù dǒng de dìfang jiù lái wèn wǒ.',
        english: 'Look at the exercises in the textbook first, and come and ask me about anything you don\'t understand.',
        relatedWordIds: [146, 102, 3390, 99, 3236, 175, 30, 3252, 263, 13, 1037, 3091, 1076, 106, 219, 221]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '谢谢老师。我上次的成绩不太好，这次一定要努力。',
        pinyin: 'Xièxie lǎoshī. Wǒ shàng cì de chéngjì bú tài hǎo, zhè cì yídìng yào nǔlì.',
        english: 'Thank you. My grade last time wasn\'t very good, so this time I\'ll really work hard.',
        relatedWordIds: [241, 107, 221, 175, 1023, 30, 3059, 13, 206, 71, 279, 3422, 252, 3286]
      },
      {
        speaker: '老师 (Teacher)',
        hanzi: '只要认真复习，你一定能考好。但是也要注意休息。',
        pinyin: 'Zhǐyào rènzhēn fùxí, nǐ yídìng néng kǎohǎo. Dànshì yě yào zhùyì xiūxi.',
        english: 'As long as you revise carefully, you\'ll do well. But make sure you rest too.',
        relatedWordIds: [3479, 3317, 3134, 146, 3422, 145, 1080, 71, 1031, 253, 252, 3488, 246]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '好的，我会早点儿睡觉的。',
        pinyin: 'Hǎo de, wǒ huì zǎo diǎnr shuìjiào de.',
        english: 'OK, I\'ll go to bed earlier.',
        relatedWordIds: [71, 30, 221, 82, 273, 33, 195]
      }
    ]
  },
  {
    id: 'ordering-food',
    level: 3,
    title: '在饭馆点菜',
    titleEn: 'Ordering at a Restaurant',
    category: 'Dining',
    description: 'Read a menu, ask what is good, talk about taste and pay the bill.',
    icon: 'Utensils',
    keyVocabIds: [3045, 3187, 3447, 3237, 3369, 3355, 3015, 3132],
    lines: [
      {
        speaker: '服务员 (Waiter)',
        hanzi: '这是菜单，你们想吃点儿什么？',
        pinyin: 'Zhè shì càidān, nǐmen xiǎng chī diǎnr shénme?',
        english: 'Here\'s the menu. What would you like to eat?',
        relatedWordIds: [279, 188, 3045, 148, 233, 21, 33, 182]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '我们第一次来，有什么好吃的菜吗？',
        pinyin: 'Wǒmen dì-yī cì lái, yǒu shénme hǎochī de cài ma?',
        english: 'It\'s our first time here. Are there any dishes you\'d recommend?',
        relatedWordIds: [222, 31, 254, 1023, 106, 263, 182, 72, 30, 16, 115]
      },
      {
        speaker: '服务员 (Waiter)',
        hanzi: '我们这儿的鸡和鱼都很有名，很多客人都喜欢。',
        pinyin: 'Wǒmen zhèr de jī hé yú dōu hěn yǒumíng, hěn duō kèrén dōu xǐhuan.',
        english: 'Our chicken and fish are both famous; lots of guests love them.',
        relatedWordIds: [222, 283, 30, 3187, 78, 1183, 41, 79, 3447, 46, 3237, 225]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '那我们要一个鸡、一条鱼，再来两碗米饭。鱼不要太甜。',
        pinyin: 'Nà wǒmen yào yí gè jī, yì tiáo yú, zài lái liǎng wǎn mǐfàn. Yú búyào tài tián.',
        english: 'Then we\'ll have the chicken, a fish and two bowls of rice. Not too sweet for the fish, please.',
        relatedWordIds: [136, 222, 252, 254, 60, 3187, 1143, 1183, 270, 106, 111, 3369, 125, 15, 206, 3355]
      },
      {
        speaker: '马克 (Mark)',
        hanzi: '我吃饱了！这些菜比我想的还好吃。',
        pinyin: 'Wǒ chībǎo le! Zhèxiē cài bǐ wǒ xiǎng de hái hǎochī.',
        english: 'I\'m full! The food was even better than I expected.',
        relatedWordIds: [221, 21, 3015, 108, 284, 16, 1009, 233, 30, 67, 72]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '服务员，我们吃好了，一共多少钱？今天我请客！',
        pinyin: 'Fúwùyuán, wǒmen chīhǎo le, yígòng duōshao qián? Jīntiān wǒ qǐngkè!',
        english: 'Waiter, we\'re finished. How much is it altogether? Today it\'s my treat!',
        relatedWordIds: [3132, 3456, 222, 21, 71, 108, 3423, 47, 164, 94, 221, 3309]
      }
    ]
  },
  {
    id: 'library',
    level: 3,
    title: '在图书馆借书',
    titleEn: 'Borrowing Books at the Library',
    category: 'School & Study',
    description: 'Ask for a book, borrow it with a card and agree when to give it back.',
    icon: 'Library',
    keyVocabIds: [3215, 3156, 3249, 3049, 3441, 3050, 3412, 3225],
    lines: [
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '老师，您好。我想借一本关于中国历史的书。',
        pinyin: 'Lǎoshī, nín hǎo. Wǒ xiǎng jiè yì běn guānyú Zhōngguó lìshǐ de shū.',
        english: 'Hello. I\'d like to borrow a book about Chinese history.',
        relatedWordIds: [107, 150, 71, 221, 233, 3215, 254, 10, 3156, 289, 3249, 30, 190]
      },
      {
        speaker: '图书馆老师 (Librarian)',
        hanzi: '历史书在三层，你可以用电脑查一下书的名字。',
        pinyin: 'Lìshǐ shū zài sān céng, nǐ kěyǐ yòng diànnǎo chá yíxià shū de míngzi.',
        english: 'History books are on the third floor. You can look up the title on the computer.',
        relatedWordIds: [3249, 190, 271, 173, 3049, 146, 102, 3441, 36, 3050, 259, 30, 130]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '我找到了！借书需要什么？',
        pinyin: 'Wǒ zhǎodào le! Jiè shū xūyào shénme?',
        english: 'I found it! What do I need to borrow it?',
        relatedWordIds: [221, 278, 29, 108, 3215, 190, 3412, 182]
      },
      {
        speaker: '图书馆老师 (Librarian)',
        hanzi: '需要你的学生卡。这本书可以借三个星期。',
        pinyin: 'Xūyào nǐ de xuésheng kǎ. Zhè běn shū kěyǐ jiè sān gè xīngqī.',
        english: 'Your student card. You can borrow this book for three weeks.',
        relatedWordIds: [3412, 146, 30, 248, 3225, 279, 10, 190, 102, 3215, 173, 60, 243]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '如果三个星期看不完，怎么办？',
        pinyin: 'Rúguǒ sān gè xīngqī kàn bu wán, zěnme bàn?',
        english: 'What if I can\'t finish it in three weeks?',
        relatedWordIds: [3319, 173, 60, 243, 99, 13, 1148, 3464]
      },
      {
        speaker: '图书馆老师 (Librarian)',
        hanzi: '你可以在网站上再借一次。但是要注意，别忘了还书。',
        pinyin: 'Nǐ kěyǐ zài wǎngzhàn shang zài jiè yí cì. Dànshì yào zhùyì, bié wàngle huán shū.',
        english: 'You can renew it once on the website. But be careful not to forget to return it.',
        relatedWordIds: [146, 102, 271, 3373, 175, 270, 3215, 254, 1023, 1031, 252, 3488, 1011, 1152, 108, 67, 190]
      }
    ]
  },
  {
    id: 'spring-festival',
    level: 3,
    title: '过春节',
    titleEn: 'Celebrating the Spring Festival',
    category: 'Festivals',
    description: 'Talk about going home for the holiday, family meals and festival customs.',
    icon: 'Sparkles',
    keyVocabIds: [3208, 3144, 3062, 3159, 3371, 3074, 3422, 3177],
    lines: [
      {
        speaker: '大卫 (David)',
        hanzi: '快过春节了，你回家吗？',
        pinyin: 'Kuài guò Chūnjié le, nǐ huí jiā ma?',
        english: 'The Spring Festival is coming. Are you going home?',
        relatedWordIds: [1084, 1047, 3208, 108, 146, 81, 86, 115]
      },
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '回！我已经买好了高铁票，下个星期一出发。',
        pinyin: 'Huí! Wǒ yǐjīng mǎihǎole gāotiě piào, xià gè xīngqīyī chūfā.',
        english: 'Yes! I\'ve already bought my high-speed rail ticket. I\'m leaving next Monday.',
        relatedWordIds: [81, 221, 1172, 116, 71, 108, 3144, 1116, 226, 60, 243, 254, 3062]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '你们家过节的时候做什么？',
        pinyin: 'Nǐmen jiā guòjié de shíhou zuò shénme?',
        english: 'What does your family do for the festival?',
        relatedWordIds: [148, 86, 3159, 30, 185, 299, 182]
      },
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '一家人一起吃饭、包饺子、看电视上的晚会。大人还会给孩子们钱。',
        pinyin: 'Yì jiā rén yìqǐ chīfàn, bāo jiǎozi, kàn diànshì shang de wǎnhuì. Dàren hái huì gěi háizimen qián.',
        english: 'The whole family eats together, makes dumplings and watches the gala on TV. The adults also give the children money.',
        relatedWordIds: [254, 87, 1173, 21, 50, 1007, 90, 99, 37, 175, 30, 3371, 3074, 67, 82, 61, 68, 124, 164]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '听起来很有意思！我还没在中国过过春节。',
        pinyin: 'Tīng qǐlai hěn yǒu yìsi! Wǒ hái méi zài Zhōngguó guòguo Chūnjié.',
        english: 'Sounds like fun! I\'ve never spent the Spring Festival in China.',
        relatedWordIds: [209, 1118, 79, 1179, 221, 67, 271, 289, 1047, 3208]
      },
      {
        speaker: '小林 (Xiao Lin)',
        hanzi: '那你跟我一起回家吧！我爸爸妈妈一定很欢迎你。',
        pinyin: 'Nà nǐ gēn wǒ yìqǐ huí jiā ba! Wǒ bàba māma yídìng hěn huānyíng nǐ.',
        english: 'Then come home with me! My parents will definitely welcome you.',
        relatedWordIds: [136, 146, 1045, 221, 1173, 81, 86, 4, 3, 114, 3422, 79, 3177]
      }
    ]
  },
  {
    id: 'job-interview',
    level: 4,
    title: '工作面试',
    titleEn: 'Job Interview',
    category: 'Work',
    description: 'Answer interview questions about your experience, strengths and goals.',
    icon: 'Briefcase',
    keyVocabIds: [4024, 4029, 4969, 4396, 4193, 4399, 4215, 4930],
    lines: [
      {
        speaker: '经理 (Manager)',
        hanzi: '请坐。先简单介绍一下你自己吧。',
        pinyin: 'Qǐng zuò. Xiān jiǎndān jièshào yíxià nǐ zìjǐ ba.',
        english: 'Please have a seat. First, tell me a little about yourself.',
        relatedWordIds: [165, 298, 3390, 3199, 1069, 259, 146, 1194, 4]
      },
      {
        speaker: '李娜 (Li Na)',
        hanzi: '好的。我叫李娜，去年大学本科毕业，专业是经济。',
        pinyin: 'Hǎo de. Wǒ jiào Lǐ Nà, qùnián dàxué běnkē bìyè, zhuānyè shì jīngjì.',
        english: 'Sure. My name is Li Na. I graduated with a bachelor\'s degree last year, and my major was economics.',
        relatedWordIds: [71, 30, 221, 91, 168, 27, 4024, 4029, 4969, 188, 4396]
      },
      {
        speaker: '经理 (Manager)',
        hanzi: '你以前有没有这方面的工作经验？',
        pinyin: 'Nǐ yǐqián yǒu méiyǒu zhè fāngmiàn de gōngzuò jīngyàn?',
        english: 'Do you have any work experience in this area?',
        relatedWordIds: [146, 3427, 263, 122, 279, 4193, 30, 63, 4399]
      },
      {
        speaker: '李娜 (Li Na)',
        hanzi: '上大学的时候，我在一家公司打过工，主要负责整理材料和联系顾客。',
        pinyin: 'Shàng dàxué de shíhou, wǒ zài yì jiā gōngsī dǎguo gōng, zhǔyào fùzé zhěnglǐ cáiliào hé liánxì gùkè.',
        english: 'At university I worked part-time at a company, mainly organizing documents and contacting customers.',
        relatedWordIds: [175, 27, 30, 185, 221, 271, 254, 86, 62, 1027, 1047, 3487, 4215, 4930, 4061, 78, 4470, 4266]
      },
      {
        speaker: '经理 (Manager)',
        hanzi: '你觉得自己有什么优点和缺点？',
        pinyin: 'Nǐ juéde zìjǐ yǒu shénme yōudiǎn hé quēdiǎn?',
        english: 'What do you think your strengths and weaknesses are?',
        relatedWordIds: [146, 96, 1194, 263, 182, 4881, 78, 4604]
      },
      {
        speaker: '李娜 (Li Na)',
        hanzi: '我做事很认真，也很有耐心。缺点是有时候太紧张，不过我正在努力改变。',
        pinyin: 'Wǒ zuò shì hěn rènzhēn, yě hěn yǒu nàixīn. Quēdiǎn shì yǒu shíhou tài jǐnzhāng, búguò wǒ zhèngzài nǔlì gǎibiàn.',
        english: 'I\'m conscientious and patient. My weakness is that I sometimes get too nervous, but I\'m working hard to change that.',
        relatedWordIds: [221, 299, 187, 79, 3317, 253, 263, 4521, 4604, 188, 1180, 206, 4391, 4047, 286, 3286, 4219]
      },
      {
        speaker: '经理 (Manager)',
        hanzi: '好的，谢谢你。我们会在一周内通知你面试结果。',
        pinyin: 'Hǎo de, xièxie nǐ. Wǒmen huì zài yì zhōu nèi tōngzhī nǐ miànshì jiéguǒ.',
        english: 'OK, thank you. We\'ll let you know the result of the interview within a week.',
        relatedWordIds: [71, 30, 241, 146, 222, 82, 271, 254, 1192, 4528, 4745, 4510, 4382]
      }
    ]
  },
  {
    id: 'trip-planning',
    level: 4,
    title: '安排旅行',
    titleEn: 'Planning a Trip',
    category: 'Travel',
    description: 'Plan a holiday trip, compare train and plane, and book a hotel.',
    icon: 'Plane',
    keyVocabIds: [4285, 4490, 4964, 4911, 4571, 4540, 4403, 4500],
    lines: [
      {
        speaker: '小张 (Xiao Zhang)',
        hanzi: '寒假快到了，我们一起去旅行吧！',
        pinyin: 'Hánjià kuài dào le, wǒmen yìqǐ qù lǚxíng ba!',
        english: 'The winter holiday is almost here. Let\'s go on a trip together!',
        relatedWordIds: [4285, 1084, 29, 108, 222, 1173, 167, 4490, 4]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '好主意！我一直想去云南，听说那里的气候很暖和，景色也很美。',
        pinyin: 'Hǎo zhǔyi! Wǒ yìzhí xiǎng qù Yúnnán, tīngshuō nàli de qìhòu hěn nuǎnhuo, jǐngsè yě hěn měi.',
        english: 'Great idea! I\'ve always wanted to go to Yunnan. I hear the climate there is warm and the scenery is beautiful.',
        relatedWordIds: [71, 4964, 221, 3434, 233, 167, 4911, 3274, 3357, 139, 30, 4571, 79, 4540, 4403, 253, 4500]
      },
      {
        speaker: '小张 (Xiao Zhang)',
        hanzi: '我们坐飞机还是坐高铁？',
        pinyin: 'Wǒmen zuò fēijī háishi zuò gāotiě?',
        english: 'Shall we fly or take the high-speed train?',
        relatedWordIds: [222, 298, 54, 1052, 3144]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '坐飞机比较快，不过节假日机票价格往往很高。我们最好提前订票。',
        pinyin: 'Zuò fēijī bǐjiào kuài, búguò jiéjiàrì jīpiào jiàgé wǎngwǎng hěn gāo. Wǒmen zuìhǎo tíqián dìng piào.',
        english: 'Flying is faster, but plane tickets are often expensive in the holidays. We\'d better book in advance.',
        relatedWordIds: [298, 54, 3021, 1084, 4047, 4383, 1064, 4346, 4766, 79, 1041, 222, 3496, 4730, 4163, 1116]
      },
      {
        speaker: '小张 (Xiao Zhang)',
        hanzi: '没问题，我来查一下航班。酒店你来负责，好吗？',
        pinyin: 'Méi wèntí, wǒ lái chá yíxià hángbān. Jiǔdiàn nǐ lái fùzé, hǎo ma?',
        english: 'No problem, I\'ll look up flights. Could you take care of the hotel?',
        relatedWordIds: [220, 221, 106, 3050, 259, 4289, 1075, 146, 4215, 71, 115]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '行。我会找一家离景区近、交通方便的。',
        pinyin: 'Xíng. Wǒ huì zhǎo yì jiā lí jǐngqū jìn, jiāotōng fāngbiàn de.',
        english: 'Sure. I\'ll find one close to the scenic area with good transport.',
        relatedWordIds: [3408, 221, 82, 278, 254, 86, 1089, 4402, 1071, 4372, 3119, 30]
      }
    ]
  },
  {
    id: 'online-shopping',
    level: 4,
    title: '网购与快递',
    titleEn: 'Online Shopping & Delivery',
    category: 'Shopping',
    description: 'Talk about shopping online, a late parcel and returning an item.',
    icon: 'Package',
    keyVocabIds: [4765, 4443, 4498, 4955, 4753, 4644, 4867, 4508],
    lines: [
      {
        speaker: '妈妈 (Mum)',
        hanzi: '你又网购了？门口有你的快递。',
        pinyin: 'Nǐ yòu wǎnggòu le? Ménkǒu yǒu nǐ de kuàidì.',
        english: 'Have you been shopping online again? There\'s a parcel for you at the door.',
        relatedWordIds: [146, 3449, 4765, 108, 1101, 263, 30, 4443]
      },
      {
        speaker: '儿子 (Son)',
        hanzi: '太好了，我等了一个星期了！这是我买的毛衣。',
        pinyin: 'Tài hǎo le, wǒ děngle yí gè xīngqī le! Zhè shì wǒ mǎi de máoyī.',
        english: 'Great, I\'ve been waiting a whole week! It\'s the sweater I bought.',
        relatedWordIds: [206, 71, 108, 221, 1034, 254, 60, 243, 279, 188, 116, 30, 4498]
      },
      {
        speaker: '妈妈 (Mum)',
        hanzi: '网上的东西虽然便宜，但是质量不一定好。',
        pinyin: 'Wǎng shang de dōngxi suīrán piányi, dànshì zhìliàng bù yídìng hǎo.',
        english: 'Things online are cheap, but the quality isn\'t always good.',
        relatedWordIds: [1151, 30, 40, 1138, 157, 1031, 4955, 13, 3422, 71]
      },
      {
        speaker: '儿子 (Son)',
        hanzi: '啊，颜色跟图片上的不一样，而且有点儿小。',
        pinyin: 'Ā, yánsè gēn túpiàn shang de bù yíyàng, érqiě yǒudiǎnr xiǎo.',
        english: 'Oh, the colour is different from the picture, and it\'s a bit small.',
        relatedWordIds: [1001, 1166, 1045, 4753, 175, 30, 13, 3425, 3111, 265, 234]
      },
      {
        speaker: '妈妈 (Mum)',
        hanzi: '那你可以申请换一件吗？',
        pinyin: 'Nà nǐ kěyǐ shēnqǐng huàn yí jiàn ma?',
        english: 'Can you ask to exchange it, then?',
        relatedWordIds: [136, 146, 102, 4644, 3180, 254, 89, 115]
      },
      {
        speaker: '儿子 (Son)',
        hanzi: '可以，七天以内免费换。我马上联系网站的工作人员。',
        pinyin: 'Kěyǐ, qī tiān yǐnèi miǎnfèi huàn. Wǒ mǎshàng liánxì wǎngzhàn de gōngzuò rényuán.',
        english: 'Yes, exchanges are free within seven days. I\'ll contact the website\'s staff right away.',
        relatedWordIds: [102, 160, 207, 4867, 4508, 3180, 221, 3266, 4470, 3373, 30, 63, 4612]
      }
    ]
  },
  {
    id: 'protect-environment',
    level: 4,
    title: '保护环境',
    titleEn: 'Protecting the Environment',
    category: 'Society',
    description: 'Discuss pollution, saving resources and small things everyone can do.',
    icon: 'Leaf',
    keyVocabIds: [4305, 4162, 4780, 4848, 4437, 4955, 4618, 4014],
    lines: [
      {
        speaker: '记者 (Reporter)',
        hanzi: '您好，我们正在做一个关于环保的调查。您觉得现在的污染严重吗？',
        pinyin: 'Nín hǎo, wǒmen zhèngzài zuò yí gè guānyú huánbǎo de diàochá. Nín juéde xiànzài de wūrǎn yánzhòng ma?',
        english: 'Hello, we\'re doing a survey about the environment. Do you think pollution is serious nowadays?',
        relatedWordIds: [150, 71, 222, 286, 299, 254, 60, 3156, 4305, 30, 4162, 96, 232, 4780, 4848, 115]
      },
      {
        speaker: '王先生 (Mr Wang)',
        hanzi: '我觉得比以前好一些了，但是空气质量有时候还是不太好。',
        pinyin: 'Wǒ juéde bǐ yǐqián hǎo yìxiē le, dànshì kōngqì zhìliàng yǒu shíhou háishi bú tài hǎo.',
        english: 'I think it\'s better than before, but the air quality still isn\'t very good sometimes.',
        relatedWordIds: [221, 96, 1009, 3427, 71, 262, 108, 1031, 4437, 4955, 1180, 1052, 13, 206]
      },
      {
        speaker: '记者 (Reporter)',
        hanzi: '在日常生活中，您是怎么保护环境的？',
        pinyin: 'Zài rìcháng shēnghuó zhōng, nín shì zěnme bǎohù huánjìng de?',
        english: 'In daily life, how do you protect the environment?',
        relatedWordIds: [271, 4618, 3329, 3481, 150, 188, 276, 4014, 3179, 30]
      },
      {
        speaker: '王先生 (Mr Wang)',
        hanzi: '我平时少开车，多坐公共汽车或者骑自行车。买东西的时候也很少用塑料袋。',
        pinyin: 'Wǒ píngshí shǎo kāichē, duō zuò gōnggòng qìchē huòzhě qí zìxíngchē. Mǎi dōngxi de shíhou yě hěn shǎo yòng sùliàodài.',
        english: 'I usually avoid driving and take the bus or ride a bike instead. I rarely use plastic bags when shopping.',
        relatedWordIds: [221, 3295, 180, 98, 46, 298, 4252, 3303, 3186, 3297, 3491, 116, 40, 30, 185, 253, 79, 3441, 4705]
      },
      {
        speaker: '记者 (Reporter)',
        hanzi: '您对大家有什么建议吗？',
        pinyin: 'Nín duì dàjiā yǒu shénme jiànyì ma?',
        english: 'Do you have any advice for everyone?',
        relatedWordIds: [150, 44, 26, 263, 182, 4354, 115]
      },
      {
        speaker: '王先生 (Mr Wang)',
        hanzi: '保护环境不仅是国家的责任，也是每个人的责任。我们应该从小事做起，比如节约用水。',
        pinyin: 'Bǎohù huánjìng bùjǐn shì guójiā de zérèn, yě shì měi gè rén de zérèn. Wǒmen yīnggāi cóng xiǎo shì zuò qǐ, bǐrú jiéyuē yòng shuǐ.',
        english: 'Protecting the environment isn\'t only the country\'s responsibility; it\'s everyone\'s. We should start with small things, like saving water.',
        relatedWordIds: [4014, 3179, 4055, 188, 3158, 30, 4920, 253, 1099, 60, 170, 222, 3439, 1025, 187, 299, 3301, 3023, 4384, 3441, 192]
      }
    ]
  },
  {
    id: 'birthday-party',
    level: 4,
    title: '邀请朋友参加聚会',
    titleEn: 'Inviting a Friend to a Party',
    category: 'Friends',
    description: 'Invite someone to a birthday party, accept politely and discuss a gift.',
    icon: 'PartyPopper',
    keyVocabIds: [4858, 4415, 4412, 4013, 4977, 4203, 4432, 4408],
    lines: [
      {
        speaker: '小雨 (Xiaoyu)',
        hanzi: '这个星期六是我的生日，我想邀请你来参加我的生日聚会。',
        pinyin: 'Zhège xīngqīliù shì wǒ de shēngrì, wǒ xiǎng yāoqǐng nǐ lái cānjiā wǒ de shēngrì jùhuì.',
        english: 'This Saturday is my birthday, and I\'d like to invite you to my birthday party.',
        relatedWordIds: [281, 243, 113, 188, 221, 30, 1130, 233, 4858, 146, 106, 3046, 4415]
      },
      {
        speaker: '杰克 (Jack)',
        hanzi: '谢谢你的邀请！聚会在哪儿举行？',
        pinyin: 'Xièxie nǐ de yāoqǐng! Jùhuì zài nǎr jǔxíng?',
        english: 'Thanks for the invitation! Where is the party being held?',
        relatedWordIds: [241, 146, 30, 4858, 4415, 271, 134, 4412]
      },
      {
        speaker: '小雨 (Xiaoyu)',
        hanzi: '在我家，晚上七点开始。我准备了很多好吃的，还有蛋糕。',
        pinyin: 'Zài wǒ jiā, wǎnshang qī diǎn kāishǐ. Wǒ zhǔnbèile hěn duō hǎochī de, hái yǒu dàngāo.',
        english: 'At my home, starting at seven in the evening. I\'ve prepared lots of tasty food, and there\'ll be cake.',
        relatedWordIds: [271, 221, 86, 217, 160, 33, 1078, 1193, 108, 79, 46, 72, 30, 67, 263, 3080]
      },
      {
        speaker: '杰克 (Jack)',
        hanzi: '太棒了！我一定准时到。你最近对什么感兴趣？我想送你一份礼物。',
        pinyin: 'Tài bàng le! Wǒ yídìng zhǔnshí dào. Nǐ zuìjìn duì shénme gǎn xìngqù? Wǒ xiǎng sòng nǐ yí fèn lǐwù.',
        english: 'Fantastic! I\'ll definitely be on time. What are you into lately? I\'d like to get you a present.',
        relatedWordIds: [206, 4013, 108, 221, 3422, 4977, 29, 146, 3498, 44, 182, 3137, 233, 1137, 254, 4203, 3248]
      },
      {
        speaker: '小雨 (Xiaoyu)',
        hanzi: '你太客气了，人来就行，不用带礼物。',
        pinyin: 'Nǐ tài kèqi le, rén lái jiù xíng, búyòng dài lǐwù.',
        english: 'That\'s very kind, but just come. There\'s no need to bring a gift.',
        relatedWordIds: [146, 206, 4432, 108, 170, 106, 1076, 3408, 3040, 3078, 3248]
      },
      {
        speaker: '杰克 (Jack)',
        hanzi: '那可不行！我就是想让你开心一下。',
        pinyin: 'Nà kě bùxíng! Wǒ jiùshì xiǎng ràng nǐ kāixīn yíxià.',
        english: 'No way! I just want to make you happy.',
        relatedWordIds: [136, 3231, 3043, 221, 4408, 233, 1122, 146, 3229, 259]
      }
    ]
  },
  {
    id: 'renting-flat',
    level: 4,
    title: '租房子',
    titleEn: 'Renting a Flat',
    category: 'Home & Living',
    description: 'Ask a landlord about rent, furniture and the neighbourhood before signing.',
    icon: 'KeyRound',
    keyVocabIds: [4092, 4434, 4093, 4335, 4196, 4199, 4481, 4209],
    lines: [
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '您好，我在网上看到您的房子出租，我想来看看。',
        pinyin: 'Nín hǎo, wǒ zài wǎng shang kàndào nín de fángzi chūzū, wǒ xiǎng lái kànkan.',
        english: 'Hello, I saw online that your flat is for rent and I\'d like to come and see it.',
        relatedWordIds: [150, 71, 221, 271, 1151, 99, 29, 30, 3123, 4092, 233, 106]
      },
      {
        speaker: '房东 (Landlord)',
        hanzi: '欢迎！这个房子有两个房间，客厅和厨房都很大，家具也是新的。',
        pinyin: 'Huānyíng! Zhège fángzi yǒu liǎng gè fángjiān, kètīng hé chúfáng dōu hěn dà, jiājù yě shì xīn de.',
        english: 'Welcome! The flat has two bedrooms, a big living room and kitchen, and the furniture is new.',
        relatedWordIds: [3177, 281, 3123, 263, 111, 60, 52, 4434, 78, 4093, 41, 79, 25, 4335, 253, 188, 242, 30]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '房租一个月多少钱？水电费也在里面吗？',
        pinyin: 'Fángzū yí gè yuè duōshao qián? Shuǐdiàn fèi yě zài lǐmian ma?',
        english: 'How much is the rent per month? Does it include water and electricity?',
        relatedWordIds: [4196, 254, 60, 269, 47, 164, 192, 3093, 4199, 253, 271, 1090, 115]
      },
      {
        speaker: '房东 (Landlord)',
        hanzi: '一个月四千五，水电费另外付。',
        pinyin: 'Yí gè yuè sìqiān wǔ, shuǐdiàn fèi lìngwài fù.',
        english: 'Four thousand five hundred a month; water and electricity are paid separately.',
        relatedWordIds: [254, 60, 269, 198, 162, 223, 192, 3093, 4199, 4481, 4209]
      },
      {
        speaker: '小美 (Xiaomei)',
        hanzi: '价格有点儿高。如果我租一年，能不能便宜一点儿？',
        pinyin: 'Jiàgé yǒudiǎnr gāo. Rúguǒ wǒ zū yì nián, néng bu néng piányi yìdiǎnr?',
        english: 'The price is a bit high. If I rent for a year, could you make it a little cheaper?',
        relatedWordIds: [4346, 265, 1041, 3319, 221, 4986, 254, 149, 145, 13, 157, 261]
      },
      {
        speaker: '房东 (Landlord)',
        hanzi: '好吧，租一年的话，每个月四千二。这附近交通方便，周围环境也很安静。',
        pinyin: 'Hǎo ba, zū yì nián dehuà, měi gè yuè sìqiān èr. Zhè fùjìn jiāotōng fāngbiàn, zhōuwéi huánjìng yě hěn ānjìng.',
        english: 'All right, for a year it\'s four thousand two hundred a month. Transport is convenient here, and the area is quiet.',
        relatedWordIds: [71, 4, 4986, 254, 149, 3086, 1099, 60, 269, 198, 162, 49, 279, 3133, 4372, 3119, 4963, 3179, 253, 79, 3004]
      }
    ]
  },
  {
    id: 'football-match',
    level: 4,
    title: '看足球比赛',
    titleEn: 'Watching a Football Match',
    category: 'Sport',
    description: 'Talk about a match, cheer for your team and react to winning or losing.',
    icon: 'Trophy',
    keyVocabIds: [4073, 4591, 4592, 4435, 4874, 4174, 4177, 4464],
    lines: [
      {
        speaker: '杰克 (Jack)',
        hanzi: '今天晚上有一场足球比赛，我们一起去体育馆看吧！',
        pinyin: 'Jīntiān wǎnshang yǒu yì chǎng zúqiú bǐsài, wǒmen yìqǐ qù tǐyùguǎn kàn ba!',
        english: 'There\'s a football match tonight. Let\'s go and watch it at the stadium together!',
        relatedWordIds: [94, 217, 263, 254, 4073, 1197, 3024, 222, 1173, 167, 3354, 99, 4]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '好啊！我是这个球队的球迷，我觉得他们肯定能赢。',
        pinyin: 'Hǎo a! Wǒ shì zhège qiúduì de qiúmí, wǒ juéde tāmen kěndìng néng yíng.',
        english: 'Sure! I\'m a fan of this team, and I think they\'ll definitely win.',
        relatedWordIds: [71, 1001, 221, 188, 281, 4591, 30, 4592, 96, 203, 4435, 145, 4874]
      },
      {
        speaker: '杰克 (Jack)',
        hanzi: '不一定，对方的队员也很厉害，上次我们输了。',
        pinyin: 'Bù yídìng, duìfāng de duìyuán yě hěn lìhai, shàng cì wǒmen shū le.',
        english: 'Not necessarily. The other team\'s players are very good too; we lost last time.',
        relatedWordIds: [13, 3422, 4174, 30, 4177, 253, 79, 4464, 175, 1023, 222, 4687, 108]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '快看！进球了！加油！加油！',
        pinyin: 'Kuài kàn! Jìn qiú le! Jiāyóu! Jiāyóu!',
        english: 'Look! A goal! Come on! Come on!',
        relatedWordIds: [1084, 99, 1070, 1121, 108, 4342]
      },
      {
        speaker: '杰克 (Jack)',
        hanzi: '太精彩了！观众都站起来了。',
        pinyin: 'Tài jīngcǎi le! Guānzhòng dōu zhàn qǐlai le.',
        english: 'Brilliant! The whole crowd is on its feet.',
        relatedWordIds: [206, 4395, 108, 4271, 41, 1186, 1118]
      },
      {
        speaker: '小王 (Xiao Wang)',
        hanzi: '比赛结束了，我们赢了！今天晚上我太激动了，肯定睡不着。',
        pinyin: 'Bǐsài jiéshù le, wǒmen yíng le! Jīntiān wǎnshang wǒ tài jīdòng le, kěndìng shuì bu zháo.',
        english: 'The match is over and we won! I\'m so excited tonight I definitely won\'t be able to sleep.',
        relatedWordIds: [3024, 3212, 108, 222, 4874, 94, 217, 221, 206, 4322, 4435, 194, 13, 1190]
      }
    ]
  },
  {
    id: 'work-stress',
    level: 4,
    title: '工作压力',
    titleEn: 'Stress at Work',
    category: 'Work',
    description: 'Talk about overtime, pressure at work and ways to relax.',
    icon: 'Coffee',
    keyVocabIds: [4840, 4614, 4334, 4719, 4005, 4047, 4056, 4461],
    lines: [
      {
        speaker: '同事 (Colleague)',
        hanzi: '你最近看起来很累，是不是工作压力太大了？',
        pinyin: 'Nǐ zuìjìn kàn qǐlai hěn lèi, shì bu shì gōngzuò yālì tài dà le?',
        english: 'You look tired lately. Is the pressure at work too much?',
        relatedWordIds: [146, 3498, 99, 1118, 79, 1088, 188, 13, 63, 4840, 206, 25, 108]
      },
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '是啊，这个月任务特别多，我每天都要加班到晚上十点。',
        pinyin: 'Shì a, zhège yuè rènwu tèbié duō, wǒ měi tiān dōu yào jiābān dào wǎnshang shí diǎn.',
        english: 'Yes, there\'s a lot of work this month. I have to work overtime until ten every night.',
        relatedWordIds: [188, 1001, 281, 269, 4614, 3351, 46, 221, 1099, 207, 41, 252, 4334, 29, 217, 184, 33]
      },
      {
        speaker: '同事 (Colleague)',
        hanzi: '这样下去对身体不好。你应该跟经理谈谈，安排一下时间。',
        pinyin: 'Zhèyàng xiàqu duì shēntǐ bù hǎo. Nǐ yīnggāi gēn jīnglǐ tántan, ānpái yíxià shíjiān.',
        english: 'Carrying on like this is bad for your health. You should talk to the manager and sort out your schedule.',
        relatedWordIds: [1189, 1160, 44, 1129, 13, 71, 146, 3439, 1045, 3218, 4719, 4005, 259, 186]
      },
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '你说得对。不过我也怕经理对我不满。',
        pinyin: 'Nǐ shuō de duì. Búguò wǒ yě pà jīnglǐ duì wǒ bùmǎn.',
        english: 'You\'re right. But I\'m also afraid the manager will be unhappy with me.',
        relatedWordIds: [146, 196, 1032, 44, 4047, 221, 253, 3290, 3218, 4056]
      },
      {
        speaker: '同事 (Colleague)',
        hanzi: '别担心，经理很理解大家。周末你也要好好放松，去健身房运动运动。',
        pinyin: 'Bié dānxīn, jīnglǐ hěn lǐjiě dàjiā. Zhōumò nǐ yě yào hǎohǎo fàngsōng, qù jiànshēnfáng yùndòng yùndòng.',
        english: 'Don\'t worry, the manager is very understanding. You should relax properly at the weekend too, and get some exercise at the gym.',
        relatedWordIds: [1011, 3079, 3218, 79, 4461, 26, 3486, 146, 253, 252, 4291, 4198, 167, 4353, 1185]
      },
      {
        speaker: '小李 (Xiao Li)',
        hanzi: '好主意！谢谢你的建议。',
        pinyin: 'Hǎo zhǔyi! Xièxie nǐ de jiànyì.',
        english: 'Good idea! Thanks for the advice.',
        relatedWordIds: [71, 4964, 241, 146, 30, 4354]
      }
    ]
  }
];
