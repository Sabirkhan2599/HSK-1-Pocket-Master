// HSK 2 grammar lessons. Original explanations and examples, written for
// HSK Pocket. Examples use HSK 1-2 words only (names aside). `cov` lists the
// official syllabus items each lesson teaches (see ../grammarSyllabus.ts).

import { lesson } from './types';

const L = lesson(2);

export const HSK2_GRAMMAR = [
  // ── Time and aspect ──────────────────────────────────────────────
  L({
    id: '2-guo',
    cat: 'time',
    title: '过: "have ever done" (experience)',
    key: '过',
    sum: 'Verb + 过 says you have had an experience at some time in your life.',
    exp: '过 is like the English "have ever / have been". It does not say when; it only says the experience happened. The negative is 没 + verb + 过 (here you keep 过). Questions often end with 吗 or 没有.',
    pat: ['Subject + Verb + 过 + Object', 'Subject + 没 + Verb + 过 + Object', 'Verb + 过 + Object + 吗 / 没有？'],
    ex: [
      ['你学过中文吗？', 'Nǐ xuéguo Zhōngwén ma?', 'Have you ever studied Chinese?'],
      ['我没去过北京。', 'Wǒ méi qùguo Běijīng.', 'I\'ve never been to Beijing.'],
      ['我吃过两次这个菜。', 'Wǒ chīguo liǎng cì zhège cài.', 'I\'ve had this dish twice.'],
      ['你见过他没有？', 'Nǐ jiànguo tā méiyǒu?', 'Have you ever met him?']
    ],
    mis: [
      ['我没去了北京。(never been)', '我没去过北京。', 'For "never", keep 过 after 没 + verb.'],
      ['我过吃这个菜。', '我吃过这个菜。', '过 goes right after the verb.']
    ],
    quiz: [
      ['"I have been to Shanghai."', ['我去过上海。', '我过去上海。', '我去上海过了吗。'], 'Verb + 过 + place.'],
      ['"She has never drunk coffee."', ['她没喝过咖啡。', '她不喝过咖啡。', '她没喝了咖啡。'], '没 + verb + 过.'],
      ['你看___这个电影吗？', ['过', '着', '得'], 'Asking about experience: 过.']
    ],
    cov: ['2.31', '2.74'],
    tense: 'experience',
    tip: 'English "Have you ever…?" = Verb + 过 + 吗？'
  }),
  L({
    id: '2-zhe-state',
    cat: 'time',
    title: '着: a state that continues (door is open)',
    key: '着',
    sum: 'Verb + 着 describes how something stays: open, sitting, wearing.',
    exp: '着 shows that a state is lasting, often the result of an action: 门开着 ("The door is open"), 他穿着一件白衣服 ("He is wearing a white shirt"). It is used to describe a scene, not to report an action.',
    pat: ['Subject + Verb + 着 (+ Object)', '别 + Verb + 着'],
    ex: [
      ['门开着，你进去吧。', 'Mén kāizhe, nǐ jìnqu ba.', 'The door is open, go on in.'],
      ['他穿着一件黑色的衣服。', 'Tā chuānzhe yí jiàn hēisè de yīfu.', 'He is wearing black clothes.'],
      ['别站着，快请坐。', 'Bié zhànzhe, kuài qǐng zuò.', 'Don\'t stand, please sit down.']
    ],
    mis: [['门是开。', '门开着。', 'To say a state lasts, use verb + 着.']],
    quiz: [
      ['"The door is open."', ['门开着。', '门开了着。', '门是开过。'], 'Verb + 着 for a lasting state.'],
      ['她穿___一件白色的衣服。', ['着', '过', '得'], 'Wearing (a state) = 穿着.']
    ],
    cov: ['2.32', '2.72'],
    tense: 'state',
    tip: 'Like English "is + -ed / -ing" for a scene: "is open", "is sitting", "is wearing".'
  }),
  L({
    id: '2-zhe-action',
    cat: 'time',
    title: '正 / 正在 + verb + 着 + 呢: right in the middle of',
    key: '正…着呢',
    sum: '正 + verb + 着 + 呢 stresses that an action is in progress at that very moment.',
    exp: 'At HSK 1 you learned 在 + verb. Adding 着 and 呢 makes it vivid: 他们正吃着饭呢 ("They\'re in the middle of eating"). 正 alone means "just at that moment" and often sets the time for another action: "When I came out, he was sleeping."',
    pat: ['Subject + 正(在) + Verb + 着 + Object + 呢', '…的时候，Subject + 正 + Verb … 呢'],
    ex: [
      ['他们正吃着饭呢。', 'Tāmen zhèng chīzhe fàn ne.', 'They\'re in the middle of eating.'],
      ['我出来的时候，他正睡觉呢。', 'Wǒ chūlai de shíhou, tā zhèng shuìjiào ne.', 'When I came out, he was sleeping.'],
      ['教室里正上着课呢。', 'Jiàoshì li zhèng shàngzhe kè ne.', 'A class is going on in the classroom.']
    ],
    quiz: [['"She\'s reading right now."', ['她正看着书呢。', '她看书着正呢。', '她正看过书呢。'], '正 + verb + 着 + object + 呢.']],
    cov: ['2.32', '2.73', '2.16'],
    tense: 'progressive'
  }),
  L({
    id: '2-yijing',
    cat: 'time',
    title: '已经…了 (already) and 还没…呢 (not yet)',
    key: '已经…了',
    sum: '已经 + verb + 了 = already done. 还没 + verb + 呢 = not yet.',
    exp: '已经 means "already" and almost always comes with 了 at the end. The opposite, "not yet", is 还没(有) + verb, often with 呢 at the end. These two patterns cover much of the English present perfect: "I have already eaten" / "I haven\'t eaten yet".',
    pat: ['Subject + 已经 + Verb (+ Object) + 了', 'Subject + 还没(有) + Verb (+ Object) + 呢'],
    ex: [
      ['张老师已经下班了。', 'Zhāng lǎoshī yǐjīng xiàbān le.', 'Teacher Zhang has already left work.'],
      ['他还没有起床呢。', 'Tā hái méiyǒu qǐchuáng ne.', 'He hasn\'t got up yet.'],
      ['我已经吃饭了，你呢？', 'Wǒ yǐjīng chī fàn le, nǐ ne?', 'I\'ve already eaten, and you?']
    ],
    mis: [['我已经吃饭。', '我已经吃饭了。', '已经 needs 了 at the end.'], ['我还不吃饭呢。(not yet)', '我还没吃饭呢。', '"Not yet" uses 没, not 不.']],
    quiz: [
      ['"I haven\'t finished yet."', ['我还没做完呢。', '我已经没做完了。', '我还不做完了。'], '还没 + verb + 呢.'],
      ['电影已经开始___。', ['了', '呢', '过'], '已经 … 了.']
    ],
    cov: ['2.16'],
    tense: 'already',
    tip: 'English "already / yet" map neatly onto 已经…了 and 还没…呢.'
  }),
  L({
    id: '2-kuaiyao',
    cat: 'time',
    title: '快要 / 就要 / 要…了: "about to happen"',
    key: '快要…了',
    sum: 'Something is going to happen very soon.',
    exp: '要…了, 快要…了 and 快…了 all mean "soon, about to". 就要…了 also means "about to", and it can take an exact time word: 下星期就要考试了. Do not use a time word with 快要.',
    pat: ['(快 / 就)要 + Verb + 了', '快 + Adjective / Noun + 了', 'Time word + 就要 + Verb + 了'],
    ex: [
      ['电影要开始了。', 'Diànyǐng yào kāishǐ le.', 'The film is about to start.'],
      ['我们快要下课了。', 'Wǒmen kuàiyào xiàkè le.', 'Class is almost over.'],
      ['下星期就要考试了。', 'Xià xīngqī jiù yào kǎoshì le.', 'The exam is next week.'],
      ['快八点了。', 'Kuài bā diǎn le.', 'It\'s almost eight.']
    ],
    mis: [['明天快要考试了。', '明天就要考试了。', 'With a time word, use 就要, not 快要.']],
    quiz: [
      ['"The train is about to leave."', ['火车快要开了。', '火车快要开。', '火车了快要开。'], '快要 … 了.'],
      ['后天___要回国了。', ['就', '快', '已经'], 'Time word + 就要.']
    ],
    cov: ['2.43', '2.16'],
    tense: 'nearFuture',
    tip: 'English "is about to / is going to soon" = 快要…了.'
  }),
  L({
    id: '2-duration',
    cat: 'time',
    title: 'How long: verb + 了 + time (+ 了)',
    key: '学了两年',
    sum: 'Put the length of time after the verb. A second 了 means "and still going".',
    exp: 'English puts duration at the end ("for two years"). Chinese puts it right after the verb: 我等了一个小时. If you add 了 at the end too, the action is still going on: 我学了两年中文了 = "I have been studying Chinese for two years (and still am)". With an object, you can repeat the verb or use 的: 看了一晚上的电视.',
    pat: ['Verb + 了 + Duration (finished)', 'Verb + 了 + Duration + (Object) + 了 (still going)'],
    ex: [
      ['我学了两年中文了。', 'Wǒ xuéle liǎng nián Zhōngwén le.', 'I\'ve been learning Chinese for two years.'],
      ['我等了她一个多小时。', 'Wǒ děngle tā yí gè duō xiǎoshí.', 'I waited for her for over an hour.'],
      ['他们昨天看了一晚上的电视。', 'Tāmen zuótiān kànle yì wǎnshang de diànshì.', 'They watched TV all evening yesterday.']
    ],
    mis: [['我两个小时学习了。', '我学习了两个小时。', 'Duration goes after the verb.']],
    quiz: [
      ['"I\'ve been living here for three years." (still here)', ['我在这儿住了三年了。', '我三年在这儿住了。', '我在这儿住三年。'], 'Verb + 了 + time + 了 = still going.'],
      ['他跑___半个小时。', ['了', '着', '过了了'], 'Verb + 了 + duration.']
    ],
    cov: ['2.53'],
    tense: 'duration',
    tip: 'English "have been doing for…" = verb + 了 + time + 了.'
  }),
  L({
    id: '2-shi-de',
    cat: 'special',
    title: '是…的: stressing when, where, how or who (past)',
    key: '是…的',
    sum: 'For something that already happened, 是…的 focuses on the details: when, where, how, with whom.',
    exp: 'When both people already know an action happened, Chinese uses 是…的 to ask or tell about the details: 你是什么时候来的？ ("When did you come?"). Put 是 before the detail you want to stress and 的 at the end. 是 can be dropped in positive sentences, but never 的.',
    pat: ['Subject + 是 + Time / Place / Way + Verb + 的', 'Subject + 不是 + Detail + Verb + 的'],
    ex: [
      ['我是去年九月来中国的。', 'Wǒ shì qùnián jiǔ yuè lái Zhōngguó de.', 'I came to China last September.'],
      ['我们是在北京认识的。', 'Wǒmen shì zài Běijīng rènshi de.', 'We met in Beijing.'],
      ['他们是坐飞机去上海的。', 'Tāmen shì zuò fēijī qù Shànghǎi de.', 'They went to Shanghai by plane.'],
      ['今天的晚饭是我做的。', 'Jīntiān de wǎnfàn shì wǒ zuò de.', 'I\'m the one who cooked dinner today.']
    ],
    mis: [['你什么时候来了中国？', '你是什么时候来中国的？', 'To ask about details of a past event, use 是…的.']],
    quiz: [
      ['"How did you come?" (by what way)', ['你是怎么来的？', '你怎么来了吗？', '你是来怎么的？'], '是 + detail + verb + 的.'],
      ['我是昨天到___。', ['的', '了', '过'], 'End with 的.']
    ],
    cov: ['2.65', '2.33'],
    tense: 'emphasisPast',
    tip: 'Like English "It was yesterday that I came": the action is known, the detail is new.'
  }),
  L({
    id: '2-frequency',
    cat: 'adverbs',
    title: 'How often: 常, 经常, 有时候',
    key: '经常',
    sum: 'Frequency words go before the verb: often, sometimes.',
    exp: '常 and 经常 mean "often". 有时候 means "sometimes" and can go before or after the subject. The negative of 常 is 不常 ("not often"). This is how Chinese talks about habits, like the English simple present.',
    pat: ['Subject + 经常 / 常 + Verb', '有时候 + Subject + Verb', 'Subject + 不常 + Verb'],
    ex: [
      ['你经常上网买东西吗？', 'Nǐ jīngcháng shàngwǎng mǎi dōngxi ma?', 'Do you often shop online?'],
      ['我不常坐出租车。', 'Wǒ bù cháng zuò chūzūchē.', 'I don\'t often take taxis.'],
      ['我有时候去超市买东西。', 'Wǒ yǒushíhou qù chāoshì mǎi dōngxi.', 'Sometimes I go shopping at the supermarket.']
    ],
    quiz: [['"He often plays basketball."', ['他经常打篮球。', '他打篮球经常。', '经常他打篮球了。'], 'Frequency word before the verb.']],
    cov: ['2.17', '2.16'],
    tense: 'present'
  }),
  L({
    id: '2-dou-le',
    cat: 'patterns',
    title: '都…了: "it\'s already…!"',
    key: '都…了',
    sum: '都 + time + 了 shows surprise or complaint that it is so late / so much.',
    exp: 'Here 都 does not mean "all". 都…了 means "already", with feeling: 都十二点了 ("It\'s already twelve!"). It is often followed by advice or a complaint.',
    pat: ['都 + Time / Amount + 了，…'],
    ex: [
      ['都十二点了，快睡觉吧。', 'Dōu shí\'èr diǎn le, kuài shuìjiào ba.', 'It\'s already twelve, go to sleep.'],
      ['都这么晚了，你怎么还不睡觉？', 'Dōu zhème wǎn le, nǐ zěnme hái bú shuìjiào?', 'It\'s so late, why aren\'t you asleep yet?'],
      ['都十一点了，别看电视了。', 'Dōu shíyī diǎn le, bié kàn diànshì le.', 'It\'s already eleven, stop watching TV.']
    ],
    quiz: [['"It\'s already ten!"', ['都十点了！', '都是十点！', '十点都了！'], '都 + time + 了.']],
    cov: ['2.44', '2.20']
  }),

  // ── Verbs and helpers ────────────────────────────────────────────
  L({
    id: '2-verb-doubling',
    cat: 'verbs',
    title: 'Doubling verbs: 看看, 说一说, 休息休息',
    key: '看看',
    sum: 'Repeat a verb to mean "have a quick go at", "try", "a little".',
    exp: 'Doubling a verb makes it light and relaxed: 看看 = "have a look". One-syllable verbs: AA or A一A (看看, 看一看). Past: A了A (尝了尝). Two-syllable verbs: ABAB (休息休息, not 休休息息).',
    pat: ['A + A / A + 一 + A', 'A + 了 + A (past)', 'AB + AB'],
    ex: [
      ['那本书能给我看看吗？', 'Nà běn shū néng gěi wǒ kànkan ma?', 'Can I have a look at that book?'],
      ['请大家说一说自己的爱好。', 'Qǐng dàjiā shuō yi shuō zìjǐ de àihào.', 'Everyone, please say a bit about your hobbies.'],
      ['喝杯茶，休息休息吧。', 'Hē bēi chá, xiūxi xiūxi ba.', 'Have some tea and rest a little.'],
      ['我问了问，他不在。', 'Wǒ wènle wèn, tā bú zài.', 'I asked around; he isn\'t in.']
    ],
    mis: [['休休息息', '休息休息', 'Two-syllable verbs double as ABAB.']],
    quiz: [
      ['Correct doubling of 介绍:', ['介绍介绍', '介介绍绍', '介绍绍'], 'Verbs: ABAB.'],
      ['"Let me think about it."', ['我想想。', '我想了想想。', '我想想想。'], 'AA = a little.']
    ],
    cov: ['2.03']
  }),
  L({
    id: '2-keneng',
    cat: 'verbs',
    title: '可能: maybe, probably',
    key: '可能',
    sum: '可能 + verb = "may / probably". It can also start the sentence.',
    exp: '可能 shows a guess. Put it before the verb or at the start: 她可能回家了 / 可能她回家了. 不可能 means "impossible".',
    pat: ['Subject + 可能 + Verb', '可能 + Sentence', '不可能'],
    ex: [
      ['她可能回家了。', 'Tā kěnéng huíjiā le.', 'She\'s probably gone home.'],
      ['明天可能会下雨。', 'Míngtiān kěnéng huì xià yǔ.', 'It may rain tomorrow.'],
      ['这不可能！', 'Zhè bù kěnéng!', 'That\'s impossible!']
    ],
    quiz: [['"He may not come."', ['他可能不来。', '他不可能来了吗。', '可能他来不。'], '可能 + 不 + verb.']],
    cov: ['2.04'],
    tense: 'future'
  }),
  L({
    id: '2-separable',
    cat: 'verbs',
    title: 'More split verbs: 帮忙, 游泳, 跳舞, 跑步',
    key: '帮忙',
    sum: 'These verbs split to take a person, a number or 了.',
    exp: '帮忙 is "help + a favour" inside, so you cannot say 帮忙我. Say 帮我一个忙, or simply 帮我. 游泳, 跳舞 and 跑步 work the same way: little words go in the middle, as in 跳了一会儿舞 and 跑了一会儿步. You can also double the first part: 游游泳.',
    pat: ['帮 + Person + (一个) + 忙', 'Verb part + 了 / 一下 / time + Object part'],
    ex: [
      ['你能帮我一个忙吗？', 'Nǐ néng bāng wǒ yí gè máng ma?', 'Could you do me a favour?'],
      ['晚上一起去游游泳吧。', 'Wǎnshang yìqǐ qù yóuyou yǒng ba.', 'Let\'s go for a swim tonight.'],
      ['我们跳了一会儿舞。', 'Wǒmen tiàole yíhuìr wǔ.', 'We danced for a while.']
    ],
    mis: [['你能帮忙我吗？', '你能帮我吗？ / 你能帮我一个忙吗？', '帮忙 cannot take a person after it.']],
    quiz: [['"Can you help me?"', ['你能帮我一个忙吗？', '你能帮忙我吗？', '你能忙帮我吗？'], '帮 + person + 忙.']],
    cov: ['2.05']
  }),

  // ── Words ────────────────────────────────────────────────────────
  L({
    id: '2-sides',
    cat: 'words',
    title: 'Sides: 前面, 里面, 左边, 右边',
    key: '左边',
    sum: '面 works like 边: 前面, 后面, 里面, 外面. 左 = left, 右 = right.',
    exp: 'Location words can end in 边 or 面 with the same meaning: 前边 = 前面. 左边 and 右边 are "left side" and "right side". Like other location words, they come after the noun: 你的右边.',
    pat: ['Noun + 前面 / 后面 / 里面 / 外面', '左边 / 右边'],
    ex: [
      ['我想坐在教室前面。', 'Wǒ xiǎng zuò zài jiàoshì qiánmiàn.', 'I want to sit at the front of the classroom.'],
      ['你的书包里面有什么？', 'Nǐ de shūbāo lǐmiàn yǒu shénme?', 'What\'s in your schoolbag?'],
      ['左边那件多少钱？', 'Zuǒbian nà jiàn duōshao qián?', 'How much is the one on the left?'],
      ['你右边那个人是谁？', 'Nǐ yòubian nàge rén shì shéi?', 'Who\'s the person on your right?']
    ],
    quiz: [['"on the right of the door"', ['门的右边', '右边门的', '门右的边'], 'Noun + (的) + 右边.']],
    cov: ['2.01', '2.02']
  }),
  L({
    id: '2-ziji',
    cat: 'words',
    title: '自己: oneself, by yourself',
    key: '自己',
    sum: '自己 means "self" or "by oneself".',
    exp: '自己 can follow a person (我自己, 你自己) or stand alone. Before a verb it means "on your own": 你自己去 ("Go by yourself"). Before a noun with 的: 自己的房间 ("one\'s own room").',
    pat: ['Person + 自己', '自己 + Verb (by oneself)', '自己的 + Noun'],
    ex: [
      ['下午我有事，你自己去，可以吗？', 'Xiàwǔ wǒ yǒu shì, nǐ zìjǐ qù, kěyǐ ma?', 'I\'m busy this afternoon. Can you go by yourself?'],
      ['这是我自己做的。', 'Zhè shì wǒ zìjǐ zuò de.', 'I made this myself.'],
      ['孩子有自己的房间。', 'Háizi yǒu zìjǐ de fángjiān.', 'The child has their own room.']
    ],
    quiz: [['"I did it myself."', ['我自己做的。', '自己我做的我。', '我做自己的。'], 'Person + 自己 + verb.']],
    cov: ['2.07']
  }),
  L({
    id: '2-zheme',
    cat: 'words',
    title: 'So / like this: 这么, 那么, 这样, 那样, and 每',
    key: '这么',
    sum: '这么 / 那么 + adjective = "so". 这样 / 那样 = "like this / like that". 每 = every.',
    exp: '这么 and 那么 before an adjective mean "so": 这么多人 ("so many people"). 这样 and 那样 describe a way or a kind: 这样写 ("write it like this"), 那样的事 ("that kind of thing"). 每 + measure + noun = "every", often with 都: 每个人都….',
    pat: ['这么 / 那么 + Adjective', '这样 / 那样 + Verb', '这样的 / 那样的 + Noun', '每 + Measure + Noun + 都'],
    ex: [
      ['这么多人，我们明天再来吧。', 'Zhème duō rén, wǒmen míngtiān zài lái ba.', 'So many people! Let\'s come back tomorrow.'],
      ['他为什么学得那么好？', 'Tā wèishénme xué de nàme hǎo?', 'Why does he learn so well?'],
      ['这个字这样写。', 'Zhège zì zhèyàng xiě.', 'This character is written like this.'],
      ['每个人都有自己的爱好。', 'Měi gè rén dōu yǒu zìjǐ de àihào.', 'Everyone has their own hobbies.']
    ],
    quiz: [
      ['"so expensive"', ['这么贵', '这样的贵', '贵这么'], '这么 + adjective.'],
      ['___天我都跑步。', ['每', '这么', '那样'], '每 + 天 = every day.']
    ],
    cov: ['2.08']
  }),
  L({
    id: '2-adj-doubling',
    cat: 'words',
    title: 'Doubling adjectives: 高高的, 高高兴兴',
    key: '高高兴兴',
    sum: 'Double an adjective to make a vivid description.',
    exp: 'One-syllable adjectives double as AA: 高高的个子 ("a tall build"). Two-syllable ones double as AABB: 高高兴兴. Doubled adjectives already mean "very", so do not add 很 or 非常 to them. Often 的 or 地 follows.',
    pat: ['AA + 的 + Noun', 'AABB + 地 + Verb'],
    ex: [
      ['她高高的个子，大大的眼睛。', 'Tā gāogāo de gèzi, dàdà de yǎnjing.', 'She is tall, with big eyes.'],
      ['大家高高兴兴地回家了。', 'Dàjiā gāogāo xìngxìng de huíjiā le.', 'Everyone went home happily.'],
      ['我们快快乐乐地玩儿了一天。', 'Wǒmen kuàikuài lèlè de wánrle yì tiān.', 'We had a happy day of fun.']
    ],
    mis: [['很高高兴兴', '高高兴兴', 'Doubled adjectives do not take 很.']],
    quiz: [['Doubled form of 漂亮:', ['漂漂亮亮', '漂亮漂亮', '漂漂亮'], 'Adjectives double as AABB.']],
    cov: ['2.09']
  }),
  L({
    id: '2-big-numbers',
    cat: 'numbers',
    title: 'Big numbers (万) and "more than" (多)',
    key: '二十多',
    sum: '万 = 10,000. Number + 多 = "more than".',
    exp: 'Chinese counts in ten-thousands: 一万 = 10,000, 两万三千 = 23,000. To say "more than", use 多: after a round number and before the measure word (二十多个人, 20-odd people). With a number under ten, 多 goes after the measure word (三年多, over three years). 好多 means "lots of".',
    pat: ['Number + 万', 'Round number + 多 + Measure + Noun', 'Number + Measure + 多 (+ Noun)', '好多 + Noun'],
    ex: [
      ['那个手机五千多块钱。', 'Nàge shǒujī wǔqiān duō kuài qián.', 'That phone costs over 5,000 yuan.'],
      ['教室里有二十多个学生。', 'Jiàoshì li yǒu èrshí duō gè xuésheng.', 'There are twenty-odd students in the classroom.'],
      ['我来中国已经三年多了。', 'Wǒ lái Zhōngguó yǐjīng sān nián duō le.', 'I\'ve been in China for over three years.'],
      ['这个学校有两万多学生。', 'Zhège xuéxiào yǒu liǎngwàn duō xuésheng.', 'This school has over 20,000 students.']
    ],
    mis: [['三多年', '三年多', 'With a single-digit number, 多 goes after the measure word.']],
    quiz: [
      ['"more than 30 people"', ['三十多个人', '三十个多人', '多三十个人'], 'Round number + 多 + measure.'],
      ['How is 50,000 said?', ['五万', '五十千', '五千千'], '万 = 10,000.']
    ],
    cov: ['2.10', '2.77', '2.78']
  }),
  L({
    id: '2-ji-few',
    cat: 'numbers',
    title: '几 as "a few" (not a question)',
    key: '几',
    sum: 'In a statement, 几 means "a few" or "several".',
    exp: 'You know 几 as "how many?". In a normal sentence it means "a few": 这几件衣服 ("these few clothes"), 几百 ("several hundred"), 十几 ("ten-something").',
    pat: ['几 + Measure + Noun (a few)', '十几 / 几十 / 几百'],
    ex: [
      ['这几件衣服你帮我洗一下。', 'Zhè jǐ jiàn yīfu nǐ bāng wǒ xǐ yíxià.', 'Please wash these few clothes for me.'],
      ['我们学校有几百个外国学生。', 'Wǒmen xuéxiào yǒu jǐ bǎi gè wàiguó xuésheng.', 'Our school has several hundred foreign students.'],
      ['教室里有十几个人。', 'Jiàoshì li yǒu shíjǐ gè rén.', 'There are a dozen or so people in the classroom.']
    ],
    quiz: [['我有___个中国朋友。(a few)', ['几', '多少', '什么'], '几 = a few in statements.']],
    cov: ['2.76']
  }),
  L({
    id: '2-measure-words',
    cat: 'numbers',
    title: 'More measure words: 条, 位, 间, 名, 包',
    key: '一条',
    sum: '条 long things, 位 polite for people, 间 rooms, 名 people in a role, 包 packets.',
    exp: '条 is for long, thin things like trousers, roads, rivers and fish. 位 is the polite measure for people (一位老师). 间 is for rooms. 名 is for people with a role (一名学生). 包 is a bag or pack of something.',
    pat: ['Number + 条 / 位 / 间 / 名 / 包 + Noun'],
    ex: [
      ['我买了一条裤子。', 'Wǒ mǎile yì tiáo kùzi.', 'I bought a pair of trousers.'],
      ['这位老师是我们的新老师。', 'Zhè wèi lǎoshī shì wǒmen de xīn lǎoshī.', 'This teacher is our new teacher.'],
      ['这间教室很大。', 'Zhè jiān jiàoshì hěn dà.', 'This classroom is big.'],
      ['我们学校有两百名学生。', 'Wǒmen xuéxiào yǒu liǎngbǎi míng xuésheng.', 'Our school has 200 students.']
    ],
    quiz: [
      ['一___路', ['条', '位', '间'], 'Long things like roads: 条.'],
      ['那___先生是谁？', ['位', '条', '包'], 'Polite for people: 位.']
    ],
    cov: ['2.11', '2.12']
  }),
  L({
    id: '2-ci',
    cat: 'complements',
    title: 'How many times: verb + number + 次',
    key: '一次',
    sum: '次 counts how many times an action happens. It goes after the verb.',
    exp: 'Number + 次 comes after the verb (and after 了 or 过): 我去过两次. If the object is a thing, it usually goes after 次: 看了三次电影. If the object is a person or place name, it can go before: 我见过他一次.',
    pat: ['Verb + (了 / 过) + Number + 次 + Object', 'Verb + 过 + Person + Number + 次'],
    ex: [
      ['我去过两次北京。', 'Wǒ qùguo liǎng cì Běijīng.', 'I\'ve been to Beijing twice.'],
      ['我跟他见过一次。', 'Wǒ gēn tā jiànguo yí cì.', 'I\'ve met him once.'],
      ['这个电影我看了三次。', 'Zhège diànyǐng wǒ kànle sān cì.', 'I\'ve seen this film three times.']
    ],
    mis: [['我两次去过北京。', '我去过两次北京。', '次 goes after the verb.']],
    quiz: [['"I ate there once."', ['我在那儿吃过一次。', '我一次在那儿吃过。', '我在那儿一次吃过。'], 'Verb + 过 + 一次.']],
    cov: ['2.13']
  }),
  L({
    id: '2-ordinal-numbers',
    cat: 'numbers',
    title: 'Floors, buses and rooms: number + measure as an order',
    key: '三楼',
    sum: 'For floors, bus routes and room numbers, the number itself shows the order.',
    exp: 'You do not need 第 for floors, buses, rooms or years at school: 三楼 = "third floor", 304路 = "bus route 304". Room and bus numbers are read digit by digit: 三零四.',
    pat: ['Number + 楼 / 路 / 号'],
    ex: [
      ['我的房间在三楼。', 'Wǒ de fángjiān zài sān lóu.', 'My room is on the third floor.'],
      ['你可以坐八路公交车。', 'Nǐ kěyǐ zuò bā lù gōngjiāochē.', 'You can take the number 8 bus.'],
      ['他住在八号楼。', 'Tā zhù zài bā hào lóu.', 'He lives in Building 8.']
    ],
    quiz: [['"the fifth floor"', ['五楼', '楼五', '五个楼'], 'Number + 楼.']],
    cov: ['2.75']
  }),

  // ── Adverbs ──────────────────────────────────────────────────────
  L({
    id: '2-zui',
    cat: 'adverbs',
    title: 'Most and "how…!": 最, 多, 好',
    key: '最',
    sum: '最 = the most. 多 / 好 + adjective + 啊 = "how…!"',
    exp: '最 makes a superlative: 最好 ("best"), 最喜欢 ("like most"). There is no "-est" ending; just put 最 in front. In exclamations, 多 and 好 mean "how" or "so": 多可爱啊！',
    pat: ['最 + Adjective / Verb', '多 / 好 + Adjective + 啊！'],
    ex: [
      ['我最喜欢打篮球。', 'Wǒ zuì xǐhuan dǎ lánqiú.', 'I like playing basketball most.'],
      ['这只小狗多好看啊！', 'Zhè zhī xiǎo gǒu duō hǎokàn a!', 'What a lovely puppy!'],
      ['这个教室好大啊！', 'Zhège jiàoshì hǎo dà a!', 'This classroom is so big!']
    ],
    quiz: [['"the most expensive"', ['最贵', '贵最', '很最贵'], '最 + adjective.']],
    cov: ['2.14']
  }),
  L({
    id: '2-yiqi',
    cat: 'adverbs',
    title: '一起: together',
    key: '一起',
    sum: '一起 goes before the verb. Use 跟 / 和 + person + 一起 for "with someone".',
    exp: '一起 means "together" and always comes before the verb. To say who you do it with, put 跟 or 和 + person before it: 我跟朋友一起去. A common suggestion is 一起…吧 or …，怎么样？',
    pat: ['Subject + 一起 + Verb', '跟 / 和 + Person + 一起 + Verb'],
    ex: [
      ['晚上我们一起吃饭吧。', 'Wǎnshang wǒmen yìqǐ chī fàn ba.', 'Let\'s have dinner together tonight.'],
      ['一起去看电影，怎么样？', 'Yìqǐ qù kàn diànyǐng, zěnmeyàng?', 'How about going to a film together?'],
      ['我跟朋友一起去旅游。', 'Wǒ gēn péngyou yìqǐ qù lǚyóu.', 'I\'m travelling with a friend.']
    ],
    mis: [['我们去一起。', '我们一起去。', '一起 goes before the verb.']],
    quiz: [['"I eat with my family."', ['我和家人一起吃饭。', '我吃饭一起和家人。', '一起我和家人吃饭。'], '和 + person + 一起 + verb.']],
    cov: ['2.15']
  }),
  L({
    id: '2-bie',
    cat: 'basics',
    title: '别: don\'t',
    key: '别',
    sum: '别 + verb = "don\'t". It is a shorter, more spoken 不要.',
    exp: '别 tells someone not to do something. Add 了 at the end to mean "stop doing it" or "don\'t do it after all": 别看了 ("Stop watching"). 别忘了 = "Don\'t forget".',
    pat: ['别 + Verb', '别 + Verb + 了 (stop)'],
    ex: [
      ['下雨了，别出去了。', 'Xià yǔ le, bié chūqu le.', 'It\'s raining, don\'t go out.'],
      ['别忘了，明天有考试。', 'Bié wàng le, míngtiān yǒu kǎoshì.', 'Don\'t forget, there\'s an exam tomorrow.'],
      ['别说话了，电影开始了。', 'Bié shuōhuà le, diànyǐng kāishǐ le.', 'Stop talking, the film has started.']
    ],
    quiz: [['"Don\'t go."', ['别走。', '没走。', '不走了吗。'], '别 + verb.']],
    cov: ['2.18', '2.57']
  }),
  L({
    id: '2-zai-jiu',
    cat: 'linking',
    title: 'Then: 再 (first…then) and 就 (right away, so)',
    key: '再 / 就',
    sum: 'Action + 再 + action = first…then (future). 就 = then, right away, so.',
    exp: '再 links two actions in order when they have not happened yet: 我休息一会儿再工作. 就 links an action to what follows quickly or as a result: 他一到北京就去了长城, 因为身体不舒服，我就没去.',
    pat: ['Action 1 + 再 + Action 2', 'Condition / Reason，(Subject) + 就 + Result'],
    ex: [
      ['我休息一会儿再工作。', 'Wǒ xiūxi yíhuìr zài gōngzuò.', 'I\'ll rest a bit, then work.'],
      ['你洗完手再吃水果。', 'Nǐ xǐwán shǒu zài chī shuǐguǒ.', 'Wash your hands before you eat the fruit.'],
      ['因为身体不舒服，我就没去上课。', 'Yīnwèi shēntǐ bù shūfu, wǒ jiù méi qù shàngkè.', 'I wasn\'t feeling well, so I didn\'t go to class.']
    ],
    quiz: [['"Go after you eat."', ['吃了饭再走。', '再吃了饭走。', '吃饭了再再走。'], 'Action 1 + 再 + action 2.']],
    cov: ['2.19']
  }),
  L({
    id: '2-jiu-emphasis',
    cat: 'adverbs',
    title: '就: exactly, right (there)',
    key: '就',
    sum: '就 stresses "exactly this / right here".',
    exp: '就 before a verb can mean "precisely, just": 车站就在那儿 ("The station is right there"), 就买这件吧 ("Let\'s just buy this one"). It makes the statement firm.',
    pat: ['就 + 在 + Place', '就 + Verb + this one'],
    ex: [
      ['车站就在那个饭馆旁边。', 'Chēzhàn jiù zài nàge fànguǎn pángbiān.', 'The station is right next to that restaurant.'],
      ['就买这件白色的吧。', 'Jiù mǎi zhè jiàn báisè de ba.', 'Let\'s just buy this white one.'],
      ['我家就在这儿。', 'Wǒ jiā jiù zài zhèr.', 'My home is right here.']
    ],
    quiz: [['"The shop is right over there."', ['商店就在那儿。', '商店在就那儿。', '就商店在那儿。'], '就 + 在 + place.']],
    cov: ['2.20']
  }),
  L({
    id: '2-haishi-ba',
    cat: 'patterns',
    title: '还是…吧: "you\'d better / let\'s… instead"',
    key: '还是…吧',
    sum: '还是 + verb + 吧 gives advice after thinking about it.',
    exp: '还是…吧 means "it would be better to…". It suggests the best choice after weighing things: 外边很冷，还是多穿一点儿吧.',
    pat: ['(Subject) + 还是 + Verb + 吧'],
    ex: [
      ['外边很冷，还是多穿一点儿吧。', 'Wàibian hěn lěng, háishi duō chuān yìdiǎnr ba.', 'It\'s cold out. You\'d better wear more.'],
      ['这些菜我都没吃过，还是你点吧。', 'Zhèxiē cài wǒ dōu méi chīguo, háishi nǐ diǎn ba.', 'I\'ve never had any of these dishes. You\'d better order.'],
      ['你还是去医院看看吧。', 'Nǐ háishi qù yīyuàn kànkan ba.', 'You\'d better go and see a doctor.']
    ],
    quiz: [['"We\'d better take a taxi."', ['我们还是坐出租车吧。', '我们坐出租车还是吧。', '还是我们吧坐出租车。'], '还是 + verb + 吧.']],
    cov: ['2.42', '2.20']
  }),

  // ── Prepositions ─────────────────────────────────────────────────
  L({
    id: '2-cong',
    cat: 'prepositions',
    title: '从…到…: from…to…',
    key: '从…到…',
    sum: '从 = from (a time or place). 从…到… = from…to….',
    exp: '从 marks where or when something starts. Pair it with 到 for a range: 从八点到十二点. 从 + place + 来 = "come from". 从 can also mean "through / by way of": 从后门进去.',
    pat: ['从 + Time / Place + 到 + Time / Place', '从 + Place + 来', '从 + Place + Verb (go through)'],
    ex: [
      ['我们从八点到十二点上课。', 'Wǒmen cóng bā diǎn dào shí\'èr diǎn shàngkè.', 'We have class from 8 to 12.'],
      ['你从哪儿来？', 'Nǐ cóng nǎr lái?', 'Where are you from?'],
      ['前门没开，我们从后门进去吧。', 'Qiánmén méi kāi, wǒmen cóng hòumén jìnqu ba.', 'The front door is shut, let\'s go in through the back.']
    ],
    mis: [['我来从中国。', '我从中国来。', '从 + place comes before the verb.']],
    quiz: [['"from Monday to Friday"', ['从星期一到星期五', '到星期一从星期五', '星期一从到星期五'], '从…到….']],
    cov: ['2.21', '2.23']
  }),
  L({
    id: '2-wang',
    cat: 'prepositions',
    title: '往: towards (a direction)',
    key: '往',
    sum: '往 + direction + verb: "go towards".',
    exp: '往 shows the direction of movement, and it is used a lot in directions: 往前走 ("go straight"), 往左走 ("turn left").',
    pat: ['往 + Direction + Verb'],
    ex: [
      ['你从这儿往前走。', 'Nǐ cóng zhèr wǎng qián zǒu.', 'Go straight on from here.'],
      ['往右走就是医院。', 'Wǎng yòu zǒu jiù shì yīyuàn.', 'Go right and you\'ll find the hospital.'],
      ['从这儿往下看，真漂亮啊！', 'Cóng zhèr wǎng xià kàn, zhēn piàoliang a!', 'Looking down from here is really beautiful!']
    ],
    quiz: [['"Turn left."', ['往左走。', '走往左。', '左往走。'], '往 + direction + verb.']],
    cov: ['2.22']
  }),
  L({
    id: '2-gei',
    cat: 'prepositions',
    title: '给 + person + verb: for / to someone',
    key: '给',
    sum: '给 + person comes before the verb: "do something for / to someone".',
    exp: '给 + person + verb means doing something for someone or towards them: 给妈妈打电话 ("call Mum"), 给老师买了一杯咖啡 ("bought the teacher a coffee"). Remember the order: 给 + person first, then the verb.',
    pat: ['Subject + 给 + Person + Verb + Object'],
    ex: [
      ['我经常给爸爸妈妈打电话。', 'Wǒ jīngcháng gěi bàba māma dǎ diànhuà.', 'I often call my parents.'],
      ['我给老师买了一杯咖啡。', 'Wǒ gěi lǎoshī mǎile yì bēi kāfēi.', 'I bought the teacher a coffee.'],
      ['你给我介绍一下吧。', 'Nǐ gěi wǒ jièshào yíxià ba.', 'Introduce it to me.']
    ],
    mis: [['我打给电话他。', '我给他打电话。', '给 + person goes before the verb.']],
    quiz: [['"I called her." (给 + person + verb)', ['我给她打了一个电话。', '我打给电话她。', '我给打她电话。'], '给 + person + verb + object.']],
    cov: ['2.24']
  }),
  L({
    id: '2-gen',
    cat: 'prepositions',
    title: '跟: with, and',
    key: '跟',
    sum: '跟 is very close to 和: "with" before a verb, or "and" between nouns.',
    exp: '跟 + person + verb = "with someone": 跟我说说 ("tell me"). Between nouns it means "and": 爸爸跟妈妈. It is very common in spoken northern Chinese.',
    pat: ['跟 + Person + Verb', 'Noun + 跟 + Noun'],
    ex: [
      ['跟我说说你的爱好吧。', 'Gēn wǒ shuōshuo nǐ de àihào ba.', 'Tell me about your hobbies.'],
      ['我跟他见过一次。', 'Wǒ gēn tā jiànguo yí cì.', 'I\'ve met him once.'],
      ['爸爸跟妈妈都不在家。', 'Bàba gēn māma dōu bú zài jiā.', 'Neither Dad nor Mum is home.']
    ],
    quiz: [['"I\'m going with you."', ['我跟你一起去。', '我去跟你一起。', '跟我你一起去。'], '跟 + person + 一起 + verb.']],
    cov: ['2.26', '2.28']
  }),

  // ── Linking ──────────────────────────────────────────────────────
  L({
    id: '2-yinwei-suoyi',
    cat: 'linking',
    title: 'Why and because: 为什么, 因为…所以…',
    key: '因为…所以…',
    sum: '为什么 = why. 因为 = because. 所以 = so.',
    exp: '为什么 asks "why" and goes after the subject. Answer with 因为…. Unlike English, Chinese can use both "because" and "so" in the same sentence: 因为…，所以…. You may also use only one of them. 因为 + noun can mean "because of": 因为中国电影，我开始学中文.',
    pat: ['Subject + 为什么 + Verb？', '因为 + Reason，所以 + Result', '因为 + Noun，…'],
    ex: [
      ['他昨天为什么没来上课？', 'Tā zuótiān wèishénme méi lái shàngkè?', 'Why didn\'t he come to class yesterday?'],
      ['因为机票太贵了，所以我准备坐火车去。', 'Yīnwèi jīpiào tài guì le, suǒyǐ wǒ zhǔnbèi zuò huǒchē qù.', 'Plane tickets are too expensive, so I\'m going by train.'],
      ['因为中国电影，我开始学习中文。', 'Yīnwèi Zhōngguó diànyǐng, wǒ kāishǐ xuéxí Zhōngwén.', 'I started learning Chinese because of Chinese films.']
    ],
    mis: [['你不来为什么？', '你为什么不来？', '为什么 goes before the verb, not at the end.']],
    quiz: [
      ['"Why are you studying Chinese?"', ['你为什么学习中文？', '你学习中文为什么？', '为什么学习中文你？'], 'Subject + 为什么 + verb.'],
      ['因为下雨了，___我们不去了。', ['所以', '但是', '还是'], '因为…所以….']
    ],
    cov: ['2.06', '2.27', '2.29', '2.70']
  }),
  L({
    id: '2-suiran-danshi',
    cat: 'linking',
    title: 'But and although: 但是, 虽然…但是…',
    key: '虽然…但是…',
    sum: '但是 / 但 = but. 虽然…，但是… = although…, (but)….',
    exp: 'English says "although" or "but", never both. Chinese normally uses both: 虽然学汉语很难，但是很有意思. 虽然 can go before or after the subject; 但是 starts the second part.',
    pat: ['…，但(是)…', '虽然 + A，但是 + B'],
    ex: [
      ['这家饭馆的菜很好吃，但是有点儿贵。', 'Zhè jiā fànguǎn de cài hěn hǎochī, dànshì yǒudiǎnr guì.', 'This restaurant\'s food is tasty, but a bit pricey.'],
      ['虽然学习的时间不长，但是他汉语说得很好。', 'Suīrán xuéxí de shíjiān bù cháng, dànshì tā Hànyǔ shuō de hěn hǎo.', 'Although he hasn\'t studied long, he speaks Chinese well.'],
      ['学汉语虽然很累，但是很有意思。', 'Xué Hànyǔ suīrán hěn lèi, dànshì hěn yǒu yìsi.', 'Learning Chinese is tiring but very interesting.']
    ],
    quiz: [['虽然很累，___我很高兴。', ['但是', '所以', '因为'], '虽然…但是….']],
    cov: ['2.29', '2.69']
  }),
  L({
    id: '2-na',
    cat: 'linking',
    title: '那: "then, in that case"',
    key: '那',
    sum: 'At the start of a reply, 那 means "well then".',
    exp: '那 (or 那么) at the start of a sentence picks up what the other person said and draws a conclusion: 你不舒服，那就别去了 ("You\'re not well? Then don\'t go"). It often goes with 就.',
    pat: ['那 (+ Subject) + 就 + …'],
    ex: [
      ['你不舒服，那就别去了。', 'Nǐ bù shūfu, nà jiù bié qù le.', 'You\'re not well? Then don\'t go.'],
      ['今天没时间？那明天吧。', 'Jīntiān méi shíjiān? Nà míngtiān ba.', 'No time today? Tomorrow then.'],
      ['那我们走吧。', 'Nà wǒmen zǒu ba.', 'Well then, let\'s go.']
    ],
    quiz: [['A: 我不想吃米饭。B: ___吃面条吧。', ['那', '这', '也'], '那 = then, in that case.']],
    cov: ['2.29']
  }),
  L({
    id: '2-haishi-or',
    cat: 'questions',
    title: 'Or in questions: (是)…还是…？',
    key: '还是',
    sum: 'Use 还是 for "or" in questions. Do not add 吗.',
    exp: 'When you offer a choice in a question, "or" is 还是: 你喝茶还是喝咖啡？ You can start with 是 for clarity. Because 还是 already makes it a question, do not add 吗. (In statements, "or" is 或者, at HSK 3.)',
    pat: ['(是) A，还是 B？'],
    ex: [
      ['你喝茶还是喝咖啡？', 'Nǐ hē chá háishi hē kāfēi?', 'Do you want tea or coffee?'],
      ['你喜欢白色的，还是黑色的？', 'Nǐ xǐhuan báisè de, háishi hēisè de?', 'Do you like the white one or the black one?'],
      ['是我自己去，还是你跟我一起去？', 'Shì wǒ zìjǐ qù, háishi nǐ gēn wǒ yìqǐ qù?', 'Shall I go alone, or will you come with me?']
    ],
    mis: [['你去还是不去吗？', '你去还是不去？', 'No 吗 with 还是 questions.']],
    quiz: [['"Is it today or tomorrow?"', ['是今天还是明天？', '是今天或者明天吗？', '今天还是明天吗？'], '还是 in questions, no 吗.']],
    cov: ['2.29', '2.56', '2.68']
  }),
  L({
    id: '2-yi-jiu',
    cat: 'linking',
    title: '一…就…: as soon as',
    key: '一…就…',
    sum: '一 + action 1 + 就 + action 2: the second follows right after the first.',
    exp: '一 and 就 both go before verbs, after their subjects. The pattern can be about one event (他一下课就去打篮球了) or a habit (我一到商店就想买东西).',
    pat: ['Subject + 一 + Verb 1，(Subject) + 就 + Verb 2'],
    ex: [
      ['他一下课就去打篮球了。', 'Tā yí xiàkè jiù qù dǎ lánqiú le.', 'As soon as class was over, he went to play basketball.'],
      ['我一到商店就想买东西。', 'Wǒ yí dào shāngdiàn jiù xiǎng mǎi dōngxi.', 'As soon as I get to a shop, I want to buy things.'],
      ['我一看就知道了。', 'Wǒ yí kàn jiù zhīdào le.', 'I knew as soon as I saw it.']
    ],
    quiz: [['"As soon as he got home, he slept."', ['他一回家就睡觉了。', '他回家一就睡觉了。', '一他回家就睡觉了。'], 'Subject + 一 + verb, 就 + verb.']],
    cov: ['2.71']
  }),

  // ── Particles ────────────────────────────────────────────────────
  L({
    id: '2-de-complement',
    cat: 'complements',
    title: 'How well: verb + 得 + description',
    key: '说得很好',
    sum: 'Verb + 得 + adjective describes how well or how something is done.',
    exp: 'To say how someone does something, put 得 after the verb, then the description: 他说得很好. If there is an object, say the verb twice, or put the object first: 他(说)汉语说得很好. The negative goes after 得: 说得不好.',
    pat: ['Subject + Verb + 得 + (很) + Adjective', 'Subject + (Verb) + Object + Verb + 得 + Adjective', 'Verb + 得 + 不 + Adjective'],
    ex: [
      ['他汉语说得很好。', 'Tā Hànyǔ shuō de hěn hǎo.', 'He speaks Chinese very well.'],
      ['大家玩儿得很高兴。', 'Dàjiā wánr de hěn gāoxìng.', 'Everyone had a great time.'],
      ['他篮球打得很好。', 'Tā lánqiú dǎ de hěn hǎo.', 'He plays basketball well.'],
      ['我跑得不快。', 'Wǒ pǎo de bú kuài.', 'I don\'t run fast.']
    ],
    mis: [['他说汉语得很好。', '他汉语说得很好。 / 他说汉语说得很好。', '得 must come right after the verb.'], ['我不跑得快。', '我跑得不快。', 'Put 不 after 得.']],
    quiz: [
      ['"She sings well."', ['她唱得很好。', '她唱很好得。', '她很好唱得。'], 'Verb + 得 + description.'],
      ['他写汉字写___很漂亮。', ['得', '的', '地'], 'Verb + 得.']
    ],
    cov: ['2.30', '2.52']
  }),
  L({
    id: '2-de-adverb',
    cat: 'particles',
    title: '地: how an action is done (-ly)',
    key: '高兴地',
    sum: 'Describer + 地 + verb, like English "-ly".',
    exp: '地 turns a description into an adverb before a verb: 高兴地唱歌 ("sing happily"). Compare the three "de": 的 before nouns, 地 before verbs, 得 after verbs.',
    pat: ['Describer + 地 + Verb'],
    ex: [
      ['大家正在高兴地唱歌。', 'Dàjiā zhèngzài gāoxìng de chàng gē.', 'Everyone is singing happily.'],
      ['他慢慢地走了。', 'Tā mànmàn de zǒu le.', 'He walked away slowly.'],
      ['孩子们快乐地跳舞。', 'Háizimen kuàilè de tiàowǔ.', 'The children are dancing happily.']
    ],
    quiz: [
      ['他高兴___唱歌。', ['地', '得', '的'], 'Before a verb: 地.'],
      ['我的书 / 跑得快 / 慢慢地走: which "de" comes before a verb?', ['地', '的', '得'], '地 before verbs.']
    ],
    cov: ['2.30']
  }),
  L({
    id: '2-mood-particles',
    cat: 'particles',
    title: 'Mood words: 吧 (guess), 呢 (wondering), 啊 (feeling)',
    key: '吧 / 呢 / 啊',
    sum: 'Small words at the end that change the tone of a sentence.',
    exp: '吧 at the end of a question shows you are fairly sure: 这是你的手机吧？ ("This is your phone, right?"). 呢 after a question-word question makes it softer, like wondering aloud. 啊 adds warmth or surprise to an exclamation.',
    pat: ['Statement + 吧？ (I guess…, right?)', 'Question-word question + 呢？', 'Exclamation + 啊！'],
    ex: [
      ['这是你的手机吧？', 'Zhè shì nǐ de shǒujī ba?', 'This is your phone, right?'],
      ['这么晚了，他已经睡觉了吧？', 'Zhème wǎn le, tā yǐjīng shuìjiào le ba?', 'It\'s so late, he must be asleep by now?'],
      ['她怎么不在家呢？', 'Tā zěnme bú zài jiā ne?', 'I wonder why she\'s not home.'],
      ['你汉语说得真好啊！', 'Nǐ Hànyǔ shuō de zhēn hǎo a!', 'Your Chinese is really good!']
    ],
    quiz: [['"You\'re Wang Ming, right?"', ['你是王明吧？', '你是王明呢？', '你是王明了？'], '吧 = I guess, right?']],
    cov: ['2.33']
  }),
  L({
    id: '2-shenmede',
    cat: 'patterns',
    title: '什么的: and so on',
    key: '什么的',
    sum: 'After a list, 什么的 means "and things like that".',
    exp: 'List one or more examples, then add 什么的: 唱歌、跳舞什么的. It is casual and spoken.',
    pat: ['A、B + 什么的'],
    ex: [
      ['他喜欢唱歌、跳舞什么的。', 'Tā xǐhuan chàng gē, tiàowǔ shénmede.', 'He likes singing, dancing and so on.'],
      ['足球、篮球什么的，我都喜欢。', 'Zúqiú, lánqiú shénmede, wǒ dōu xǐhuan.', 'Football, basketball, that sort of thing, I like them all.'],
      ['我买了苹果、牛奶什么的。', 'Wǒ mǎile píngguǒ, niúnǎi shénmede.', 'I bought apples, milk and so on.']
    ],
    quiz: [['Where does 什么的 go?', ['At the end of a list', 'Before the verb', 'At the start of the sentence'], 'After the examples.']],
    cov: ['2.41']
  }),

  // ── Comparisons ──────────────────────────────────────────────────
  L({
    id: '2-bi',
    cat: 'compare',
    title: '比: A is more … than B',
    key: 'A比B…',
    sum: 'A + 比 + B + adjective. Do not use 很 in a 比 sentence.',
    exp: 'English adds "-er" or "more". Chinese puts 比 between the two things and the plain adjective after: 今天比昨天热 ("Today is hotter than yesterday"). Do not add 很 or 非常. The negative is usually 没有 (see the next lesson).',
    pat: ['A + 比 + B + Adjective', 'A + 比 + B + Verb (喜欢…)'],
    ex: [
      ['今天比昨天热。', 'Jīntiān bǐ zuótiān rè.', 'Today is hotter than yesterday.'],
      ['我觉得红色的比黑色的好看。', 'Wǒ juéde hóngsè de bǐ hēisè de hǎokàn.', 'I think the red one looks better than the black one.'],
      ['姐姐比我高。', 'Jiějie bǐ wǒ gāo.', 'My older sister is taller than me.']
    ],
    mis: [['我比他很高。', '我比他高。', 'No 很 in a 比 sentence.'], ['我高比他。', '我比他高。', '比 + B comes before the adjective.']],
    quiz: [
      ['"Tea is cheaper than coffee."', ['茶比咖啡便宜。', '茶比咖啡很便宜。', '茶便宜比咖啡。'], 'A 比 B + adjective, no 很.'],
      ['火车___飞机慢。', ['比', '跟', '没'], 'A 比 B.']
    ],
    cov: ['2.25', '2.61']
  }),
  L({
    id: '2-bi-amount',
    cat: 'compare',
    title: '比 + how much: 一点儿, 多了, two years',
    key: '大两岁',
    sum: 'Add the difference after the adjective: 一点儿 (a bit), 多了 (much), 两岁 (by two years).',
    exp: 'To say how big the difference is, add it after the adjective: 贵一点儿 ("a bit more expensive"), 冷多了 / 冷得多 ("much colder"), 大两岁 ("two years older"). Never put 很 or 非常 before the adjective.',
    pat: ['A + 比 + B + Adjective + 一点儿 / 一些', 'A + 比 + B + Adjective + 多了 / 得多', 'A + 比 + B + Adjective + Number'],
    ex: [
      ['哥哥比我大两岁。', 'Gēge bǐ wǒ dà liǎng suì.', 'My older brother is two years older than me.'],
      ['咖啡比牛奶贵一点儿。', 'Kāfēi bǐ niúnǎi guì yìdiǎnr.', 'Coffee is a bit more expensive than milk.'],
      ['今天比昨天冷多了。', 'Jīntiān bǐ zuótiān lěng duō le.', 'Today is much colder than yesterday.'],
      ['坐地铁比坐公交车快一些。', 'Zuò dìtiě bǐ zuò gōngjiāochē kuài yìxiē.', 'The underground is a bit faster than the bus.']
    ],
    mis: [['他比我很大。', '他比我大多了。', 'Show "much" with 多了 after the adjective.'], ['我比他一点儿高。', '我比他高一点儿。', '一点儿 goes after the adjective.']],
    quiz: [['"This one is a bit cheaper."', ['这个便宜一点儿。', '这个一点儿便宜。', '这个有点儿便宜。'], 'Adjective + 一点儿 for comparisons.']],
    cov: ['2.62', '2.54']
  }),
  L({
    id: '2-meiyou-compare',
    cat: 'compare',
    title: 'A 没有 B (那么) …: not as … as',
    key: '没有…那么',
    sum: 'A 没有 B + adjective = "A is not as … as B". 有 asks "is A as … as B?"',
    exp: 'This is the usual negative of 比. 我没有他高 = "I\'m not as tall as him". Add 这么 / 那么 for "this / that much". In questions, 有 means "as … as": 你有他高吗？',
    pat: ['A + 没有 + B + (那么 / 这么) + Adjective', 'A + 有 + B + Adjective + 吗？'],
    ex: [
      ['今天没有昨天那么冷。', 'Jīntiān méiyǒu zuótiān nàme lěng.', 'Today isn\'t as cold as yesterday.'],
      ['我的汉语没有你这么好。', 'Wǒ de Hànyǔ méiyǒu nǐ zhème hǎo.', 'My Chinese isn\'t as good as yours.'],
      ['你有他高吗？', 'Nǐ yǒu tā gāo ma?', 'Are you as tall as him?']
    ],
    mis: [['我不比他高。(meaning "shorter")', '我没有他高。', 'Normal "not as … as" is 没有.']],
    quiz: [['"The bus is not as fast as the train."', ['公交车没有火车快。', '公交车比火车不快。', '公交车没比火车快。'], 'A 没有 B + adjective.']],
    cov: ['2.63']
  }),
  L({
    id: '2-bi-de',
    cat: 'compare',
    title: 'Comparing how well: 比 with 得',
    key: '跑得比他快',
    sum: 'Two orders: A 比 B + verb + 得 + adj, or A + verb + 得 + 比 B + adj.',
    exp: 'To compare how two people do something, mix 比 with 得. Both orders are correct: 她比我说得好 and 她说得比我好.',
    pat: ['A + 比 + B + Verb + 得 + Adjective', 'A + Verb + 得 + 比 + B + Adjective'],
    ex: [
      ['她比我说得好。', 'Tā bǐ wǒ shuō de hǎo.', 'She speaks better than me.'],
      ['我跑得比弟弟快。', 'Wǒ pǎo de bǐ dìdi kuài.', 'I run faster than my little brother.'],
      ['他唱得比我好多了。', 'Tā chàng de bǐ wǒ hǎo duō le.', 'He sings much better than me.']
    ],
    quiz: [['"He writes faster than me."', ['他写得比我快。', '他写比我得快。', '他比我快写得。'], 'Verb + 得 + 比 + B + adj.']],
    cov: ['2.64']
  }),
  L({
    id: '2-you-reach',
    cat: 'special',
    title: '有 + amount: "as much as, about"',
    key: '有三十岁吗',
    sum: '有 + number asks or says whether something reaches an amount.',
    exp: '有 can mean "reach, be as much as": 他有三十岁吗？ ("Is he even 30?"). It often appears in questions and estimates.',
    pat: ['Subject + 有 + Amount (+ 吗？)'],
    ex: [
      ['王老师有三十岁吗？', 'Wáng lǎoshī yǒu sānshí suì ma?', 'Is Teacher Wang 30 yet?'],
      ['这些水果有一百块钱吗？', 'Zhèxiē shuǐguǒ yǒu yìbǎi kuài qián ma?', 'Does this fruit come to 100 yuan?'],
      ['这个孩子有十岁吗？', 'Zhège háizi yǒu shí suì ma?', 'Is this child even ten?']
    ],
    quiz: [['"Is it even 100 yuan?"', ['有一百块吗？', '是一百块有吗？', '一百块有了吗？'], '有 + amount + 吗.']],
    cov: ['2.59']
  }),

  // ── Complements ──────────────────────────────────────────────────
  L({
    id: '2-result-complements',
    cat: 'complements',
    title: 'Results: 完, 懂, 好, 会, 错 after a verb',
    key: '听懂',
    sum: 'A second word after the verb shows the result: finished, understood, wrong…',
    exp: 'English often needs a whole phrase ("I heard it but didn\'t understand"). Chinese adds a result word: 听 (listen) + 懂 (understand) = 听懂. 完 = finished, 好 = done well / ready, 会 = mastered, 错 = wrong. The negative uses 没: 没听懂.',
    pat: ['Verb + Result (+ 了)', '没 + Verb + Result'],
    ex: [
      ['老师的话你听懂了吗？', 'Lǎoshī de huà nǐ tīngdǒng le ma?', 'Did you understand what the teacher said?'],
      ['这个字你写错了。', 'Zhège zì nǐ xiěcuò le.', 'You wrote this character wrong.'],
      ['衣服已经洗好了。', 'Yīfu yǐjīng xǐhǎo le.', 'The clothes are washed.'],
      ['我学会游泳了。', 'Wǒ xuéhuì yóuyǒng le.', 'I\'ve learned to swim.'],
      ['我还没做完。', 'Wǒ hái méi zuòwán.', 'I haven\'t finished yet.']
    ],
    mis: [['我不听懂。(past)', '我没听懂。', 'A result that did not happen uses 没.']],
    quiz: [
      ['"I\'ve finished eating."', ['我吃完了。', '我吃了完。', '我完吃了。'], 'Verb + 完 + 了.'],
      ['你看___了吗？(understand by reading)', ['懂', '错', '会'], '看懂 = read and understand.']
    ],
    cov: ['2.48', '2.34']
  }),
  L({
    id: '2-direction-simple',
    cat: 'complements',
    title: 'Direction: verb + 来 / 去',
    key: '回来 / 回去',
    sum: '来 = towards the speaker, 去 = away from the speaker.',
    exp: 'After a movement verb, 来 means the movement comes towards you, and 去 means it goes away from you: 你上来吧 ("Come up", I\'m upstairs); 快回去吧 ("Go back"). A place object goes between the verb and 来/去: 回家去, 进教室来.',
    pat: ['Verb + 来 / 去', 'Verb + Place + 来 / 去'],
    ex: [
      ['你上来吧，我在楼上等你。', 'Nǐ shànglai ba, wǒ zài lóu shang děng nǐ.', 'Come on up, I\'m waiting upstairs.'],
      ['太晚了，你快回去吧。', 'Tài wǎn le, nǐ kuài huíqu ba.', 'It\'s late, go on back home.'],
      ['他进教室来了。', 'Tā jìn jiàoshì lai le.', 'He came into the classroom.']
    ],
    mis: [['我回来家。', '我回家来。', 'Place goes before 来 / 去.']],
    quiz: [['You are upstairs. Tell your friend: "Come up!"', ['上来吧！', '上去吧！', '下来吧！'], 'Towards you: 来.']],
    cov: ['2.49']
  }),
  L({
    id: '2-direction-more',
    cat: 'complements',
    title: 'Direction: verb + 上, 下, 进, 出, 过, 回',
    key: '走进',
    sum: 'These words after a verb show the direction: up, down, in, out, across, back.',
    exp: 'A verb of moving + a direction word: 走进 (walk in), 跑下 (run down), 飞上 (fly up), 拿出 (take out), 走过 (walk past), 带回 (bring back). A place can follow: 走进办公室.',
    pat: ['Verb + 上 / 下 / 进 / 出 / 过 / 回 + (Place)'],
    ex: [
      ['老师走进教室了。', 'Lǎoshī zǒujìn jiàoshì le.', 'The teacher walked into the classroom.'],
      ['弟弟跑下楼了。', 'Dìdi pǎoxià lóu le.', 'My little brother ran downstairs.'],
      ['他从书包里拿出一本书。', 'Tā cóng shūbāo li náchū yì běn shū.', 'He took a book out of his schoolbag.']
    ],
    quiz: [['"walk out of the room"', ['走出房间', '出走房间', '房间走出'], 'Verb + 出 + place.']],
    cov: ['2.50']
  }),
  L({
    id: '2-direction-compound',
    cat: 'complements',
    title: 'Direction: 进来, 出去, 回来, 起来…',
    key: '走进来',
    sum: 'Combine 上/下/进/出/回/过/起 with 来/去 for full directions.',
    exp: 'The first part gives the direction (in, out, up…), and 来 / 去 tells if it is towards or away from you: 跑进来 = run in (towards me). A place goes before 来 / 去: 走进教室来. 起来 means "up" (stand up, get up).',
    pat: ['Verb + 进 / 出 / 上 / 下 / 回 / 过 / 起 + 来 / 去', 'Verb + 进 / 出 … + Place + 来 / 去'],
    ex: [
      ['车开过来了。', 'Chē kāi guòlai le.', 'The car drove over (towards us).'],
      ['他跑出去了。', 'Tā pǎo chūqu le.', 'He ran out.'],
      ['请大家站起来。', 'Qǐng dàjiā zhàn qǐlai.', 'Please stand up, everyone.'],
      ['我明天回来。', 'Wǒ míngtiān huílai.', 'I\'ll be back tomorrow.']
    ],
    quiz: [['You are inside. "Come in!"', ['进来吧！', '进去吧！', '出来吧！'], 'In + towards you = 进来.']],
    cov: ['2.51']
  }),

  // ── Sentence structures ─────────────────────────────────────────
  L({
    id: '2-topic-comment',
    cat: 'basics',
    title: 'Topic first: 她个子很高',
    key: '她个子很高',
    sum: 'Start with a topic, then say something about one part of it.',
    exp: 'Chinese often names the topic first, then makes a small sentence about it: 她个子很高 ("She is tall", literally "She, build very tall"). 这件事我知道 ("This matter, I know it").',
    pat: ['Topic + (Subject + Predicate)'],
    ex: [
      ['她个子很高。', 'Tā gèzi hěn gāo.', 'She is tall.'],
      ['这件事我知道。', 'Zhè jiàn shì wǒ zhīdào.', 'I know about this.'],
      ['我身体很好。', 'Wǒ shēntǐ hěn hǎo.', 'I\'m in good health.']
    ],
    quiz: [['Natural way to say "He has big eyes"?', ['他眼睛很大。', '他有很大眼睛的。', '他的很大眼睛。'], 'Topic + part + adjective.']],
    cov: ['2.55']
  }),
  L({
    id: '2-object-first',
    cat: 'basics',
    title: 'Object first: 那本书我看过了',
    key: '书我看了',
    sum: 'You can move a known object to the front of the sentence.',
    exp: 'When both people know what you are talking about, the object can come first as the topic: 那本书我看过了 ("That book, I\'ve read it"). Sometimes the person is left out: 水果都吃完了 ("The fruit is all eaten").',
    pat: ['Object + Subject + Verb …', 'Object + 都 / 已经 + Verb + Result + 了'],
    ex: [
      ['那本书我看过了。', 'Nà běn shū wǒ kànguo le.', 'I\'ve read that book.'],
      ['水果都吃完了。', 'Shuǐguǒ dōu chīwán le.', 'The fruit has all been eaten.'],
      ['这本书你看完了吗？', 'Zhè běn shū nǐ kànwán le ma?', 'Have you finished reading this book?']
    ],
    quiz: [['"The tickets have all been sold."', ['票都卖完了。', '都卖完了票。', '卖完票都了。'], 'Known object first.']],
    cov: ['2.45']
  }),
  L({
    id: '2-noun-phrase-predicate',
    cat: 'basics',
    title: 'Describing people with noun phrases',
    key: '高个子',
    sum: 'A noun phrase can describe someone without a verb: 他上海人.',
    exp: 'In speech, Chinese can describe looks, age or hometown with just noun phrases: 她高个子、大眼睛. 王老师上海人，四十多岁. This is common when describing people.',
    pat: ['Subject + Noun phrase (looks, age, hometown)'],
    ex: [
      ['她高个子、大眼睛，很漂亮。', 'Tā gāo gèzi, dà yǎnjing, hěn piàoliang.', 'She\'s tall with big eyes, very pretty.'],
      ['王老师上海人，四十多岁。', 'Wáng lǎoshī Shànghǎi rén, sìshí duō suì.', 'Teacher Wang is from Shanghai, in his forties.']
    ],
    quiz: [['"He\'s from Beijing, about 30." (spoken)', ['他北京人，三十多岁。', '他是北京三十多岁。', '他北京有人三十岁。'], 'Noun phrases as description.']],
    cov: ['2.46']
  }),
  L({
    id: '2-clause-modifiers',
    cat: 'particles',
    title: 'Long describers with 的: 唱歌的女孩儿',
    key: '…的人',
    sum: 'A whole verb phrase + 的 can describe a noun, like English "who / that".',
    exp: 'English puts "who" clauses after the noun ("the girl who is singing"). Chinese puts them before, with 的: 唱歌的女孩儿. The noun can even be dropped: 妈妈做的 ("what Mum made"), 白色的 ("the white one").',
    pat: ['Verb phrase + 的 + Noun', 'Describer + 的 (noun understood)'],
    ex: [
      ['那个唱歌的女孩儿是谁？', 'Nàge chàng gē de nǚháir shì shéi?', 'Who\'s that girl singing?'],
      ['这就是我学习汉语的学校。', 'Zhè jiù shì wǒ xuéxí Hànyǔ de xuéxiào.', 'This is the school where I study Chinese.'],
      ['我不知道电影开始的时间。', 'Wǒ bù zhīdào diànyǐng kāishǐ de shíjiān.', 'I don\'t know what time the film starts.'],
      ['这个是便宜的，那个是贵的。', 'Zhège shì piányi de, nàge shì guì de.', 'This one is the cheap one; that one is the expensive one.']
    ],
    mis: [['女孩儿唱歌的', '唱歌的女孩儿', 'The describing part comes before the noun.']],
    quiz: [
      ['"the book I bought"', ['我买的书', '书我买的', '我书买的'], 'Clause + 的 + noun.'],
      ['"the red one"', ['红色的', '红色', '的红色'], 'Describer + 的.']
    ],
    cov: ['2.47', '2.35']
  }),
  L({
    id: '2-shi-de-describe',
    cat: 'special',
    title: '是…的 for describing: "It\'s a new one"',
    key: '是新的',
    sum: '是 + describer + 的 says what kind something is.',
    exp: 'This 是…的 classifies something: 那件衣服是新的 ("That shirt is new / a new one"). It is a stronger statement than 很新 and is often used to say what condition or type something is.',
    pat: ['Subject + 是 + Adjective / Noun + 的'],
    ex: [
      ['那件衣服是新的。', 'Nà jiàn yīfu shì xīn de.', 'That item of clothing is new.'],
      ['这个手机是坏的。', 'Zhège shǒujī shì huài de.', 'This phone is broken.'],
      ['这本书是中文的。', 'Zhè běn shū shì Zhōngwén de.', 'This book is in Chinese.']
    ],
    quiz: [['"This cup is mine."', ['这个杯子是我的。', '这个杯子是我。', '这个杯子我是的。'], '是 + 我 + 的.']],
    cov: ['2.58']
  }),
  L({
    id: '2-exist-zhe',
    cat: 'special',
    title: 'Describing a scene: place + verb + 着 + thing',
    key: '门口站着…',
    sum: 'Place + verb + 着 + someone: "Standing at the door is…"',
    exp: 'To describe what is at a place and how it is there, start with the place, then verb + 着, then the thing: 门口站着一个人 ("A person is standing at the door"). It is very common in stories.',
    pat: ['Place + Verb + 着 + (Number + Measure) + Noun'],
    ex: [
      ['门口站着一个人。', 'Ménkǒu zhànzhe yí gè rén.', 'Someone is standing at the door.'],
      ['教室里坐着十几个学生。', 'Jiàoshì li zuòzhe shíjǐ gè xuésheng.', 'A dozen or so students are sitting in the classroom.'],
      ['外边站着很多人。', 'Wàibian zhànzhe hěn duō rén.', 'Lots of people are standing outside.']
    ],
    quiz: [['"Two people are sitting in the car."', ['车里坐着两个人。', '两个人坐着车里。', '车里有坐两个人着。'], 'Place + verb + 着 + thing.']],
    cov: ['2.60'],
    tense: 'state'
  }),
  L({
    id: '2-pivot',
    cat: 'special',
    title: 'Asking or making someone do: 请, 叫, 让',
    key: '让他…',
    sum: 'A + 请 / 叫 / 让 + B + verb: A asks / tells / lets B do something.',
    exp: 'The person in the middle is both the object of 请 / 叫 / 让 and the doer of the next verb: 妈妈叫我去超市 ("Mum told me to go to the supermarket"). 请 is polite (invite, ask), 叫 and 让 are "tell / let / make".',
    pat: ['A + 请 / 叫 / 让 + B + Verb (+ Object)'],
    ex: [
      ['妈妈叫我去超市买水果。', 'Māma jiào wǒ qù chāoshì mǎi shuǐguǒ.', 'Mum told me to go to the supermarket to buy fruit.'],
      ['我想请老师教我中文。', 'Wǒ xiǎng qǐng lǎoshī jiāo wǒ Zhōngwén.', 'I\'d like to ask a teacher to teach me Chinese.'],
      ['老师让我们介绍一下自己。', 'Lǎoshī ràng wǒmen jièshào yíxià zìjǐ.', 'The teacher had us introduce ourselves.']
    ],
    quiz: [['"Dad let me drive."', ['爸爸让我开车。', '爸爸开车让我。', '我让爸爸开车。'], 'A 让 B + verb.']],
    cov: ['2.66', '2.37']
  }),
  L({
    id: '2-gei-double',
    cat: 'special',
    title: 'Verb + 给 + person + thing: 送给我一个…',
    key: '送给',
    sum: 'With verbs like 送, 卖, 借, 还, add 给 before the person.',
    exp: 'Some verbs of giving join with 给: 送给 (give as a gift), 卖给 (sell to), 还给 (give back to). The person comes right after 给, then the thing.',
    pat: ['Subject + Verb + 给 + Person + Thing'],
    ex: [
      ['爸爸送给我一个新手机。', 'Bàba sònggěi wǒ yí gè xīn shǒujī.', 'Dad gave me a new phone.'],
      ['他卖给我一本中文书。', 'Tā màigěi wǒ yì běn Zhōngwén shū.', 'He sold me a Chinese book.'],
      ['老师送给我一本书。', 'Lǎoshī sònggěi wǒ yì běn shū.', 'The teacher gave me a book.']
    ],
    quiz: [['"I gave her a cup."', ['我送给她一个杯子。', '我送一个杯子给她了吗。', '我给送她一个杯子。'], 'Verb + 给 + person + thing.']],
    cov: ['2.67']
  }),
  L({
    id: '2-phrase-types',
    cat: 'basics',
    title: 'Building blocks: noun, verb and adjective phrases',
    key: '短语',
    sum: 'Chinese sentences are built from a few kinds of phrases. Knowing them helps you read longer sentences.',
    exp: 'A noun phrase names something (新电脑, 老师的书, 一个男孩). A verb phrase says what happens (写汉字, 经常上网, 坐地铁去学校: two verbs in a row is common). An adjective phrase describes (很累, 慢一点儿). Spotting these blocks makes long sentences easier.',
    pat: ['Noun phrase: describer + noun', 'Verb phrase: (adverb) + verb + (object / result)', 'Adjective phrase: (degree word) + adjective'],
    ex: [
      ['我想买新电脑。', 'Wǒ xiǎng mǎi xīn diànnǎo.', 'I want to buy a new computer.'],
      ['我每天坐地铁去学校。', 'Wǒ měi tiān zuò dìtiě qù xuéxiào.', 'I take the underground to school every day.'],
      ['今天我很累。', 'Jīntiān wǒ hěn lèi.', 'I\'m tired today.']
    ],
    quiz: [['Which is a verb phrase?', ['经常上网', '老师的书', '非常忙'], 'Adverb + verb + object.']],
    cov: ['2.36', '2.38', '2.39', '2.40']
  })
];
