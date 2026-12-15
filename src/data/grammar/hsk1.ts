// HSK 1 grammar lessons. Original explanations and examples, written for
// HSK Pocket. Examples use HSK 1 words only (names aside). `cov` lists the
// official syllabus items each lesson teaches (see ../grammarSyllabus.ts).

import { lesson } from './types';

const L = lesson(1);

export const HSK1_GRAMMAR = [
  // ── Sentence basics ──────────────────────────────────────────────
  L({
    id: '1-word-order',
    cat: 'basics',
    title: 'Basic word order: who + does + what',
    key: '我喝茶',
    sum: 'Chinese sentences follow Subject + Verb + Object, just like English.',
    exp: 'The basic order is the same as English: the person or thing doing the action comes first, then the verb, then the object. Chinese verbs never change form: 我喝, 你喝, 他喝 all use the same 喝. There is no "drinks" or "drank".',
    pat: ['Subject + Verb + Object', 'Subject + 不 + Verb + Object'],
    ex: [
      ['我喝茶。', 'Wǒ hē chá.', 'I drink tea.'],
      ['他看书。', 'Tā kàn shū.', 'He reads a book.'],
      ['我们学习汉语。', 'Wǒmen xuéxí Hànyǔ.', 'We study Chinese.'],
      ['他今天不工作。', 'Tā jīntiān bù gōngzuò.', 'He is not working today.']
    ],
    mis: [['他喝们茶。', '他们喝茶。', '们 goes on the person word (他们), never on the verb.']],
    quiz: [
      ['Choose the correct sentence: "I eat rice."', ['我吃米饭。', '我米饭吃。', '吃我米饭。'], 'Subject + Verb + Object: 我 + 吃 + 米饭.'],
      ['She ___ (likes) tea. 她___茶。', ['喜欢', '喜欢了', '们喜欢'], 'Verbs do not change for he, she or they.']
    ],
    cov: ['1.42', '1.35', '1.38', '1.30', '1.31', '1.46'],
    tense: 'present',
    tip: 'Verbs never change form in Chinese, so 我去 can mean "I go" or "I am going"; time words and little helper words show when.'
  }),
  L({
    id: '1-adjective-sentences',
    cat: 'basics',
    title: 'Describing things: 很 + adjective (no 是)',
    key: '很好',
    sum: 'To say something "is big / is good", put 很 before the adjective and leave out 是.',
    exp: 'In Chinese an adjective can be the verb of the sentence by itself, so you do not need 是 ("is"). A plain adjective sounds like a comparison, so people usually add 很. Here 很 is often weak and just means "is"; it does not always mean "very".',
    pat: ['Subject + 很 + Adjective', 'Subject + 不 + Adjective'],
    ex: [
      ['这个菜很好吃。', 'Zhège cài hěn hǎochī.', 'This dish is tasty.'],
      ['今天很热。', 'Jīntiān hěn rè.', 'It is hot today.'],
      ['我的房间不大。', 'Wǒ de fángjiān bú dà.', 'My room is not big.']
    ],
    mis: [
      ['我是很忙。', '我很忙。', 'Do not put 是 before an adjective.'],
      ['今天天气是热。', '今天天气很热。', 'Use 很 (or another degree word), not 是.']
    ],
    quiz: [
      ['"The tea is hot."', ['茶很热。', '茶是热。', '茶是很热。'], 'Adjectives work without 是: 茶很热.'],
      ['My mother is busy. 我妈妈___。', ['很忙', '是忙', '忙是'], '很 + adjective is the normal pattern.']
    ],
    cov: ['1.43', '1.37'],
    tip: 'Think of 很 as the word "is" for adjectives.'
  }),
  L({
    id: '1-noun-predicates',
    cat: 'basics',
    title: 'Dates, ages and prices without 是',
    key: '今天星期一',
    sum: 'With dates, times, ages and prices you can drop 是.',
    exp: 'When the second half of the sentence is a date, time, age, price or place of origin, Chinese often uses the noun directly as the predicate. 今天星期一 means "Today is Monday". In the negative you must add 不是.',
    pat: ['Subject + Time / Age / Price', 'Subject + 不是 + Time / Age / Price'],
    ex: [
      ['今天星期一。', 'Jīntiān xīngqīyī.', 'Today is Monday.'],
      ['现在十二点半。', 'Xiànzài shí\'èr diǎn bàn.', 'It is half past twelve now.'],
      ['我妹妹今年八岁。', 'Wǒ mèimei jīnnián bā suì.', 'My younger sister is eight this year.'],
      ['这本书二十块。', 'Zhè běn shū èrshí kuài.', 'This book is twenty yuan.']
    ],
    mis: [['明天不星期六。', '明天不是星期六。', 'In the negative, 是 comes back: 不是.']],
    quiz: [
      ['"It is not Sunday today."', ['今天不是星期天。', '今天不星期天。', '今天没星期天。'], 'Negative noun predicates need 不是.'],
      ['"He is ten years old."', ['他十岁。', '他是十岁了吗。', '他有十岁。'], 'Ages can be said directly: 他十岁.']
    ],
    cov: ['1.44', '1.36']
  }),
  L({
    id: '1-shi',
    cat: 'special',
    title: '是: "A is B" for nouns',
    key: '是',
    sum: '是 links two nouns: who someone is or what something is.',
    exp: '是 works like "am / is / are" but only between two nouns or noun phrases: 我是学生. The negative is always 不是, never 没是. Do not use 是 with adjectives.',
    pat: ['A + 是 + B', 'A + 不是 + B'],
    ex: [
      ['我是学生。', 'Wǒ shì xuésheng.', 'I am a student.'],
      ['她是我的中文老师。', 'Tā shì wǒ de Zhōngwén lǎoshī.', 'She is my Chinese teacher.'],
      ['这不是我的手机。', 'Zhè bú shì wǒ de shǒujī.', 'This is not my phone.']
    ],
    mis: [['他没是医生。', '他不是医生。', '是 is always made negative with 不.']],
    quiz: [
      ['"He is not a teacher."', ['他不是老师。', '他没是老师。', '他是不老师。'], '不 goes before 是.'],
      ['Which needs 是?', ['我___中国人。', '我___很忙。', '天气___很好。'], '是 links two nouns; adjectives do not need it.']
    ],
    cov: ['1.52']
  }),
  L({
    id: '1-you',
    cat: 'special',
    title: '有: to have, and 没有',
    key: '有',
    sum: '有 means "to have". Its negative is 没有, never 不有.',
    exp: '有 shows that someone owns or has something: 我有一个哥哥. To say you do not have something, use 没有 (or just 没). 不有 is always wrong.',
    pat: ['Subject + 有 + Object', 'Subject + 没有 + Object'],
    ex: [
      ['我有两个哥哥。', 'Wǒ yǒu liǎng gè gēge.', 'I have two older brothers.'],
      ['他没有姐姐。', 'Tā méiyǒu jiějie.', 'He doesn\'t have an older sister.'],
      ['你有时间吗？', 'Nǐ yǒu shíjiān ma?', 'Do you have time?']
    ],
    mis: [['我不有钱。', '我没有钱。', 'The negative of 有 is 没有.']],
    quiz: [
      ['"I don\'t have a car."', ['我没有车。', '我不有车。', '我有不车。'], '有 → 没有.'],
      ['我___一个妹妹，没有弟弟。', ['有', '是', '在'], '有 = to have.']
    ],
    cov: ['1.53']
  }),
  L({
    id: '1-location-words',
    cat: 'words',
    title: 'Location words: 上, 下, 里, 外, 前, 后',
    key: '桌子上',
    sum: 'Put a location word after a noun to say on, under, in, out, in front of or behind.',
    exp: 'English puts "on" before the noun ("on the table"). Chinese puts the location word after it: 桌子上 = "on the table". You can add 边 or 面 for "side": 前边, 后边, 里边, 外边. The ending 们 makes people words plural: 同学们, 朋友们.',
    pat: ['Noun + 上 / 下 / 里 / 外 / 前 / 后', '前边 / 后边 / 里边 / 外边 (side words)', 'Person + 们 (plural)'],
    ex: [
      ['桌子上有一本书。', 'Zhuōzi shang yǒu yì běn shū.', 'There is a book on the table.'],
      ['书店里人很多。', 'Shūdiàn li rén hěn duō.', 'There are a lot of people in the bookshop.'],
      ['外边很冷。', 'Wàibian hěn lěng.', 'It\'s cold outside.'],
      ['同学们，你们好！', 'Tóngxuémen, nǐmen hǎo!', 'Hello, classmates!']
    ],
    mis: [['上桌子有一个杯子。', '桌子上有一个杯子。', 'The location word comes after the noun.']],
    quiz: [
      ['"in the room"', ['房间里', '里房间', '在里房间'], 'Noun first, then 里.'],
      ['"behind the school"', ['学校后边', '后边学校', '学校的后'], 'Noun + 后边.']
    ],
    cov: ['1.03', '1.02', '1.34']
  }),
  L({
    id: '1-there-is-you',
    cat: 'special',
    title: '"There is": place + 有 + thing',
    key: '…有…',
    sum: 'To say "there is a … in / on …", start with the place, then 有.',
    exp: 'English says "There is a shop near the school". Chinese starts with the place: 学校外边有一家书店. The thing after 有 is usually new information, so it often has a number and measure word.',
    pat: ['Place + 有 + (number + measure) + Thing', 'Place + 没有 + Thing'],
    ex: [
      ['学校外边有一家饭店。', 'Xuéxiào wàibian yǒu yì jiā fàndiàn.', 'There is a restaurant outside the school.'],
      ['桌子上有三个杯子。', 'Zhuōzi shang yǒu sān gè bēizi.', 'There are three cups on the table.'],
      ['房间里没有人。', 'Fángjiān li méiyǒu rén.', 'There is nobody in the room.']
    ],
    mis: [['有一本书在桌子上。', '桌子上有一本书。', 'Put the place first, not at the end.']],
    quiz: [
      ['"There are many people in the shop."', ['商店里有很多人。', '有很多人商店里。', '很多人有商店里。'], 'Place + 有 + thing.'],
      ['医院前边___一家超市。', ['有', '是在', '在有'], 'Place + 有 = there is.']
    ],
    cov: ['1.55']
  }),
  L({
    id: '1-there-is-shi',
    cat: 'special',
    title: '"Is the …": place + 是 + thing',
    key: '…是…',
    sum: 'Use 是 when you already know something is there and say what it is.',
    exp: 'Place + 有 tells that something exists. Place + 是 tells what the thing at that place is: 超市后边是一家饭店 ("Behind the supermarket is a restaurant"). It is common when giving directions.',
    pat: ['Place + 是 + Thing'],
    ex: [
      ['超市后边是一家饭店。', 'Chāoshì hòubian shì yì jiā fàndiàn.', 'Behind the supermarket is a restaurant.'],
      ['前边是不是医院？', 'Qiánbian shì bu shì yīyuàn?', 'Is that the hospital up ahead?'],
      ['我家前边是一个学校。', 'Wǒ jiā qiánbian shì yí gè xuéxiào.', 'In front of my home is a school.']
    ],
    quiz: [['"Is that the cinema in front?"', ['前边是电影院吗？', '前边有电影院是吗？', '电影院是前边吗有？'], 'Place + 是 + thing, then 吗.']],
    cov: ['1.54']
  }),
  L({
    id: '1-zai-place',
    cat: 'prepositions',
    title: '在 + place + verb: where you do something',
    key: '在',
    sum: 'The place where an action happens goes before the verb, with 在.',
    exp: 'English says "I work in China", with the place at the end. Chinese says 我在中国工作: the 在 + place part comes before the verb. 在 can also be the main verb: 我在家 ("I am at home").',
    pat: ['Subject + 在 + Place + Verb (+ Object)', 'Subject + 在 + Place'],
    ex: [
      ['我在学校学习汉语。', 'Wǒ zài xuéxiào xuéxí Hànyǔ.', 'I study Chinese at school.'],
      ['你在哪儿工作？', 'Nǐ zài nǎr gōngzuò?', 'Where do you work?'],
      ['妈妈在家。', 'Māma zài jiā.', 'Mum is at home.']
    ],
    mis: [['我工作在医院。', '我在医院工作。', 'The 在 + place part comes before the verb.']],
    quiz: [
      ['"He eats in a restaurant."', ['他在饭店吃饭。', '他吃饭在饭店。', '在他饭店吃饭。'], '在 + place before the verb.'],
      ['我想___中国工作。', ['在', '是', '有'], '在 + place.']
    ],
    cov: ['1.21', '1.33']
  }),
  L({
    id: '1-time-place-order',
    cat: 'basics',
    title: 'Where time and place go in a sentence',
    key: '我明天在家',
    sum: 'Time comes first, then place, then the action.',
    exp: 'In Chinese, words for when and where come before the verb. The usual order is: Who + When + Where + Do what. The time word can also go before the subject. Words like 很, 都, 也, 不 also sit before the verb.',
    pat: ['Subject + Time + 在 + Place + Verb', 'Time + Subject + 在 + Place + Verb'],
    ex: [
      ['我明天在家休息。', 'Wǒ míngtiān zài jiā xiūxi.', 'I\'ll rest at home tomorrow.'],
      ['今天下午我们在学校看电影。', 'Jīntiān xiàwǔ wǒmen zài xuéxiào kàn diànyǐng.', 'This afternoon we\'re watching a film at school.'],
      ['他早上八点上班。', 'Tā zǎoshang bā diǎn shàngbān.', 'He starts work at eight in the morning.']
    ],
    mis: [['我休息在家明天。', '我明天在家休息。', 'Time and place come before the verb, not at the end.']],
    quiz: [
      ['Put in order: 我 / 星期六 / 在家 / 看电视', ['我星期六在家看电视。', '我看电视在家星期六。', '在家我看电视星期六。'], 'Who + when + where + action.'],
      ['"She goes to work at 9."', ['她九点上班。', '她上班九点。', '上班她九点。'], 'Time before the verb.']
    ],
    cov: ['1.40']
  }),
  L({
    id: '1-de',
    cat: 'particles',
    title: '的: my, your, and describing nouns',
    key: '的',
    sum: '的 joins a describer to a noun: 我的书 "my book", 好吃的菜 "tasty food".',
    exp: '的 is like English "\'s" or "of". It always comes between the describing part and the noun. With close family or friends you can drop it: 我妈妈, 我朋友. With one-syllable adjectives you usually drop it too: 好朋友.',
    pat: ['Owner + 的 + Noun', 'Describer + 的 + Noun'],
    ex: [
      ['这是我的手机。', 'Zhè shì wǒ de shǒujī.', 'This is my phone.'],
      ['我想买便宜的衣服。', 'Wǒ xiǎng mǎi piányi de yīfu.', 'I want to buy cheap clothes.'],
      ['她是我的好朋友。', 'Tā shì wǒ de hǎo péngyou.', 'She is my good friend.']
    ],
    mis: [['书的我', '我的书', 'The owner comes first: 我的书.']],
    quiz: [
      ['"the teacher\'s book"', ['老师的书', '书的老师', '老师书的'], 'Owner + 的 + noun.'],
      ['这是谁___杯子？', ['的', '得', '地'], '的 links owner and noun.']
    ],
    cov: ['1.24', '1.29', '1.39']
  }),
  L({
    id: '1-pronouns',
    cat: 'words',
    title: 'Personal pronouns: 我, 你, 您, 他, 她, 它, 大家',
    key: '我们',
    sum: 'Add 们 to make "we, you all, they". Use 您 to be polite.',
    exp: '我 I, 你 you, 他 he, 她 she, 它 it. Add 们 for plurals: 我们, 你们, 他们. 您 is the polite "you" for teachers, older people and customers; it has no 们 form in normal speech. 大家 means "everyone". 他, 她 and 它 all sound the same: tā.',
    pat: ['我 / 你 / 他 / 她 / 它 + 们'],
    ex: [
      ['老师，您好！', 'Lǎoshī, nín hǎo!', 'Hello, teacher!'],
      ['他们都是学生。', 'Tāmen dōu shì xuésheng.', 'They are all students.'],
      ['大家好！', 'Dàjiā hǎo!', 'Hello, everyone!']
    ],
    quiz: [
      ['Polite "you" for a teacher:', ['您', '你们', '它'], '您 is the polite form.'],
      ['"we"', ['我们', '你们', '他们'], '我 + 们.']
    ],
    cov: ['1.09']
  }),
  L({
    id: '1-this-that',
    cat: 'words',
    title: 'This and that: 这, 那, 这儿, 那儿, 这些, 那些',
    key: '这个',
    sum: '这 = this, 那 = that. Add 个 (or another measure word) before a noun.',
    exp: 'Before a noun, 这 and 那 need a measure word: 这个人, 那本书. 这儿 / 这里 means "here", 那儿 / 那里 means "there". 这些 and 那些 mean "these" and "those". 有的 / 有些 mean "some".',
    pat: ['这 / 那 + Measure + Noun', '这些 / 那些 + Noun', '这儿 (here) / 那儿 (there)'],
    ex: [
      ['那个手机多少钱？', 'Nàge shǒujī duōshao qián?', 'How much is that phone?'],
      ['我在这儿工作。', 'Wǒ zài zhèr gōngzuò.', 'I work here.'],
      ['这些水果很好吃。', 'Zhèxiē shuǐguǒ hěn hǎochī.', 'This fruit is delicious.'],
      ['有的人喜欢喝茶。', 'Yǒude rén xǐhuan hē chá.', 'Some people like tea.']
    ],
    mis: [['这书是我的。', '这本书是我的。', 'Before a noun, use a measure word: 这本书.']],
    quiz: [
      ['"that person"', ['那个人', '那人个', '个那人'], '那 + 个 + noun.'],
      ['"Come here."', ['你来这儿。', '你来这个。', '你来这些。'], '这儿 = here.']
    ],
    cov: ['1.10']
  }),

  // ── Questions ────────────────────────────────────────────────────
  L({
    id: '1-ma',
    cat: 'questions',
    title: 'Yes/no questions with 吗',
    key: '吗',
    sum: 'Add 吗 to the end of a statement to make a yes/no question.',
    exp: 'You do not change the word order. Just take a statement and add 吗: 你是学生 → 你是学生吗？ To answer "yes", repeat the verb (是, 喜欢, 有); to answer "no", use 不 or 没 + verb.',
    pat: ['Statement + 吗？'],
    ex: [
      ['你是中国人吗？', 'Nǐ shì Zhōngguó rén ma?', 'Are you Chinese?'],
      ['这个电影好看吗？', 'Zhège diànyǐng hǎokàn ma?', 'Is this film good?'],
      ['你有时间吗？——有。', 'Nǐ yǒu shíjiān ma? — Yǒu.', 'Do you have time? — Yes.']
    ],
    mis: [['你吗是老师？', '你是老师吗？', '吗 always goes at the end.'], ['你喜欢什么吗？', '你喜欢什么？', 'Do not use 吗 with a question word like 什么.']],
    quiz: [
      ['"Do you like tea?"', ['你喜欢喝茶吗？', '你吗喜欢喝茶？', '吗你喜欢喝茶？'], '吗 at the end.'],
      ['Which is wrong?', ['他是谁吗？', '他是老师吗？', '他好吗？'], '谁 is already a question word, so no 吗.']
    ],
    cov: ['1.47']
  }),
  L({
    id: '1-question-words',
    cat: 'questions',
    title: 'Question words: 什么, 谁, 哪儿, 几, 多少, 怎么',
    key: '什么',
    sum: 'Put the question word where the answer would go. No word-order change.',
    exp: 'English moves question words to the front ("What do you want?"). Chinese leaves them in place: 你要什么？ The answer simply replaces the question word. 几 is for small numbers (usually under 10) and needs a measure word; 多少 is for any number. 怎么 = how, 怎么样 = how is it, 多 + adjective = how (big, old…).',
    pat: ['Subject + Verb + 什么 / 谁 / 哪儿？', '几 + Measure + Noun？', '多少 (+ Measure) + Noun？', '怎么 + Verb？'],
    ex: [
      ['你叫什么名字？', 'Nǐ jiào shénme míngzi?', 'What\'s your name?'],
      ['你去哪儿？', 'Nǐ qù nǎr?', 'Where are you going?'],
      ['你家有几口人？', 'Nǐ jiā yǒu jǐ kǒu rén?', 'How many people are in your family?'],
      ['这件衣服多少钱？', 'Zhè jiàn yīfu duōshao qián?', 'How much is this item of clothing?'],
      ['这个字怎么写？', 'Zhège zì zěnme xiě?', 'How do you write this character?'],
      ['你弟弟多大？', 'Nǐ dìdi duō dà?', 'How old is your younger brother?']
    ],
    mis: [['什么你要？', '你要什么？', 'Leave the question word where the answer goes.']],
    quiz: [
      ['"Who is he?"', ['他是谁？', '谁他是？', '他是谁吗？'], 'Question word in the answer\'s place, no 吗.'],
      ['现在___点？', ['几', '多少', '什么时候'], 'Clock time uses 几点.'],
      ['这个苹果___钱？', ['多少', '几', '谁'], 'Prices use 多少钱.']
    ],
    cov: ['1.08', '1.48']
  }),
  L({
    id: '1-a-not-a',
    cat: 'questions',
    title: 'Verb-not-verb questions: 是不是, 去不去',
    key: '好不好',
    sum: 'Say the verb, then 不 + the same verb, to ask a yes/no question.',
    exp: 'This is another way to ask yes/no questions, a bit more direct than 吗. Do not add 吗 at the end. For actions in the past, use verb + 没 + verb, or add 没有 at the end.',
    pat: ['Verb + 不 + Verb (+ Object)？', 'Adjective + 不 + Adjective？', 'Verb + 没 + Verb？ / … 了没有？'],
    ex: [
      ['你想不想学中文？', 'Nǐ xiǎng bu xiǎng xué Zhōngwén?', 'Do you want to learn Chinese?'],
      ['今天冷不冷？', 'Jīntiān lěng bu lěng?', 'Is it cold today?'],
      ['你吃没吃饭？', 'Nǐ chī méi chī fàn?', 'Have you eaten?'],
      ['同学们都来了没有？', 'Tóngxuémen dōu lái le méiyǒu?', 'Have all the students come?']
    ],
    mis: [['你去不去吗？', '你去不去？', 'Do not add 吗 to a verb-not-verb question.']],
    quiz: [
      ['"Is he a teacher?" (verb-not-verb)', ['他是不是老师？', '他是不是老师吗？', '他不是是老师？'], '是 + 不 + 是, no 吗.'],
      ['这个菜好吃___好吃？', ['不', '没', '吗'], 'Adjective + 不 + adjective.']
    ],
    cov: ['1.49']
  }),
  L({
    id: '1-ne-question',
    cat: 'particles',
    title: '呢: "And you?" and "Where is…?"',
    key: '呢',
    sum: 'Noun + 呢？ asks "what about…?" or "where is…?"',
    exp: 'After you say something, 你呢？ turns the same question back: "And you?". On its own, Noun + 呢？ can also ask where something is: 我的手机呢？ = "Where\'s my phone?". 呢 also softens a question word question: 你在哪儿呢？',
    pat: ['…, 你呢？', 'Noun + 呢？ (where is…?)', 'Question-word question + 呢？'],
    ex: [
      ['我很好，你呢？', 'Wǒ hěn hǎo, nǐ ne?', 'I\'m fine, and you?'],
      ['我的书呢？', 'Wǒ de shū ne?', 'Where\'s my book?'],
      ['他是老师，他妈妈呢？', 'Tā shì lǎoshī, tā māma ne?', 'He is a teacher. What about his mother?']
    ],
    quiz: [
      ['"I\'m a student. And you?"', ['我是学生，你呢？', '我是学生，你吗？', '我是学生，你吧？'], '你呢 = and you?'],
      ['"Where\'s my phone?"', ['我的手机呢？', '我的手机吗？', '我的手机了？'], 'Noun + 呢 asks where it is.']
    ],
    cov: ['1.26']
  }),

  // ── Negation, commands, exclamations ─────────────────────────────
  L({
    id: '1-bu-mei',
    cat: 'time',
    title: '不 vs 没: present "not" and past "didn\'t"',
    key: '不 / 没',
    sum: '不 = do not / will not. 没(有) = did not / have not.',
    exp: 'Use 不 for habits, wishes, the future and with adjectives and 是. Use 没 or 没有 for actions that did not happen, and for 有. After 没, drop 了: 我没去, not 我没去了. This is how Chinese shows the past negative.',
    pat: ['不 + Verb / Adjective (now, habit, future)', '没(有) + Verb (did not happen)', '没有 + Noun (do not have)'],
    ex: [
      ['我不喝牛奶。', 'Wǒ bù hē niúnǎi.', 'I don\'t drink coffee.'],
      ['我昨天没去学校。', 'Wǒ zuótiān méi qù xuéxiào.', 'I didn\'t go to school yesterday.'],
      ['她去超市了，我没有去。', 'Tā qù chāoshì le, wǒ méiyǒu qù.', 'She went to the supermarket; I didn\'t.'],
      ['明天我不来。', 'Míngtiān wǒ bù lái.', 'I won\'t come tomorrow.']
    ],
    mis: [
      ['我昨天不去。', '我昨天没去。', 'For the past, use 没.'],
      ['我没看了电视。', '我没看电视。', 'Do not use 了 after 没.']
    ],
    quiz: [
      ['"I didn\'t buy it."', ['我没买。', '我不买了。', '我没买了。'], 'Did not = 没 + verb, no 了.'],
      ['我___喜欢吃米饭。', ['不', '没', '没有'], 'Likes and habits use 不.'],
      ['他___有哥哥。', ['没', '不', '别'], 'The negative of 有 is 没有.']
    ],
    cov: ['1.20'],
    tense: 'pastNegative',
    tip: 'English "didn\'t" ≈ 没. English "don\'t / won\'t" ≈ 不.'
  }),
  L({
    id: '1-commands',
    cat: 'basics',
    title: 'Asking and telling: 请, 不要, 吧',
    key: '请 / 吧',
    sum: '请 = please, 不要 = don\'t, 吧 = let\'s / OK.',
    exp: 'A command can just be a verb: 走！ ("Go!"). 请 at the front makes it polite. 不要 + verb tells someone not to do something. 吧 at the end makes a soft suggestion: 我们走吧 ("Let\'s go").',
    pat: ['请 + Verb', '不要 + Verb', '(我们) + Verb + 吧'],
    ex: [
      ['您请坐。', 'Nín qǐng zuò.', 'Please sit down.'],
      ['请大家不要说话。', 'Qǐng dàjiā búyào shuōhuà.', 'Everyone, please don\'t talk.'],
      ['我们去吧。', 'Wǒmen qù ba.', 'Let\'s go.'],
      ['八点了，起床吧。', 'Bā diǎn le, qǐchuáng ba.', 'It\'s eight. Get up.']
    ],
    quiz: [
      ['"Let\'s eat."', ['我们吃饭吧。', '我们吃饭吗。', '我们吃饭呢。'], '吧 makes a suggestion.'],
      ['"Please don\'t talk."', ['请不要说话。', '请没说话。', '请说话不要。'], '不要 + verb.']
    ],
    cov: ['1.50', '1.26', '1.20']
  }),
  L({
    id: '1-exclaim',
    cat: 'basics',
    title: 'Exclamations: 太…了, 真…, …啊',
    key: '太好了',
    sum: '太 + adjective + 了 = "so…!", 真 + adjective = "really…!"',
    exp: '太…了 expresses strong feeling, often "too much": 太贵了！ ("Too expensive!"). 真 + adjective is "really": 你女儿真漂亮！ 啊 at the end adds warmth or surprise.',
    pat: ['太 + Adjective + 了！', '真 + Adjective！', '… + 啊！'],
    ex: [
      ['太好了！', 'Tài hǎo le!', 'Great!'],
      ['这儿的菜真好吃！', 'Zhèr de cài zhēn hǎochī!', 'The food here is really good!'],
      ['今天真冷啊！', 'Jīntiān zhēn lěng a!', 'It\'s really cold today!']
    ],
    mis: [['太贵。', '太贵了！', '太 usually needs 了 at the end.']],
    quiz: [['"It\'s too hot!"', ['太热了！', '太热！', '热太了！'], '太 + adjective + 了.']],
    cov: ['1.51']
  }),
  L({
    id: '1-short-sentences',
    cat: 'basics',
    title: 'Short sentences with no subject: 下雨了, 对不起, 喂',
    key: '下雨了',
    sum: 'Some sentences have no subject at all, like weather and set phrases.',
    exp: 'Weather sentences need no "it": 下雨了 = "It\'s raining." Greetings and set phrases also stand alone: 对不起, 谢谢, 没关系. 喂 (wéi) is what you say when answering the phone.',
    pat: ['下雨了 / 对不起 / 谢谢', '喂，… (phone)'],
    ex: [
      ['下雨了。', 'Xià yǔ le.', 'It\'s raining.'],
      ['对不起！', 'Duìbuqǐ!', 'Sorry!'],
      ['喂，请问，王老师在吗？', 'Wèi, qǐngwèn, Wáng lǎoshī zài ma?', 'Hello, may I ask, is Teacher Wang there?']
    ],
    quiz: [['What do you say when you answer the phone?', ['喂', '吧', '呢'], '喂 = hello (on the phone).']],
    cov: ['1.45', '1.27']
  }),

  // ── Adverbs ──────────────────────────────────────────────────────
  L({
    id: '1-degree',
    cat: 'adverbs',
    title: 'How much: 很, 非常, 太, 真, 有点儿',
    key: '非常',
    sum: 'Degree words go before adjectives and "feeling" verbs like 喜欢.',
    exp: '很 = quite / very, 非常 = extremely, 太 = too / so, 真 = really. 有点儿 = a bit, and it is used for things you do not like: 有点儿贵 ("a bit pricey"). Do not use 有点儿 for good things.',
    pat: ['很 / 非常 / 真 + Adjective', '太 + Adjective + 了', '有点儿 + (negative) Adjective'],
    ex: [
      ['我非常喜欢学中文。', 'Wǒ fēicháng xǐhuan xué Zhōngwén.', 'I really love learning Chinese.'],
      ['房间里太热了。', 'Fángjiān li tài rè le.', 'It\'s too hot in the room.'],
      ['今天天气有点儿冷。', 'Jīntiān tiānqì yǒudiǎnr lěng.', 'The weather is a bit cold today.']
    ],
    mis: [['这个菜有点儿好吃。', '这个菜很好吃。', '有点儿 is for things you do not like.']],
    quiz: [
      ['"This shirt is a bit expensive."', ['这件衣服有点儿贵。', '这件衣服贵有点儿。', '这件衣服有点儿很贵。'], '有点儿 before the adjective.'],
      ['我___喜欢他。', ['非常', '有点儿', '太了'], '非常 + verb of feeling.']
    ],
    cov: ['1.15']
  }),
  L({
    id: '1-dou',
    cat: 'adverbs',
    title: '都: all, both',
    key: '都',
    sum: '都 goes after the group and before the verb.',
    exp: 'English "all" can go many places. Chinese 都 sits right before the verb (or 不/没), and it refers back to the people or things before it: 我们都是学生 ("We are all students").',
    pat: ['Plural subject + 都 + Verb', '… + 都不 + Verb (none of them)'],
    ex: [
      ['我们都学习汉语。', 'Wǒmen dōu xuéxí Hànyǔ.', 'We all study Chinese.'],
      ['我和姐姐都喜欢唱歌。', 'Wǒ hé jiějie dōu xǐhuan chàng gē.', 'My sister and I both like singing.'],
      ['他们都不是中国人。', 'Tāmen dōu bú shì Zhōngguó rén.', 'None of them are Chinese.']
    ],
    mis: [['都我们是学生。', '我们都是学生。', '都 comes after the subject.']],
    quiz: [['"They all like tea."', ['他们都喜欢喝茶。', '都他们喜欢喝茶。', '他们喜欢都喝茶。'], 'Subject + 都 + verb.']],
    cov: ['1.16']
  }),
  L({
    id: '1-ye-hai',
    cat: 'linking',
    title: 'Also: 也 and 还',
    key: '也 / 还',
    sum: '也 = "also, too" for another person. 还 = "also, in addition" for more things.',
    exp: 'Both go before the verb, never at the start or end. 也 is used when a new subject does the same thing: 他是学生，我也是学生. 还 adds another thing the same person does or has: 我会说英语，还会说汉语.',
    pat: ['A + Verb …，B + 也 + Verb …', 'Subject + Verb …，还 + Verb …'],
    ex: [
      ['他是学生，我也是学生。', 'Tā shì xuésheng, wǒ yě shì xuésheng.', 'He is a student, and so am I.'],
      ['我想吃面条儿，还想吃包子。', 'Wǒ xiǎng chī miàntiáor, hái xiǎng chī bāozi.', 'I want noodles, and I also want buns.'],
      ['这个房间很大，还很漂亮。', 'Zhège fángjiān hěn dà, hái hěn piàoliang.', 'This room is big, and it\'s pretty too.'],
      ['这家饭店的菜很好吃，也很便宜。', 'Zhè jiā fàndiàn de cài hěn hǎochī, yě hěn piányi.', 'This restaurant\'s food is tasty and also cheap.']
    ],
    mis: [['我喜欢喝茶，也我喜欢喝牛奶。', '我喜欢喝茶，也喜欢喝牛奶。', '也 goes after the subject, before the verb.'], ['我也。', '我也是。', '也 needs a verb after it.']],
    quiz: [
      ['"Me too." (I am also a teacher)', ['我也是老师。', '也我是老师。', '我是老师也。'], '也 before the verb.'],
      ['我有一个姐姐，___有一个哥哥。', ['还', '都', '再'], '还 adds one more thing.']
    ],
    cov: ['1.19', '1.60', '1.61']
  }),
  L({
    id: '1-zai-again',
    cat: 'adverbs',
    title: '再: again, one more (in the future)',
    key: '再',
    sum: '再 means "again" or "more" for something that has not happened yet.',
    exp: '再 goes before the verb and is about the future: 请再说一次 ("Please say it again"). 再见 literally means "see again". For something that already happened again, Chinese uses 又 (HSK 3).',
    pat: ['再 + Verb'],
    ex: [
      ['我想再买一本。', 'Wǒ xiǎng zài mǎi yì běn.', 'I want to buy one more.'],
      ['我再问一个问题，可以吗？', 'Wǒ zài wèn yí gè wèntí, kěyǐ ma?', 'Can I ask one more question?'],
      ['明天再来吧。', 'Míngtiān zài lái ba.', 'Come again tomorrow.']
    ],
    quiz: [['"Please say it again."', ['请再说一下。', '请说再一下。', '再请说一下。'], '再 right before the verb.']],
    cov: ['1.18']
  }),

  // ── Helping verbs ────────────────────────────────────────────────
  L({
    id: '1-hui-neng',
    cat: 'verbs',
    title: 'Can: 会 (learned skill) and 能 (able / allowed)',
    key: '会 / 能',
    sum: '会 = can because you learned it. 能 = can because you are able, or it is possible.',
    exp: 'Use 会 for skills: languages, driving, cooking, swimming. Use 能 when it depends on the situation, your health or time: "I can\'t come, I\'m ill" = 我不能来. 会 can also mean "will / likely to", e.g. 明天会下雨.',
    pat: ['Subject + 会 + Verb (skill)', 'Subject + 能 + Verb (ability, possibility)', '会不会 / 能不能 + Verb？'],
    ex: [
      ['我会说中文。', 'Wǒ huì shuō Zhōngwén.', 'I can speak Chinese.'],
      ['他不会开车。', 'Tā bú huì kāichē.', 'He can\'t drive.'],
      ['你明天能不能来？', 'Nǐ míngtiān néng bu néng lái?', 'Can you come tomorrow?'],
      ['她生病了，不能来上课。', 'Tā shēngbìng le, bù néng lái shàngkè.', 'She is ill and can\'t come to class.']
    ],
    mis: [['我能说汉语。(learned skill)', '我会说汉语。', 'For a learned skill, 会 is more natural.']],
    quiz: [
      ['"I can cook." (I know how)', ['我会做饭。', '我能做饭了。', '我可以会做饭。'], 'Skill = 会.'],
      ['我今天很忙，不___去。', ['能', '会', '想要'], 'Situation stops you = 不能.']
    ],
    cov: ['1.04'],
    tense: 'future',
    tip: '会 + verb can also talk about the future: 明天会很冷 = "It will be cold tomorrow".'
  }),
  L({
    id: '1-xiang-yao',
    cat: 'verbs',
    title: 'Want: 想 and 要',
    key: '想 / 要',
    sum: '想 = would like to. 要 = want to, going to (stronger).',
    exp: '想 + verb is a polite "would like to". 要 + verb is firmer, and often means a plan: 我要去北京 ("I\'m going to Beijing"). 要 + noun means "want": 我要一杯茶. For "don\'t want to", say 不想, because 不要 means "don\'t!"',
    pat: ['想 / 要 + Verb', '要 + Noun', '不想 + Verb (do not want to)'],
    ex: [
      ['我想买一些水果。', 'Wǒ xiǎng mǎi yìxiē shuǐguǒ.', 'I\'d like to buy some fruit.'],
      ['他们要去书店。', 'Tāmen yào qù shūdiàn.', 'They are going to the bookshop.'],
      ['我要一杯茶。', 'Wǒ yào yì bēi chá.', 'I\'d like a cup of tea.'],
      ['我不想吃米饭。', 'Wǒ bù xiǎng chī mǐfàn.', 'I don\'t want to eat rice.']
    ],
    mis: [['我不要去。(I don\'t want to go)', '我不想去。', '不要 is "don\'t"; use 不想 for "don\'t want to".']],
    quiz: [
      ['"I\'d like to drink coffee."', ['我想喝牛奶。', '我喝想牛奶。', '我想牛奶喝。'], '想 + verb + object.'],
      ['"I don\'t want to go."', ['我不想去。', '我不要去了吗。', '我没想去。'], '不想 = don\'t want to.']
    ],
    cov: ['1.05'],
    tense: 'future'
  }),
  L({
    id: '1-keyi',
    cat: 'verbs',
    title: '可以: may, can (permission)',
    key: '可以',
    sum: '可以 asks for or gives permission.',
    exp: '可以 + verb means "may" or "it is OK to". 可以吗？ at the end is a polite way to ask "Is that OK?". The negative 不可以 means "not allowed".',
    pat: ['可以 + Verb', '…，可以吗？', '不可以 + Verb'],
    ex: [
      ['我可以问一个问题吗？', 'Wǒ kěyǐ wèn yí gè wèntí ma?', 'May I ask a question?'],
      ['这儿不可以吃东西。', 'Zhèr bù kěyǐ chī dōngxi.', 'You can\'t eat here.'],
      ['我坐这儿，可以吗？', 'Wǒ zuò zhèr, kěyǐ ma?', 'Is it OK if I sit here?']
    ],
    quiz: [['"May I come in?" — which helper verb?', ['可以', '会', '想'], 'Permission = 可以.']],
    cov: ['1.06']
  }),
  L({
    id: '1-separable',
    cat: 'verbs',
    title: 'Split verbs: 睡觉, 上课, 说话, 看病',
    key: '睡觉',
    sum: 'Some two-character verbs split apart when you add 了, 过, time or a measure.',
    exp: 'Words like 睡觉, 上课, 说话 are really "verb + object" inside. They cannot take another object after them, and little words go in the middle: 睡了一个觉, 上了两节课. You will meet more of these at every level.',
    pat: ['Verb part + 了 / 一下 / number + Object part'],
    ex: [
      ['他去医院看病了。', 'Tā qù yīyuàn kànbìng le.', 'He went to the hospital to see a doctor.'],
      ['上课不要说话。', 'Shàngkè búyào shuōhuà.', 'Don\'t talk in class.'],
      ['我想睡一觉。', 'Wǒ xiǎng shuì yí jiào.', 'I want to have a sleep.']
    ],
    mis: [['我睡觉了八个小时。', '我睡了八个小时的觉。', 'Put 了 and the time inside: 睡了…觉.']],
    quiz: [['Which is correct?', ['我们上午上了两个小时课。', '我们上午上课了两个小时。', '我们上午两个小时上了课课。'], '上课 splits: 上了…课.']],
    cov: ['1.07']
  }),
  L({
    id: '1-yixia',
    cat: 'complements',
    title: 'Verb + 一下: "just a bit", "quickly"',
    key: '一下',
    sum: 'Add 一下 after a verb to make a request softer or to say "for a moment".',
    exp: '一下 after a verb means doing something briefly. It makes requests sound polite and relaxed: 请写一下你的名字. 请问一下 is a polite "excuse me, may I ask".',
    pat: ['Verb + 一下 (+ Object)'],
    ex: [
      ['休息一下吧。', 'Xiūxi yíxià ba.', 'Let\'s take a short break.'],
      ['请问一下，医院在哪儿？', 'Qǐngwèn yíxià, yīyuàn zài nǎr?', 'Excuse me, where is the hospital?'],
      ['我想看一下那件衣服。', 'Wǒ xiǎng kàn yíxià nà jiàn yīfu.', 'I\'d like to have a look at that piece of clothing.']
    ],
    quiz: [['"Please write your name."', ['请写一下你的名字。', '请一下写你的名字。', '请写你的名字一下。'], 'Verb + 一下 + object.']],
    cov: ['1.41']
  }),

  // ── Prepositions & linking ───────────────────────────────────────
  L({
    id: '1-he-dui',
    cat: 'prepositions',
    title: '和 (and, with) and 对 (to)',
    key: '和 / 对',
    sum: '和 joins nouns ("and") or means "with". 对 + person + 说 = "say to".',
    exp: '和 only joins nouns or noun phrases: 我和你. It does not join two sentences; for that, just use a comma. 和 + person before a verb means "with": 我和朋友去 ("I go with a friend"). 对 + person comes before the verb: 我对老师说 ("I said to the teacher").',
    pat: ['Noun + 和 + Noun', '和 + Person + Verb (with someone)', '对 + Person + 说'],
    ex: [
      ['我和姐姐都喜欢唱歌。', 'Wǒ hé jiějie dōu xǐhuan chàng gē.', 'My sister and I both like singing.'],
      ['我没和她去超市。', 'Wǒ méi hé tā qù chāoshì.', 'I didn\'t go to the supermarket with her.'],
      ['我对老师说"谢谢"。', 'Wǒ duì lǎoshī shuō "xièxie".', 'I said "thank you" to the teacher.']
    ],
    mis: [['我喜欢喝茶和他喜欢喝牛奶。', '我喜欢喝茶，他喜欢喝牛奶。', '和 joins nouns, not sentences.']],
    quiz: [
      ['"I\'m going to the cinema with my friend."', ['我和朋友去电影院。', '我去电影院和朋友。', '和我朋友去电影院去。'], '和 + person comes before the verb.'],
      ['他___我说："你好！"', ['对', '和是', '在'], '对 + person + 说.']
    ],
    cov: ['1.22', '1.23', '1.28']
  }),
  L({
    id: '1-serial-verbs',
    cat: 'special',
    title: 'Two verbs in a row: 去 + place + do',
    key: '去…看…',
    sum: 'Chinese chains verbs in time order: go somewhere, then do something.',
    exp: 'English says "I came to China to study". Chinese puts the actions in the order they happen, with no "to": 我来中国学汉语. The first verb can also show how you go: 坐飞机去 = "go by plane".',
    pat: ['来 / 去 + Place + Verb (purpose)', '坐 / 开 + Vehicle + 去 / 来 + Place (way)'],
    ex: [
      ['我来中国学汉语。', 'Wǒ lái Zhōngguó xué Hànyǔ.', 'I came to China to study Chinese.'],
      ['晚上我们去电影院看电影。', 'Wǎnshang wǒmen qù diànyǐngyuàn kàn diànyǐng.', 'Tonight we\'re going to the cinema to see a film.'],
      ['我坐飞机去上海。', 'Wǒ zuò fēijī qù Shànghǎi.', 'I\'m flying to Shanghai.'],
      ['爸爸开车去公司。', 'Bàba kāichē qù gōngsī.', 'Dad drives to the office.']
    ],
    mis: [['我去上海坐飞机。(by plane)', '我坐飞机去上海。', 'The way you travel comes first.']],
    quiz: [
      ['"I\'m going to the shop to buy fruit."', ['我去商店买水果。', '我买水果去商店。', '我去买商店水果。'], 'Go + place, then do.'],
      ['"He goes to school by taxi."', ['他坐出租车去学校。', '他去学校坐出租车。', '他坐去学校出租车。'], 'Way first: 坐…去….']
    ],
    cov: ['1.56', '1.57']
  }),
  L({
    id: '1-double-object',
    cat: 'special',
    title: 'Two objects: 给我一本书',
    key: '给我…',
    sum: 'With verbs like 给, 问, 教: person first, then the thing.',
    exp: 'Some verbs take two objects: the person who receives and the thing. The person always comes first: 老师给我一本书 ("The teacher gives me a book").',
    pat: ['Subject + Verb + Person + Thing'],
    ex: [
      ['老师给我一本书。', 'Lǎoshī gěi wǒ yì běn shū.', 'The teacher gives me a book.'],
      ['我问你一个问题。', 'Wǒ wèn nǐ yí gè wèntí.', 'Let me ask you a question.'],
      ['妈妈给我十块钱。', 'Māma gěi wǒ shí kuài qián.', 'Mum gives me ten yuan.']
    ],
    mis: [['他给一本书我。', '他给我一本书。', 'Person before thing.']],
    quiz: [['"Give me a cup of tea."', ['给我一杯茶。', '给一杯茶我。', '我给一杯茶。'], 'Verb + person + thing.']],
    cov: ['1.58']
  }),
  L({
    id: '1-no-connectors',
    cat: 'linking',
    title: 'Joining sentences with just a comma',
    key: '，',
    sum: 'Chinese often links two ideas with a comma and no "and / so / but".',
    exp: 'Where English needs "and", "so" or "but", spoken Chinese often just puts two clauses side by side. The meaning comes from context: 她生病了，不能上课 ("She is ill, so she can\'t come to class").',
    pat: ['Clause 1，Clause 2'],
    ex: [
      ['这是我哥哥，他学习中文。', 'Zhè shì wǒ gēge, tā xuéxí Zhōngwén.', 'This is my older brother; he studies Chinese.'],
      ['我有一个姐姐，没有妹妹。', 'Wǒ yǒu yí gè jiějie, méiyǒu mèimei.', 'I have an older sister but no younger sister.'],
      ['她今天生病了，不能来上课。', 'Tā jīntiān shēngbìng le, bù néng lái shàngkè.', 'She\'s ill today, so she can\'t come to class.']
    ],
    quiz: [['Which is the most natural?', ['我很忙，不能去。', '我很忙和不能去。', '我很忙，和我不能去。'], '和 does not join sentences; a comma does.']],
    cov: ['1.59']
  }),

  // ── Numbers, measure words, dates, money ─────────────────────────
  L({
    id: '1-numbers',
    cat: 'numbers',
    title: 'Numbers, and 二 vs 两',
    key: '两',
    sum: 'Use 两 before a measure word; use 二 when counting or in long numbers.',
    exp: 'Numbers are built logically: 十一 (10+1), 二十 (2×10), 二十五. 百 = hundred, 千 = thousand. A zero in the middle is read 零: 一百零六 = 106. Before a measure word, "two" is 两: 两个人, not 二个人. 半 = half.',
    pat: ['两 + Measure + Noun', '十 / 百 / 千 for 10 / 100 / 1,000', '…零… for a missing place'],
    ex: [
      ['我有两个妹妹。', 'Wǒ yǒu liǎng gè mèimei.', 'I have two younger sisters.'],
      ['一百零六', 'yìbǎi líng liù', '106'],
      ['两千三百五十', 'liǎngqiān sānbǎi wǔshí', '2,350'],
      ['九点半', 'jiǔ diǎn bàn', 'half past nine']
    ],
    mis: [['二个苹果', '两个苹果', 'Two + measure word = 两.']],
    quiz: [
      ['"two books"', ['两本书', '二本书', '二书'], '两 + measure word.'],
      ['How do you say 105?', ['一百零五', '一百五', '一零五'], 'Missing tens place = 零.']
    ],
    cov: ['1.11']
  }),
  L({
    id: '1-measure-words',
    cat: 'numbers',
    title: 'Measure words: 个, 本, 家, 口, 件, 只, 杯',
    key: '一本书',
    sum: 'Between a number (or 这/那) and a noun you need a measure word.',
    exp: 'English says "a cup of tea" but "a book". Chinese always needs a word in between: 一本书, 三个人. Each noun has its usual measure word. 个 is the general one. 本 books, 家 shops and companies, 口 family members, 件 clothes and matters, 只 some animals, 杯 cups of drinks.',
    pat: ['Number / 这 / 那 + Measure + Noun'],
    ex: [
      ['这本书是中文书。', 'Zhè běn shū shì Zhōngwén shū.', 'This book is a Chinese book.'],
      ['前边有一家书店。', 'Qiánbian yǒu yì jiā shūdiàn.', 'There\'s a bookshop ahead.'],
      ['我家有四口人。', 'Wǒ jiā yǒu sì kǒu rén.', 'There are four people in my family.'],
      ['喝杯茶吧。', 'Hē bēi chá ba.', 'Have a cup of tea.']
    ],
    mis: [['三书', '三本书', 'A number needs a measure word before the noun.']],
    quiz: [
      ['一___衣服', ['件', '本', '口'], 'Clothes use 件.'],
      ['两___朋友', ['个', '本', '杯'], 'People usually use 个.'],
      ['我想喝一___水。', ['杯', '件', '家'], 'Drinks in a cup use 杯.']
    ],
    cov: ['1.12', '1.13', '1.32']
  }),
  L({
    id: '1-money',
    cat: 'numbers',
    title: 'Prices: 块 and 钱',
    key: '二十块',
    sum: 'Say prices as number + 块 (+ 钱). 元 is the written form.',
    exp: 'In speech, the yuan is 块: 二十块钱. On price tags and in writing you see 元. To say "X yuan each", put the price first: 三块钱一个.',
    pat: ['Number + 块 (+ 钱)', 'Price + 一 + Measure (each)', '多少钱？'],
    ex: [
      ['这本书二十四块钱。', 'Zhè běn shū èrshísì kuài qián.', 'This book is 24 yuan.'],
      ['包子三块钱一个。', 'Bāozi sān kuài qián yí gè.', 'Buns are 3 yuan each.'],
      ['这些水果多少钱？', 'Zhèxiē shuǐguǒ duōshao qián?', 'How much is this fruit?']
    ],
    quiz: [['"5 yuan each"', ['五块钱一个', '一个五块的钱', '五个一块钱'], 'Price + 一 + measure.']],
    cov: ['1.67']
  }),
  L({
    id: '1-dates',
    cat: 'numbers',
    title: 'Dates and days: 年, 月, 号, 星期',
    key: '几月几号',
    sum: 'Big to small: year, month, day, weekday.',
    exp: 'Chinese dates go from the largest unit to the smallest: 2025年3月8号. Read the year digit by digit: 二〇二五年. Spoken Chinese uses 号 for the day, writing uses 日. Weekdays are 星期 + number: 星期一 (Monday) to 星期六, and 星期天 / 星期日 for Sunday. Ages use 岁.',
    pat: ['…年…月…号 / 日', '星期一 … 星期六, 星期天', 'Number + 岁'],
    ex: [
      ['今天几月几号？', 'Jīntiān jǐ yuè jǐ hào?', 'What\'s the date today?'],
      ['今天九月十五号，星期三。', 'Jīntiān jiǔ yuè shíwǔ hào, xīngqīsān.', 'Today is Wednesday, 15 September.'],
      ['她今年几岁？', 'Tā jīnnián jǐ suì?', 'How old is she this year?'],
      ['一年有十二个月。', 'Yì nián yǒu shí\'èr gè yuè.', 'A year has twelve months.']
    ],
    mis: [['星期七', '星期天 / 星期日', 'Sunday is 星期天 or 星期日.']],
    quiz: [
      ['"Monday"', ['星期一', '星期天', '一星期'], '星期 + 一.'],
      ['Right order for "5 May 2026"?', ['2026年5月5号', '5号5月2026年', '5月5号2026年'], 'Year → month → day.']
    ],
    cov: ['1.69', '1.14']
  }),
  L({
    id: '1-clock',
    cat: 'numbers',
    title: 'Telling the time: 点, 分, 半',
    key: '几点',
    sum: 'Hour + 点 + minutes + 分. Half past = 半.',
    exp: '两点 = 2 o\'clock (use 两, not 二). 七点零五 = 7:05. 九点二十(分) = 9:20. 十点半 = 10:30. Time words go before the verb: 我八点上课.',
    pat: ['Number + 点 (+ Number + 分)', '…点半 (half past)'],
    ex: [
      ['现在几点？', 'Xiànzài jǐ diǎn?', 'What time is it now?'],
      ['现在八点二十分。', 'Xiànzài bā diǎn èrshí fēn.', 'It\'s 8:20 now.'],
      ['我们十点半见。', 'Wǒmen shí diǎn bàn jiàn.', 'See you at 10:30.']
    ],
    quiz: [
      ['2:00 is…', ['两点', '二点', '二时'], 'Two o\'clock = 两点.'],
      ['"half past six"', ['六点半', '半六点', '六半点'], 'Hour + 点 + 半.']
    ],
    cov: ['1.70', '1.14']
  }),
  L({
    id: '1-ordinals',
    cat: 'words',
    title: '第 for "first, second", and 小 before names',
    key: '第一',
    sum: '第 + number = first, second, third…',
    exp: '第 turns a number into an order: 第一 (first), 第二 (second). Add a measure word before a noun: 第一本书. The prefix 小 before a surname is a friendly way to call a younger person: 小王, 小李.',
    pat: ['第 + Number (+ Measure + Noun)', '小 + Surname (friendly)'],
    ex: [
      ['今天我们学习第六课。', 'Jīntiān wǒmen xuéxí dì liù kè.', 'Today we study lesson six.'],
      ['第一本是我的，第二本是她的。', 'Dì yī běn shì wǒ de, dì èr běn shì tā de.', 'The first one is mine, the second is hers.'],
      ['小王去哪儿了？', 'Xiǎo Wáng qù nǎr le?', 'Where has Xiao Wang gone?']
    ],
    quiz: [['"the third day"', ['第三天', '三第天', '三天第'], '第 + number + noun.']],
    cov: ['1.68', '1.01']
  }),

  // ── Time and aspect ──────────────────────────────────────────────
  L({
    id: '1-le-done',
    cat: 'time',
    title: '了 after a verb: finished actions ("did")',
    key: '了',
    sum: 'Verb + 了 shows that an action happened and is complete.',
    exp: 'Chinese has no past tense. Instead, 了 right after a verb shows the action is done. It is very often followed by a number or a describer: 我买了三个苹果. Do not use it for habits in the past or with 没. A time word like 昨天 can show the past without 了.',
    pat: ['Subject + Verb + 了 + (Number + Measure) + Object', 'Subject + 没 + Verb (did not, no 了)'],
    ex: [
      ['我买了一些苹果。', 'Wǒ mǎile yìxiē píngguǒ.', 'I bought some apples.'],
      ['今天我们学了十个汉字。', 'Jīntiān wǒmen xuéle shí gè Hànzì.', 'Today we learned ten characters.'],
      ['你学了多少个汉字？', 'Nǐ xuéle duōshao gè Hànzì?', 'How many characters have you learned?'],
      ['我吃了两个包子。', 'Wǒ chīle liǎng gè bāozi.', 'I ate two steamed buns.']
    ],
    mis: [
      ['我没吃了饭。', '我没吃饭。', 'After 没, never use 了.'],
      ['我了吃饭。', '我吃了饭。', '了 goes after the verb, not before it.']
    ],
    quiz: [
      ['"I bought two books."', ['我买了两本书。', '我买两本书了了。', '我了买两本书。'], 'Verb + 了 + number + noun.'],
      ['"I didn\'t eat."', ['我没吃。', '我没吃了。', '我不吃了。'], '没 + verb, no 了.'],
      ['他昨天喝___三杯牛奶。', ['了', '过', '着'], 'A finished action with a number: 了.']
    ],
    cov: ['1.25', '1.62'],
    tense: 'past',
    tip: 'English "did" ≈ verb + 了. But "I didn\'t" is 没 + verb with no 了.'
  }),
  L({
    id: '1-le-change',
    cat: 'time',
    title: '了 at the end: something has changed',
    key: '…了',
    sum: 'Sentence + 了 shows a new situation: "now", "already", "any more".',
    exp: '了 at the end of a sentence says the situation is different from before: 下雨了 ("It\'s started raining"), 我饿了 ("I\'m hungry now"). With 不, it means "not any more": 我不去了 ("I\'m not going after all"). This is different from 了 after a verb.',
    pat: ['Sentence + 了 (new situation)', '不 + Verb + 了 (not any more)'],
    ex: [
      ['八点了，起床吧。', 'Bā diǎn le, qǐchuáng ba.', 'It\'s eight o\'clock (already). Get up.'],
      ['她病了，在家休息呢。', 'Tā bìng le, zài jiā xiūxi ne.', 'She\'s got ill and is resting at home.'],
      ['我不想喝了。', 'Wǒ bù xiǎng hē le.', 'I don\'t want to drink any more.'],
      ['天冷了。', 'Tiān lěng le.', 'It\'s getting cold.']
    ],
    quiz: [
      ['"I\'m not going any more."', ['我不去了。', '我没去了。', '我不了去。'], '不 + verb + 了 = not any more.'],
      ['"It\'s raining (now)."', ['下雨了。', '雨下了了。', '了下雨。'], 'New situation: sentence + 了.']
    ],
    cov: ['1.63', '1.26'],
    tense: 'change',
    tip: 'Close to English "now" or "has become": 他是老师了 = "He is a teacher now".'
  }),
  L({
    id: '1-zai-progressive',
    cat: 'time',
    title: '在 / 正在 + verb (+ 呢): "is doing" right now',
    key: '正在…呢',
    sum: 'Put 在 or 正在 before the verb for an action in progress.',
    exp: 'This is the Chinese "-ing". 在 + verb = "is doing". 正在 stresses "right at this moment". 呢 at the end makes it sound natural in speech, and 呢 alone can also show the action is ongoing. The same pattern works for the past: "He was eating when I came".',
    pat: ['Subject + 在 / 正在 + Verb (+ Object)', 'Subject + 在 / 正在 + Verb … + 呢', 'Subject + Verb … + 呢'],
    ex: [
      ['他们在做什么？', 'Tāmen zài zuò shénme?', 'What are they doing?'],
      ['同学们正在上课。', 'Tóngxuémen zhèngzài shàngkè.', 'The students are having class right now.'],
      ['王老师在打电话呢。', 'Wáng lǎoshī zài dǎ diànhuà ne.', 'Teacher Wang is on the phone.'],
      ['我没看电视，学习呢。', 'Wǒ méi kàn diànshì, xuéxí ne.', 'I\'m not watching TV, I\'m studying.']
    ],
    mis: [['我在吃饭了。', '我在吃饭呢。', 'Use 呢, not 了, with 在 for "is doing".']],
    quiz: [
      ['"I\'m reading a book."', ['我在看书呢。', '我看书在。', '我在看书了。'], '在 + verb (+ 呢).'],
      ['妈妈___做饭呢。', ['正在', '了', '过'], '正在 + verb = right now.']
    ],
    cov: ['1.17', '1.64', '1.65', '1.66', '1.26'],
    tense: 'progressive',
    tip: 'English "am / is / are + -ing" ≈ 在 + verb.'
  })
];
