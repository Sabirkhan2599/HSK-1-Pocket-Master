// HSK 4 grammar lessons. Original explanations and examples, written for
// HSK Pocket. Examples use HSK 1-4 words only (names aside). `cov` lists the
// official syllabus items each lesson teaches (see ../grammarSyllabus.ts).

import { lesson } from './types';

const L = lesson(4);

export const HSK4_GRAMMAR = [
  // ── 把, 被 and causatives ─────────────────────────────────────────
  L({
    id: '4-ba-more',
    cat: 'special',
    title: '把 (4): more 把 patterns',
    key: '把…洗一洗',
    sum: '把 + thing + doubled verb / verb + 了 / verb + amount / adverb + verb.',
    exp: 'At HSK 4 you meet more endings for 把 sentences. A doubled verb (把衣服洗一洗, "give the clothes a wash"). Verb + 了 for something lost or finished (把密码忘了). Verb + number of times or length (把他批评了一顿). An adverb or direction before the verb (别把垃圾往地上扔).',
    pat: ['把 + Thing + Verb + (一 / 了) + Verb', '把 + Thing + Verb + 了', '把 + Thing + Verb + Amount', '把 + Thing + Adverb / 往… + Verb'],
    ex: [
      ['你再把那件衣服洗一洗。', 'Nǐ zài bǎ nà jiàn yīfu xǐ yi xǐ.', 'Give that shirt another wash.'],
      ['我把银行卡密码忘了。', 'Wǒ bǎ yínhángkǎ mìmǎ wàng le.', 'I\'ve forgotten my bank card PIN.'],
      ['因为不收拾房间，妈妈把他批评了一顿。', 'Yīnwèi bù shōushi fángjiān, māma bǎ tā pīpíngle yí dùn.', 'Because he didn\'t tidy his room, Mum gave him a telling-off.'],
      ['你别把垃圾往地上扔。', 'Nǐ bié bǎ lājī wǎng dì shang rēng.', 'Don\'t throw rubbish on the ground.'],
      ['请大家把说明书认真读一读。', 'Qǐng dàjiā bǎ shuōmíngshū rènzhēn dú yi dú.', 'Everyone, please read the instructions carefully.']
    ],
    mis: [['我把手机丢。', '我把手机丢了。', 'The verb needs 了 or another ending.']],
    quiz: [
      ['"He lost his new phone."', ['他把新买的手机丢了。', '他把丢了新买的手机。', '他新买的手机把丢了。'], '把 + thing + verb + 了.'],
      ['你把桌子擦___。', ['一擦', '擦', '着'], 'Doubled verb: 擦一擦.']
    ],
    cov: ['4.55', '4.56', '4.57', '4.58']
  }),
  L({
    id: '4-jiang',
    cat: 'prepositions',
    title: '将 (formal 把), and 由 (by whom)',
    key: '将 / 由',
    sum: '将 = a written 把. 由 + person + verb = "is done by".',
    exp: 'In signs, rules and formal writing, 将 replaces 把: 请将垃圾带走 ("Please take your rubbish with you"). 由 shows who is responsible for doing something: 这件事由你负责 ("You are in charge of this"). 将 can also mean "will" (see the 将要 lesson).',
    pat: ['将 + Thing + Verb + …', 'Thing + 由 + Person + Verb'],
    ex: [
      ['离开教室时，请将门窗关好。', 'Líkāi jiàoshì shí, qǐng jiāng mén chuāng guānhǎo.', 'When leaving the classroom, please close the doors and windows.'],
      ['根据规定，禁止将食物带进图书馆。', 'Gēnjù guīdìng, jìnzhǐ jiāng shíwù dài jìn túshūguǎn.', 'By the rules, food may not be brought into the library.'],
      ['这次活动由王老师负责。', 'Zhè cì huódòng yóu Wáng lǎoshī fùzé.', 'Teacher Wang is in charge of this event.']
    ],
    quiz: [['In a formal notice, 把 often becomes…', ['将', '被', '让'], '将 = formal 把.']],
    cov: ['4.15', '4.14']
  }),
  L({
    id: '4-rang-passive',
    cat: 'special',
    title: 'Passive with 叫 / 让 (spoken 被)',
    key: '让…拿走了',
    sum: 'In speech, 叫 and 让 can replace 被. A doer must follow.',
    exp: '我的自行车让朋友借去了 = "My bike was borrowed by a friend". With 叫 / 让 you must name the doer (or use 人 / 谁); with 被 you can leave it out.',
    pat: ['Thing + 叫 / 让 + Doer + Verb + Result'],
    ex: [
      ['我的自行车让朋友借去了。', 'Wǒ de zìxíngchē ràng péngyou jièqu le.', 'My bike was borrowed by a friend.'],
      ['相机叫谁拿走了？', 'Xiàngjī jiào shéi názǒu le?', 'Who took the camera?'],
      ['蛋糕让弟弟吃完了。', 'Dàngāo ràng dìdi chīwán le.', 'The cake was all eaten by my little brother.']
    ],
    mis: [['钱包让拿走了。', '钱包让人拿走了。 / 钱包被拿走了。', '叫 / 让 need a doer; 被 does not.']],
    quiz: [['Which needs a doer after it?', ['让', '被', 'both can drop it'], '叫 / 让 must have a doer.']],
    cov: ['4.59', '4.15']
  }),
  L({
    id: '4-causative',
    cat: 'special',
    title: 'Make someone feel: 使 / 让 + person + feeling',
    key: '使我…',
    sum: 'Cause + 使 / 让 + person + change / feeling.',
    exp: '使 is a formal "make, cause"; 让 is everyday. 这件事使我改变了看法 ("This made me change my view"). 那些回忆让我很感动 ("Those memories moved me").',
    pat: ['Cause + 使 / 让 + Person + Verb / Adjective'],
    ex: [
      ['这件事使我改变了对她的看法。', 'Zhè jiàn shì shǐ wǒ gǎibiànle duì tā de kànfǎ.', 'This changed my opinion of her.'],
      ['他的话让我很感动。', 'Tā de huà ràng wǒ hěn gǎndòng.', 'His words moved me.'],
      ['运动使人快乐。', 'Yùndòng shǐ rén kuàilè.', 'Exercise makes people happy.']
    ],
    quiz: [['"The news made everyone excited." (formal)', ['这个消息使大家很激动。', '这个消息被大家很激动。', '这个消息把大家很激动。'], '使 + person + feeling.']],
    cov: ['4.62']
  }),
  L({
    id: '4-praise-elect',
    cat: 'special',
    title: 'Praise / choose someone as…: 表扬, 选…做',
    key: '选他当…',
    sum: 'A + 表扬 / 批评 + B + reason. A + 选 + B + 做 / 当 + role.',
    exp: 'Some verbs take a person and then say why or what for: 老师表扬我取得了好成绩 ("The teacher praised me for getting good grades"). With 选 / 叫 + person + 做 / 当 / 为 + role: 大家选他当班长 ("Everyone chose him as class monitor").',
    pat: ['A + 表扬 / 批评 + B + Reason', 'A + 选 / 收 + B + 做 / 当 / 为 + Role'],
    ex: [
      ['老师表扬我取得了好成绩。', 'Lǎoshī biǎoyáng wǒ qǔdéle hǎo chéngjì.', 'The teacher praised me for getting good grades.'],
      ['同学们选我做小组长。', 'Tóngxuémen xuǎn wǒ zuò xiǎozǔzhǎng.', 'My classmates chose me as group leader.'],
      ['妈妈批评他回家太晚。', 'Māma pīpíng tā huíjiā tài wǎn.', 'Mum told him off for coming home too late.']
    ],
    quiz: [['"They chose her as team captain."', ['他们选她当队长。', '他们选当她队长。', '她选他们当队长。'], '选 + person + 当 + role.']],
    cov: ['4.60', '4.61']
  }),

  // ── Comparisons ──────────────────────────────────────────────────
  L({
    id: '4-buru',
    cat: 'compare',
    title: 'Not as good as: A 不如 B',
    key: '不如',
    sum: 'A 不如 B (+ adjective) = A is not as good / … as B.',
    exp: '不如 means "is not as good as". Alone it already means "worse": 我不如他 ("I\'m not as good as him"). With an adjective it compares that quality: 打车不如坐地铁快.',
    pat: ['A + 不如 + B', 'A + 不如 + B + Adjective'],
    ex: [
      ['现在堵车，打车不如坐地铁快。', 'Xiànzài dǔchē, dǎchē bùrú zuò dìtiě kuài.', 'With the traffic, a taxi isn\'t as fast as the underground.'],
      ['我觉得玩游戏不如看小说有意思。', 'Wǒ juéde wán yóuxì bùrú kàn xiǎoshuō yǒu yìsi.', 'I find games less interesting than novels.'],
      ['我的中文不如他。', 'Wǒ de Zhōngwén bùrú tā.', 'My Chinese isn\'t as good as his.']
    ],
    quiz: [['"Today isn\'t as warm as yesterday."', ['今天不如昨天暖和。', '今天比昨天不如暖和。', '今天不如暖和昨天。'], 'A 不如 B + adj.']],
    cov: ['4.63']
  }),
  L({
    id: '4-xiangbi',
    cat: 'compare',
    title: 'Compared with: 跟 / 与…相比',
    key: '跟…相比',
    sum: '跟 / 与 + B + 相比，A + 更 / 比较 + adjective.',
    exp: 'This sets up a comparison at the start of a sentence: 跟线下购物相比，上网买东西更方便. It is common in writing and exams.',
    pat: ['跟 / 与 + B + 相比，A + 更 / 比较 + …'],
    ex: [
      ['跟去商店相比，上网买东西更符合年轻人的习惯。', 'Gēn qù shāngdiàn xiāngbǐ, shàngwǎng mǎi dōngxi gèng fúhé niánqīngrén de xíguàn.', 'Compared with going to shops, online shopping suits young people\'s habits better.'],
      ['与去年相比，今年的收入提高了不少。', 'Yǔ qùnián xiāngbǐ, jīnnián de shōurù tígāole bù shǎo.', 'Compared with last year, income this year has risen quite a lot.']
    ],
    quiz: [['"Compared with Beijing, Shanghai is warmer."', ['跟北京相比，上海更暖和。', '上海相比北京更暖和。', '跟上海相比北京，更暖和。'], '跟 B 相比，A 更….']],
    cov: ['4.64', '4.17', '4.19']
  }),
  L({
    id: '4-yi-bi-yi',
    cat: 'compare',
    title: 'Better each time: 一 + measure + 比 + 一 + measure',
    key: '一天比一天',
    sum: '一天比一天 + adjective = getting more … day by day.',
    exp: 'This shows steady change: 天气一天比一天暖和 ("It\'s getting warmer every day"). 他的表演一次比一次精彩 ("Each performance is better than the last").',
    pat: ['一 + Measure + 比 + 一 + Measure + Adjective'],
    ex: [
      ['他的表演一次比一次精彩。', 'Tā de biǎoyǎn yí cì bǐ yí cì jīngcǎi.', 'Each of his performances is better than the last.'],
      ['最近天气一天比一天暖和。', 'Zuìjìn tiānqì yì tiān bǐ yì tiān nuǎnhuo.', 'Lately it\'s getting warmer day by day.'],
      ['孩子们一年比一年高。', 'Háizimen yì nián bǐ yì nián gāo.', 'The children get taller every year.']
    ],
    quiz: [['"getting better every year"', ['一年比一年好', '一年一年比好', '比一年一年好'], '一 M 比 一 M + adj.']],
    cov: ['4.33']
  }),

  // ── Adverbs ──────────────────────────────────────────────────────
  L({
    id: '4-degree',
    cat: 'adverbs',
    title: 'Degree: 十分, 更加, 稍微, 尤其, 多么',
    key: '尤其',
    sum: '十分 = very (formal). 更加 = even more. 稍微 = slightly. 尤其 = especially. 多么 = how (exclamation).',
    exp: '十分 is a written 非常. 更加 is a stronger 更. 稍微 + verb / adjective + 一点儿 / 一下 = "a little". 尤其 points to one example among many: 我喜欢运动，尤其是游泳. 多么…啊 = "how…!"',
    pat: ['十分 / 更加 + Adjective', '稍微 + Adjective / Verb + 一点儿 / 一下', '…，尤其(是) + Example', '多么 + Adjective + 啊！'],
    ex: [
      ['那位导游对游客十分热情。', 'Nà wèi dǎoyóu duì yóukè shífēn rèqíng.', 'That tour guide is very warm towards tourists.'],
      ['请稍微等一下。', 'Qǐng shāowēi děng yíxià.', 'Please wait a moment.'],
      ['我喜欢运动，尤其是游泳。', 'Wǒ xǐhuan yùndòng, yóuqí shì yóuyǒng.', 'I like sport, especially swimming.'],
      ['这里的风景多么美丽啊！', 'Zhèlǐ de fēngjǐng duōme měilì a!', 'How beautiful the scenery is here!']
    ],
    quiz: [['"Could you speak a little slower?"', ['你能稍微说慢一点儿吗？', '你能说稍微慢吗？', '你能稍微一点儿说慢吗？'], '稍微 + verb + adjective + 一点儿.']],
    cov: ['4.06']
  }),
  L({
    id: '4-scope',
    cat: 'adverbs',
    title: 'All, only, at least: 全, 共, 光, 仅仅, 至少',
    key: '至少',
    sum: '全 = all, entirely. 共 = in total. 光 / 仅 / 仅仅 = only. 至少 = at least.',
    exp: '全 can mean "the whole" or "all": 全家, 全都. 共 is a formal 一共. 光 is spoken "only", 仅 / 仅仅 are written. 至少 sets a minimum.',
    pat: ['全 + Noun / 全(都) + Verb', '共 + Verb + Amount', '光 / 仅(仅) + Verb / Noun', '至少 + Amount'],
    ex: [
      ['我们全家都喜欢旅游。', 'Wǒmen quánjiā dōu xǐhuan lǚyóu.', 'My whole family loves travelling.'],
      ['光吃水果不够，还要吃饭。', 'Guāng chī shuǐguǒ bú gòu, hái yào chī fàn.', 'Eating only fruit isn\'t enough, you need proper meals.'],
      ['这仅仅是一个开始。', 'Zhè jǐnjǐn shì yí gè kāishǐ.', 'This is only the beginning.'],
      ['从这儿到机场至少要一个小时。', 'Cóng zhèr dào jīchǎng zhìshǎo yào yí gè xiǎoshí.', 'It takes at least an hour from here to the airport.']
    ],
    quiz: [['"at least three days"', ['至少三天', '三天至少', '至三少天'], '至少 + amount.']],
    cov: ['4.07']
  }),
  L({
    id: '4-time-adverbs',
    cat: 'adverbs',
    title: 'Time: 按时, 从来, 赶紧, 忽然, 本来, 已',
    key: '从来',
    sum: '按时 = on time. 从来 = ever / never. 赶紧 / 赶快 = hurry. 忽然 = suddenly. 本来 = originally.',
    exp: '从来 + 不 / 没 = "never": 从来没去过. 赶紧 and 赶快 mean "quickly, hurry to". 忽然 = "suddenly". 本来 = "originally, at first" (things changed later). 已 is a written 已经. 从 + 不 / 没 is a short 从来.',
    pat: ['按时 + Verb', '从来 + 不 / 没 + Verb', '赶紧 / 赶快 + Verb', '本来 + …，(后来 / 现在)…'],
    ex: [
      ['医生让我回家按时吃药。', 'Yīshēng ràng wǒ huíjiā ànshí chī yào.', 'The doctor told me to take my medicine on time.'],
      ['我从来没有离开过家乡。', 'Wǒ cónglái méiyǒu líkāiguo jiāxiāng.', 'I\'ve never left my hometown.'],
      ['咱们赶快往前走，大家都在前面等着呢。', 'Zánmen gǎnkuài wǎng qián zǒu, dàjiā dōu zài qiánmiàn děngzhe ne.', 'Let\'s hurry on, everyone is waiting ahead.'],
      ['我本来打算学一年中文就回国，现在想继续学下去。', 'Wǒ běnlái dǎsuàn xué yì nián Zhōngwén jiù huíguó, xiànzài xiǎng jìxù xué xiaqu.', 'I originally planned to study Chinese for a year, but now I want to carry on.']
    ],
    mis: [['我从来去过。', '我从来没去过。', '从来 is usually with a negative.']],
    quiz: [['"He never drinks coffee."', ['他从来不喝咖啡。', '他从来喝咖啡不。', '他不从来喝咖啡。'], '从来 + 不 + verb.']],
    cov: ['4.08'],
    tense: 'past'
  }),
  L({
    id: '4-jiangyao',
    cat: 'time',
    title: 'Formal future: 将, 将要',
    key: '将要',
    sum: '将 / 将要 + verb = "will, is going to" in formal language.',
    exp: 'News, notices and plans use 将 / 将要 for the future: 公司下周将要推出新手机 ("The company will launch a new phone next week"). In speech, people use 要 or 会.',
    pat: ['Subject + 将 / 将要 + Verb'],
    ex: [
      ['根据计划，公司下周将要推出新手机。', 'Gēnjù jìhuà, gōngsī xià zhōu jiāngyào tuīchū xīn shǒujī.', 'According to plan, the company will launch a new phone next week.'],
      ['学校最近将要安排我们去南方调查。', 'Xuéxiào zuìjìn jiāngyào ānpái wǒmen qù nánfāng diàochá.', 'The school will soon send us south to do a survey.'],
      ['比赛将在明天上午举行。', 'Bǐsài jiāng zài míngtiān shàngwǔ jǔxíng.', 'The match will be held tomorrow morning.']
    ],
    quiz: [['Which is the formal "will"?', ['将要', '快要…了', '想'], '将 / 将要 is formal.']],
    cov: ['4.08'],
    tense: 'future'
  }),
  L({
    id: '4-frequency',
    cat: 'adverbs',
    title: 'Frequency: 往往, 偶尔, 重新, 再次, 老',
    key: '往往',
    sum: '往往 = usually (as a pattern). 偶尔 = occasionally. 重新 = again from scratch. 再次 = once more. 老 = always (complaining).',
    exp: '往往 describes a general pattern seen many times, not a personal plan. 重新 means doing something over in a new way. 再次 is a formal "again". 老 is spoken "always", often with a complaint: 他老迟到.',
    pat: ['往往 + Verb', '偶尔 + Verb', '重新 + Verb', '老 + Verb'],
    ex: [
      ['周末的时候，商场里往往人很多。', 'Zhōumò de shíhou, shāngchǎng li wǎngwǎng rén hěn duō.', 'At weekends the shopping centre is usually crowded.'],
      ['我们需要重新安排会议时间。', 'Wǒmen xūyào chóngxīn ānpái huìyì shíjiān.', 'We need to reschedule the meeting.'],
      ['我偶尔也会自己做饭。', 'Wǒ ǒu\'ěr yě huì zìjǐ zuò fàn.', 'Occasionally I cook for myself too.'],
      ['你怎么老忘带钥匙？', 'Nǐ zěnme lǎo wàng dài yàoshi?', 'Why do you always forget your keys?']
    ],
    mis: [['我明天往往去跑步。', '我明天去跑步。', '往往 describes a pattern seen many times, not a plan.']],
    quiz: [['"Please write it again (from scratch)."', ['请重新写一遍。', '请往往写一遍。', '请偶尔写一遍。'], '重新 = do over.']],
    cov: ['4.09'],
    tense: 'present'
  }),
  L({
    id: '4-manner',
    cat: 'adverbs',
    title: 'On purpose, each other: 故意, 互相, 相互',
    key: '互相',
    sum: '故意 = on purpose. 互相 / 相互 = each other.',
    exp: '故意 shows something was done deliberately: 我不是故意的 ("I didn\'t mean to"). 互相 and 相互 come before a verb: 互相帮助 ("help each other"). 相互 is more formal.',
    pat: ['故意 + Verb', '互相 / 相互 + Verb'],
    ex: [
      ['真对不起，我不是故意的。', 'Zhēn duìbuqǐ, wǒ bú shì gùyì de.', 'I\'m so sorry, I didn\'t do it on purpose.'],
      ['同学们应该互相帮助。', 'Tóngxuémen yīnggāi hùxiāng bāngzhù.', 'Classmates should help each other.'],
      ['他故意提高声音，好让大家都能听见。', 'Tā gùyì tígāo shēngyīn, hǎo ràng dàjiā dōu néng tīngjiàn.', 'He deliberately raised his voice so everyone could hear.']
    ],
    quiz: [['"They understand each other."', ['他们互相了解。', '他们了解互相。', '互相他们了解。'], '互相 + verb.']],
    cov: ['4.10']
  }),
  L({
    id: '4-que',
    cat: 'linking',
    title: '却: but, yet (unexpected)',
    key: '却',
    sum: '却 goes after the subject, before the verb, and shows a surprising contrast.',
    exp: 'Unlike 但是, 却 cannot start a clause; it sits right before the verb: 东西很便宜，质量却不好. It is often used together with 但是 or 虽然.',
    pat: ['…，Subject + 却 + Verb / Adjective'],
    ex: [
      ['有些打折的商品虽然便宜，质量却不能让人满意。', 'Yǒuxiē dǎzhé de shāngpǐn suīrán piányi, zhìliàng què bù néng ràng rén mǎnyì.', 'Some discounted goods are cheap, yet the quality is disappointing.'],
      ['她长得很像她的姐姐，但两个人的性格却完全不同。', 'Tā zhǎng de hěn xiàng tā de jiějie, dàn liǎng gè rén de xìnggé què wánquán bù tóng.', 'She looks like her sister, but their personalities are completely different.'],
      ['我等了他很久，他却没来。', 'Wǒ děngle tā hěn jiǔ, tā què méi lái.', 'I waited for him for ages, yet he didn\'t come.']
    ],
    mis: [['却他没来。', '他却没来。', '却 goes after the subject.']],
    quiz: [['Where does 却 go?', ['After the subject, before the verb', 'At the start of the clause', 'At the end'], '他却没来.']],
    cov: ['4.11']
  }),
  L({
    id: '4-maybe',
    cat: 'adverbs',
    title: 'Perhaps, I\'m afraid: 也许, 恐怕',
    key: '恐怕',
    sum: '也许 = maybe. 恐怕 = I\'m afraid (probably, and not good).',
    exp: '也许 is a neutral guess. 恐怕 is also a guess, but suggests worry: 恐怕来不及了 ("I\'m afraid we won\'t make it").',
    pat: ['也许 + Sentence / Verb', '恐怕 + Sentence / Verb'],
    ex: [
      ['你可以加一点儿糖，味道也许不错。', 'Nǐ kěyǐ jiā yìdiǎnr táng, wèidào yěxǔ búcuò.', 'You could add a little sugar; it might taste nice.'],
      ['现在才出发，恐怕来不及了。', 'Xiànzài cái chūfā, kǒngpà láibují le.', 'Leaving only now, I\'m afraid we won\'t make it.'],
      ['他也许忘了。', 'Tā yěxǔ wàng le.', 'Maybe he forgot.']
    ],
    quiz: [['Which shows worry?', ['恐怕', '也许', '当然'], '恐怕 = I\'m afraid….']],
    cov: ['4.12']
  }),
  L({
    id: '4-tone-adverbs-1',
    cat: 'adverbs',
    title: 'Surprise and certainty: 竟然, 确实, 并, 还',
    key: '竟然',
    sum: '竟然 = unexpectedly. 确实 = indeed. 并 + 不 / 没 = not at all (contrary to belief). 还 = rather, quite (surprised).',
    exp: '竟然 shows you did not expect something. 确实 confirms a fact. 并不 / 并没有 denies a belief someone had: 其实并没有那么简单. 还真 shows mild surprise: 他中文说得还真不错.',
    pat: ['竟然 + Verb', '确实 + Verb / Adjective', '并 + 不 / 没 + Verb', '还(真) + Adjective'],
    ex: [
      ['昨天天气还很暖和，没想到今天竟然下雪了。', 'Zuótiān tiānqì hái hěn nuǎnhuo, méi xiǎngdào jīntiān jìngrán xià xuě le.', 'Yesterday was warm; who\'d have thought it would snow today!'],
      ['昨天晚上的京剧演出确实精彩。', 'Zuótiān wǎnshang de jīngjù yǎnchū quèshí jīngcǎi.', 'Last night\'s Peking opera really was wonderful.'],
      ['我以为考试很简单，其实并没有那么简单。', 'Wǒ yǐwéi kǎoshì hěn jiǎndān, qíshí bìng méiyǒu nàme jiǎndān.', 'I thought the exam would be easy, but it wasn\'t that easy at all.'],
      ['没想到他的中文说得还真不错。', 'Méi xiǎngdào tā de Zhōngwén shuō de hái zhēn búcuò.', 'I didn\'t expect his Chinese to be so good.']
    ],
    quiz: [['"She didn\'t believe me at all." (though you might think she did)', ['她并不相信我。', '她竟然相信我。', '她确实相信我。'], '并不 denies a belief.']],
    cov: ['4.13']
  }),
  L({
    id: '4-tone-adverbs-2',
    cat: 'adverbs',
    title: 'Asking hard: 究竟, 到底, 难道',
    key: '到底',
    sum: '究竟 / 到底 = "on earth?" in questions. 难道…吗 = "Surely you don\'t mean…?"',
    exp: '到底 and 究竟 push for a real answer: 你到底去不去？ ("Are you going or not?!"). 难道…吗 is a rhetorical question showing surprise or disagreement: 难道你不知道吗？ ("Don\'t tell me you didn\'t know!").',
    pat: ['Subject + 到底 / 究竟 + Question', '难道 + Sentence + 吗？'],
    ex: [
      ['明天就是最后一天了，你到底想不想报名？', 'Míngtiān jiù shì zuìhòu yì tiān le, nǐ dàodǐ xiǎng bu xiǎng bàomíng?', 'Tomorrow\'s the last day. Do you want to sign up or not?'],
      ['我很想知道汉字究竟是怎么产生的。', 'Wǒ hěn xiǎng zhīdào Hànzì jiūjìng shì zěnme chǎnshēng de.', 'I really want to know how Chinese characters came about.'],
      ['难道你不知道坐飞机需要带护照吗？', 'Nándào nǐ bù zhīdào zuò fēijī xūyào dài hùzhào ma?', 'Surely you knew you need a passport to fly?']
    ],
    mis: [['你到底去不去吗？', '你到底去不去？', 'No 吗 with 到底 + verb-not-verb.']],
    quiz: [['"What on earth happened?"', ['到底发生了什么？', '发生了到底什么？', '到底发生了什么吗？'], '到底 + question, no 吗.']],
    cov: ['4.13', '4.53']
  }),
  L({
    id: '4-tone-adverbs-3',
    cat: 'adverbs',
    title: 'Just right, must, had to, almost: 正好, 千万, 只好, 差点儿',
    key: '差点儿',
    sum: '正好 = just right / happen to. 千万 = be sure to. 只好 = have no choice but. 差点儿 = nearly.',
    exp: '正好 shows a lucky fit: 我正好有时间. 千万 strongly warns: 千万别忘了. 只好 = "had to (no other choice)". 差点儿 + verb = "nearly happened" (but did not): 我差点儿忘了带手机.',
    pat: ['正好 + Verb', '千万 + 要 / 别 + Verb', '只好 + Verb', '差(一)点儿 + Verb'],
    ex: [
      ['我明天下午正好有时间，可以帮你搬家。', 'Wǒ míngtiān xiàwǔ zhènghǎo yǒu shíjiān, kěyǐ bāng nǐ bānjiā.', 'I happen to be free tomorrow afternoon; I can help you move.'],
      ['你把地址写在这儿，千万别写错了。', 'Nǐ bǎ dìzhǐ xiě zài zhèr, qiānwàn bié xiěcuò le.', 'Write the address here, and be sure not to get it wrong.'],
      ['电梯坏了，我们只好走楼梯上去。', 'Diàntī huài le, wǒmen zhǐhǎo zǒu lóutī shàngqu.', 'The lift was broken, so we had to take the stairs.'],
      ['出门的时候太着急，我差点儿忘带手机。', 'Chūmén de shíhou tài zháojí, wǒ chàdiǎnr wàng dài shǒujī.', 'I left in such a hurry that I nearly forgot my phone.']
    ],
    quiz: [
      ['"I nearly missed the bus."', ['我差点儿没赶上公交车。', '我只好没赶上公交车。', '我正好赶上公交车差点儿。'], '差点儿 = nearly.'],
      ['没有出租车了，我们___走回家。', ['只好', '千万', '正好'], '只好 = had no choice but.']
    ],
    cov: ['4.13']
  }),
  L({
    id: '4-cai-jiu-emphasis',
    cat: 'adverbs',
    title: '才 and 就 for strong feelings',
    key: '才不…呢',
    sum: '才…呢 = "really, definitely" (strong). 就 = "just, precisely" (insisting).',
    exp: '才 + adjective + 呢 makes a strong claim: 那场比赛才精彩呢 ("That match was really exciting!"). 我才不信呢 = "I don\'t believe it for a second!". 就 insists: 我就知道 ("I just knew it!"), 我就不信 ("I simply don\'t believe it").',
    pat: ['才 + Adjective / 不 + Verb + 呢', '就 + Verb (insisting)'],
    ex: [
      ['昨天那场比赛才精彩呢！', 'Zuótiān nà chǎng bǐsài cái jīngcǎi ne!', 'Yesterday\'s match was the really exciting one!'],
      ['他总是迟到，我才不相信他今天能准时来。', 'Tā zǒngshì chídào, wǒ cái bù xiāngxìn tā jīntiān néng zhǔnshí lái.', 'He\'s always late. No way he\'ll be on time today.'],
      ['我就知道他肯定会答应的。', 'Wǒ jiù zhīdào tā kěndìng huì dāying de.', 'I just knew he\'d agree.']
    ],
    quiz: [['"I\'m not going, no way!"', ['我才不去呢！', '我不才去呢！', '我才去不呢！'], '才不 + verb + 呢.']],
    cov: ['4.13']
  }),

  // ── Prepositions ─────────────────────────────────────────────────
  L({
    id: '4-time-preps',
    cat: 'prepositions',
    title: 'Since, when, as: 自, 当…时, 随着, 等',
    key: '随着',
    sum: '自 = since / from. 当…的时候 = when. 随着 = along with. 等 + event = once / wait till.',
    exp: '自 is a written 从: 自1978年以来 ("since 1978"). 当…的时候 / 当…时 = "when (at that moment)". 随着 + change = "along with, as (something changes)". 等 + event + 再 / 就 = "once…, then".',
    pat: ['自 + Time + 以来', '当 + Event + 的时候 / 时', '随着 + Change，…', '等 + Event + 再 / 就 + Verb'],
    ex: [
      ['自1978年以来，中国发生了很大的变化。', 'Zì yī jiǔ qī bā nián yǐlái, Zhōngguó fāshēngle hěn dà de biànhuà.', 'Since 1978, China has changed enormously.'],
      ['当我到的时候，会议已经开始了。', 'Dāng wǒ dào de shíhou, huìyì yǐjīng kāishǐ le.', 'When I arrived, the meeting had already started.'],
      ['随着经济的发展，人们的生活越来越好。', 'Suízhe jīngjì de fāzhǎn, rénmen de shēnghuó yuèláiyuè hǎo.', 'As the economy develops, people\'s lives keep getting better.'],
      ['等你回来，我们再一起吃饭。', 'Děng nǐ huílai, wǒmen zài yìqǐ chī fàn.', 'Once you\'re back, we\'ll eat together.']
    ],
    quiz: [['"As time goes by, …"', ['随着时间的过去，…', '时间随着的过去，…', '过去随着时间，…'], '随着 + change.']],
    cov: ['4.14']
  }),
  L({
    id: '4-youyu',
    cat: 'linking',
    title: 'Due to, therefore: 由于, 因此',
    key: '由于…因此…',
    sum: '由于 = because of (formal). 因此 = therefore.',
    exp: '由于 is a more formal 因为. It pairs well with 因此 or 所以: 由于您没带护照，因此不能办理. 由于 + noun works like "due to". 因此 often starts the second clause.',
    pat: ['由于 + Reason，(因此 / 所以) + Result', '…，因此 + Result'],
    ex: [
      ['由于工作的原因，我一年内搬了好几次家。', 'Yóuyú gōngzuò de yuányīn, wǒ yì nián nèi bānle hǎo jǐ cì jiā.', 'Because of work, I moved house several times in a year.'],
      ['由于您没带护照，因此不能办理银行卡。', 'Yóuyú nín méi dài hùzhào, yīncǐ bù néng bànlǐ yínhángkǎ.', 'As you haven\'t brought your passport, we can\'t open a bank card.'],
      ['我对京剧很感兴趣，因此报名参加了京剧班。', 'Wǒ duì jīngjù hěn gǎn xìngqù, yīncǐ bàomíng cānjiāle jīngjù bān.', 'I\'m very interested in Peking opera, so I signed up for a class.']
    ],
    quiz: [['由于下雨，___比赛推迟了。', ['因此', '但是', '而且'], '由于…因此….']],
    cov: ['4.16', '4.21', '4.87']
  }),
  L({
    id: '4-duiyu',
    cat: 'prepositions',
    title: 'Regarding, as, according to: 对于, 作为, 按照',
    key: '对于',
    sum: '对于 = as for, regarding. 作为 = as (a role). 按 / 按照 = according to.',
    exp: '对于 introduces a topic: 对于这个问题，大家看法不同. 作为 + role says in what capacity: 作为学生 ("as a student"). 按照 + plan / rule = "according to": 按照计划. 与 is a written 和 / 跟.',
    pat: ['对于 + Topic，…', '作为 + Role，…', '按(照) + Plan / Rule + Verb'],
    ex: [
      ['对于这个问题，同学们各有各的看法。', 'Duìyú zhège wèntí, tóngxuémen gè yǒu gè de kànfǎ.', 'On this question, each classmate has their own view.'],
      ['作为生活在中国的外国人，我很想了解中国人的生活习惯。', 'Zuòwéi shēnghuó zài Zhōngguó de wàiguó rén, wǒ hěn xiǎng liǎojiě Zhōngguó rén de shēnghuó xíguàn.', 'As a foreigner living in China, I really want to understand Chinese people\'s habits.'],
      ['请大家按照要求完成作业。', 'Qǐng dàjiā ànzhào yāoqiú wánchéng zuòyè.', 'Please complete the homework as required.']
    ],
    quiz: [['"As a teacher, …"', ['作为老师，…', '对于老师，…', '按照老师，…'], '作为 + role.']],
    cov: ['4.17', '4.18']
  }),

  // ── Linking ──────────────────────────────────────────────────────
  L({
    id: '4-bujin',
    cat: 'linking',
    title: 'Not only… but also: 不仅 / 不光…而且 / 还…',
    key: '不仅…而且…',
    sum: '不仅 and 不光 are versions of 不但.',
    exp: '不仅 is a bit more formal, 不光 more spoken; both work like 不但. The second part uses 而且, 还 or 也.',
    pat: ['不仅 / 不光 + A，而且 / 还 / 也 + B'],
    ex: [
      ['我们学习生词，不仅要理解意思，而且应该知道怎么用。', 'Wǒmen xuéxí shēngcí, bùjǐn yào lǐjiě yìsi, érqiě yīnggāi zhīdào zěnme yòng.', 'When learning new words, we need not only to understand them but also to know how to use them.'],
      ['我不光要学习中文，还要学习中国的历史。', 'Wǒ bùguāng yào xuéxí Zhōngwén, hái yào xuéxí Zhōngguó de lìshǐ.', 'I want to learn not just Chinese but Chinese history too.']
    ],
    quiz: [['这家店不仅便宜，___很干净。', ['而且', '但是', '因此'], '不仅…而且….']],
    cov: ['4.21', '4.73']
  }),
  L({
    id: '4-bingqie-shenzhi',
    cat: 'linking',
    title: 'And also, even: 并且, 甚至, 此外, 另外',
    key: '甚至',
    sum: '并且 = and also. 甚至 = even. 此外 / 另外 = in addition.',
    exp: '并且 adds a further step (a written "and"). 甚至 points to an extreme example: 他甚至… ("he even…"). 此外 and 另外 start a new point: "Besides that, …". 并 between verbs is a written "and": 讨论并通过.',
    pat: ['…，并且 + …', '…，甚至 + …', '…。此外 / 另外，…', 'Verb 1 + 并 + Verb 2'],
    ex: [
      ['经过四年的努力，他终于毕业了，并且有了自己的公司。', 'Jīngguò sì nián de nǔlì, tā zhōngyú bìyè le, bìngqiě yǒule zìjǐ de gōngsī.', 'After four years of effort, he graduated and also started his own company.'],
      ['为了锻炼身体，我一有空就去健身房，甚至请了一个健身教练。', 'Wèile duànliàn shēntǐ, wǒ yì yǒu kòng jiù qù jiànshēnfáng, shènzhì qǐngle yí gè jiànshēn jiàoliàn.', 'To get fit, I go to the gym whenever I can; I even hired a trainer.'],
      ['我每天上两节中文课，此外，一周还参加一次文化活动。', 'Wǒ měi tiān shàng liǎng jié Zhōngwén kè, cǐwài, yì zhōu hái cānjiā yí cì wénhuà huódòng.', 'I have two Chinese classes a day; besides that, I join a cultural activity once a week.'],
      ['公司讨论并通过了这个计划。', 'Gōngsī tǎolùn bìng tōngguòle zhège jìhuà.', 'The company discussed and approved the plan.']
    ],
    quiz: [['"He can\'t even write his own name."', ['他甚至不会写自己的名字。', '他此外不会写自己的名字。', '他并且不会写自己的名字。'], '甚至 = even.']],
    cov: ['4.19', '4.20', '4.21', '4.72', '4.74']
  }),
  L({
    id: '4-buguo-raner',
    cat: 'linking',
    title: 'However: 不过, 然而, 而',
    key: '不过',
    sum: '不过 = but, however (softer). 然而 = however (written). 而 = while, whereas.',
    exp: '不过 is a gentle "but". 然而 is formal "however". 而 contrasts two sides: 南方人爱吃米饭，而北方人爱吃面 ("Southerners love rice, whereas northerners love noodles").',
    pat: ['…，不过 + …', '…，然而 + …', 'A …，而 B …'],
    ex: [
      ['我很想参加你的生日晚会，不过我明天有考试。', 'Wǒ hěn xiǎng cānjiā nǐ de shēngrì wǎnhuì, búguò wǒ míngtiān yǒu kǎoshì.', 'I\'d love to come to your birthday party, but I have an exam tomorrow.'],
      ['我知道那部电影很有意思，然而太忙了，一直没时间看。', 'Wǒ zhīdào nà bù diànyǐng hěn yǒu yìsi, rán\'ér tài máng le, yìzhí méi shíjiān kàn.', 'I know that film is good; however, I\'ve been too busy to see it.'],
      ['南方人一般喜欢吃米饭，而北方人爱吃面条。', 'Nánfāng rén yìbān xǐhuan chī mǐfàn, ér běifāng rén ài chī miàntiáo.', 'Southerners usually like rice, whereas northerners love noodles.']
    ],
    quiz: [['Which is the most formal "however"?', ['然而', '不过', '可是'], '然而 is written style.']],
    cov: ['4.19', '4.20', '4.78', '4.79']
  }),
  L({
    id: '4-jinguan',
    cat: 'linking',
    title: 'Even though: 尽管…但是 / 可是…',
    key: '尽管',
    sum: '尽管 = although (stronger, more written than 虽然).',
    exp: '尽管 works like 虽然 and pairs with 但是, 可是 or 却 / 还是.',
    pat: ['尽管 + A，但是 / 可是 / 却 + B'],
    ex: [
      ['尽管收入不高，但是我对这份工作很满意。', 'Jǐnguǎn shōurù bù gāo, dànshì wǒ duì zhè fèn gōngzuò hěn mǎnyì.', 'Although the pay isn\'t high, I\'m very happy with this job.'],
      ['尽管已经很晚了，可是他还在工作。', 'Jǐnguǎn yǐjīng hěn wǎn le, kěshì tā hái zài gōngzuò.', 'Even though it\'s very late, he\'s still working.']
    ],
    quiz: [['尽管很累，___他还是坚持跑完了。', ['但是', '所以', '因此'], '尽管…但是….']],
    cov: ['4.77']
  }),
  L({
    id: '4-jiran',
    cat: 'linking',
    title: 'Since (given that): 既然…就…',
    key: '既然…就…',
    sum: '既然 + known fact，(subject) + 就 + conclusion.',
    exp: '既然 is "since / now that", based on a fact both people accept: 既然来了，就进来坐坐吧 ("Since you\'re here, come in and sit down").',
    pat: ['既然 + Fact，(Subject) + 就 + …'],
    ex: [
      ['既然你这么喜欢小孩儿，毕业以后就当老师吧。', 'Jìrán nǐ zhème xǐhuan xiǎoháir, bìyè yǐhòu jiù dāng lǎoshī ba.', 'Since you love children so much, become a teacher after you graduate.'],
      ['既然来了，就进来喝杯茶吧。', 'Jìrán lái le, jiù jìnlai hē bēi chá ba.', 'Now that you\'re here, come in for a cup of tea.']
    ],
    quiz: [['既然你不舒服，___回家休息吧。', ['就', '才', '也'], '既然…就….']],
    cov: ['4.20', '4.86']
  }),
  L({
    id: '4-yaoshi-fouze',
    cat: 'linking',
    title: 'If and otherwise: 要是…就…, 否则',
    key: '否则',
    sum: '要是 = if (spoken). 否则 = otherwise.',
    exp: '要是 works like 如果: 要是下雨，我们就不去了. 否则 starts the result of NOT doing something: 快点儿走，否则会迟到 ("Hurry, or you\'ll be late"). They often combine: 要是…就…，否则….',
    pat: ['要是 + Condition，(Subject) + 就 + Result', '…，否则 + Bad result', '要是…，就…，否则…'],
    ex: [
      ['你要是想取得成功，就必须坚持到底。', 'Nǐ yàoshi xiǎng qǔdé chénggōng, jiù bìxū jiānchí dàodǐ.', 'If you want to succeed, you must keep going to the end.'],
      ['你下了飞机记得给妈妈打个电话，否则她会一直担心你。', 'Nǐ xiàle fēijī jìde gěi māma dǎ ge diànhuà, fǒuzé tā huì yìzhí dānxīn nǐ.', 'Call Mum when you land, otherwise she\'ll worry about you.'],
      ['要是你打算假期去旅游，就提前上网订票，否则到时候可能买不到。', 'Yàoshi nǐ dǎsuàn jiàqī qù lǚyóu, jiù tíqián shàngwǎng dìng piào, fǒuzé dào shíhou kěnéng mǎi bu dào.', 'If you plan to travel in the holidays, book tickets online early, or you may not get any.']
    ],
    quiz: [['快点儿，___我们要迟到了。', ['否则', '要是', '既然'], '否则 = otherwise.']],
    cov: ['4.21', '4.81', '4.82', '4.83']
  }),
  L({
    id: '4-buguan',
    cat: 'linking',
    title: 'No matter: 不管 / 无论…都 / 也…',
    key: '不管…都…',
    sum: '不管 / 无论 + question part，都 / 也 + result.',
    exp: 'The first part always contains a question word, an A-not-A or 还是: 不管天气怎么样 ("whatever the weather"), 无论你去不去 ("whether you go or not"). 无论 is more formal than 不管.',
    pat: ['不管 / 无论 + Question word / A不A / A还是B，(Subject) + 都 / 也 + …'],
    ex: [
      ['不管别人怎么说，我也不会放弃。', 'Bùguǎn biérén zěnme shuō, wǒ yě bú huì fàngqì.', 'Whatever others say, I won\'t give up.'],
      ['无论遇到多大的困难，他都不放弃。', 'Wúlùn yùdào duō dà de kùnnan, tā dōu bú fàngqì.', 'No matter how great the difficulty, he never gives up.'],
      ['不管在什么地方，说话、办事都要有礼貌。', 'Bùguǎn zài shénme dìfang, shuōhuà, bànshì dōu yào yǒu lǐmào.', 'Wherever you are, be polite in what you say and do.']
    ],
    mis: [['不管天气很冷，我都去。', '不管天气多冷，我都去。', '不管 needs a question form, not a plain statement.']],
    quiz: [['"No matter who comes, I\'ll welcome them."', ['不管谁来，我都欢迎。', '不管他来，我都欢迎。', '不管谁来，我就欢迎。'], '不管 + question word … 都.']],
    cov: ['4.84', '4.85']
  }),
  L({
    id: '4-jishi',
    cat: 'linking',
    title: 'Even if: 即使 / 就是…也…',
    key: '即使…也…',
    sum: '即使 / 就是 + supposed condition，也 + result stays the same.',
    exp: '即使…也… is "even if": the result does not change whatever happens. 就是…也… means the same in spoken style.',
    pat: ['即使 / 就是 + Condition，(Subject) + 也 + Result'],
    ex: [
      ['即使工作再忙，也要常回家看看。', 'Jíshǐ gōngzuò zài máng, yě yào cháng huíjiā kànkan.', 'However busy work gets, you should still visit home often.'],
      ['我今天晚上就是不睡觉，也必须解决这个问题。', 'Wǒ jīntiān wǎnshang jiùshì bú shuìjiào, yě bìxū jiějué zhège wèntí.', 'Even if I don\'t sleep tonight, I must solve this problem.'],
      ['即使下雨，比赛也会照常进行。', 'Jíshǐ xià yǔ, bǐsài yě huì zhàocháng jìnxíng.', 'Even if it rains, the match will go ahead as normal.']
    ],
    quiz: [['即使很难，我___要试试。', ['也', '就', '才'], '即使…也….']],
    cov: ['4.89', '4.90', '4.22']
  }),
  L({
    id: '4-bushi-ershi',
    cat: 'linking',
    title: 'Not A but B: 不是…而是…; either…or: 不是…就是…',
    key: '不是…而是…',
    sum: '不是 A，而是 B = not A, but B. 不是 A，就是 B = if not A, then B (one of the two).',
    exp: 'Be careful, these look alike. 不是…而是… corrects: 他不是不想帮忙，而是没时间 ("It\'s not that he doesn\'t want to help, it\'s that he has no time"). 不是…就是… lists the only two options: 周末他不是看书，就是睡觉 ("At weekends he either reads or sleeps").',
    pat: ['不是 + A，而是 + B (correction)', '不是 + A，就是 + B (either… or)'],
    ex: [
      ['他不是不想帮忙，而是确实没时间。', 'Tā bú shì bù xiǎng bāngmáng, ér shì quèshí méi shíjiān.', 'It\'s not that he doesn\'t want to help; he really has no time.'],
      ['毕业以后，同学们不是留在中国，就是回国工作。', 'Bìyè yǐhòu, tóngxuémen bú shì liú zài Zhōngguó, jiù shì huíguó gōngzuò.', 'After graduating, classmates either stay in China or go home to work.'],
      ['周末他不是看书，就是睡觉。', 'Zhōumò tā bú shì kàn shū, jiù shì shuìjiào.', 'At weekends he either reads or sleeps.']
    ],
    quiz: [
      ['"It\'s not that I don\'t like it; it\'s too expensive."', ['不是我不喜欢，而是太贵了。', '不是我不喜欢，就是太贵了。', '我不是不喜欢，也是太贵了。'], 'Correction: 不是…而是….'],
      ['他每天不是工作，___学习。(either…or)', ['就是', '而是', '还是'], '不是…就是….']
    ],
    cov: ['4.66', '4.76']
  }),
  L({
    id: '4-ji-you',
    cat: 'linking',
    title: 'Both… and…: 既…又 / 也…',
    key: '既…又…',
    sum: '既 + A + 又 / 也 + B: both qualities at once (more formal than 又…又).',
    exp: '既好喝又健康 = "both tasty and healthy". The parts can be adjectives or verb phrases.',
    pat: ['既 + A，又 / 也 + B'],
    ex: [
      ['这个牌子的奶茶既好喝，又健康。', 'Zhège páizi de nǎichá jì hǎohē, yòu jiànkāng.', 'This brand of milk tea is both tasty and healthy.'],
      ['我每天骑自行车上学，这样既能锻炼身体，又能保护环境。', 'Wǒ měi tiān qí zìxíngchē shàngxué, zhèyàng jì néng duànliàn shēntǐ, yòu néng bǎohù huánjìng.', 'I cycle to school every day, which keeps me fit and protects the environment.']
    ],
    quiz: [['"cheap and good quality"', ['既便宜又质量好', '既便宜和质量好', '又便宜既质量好'], '既…又….']],
    cov: ['4.67']
  }),
  L({
    id: '4-yifangmian',
    cat: 'linking',
    title: 'On one hand…: 一方面…，另一方面…',
    key: '一方面',
    sum: 'Two aspects or reasons side by side.',
    exp: '一方面…，另一方面… presents two reasons or sides, common in essays.',
    pat: ['一方面 + A，另一方面 + B'],
    ex: [
      ['参加文化活动一方面可以增长知识，另一方面可以认识新的朋友。', 'Cānjiā wénhuà huódòng yì fāngmiàn kěyǐ zēngzhǎng zhīshi, lìng yì fāngmiàn kěyǐ rènshi xīn de péngyou.', 'Joining cultural activities lets you learn more on one hand, and meet new friends on the other.'],
      ['我来中国一方面是为了学中文，另一方面是想了解中国文化。', 'Wǒ lái Zhōngguó yì fāngmiàn shì wèile xué Zhōngwén, lìng yì fāngmiàn shì xiǎng liǎojiě Zhōngguó wénhuà.', 'I came to China partly to learn Chinese and partly to understand Chinese culture.']
    ],
    quiz: [['一方面…，___…', ['另一方面', '另外方面', '一方面'], '一方面…另一方面….']],
    cov: ['4.68']
  }),
  L({
    id: '4-shouxian',
    cat: 'linking',
    title: 'Firstly, secondly: 首先…其次 / 然后…; 于是',
    key: '首先…其次…',
    sum: '首先 = first. 其次 = second (in importance). 然后 = then (in time). 于是 = so, thereupon.',
    exp: '首先…其次… ranks points. 首先…然后… orders steps. 于是 links an event to what happened because of it: "…, so (then) …".',
    pat: ['首先 + A，其次 + B', '首先 + A，然后 + B', '…，于是 + …'],
    ex: [
      ['选择职业的时候，应该首先了解自己的性格，其次再考虑工资。', 'Xuǎnzé zhíyè de shíhou, yīnggāi shǒuxiān liǎojiě zìjǐ de xìnggé, qícì zài kǎolǜ gōngzī.', 'When choosing a career, first understand your personality; salary comes second.'],
      ['首先要找到一个合适的目标，然后坚持学习。', 'Shǒuxiān yào zhǎodào yí gè héshì de mùbiāo, ránhòu jiānchí xuéxí.', 'First find a suitable goal, then keep studying.'],
      ['人们喜欢一边喝咖啡一边聊天儿，于是城市里的咖啡店越来越多。', 'Rénmen xǐhuan yìbiān hē kāfēi yìbiān liáotiānr, yúshì chéngshì li de kāfēidiàn yuèláiyuè duō.', 'People like chatting over coffee, so cafés keep popping up in the city.']
    ],
    quiz: [['首先…，___… (second in importance)', ['其次', '于是', '否则'], '首先…其次….']],
    cov: ['4.69', '4.70', '4.71']
  }),
  L({
    id: '4-lian',
    cat: 'patterns',
    title: 'Even: 连…也 / 都…',
    key: '连…都…',
    sum: '连 + extreme example + 也 / 都 + verb = "even".',
    exp: '连 picks the most surprising example: 他连自己的名字都写错了 ("He even wrote his own name wrong"). A follow-up with 更 can show a bigger case: 连老师的话也听不懂，听广播就更难了.',
    pat: ['连 + Example + 也 / 都 + Verb', '连 A 也…，B 就更…'],
    ex: [
      ['我有时候连老师说的话也听不懂，听广播就更难了。', 'Wǒ yǒu shíhou lián lǎoshī shuō de huà yě tīng bu dǒng, tīng guǎngbō jiù gèng nán le.', 'Sometimes I can\'t even understand the teacher; the radio is even harder.'],
      ['他忙得连饭都没时间吃。', 'Tā máng de lián fàn dōu méi shíjiān chī.', 'He\'s so busy he doesn\'t even have time to eat.'],
      ['这个问题连小孩子都知道。', 'Zhège wèntí lián xiǎo háizi dōu zhīdào.', 'Even small children know this.']
    ],
    quiz: [['"He doesn\'t even have money for a bus ticket."', ['他连公交车票的钱都没有。', '他公交车票的钱连都没有。', '连他都公交车票的钱没有。'], '连 + example + 都 + verb.']],
    cov: ['4.75']
  }),
  L({
    id: '4-hao-purpose',
    cat: 'linking',
    title: 'So that: …，好…',
    key: '好让…',
    sum: 'After an action, 好 + verb = "so that".',
    exp: 'Here 好 (hǎo) introduces a purpose: 我每天给父母打电话，好让他们放心 ("I call my parents every day so they don\'t worry").',
    pat: ['Action，好 + (让 + Person) + Verb'],
    ex: [
      ['我每天都给父母打电话，好让他们放心。', 'Wǒ měi tiān dōu gěi fùmǔ dǎ diànhuà, hǎo ràng tāmen fàngxīn.', 'I call my parents every day so they won\'t worry.'],
      ['你把电话号码留下，好让我们联系你。', 'Nǐ bǎ diànhuà hàomǎ liúxià, hǎo ràng wǒmen liánxì nǐ.', 'Leave your number so we can contact you.']
    ],
    quiz: [['In 早点儿睡，好明天早起, 好 means…', ['so that', 'good', 'very'], '好 + verb = so that.']],
    cov: ['4.88']
  }),
  L({
    id: '4-weile-er',
    cat: 'patterns',
    title: 'For the sake of: 为了…而…',
    key: '为了…而…',
    sum: '为了 + goal + 而 + action: act for a purpose (written).',
    exp: '而 links the goal to the action: 为了梦想而努力 ("work hard for one\'s dream"). It is common in speeches and essays.',
    pat: ['为了 + Goal + 而 + Verb'],
    ex: [
      ['为了梦想而努力的人值得我们学习。', 'Wèile mèngxiǎng ér nǔlì de rén zhíde wǒmen xuéxí.', 'People who work hard for their dreams are worth learning from.'],
      ['很多人为了保护环境而少开车。', 'Hěn duō rén wèile bǎohù huánjìng ér shǎo kāichē.', 'Many people drive less to protect the environment.']
    ],
    quiz: [['为了健康___运动', ['而', '和', '就'], '为了…而….']],
    cov: ['4.39', '4.19']
  }),
  L({
    id: '4-compressed',
    cat: 'linking',
    title: 'Short linked sentences: 不…也…, 站得高看得远',
    key: '不…也…',
    sum: 'Two short clauses joined with no or few linking words.',
    exp: 'Spoken Chinese often packs two ideas tightly: 你着急你先走吧 ("If you\'re in a hurry, go ahead"). 不…也… means "even if not…, still…": 你不喜欢也得做 ("Even if you don\'t like it, you have to do it").',
    pat: ['Clause 1 + Clause 2 (no linking word)', '不 + A + 也 + B'],
    ex: [
      ['你着急你先走吧。', 'Nǐ zháojí nǐ xiān zǒu ba.', 'If you\'re in a hurry, go ahead.'],
      ['站得高看得远。', 'Zhàn de gāo kàn de yuǎn.', 'The higher you stand, the further you see.'],
      ['今天晚上我不睡觉也要把作业写完。', 'Jīntiān wǎnshang wǒ bú shuìjiào yě yào bǎ zuòyè xiěwán.', 'Even if I don\'t sleep tonight, I\'ll finish my homework.']
    ],
    quiz: [['你不想去___得去。', ['也', '就', '才'], '不…也… = even if not, still.']],
    cov: ['4.91', '4.92']
  }),

  // ── Complements ──────────────────────────────────────────────────
  L({
    id: '4-si-le',
    cat: 'complements',
    title: 'Extremely (spoken): …死了, …得厉害',
    key: '累死了',
    sum: 'Adjective / feeling verb + 死了 = "to death" (very). 得厉害 = terribly.',
    exp: '累死了, 饿死了, 热死了 are strong, spoken ways to say "extremely". They can even be positive: 高兴死了. 疼得厉害 = "hurts terribly".',
    pat: ['Adjective / Feeling + 死了', 'Adjective / Verb + 得厉害'],
    ex: [
      ['面试的时候，我心里紧张死了。', 'Miànshì de shíhou, wǒ xīnli jǐnzhāng sǐ le.', 'I was terribly nervous at the interview.'],
      ['今天热死了。', 'Jīntiān rè sǐ le.', 'It\'s boiling today.'],
      ['我头疼得厉害。', 'Wǒ tóu téng de lìhai.', 'I have a terrible headache.']
    ],
    quiz: [['"I\'m starving!"', ['饿死了！', '死饿了！', '很饿死了！'], 'Adjective + 死了.']],
    cov: ['4.51']
  }),
  L({
    id: '4-de-liao',
    cat: 'complements',
    title: 'Able to manage: verb + 得了 / 不了',
    key: '吃不了',
    sum: 'Verb + 得了 (can manage) / 不了 (can\'t manage), pronounced liǎo.',
    exp: '了 here is liǎo, meaning "finish, manage". 吃不了 = "can\'t eat (it all)". 去不了 = "can\'t go". 完成得了 = "can get it done". It is about whether something is possible at all.',
    pat: ['Verb + 得了 (liǎo)', 'Verb + 不了 (liǎo)'],
    ex: [
      ['你点了这么多菜，咱们两个人吃得了吗？', 'Nǐ diǎnle zhème duō cài, zánmen liǎng gè rén chī de liǎo ma?', 'You ordered so much. Can the two of us eat it all?'],
      ['我帮你一起做，下班之前肯定完成得了。', 'Wǒ bāng nǐ yìqǐ zuò, xiàbān zhīqián kěndìng wánchéng de liǎo.', 'I\'ll help you, so we can definitely finish before the end of the day.'],
      ['明天我有事，去不了了。', 'Míngtiān wǒ yǒu shì, qù bu liǎo le.', 'I\'ve got something on tomorrow, so I can\'t go.']
    ],
    quiz: [['"I can\'t finish all this food."', ['这么多菜我吃不了。', '这么多菜我不吃了。', '这么多菜我吃了不。'], 'Verb + 不了 (liǎo).']],
    cov: ['4.52']
  }),

  // ── Questions ────────────────────────────────────────────────────
  L({
    id: '4-rhetorical',
    cat: 'questions',
    title: 'Rhetorical questions with 谁, 怎么, 哪儿',
    key: '谁不知道',
    sum: 'A question that really makes a strong statement.',
    exp: '谁不认识他？ = "Who doesn\'t know him?" (everyone does). 我怎么会知道？ = "How would I know?" (I don\'t). 哪儿有时间？ = "Where would I find the time?" (I have none). The meaning is the opposite of the form.',
    pat: ['谁 + 不 + Verb？ (= everyone does)', '怎么 / 哪儿 + Verb？ (= not at all)'],
    ex: [
      ['这么有名的作家，谁不认识他？', 'Zhème yǒumíng de zuòjiā, shéi bú rènshi tā?', 'Such a famous writer. Who doesn\'t know him?'],
      ['他去哪儿从来不说，我怎么会知道？', 'Tā qù nǎr cónglái bù shuō, wǒ zěnme huì zhīdào?', 'He never says where he\'s going. How would I know?'],
      ['我每天工作这么忙，哪儿有时间玩儿？', 'Wǒ měi tiān gōngzuò zhème máng, nǎr yǒu shíjiān wánr?', 'I\'m so busy with work every day, where would I find time to play?']
    ],
    quiz: [['谁不想放假？ really means…', ['Everyone wants a holiday.', 'Who wants a holiday?', 'Nobody wants a holiday.'], 'Rhetorical: the opposite of the form.']],
    cov: ['4.54']
  }),
  L({
    id: '4-double-negative',
    cat: 'special',
    title: 'Double negatives for emphasis: 没有…不…',
    key: '没有…不…',
    sum: 'Two negatives make a strong positive.',
    exp: '没有学生不喜欢放假 = "There\'s no student who doesn\'t like holidays" (all students like them). 不可能没… = "can\'t have not…" (must have). 不得不 = "have no choice but to".',
    pat: ['没有 + Noun + 不 + Verb', '不 + 能 / 可能 + 不 / 没 + Verb', '不得不 + Verb'],
    ex: [
      ['没有学生不喜欢放假。', 'Méiyǒu xuésheng bù xǐhuan fàngjià.', 'Every student loves the holidays.'],
      ['这么重要的内容，老师不可能没讲过。', 'Zhème zhòngyào de nèiróng, lǎoshī bù kěnéng méi jiǎngguo.', 'The teacher must have covered something this important.'],
      ['我不得不同意他的看法。', 'Wǒ bùdébù tóngyì tā de kànfǎ.', 'I have to agree with him.']
    ],
    quiz: [['没有人不知道 means…', ['Everyone knows.', 'Nobody knows.', 'Someone doesn\'t know.'], 'Two negatives = strong positive.']],
    cov: ['4.65']
  }),

  // ── Set patterns ─────────────────────────────────────────────────
  L({
    id: '4-zai-fangmian',
    cat: 'patterns',
    title: 'In terms of: 在…方面, 拿…来说',
    key: '在…方面',
    sum: '在…方面 = in the area of. 拿…来说 = take … for example.',
    exp: '在教育孩子方面 = "when it comes to educating children". 拿…来说 introduces an example: 拿吃饭来说 ("take food, for example").',
    pat: ['在 + Area + 方面，…', '拿 + Example + 来说，…'],
    ex: [
      ['在教育孩子方面，张老师有丰富的经验。', 'Zài jiàoyù háizi fāngmiàn, Zhāng lǎoshī yǒu fēngfù de jīngyàn.', 'When it comes to teaching children, Teacher Zhang has lots of experience.'],
      ['中国各地的生活习惯不同，拿吃饭来说，南方人一般喜欢吃米饭。', 'Zhōngguó gè dì de shēnghuó xíguàn bù tóng, ná chī fàn lái shuō, nánfāng rén yìbān xǐhuan chī mǐfàn.', 'Habits differ across China. Take food: southerners usually like rice.']
    ],
    quiz: [['"In terms of life, he isn\'t used to it yet."', ['在生活方面，他还不太习惯。', '在方面生活，他还不太习惯。', '生活在方面，他还不太习惯。'], '在 + area + 方面.']],
    cov: ['4.34', '4.36']
  }),
  L({
    id: '4-gou-de',
    cat: 'patterns',
    title: 'Really quite: 够…的',
    key: '够…的',
    sum: '(真) 够 + adjective + 的 = "really quite…" (spoken).',
    exp: '这个房间真够大的 = "This room is really big". It expresses that something reaches a high level, often with feeling.',
    pat: ['(真) + 够 + Adjective + 的'],
    ex: [
      ['这个房间真够大的。', 'Zhège fángjiān zhēn gòu dà de.', 'This room is seriously big.'],
      ['你男朋友真够浪漫的，每天都给你送花。', 'Nǐ nánpéngyou zhēn gòu làngmàn de, měi tiān dōu gěi nǐ sòng huā.', 'Your boyfriend is really romantic, bringing you flowers every day.']
    ],
    quiz: [['"It\'s really cold!" (够…的)', ['真够冷的！', '真够冷！', '够真冷的！'], '真够 + adj + 的.']],
    cov: ['4.35']
  }),
  L({
    id: '4-zaiye',
    cat: 'patterns',
    title: 'Never again: 再也不 / 没…',
    key: '再也不',
    sum: '再也不 + verb = never again (future). 再也没 + verb = never again (since then).',
    exp: '我再也不迟到了 = "I\'ll never be late again". 毕业以后我再也没见过他 = "I never saw him again after graduating".',
    pat: ['再也 + 不 + Verb (+ 了)', '再也 + 没 + Verb (+ 过)'],
    ex: [
      ['我保证今后再也不迟到了。', 'Wǒ bǎozhèng jīnhòu zài yě bù chídào le.', 'I promise never to be late again.'],
      ['大学毕业以后，我再也没见过他。', 'Dàxué bìyè yǐhòu, wǒ zài yě méi jiànguo tā.', 'I never saw him again after university.']
    ],
    quiz: [['"I\'ll never eat there again."', ['我再也不去那儿吃了。', '我再不也去那儿吃了。', '我不再也去那儿吃了。'], '再也不 + verb.']],
    cov: ['4.37']
  }),
  L({
    id: '4-zenme-ye',
    cat: 'patterns',
    title: 'However hard I try: 怎么都 / 也 + 不 / 没',
    key: '怎么也',
    sum: '怎么也 + 不 / 没 + verb = "no matter how (I try), can\'t".',
    exp: '我怎么也想不起来 = "I just can\'t remember, however hard I try". 怎么都 is the same.',
    pat: ['Subject + 怎么 + 也 / 都 + 不 / 没 + Verb'],
    ex: [
      ['他们去了好几家医院，怎么也没查出孩子生病的原因。', 'Tāmen qùle hǎo jǐ jiā yīyuàn, zěnme yě méi cháchū háizi shēngbìng de yuányīn.', 'They tried several hospitals but just couldn\'t find out why the child was ill.'],
      ['他的名字我怎么都想不起来。', 'Tā de míngzi wǒ zěnme dōu xiǎng bu qǐlái.', 'I just can\'t remember his name.']
    ],
    quiz: [['"I can\'t sleep, whatever I do."', ['我怎么也睡不着。', '我也怎么睡不着。', '我怎么睡也着不。'], '怎么也 + 不 + verb.']],
    cov: ['4.38']
  }),
  L({
    id: '4-four-char',
    cat: 'patterns',
    title: 'Four-character patterns: 一A一B, 无A无B, 有A有B',
    key: '有说有笑',
    sum: 'Neat four-syllable phrases built from a fixed frame.',
    exp: '一A一B: 一字一句 (word by word), 一来一回 (there and back). 无A无B: "without A or B", 无日无夜 (day and night). 有A有B: "with A and B", 有说有笑 (chatting and laughing).',
    pat: ['一 + A + 一 + B', '无 + A + 无 + B', '有 + A + 有 + B'],
    ex: [
      ['她一字一句说得很清楚。', 'Tā yí zì yí jù shuō de hěn qīngchu.', 'She spoke clearly, word by word.'],
      ['这会儿路上堵车，一来一回至少要两个小时。', 'Zhè huìr lù shang dǔchē, yì lái yì huí zhìshǎo yào liǎng gè xiǎoshí.', 'Traffic is bad right now; there and back takes at least two hours.'],
      ['下课了，同学们有说有笑地走出了教室。', 'Xiàkè le, tóngxuémen yǒu shuō yǒu xiào de zǒuchūle jiàoshì.', 'Class over, the students left the room chatting and laughing.']
    ],
    quiz: [['"chatting and laughing"', ['有说有笑', '一说一笑', '无说无笑'], '有A有B.']],
    cov: ['4.25', '4.26', '4.27']
  }),
  L({
    id: '4-phrases',
    cat: 'patterns',
    title: 'Handy phrases: 来得及, 有的是, 说不定, 不怎么, 就是说',
    key: '来不及',
    sum: '来得及 / 来不及 = have / not have time. 有的是 = plenty. 说不定 = maybe. 不怎么 = not very. 就是说 = that is to say.',
    exp: '来不及 = too late to do something. 有的是 = "there\'s loads of". 说不定 = "maybe, who knows". 不怎么 + adjective / verb = "not very". 就是说 explains what something means.',
    pat: ['来得及 / 来不及 + Verb', '有的是 + Noun', '说不定 + Sentence', '不怎么 + Adjective / Verb', '…，就是说，…'],
    ex: [
      ['我这两天很忙，没来得及考虑这个问题。', 'Wǒ zhè liǎng tiān hěn máng, méi láidejí kǎolǜ zhège wèntí.', 'I\'ve been busy these days and haven\'t had time to think about this.'],
      ['一次失败并不可怕，以后有的是机会。', 'Yí cì shībài bìng bù kěpà, yǐhòu yǒudeshì jīhuì.', 'One failure isn\'t terrible; there\'ll be plenty of chances.'],
      ['说不定路上堵车，再等一会儿吧。', 'Shuōbudìng lù shang dǔchē, zài děng yíhuìr ba.', 'Maybe there\'s traffic. Let\'s wait a bit longer.'],
      ['她不怎么关心别人的看法。', 'Tā bù zěnme guānxīn biérén de kànfǎ.', 'She doesn\'t much care what others think.'],
      ['他们让你回去等消息，就是说，你还有机会。', 'Tāmen ràng nǐ huíqu děng xiāoxi, jiùshì shuō, nǐ hái yǒu jīhuì.', 'They told you to wait for news, which means you still have a chance.']
    ],
    quiz: [
      ['"Hurry, or we won\'t have time."', ['快点儿，否则来不及了。', '快点儿，否则有的是了。', '快点儿，否则说不定了。'], '来不及 = too late.'],
      ['时间___，别着急。(plenty)', ['有的是', '来不及', '不怎么'], '有的是 = plenty.']
    ],
    cov: ['4.28', '4.29', '4.30', '4.31', '4.32']
  }),
  L({
    id: '4-x-shi-x',
    cat: 'patterns',
    title: 'Yes, but…: X 是 X，就是 / 不过…',
    key: '好是好，就是…',
    sum: 'Repeat a word around 是 to admit something, then add a "but".',
    exp: '便宜是便宜，就是质量不太好 = "It is cheap, but the quality isn\'t great". 我们讨论是讨论了，可是… = "We did discuss it, but…". The first part concedes; the second part matters more.',
    pat: ['X + 是 + X，就是 / 不过 / 可是 + …'],
    ex: [
      ['这些衣服便宜是便宜，就是感觉质量不太好。', 'Zhèxiē yīfu piányi shì piányi, jiùshì gǎnjué zhìliàng bú tài hǎo.', 'These clothes are cheap, sure, but the quality doesn\'t feel great.'],
      ['留学生活累是累，不过我们学到了很多知识。', 'Liúxué shēnghuó lèi shì lèi, búguò wǒmen xuédàole hěn duō zhīshi.', 'Studying abroad is tiring, but we\'ve learned a lot.'],
      ['我们讨论是讨论了，可是大家各有各的想法。', 'Wǒmen tǎolùn shì tǎolùn le, kěshì dàjiā gè yǒu gè de xiǎngfǎ.', 'We did discuss it, but everyone has their own ideas.']
    ],
    quiz: [['"It\'s nice, but too expensive."', ['好看是好看，就是太贵了。', '是好看好看，就是太贵了。', '好看就是好看，是太贵了。'], 'X 是 X，就是….']],
    cov: ['4.50', '4.80']
  }),
  L({
    id: '4-spoken-frames',
    cat: 'patterns',
    title: 'Spoken frames (1): X 就是了, 你 X 你的吧, X 就 X 吧',
    key: '你忙你的吧',
    sum: 'Short, natural spoken patterns that repeat a word.',
    exp: 'X 就是了 = "just X, that\'s all" (reassuring). 你 X 你的吧 = "carry on with your X, don\'t mind me". X 就 X (点儿) 吧 = "so be it, it\'s fine if it\'s X".',
    pat: ['Verb + 就是了', '你 + Verb + 你的 + 吧', 'X + 就 + X + (点儿) + 吧'],
    ex: [
      ['别浪费时间了，有什么想法说就是了。', 'Bié làngfèi shíjiān le, yǒu shénme xiǎngfǎ shuō jiùshì le.', 'Don\'t waste time; if you have an idea, just say it.'],
      ['我不饿，你吃你的吧，不用等我。', 'Wǒ bú è, nǐ chī nǐ de ba, búyòng děng wǒ.', 'I\'m not hungry. Go ahead and eat, don\'t wait for me.'],
      ['慢就慢点儿吧，能做完就行。', 'Màn jiù màn diǎnr ba, néng zuòwán jiù xíng.', 'If it\'s slow, so be it; as long as it gets done.']
    ],
    quiz: [['"Carry on with your work."', ['你忙你的吧。', '你的忙你吧。', '你忙吧你的。'], '你 X 你的吧.']],
    cov: ['4.44', '4.46', '4.49']
  }),
  L({
    id: '4-spoken-frames-2',
    cat: 'patterns',
    title: 'Spoken frames (2): 有什么好 X 的, X 是 X Y 是 Y, 还 X 呢',
    key: '有什么好…的',
    sum: 'More spoken patterns for comforting, separating and teasing.',
    exp: '(没)有什么(好) X 的 = "there\'s nothing to X about". X 是 X，Y 是 Y = "X and Y are separate things". 还 X 呢 = "and you call yourself X?" (teasing).',
    pat: ['(没)有什么 + (好) + X + 的', 'X 是 X，Y 是 Y', '还 + Noun + 呢'],
    ex: [
      ['只是一次考试没考好，没有什么好难过的。', 'Zhǐshì yí cì kǎoshì méi kǎohǎo, méiyǒu shénme hǎo nánguò de.', 'It was just one bad exam; nothing to be sad about.'],
      ['工作是工作，家庭是家庭。', 'Gōngzuò shì gōngzuò, jiātíng shì jiātíng.', 'Work is work, and family is family.'],
      ['还中文专业的呢，中文说得还不如我。', 'Hái Zhōngwén zhuānyè de ne, Zhōngwén shuō de hái bùrú wǒ.', 'And you\'re a Chinese major? Your Chinese is worse than mine.']
    ],
    quiz: [['"Nothing to be afraid of."', ['有什么好害怕的。', '有好什么害怕的。', '害怕有什么好的。'], '有什么好 X 的.']],
    cov: ['4.41', '4.42', '4.45']
  }),
  L({
    id: '4-spoken-frames-3',
    cat: 'patterns',
    title: 'Spoken frames (3): must do it anyway',
    key: '说什么也得…',
    sum: 'X 也得 X，不 X 也得 X / 让你 X 你就 X / 说什么也得 X / 一 X 是一 X.',
    exp: 'X 也得 X，不 X 也得 X = "you have to X whether you like it or not". 让你 X 你就 X = "if you\'re told to X, just X". 说什么也得 X = "must X no matter what". Verb + 一 X 是一 X = "do as much as you can, bit by bit".',
    pat: ['X 也得 X，不 X 也得 X', '让 / 叫你 X 你就 X', '说什么 / 怎么(着) + 也得 + X', 'Verb + 一 X 是一 X'],
    ex: [
      ['这场会议很重要，你去也得去，不去也得去。', 'Zhè chǎng huìyì hěn zhòngyào, nǐ qù yě děi qù, bú qù yě děi qù.', 'This meeting matters; you\'re going whether you like it or not.'],
      ['叫你拿着你就拿着，不用跟我客气。', 'Jiào nǐ názhe nǐ jiù názhe, búyòng gēn wǒ kèqi.', 'If I tell you to take it, take it. No need to be polite.'],
      ['他受伤了，我说什么也得去看看他。', 'Tā shòushāng le, wǒ shuō shénme yě děi qù kànkan tā.', 'He\'s hurt; I have to go and see him, no matter what.'],
      ['要学的内容太多了，学一点儿是一点儿。', 'Yào xué de nèiróng tài duō le, xué yìdiǎnr shì yìdiǎnr.', 'There\'s so much to learn; every little bit counts.']
    ],
    quiz: [['"I must go no matter what."', ['我说什么也得去。', '我什么说也得去。', '我说也什么得去。'], '说什么也得 + verb.']],
    cov: ['4.43', '4.47', '4.48', '4.40']
  }),

  // ── Words and numbers ────────────────────────────────────────────
  L({
    id: '4-gan',
    cat: 'verbs',
    title: '敢: dare',
    key: '敢',
    sum: '敢 + verb = dare to. 不敢 = don\'t dare.',
    exp: '敢 is a helping verb like 会 and 能. 我不敢开得很快 = "I don\'t dare to drive fast". 敢不敢 asks "do you dare?".',
    pat: ['敢 + Verb', '不敢 + Verb', '敢不敢 + Verb？'],
    ex: [
      ['我刚学会开车，不敢开得很快。', 'Wǒ gāng xuéhuì kāichē, bù gǎn kāi de hěn kuài.', 'I\'ve just learned to drive; I don\'t dare go fast.'],
      ['你敢不敢跟我比一比？', 'Nǐ gǎn bu gǎn gēn wǒ bǐ yi bǐ?', 'Do you dare to compete with me?']
    ],
    quiz: [['"I don\'t dare to say it."', ['我不敢说。', '我敢不说。', '我说不敢。'], '不敢 + verb.']],
    cov: ['4.01']
  }),
  L({
    id: '4-ge-renhe',
    cat: 'words',
    title: 'Each, any: 各, 各种, 任何, 此',
    key: '各种',
    sum: '各 = each, every. 各种 = all kinds of. 任何 = any. 此 = this (written).',
    exp: '各 + noun = each of them: 各地 ("all over"), 各位 ("everyone", polite). 各种 = "all kinds of". 任何 + noun + 都 = "any". 此 is a written 这: 因此, 此外, 在此.',
    pat: ['各 + Measure / Noun', '各种 + Noun', '任何 + Noun + 都 + …'],
    ex: [
      ['各位，欢迎大家来参加今天的活动。', 'Gè wèi, huānyíng dàjiā lái cānjiā jīntiān de huódòng.', 'Ladies and gentlemen, welcome to today\'s event.'],
      ['超市里有各种水果。', 'Chāoshì li yǒu gè zhǒng shuǐguǒ.', 'The supermarket has all kinds of fruit.'],
      ['任何问题都可以来问我。', 'Rènhé wèntí dōu kěyǐ lái wèn wǒ.', 'You can come to me with any question.']
    ],
    quiz: [['"any time"', ['任何时候', '各时候', '此时候'], '任何 = any.']],
    cov: ['4.02']
  }),
  L({
    id: '4-measure-words',
    cat: 'numbers',
    title: 'HSK 4 measure words: 打, 袋, 棵, 台, 幅, 场, 顿, 趟',
    key: '一顿饭',
    sum: 'New noun and action measure words, plus 脸 / 手 / 屋子 as "a whole … of".',
    exp: '打 a dozen, 袋 bags, 棵 trees, 台 machines, 幅 paintings. Action measures: 场 events (一场比赛), 顿 meals or scoldings (一顿饭), 趟 trips (去一趟). Borrowed: 一脸 / 一手 / 一屋子 / 一桌子 = "a face / hand / room / table full of".',
    pat: ['Number + 打 / 袋 / 棵 / 台 / 幅 + Noun', 'Verb + Number + 场 / 顿 / 趟', '一 + 脸 / 身 / 屋子 + Noun'],
    ex: [
      ['我买了一打鸡蛋，准备做蛋糕。', 'Wǒ mǎile yì dá jīdàn, zhǔnbèi zuò dàngāo.', 'I bought a dozen eggs to make a cake.'],
      ['我们一起吃顿饭吧。', 'Wǒmen yìqǐ chī dùn fàn ba.', 'Let\'s have a meal together.'],
      ['明天我得去一趟银行。', 'Míngtiān wǒ děi qù yí tàng yínháng.', 'I have to make a trip to the bank tomorrow.'],
      ['她拿着礼物，一脸高兴地跑了进来。', 'Tā názhe lǐwù, yì liǎn gāoxìng de pǎole jìnlai.', 'She ran in holding the gift, all smiles.']
    ],
    quiz: [
      ['一___树', ['棵', '台', '幅'], 'Trees: 棵.'],
      ['去一___北京 (a trip)', ['趟', '顿', '幅'], 'Trips: 趟.']
    ],
    cov: ['4.03', '4.04', '4.05']
  }),
  L({
    id: '4-number-adj-measure',
    cat: 'numbers',
    title: 'Number + 大 / 小 + measure: 一大包, 一小盒',
    key: '两大包',
    sum: 'Put 大 or 小 between the number and the measure word.',
    exp: '一大碗 = "a big bowl of", 一小盒 = "a small box of". Only a few adjectives work here, mainly 大, 小, 整, 满.',
    pat: ['Number + 大 / 小 / 整 / 满 + Measure + Noun'],
    ex: [
      ['奶奶把一小盒巧克力放进了孙子的书包里。', 'Nǎinai bǎ yì xiǎo hé qiǎokèlì fàngjìnle sūnzi de shūbāo li.', 'Grandma put a little box of chocolates into her grandson\'s schoolbag.'],
      ['回国前，我给父母买了两大包中国茶。', 'Huíguó qián, wǒ gěi fùmǔ mǎile liǎng dà bāo Zhōngguó chá.', 'Before going home, I bought my parents two big bags of Chinese tea.']
    ],
    quiz: [['"a big bowl of noodles"', ['一大碗面条', '一碗大面条', '大一碗面条'], 'Number + 大 + measure.']],
    cov: ['4.24']
  }),
  L({
    id: '4-approx',
    cat: 'numbers',
    title: 'About: 来, 左右, 大约, 前后',
    key: '左右',
    sum: '数 + 来 + measure = about. 左右 / 前后 after a number = around. 大约 before.',
    exp: '三百来间房 = "about 300 rooms" (来 after a round number). 四十岁左右 = "about forty". 春节前后 = "around Spring Festival" (time only). 大约 goes before the number.',
    pat: ['Round number + 来 + Measure', 'Number + 左右', 'Time + 前后', '大约 + Number'],
    ex: [
      ['教室里坐着三十来个学生。', 'Jiàoshì li zuòzhe sānshí lái gè xuésheng.', 'About thirty students are sitting in the classroom.'],
      ['我的中文老师四十岁左右。', 'Wǒ de Zhōngwén lǎoshī sìshí suì zuǒyòu.', 'My Chinese teacher is about forty.'],
      ['客人大约下午两点到。', 'Kèrén dàyuē xiàwǔ liǎng diǎn dào.', 'The guests will arrive around 2 p.m.'],
      ['五月一号前后，火车票很难买。', 'Wǔ yuè yī hào qiánhòu, huǒchēpiào hěn nán mǎi.', 'Around 1 May, train tickets are hard to get.']
    ],
    quiz: [['"about 20 people"', ['二十个人左右', '左右二十个人', '二十左右个人了'], 'Number + 左右.']],
    cov: ['4.93', '4.94']
  }),
  L({
    id: '4-fractions',
    cat: 'numbers',
    title: 'Decimals, fractions, percent, times: 点, 分之, 百分之, 倍',
    key: '百分之二十',
    sum: '0.5 = 零点五. ⅓ = 三分之一. 20% = 百分之二十. 2× = 两倍.',
    exp: 'Decimals use 点. Fractions say the bottom number first: 三分之一 ("of three parts, one"). Percent is 百分之 + number. 倍 means "times": 增加了两倍 = "increased by 200%" (three times as much); 是…的两倍 = "twice as much as".',
    pat: ['Number + 点 + digits', 'Bottom + 分之 + Top', '百分之 + Number', 'Number + 倍'],
    ex: [
      ['零点五', 'líng diǎn wǔ', '0.5'],
      ['三分之一的学生选择了这个答案。', 'Sān fēn zhī yī de xuésheng xuǎnzéle zhège dá\'àn.', 'One third of the students chose this answer.'],
      ['这次考试有百分之九十的人通过了。', 'Zhè cì kǎoshì yǒu bǎi fēn zhī jiǔshí de rén tōngguò le.', '90% of people passed this exam.'],
      ['今年的收入是去年的两倍。', 'Jīnnián de shōurù shì qùnián de liǎng bèi.', 'This year\'s income is twice last year\'s.']
    ],
    mis: [['一分之三', '三分之一', 'Say the bottom number first.']],
    quiz: [
      ['How do you say 25%?', ['百分之二十五', '二十五百分之', '二十五分之百'], '百分之 + number.'],
      ['¼ is…', ['四分之一', '一分之四', '四之一分'], 'Bottom first: 四分之一.']
    ],
    cov: ['4.95']
  }),
  L({
    id: '4-written-particles',
    cat: 'particles',
    title: 'Written words: 等 (etc.), 者, 之',
    key: '等',
    sum: '等 = etc. —者 = person who. 之 = written 的.',
    exp: '等 after a list = "and so on" (written 什么的). —者 makes a person noun: 作者 (author), 记者 (journalist). 之 is the classical 的, seen in set phrases: 之一 ("one of"), 之前 / 之后.',
    pat: ['A、B + 等', 'Verb + 者 (person)', '…之一 / 之前 / 之后'],
    ex: [
      ['我喜欢打篮球、踢足球、游泳等运动。', 'Wǒ xǐhuan dǎ lánqiú, tī zúqiú, yóuyǒng děng yùndòng.', 'I like basketball, football, swimming and other sports.'],
      ['这本书的作者是一位年轻的记者。', 'Zhè běn shū de zuòzhě shì yí wèi niánqīng de jìzhě.', 'The author of this book is a young journalist.'],
      ['长城是世界上最有名的地方之一。', 'Chángchéng shì shìjiè shang zuì yǒumíng de dìfang zhī yī.', 'The Great Wall is one of the most famous places in the world.']
    ],
    quiz: [['"one of my friends"', ['我的朋友之一', '之一我的朋友', '我的之一朋友'], '… + 之一.']],
    cov: ['4.22']
  }),
  L({
    id: '4-interjections',
    cat: 'particles',
    title: 'Ah, uh-huh: 啊, 嗯',
    key: '嗯',
    sum: '啊 (à / á…) shows surprise or realisation. 嗯 (ńg / ǹg) = "uh-huh, yes".',
    exp: 'At the start of a sentence, 啊 shows a sudden feeling: "Oh! So that\'s how it is!" 嗯 is a soft "yes" or "mm" in conversation; with a rising tone it asks "huh?".',
    pat: ['啊，… (surprise)', '嗯，… (yes, I see)'],
    ex: [
      ['啊，原来是这么一回事！', 'À, yuánlái shì zhème yì huí shì!', 'Oh, so that\'s what happened!'],
      ['嗯，我知道了。', 'Ǹg, wǒ zhīdào le.', 'Mm, got it.']
    ],
    quiz: [['A soft "yes, uh-huh" is…', ['嗯', '啊', '吗'], '嗯 = uh-huh.']],
    cov: ['4.23']
  })
];
