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
  },
  {
    id: 'hotel-service',
    level: 2,
    title: '酒店入住与服务',
    titleEn: 'Hotel Check-in & Inquiries',
    category: 'Places & Transport',
    description: 'Check into a hotel, ask about rooms, facilities, Wi-Fi, and restroom location.',
    icon: 'Building2',
    keyVocabIds: [1075, 1065, 1066, 1091, 1157, 1153],
    lines: [
      {
        speaker: '服务员 (Staff)',
        hanzi: '您好！欢迎光临，请问您有几位？',
        pinyin: 'Nín hǎo! Huānyíng guānglín, qǐngwèn nín yǒu jǐ wèi?',
        english: 'Hello! Welcome, how many people are in your party?',
        relatedWordIds: [1153]
      },
      {
        speaker: '张明 (Zhang Ming)',
        hanzi: '两位。我在网上预订了一间房间。',
        pinyin: 'Liǎng wèi. Wǒ zài wǎngshang yùdìng le yì jiān fángjiān.',
        english: 'Two people. I reserved a room online.',
        relatedWordIds: [1151, 1066]
      },
      {
        speaker: '服务员 (Staff)',
        hanzi: '好的，请问您的姓名是？请出示身份证。',
        pinyin: 'Hǎo de, qǐngwèn nín de xìngmíng shì? Qǐng chūshì shēnfènzhèng.',
        english: 'Alright, may I ask your full name? Please show your ID card.',
        relatedWordIds: [1165]
      },
      {
        speaker: '张明 (Zhang Ming)',
        hanzi: '我姓张，叫张明。请问洗手间和电梯在哪里？',
        pinyin: 'Wǒ xìng Zhāng, jiào Zhāng Míng. Qǐngwèn xǐshǒujiān hé diàntī zài nǎlǐ?',
        english: 'My surname is Zhang, named Zhang Ming. Where are the restroom and elevator?',
        relatedWordIds: [1164, 1157]
      },
      {
        speaker: '服务员 (Staff)',
        hanzi: '洗手间在左边，您的房间在五楼。请拿好房卡。',
        pinyin: 'Xǐshǒujiān zài zuǒbian, nín de fángjiān zài wǔ lóu. Qǐng ná hǎo fángkǎ.',
        english: 'The restroom is on the left, and your room is on the 5th floor. Please take your room card.',
        relatedWordIds: [1157, 1200, 1091, 1105]
      }
    ]
  },
  {
    id: 'taking-taxi-metro',
    level: 2,
    title: '乘坐地铁与打车',
    titleEn: 'Taking Metro & Taxi',
    category: 'Places & Transport',
    description: 'Ask for directions, navigate metro stations, hail a taxi, and get to the airport.',
    icon: 'Car',
    keyVocabIds: [1028, 1035, 1046, 1063, 1092, 1150, 1184],
    lines: [
      {
        speaker: '李华 (Li Hua)',
        hanzi: '师傅，您好！去首都机场需要多长时间？',
        pinyin: 'Shīfu, nín hǎo! Qù Shǒudū Jīchǎng xūyào duō cháng shíjiān?',
        english: 'Driver, hello! How long does it take to go to Capital Airport?',
        relatedWordIds: [1063, 1014]
      },
      {
        speaker: '司机 (Driver)',
        hanzi: '现在路上有点儿堵车，大概要四十分钟。',
        pinyin: 'Xiànzài lùshang yǒudiǎnr dǔchē, dàgài yào sìshí fēnzhōng.',
        english: 'There is a little traffic jam on the road right now, it takes about 40 minutes.',
        relatedWordIds: [1093]
      },
      {
        speaker: '李华 (Li Hua)',
        hanzi: '那坐地铁过去快吗？',
        pinyin: 'Nà zuò dìtiě guòqù kuài ma?',
        english: 'Then is it faster to go there by subway?',
        relatedWordIds: [1035, 1050, 1084]
      },
      {
        speaker: '司机 (Driver)',
        hanzi: '前面车站就有地铁线，坐地铁直达机场很方便。',
        pinyin: 'Qiánmiàn chēzhàn jiù yǒu dìtiě xiàn, zuò dìtiě zhídá jīchǎng hěn fāngbiàn.',
        english: 'There is a metro line right at the station ahead; taking the metro direct to the airport is very convenient.',
        relatedWordIds: [1119, 1015, 1076, 1035, 1063]
      },
      {
        speaker: '李华 (Li Hua)',
        hanzi: '好的，太感谢您了！',
        pinyin: 'Hǎo de, tài gǎnxiè nín le!',
        english: 'Alright, thank you very much!',
        relatedWordIds: [1006]
      }
    ]
  },
  {
    id: 'shopping-clothes',
    level: 2,
    title: '商场买衣服',
    titleEn: 'Shopping at the Mall',
    category: 'Numbers & Shopping',
    description: 'Browse clothing styles, colors, try on pants and compare prices at the department store.',
    icon: 'ShoppingBag',
    keyVocabIds: [1124, 1003, 1053, 1055, 1083, 1009, 1057],
    lines: [
      {
        speaker: '售货员 (Salesperson)',
        hanzi: '欢迎光临！您想看看什么衣服？',
        pinyin: 'Huānyíng guānglín! Nǐ xiǎng kànkan shénme yīfu?',
        english: 'Welcome! What kind of clothes would you like to look at?',
        relatedWordIds: [1124]
      },
      {
        speaker: '王芳 (Wang Fang)',
        hanzi: '我想买一条裤子，请问有黑色的吗？',
        pinyin: 'Wǒ xiǎng mǎi yì tiáo kùzi, qǐngwèn yǒu hēisè de ma?',
        english: 'I want to buy a pair of pants, do you have black ones?',
        relatedWordIds: [1143, 1083, 1053]
      },
      {
        speaker: '售货员 (Salesperson)',
        hanzi: '有的，这件黑色裤子比白色的更受欢迎。',
        pinyin: 'Yǒu de, zhè jiàn hēisè kùzi bǐ báisè de gèng shòu huānyíng.',
        english: 'Yes, these black pants are more popular than the white ones.',
        relatedWordIds: [1053, 1009, 1003]
      },
      {
        speaker: '王芳 (Wang Fang)',
        hanzi: '穿起来很舒服！这件多少钱？',
        pinyin: 'Chuān qǐlai hěn shūfu! Zhè jiàn duōshao qián?',
        english: 'It feels very comfortable to wear! How much is this?',
        relatedWordIds: [1118, 1136]
      },
      {
        speaker: '售货员 (Salesperson)',
        hanzi: '今天商场打折，只要一百八十块钱。',
        pinyin: 'Jīntiān shāngchǎng dǎzhé, zhǐ yào yìbǎi bāshí kuài qián.',
        english: 'The mall has a discount today, only 180 yuan.',
        relatedWordIds: [1124, 1057]
      }
    ]
  },
  {
    id: 'pharmacy-health',
    level: 2,
    title: '生病去药店',
    titleEn: 'Pharmacy & Health',
    category: 'Hospital & Health',
    description: 'Describe symptoms, headache, fatigue, and get advice on taking medication from a pharmacist.',
    icon: 'Stethoscope',
    keyVocabIds: [1129, 1140, 1145, 1168, 1169, 1136, 1088],
    lines: [
      {
        speaker: '药剂师 (Pharmacist)',
        hanzi: '您好，您哪里不舒服？',
        pinyin: 'Nín hǎo, nín nǎlǐ bù shūfu?',
        english: 'Hello, where are you feeling unwell?',
        relatedWordIds: [1136]
      },
      {
        speaker: '大伟 (Dawei)',
        hanzi: '我今天头很疼，身体也觉得特别累。',
        pinyin: 'Wǒ jīntiān tóu hěn téng, shēntǐ yě juéde tèbié lèi.',
        english: 'I have a bad headache today, and my body feels especially tired.',
        relatedWordIds: [1145, 1140, 1129, 1088]
      },
      {
        speaker: '药剂师 (Pharmacist)',
        hanzi: '你可能感冒了。这个药每天吃三次，饭后吃。',
        pinyin: 'Nǐ kěnéng gǎnmào le. Zhè gè yào měitiān chī sān cì, fàn hòu chī.',
        english: 'You might have caught a cold. Take this medicine three times a day after meals.',
        relatedWordIds: [1082, 1168, 1099, 1023]
      },
      {
        speaker: '大伟 (Dawei)',
        hanzi: '好的，吃药后需要多喝热水吗？',
        pinyin: 'Hǎo de, chī yào hòu xūyào duō hē rè shuǐ ma?',
        english: 'Alright, do I need to drink plenty of warm water after taking the medicine?',
        relatedWordIds: [1168]
      },
      {
        speaker: '药剂师 (Pharmacist)',
        hanzi: '是的，多休息，早点睡觉，身体很快就会好的。',
        pinyin: 'Shì de, duō xiūxi, zǎodiǎn shuìjiào, shēntǐ hěn kuài jiù huì hǎo de.',
        english: 'Yes, rest more, go to bed early, and your health will recover very quickly.',
        relatedWordIds: [1129, 1084, 1076]
      }
    ]
  }
];
