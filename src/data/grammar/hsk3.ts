// HSK 3 grammar lessons. Original explanations and examples, written for
// HSK Pocket. Examples use HSK 1-3 words only (names aside). `cov` lists the
// official syllabus items each lesson teaches (see ../grammarSyllabus.ts).

import { lesson } from './types';

const L = lesson(3);

export const HSK3_GRAMMAR = [
  // ── 把 and 被 ────────────────────────────────────────────────────
  L({
    id: '3-ba-place',
    cat: 'special',
    title: '把 (1): put something somewhere',
    key: '把…放在…',
    sum: '把 + thing + verb + 在 / 到 + place: "put / move the thing to a place".',
    exp: '把 brings the object before the verb so you can say what happens to it. It is required when a thing is moved to a place: 把箱子放在这儿 ("Put the box here"). The verb cannot stand alone after 把; something must follow it, here 在 / 到 + place.',
    pat: ['Subject + 把 + Thing + Verb + 在 / 到 + Place'],
    ex: [
      ['你把箱子放在这儿吧。', 'Nǐ bǎ xiāngzi fàng zài zhèr ba.', 'Put the suitcase here.'],
      ['我们把桌子搬到教室外边了。', 'Wǒmen bǎ zhuōzi bān dào jiàoshì wàibian le.', 'We moved the table outside the classroom.'],
      ['请把你的名字写在这儿。', 'Qǐng bǎ nǐ de míngzi xiě zài zhèr.', 'Please write your name here.']
    ],
    mis: [['我放书在桌子上。', '我把书放在桌子上。', 'Moving a thing to a place needs 把.'], ['我把书放。', '我把书放在桌子上。', 'Something must follow the verb in a 把 sentence.']],
    quiz: [
      ['"Put the cup on the table."', ['把杯子放在桌子上。', '放杯子在桌子上。', '把放杯子在桌子上。'], '把 + thing + 放在 + place.'],
      ['他___车开到了学校门口。', ['把', '被', '给'], 'Moving a thing to a place: 把.']
    ],
    cov: ['3.27', '3.67'],
    tip: 'Think of 把 as "take X and…": 把书放在桌子上 = "take the book and put it on the table".'
  }),
  L({
    id: '3-ba-give',
    cat: 'special',
    title: '把 (2): give something to someone',
    key: '把…送给…',
    sum: '把 + thing + 送 / 借 / 交 + 给 + person.',
    exp: 'When you hand a specific thing to someone, 把 is natural: 我们把礼物送给老师了. The thing comes after 把, and 给 + person comes after the verb.',
    pat: ['Subject + 把 + Thing + Verb + 给 + Person'],
    ex: [
      ['我们把礼物送给老师了。', 'Wǒmen bǎ lǐwù sònggěi lǎoshī le.', 'We gave the present to the teacher.'],
      ['他把那本书借给我了。', 'Tā bǎ nà běn shū jiègěi wǒ le.', 'He lent me that book.'],
      ['请把你的手机号码写给我。', 'Qǐng bǎ nǐ de shǒujī hàomǎ xiěgěi wǒ.', 'Please write your phone number down for me.']
    ],
    quiz: [['"Give this letter to Mum."', ['把这封信送给妈妈。', '把妈妈送给这封信。', '送这封信把妈妈。'], '把 + thing + verb + 给 + person.']],
    cov: ['3.68']
  }),
  L({
    id: '3-ba-result',
    cat: 'special',
    title: '把 (3): do something to a thing with a result',
    key: '把…做好',
    sum: '把 + thing + verb + result: finished, clean, ready, away…',
    exp: '把 sentences focus on what happens to the object. After the verb, add a result (好, 完, 干净), a direction (进去, 回来) or 得 + description. 我已经把晚饭准备好了 = "I\'ve got dinner ready".',
    pat: ['Subject + 把 + Thing + Verb + Result / Direction', 'Subject + 没 + 把 + Thing + Verb + Result'],
    ex: [
      ['我已经把晚饭准备好了。', 'Wǒ yǐjīng bǎ wǎnfàn zhǔnbèi hǎo le.', 'I\'ve already got dinner ready.'],
      ['咱们把这些东西拿回去吧。', 'Zánmen bǎ zhèxiē dōngxi ná huíqu ba.', 'Let\'s take these things back.'],
      ['他把房间打扫得很干净。', 'Tā bǎ fángjiān dǎsǎo de hěn gānjìng.', 'He cleaned the room spotless.'],
      ['我还没把作业写完。', 'Wǒ hái méi bǎ zuòyè xiěwán.', 'I haven\'t finished my homework yet.']
    ],
    mis: [['我把作业没写完。', '我没把作业写完。', '没 goes before 把.']],
    quiz: [
      ['"I didn\'t finish the book."', ['我没把书看完。', '我把书没看完。', '我把没书看完。'], '没 comes before 把.'],
      ['请把门___。', ['关上', '关', '关着'], 'A result must follow the verb.']
    ],
    cov: ['3.69']
  }),
  L({
    id: '3-bei',
    cat: 'special',
    title: '被: passive voice ("was taken by")',
    key: '被',
    sum: 'Thing + 被 + (person) + verb + result: something was done to it.',
    exp: '被 makes a passive sentence. The thing that is affected comes first, then 被, then (optionally) who did it, then the verb with a result: 我的词典被朋友借走了. 被 is often used for things that are unwanted or surprising. As with 把, the verb needs something after it.',
    pat: ['Thing + 被 + Doer + Verb + Result', 'Thing + 被 + Verb + Result'],
    ex: [
      ['我的词典被朋友借走了。', 'Wǒ de cídiǎn bèi péngyou jièzǒu le.', 'My dictionary was borrowed by a friend.'],
      ['冰箱里的水果被谁吃了？', 'Bīngxiāng li de shuǐguǒ bèi shéi chī le?', 'Who ate the fruit in the fridge?'],
      ['病人已经被送到医院了。', 'Bìngrén yǐjīng bèi sòng dào yīyuàn le.', 'The patient has already been taken to hospital.']
    ],
    mis: [['我的自行车被借。', '我的自行车被借走了。', 'The verb needs a result or 了 after it.'], ['我被他没看见。', '我没被他看见。', '没 goes before 被.']],
    quiz: [
      ['"My phone was taken by my brother."', ['我的手机被哥哥拿走了。', '我的手机把哥哥拿走了。', '哥哥被我的手机拿走了。'], 'Thing + 被 + doer + verb + result.'],
      ['桌子上的蛋糕___吃完了。', ['被', '把', '让我'], 'Passive: 被.']
    ],
    cov: ['3.27', '3.70', '3.71'],
    tip: 'English uses the passive a lot. Chinese uses 被 less, mostly when something bad or unexpected happened.'
  }),

  // ── Time and aspect ──────────────────────────────────────────────
  L({
    id: '3-gang',
    cat: 'time',
    title: '刚 / 刚刚 / 才: "just" happened',
    key: '刚',
    sum: '刚 + verb = has just done. 刚才 = a moment ago (a time word).',
    exp: '刚 and 刚刚 go before the verb and mean "just" (very recently). They do not need 了 at the end. 才 can also mean "only just". Do not confuse 刚 (adverb, before verb) with 刚才 (a time noun, "just now"), which can go before the subject.',
    pat: ['Subject + 刚 / 刚刚 + Verb', 'Subject + 才 + Verb (only just)', '刚才 + Subject + Verb'],
    ex: [
      ['他刚开始学汉语，说得还不太好。', 'Tā gāng kāishǐ xué Hànyǔ, shuō de hái bú tài hǎo.', 'He\'s just started learning Chinese and doesn\'t speak it well yet.'],
      ['报纸是早上刚送来的。', 'Bàozhǐ shì zǎoshang gāng sònglai de.', 'The newspaper was just delivered this morning.'],
      ['我才搬来北京，还不太习惯。', 'Wǒ cái bānlai Běijīng, hái bú tài xíguàn.', 'I\'ve only just moved to Beijing and I\'m not used to it yet.'],
      ['他不在，刚刚出去。', 'Tā bú zài, gānggāng chūqu.', 'He\'s not here; he just went out.']
    ],
    mis: [['我刚到了。', '我刚到。', '刚 usually does not take 了.']],
    quiz: [['"I\'ve just eaten."', ['我刚吃完饭。', '我吃完饭刚。', '刚我吃完饭了了。'], '刚 + verb.']],
    cov: ['3.18'],
    tense: 'justNow',
    tip: 'English "have just done" = 刚 + verb.'
  }),
  L({
    id: '3-time-adverbs',
    cat: 'adverbs',
    title: 'Time words: 马上, 先, 一会儿, 一直',
    key: '马上',
    sum: '马上 = right away. 先 = first. 一会儿 = a moment. 一直 = all along, continuously.',
    exp: '马上 ("immediately") goes before the verb and often comes with 就. 先 ("first") orders actions. 一会儿 after a verb is "for a while"; before a verb, "in a moment". 一直 means something has been true the whole time, or keeps going straight on.',
    pat: ['马上 (+ 就) + Verb', '先 + Verb', 'Verb + 一会儿', '一直 + Verb'],
    ex: [
      ['请等一下，我马上来。', 'Qǐng děng yíxià, wǒ mǎshàng lái.', 'Wait a second, I\'m coming right away.'],
      ['你先走吧，我还有工作要做。', 'Nǐ xiān zǒu ba, wǒ hái yǒu gōngzuò yào zuò.', 'You go first, I still have work to do.'],
      ['我一直都住在北京。', 'Wǒ yìzhí dōu zhù zài Běijīng.', 'I\'ve always lived in Beijing.'],
      ['别出去了，外面一直在下雨。', 'Bié chūqu le, wàimiàn yìzhí zài xià yǔ.', 'Don\'t go out, it\'s been raining non-stop.']
    ],
    quiz: [['"I\'ll go right away."', ['我马上去。', '我去马上。', '马上我去了了。'], '马上 before the verb.']],
    cov: ['3.18'],
    tense: 'continue'
  }),
  L({
    id: '3-you-again',
    cat: 'adverbs',
    title: '又 (again, already happened) vs 再 (again, future)',
    key: '又',
    sum: '又 = again (it already happened again). 再 = again (it will happen).',
    exp: 'Use 又 when something repeated in the past or keeps repeating, often with a feeling of "not again!": 他又迟到了. Use 再 for a repeat that has not happened yet. 总 / 总是 = always; 常常 = often.',
    pat: ['又 + Verb + 了 (again, past)', '再 + Verb (again, future)', '总(是) + Verb (always)'],
    ex: [
      ['那个电影我又看了一遍。', 'Nàge diànyǐng wǒ yòu kànle yí biàn.', 'I watched that film again.'],
      ['他今天又迟到了。', 'Tā jīntiān yòu chídào le.', 'He was late again today.'],
      ['上学的时候，我总是让爸爸开车送我。', 'Shàngxué de shíhou, wǒ zǒngshì ràng bàba kāichē sòng wǒ.', 'When I was at school, I always had Dad drive me.'],
      ['一到冬天，孩子就总生病。', 'Yí dào dōngtiān, háizi jiù zǒng shēngbìng.', 'Every winter, the child is always ill.']
    ],
    mis: [['我明天又来。', '我明天再来。', 'Future repeat uses 再.']],
    quiz: [
      ['"He forgot again." (already happened)', ['他又忘了。', '他再忘了。', '他忘又了。'], 'Past repeat: 又.'],
      ['欢迎下次___来！', ['再', '又', '总'], 'Future repeat: 再.']
    ],
    cov: ['3.19'],
    tense: 'present'
  }),
  L({
    id: '3-xiaqu',
    cat: 'time',
    title: 'Keep going: verb + 下去 / 下来',
    key: '说下去',
    sum: '下去 = keep on (into the future). 下来 = has carried on (up to now).',
    exp: 'Verb + 下去 means to continue an action from now on: 你说下去 ("Go on speaking"), 坚持下去 ("keep it up"). Verb + 下来 means something has carried on from the past until now: 坚持下来了 ("I stuck with it").',
    pat: ['Verb + 下去 (continue from now)', 'Verb + 下来 (lasted until now)'],
    ex: [
      ['虽然学习汉语不容易，但是我会坚持下去。', 'Suīrán xuéxí Hànyǔ bù róngyì, dànshì wǒ huì jiānchí xiaqu.', 'Learning Chinese isn\'t easy, but I\'ll keep going.'],
      ['你说下去，我在听。', 'Nǐ shuō xiaqu, wǒ zài tīng.', 'Go on, I\'m listening.'],
      ['这个习惯他一直坚持下来了。', 'Zhège xíguàn tā yìzhí jiānchí xialai le.', 'He has kept up this habit all along.']
    ],
    quiz: [['"Please keep reading."', ['请读下去。', '请读下来。', '请下去读。'], 'Continue from now: 下去.']],
    cov: ['3.60'],
    tense: 'continue'
  }),
  L({
    id: '3-start',
    cat: 'time',
    title: 'Start: verb / adjective + 起来, verb + 上',
    key: '笑起来',
    sum: '起来 after a verb or adjective = "start to". 上 can mean "finally get to".',
    exp: '起来 shows that something starts and continues: 他笑起来了 ("He started laughing"), 天气热起来了 ("It\'s getting hot"). An object goes in the middle: 下起雨来了. 上 after a verb can mean you finally get to do something: 吃上饭了.',
    pat: ['Verb / Adjective + 起来', 'Verb + 起 + Object + 来', 'Verb + 上 (finally get to)'],
    ex: [
      ['听了这个故事，大家都笑起来了。', 'Tīngle zhège gùshi, dàjiā dōu xiào qilai le.', 'Hearing the story, everyone burst out laughing.'],
      ['天气慢慢热起来了。', 'Tiānqì mànmàn rè qilai le.', 'The weather is slowly getting hot.'],
      ['外面突然下起雨来了。', 'Wàimiàn tūrán xià qi yǔ lai le.', 'It suddenly started raining outside.'],
      ['饿了一天，我们终于吃上饭了。', 'È le yì tiān, wǒmen zhōngyú chīshàng fàn le.', 'After a hungry day, we finally got to eat.']
    ],
    quiz: [['"The child started crying."', ['孩子哭起来了。', '孩子起来哭了。', '孩子哭下去了。'], 'Verb + 起来 = start.']],
    cov: ['3.59'],
    tense: 'continue'
  }),
  L({
    id: '3-time-since',
    cat: 'time',
    title: 'How long since: 已经 + time + 了',
    key: '两个星期了',
    sum: 'Event + 已经 + amount of time + 了: "It has been … since".',
    exp: 'To say how much time has passed since something happened, put the time after the event: 开学已经两个星期了 ("It\'s been two weeks since school started"). The event happened once; the time counts from then until now.',
    pat: ['Event + (已经) + Time + 了', 'Subject + Verb + Object + (已经) + Time + 了'],
    ex: [
      ['开学已经两个星期了。', 'Kāixué yǐjīng liǎng gè xīngqī le.', 'School started two weeks ago.'],
      ['这件事已经过去五年了。', 'Zhè jiàn shì yǐjīng guòqu wǔ nián le.', 'That was five years ago now.'],
      ['他来北京三年了。', 'Tā lái Běijīng sān nián le.', 'He came to Beijing three years ago.']
    ],
    mis: [['他来了北京三年。(since)', '他来北京三年了。', 'For time since a one-off event, put the time after it.']],
    quiz: [['"I\'ve been married for ten years." (since the wedding)', ['我结婚十年了。', '我结了十年婚。', '我十年结婚了。'], 'Event + time + 了.']],
    cov: ['3.64'],
    tense: 'duration'
  }),
  L({
    id: '3-le-jiu',
    cat: 'time',
    title: 'Verb + 了 … 就: after doing A, (then) B',
    key: '下了课就…',
    sum: 'A + 了 + 就 + B: B happens as soon as A is done. It can be future too.',
    exp: 'Here 了 after the first verb marks the first action as complete, even for the future: 我打算下了课就去图书馆 ("I plan to go to the library after class"). 就 shows the second follows quickly.',
    pat: ['Subject + Verb 1 + 了 + (Object) + 就 + Verb 2'],
    ex: [
      ['他吃了药就好多了。', 'Tā chīle yào jiù hǎo duō le.', 'He got much better after taking the medicine.'],
      ['我打算下了课就去图书馆。', 'Wǒ dǎsuàn xiàle kè jiù qù túshūguǎn.', 'I plan to go to the library right after class.'],
      ['我放了假就去旅游。', 'Wǒ fàngle jià jiù qù lǚyóu.', 'I\'ll go travelling as soon as the holiday starts.']
    ],
    quiz: [['"Call me after you arrive."', ['你到了就给我打电话。', '你就到了给我打电话。', '你到就了给我打电话。'], 'Verb + 了 … 就 + verb.']],
    cov: ['3.94'],
    tense: 'future'
  }),
  L({
    id: '3-gai-le',
    cat: 'patterns',
    title: '该…了: it\'s time to…',
    key: '该…了',
    sum: '该 + verb + 了 = "It\'s time to…".',
    exp: '该 means "should". With 了 at the end it means the time has come: 该上课了 ("It\'s time for class"). Add a person: 该你了 ("Your turn").',
    pat: ['(Subject) + 该 + Verb + 了'],
    ex: [
      ['八点了，该上课了。', 'Bā diǎn le, gāi shàngkè le.', 'It\'s eight, time for class.'],
      ['下周要考试，我该复习了。', 'Xià zhōu yào kǎoshì, wǒ gāi fùxí le.', 'The exam\'s next week; it\'s time I revised.'],
      ['很晚了，我该回家了。', 'Hěn wǎn le, wǒ gāi huíjiā le.', 'It\'s late, I should get home.']
    ],
    quiz: [['"It\'s time to eat."', ['该吃饭了。', '吃饭该了。', '该了吃饭。'], '该 + verb + 了.']],
    cov: ['3.52'],
    tense: 'nearFuture'
  }),

  // ── Helping verbs and verb types ─────────────────────────────────
  L({
    id: '3-should',
    cat: 'verbs',
    title: 'Should and must: 应该, 该, 得 (děi), 需要, 愿意',
    key: '应该',
    sum: '应该 / 该 = should. 得 (děi) = must, have to. 需要 = need. 愿意 = be willing.',
    exp: '应该 + verb is "should". 得 (pronounced děi) is spoken "have to"; its negative is 不用 ("don\'t have to"), not 不得. 需要 can take a verb or noun. 愿意 means "be willing to, want to".',
    pat: ['应该 / 该 + Verb', '得 (děi) + Verb', '需要 + Verb / Noun', '愿意 + Verb'],
    ex: [
      ['医生说我感冒了，需要吃药。', 'Yīshēng shuō wǒ gǎnmào le, xūyào chī yào.', 'The doctor says I have a cold and need to take medicine.'],
      ['已经很晚了，我们应该回去了。', 'Yǐjīng hěn wǎn le, wǒmen yīnggāi huíqu le.', 'It\'s very late; we should go back.'],
      ['明天有考试，我得好好复习。', 'Míngtiān yǒu kǎoshì, wǒ děi hǎohǎo fùxí.', 'There\'s an exam tomorrow; I have to revise properly.'],
      ['你愿意跟我一起去吗？', 'Nǐ yuànyì gēn wǒ yìqǐ qù ma?', 'Would you be willing to go with me?']
    ],
    mis: [['我不得去。', '我不用去。', '"Don\'t have to" is 不用.']],
    quiz: [
      ['"You should rest."', ['你应该休息。', '你休息应该。', '你应该休息得。'], '应该 + verb.'],
      ['"I have to go." (spoken)', ['我得走了。', '我的走了。', '我地走了。'], '得 (děi) = have to.']
    ],
    cov: ['3.04']
  }),
  L({
    id: '3-separable',
    cat: 'verbs',
    title: 'Split verbs: 见面, 结婚, 放假, 洗澡',
    key: '见面',
    sum: 'These are verb + object inside. Put the person before them with 跟 / 和.',
    exp: '见面 means "meet (face)", so you cannot say 见面他. Say 跟他见面 or 见他. 结婚 works the same way: 跟她结婚. 了, 过 and time go inside: 见过面, 放了假, 洗个澡.',
    pat: ['跟 + Person + 见面 / 结婚', 'Verb part + 了 / 过 / 个 + Object part'],
    ex: [
      ['我们已经很长时间没见过面了。', 'Wǒmen yǐjīng hěn cháng shíjiān méi jiànguo miàn le.', 'We haven\'t seen each other for a long time.'],
      ['我放了假就准备去旅游。', 'Wǒ fàngle jià jiù zhǔnbèi qù lǚyóu.', 'As soon as the holiday starts, I plan to go travelling.'],
      ['他跟小李结婚了。', 'Tā gēn Xiǎo Lǐ jiéhūn le.', 'He married Xiao Li.'],
      ['我想先洗个澡。', 'Wǒ xiǎng xiān xǐ ge zǎo.', 'I want to have a shower first.']
    ],
    mis: [['我明天见面他。', '我明天跟他见面。', '见面 cannot take an object.'], ['他结婚了她。', '他跟她结婚了。', 'Use 跟 + person + 结婚.']],
    quiz: [['"I met him yesterday."', ['我昨天跟他见面了。', '我昨天见面他了。', '我昨天见他面了了。'], '跟 + person + 见面.']],
    cov: ['3.05']
  }),
  L({
    id: '3-verb-result-words',
    cat: 'verbs',
    title: 'Built-in results: 打开, 看见, 离开, 完成, 分开',
    key: '打不开',
    sum: 'These verbs already contain a result, so 得 / 不 can go in the middle.',
    exp: '打开 = open (hit + open), 看见 = see (look + perceive), 离开 = leave. You can put 不 or 得 in the middle to say if you can or can\'t: 打不开 ("can\'t open"), 看得见 ("can see").',
    pat: ['Verb + 不 + Result (can\'t)', 'Verb + 得 + Result (can)'],
    ex: [
      ['我打不开这个门，你能帮帮我吗？', 'Wǒ dǎ bu kāi zhège mén, nǐ néng bāngbang wǒ ma?', 'I can\'t open this door, can you help me?'],
      ['黑板上的字你看得见吗？', 'Hēibǎn shang de zì nǐ kàn de jiàn ma?', 'Can you see the writing on the board?'],
      ['他离开家已经三年了。', 'Tā líkāi jiā yǐjīng sān nián le.', 'He left home three years ago.']
    ],
    quiz: [['"I can\'t open the door."', ['门我打不开。', '门我不打开得。', '门我打开不。'], 'Verb + 不 + result.']],
    cov: ['3.06']
  }),
  L({
    id: '3-potential',
    cat: 'complements',
    title: 'Can / can\'t: verb + 得 / 不 + result (听得懂, 看不清楚)',
    key: '听得懂',
    sum: 'Put 得 (can) or 不 (can\'t) between a verb and its result.',
    exp: 'This is the most natural way to say whether you are able to get a result: 听得懂 ("can understand"), 听不懂 ("can\'t understand"), 写得完 ("can finish writing"), 看不清楚 ("can\'t see clearly"). It is often better than 能 + verb.',
    pat: ['Verb + 得 + Result / Direction', 'Verb + 不 + Result / Direction', 'Verb + 得 + Result + Verb + 不 + Result？'],
    ex: [
      ['老师说的话你听得懂吗？', 'Lǎoshī shuō de huà nǐ tīng de dǒng ma?', 'Can you understand what the teacher says?'],
      ['黑板上的字太小，我看不清楚。', 'Hēibǎn shang de zì tài xiǎo, wǒ kàn bu qīngchu.', 'The writing on the board is too small; I can\'t see it clearly.'],
      ['这么多作业，今天写得完吗？', 'Zhème duō zuòyè, jīntiān xiě de wán ma?', 'With this much homework, can you finish it today?'],
      ['这个问题我看不懂。', 'Zhège wèntí wǒ kàn bu dǒng.', 'I can\'t understand this question.']
    ],
    mis: [['我不能听懂。', '我听不懂。', 'For understanding, use verb + 不 + 懂.']],
    quiz: [
      ['"I can\'t finish eating it."', ['我吃不完。', '我不吃完。', '我吃完不。'], 'Verb + 不 + result.'],
      ['你听___懂吗？', ['得', '的', '地'], 'Verb + 得 + result = can.']
    ],
    cov: ['3.33', '3.61']
  }),
  L({
    id: '3-result-more',
    cat: 'complements',
    title: 'More results: 到, 住, 走, 上',
    key: '买到',
    sum: '到 = manage to get, 住 = fixed in place, 走 = away, 上 = closed / reached.',
    exp: '买到 = "managed to buy", 找到 = "found". 记住 = "memorised" (fixed in mind). 拿走 = "took away". 关上 = "closed". These result words tell you how the action ended.',
    pat: ['Verb + 到 / 住 / 走 / 上 (+ 了)'],
    ex: [
      ['火车票你买到了没有？', 'Huǒchēpiào nǐ mǎidào le méiyǒu?', 'Did you manage to get the train tickets?'],
      ['老师说的话我都记住了。', 'Lǎoshī shuō de huà wǒ dōu jìzhù le.', 'I remembered everything the teacher said.'],
      ['我的自行车让朋友骑走了。', 'Wǒ de zìxíngchē ràng péngyou qízǒu le.', 'My bike was ridden off by a friend.'],
      ['请关上门。', 'Qǐng guānshàng mén.', 'Please close the door.']
    ],
    quiz: [['"I found my phone."', ['我找到手机了。', '我找手机到了。', '我到找手机了。'], 'Verb + 到 = manage to.']],
    cov: ['3.57']
  }),
  L({
    id: '3-direction-figurative',
    cat: 'complements',
    title: 'Direction words with other meanings: 想出, 想起, 留下',
    key: '想起来',
    sum: '出 = come up with, 起 = recall, 下 = remain / fit.',
    exp: 'Direction words also have abstract meanings. 想出 = think up (a way). 想起 / 想起来 = remember. 坐得下 = there is room to sit. 看出来 = notice, tell.',
    pat: ['Verb + 出 / 出来 (produce, notice)', 'Verb + 起 / 起来 (recall)', 'Verb + 得 / 不 + 下 (fit)'],
    ex: [
      ['我们终于想出了一个好办法。', 'Wǒmen zhōngyú xiǎngchūle yí gè hǎo bànfǎ.', 'We finally came up with a good idea.'],
      ['我想起来了，他叫小张。', 'Wǒ xiǎng qilai le, tā jiào Xiǎo Zhāng.', 'I remember now, his name is Xiao Zhang.'],
      ['这个房间坐得下二十个人。', 'Zhège fángjiān zuò de xià èrshí gè rén.', 'This room can seat twenty people.']
    ],
    quiz: [['"I can\'t remember his name."', ['我想不起来他的名字。', '我想他的名字不起来。', '我不想起来他的名字。'], 'Verb + 不 + 起来.']],
    cov: ['3.58']
  }),
  L({
    id: '3-degree-complements',
    cat: 'complements',
    title: 'Extremely: …极了, …坏了, …得很',
    key: '好极了',
    sum: 'Add 极了 / 坏了 / 得很 after an adjective for "extremely".',
    exp: '高兴极了 = "extremely happy". 坏了 shows a strong, often uncomfortable state: 累坏了 ("worn out"), 饿坏了. 得很 is "very" with a spoken flavour: 好得很. None of these use 很 before the adjective.',
    pat: ['Adjective + 极了', 'Adjective / Verb + 坏了', 'Adjective + 得很'],
    ex: [
      ['看见考试成绩的时候，我高兴极了。', 'Kànjiàn kǎoshì chéngjì de shíhou, wǒ gāoxìng jí le.', 'When I saw my exam results, I was overjoyed.'],
      ['爬山回来，大家都累坏了。', 'Páshān huílai, dàjiā dōu lèihuài le.', 'After climbing the mountain, everyone was exhausted.'],
      ['这里的环境好得很。', 'Zhèlǐ de huánjìng hǎo de hěn.', 'The environment here is really good.']
    ],
    mis: [['很好极了', '好极了', 'Do not add 很 before 极了.']],
    quiz: [['"extremely tired"', ['累极了', '很累极了', '极了累'], 'Adjective + 极了.']],
    cov: ['3.33', '3.62', '3.63']
  }),
  L({
    id: '3-verb-copy',
    cat: 'complements',
    title: 'Repeating the verb: 打篮球打了一个下午',
    key: '…打了…',
    sum: 'With an object and a time / description, say the verb twice.',
    exp: 'A verb can only have one thing right after it. If you want both an object and a duration or 得-description, repeat the verb: 我们打篮球打了一个下午 ("We played basketball all afternoon"), 你上课上得怎么样？',
    pat: ['Subject + Verb + Object + Verb + 了 + Duration', 'Subject + Verb + Object + Verb + 得 + Description'],
    ex: [
      ['我们昨天打篮球打了一个下午。', 'Wǒmen zuótiān dǎ lánqiú dǎle yí gè xiàwǔ.', 'We played basketball all afternoon yesterday.'],
      ['你今天上课上得怎么样？', 'Nǐ jīntiān shàngkè shàng de zěnmeyàng?', 'How did class go today?'],
      ['他说汉语说得很好。', 'Tā shuō Hànyǔ shuō de hěn hǎo.', 'He speaks Chinese very well.']
    ],
    mis: [['他看书了两个小时。', '他看书看了两个小时。', 'Repeat the verb before the time.']],
    quiz: [['"She sang for an hour."', ['她唱歌唱了一个小时。', '她唱歌了一个小时。', '她一个小时唱歌了唱。'], 'Verb + object + verb + 了 + time.']],
    cov: ['3.81']
  }),
  L({
    id: '3-zhe-manner',
    cat: 'special',
    title: 'Doing one thing while…: verb 1 + 着 + verb 2',
    key: '笑着说',
    sum: 'Verb + 着 before a second verb shows how the second action is done.',
    exp: '笑着说 = "say with a smile". 走着去 = "go on foot". The first verb with 着 is the background or manner; the second is the main action.',
    pat: ['Subject + Verb 1 + 着 + Verb 2'],
    ex: [
      ['老师总是笑着回答大家的问题。', 'Lǎoshī zǒngshì xiàozhe huídá dàjiā de wèntí.', 'The teacher always answers our questions with a smile.'],
      ['我喜欢听着音乐做作业。', 'Wǒ xǐhuan tīngzhe yīnyuè zuò zuòyè.', 'I like doing homework while listening to music.'],
      ['学校不远，我们走着去吧。', 'Xuéxiào bù yuǎn, wǒmen zǒuzhe qù ba.', 'School isn\'t far, let\'s walk.']
    ],
    quiz: [['"He said it with a smile."', ['他笑着说。', '他说着笑。', '他笑说着。'], 'Manner verb + 着 + main verb.']],
    cov: ['3.72']
  }),
  L({
    id: '3-yibian',
    cat: 'linking',
    title: '一边…一边…: doing two things at once',
    key: '一边…一边…',
    sum: 'Two actions happening at the same time.',
    exp: 'Put 一边 before each verb: 一边吃饭一边看电视 ("eat while watching TV"). Both actions are done by the same person at once.',
    pat: ['Subject + 一边 + Verb 1，一边 + Verb 2'],
    ex: [
      ['他一边工作，一边学习中文。', 'Tā yìbiān gōngzuò, yìbiān xuéxí Zhōngwén.', 'He studies Chinese while working.'],
      ['我喜欢一边跑步，一边听音乐。', 'Wǒ xǐhuan yìbiān pǎobù, yìbiān tīng yīnyuè.', 'I like listening to music while running.'],
      ['孩子们高兴地一边唱歌一边跳舞。', 'Háizimen gāoxìng de yìbiān chàng gē yìbiān tiàowǔ.', 'The children happily sang and danced.']
    ],
    quiz: [['"Eat and talk at the same time."', ['一边吃饭一边说话', '一边吃饭说话一边', '吃饭一边说话一边'], '一边 + verb, 一边 + verb.']],
    cov: ['3.20', '3.86']
  }),

  // ── Question words and pronouns ──────────────────────────────────
  L({
    id: '3-zenyang',
    cat: 'questions',
    title: '怎样: how, in what way',
    key: '怎样',
    sum: '怎样 is like 怎么 / 怎么样, a bit more formal.',
    exp: '怎样 + verb asks about the way of doing: 怎样才能学好汉语？ 怎样 + 一个 + noun asks "what kind of": 他是怎样一个人？',
    pat: ['怎样 + Verb？', '怎样 + (一个) + Noun？'],
    ex: [
      ['怎样才能学好中文呢？', 'Zěnyàng cái néng xuéhǎo Zhōngwén ne?', 'How can you learn Chinese well?'],
      ['中国人是怎样过新年的？', 'Zhōngguó rén shì zěnyàng guò xīnnián de?', 'How do Chinese people celebrate the New Year?'],
      ['他是怎样一个人？', 'Tā shì zěnyàng yí gè rén?', 'What kind of person is he?']
    ],
    quiz: [['"How do you make this dish?"', ['这个菜怎样做？', '这个菜做怎样？', '怎样这个菜做的吗？'], '怎样 + verb.']],
    cov: ['3.07', '3.65']
  }),
  L({
    id: '3-qword-any',
    cat: 'questions',
    title: 'Anyone, anything, anywhere: 谁都, 什么都, 哪儿都',
    key: '谁都',
    sum: 'Question word + 都 / 也 = "every-" or, with a negative, "no-".',
    exp: 'In a statement, 谁都 = everyone, 什么都 = everything, 哪儿都 = everywhere. With 不 / 没: 什么都不想吃 = "don\'t want to eat anything". Two of the same question word link two clauses: 谁先到谁买票 ("whoever arrives first buys the tickets").',
    pat: ['Question word + 都 / 也 + Verb', 'Question word + 都 / 也 + 不 / 没 + Verb', 'Question word … Question word …'],
    ex: [
      ['这次旅游谁都可以参加。', 'Zhè cì lǚyóu shéi dōu kěyǐ cānjiā.', 'Anyone can join this trip.'],
      ['我今天什么都不想吃。', 'Wǒ jīntiān shénme dōu bù xiǎng chī.', 'I don\'t want to eat anything today.'],
      ['周末我哪儿也没去。', 'Zhōumò wǒ nǎr yě méi qù.', 'I didn\'t go anywhere at the weekend.'],
      ['你想吃什么就点什么。', 'Nǐ xiǎng chī shénme jiù diǎn shénme.', 'Order whatever you want to eat.']
    ],
    mis: [['我不想吃什么都。', '我什么都不想吃。', 'Question word + 都 goes before the verb.']],
    quiz: [
      ['"Nobody knows."', ['谁都不知道。', '都谁不知道。', '谁不都知道。'], '谁 + 都 + 不 + verb.'],
      ['"Anywhere is fine."', ['去哪儿都可以。', '哪儿去都可以吗。', '都可以去哪儿。'], 'Question word + 都 + verb.']
    ],
    cov: ['3.08']
  }),
  L({
    id: '3-qword-some',
    cat: 'questions',
    title: 'Somewhere, something: 哪儿, 什么 in statements',
    key: '在哪儿见过',
    sum: 'In a statement, a question word can mean "some-": somewhere, something, sometime.',
    exp: '我好像在哪儿见过她 = "I think I\'ve seen her somewhere". 吃点儿什么 = "eat something". The sentence is not a question; context tells you.',
    pat: ['… + 哪儿 / 什么 / 谁 / 什么时候 + … (some-)'],
    ex: [
      ['我好像在哪儿见过她。', 'Wǒ hǎoxiàng zài nǎr jiànguo tā.', 'I think I\'ve seen her somewhere.'],
      ['你先吃点儿什么再走吧。', 'Nǐ xiān chī diǎnr shénme zài zǒu ba.', 'Have something to eat before you go.'],
      ['我下周搬家，什么时候有时间请来玩儿。', 'Wǒ xià zhōu bānjiā, shénme shíhou yǒu shíjiān qǐng lái wánr.', 'I\'m moving next week. Come over sometime when you\'re free.']
    ],
    quiz: [['In 我想喝点儿什么, 什么 means…', ['something', 'what?', 'everything'], 'In statements, question words can mean "some-".']],
    cov: ['3.09']
  }),
  L({
    id: '3-pronouns',
    cat: 'words',
    title: '别人, 咱们, 别的, 其他',
    key: '咱们',
    sum: '别人 = other people. 咱们 = we (including you). 别的 / 其他 = other.',
    exp: '咱们 is "we" including the listener, very common in northern speech. 我们 can include or exclude the listener. 别人 means "other people". 别的 + noun and 其他 + noun mean "other"; 其他 is more formal and often goes with 都.',
    pat: ['咱们 + Verb', '别人', '别的 / 其他 + Noun'],
    ex: [
      ['咱们明天一起去动物园吧。', 'Zánmen míngtiān yìqǐ qù dòngwùyuán ba.', 'Let\'s go to the zoo together tomorrow.'],
      ['别人能学好，我也一定能学好。', 'Biérén néng xuéhǎo, wǒ yě yídìng néng xuéhǎo.', 'If others can learn it well, so can I.'],
      ['除了北京，你还去过别的城市吗？', 'Chúle Běijīng, nǐ hái qùguo biéde chéngshì ma?', 'Besides Beijing, have you been to other cities?'],
      ['其他同学都回家了。', 'Qítā tóngxué dōu huíjiā le.', 'The other classmates have all gone home.']
    ],
    quiz: [['"Let\'s go." (you and me)', ['咱们走吧。', '别人走吧。', '其他走吧。'], '咱们 includes the listener.']],
    cov: ['3.10', '3.11']
  }),
  L({
    id: '3-prefixes',
    cat: 'words',
    title: 'Word parts: 老—, —家, —子, —员',
    key: '老李',
    sum: '老 + surname (friendly, older), —家 (expert), —员 (staff), —子 (noun ending).',
    exp: '老 + surname is a friendly way to call an older colleague: 老王. —家 marks an expert: 画家 (painter), 作家 (writer). —员 is a member or worker: 服务员, 运动员. —子 is a common noun ending: 桌子, 屋子.',
    pat: ['老 + Surname', 'Noun + 家 / 员 / 子'],
    ex: [
      ['这家饭店的经理老李是我的朋友。', 'Zhè jiā fàndiàn de jīnglǐ Lǎo Lǐ shì wǒ de péngyou.', 'Lao Li, the manager of this restaurant, is my friend.'],
      ['你听说过这个画家吗？', 'Nǐ tīngshuōguo zhège huàjiā ma?', 'Have you heard of this painter?'],
      ['她以前是一名运动员。', 'Tā yǐqián shì yì míng yùndòngyuán.', 'She used to be an athlete.']
    ],
    quiz: [['Someone who works in a restaurant serving you:', ['服务员', '服务家', '服务子'], '—员 = staff member.']],
    cov: ['3.01', '3.02']
  }),
  L({
    id: '3-compass',
    cat: 'words',
    title: 'Directions: 东, 南, 西, 北, 中间',
    key: '东南西北',
    sum: 'Compass points, and 北方 / 南方 for regions.',
    exp: 'Chinese says the compass in the order 东南西北 (east, south, west, north). Combined directions start with east or west: 东北 (northeast), 西南 (southwest). 北方 / 南方 are the north / south of the country. 中间 means "in the middle".',
    pat: ['东 / 南 / 西 / 北 + 边 / 方', 'A 和 B 中间'],
    ex: [
      ['我听说北方的冬天很冷。', 'Wǒ tīngshuō běifāng de dōngtiān hěn lěng.', 'I hear winters in the north are very cold.'],
      ['学校在公园的东边。', 'Xuéxiào zài gōngyuán de dōngbian.', 'The school is east of the park.'],
      ['我坐在他们两个人中间。', 'Wǒ zuò zài tāmen liǎng gè rén zhōngjiān.', 'I sat between the two of them.']
    ],
    quiz: [['"northeast" in Chinese:', ['东北', '北东', '北方东'], 'East / west comes first.']],
    cov: ['3.03']
  }),

  // ── Measure words ────────────────────────────────────────────────
  L({
    id: '3-measure-words',
    cat: 'numbers',
    title: 'More measure words: 把, 双, 张, 种, 辆, 节, 碗…',
    key: '一张',
    sum: 'Each kind of thing has its measure word. Here are the HSK 3 ones.',
    exp: '把 things with handles (伞, 椅子). 双 pairs (鞋). 张 flat things (纸, 照片, 桌子). 种 kinds. 层 floors / layers. 封 letters. 页 pages. 辆 vehicles. 节 class periods. 所 schools. 班 scheduled runs (a bus or train). 段 sections. 头 cattle. 句 sentences. 碗 bowls, 盘 plates. Weights: 斤 (half a kilo), 公斤 (kilo). Money: 角 / 毛 (0.1 yuan). Time: 刻 (quarter hour). Length: 米 (metre).',
    pat: ['Number + Measure + Noun'],
    ex: [
      ['下雨了，记得带一把伞。', 'Xià yǔ le, jìde dài yì bǎ sǎn.', 'It\'s raining, remember to take an umbrella.'],
      ['我在网上买了两双鞋。', 'Wǒ zài wǎng shang mǎile liǎng shuāng xié.', 'I bought two pairs of shoes online.'],
      ['我要一碗面条和一碗米饭。', 'Wǒ yào yì wǎn miàntiáo hé yì wǎn mǐfàn.', 'I\'d like a bowl of noodles and a bowl of rice.'],
      ['现在八点一刻。', 'Xiànzài bā diǎn yí kè.', 'It\'s a quarter past eight.'],
      ['苹果多少钱一斤？', 'Píngguǒ duōshao qián yì jīn?', 'How much are apples per jin?']
    ],
    quiz: [
      ['一___照片', ['张', '把', '双'], 'Flat things: 张.'],
      ['一___自行车', ['辆', '条', '本'], 'Vehicles: 辆.'],
      ['两___鞋', ['双', '张', '辆'], 'Pairs: 双.']
    ],
    cov: ['3.12', '3.13']
  }),
  L({
    id: '3-verbal-measures',
    cat: 'complements',
    title: 'Counting actions: 遍, 回, 口, 声',
    key: '一遍',
    sum: '遍 = once through (start to end), 回 = a time, 口 = a mouthful, 声 = a sound.',
    exp: 'Like 次, these go after the verb. 遍 stresses doing the whole thing from start to finish: 再说一遍 ("say it again in full"). 回 is a spoken 次. 喝了一口 = "took a sip". 叫了一声 = "called out once".',
    pat: ['Verb + Number + 遍 / 回 / 口 / 声'],
    ex: [
      ['对不起，请您再说一遍。', 'Duìbuqǐ, qǐng nín zài shuō yí biàn.', 'Sorry, please say that again.'],
      ['他喝了一口茶，然后开始工作。', 'Tā hēle yì kǒu chá, ránhòu kāishǐ gōngzuò.', 'He took a sip of tea, then started work.'],
      ['我已经说过好几回了。', 'Wǒ yǐjīng shuōguo hǎo jǐ huí le.', 'I\'ve said it several times already.']
    ],
    quiz: [['"Read the text through three times."', ['把课文读三遍。', '把课文三遍读。', '三遍把课文读。'], 'Verb + number + 遍.']],
    cov: ['3.14']
  }),
  L({
    id: '3-measure-doubling',
    cat: 'numbers',
    title: 'Every single one: 个个, 张张, 一步一步',
    key: '个个',
    sum: 'Doubled measure words mean "every one". 一 + M + 一 + M = one by one.',
    exp: '个个都很大 = "every single one is big". The doubled measure word goes before 都. 一个一个 ("one by one") and 一句一句 ("sentence by sentence") describe doing something one at a time, usually with 地.',
    pat: ['Measure + Measure + 都 …', '一 + Measure + 一 + Measure + 地 + Verb'],
    ex: [
      ['这些苹果个个都很大。', 'Zhèxiē píngguǒ gègè dōu hěn dà.', 'Every one of these apples is big.'],
      ['他画的画，张张都很漂亮。', 'Tā huà de huà, zhāngzhāng dōu hěn piàoliang.', 'Every single picture he paints is beautiful.'],
      ['我们一个一个地进去吧。', 'Wǒmen yí gè yí gè de jìnqu ba.', 'Let\'s go in one at a time.'],
      ['老师一句一句地教我们读课文。', 'Lǎoshī yí jù yí jù de jiāo wǒmen dú kèwén.', 'The teacher taught us to read the text sentence by sentence.']
    ],
    quiz: [['"Every one of them is a good student."', ['他们个个都是好学生。', '他们都个个是好学生。', '个他们个都是好学生。'], 'MM + 都.']],
    cov: ['3.15', '3.34']
  }),
  L({
    id: '3-approx',
    cat: 'numbers',
    title: 'About: 大概, and two numbers together (七八个)',
    key: '七八个',
    sum: '大概 = about. Two neighbouring numbers = "seven or eight".',
    exp: '大概 before a number or verb means "roughly" or "probably". Saying two numbers next to each other gives a range: 七八个学生 ("seven or eight students"), 十五六岁 ("15 or 16 years old").',
    pat: ['大概 + Number / Verb', 'Number + next Number + Measure'],
    ex: [
      ['你大概多长时间能到？', 'Nǐ dàgài duō cháng shíjiān néng dào?', 'About how long until you arrive?'],
      ['这些水果大概五十块钱。', 'Zhèxiē shuǐguǒ dàgài wǔshí kuài qián.', 'This fruit is about fifty yuan.'],
      ['教室里来了七八个学生。', 'Jiàoshì li láile qī bā gè xuésheng.', 'Seven or eight students came into the classroom.'],
      ['走路需要十几分钟。', 'Zǒulù xūyào shíjǐ fēnzhōng.', 'It takes ten-odd minutes to walk.']
    ],
    quiz: [['"two or three days"', ['两三天', '二三天', '两天三'], 'Neighbouring numbers together.']],
    cov: ['3.95', '3.96']
  }),

  // ── Adverbs ──────────────────────────────────────────────────────
  L({
    id: '3-degree',
    cat: 'adverbs',
    title: 'Degree words: 比较, 挺, 特别, 更, 有些, 极',
    key: '挺好的',
    sum: '比较 = fairly, 挺…的 = quite, 特别 = especially, 更 = even more, 有些 = a bit, 极 = extremely.',
    exp: '比较 means "relatively, fairly" (not "compare" here). 挺 + adjective + 的 is a friendly "quite". 特别 = "especially, really". 更 = "even more" (comparing). 有些 = 有点儿 ("a bit", for negative feelings). 极 is a formal "extremely". 还 before an adjective can mean "fairly, passably".',
    pat: ['比较 / 特别 / 更 / 极 + Adjective', '挺 + Adjective + 的', '有些 + Adjective / Feeling'],
    ex: [
      ['这本书比较简单。', 'Zhè běn shū bǐjiào jiǎndān.', 'This book is fairly simple.'],
      ['多穿点儿衣服，外面挺冷的。', 'Duō chuān diǎnr yīfu, wàimiàn tǐng lěng de.', 'Put on more clothes, it\'s quite cold out.'],
      ['我弟弟特别喜欢看足球比赛。', 'Wǒ dìdi tèbié xǐhuan kàn zúqiú bǐsài.', 'My little brother really loves watching football.'],
      ['搬家以后，我们的生活更方便了。', 'Bānjiā yǐhòu, wǒmen de shēnghuó gèng fāngbiàn le.', 'Since moving, our life is even more convenient.'],
      ['孩子这么晚还没回来，妈妈心里有些着急。', 'Háizi zhème wǎn hái méi huílai, māma xīnli yǒuxiē zháojí.', 'The child isn\'t back this late, so Mum is a bit worried.']
    ],
    quiz: [
      ['"quite nice" (spoken)', ['挺好的', '挺好', '好挺的'], '挺 + adjective + 的.'],
      ['今天比昨天___冷。', ['更', '挺', '有些'], '更 = even more (comparing).']
    ],
    cov: ['3.16']
  }),
  L({
    id: '3-only',
    cat: 'adverbs',
    title: 'Only, altogether, everywhere: 只, 就, 一共, 到处, 一块儿',
    key: '只',
    sum: '只 / 就 = only. 一共 = in total. 到处 = everywhere. 一块儿 = together.',
    exp: '只 goes before the verb: 我只有一个哥哥. 就 can also mean "only", even before a noun: 就他一个人. 一共 sums up: 一共多少钱？ 到处 = "all over the place", often with 都. 一块儿 is a spoken 一起. 只是 = "merely, just".',
    pat: ['只 / 就 + Verb', '一共 + Verb + Amount', '到处 + 都 + …', '一块儿 + Verb'],
    ex: [
      ['我只有一个哥哥，没有弟弟妹妹。', 'Wǒ zhǐ yǒu yí gè gēge, méiyǒu dìdi mèimei.', 'I only have one older brother, no younger siblings.'],
      ['办公室里就张老师一个人。', 'Bàngōngshì li jiù Zhāng lǎoshī yí gè rén.', 'Only Teacher Zhang is in the office.'],
      ['这些水果一共多少钱？', 'Zhèxiē shuǐguǒ yígòng duōshao qián?', 'How much is this fruit altogether?'],
      ['公园里到处都是锻炼身体的老人。', 'Gōngyuán li dàochù dōu shì duànliàn shēntǐ de lǎorén.', 'The park is full of old people exercising.'],
      ['她只是笑了笑，一句话也没说。', 'Tā zhǐshì xiàole xiào, yí jù huà yě méi shuō.', 'She just smiled and said nothing.']
    ],
    mis: [['我有只一个哥哥。', '我只有一个哥哥。', '只 goes before the verb.']],
    quiz: [['"I only drank one cup."', ['我只喝了一杯。', '我喝了只一杯。', '只我喝了一杯。'], '只 + verb.']],
    cov: ['3.17']
  }),
  L({
    id: '3-guess',
    cat: 'adverbs',
    title: 'Probably, must, almost: 大概, 一定, 必须, 好像, 差不多, 几乎',
    key: '一定',
    sum: 'Words that show how sure you are.',
    exp: '大概 = probably / roughly. 一定 = certainly, definitely (or "must" as a strong wish). 必须 = must (a rule; negative is 不用 / 不必). 好像 = seem, as if. 差不多 = about, nearly the same. 几乎 = almost.',
    pat: ['大概 / 一定 / 好像 + Verb', '必须 + Verb', '差不多 / 几乎 + Amount / 都'],
    ex: [
      ['他大概已经回家了。', 'Tā dàgài yǐjīng huíjiā le.', 'He\'s probably gone home already.'],
      ['你一定要来啊！', 'Nǐ yídìng yào lái a!', 'You must come!'],
      ['明天八点前，我们必须到机场。', 'Míngtiān bā diǎn qián, wǒmen bìxū dào jīchǎng.', 'We must be at the airport before eight tomorrow.'],
      ['他好像不太高兴。', 'Tā hǎoxiàng bú tài gāoxìng.', 'He seems a bit unhappy.'],
      ['我们班几乎每个人都去过上海。', 'Wǒmen bān jīhū měi gè rén dōu qùguo Shànghǎi.', 'Almost everyone in our class has been to Shanghai.']
    ],
    quiz: [['"You must finish today." (a rule)', ['你今天必须做完。', '你今天好像做完。', '你今天大概做完。'], '必须 = must.']],
    cov: ['3.21']
  }),
  L({
    id: '3-attitude',
    cat: 'adverbs',
    title: 'Of course, actually, finally: 当然, 其实, 终于',
    key: '其实',
    sum: '当然 = of course. 其实 = actually, in fact. 终于 = finally (after waiting).',
    exp: '当然 shows something is obvious. 其实 corrects an idea or tells the real situation: "I thought…, actually…". 终于 shows something long hoped for has happened, often with 了.',
    pat: ['当然 + Verb / 可以', '其实 + Sentence', '终于 + Verb + 了'],
    ex: [
      ['我当然愿意帮助你。', 'Wǒ dāngrán yuànyì bāngzhù nǐ.', 'Of course I\'m willing to help you.'],
      ['我以为他回国了，其实他一直在中国。', 'Wǒ yǐwéi tā huíguó le, qíshí tā yìzhí zài Zhōngguó.', 'I thought he\'d gone home, but actually he\'s been in China all along.'],
      ['考试终于都结束了，我太开心了。', 'Kǎoshì zhōngyú dōu jiéshù le, wǒ tài kāixīn le.', 'The exams are finally over; I\'m so happy.']
    ],
    quiz: [['这个问题___不难。(actually)', ['其实', '终于', '当然了'], '其实 = actually.']],
    cov: ['3.22']
  }),
  L({
    id: '3-cai-jiu',
    cat: 'adverbs',
    title: '才 (late, only then) vs 就 (early, already)',
    key: '才 / 就',
    sum: '就 = earlier or easier than expected. 才 = later or harder than expected.',
    exp: 'Both go before the verb. 她六点半就起床了 = "She got up already at 6:30" (early). 他十点才起床 = "He didn\'t get up until 10" (late). 才 does not take 了 at the end. 才 before a number can also mean "only": 才二十块.',
    pat: ['Time / Effort + 就 + Verb + 了 (early, easy)', 'Time / Effort + 才 + Verb (late, hard)', '才 + Amount (only)'],
    ex: [
      ['她今天六点半就起床了。', 'Tā jīntiān liù diǎn bàn jiù qǐchuáng le.', 'She got up as early as 6:30 today.'],
      ['课文有点儿难，我读了三遍才明白。', 'Kèwén yǒudiǎnr nán, wǒ dúle sān biàn cái míngbai.', 'The text was hard; I only understood it after reading it three times.'],
      ['这个句子不难，我听一遍就懂了。', 'Zhège jùzi bù nán, wǒ tīng yí biàn jiù dǒng le.', 'This sentence is easy; I got it after one listen.'],
      ['这些旧书才卖了二十多块钱。', 'Zhèxiē jiù shū cái màile èrshí duō kuài qián.', 'These old books sold for only twenty-odd yuan.']
    ],
    mis: [['他十点才来了。', '他十点才来。', '才 does not take 了 at the end.']],
    quiz: [
      ['"He didn\'t come until 9."', ['他九点才来。', '他九点就来了。', '他才九点来了。'], 'Late = 才, no 了.'],
      ['我五分钟___做完了。(fast)', ['就', '才', '再'], 'Early / easy = 就.']
    ],
    cov: ['3.22']
  }),
  L({
    id: '3-buyong',
    cat: 'adverbs',
    title: 'No need: 不用, 不必',
    key: '不用',
    sum: '不用 / 不必 + verb = "there\'s no need to".',
    exp: '不用 is common in speech: 不用谢 ("no need to thank me"). 不必 is a bit more formal. Both are the negative of 必须 and 得 (děi).',
    pat: ['不用 / 不必 + Verb'],
    ex: [
      ['不用担心，我们帮你一起准备。', 'Búyòng dānxīn, wǒmen bāng nǐ yìqǐ zhǔnbèi.', 'Don\'t worry, we\'ll help you get ready.'],
      ['你可以用手机买票，不必去车站。', 'Nǐ kěyǐ yòng shǒujī mǎi piào, búbì qù chēzhàn.', 'You can buy tickets on your phone; no need to go to the station.'],
      ['不用谢！', 'Búyòng xiè!', 'You\'re welcome!']
    ],
    quiz: [['"You don\'t have to come."', ['你不用来。', '你必须不来。', '你没用来。'], '不用 + verb.']],
    cov: ['3.23']
  }),

  // ── Prepositions ─────────────────────────────────────────────────
  L({
    id: '3-wei-xiang-guanyu',
    cat: 'prepositions',
    title: 'For, towards, about: 为, 向, 关于',
    key: '向',
    sum: '为 + person = for someone. 向 + person / direction = to / towards. 关于 = about.',
    exp: '为 + person + verb = do something for someone: 为你做的蛋糕. 向 + person + verb shows the direction of an action: 向老师请假 ("ask the teacher for leave"), 向前走. 关于 + topic = "about": 关于中国历史的书. 关于 usually starts a phrase before a noun or at the front of the sentence.',
    pat: ['为 + Person + Verb', '向 + Person / Direction + Verb', '关于 + Topic (+ 的 + Noun)'],
    ex: [
      ['生日快乐，这是我为你做的蛋糕。', 'Shēngrì kuàilè, zhè shì wǒ wèi nǐ zuò de dàngāo.', 'Happy birthday, this is the cake I made for you.'],
      ['如果你不能来上课，要向老师请假。', 'Rúguǒ nǐ bù néng lái shàngkè, yào xiàng lǎoshī qǐngjià.', 'If you can\'t come to class, ask the teacher for leave.'],
      ['他向门口走去。', 'Tā xiàng ménkǒu zǒuqu.', 'He walked towards the door.'],
      ['我想看一些关于中国历史的书。', 'Wǒ xiǎng kàn yìxiē guānyú Zhōngguó lìshǐ de shū.', 'I\'d like to read some books about Chinese history.']
    ],
    quiz: [['"a film about Beijing"', ['一个关于北京的电影', '一个北京关于的电影', '一个电影关于北京'], '关于 + topic + 的 + noun.']],
    cov: ['3.24', '3.25']
  }),
  L({
    id: '3-weile',
    cat: 'linking',
    title: '为了: in order to, for the sake of',
    key: '为了',
    sum: '为了 + goal, then what you do for it.',
    exp: '为了 introduces a purpose and usually comes first: 为了身体健康，我每天锻炼 ("To stay healthy, I exercise every day"). 为 + reason can also mean "because of": 大家都为我高兴.',
    pat: ['为了 + Goal，Subject + Action', 'Subject + 为了 + Goal + Action'],
    ex: [
      ['为了身体健康，我们应该坚持锻炼。', 'Wèile shēntǐ jiànkāng, wǒmen yīnggāi jiānchí duànliàn.', 'To stay healthy, we should keep exercising.'],
      ['为了考上大学，她每天努力学习。', 'Wèile kǎoshàng dàxué, tā měi tiān nǔlì xuéxí.', 'To get into university, she studies hard every day.'],
      ['大家都为我高兴。', 'Dàjiā dōu wèi wǒ gāoxìng.', 'Everyone was happy for me.']
    ],
    mis: [['我来中国为了学汉语。', '我来中国是为了学汉语。 / 为了学汉语，我来中国。', 'At the end, use 是为了.']],
    quiz: [['"To get home early, I took a taxi."', ['为了早点儿到家，我坐了出租车。', '我坐了出租车，为了早点儿到家了。', '早点儿到家为了，我坐了出租车。'], '为了 + goal first.']],
    cov: ['3.26', '3.93']
  }),
  L({
    id: '3-genju',
    cat: 'prepositions',
    title: '根据: according to, based on',
    key: '根据',
    sum: '根据 + source = "according to / based on".',
    exp: '根据 shows what a decision or statement is based on: 根据要求 ("according to the rules"), 根据兴趣选择 ("choose based on interest"). It usually starts the sentence or comes before the verb.',
    pat: ['根据 + Source，…', 'Subject + 根据 + Source + Verb'],
    ex: [
      ['大家可以根据兴趣选择自己喜欢的运动。', 'Dàjiā kěyǐ gēnjù xìngqù xuǎnzé zìjǐ xǐhuan de yùndòng.', 'Everyone can choose a sport based on their interests.'],
      ['根据要求，我们必须参加明天的会议。', 'Gēnjù yāoqiú, wǒmen bìxū cānjiā míngtiān de huìyì.', 'According to the requirements, we must attend tomorrow\'s meeting.']
    ],
    quiz: [['"according to the news"', ['根据新闻', '新闻根据', '根新闻据'], '根据 + source.']],
    cov: ['3.28']
  }),

  // ── Linking ──────────────────────────────────────────────────────
  L({
    id: '3-huozhe',
    cat: 'linking',
    title: 'Or in statements: 或者, 或者…或者…',
    key: '或者',
    sum: '或者 = "or" in statements. 还是 = "or" in questions.',
    exp: 'Use 或者 (or 或) when you give options in a statement: 喝茶或者咖啡都可以. 或者…或者… lists alternatives: "either… or…". In a question, use 还是.',
    pat: ['A + 或者 + B', '或者 A，或者 B'],
    ex: [
      ['我喝茶或者咖啡都可以。', 'Wǒ hē chá huòzhě kāfēi dōu kěyǐ.', 'Tea or coffee is fine for me.'],
      ['我们可以打车或者坐地铁去。', 'Wǒmen kěyǐ dǎchē huòzhě zuò dìtiě qù.', 'We can take a taxi or the underground.'],
      ['每个周末，我们或者踢足球，或者打篮球。', 'Měi gè zhōumò, wǒmen huòzhě tī zúqiú, huòzhě dǎ lánqiú.', 'Every weekend we either play football or basketball.']
    ],
    mis: [['你喝茶或者咖啡？', '你喝茶还是咖啡？', 'In questions, "or" is 还是.']],
    quiz: [
      ['"We can go today or tomorrow." (statement)', ['我们今天或者明天去都可以。', '我们今天还是明天去都可以吗。', '我们今天和还是明天去。'], 'Statements: 或者.'],
      ['你想去北京___上海？(question)', ['还是', '或者', '和'], 'Questions: 还是.']
    ],
    cov: ['3.29', '3.83']
  }),
  L({
    id: '3-xian-ranhou',
    cat: 'linking',
    title: 'First…then: 先…再 / 然后…',
    key: '先…然后…',
    sum: '先 + A，再 / 然后 + B: do A first, then B.',
    exp: '先 marks the first step. 再 links to the next step (often in plans and instructions). 然后 ("after that") starts the next clause and works for both past and future.',
    pat: ['先 + Verb 1，再 + Verb 2', '先 + Verb 1，然后 (+ Subject) + Verb 2'],
    ex: [
      ['你先去买门票，再来这里找我。', 'Nǐ xiān qù mǎi ménpiào, zài lái zhèlǐ zhǎo wǒ.', 'Go and buy the tickets first, then come and find me here.'],
      ['我想先吃饭，然后回房间休息。', 'Wǒ xiǎng xiān chī fàn, ránhòu huí fángjiān xiūxi.', 'I want to eat first, then go back to my room to rest.'],
      ['我们先坐地铁，然后换公交车。', 'Wǒmen xiān zuò dìtiě, ránhòu huàn gōngjiāochē.', 'We\'ll take the underground first, then change to a bus.']
    ],
    quiz: [['"Wash your hands first, then eat."', ['先洗手，再吃饭。', '再洗手，先吃饭。', '洗手先，吃饭再。'], '先…再….']],
    cov: ['3.30', '3.82']
  }),
  L({
    id: '3-ruguo',
    cat: 'linking',
    title: 'If: 如果…就…, …的话',
    key: '如果…就…',
    sum: '如果 + condition，(subject) + 就 + result. 的话 can end the condition.',
    exp: '如果 ("if") starts the condition and 就 introduces the result, after its subject. 的话 at the end of the condition also means "if"; you can use it alone or with 如果: 如果明天下雨的话….',
    pat: ['如果 + Condition，(Subject) + 就 + Result', 'Condition + 的话，(Subject) + 就 + Result'],
    ex: [
      ['如果明天不下雨，我们就去爬山。', 'Rúguǒ míngtiān bú xià yǔ, wǒmen jiù qù páshān.', 'If it doesn\'t rain tomorrow, we\'ll go hiking.'],
      ['如果你需要帮忙，就给我打电话。', 'Rúguǒ nǐ xūyào bāngmáng, jiù gěi wǒ dǎ diànhuà.', 'If you need help, give me a call.'],
      ['你有时间的话，就一起去吧。', 'Nǐ yǒu shíjiān dehuà, jiù yìqǐ qù ba.', 'If you have time, come along.'],
      ['你喜欢的话，就送给你吧。', 'Nǐ xǐhuan dehuà, jiù sònggěi nǐ ba.', 'If you like it, it\'s yours.']
    ],
    mis: [['如果你来，我们会就去。', '如果你来，我们就去。', '就 goes right after the subject of the second part.']],
    quiz: [['"If you\'re tired, rest."', ['如果你累了，就休息吧。', '你累了如果，休息就吧。', '就你累了，如果休息吧。'], '如果…，就….']],
    cov: ['3.30', '3.31', '3.89', '3.90']
  }),
  L({
    id: '3-zhiyou-cai',
    cat: 'linking',
    title: 'Only if: 只有…才…',
    key: '只有…才…',
    sum: '只有 + the one condition，才 + result. Without it, no result.',
    exp: '只有…才… says the condition is necessary: 只有努力学习，才能得到好成绩 ("Only by studying hard can you get good grades"). 才 goes before the verb (often 才能).',
    pat: ['只有 + Condition，(Subject) + 才 + Result'],
    ex: [
      ['只有努力学习，才能得到好成绩。', 'Zhǐyǒu nǔlì xuéxí, cái néng dédào hǎo chéngjì.', 'Only by studying hard can you get good grades.'],
      ['只有大家一起想办法，才能解决这个问题。', 'Zhǐyǒu dàjiā yìqǐ xiǎng bànfǎ, cái néng jiějué zhège wèntí.', 'Only if we all think of a way together can we solve this.'],
      ['只有多听、多说、多看，你的中文才会越来越好。', 'Zhǐyǒu duō tīng, duō shuō, duō kàn, nǐ de Zhōngwén cái huì yuèláiyuè hǎo.', 'Your Chinese will only improve if you listen, speak and read a lot.']
    ],
    mis: [['只有你来，我们就去。', '只有你来，我们才去。', '只有 pairs with 才, not 就.']],
    quiz: [['只有多练习，___能说得好。', ['才', '就', '也'], '只有…才….']],
    cov: ['3.30', '3.91']
  }),
  L({
    id: '3-zhiyao-jiu',
    cat: 'linking',
    title: 'As long as: 只要…就…',
    key: '只要…就…',
    sum: '只要 + condition，就 + result: the condition is enough.',
    exp: '只要…就… means the condition is enough for the result: 只要你坚持，就一定能学好. Compare: 只有…才… (the only way), 只要…就… (all you need).',
    pat: ['只要 + Condition，(Subject) + 就 + Result'],
    ex: [
      ['只要你坚持学习，就一定能学好。', 'Zhǐyào nǐ jiānchí xuéxí, jiù yídìng néng xuéhǎo.', 'As long as you keep studying, you\'ll learn it well.'],
      ['只要你同意，我们就这么决定了。', 'Zhǐyào nǐ tóngyì, wǒmen jiù zhème juédìng le.', 'As long as you agree, that\'s decided.'],
      ['只要有时间，我就去跑步。', 'Zhǐyào yǒu shíjiān, wǒ jiù qù pǎobù.', 'Whenever I have time, I go running.']
    ],
    quiz: [['只要你想学，___一定能学会。', ['就', '才', '都'], '只要…就….']],
    cov: ['3.30', '3.92']
  }),
  L({
    id: '3-budan-erqie',
    cat: 'linking',
    title: 'Not only… but also: 不但…而且…',
    key: '不但…而且…',
    sum: '不但 + A，而且 + B: B adds to A.',
    exp: 'If both parts share one subject, put it before 不但: 他不但会打篮球，而且打得很好. If the subjects are different, put each subject after the linking word: 不但我学中文，而且我弟弟也学. 而且 is often followed by 还 or 也.',
    pat: ['Subject + 不但 + A，而且 + (还 / 也) + B', '不但 + Subject 1 + A，而且 + Subject 2 + 也 + A'],
    ex: [
      ['我不但学习了中文，而且认识了很多新朋友。', 'Wǒ búdàn xuéxíle Zhōngwén, érqiě rènshile hěn duō xīn péngyou.', 'Not only did I learn Chinese, I also made lots of new friends.'],
      ['不但我学习中文，而且我的弟弟也学习中文。', 'Búdàn wǒ xuéxí Zhōngwén, érqiě wǒ de dìdi yě xuéxí Zhōngwén.', 'Not only do I study Chinese, my brother does too.'],
      ['这家店的菜不但便宜，而且很好吃。', 'Zhè jiā diàn de cài búdàn piányi, érqiě hěn hǎochī.', 'The food at this place is not only cheap but tasty too.']
    ],
    quiz: [['她不但会唱歌，___会跳舞。', ['而且还', '但是', '所以'], '不但…而且(还)….']],
    cov: ['3.30', '3.87']
  }),
  L({
    id: '3-keshi',
    cat: 'linking',
    title: 'But: 可是, 可 (spoken)',
    key: '可是',
    sum: '可是 and 可 mean "but", like 但是, a bit more spoken.',
    exp: '可是 works like 但是 and pairs with 虽然: 虽然…可是…. 可 alone before a verb also means "but": 她很想来，可一直没有机会.',
    pat: ['…，可是 + …', '虽然…，可是…', '…，(Subject) + 可 + Verb'],
    ex: [
      ['我很早就到了机场，可是没想到飞机晚点了。', 'Wǒ hěn zǎo jiù dàole jīchǎng, kěshì méi xiǎngdào fēijī wǎndiǎn le.', 'I got to the airport early, but the plane was delayed.'],
      ['房间虽然不大，可是很干净。', 'Fángjiān suīrán bú dà, kěshì hěn gānjìng.', 'The room isn\'t big, but it\'s clean.'],
      ['她特别想来中国看看，可一直没有机会。', 'Tā tèbié xiǎng lái Zhōngguó kànkan, kě yìzhí méiyǒu jīhuì.', 'She really wants to visit China but has never had the chance.']
    ],
    quiz: [['虽然很冷，___他还是去跑步了。', ['可是', '所以', '而且'], '虽然…可是….']],
    cov: ['3.30', '3.88']
  }),
  L({
    id: '3-you-you',
    cat: 'linking',
    title: 'Both… and…: 又…又…',
    key: '又…又…',
    sum: '又 + adjective / verb + 又 + adjective / verb: two qualities at once.',
    exp: '又便宜又好看 = "both cheap and good-looking". The two parts are usually both positive or both negative. Each 又 goes directly before an adjective or verb.',
    pat: ['又 + A + 又 + B'],
    ex: [
      ['这件衣服又便宜又好看。', 'Zhè jiàn yīfu yòu piányi yòu hǎokàn.', 'This is both cheap and good-looking.'],
      ['那个又高又漂亮的女孩儿是谁？', 'Nàge yòu gāo yòu piàoliang de nǚháir shì shéi?', 'Who\'s that tall, pretty girl?'],
      ['我又累又饿。', 'Wǒ yòu lèi yòu è.', 'I\'m tired and hungry.']
    ],
    mis: [['这个菜又好吃又贵。', '这个菜又好吃又便宜。', 'The two parts should point the same way.']],
    quiz: [['"The room is big and bright."', ['房间又大又亮。', '房间又大和亮。', '又房间大又亮。'], '又 + adj + 又 + adj.']],
    cov: ['3.85']
  }),
  L({
    id: '3-yihuir-yihuir',
    cat: 'linking',
    title: 'One moment…, the next…: 一会儿…一会儿…',
    key: '一会儿…一会儿…',
    sum: 'Two states or actions that keep switching.',
    exp: '一会儿冷，一会儿热 = "cold one moment, hot the next". It describes something changing back and forth.',
    pat: ['一会儿 + A，一会儿 + B'],
    ex: [
      ['他一会儿进来，一会儿出去，忙得很。', 'Tā yíhuìr jìnlai, yíhuìr chūqu, máng de hěn.', 'He\'s in one minute and out the next, very busy.'],
      ['最近的天气一会儿冷，一会儿热。', 'Zuìjìn de tiānqì yíhuìr lěng, yíhuìr rè.', 'The weather lately is cold one moment and hot the next.'],
      ['孩子一会儿哭，一会儿笑。', 'Háizi yíhuìr kū, yíhuìr xiào.', 'The child cries one moment and laughs the next.']
    ],
    quiz: [['"sunny one moment, cloudy the next"', ['一会儿晴，一会儿阴', '一会儿晴，又阴', '晴一会儿阴一会儿'], '一会儿 A，一会儿 B.']],
    cov: ['3.84']
  }),

  // ── Comparisons ──────────────────────────────────────────────────
  L({
    id: '3-bi-geng',
    cat: 'compare',
    title: 'Even more: A 比 B 更 / 还 + adjective',
    key: '比…更…',
    sum: 'Add 更 or 还 before the adjective for "even more".',
    exp: '更 and 还 are the only degree words allowed in a 比 sentence: 今天比昨天还冷 ("Today is even colder than yesterday"). 还 sounds more surprised. 很 and 非常 are still not allowed.',
    pat: ['A + 比 + B + 更 / 还 + Adjective'],
    ex: [
      ['她的汉语比我更好。', 'Tā de Hànyǔ bǐ wǒ gèng hǎo.', 'Her Chinese is even better than mine.'],
      ['今天比昨天还冷。', 'Jīntiān bǐ zuótiān hái lěng.', 'Today is even colder than yesterday.'],
      ['坐地铁比坐车更方便。', 'Zuò dìtiě bǐ zuò chē gèng fāngbiàn.', 'The underground is even more convenient than driving.']
    ],
    mis: [['他比我非常高。', '他比我更高。', 'Only 更 / 还 can go before the adjective.']],
    quiz: [['这个比那个___贵。', ['更', '很', '非常'], 'Only 更 / 还 in 比 sentences.']],
    cov: ['3.73']
  }),
  L({
    id: '3-yiyang',
    cat: 'compare',
    title: 'The same: A 跟 B 一样 (+ adjective)',
    key: '跟…一样',
    sum: 'A 跟 B 一样 = A is the same as B. Add an adjective: "as … as".',
    exp: '我的爱好跟他一样 = "My hobby is the same as his". With an adjective: 这个房间跟那个一样大 ("as big as"). Negative: 不一样. 跟 can be replaced by 和.',
    pat: ['A + 跟 / 和 + B + 一样', 'A + 跟 / 和 + B + 一样 + Adjective', 'A + 跟 / 和 + B + 不一样'],
    ex: [
      ['我的爱好跟他一样。', 'Wǒ de àihào gēn tā yíyàng.', 'My hobbies are the same as his.'],
      ['坐地铁跟坐公交车一样方便。', 'Zuò dìtiě gēn zuò gōngjiāochē yíyàng fāngbiàn.', 'The underground is as convenient as the bus.'],
      ['南方的菜跟北方的不一样。', 'Nánfāng de cài gēn běifāng de bù yíyàng.', 'Southern food is different from northern food.']
    ],
    mis: [['他一样高跟我。', '他跟我一样高。', 'A 跟 B 一样 + adjective.']],
    quiz: [['"I\'m as tall as my brother."', ['我跟哥哥一样高。', '我一样高跟哥哥。', '我跟哥哥高一样。'], 'A 跟 B 一样 + adj.']],
    cov: ['3.74', '3.75']
  }),
  L({
    id: '3-bubi',
    cat: 'compare',
    title: 'A 不比 B …: "A is no more … than B"',
    key: '不比',
    sum: '不比 disagrees with a comparison: they are about the same.',
    exp: '不比 does not mean "less than". It means "not more than", often to answer someone: 我的汉语不比他高 ("My Chinese is no better than his", i.e. about the same or worse). For "not as … as", use 没有.',
    pat: ['A + 不比 + B + Adjective'],
    ex: [
      ['这张画不比那张好看。', 'Zhè zhāng huà bù bǐ nà zhāng hǎokàn.', 'This painting is no better-looking than that one.'],
      ['我的汉语水平不比他高。', 'Wǒ de Hànyǔ shuǐpíng bù bǐ tā gāo.', 'My Chinese level is no higher than his.']
    ],
    quiz: [['A: 你比他高吧？ B: 我___他高，我们差不多。', ['不比', '没比', '比不'], '不比 = not more than (about the same).']],
    cov: ['3.76']
  }),
  L({
    id: '3-bi-zao',
    cat: 'compare',
    title: 'Earlier / more by: 比 + 早 / 晚 / 多 / 少 + verb + amount',
    key: '早到十分钟',
    sum: 'A 比 B + 早 / 晚 / 多 / 少 + verb + amount.',
    exp: 'To compare how much more or how much earlier someone did something, put 早 / 晚 / 多 / 少 before the verb, and the amount after it: 我比他早到十分钟 ("I arrived ten minutes earlier than him").',
    pat: ['A + 比 + B + 早 / 晚 / 多 / 少 + Verb + Amount'],
    ex: [
      ['我比他早到十分钟。', 'Wǒ bǐ tā zǎo dào shí fēnzhōng.', 'I arrived ten minutes earlier than him.'],
      ['哥哥比弟弟多吃了三个饺子。', 'Gēge bǐ dìdi duō chīle sān gè jiǎozi.', 'The older brother ate three more dumplings than the younger.'],
      ['今天我比平时晚起了半个小时。', 'Jīntiān wǒ bǐ píngshí wǎn qǐle bàn gè xiǎoshí.', 'I got up half an hour later than usual today.']
    ],
    mis: [['我比他到早十分钟。', '我比他早到十分钟。', '早 / 晚 goes before the verb.']],
    quiz: [['"She bought two more than me."', ['她比我多买了两个。', '她比我买多了两个。', '她多比我买了两个。'], '比 + B + 多 + verb + amount.']],
    cov: ['3.77']
  }),

  // ── Special sentences ────────────────────────────────────────────
  L({
    id: '3-appear-disappear',
    cat: 'special',
    title: 'Something appears or leaves: 前边开过来一辆车',
    key: '来了一个人',
    sum: 'Place + verb + direction / result + 了 + something new.',
    exp: 'To say that someone or something appeared or disappeared at a place, start with the place: 前边开过来一辆车 ("A car came driving up ahead"), 树上飞走了三只鸟 ("Three birds flew off the tree"). The new thing goes at the end.',
    pat: ['Place + Verb + Direction / Result + 了 + Number + Measure + Thing'],
    ex: [
      ['前边开过来一辆车。', 'Qiánbian kāi guòlai yí liàng chē.', 'A car is coming towards us up ahead.'],
      ['我们班来了一个新同学。', 'Wǒmen bān láile yí gè xīn tóngxué.', 'A new classmate has joined our class.'],
      ['树上飞走了三只鸟。', 'Shù shang fēizǒule sān zhī niǎo.', 'Three birds flew off the tree.'],
      ['我们公司走了两个人。', 'Wǒmen gōngsī zǒule liǎng gè rén.', 'Two people have left our company.']
    ],
    quiz: [['"A man came in from outside."', ['外边走进来一个人。', '一个人外边走进来了吗。', '外边一个人进来走。'], 'Place + verb + direction + someone.']],
    cov: ['3.78', '3.79']
  }),
  L({
    id: '3-bushi-ma',
    cat: 'questions',
    title: 'Isn\'t it…?: 不是…吗？',
    key: '不是…吗',
    sum: 'A question that means "Surely…!" or "Didn\'t you say…?"',
    exp: '不是…吗？ is a rhetorical question: the speaker expects "yes" and may be surprised or reminding you. 你不是写完作业了吗？ = "Haven\'t you finished your homework?" (I thought you had).',
    pat: ['Subject + 不是 + … + 吗？'],
    ex: [
      ['你不是写完作业了吗？', 'Nǐ bú shì xiěwán zuòyè le ma?', 'Didn\'t you finish your homework?'],
      ['考试不是下个星期一吗？', 'Kǎoshì bú shì xià gè xīngqīyī ma?', 'Isn\'t the exam next Monday?'],
      ['这不是你的书吗？', 'Zhè bú shì nǐ de shū ma?', 'Isn\'t this your book?']
    ],
    quiz: [['你不是说今天不来___？', ['吗', '呢', '吧'], '不是…吗？']],
    cov: ['3.66']
  }),
  L({
    id: '3-shi-de-attitude',
    cat: 'special',
    title: '是…的 for strong opinions',
    key: '是很…的',
    sum: '是 + opinion + 的 makes a statement sound firm and certain.',
    exp: 'This 是…的 does not talk about the past. It wraps an opinion to make it sound sure: 这个问题其实是很简单的 ("This question really is simple"). 是 and 的 can be removed without changing the basic meaning.',
    pat: ['Subject + 是 + Opinion + 的'],
    ex: [
      ['这个问题其实是很简单的。', 'Zhège wèntí qíshí shì hěn jiǎndān de.', 'This question is actually very simple.'],
      ['多写多练对学习汉字是很有帮助的。', 'Duō xiě duō liàn duì xuéxí Hànzì shì hěn yǒu bāngzhù de.', 'Writing and practising a lot really helps with learning characters.'],
      ['我是不会忘记你的。', 'Wǒ shì bú huì wàngjì nǐ de.', 'I will never forget you.']
    ],
    quiz: [['Which sounds the most certain?', ['他是会来的。', '他会来。', '他可能来。'], '是…的 makes it firm.']],
    cov: ['3.80']
  }),
  L({
    id: '3-appositive',
    cat: 'basics',
    title: 'Naming twice: 首都北京, 我们学生',
    key: '首都北京',
    sum: 'Two words for the same thing side by side.',
    exp: 'Chinese can put two nouns for the same thing next to each other with no comma: 首都北京 ("the capital, Beijing"), 我们学生 ("we students"), 她一个人 ("she alone").',
    pat: ['Noun A + Noun B (same thing)'],
    ex: [
      ['我们学生都很喜欢这个老师。', 'Wǒmen xuésheng dōu hěn xǐhuan zhège lǎoshī.', 'We students all like this teacher.'],
      ['她一个人去旅游了。', 'Tā yí gè rén qù lǚyóu le.', 'She went travelling on her own.'],
      ['这是我的朋友小王。', 'Zhè shì wǒ de péngyou Xiǎo Wáng.', 'This is my friend Xiao Wang.']
    ],
    quiz: [['"you young people"', ['你们年轻人', '年轻人你们的', '你们的年轻人们'], 'Two nouns side by side.']],
    cov: ['3.32']
  }),
  L({
    id: '3-verb-subject',
    cat: 'basics',
    title: 'Actions and clauses as the subject: 哭没有用',
    key: '哭没有用',
    sum: 'A verb, adjective or whole clause can be the subject, with no "-ing" or "to".',
    exp: 'English says "Crying is useless" or "To be healthy matters most". Chinese uses the verb or clause directly: 哭没有用, 身体健康最重要, 你来也可以.',
    pat: ['Verb / Adjective phrase + Predicate', 'Clause + Predicate'],
    ex: [
      ['哭没有用。', 'Kū méiyǒu yòng.', 'Crying is no use.'],
      ['多穿一点儿比较好。', 'Duō chuān yìdiǎnr bǐjiào hǎo.', 'It\'s better to wear a bit more.'],
      ['身体健康最重要。', 'Shēntǐ jiànkāng zuì zhòngyào.', 'Being healthy is what matters most.'],
      ['你来也可以。', 'Nǐ lái yě kěyǐ.', 'It\'s fine if you come.']
    ],
    quiz: [['"Learning Chinese is interesting."', ['学中文很有意思。', '学中文的是很有意思。', '学中文是有意思的了。'], 'Verb phrase as subject.']],
    cov: ['3.54', '3.55']
  }),
  L({
    id: '3-multiple-attributes',
    cat: 'particles',
    title: 'Many describers before one noun',
    key: '那条黑色的裤子',
    sum: 'Order: whose → which / how many → description → noun.',
    exp: 'All describers go before the noun. The usual order is: owner / time (我昨天新买的) → 这 / 那 + number + measure (那条) → other description (黑色的) → noun. Long describers come first, short ones close to the noun.',
    pat: ['Owner / clause + 的 + 这 / 那 + Measure + Adjective + 的 + Noun'],
    ex: [
      ['我昨天新买的那条黑色的裤子你放在哪儿了？', 'Wǒ zuótiān xīn mǎi de nà tiáo hēisè de kùzi nǐ fàng zài nǎr le?', 'Where did you put those new black trousers I bought yesterday?'],
      ['前面那个穿着白色衬衫的高个子是谁？', 'Qiánmiàn nàge chuānzhe báisè chènshān de gāo gèzi shì shéi?', 'Who\'s that tall person in front in the white shirt?'],
      ['我的两个好朋友都在北京。', 'Wǒ de liǎng gè hǎo péngyou dōu zài Běijīng.', 'Two of my good friends are in Beijing.']
    ],
    quiz: [['"my three new books"', ['我的三本新书', '三本我的新书的', '新我的三本书'], 'Owner → number + measure → adjective → noun.']],
    cov: ['3.56']
  }),

  // ── Set patterns ─────────────────────────────────────────────────
  L({
    id: '3-yuelaiyue',
    cat: 'patterns',
    title: 'More and more: 越来越…, 越…越…',
    key: '越来越',
    sum: '越来越 + adjective = more and more. 越 A 越 B = the more A, the more B.',
    exp: '越来越 shows a steady change, usually with 了: 天气越来越冷了. 越 A 越 B links two changes: 越学越喜欢 ("the more I learn, the more I like it"). Do not add 很 after 越.',
    pat: ['Subject + 越来越 + Adjective / Feeling verb (+ 了)', '越 + A + 越 + B'],
    ex: [
      ['学习中文的年轻人越来越多。', 'Xuéxí Zhōngwén de niánqīngrén yuèláiyuè duō.', 'More and more young people are learning Chinese.'],
      ['我越来越习惯这里的生活了。', 'Wǒ yuèláiyuè xíguàn zhèlǐ de shēnghuó le.', 'I\'m getting more and more used to life here.'],
      ['休息得越多，好得越快。', 'Xiūxi de yuè duō, hǎo de yuè kuài.', 'The more you rest, the faster you\'ll get better.'],
      ['这本书我越看越喜欢。', 'Zhè běn shū wǒ yuè kàn yuè xǐhuan.', 'The more I read this book, the more I like it.']
    ],
    mis: [['天气越来越很冷。', '天气越来越冷了。', 'No 很 after 越来越.']],
    quiz: [
      ['"It\'s getting hotter and hotter."', ['天气越来越热了。', '天气越热越来了。', '越来越天气热了。'], '越来越 + adjective.'],
      ['我越吃___想吃。', ['越', '更', '很'], '越…越….']
    ],
    cov: ['3.39', '3.49', '3.16']
  }),
  L({
    id: '3-chule',
    cat: 'patterns',
    title: 'Besides / except: 除了…(以外)，还 / 也 / 都…',
    key: '除了…以外',
    sum: '除了 A，还 / 也 = besides A, also. 除了 A，都 = everyone except A.',
    exp: 'The second part decides the meaning. With 还 or 也, A is included: 除了北京，我还去过上海 ("Besides Beijing, I\'ve also been to Shanghai"). With 都, A is excluded: 除了他，我们都去了 ("Everyone went except him"). 以外 is optional.',
    pat: ['除了 + A + (以外)，Subject + 还 / 也 + …', '除了 + A + (以外)，… + 都 + …'],
    ex: [
      ['除了看新闻以外，人们还可以在网上看电影、买东西。', 'Chúle kàn xīnwén yǐwài, rénmen hái kěyǐ zài wǎng shang kàn diànyǐng, mǎi dōngxi.', 'Besides reading the news, people can also watch films and shop online.'],
      ['除了小王，我们都去了。', 'Chúle Xiǎo Wáng, wǒmen dōu qù le.', 'All of us went except Xiao Wang.'],
      ['除了唱歌，我也喜欢跳舞。', 'Chúle chàng gē, wǒ yě xǐhuan tiàowǔ.', 'Besides singing, I also like dancing.']
    ],
    quiz: [['"Everyone came except him."', ['除了他，大家都来了。', '除了他，大家还来了。', '大家除了他都没来了。'], '除了 A，都 = except A.']],
    cov: ['3.44']
  }),
  L({
    id: '3-dui-laishuo',
    cat: 'patterns',
    title: 'For someone: 对…来说',
    key: '对…来说',
    sum: '对 + person + 来说 = "for / to (that person)".',
    exp: 'This gives the point of view: 对我来说，学汉语很有意思 ("For me, learning Chinese is interesting"). Do not confuse with 对…说 ("say to").',
    pat: ['对 + Person + 来说，…'],
    ex: [
      ['对他来说，这个机会非常重要。', 'Duì tā lái shuō, zhège jīhuì fēicháng zhòngyào.', 'For him, this chance is very important.'],
      ['对我来说，学习汉语很有意思。', 'Duì wǒ lái shuō, xuéxí Hànyǔ hěn yǒu yìsi.', 'For me, learning Chinese is fun.']
    ],
    quiz: [['"For children, sleep is important."', ['对孩子来说，睡觉很重要。', '对孩子说，睡觉很重要。', '孩子对来说，睡觉很重要。'], '对 + person + 来说.']],
    cov: ['3.46']
  }),
  L({
    id: '3-kanlai',
    cat: 'patterns',
    title: 'It seems / in my view: 看来, 在…看来',
    key: '看来',
    sum: '看来 = it looks like (a conclusion). 在 + person + 看来 = in someone\'s opinion.',
    exp: '看来 draws a conclusion from what you see: 电梯坏了，看来只能走楼梯了 ("The lift\'s broken, looks like we\'ll have to take the stairs"). 在我看来 = "in my view".',
    pat: ['看来，…', '在 + Person + 看来，…'],
    ex: [
      ['电梯坏了，看来咱们只能走楼梯了。', 'Diàntī huài le, kànlái zánmen zhǐ néng zǒu lóutī le.', 'The lift\'s broken; looks like we\'ll have to take the stairs.'],
      ['这么晚了，看来他今天不会来了。', 'Zhème wǎn le, kànlái tā jīntiān bú huì lái le.', 'It\'s so late; it seems he won\'t come today.'],
      ['在我看来，坚持读书是一种很好的习惯。', 'Zài wǒ kànlái, jiānchí dú shū shì yì zhǒng hěn hǎo de xíguàn.', 'In my view, reading regularly is a great habit.']
    ],
    quiz: [['"In the teacher\'s view, …"', ['在老师看来，…', '老师在看来，…', '看来在老师，…'], '在 + person + 看来.']],
    cov: ['3.37', '3.38']
  }),
  L({
    id: '3-kanqilai',
    cat: 'patterns',
    title: 'Looks…: 看起来, 看上去',
    key: '看起来',
    sum: '看起来 / 看上去 + adjective = "looks…, seems…".',
    exp: 'These describe an impression from how something looks: 这些菜看起来很好吃 ("These dishes look tasty"). They often lead to a contrast with 其实.',
    pat: ['Subject + 看起来 / 看上去 + Description'],
    ex: [
      ['这些菜看起来都很好吃。', 'Zhèxiē cài kàn qilai dōu hěn hǎochī.', 'These dishes all look delicious.'],
      ['那个新来的老师看起来很年轻。', 'Nàge xīn lái de lǎoshī kàn qilai hěn niánqīng.', 'The new teacher looks very young.'],
      ['这个题看上去很难，其实很简单。', 'Zhège tí kàn shangqu hěn nán, qíshí hěn jiǎndān.', 'This question looks hard but is actually easy.']
    ],
    quiz: [['"You look tired."', ['你看起来很累。', '你看很累起来。', '你起来看很累。'], '看起来 + adjective.']],
    cov: ['3.40', '3.41']
  }),
  L({
    id: '3-set-phrases',
    cat: 'patterns',
    title: 'Handy phrases: 一般来说, 不一会儿, 不怎么样',
    key: '一般来说',
    sum: '一般来说 = generally. 不一会儿 = before long. 不怎么样 = not great.',
    exp: '一般来说 starts a general statement. 不一会儿 means "very soon after", often with 就. 不怎么样 is a polite way to say something is not good.',
    pat: ['一般来说，…', '不一会儿，(Subject) + 就 + …', 'Subject + 不怎么样'],
    ex: [
      ['一般来说，早上锻炼身体比较好。', 'Yìbān lái shuō, zǎoshang duànliàn shēntǐ bǐjiào hǎo.', 'Generally, it\'s better to exercise in the morning.'],
      ['不一会儿，张校长就来了。', 'Bù yíhuìr, Zhāng xiàozhǎng jiù lái le.', 'Before long, Principal Zhang arrived.'],
      ['我觉得这些照片照得不怎么样。', 'Wǒ juéde zhèxiē zhàopiàn zhào de bù zěnmeyàng.', 'I don\'t think these photos are very good.']
    ],
    quiz: [['A polite way to say "not very good":', ['不怎么样', '不一会儿', '一般来说'], '不怎么样 = not great.']],
    cov: ['3.42', '3.36', '3.43']
  }),
  L({
    id: '3-bu-a-bu-b',
    cat: 'patterns',
    title: 'Just right: 不 A 不 B (不大不小)',
    key: '不大不小',
    sum: '不 + opposite + 不 + opposite = "just right".',
    exp: '不大不小 = "not too big, not too small". It uses two opposite adjectives to say something is just right: 不冷不热 ("neither cold nor hot").',
    pat: ['不 + A + 不 + B (A and B are opposites)'],
    ex: [
      ['这件衣服不大不小，特别合适。', 'Zhè jiàn yīfu bú dà bù xiǎo, tèbié héshì.', 'This fits perfectly, not too big or too small.'],
      ['最近天气不冷不热，很舒服。', 'Zuìjìn tiānqì bù lěng bú rè, hěn shūfu.', 'The weather lately is neither cold nor hot, very pleasant.']
    ],
    quiz: [['"not too long, not too short"', ['不长不短', '不长不长', '长不短不'], 'Two opposites.']],
    cov: ['3.35']
  }),
  L({
    id: '3-not-at-all',
    cat: 'patterns',
    title: 'Not at all: 一点儿也不, 一…也 / 都不 / 没',
    key: '一点儿也不',
    sum: '一点儿也不 + adjective = not at all. 一 + measure + noun + 也没 = not a single one.',
    exp: 'These patterns stress a complete negative. 一点儿也不冷 ("not cold at all"). 一句汉语也不会说 ("couldn\'t speak a single sentence of Chinese"). 也 and 都 are both fine.',
    pat: ['一点儿 + 也 / 都 + 不 / 没 + Verb / Adjective', '一 + Measure + (Noun) + 也 / 都 + 不 / 没 + Verb'],
    ex: [
      ['今天天气很好，一点儿也不冷。', 'Jīntiān tiānqì hěn hǎo, yìdiǎnr yě bù lěng.', 'The weather is great today, not cold at all.'],
      ['快要考试了，你怎么一点儿也不着急？', 'Kuàiyào kǎoshì le, nǐ zěnme yìdiǎnr yě bù zháojí?', 'The exam is soon, how come you\'re not worried at all?'],
      ['来中国以前，我一句汉语也不会说。', 'Lái Zhōngguó yǐqián, wǒ yí jù Hànyǔ yě bú huì shuō.', 'Before coming to China, I couldn\'t say a single sentence of Chinese.'],
      ['你说的这些地方我一个都没去过。', 'Nǐ shuō de zhèxiē dìfang wǒ yí gè dōu méi qùguo.', 'I haven\'t been to a single one of the places you mentioned.']
    ],
    mis: [['我一点儿不累。', '我一点儿也不累。', 'Keep 也 / 都 in the pattern.']],
    quiz: [['"I\'m not hungry at all."', ['我一点儿也不饿。', '我一点儿饿也不。', '我不一点儿饿。'], '一点儿也不 + adjective.']],
    cov: ['3.47', '3.48']
  }),
  L({
    id: '3-yiqian-yihou',
    cat: 'patterns',
    title: 'Before and after: …以前 / 以后 / 前 / 后',
    key: '以前 / 以后',
    sum: 'Put 以前 (before) or 以后 (after) at the end of the time phrase.',
    exp: 'English says "before the exam". Chinese says "exam before": 考试以前. Short forms 前 / 后 also work: 吃饭前. On their own, 以前 = "in the past" and 以后 = "in the future".',
    pat: ['(在) + Event + 以前 / 以后 / 前 / 后，…'],
    ex: [
      ['考试以前，你一定要认真复习。', 'Kǎoshì yǐqián, nǐ yídìng yào rènzhēn fùxí.', 'Before the exam, you must revise carefully.'],
      ['来到中国以后，我慢慢习惯了这里的生活。', 'Láidào Zhōngguó yǐhòu, wǒ mànmàn xíguànle zhèlǐ de shēnghuó.', 'After coming to China, I slowly got used to life here.'],
      ['睡觉前别喝咖啡。', 'Shuìjiào qián bié hē kāfēi.', 'Don\'t drink coffee before bed.']
    ],
    mis: [['以前吃饭，我洗手。', '吃饭以前，我洗手。', '以前 goes after the event.']],
    quiz: [['"after class"', ['下课以后', '以后下课', '后以下课'], 'Event + 以后.']],
    cov: ['3.50'],
    tense: 'past'
  }),
  L({
    id: '3-cong-qi',
    cat: 'patterns',
    title: 'From … on: 从…起',
    key: '从现在起',
    sum: '从 + time + 起 = "starting from".',
    exp: '从那天起 = "from that day on". It marks the starting point of a new situation that continues.',
    pat: ['从 + Time + 起，…'],
    ex: [
      ['从那天起，我每天都跑步。', 'Cóng nà tiān qǐ, wǒ měi tiān dōu pǎobù.', 'From that day on, I\'ve run every day.'],
      ['从现在起，我一定要努力学习。', 'Cóng xiànzài qǐ, wǒ yídìng yào nǔlì xuéxí.', 'From now on, I\'m going to study hard.']
    ],
    quiz: [['"from tomorrow on"', ['从明天起', '起明天从', '明天从起'], '从 + time + 起.']],
    cov: ['3.45']
  }),
  L({
    id: '3-zai-shang',
    cat: 'patterns',
    title: 'In terms of: 在…上 / 下 / 中',
    key: '在…上',
    sum: '在…上 = in the area of. 在…下 = under (the influence of). 在…中 = during, among.',
    exp: 'These frames are abstract. 在学习上 = "in my studies". 在父母的影响下 = "under my parents\' influence". 在生活中 = "in life".',
    pat: ['在 + Area + 上', '在 + Condition + 下', '在 + Process + 中'],
    ex: [
      ['在学习上，老师和同学给了我很多帮助。', 'Zài xuéxí shang, lǎoshī hé tóngxué gěile wǒ hěn duō bāngzhù.', 'In my studies, teachers and classmates helped me a lot.'],
      ['在妈妈的影响下，我从小就对中文很感兴趣。', 'Zài māma de yǐngxiǎng xià, wǒ cóngxiǎo jiù duì Zhōngwén hěn gǎn xìngqù.', 'Influenced by my mum, I\'ve been interested in Chinese since I was little.'],
      ['在生活中，我们会遇到很多问题。', 'Zài shēnghuó zhōng, wǒmen huì yùdào hěn duō wèntí.', 'In life, we meet many problems.']
    ],
    quiz: [['"with the teacher\'s help" (under)', ['在老师的帮助下', '在老师的帮助上', '在老师的帮助中'], 'Influence / help: 在…下.']],
    cov: ['3.53']
  }),
  L({
    id: '3-x-shenme',
    cat: 'patterns',
    title: 'Disagreeing: X 什么 (啊)',
    key: '难过什么啊',
    sum: 'Adjective / verb + 什么 (啊) = "What do you mean, X?" / "No need to X!"',
    exp: 'Putting 什么 after someone\'s word rejects it: 方便什么啊 ("Convenient? Hardly!"). It is casual and can sound strong, so use it with friends.',
    pat: ['Adjective / Verb + 什么 (啊)'],
    ex: [
      ['难过什么啊，你的成绩不是挺好的吗？', 'Nánguò shénme a, nǐ de chéngjì bú shì tǐng hǎo de ma?', 'What\'s there to be sad about? Your grades are pretty good.'],
      ['方便什么啊，附近一个超市都没有。', 'Fāngbiàn shénme a, fùjìn yí gè chāoshì dōu méiyǒu.', 'Convenient? There isn\'t a single supermarket nearby.']
    ],
    quiz: [['"贵什么啊" means…', ['It\'s not expensive at all!', 'What is expensive?', 'How expensive is it?'], 'X 什么 rejects X.']],
    cov: ['3.51']
  })
];
