import { SituationDialogue } from '../types';

export const SITUATIONAL_PACKS: SituationDialogue[] = [
  {
    id: 'greetings',
    title: '问候与客套',
    titleEn: 'Greetings & Politeness',
    category: 'Greetings',
    description: 'Master essential everyday Chinese greetings, politeness phrases, and saying goodbye.',
    icon: 'HandHeart',
    keyVocabIds: [239, 117, 242, 29, 78, 203, 148],
    lines: [
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '您好！很高兴认识你。',
        pinyin: 'Nín hǎo! Hěn gāoxìng rènshi nǐ.',
        english: 'Hello (respectful)! Very glad to meet you.',
        relatedWordIds: [242, 117, 125, 97, 273, 239]
      },
      {
        speaker: '李友 (Li You)',
        hanzi: '你好！认识你我也很高兴。',
        pinyin: 'Nǐ hǎo! Rènshi nǐ wǒ yě hěn gāoxìng.',
        english: 'Hello! I am also very glad to meet you.',
        relatedWordIds: [239, 117, 273, 97]
      },
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '请进，请喝茶！',
        pinyin: 'Qǐng jìn, qǐng hē chá!',
        english: 'Please come in, please have some tea!',
        relatedWordIds: [264, 156, 123, 32]
      },
      {
        speaker: '李友 (Li You)',
        hanzi: '谢谢！太客气了。',
        pinyin: 'Xièxie! Tài kèqi le.',
        english: 'Thank you! You are so polite.',
        relatedWordIds: [29, 182]
      },
      {
        speaker: '王朋 (Wang Peng)',
        hanzi: '不客气！我们明天见。',
        pinyin: 'Búkèqi! Wǒmen míngtiān jiàn.',
        english: 'You are welcome! See you tomorrow.',
        relatedWordIds: [29, 216, 148]
      }
    ]
  },
  {
    id: 'self-intro',
    title: '自我介绍',
    titleEn: 'Self Introduction',
    category: 'Self Introduction',
    description: 'Learn how to state your name, nationality, occupation, and hobbies in Mandarin.',
    icon: 'UserCheck',
    keyVocabIds: [152, 214, 108, 109, 181, 2, 1],
    lines: [
      {
        speaker: '大卫 (David)',
        hanzi: '你好！我叫大卫，你叫什么名字？',
        pinyin: 'Nǐ hǎo! Wǒ jiào Dàwèi, nǐ jiào shénme míngzi?',
        english: 'Hello! My name is David, what is your name?',
        relatedWordIds: [239, 117, 152, 291, 214]
      },
      {
        speaker: '张华 (Zhang Hua)',
        hanzi: '我叫张华。你是哪国人？',
        pinyin: 'Wǒ jiào Zhāng Huá. Nǐ shì nǎ guó rén?',
        english: 'My name is Zhang Hua. Which country are you from?',
        relatedWordIds: [152, 218, 108, 272]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我是美国人，我是大学生。',
        pinyin: 'Wǒ shì Měiguórén, wǒ shì dàxuéshēng.',
        english: 'I am American, I am a university student.',
        relatedWordIds: [56, 108, 272]
      },
      {
        speaker: '张华 (Zhang Hua)',
        hanzi: '你的爱好是什么？',
        pinyin: 'Nǐ de àihào shì shénme?',
        english: 'What are your hobbies?',
        relatedWordIds: [59, 2, 291]
      },
      {
        speaker: '大卫 (David)',
        hanzi: '我爱学习汉语，也喜欢唱歌。',
        pinyin: 'Wǒ ài xuéxí Hànyǔ, yě xǐhuan chànggē.',
        english: 'I love learning Chinese, and also like singing.',
        relatedWordIds: [1, 115, 36, 37]
      }
    ]
  },
  {
    id: 'school',
    title: '学校与课堂',
    titleEn: 'School & Classroom',
    category: 'School',
    description: 'Useful expressions for school, textbooks, answering questions, and classes.',
    icon: 'GraduationCap',
    keyVocabIds: [181, 171, 172, 116, 75, 132, 169],
    lines: [
      {
        speaker: '李老师 (Teacher Li)',
        hanzi: '同学们好！请打开课本。',
        pinyin: 'Tóngxuémen hǎo! Qǐng dǎkāi kèběn.',
        english: 'Hello classmates! Please open your textbooks.',
        relatedWordIds: [117, 264, 160, 172]
      },
      {
        speaker: '学生 (Student)',
        hanzi: '老师，今天我们学什么？',
        pinyin: 'Lǎoshī, jīntiān wǒmen xué shénme?',
        english: 'Teacher, what are we learning today?',
        relatedWordIds: [181, 155, 291]
      },
      {
        speaker: '李老师 (Teacher Li)',
        hanzi: '今天我们读课文，写汉字。',
        pinyin: 'Jīntiān wǒmen dú kèwén, xiě Hànzì.',
        english: 'Today we read the text and write Chinese characters.',
        relatedWordIds: [155, 75, 173, 116]
      },
      {
        speaker: '学生 (Student)',
        hanzi: '这个汉字怎么读？',
        pinyin: 'Zhè ge Hànzì zěnme dú?',
        english: 'How do you read this Chinese character?',
        relatedWordIds: [100, 116, 75]
      },
      {
        speaker: '李老师 (Teacher Li)',
        hanzi: '请跟我读：“朋友”。',
        pinyin: 'Qǐng gēn wǒ dú: “Péngyou”.',
        english: 'Please read after me: "Pengyou (Friend)".',
        relatedWordIds: [264, 102, 75, 252]
      }
    ]
  },
  {
    id: 'shopping',
    title: '商场与购物',
    titleEn: 'Shopping & Market',
    category: 'Shopping',
    description: 'Ask for prices, pay in RMB, and talk about clothing and items in stores.',
    icon: 'ShoppingBag',
    keyVocabIds: [277, 276, 198, 80, 262, 175, 107, 71],
    lines: [
      {
        speaker: '顾客 (Customer)',
        hanzi: '你好！我想买这个书包，多少钱？',
        pinyin: 'Nǐ hǎo! Wǒ xiǎng mǎi zhè ge shūbāo, duōshao qián?',
        english: 'Hello! I want to buy this backpack, how much is it?',
        relatedWordIds: [198, 296, 80, 262]
      },
      {
        speaker: '售货员 (Clerk)',
        hanzi: '这个书包八十五块钱。',
        pinyin: 'Zhè ge shūbāo bāshíwǔ kuài qián.',
        english: 'This backpack is 85 yuan.',
        relatedWordIds: [3, 292, 175, 262]
      },
      {
        speaker: '顾客 (Customer)',
        hanzi: '有点儿贵，那件白衣服呢？',
        pinyin: 'Yǒudiǎnr guì, nà jiàn bái yīfu ne?',
        english: 'A bit expensive, what about that white clothing?',
        relatedWordIds: [107, 6, 237]
      },
      {
        speaker: '售货员 (Clerk)',
        hanzi: '那件衣服五十块，很好看。',
        pinyin: 'Nà jiàn yīfu wǔshí kuài, hěn hǎokàn.',
        english: 'That piece of clothing is 50 yuan, very good-looking.',
        relatedWordIds: [175, 119]
      },
      {
        speaker: '顾客 (Customer)',
        hanzi: '好，我买两件！',
        pinyin: 'Hǎo, wǒ mǎi liǎng jiàn!',
        english: 'Great, I will buy two!',
        relatedWordIds: [117, 198, 187]
      }
    ]
  },
  {
    id: 'restaurant',
    title: '饭店点餐',
    titleEn: 'Restaurant & Dining',
    category: 'Restaurant',
    description: 'Call the waiter, order delicious Chinese dishes, tea, and ask for the bill.',
    icon: 'Utensils',
    keyVocabIds: [85, 95, 42, 43, 31, 32, 211, 213, 118],
    lines: [
      {
        speaker: '客人 (Customer)',
        hanzi: '服务员，请问这里可以点菜吗？',
        pinyin: 'Fúwùyuán, qǐngwèn zhèlǐ kěyǐ diǎncài ma?',
        english: 'Waiter, excuse me, may we order food here?',
        relatedWordIds: [95, 266, 31]
      },
      {
        speaker: '服务员 (Waiter)',
        hanzi: '可以！您想吃什么菜？',
        pinyin: 'Kěyǐ! Nín xiǎng chī shénme cài?',
        english: 'Yes! What dishes would you like to eat?',
        relatedWordIds: [242, 42, 291, 31]
      },
      {
        speaker: '客人 (Customer)',
        hanzi: '我们要一份牛肉面条和一碗米饭。',
        pinyin: 'Wǒmen yào yí fèn niúròu miàntiáo hé yì wǎn mǐfàn.',
        english: 'We want a serving of beef noodles and a bowl of rice.',
        relatedWordIds: [213, 124, 211]
      },
      {
        speaker: '服务员 (Waiter)',
        hanzi: '好的，您想喝茶还是喝水？',
        pinyin: 'Hǎo de, nín xiǎng hē chá háishì hē shuǐ?',
        english: 'Alright, would you like to drink tea or water?',
        relatedWordIds: [242, 123, 32, 298]
      },
      {
        speaker: '客人 (Customer)',
        hanzi: '请给我们两杯热茶，谢谢！',
        pinyin: 'Qǐng gěi wǒmen liǎng bēi rè chá, xièxie!',
        english: 'Please give us two cups of hot tea, thank you!',
        relatedWordIds: [264, 101, 187, 15, 271, 32]
      }
    ]
  },
  {
    id: 'hospital',
    title: '医院看病',
    titleEn: 'Hospital & Health',
    category: 'Hospital',
    description: 'Explain common illnesses, talk to a doctor, and ask for sick leave.',
    icon: 'HeartPulse',
    keyVocabIds: [25, 26, 165, 289, 290, 265],
    lines: [
      {
        speaker: '医生 (Doctor)',
        hanzi: '你怎么了？哪里不舒服？',
        pinyin: 'Nǐ zěnme le? Nǎli bù shūfu?',
        english: 'What happened? Where do you feel unwell?',
        relatedWordIds: [239, 182, 219, 30]
      },
      {
        speaker: '病人 (Patient)',
        hanzi: '医生，我头疼，身体很累。',
        pinyin: 'Yīshēng, wǒ tóuténg, shēntǐ hěn lèi.',
        english: 'Doctor, my head hurts and my body is very tired.',
        relatedWordIds: [289, 125, 183]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '你生病了，需要多喝热水，好好休息。',
        pinyin: 'Nǐ shēngbìng le, xūyào duō hē rèshuǐ, hǎohao xiūxi.',
        english: 'You got sick; you need to drink plenty of warm water and rest well.',
        relatedWordIds: [290, 79, 123, 271, 298]
      },
      {
        speaker: '病人 (Patient)',
        hanzi: '我明天需要向学校请假吗？',
        pinyin: 'Wǒ míngtiān xūyào xiàng xuéxiào qǐngjià ma?',
        english: 'Do I need to ask the school for leave tomorrow?',
        relatedWordIds: [216, 265]
      },
      {
        speaker: '医生 (Doctor)',
        hanzi: '是的，请假休息两天吧。',
        pinyin: 'Shì de, qǐngjià xiūxi liǎng tiān ba.',
        english: 'Yes, take two days off to rest.',
        relatedWordIds: [265, 187, 5]
      }
    ]
  },
  {
    id: 'transport',
    title: '交通与出行',
    titleEn: 'Transportation & Travel',
    category: 'Transportation',
    description: 'Ask for directions, take buses, airplanes, trains, and buy travel tickets.',
    icon: 'Compass',
    keyVocabIds: [38, 39, 41, 92, 136, 137, 193, 194, 281, 300],
    lines: [
      {
        speaker: '游客 (Tourist)',
        hanzi: '请问去火车站怎么走？',
        pinyin: 'Qǐngwèn qù huǒchēzhàn zěnme zǒu?',
        english: 'Excuse me, how do I get to the railway station?',
        relatedWordIds: [266, 269, 136, 41]
      },
      {
        speaker: '路人 (Passerby)',
        hanzi: '前边路口右转，坐三路公共汽车。',
        pinyin: 'Qiánbian lùkǒu yòu zhuǎn, zuò sān lù gōnggòng qìchē.',
        english: 'Turn right at the intersection ahead, take bus number 3.',
        relatedWordIds: [260, 194, 300, 274, 193, 38]
      },
      {
        speaker: '游客 (Tourist)',
        hanzi: '坐车需要多长时间？',
        pinyin: 'Zuò chē xūyào duō cháng shíjiān?',
        english: 'How long does taking the bus take?',
        relatedWordIds: [300, 38, 79, 294]
      },
      {
        speaker: '路人 (Passerby)',
        hanzi: '大约二十分钟就到了。',
        pinyin: 'Dàyuē èrshí fēnzhōng jiù dào le.',
        english: 'About 20 minutes and you arrive.',
        relatedWordIds: [83, 292, 94, 57]
      },
      {
        speaker: '游客 (Tourist)',
        hanzi: '太感谢您了！',
        pinyin: 'Tài gǎnxiè nín le!',
        english: 'Thank you very much (respectful)!',
        relatedWordIds: [242, 182]
      }
    ]
  },
  {
    id: 'family',
    title: '我的家庭',
    titleEn: 'My Family',
    category: 'Family',
    description: 'Introduce family members: parents, siblings, grandparents, and loved ones.',
    icon: 'Users',
    keyVocabIds: [4, 196, 99, 153, 207, 82, 245, 228, 146, 140, 174],
    lines: [
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '你家里有几口人？',
        pinyin: 'Nǐ jiālǐ yǒu jǐ kǒu rén?',
        english: 'How many people are there in your family?',
        relatedWordIds: [145, 140, 174, 272]
      },
      {
        speaker: '小丽 (Xiao Li)',
        hanzi: '我家有五口人：爸爸、妈妈、哥哥、妹妹和我。',
        pinyin: 'Wǒ jiā yǒu wǔ kǒu rén: bàba, māma, gēge, mèimei hé wǒ.',
        english: 'There are 5 people in my family: dad, mom, older brother, younger sister, and me.',
        relatedWordIds: [144, 174, 4, 196, 99, 207, 124]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '你爸爸妈妈做什么工作？',
        pinyin: 'Nǐ bàba māma zuò shénme gōngzuò?',
        english: 'What jobs do your parents do?',
        relatedWordIds: [4, 196, 291, 103]
      },
      {
        speaker: '小丽 (Xiao Li)',
        hanzi: '我爸爸是医生，妈妈是老师。',
        pinyin: 'Wǒ bàba shì yīshēng, māma shì lǎoshī.',
        english: 'My dad is a doctor, my mom is a teacher.',
        relatedWordIds: [4, 196, 181]
      },
      {
        speaker: '小明 (Xiao Ming)',
        hanzi: '你真幸福！他们都很爱你。',
        pinyin: 'Nǐ zhēn xìngfú! Tāmen dōu hěn ài nǐ.',
        english: 'You are so happy! They all love you very much.',
        relatedWordIds: [74, 125, 1, 239]
      }
    ]
  },
  {
    id: 'home',
    title: '日常生活与居家',
    titleEn: 'Home & Daily Routine',
    category: 'Home',
    description: 'Describe home furnishings, daily morning routines, and relaxing after work/study.',
    icon: 'Home',
    keyVocabIds: [86, 87, 48, 64, 65, 208, 256, 134, 284],
    lines: [
      {
        speaker: '小伟 (Xiao Wei)',
        hanzi: '你每天早上几点起床？',
        pinyin: 'Nǐ měitiān zǎoshang jǐ diǎn qǐchuáng?',
        english: 'What time do you get up every morning?',
        relatedWordIds: [140, 62, 256]
      },
      {
        speaker: '小婷 (Xiao Ting)',
        hanzi: '我七点起床，吃早饭，然后去学校。',
        pinyin: 'Wǒ qī diǎn qǐchuáng, chī zǎofàn, ránhòu qù xuéxiào.',
        english: 'I get up at 7:00, eat breakfast, then go to school.',
        relatedWordIds: [254, 62, 256, 42, 269]
      },
      {
        speaker: '小伟 (Xiao Wei)',
        hanzi: '晚上回家以后你喜欢做什么？',
        pinyin: 'Wǎnshang huíjiā yǐhòu nǐ xǐhuan zuò shénme?',
        english: 'What do you like to do after returning home in the evening?',
        relatedWordIds: [134, 291]
      },
      {
        speaker: '小婷 (Xiao Ting)',
        hanzi: '我喜欢在房间里看电视，或者用电脑上网。',
        pinyin: 'Wǒ xǐhuan zài fángjiān lǐ kàn diànshì, huòzhě yòng diànnǎo shàngwǎng.',
        english: 'I like watching TV in my room, or surfing the net on my computer.',
        relatedWordIds: [86, 185, 164, 65, 64, 284]
      },
      {
        speaker: '小伟 (Xiao Wei)',
        hanzi: '你的生活很丰富！',
        pinyin: 'Nǐ de shēnghuó hěn fēngfù!',
        english: 'Your life is very fulfilling!',
        relatedWordIds: [59, 125]
      }
    ]
  },
  {
    id: 'time-dates',
    title: '时间和日期安排',
    titleEn: 'Time, Dates & Schedules',
    category: 'Time & Dates',
    description: 'Ask the time, arrange dates and meetings, and plan appointments.',
    icon: 'Calendar',
    keyVocabIds: [9, 62, 94, 122, 128, 154, 155, 216, 241, 261, 270, 293, 294],
    lines: [
      {
        speaker: '安娜 (Anna)',
        hanzi: '请问现在几点了？',
        pinyin: 'Qǐngwèn xiànzài jǐ diǎn le?',
        english: 'Excuse me, what time is it right now?',
        relatedWordIds: [266, 140, 62, 182]
      },
      {
        speaker: '约翰 (John)',
        hanzi: '现在是下午两点半。',
        pinyin: 'Xiànzài shì xiàwǔ liǎng diǎn bàn.',
        english: 'It is 2:30 PM right now.',
        relatedWordIds: [187, 62, 9]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '明天是几月几号？',
        pinyin: 'Míngtiān shì jǐ yuè jǐ hào?',
        english: 'What is the date tomorrow?',
        relatedWordIds: [216, 140, 122]
      },
      {
        speaker: '约翰 (John)',
        hanzi: '明天是八月十五号，星期六。',
        pinyin: 'Míngtiān shì bā yuè shíwǔ hào, xīngqīliù.',
        english: 'Tomorrow is August 15th, Saturday.',
        relatedWordIds: [216, 3, 292, 122, 189]
      },
      {
        speaker: '安娜 (Anna)',
        hanzi: '那我们明天下午三点在图书馆见吧！',
        pinyin: 'Nà wǒmen míngtiān xiàwǔ sān diǎn zài túshūguǎn jiàn ba!',
        english: 'Then let’s meet at the library tomorrow at 3:00 PM!',
        relatedWordIds: [222, 216, 274, 62, 148, 5]
      }
    ]
  }
];
