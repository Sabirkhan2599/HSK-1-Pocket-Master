#!/usr/bin/env python3
"""Builds src/data/stories.ts from the story texts in tools/stories/hsk*.txt.

What it does, for every sentence of every story:
  1. Splits the Chinese into words, using only HSK words at or below the
     story's level (plus the names listed for that story). Any character that
     is not covered stops the build, so a story can never use a word above
     its level.
  2. Writes the pinyin from the official word list, with the tone changes
     of 一 and 不 (yí ge, bú shì).
  3. Links every word to its id in the word list, so the app can open it.

Run from the repository root:
  bun tools/stories/dump_words.ts      # writes /tmp/hsk_words.json
  python3 tools/stories/build_stories.py

Text format (see hsk1.txt):
  @story <id>            start a story
  key: value             level, kind (short/long), title, titleEn, summary,
                         cover (one character), names (汉字=Pinyin, ...)
  ---                    the text starts
  中文。|| English.       one sentence per line; a blank line starts a paragraph
  ???                    questions start
  Question? | *right | wrong | wrong
  @end
Inside the Chinese, 得{děi} picks one reading of a word with several, and /
forces a word break.
"""
import json, re, sys, random, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
WORDS = json.load(open(os.environ.get('HSK_WORDS', '/tmp/hsk_words.json')))
PUNCT = {'，': ',', '。': '.', '！': '!', '？': '?', '：': ':', '；': ';', '、': ',',
         '“': '“', '”': '”', '…': '…', '（': '(', '）': ')', '—': '—', '《': '«', '》': '»'}
OPENING = {'“', '（', '《'}
NUMERALS = set('零一二三四五六七八九十百千万两第几')
TONE_MARKS = {'ā': 1, 'á': 2, 'ǎ': 3, 'à': 4, 'ē': 1, 'é': 2, 'ě': 3, 'è': 4, 'ī': 1, 'í': 2, 'ǐ': 3, 'ì': 4,
              'ō': 1, 'ó': 2, 'ǒ': 3, 'ò': 4, 'ū': 1, 'ú': 2, 'ǔ': 3, 'ù': 4, 'ǖ': 1, 'ǘ': 2, 'ǚ': 3, 'ǜ': 4}
# A word with two readings at the same level: the one used unless the text says otherwise.
PREFERRED = {'过': 'guo', '得': 'de', '地': 'de', '着': 'zhe', '还': 'hái', '只': 'zhǐ', '长': 'cháng',
             '花': None, '点': None, '会': None, '两': None, '啊': None, '等': None, '过去': None,
             '站': None, '干': None, '为': None, '种': None, '重': None, '空': None, '生': None}


def first_tone(py):
    for ch in py:
        if ch in TONE_MARKS:
            return TONE_MARKS[ch]
        if ch in ' ':
            break
    return 5


def entries_for(level):
    d = {}
    for w in WORDS:
        if w['l'] <= level:
            d.setdefault(w['h'], []).append(w)
    return d


def choose(cands, hint, word):
    if hint:
        m = [c for c in cands if c['p'].lower() == hint.lower()]
        if not m:
            raise ValueError(f'{word}{{{hint}}}: no such reading ({[c["p"] for c in cands]})')
        return m[0]
    if len(cands) == 1:
        return cands[0]
    pref = PREFERRED.get(word)
    if pref:
        m = [c for c in cands if c['p'] == pref]
        if m:
            return m[0]
    # same reading (e.g. 点 diǎn twice): take the lowest level
    return sorted(cands, key=lambda c: (c['l'], c['id']))[0]


MEASURE_BEFORE = set('一二三四五六七八九十两几这那哪每')


def segment(text, dic, names, where):
    """Forward maximum matching. Returns [(text, pinyin, id|None, level|None)]."""
    toks, i, errors = [], 0, []
    # pull out {hint} markers: map position -> hint for the word ending there
    clean, hints = '', {}
    j = 0
    while j < len(text):
        if text[j] == '{':
            k = text.index('}', j)
            hints[len(clean)] = text[j + 1:k]
            j = k + 1
        else:
            clean += text[j]
            j += 1
    breaks = set()
    plain = ''
    for ch_i, ch in enumerate(clean):
        if ch == '/':
            breaks.add(len(plain))
        else:
            # remap hint positions
            pass
        if ch != '/':
            plain += ch
    # rebuild hints relative to plain
    hints2, removed = {}, 0
    for ch_i, ch in enumerate(clean):
        if ch == '/':
            removed += 1
        if (ch_i + 1) in hints:
            hints2[ch_i + 1 - removed] = hints[ch_i + 1]
    text = plain
    while i < len(text):
        ch = text[i]
        if ch in PUNCT:
            toks.append((ch, PUNCT[ch], None, None)); i += 1; continue
        if ch == ' ':
            i += 1; continue
        found = None
        if text.startswith('玩儿', i) and '玩' in dic:
            e = dic['玩'][0]
            toks.append(('玩儿', e['p'] + 'r', e['id'], e['l'])); i += 2; continue
        for L in range(min(8, len(text) - i), 0, -1):
            piece = text[i:i + L]
            if any(b in breaks for b in range(i + 1, i + L)):
                continue
            if piece in names:
                found = (piece, names[piece], None, None); break
            if piece in dic:
                hint = hints2.get(i + L)
                if piece == '只' and not hint:
                    hint = 'zhī' if toks and toks[-1][0][-1] in MEASURE_BEFORE else 'zhǐ'
                    if not any(c['p'] == hint for c in dic[piece]):
                        errors.append(f'{where}: 只 ({hint}) is not an HSK word at this level (in {text})')
                        hint = None
                try:
                    e = choose(dic[piece], hint, piece)
                except ValueError as ex:
                    errors.append(f'{where}: {ex}'); e = dic[piece][0]
                found = (piece, e['p'], e['id'], e['l']); break
        if not found:
            errors.append(f'{where}: "{ch}" is not an HSK word at this level (in {text})')
            found = (ch, '?', None, None)
        toks.append(found)
        i += len(found[0])
    return toks, errors


def sandhi(toks):
    out = []
    for n, (t, p, wid, lv) in enumerate(toks):
        nxt = toks[n + 1] if n + 1 < len(toks) else None
        prv = toks[n - 1] if n > 0 else None
        if t == '不' and nxt and nxt[0] not in PUNCT and first_tone(nxt[1]) == 4:
            p = 'bú'
        if t == '一':
            if (prv and (prv[0][-1] in NUMERALS or prv[0] == '星期')) or not nxt or nxt[0] in PUNCT \
                    or nxt[0][0] in NUMERALS or (nxt[0] == '月' and not (prv and prv[0] == '个')):
                p = 'yī'
            else:
                p = 'yí' if first_tone(nxt[1]) in (4,) or nxt[0] == '个' else 'yì'
        out.append((t, p, wid, lv))
    return out


DIGITS = set('零一二三四五六七八九十百千')


def sentence_pinyin(toks):
    s, prev = '', None
    for t, p, wid, lv in toks:
        if t in PUNCT:
            if t in OPENING:
                s += (' ' if s else '') + p
            else:
                s += p
        else:
            # numbers are written as one word: èrshí'èr, sānshíwǔ
            joined = prev is not None and prev[0] not in PUNCT and set(prev[0]) <= DIGITS and set(t) <= DIGITS
            if joined:
                s += ("'" if p[0].lower() in 'aāáǎàeēéěèoōóǒò' else '') + p
            else:
                if s and not s.endswith(tuple('“(«')):
                    s += ' '
                s += p
        prev = (t, p)
    s = s.strip()
    # capital letter at the start and after . ! ? and an opening quote
    out, cap = [], True
    for ch in s:
        if cap and ch.isalpha():
            out.append(ch.upper()); cap = False
        else:
            out.append(ch)
        if ch in '.!?“…':
            cap = True
        elif ch.isalpha():
            cap = False
    return ''.join(out)


def parse(path):
    stories, cur, mode = [], None, None
    for ln, raw in enumerate(open(path, encoding='utf-8'), 1):
        line = raw.rstrip('\n')
        if line.startswith('#') and mode != 'text':
            continue
        if line.startswith('@story'):
            cur = {'id': line.split()[1], 'paras': [[]], 'qs': [], 'meta': {}}; mode = 'meta'; continue
        if line.strip() == '@end':
            stories.append(cur); cur = None; mode = None; continue
        if cur is None:
            continue
        if line.strip() == '---':
            mode = 'text'; continue
        if line.strip() == '???':
            mode = 'q'; continue
        if mode == 'meta' and ':' in line:
            k, v = line.split(':', 1); cur['meta'][k.strip()] = v.strip()
        elif mode == 'text':
            if not line.strip():
                if cur['paras'][-1]:
                    cur['paras'].append([])
            else:
                if '||' not in line or line.split('||')[1].strip() in ('', '...'):
                    sys.exit(f'{path}:{ln}: missing || between Chinese and English')
                zh, en = [x.strip() for x in line.split('||', 1)]
                cur['paras'][-1].append((zh, en, ln))
        elif mode == 'q' and line.strip():
            parts = [x.strip() for x in line.split('|')]
            cur['qs'].append(parts)
    return stories


def build(files):
    all_out, errors, report = [], [], []
    for path in files:
        for st in parse(path):
            m = st['meta']
            level = int(m['level'])
            dic = entries_for(level)
            names = {}
            for pair in filter(None, [x.strip() for x in m.get('names', '').split(',')]):
                h, p = pair.split('=')
                names[h.strip()] = p.strip()
            paras, used, chars = [], {}, 0
            for para in st['paras']:
                if not para:
                    continue
                sents = []
                for zh, en, ln in para:
                    toks, errs = segment(zh, dic, names, f'{os.path.basename(path)}:{ln} {st["id"]}')
                    errors += errs
                    toks = sandhi(toks)
                    clean = zh.replace('/', '')
                    clean = re.sub(r'\{[^}]*\}', '', clean)
                    chars += sum(1 for c in clean if '一' <= c <= '鿿')
                    for t, p, wid, lv in toks:
                        if wid:
                            used[wid] = used.get(wid, 0) + 1
                    report.append(f'{st["id"]}: ' + ' '.join(f'{t}' if wid is None else f'{t}' for t, p, wid, lv in toks if True).replace(' ', '/'))
                    # sentence pinyin is checked here but not shipped: the app shows each word's pinyin
                    report.append(f'    {sentence_pinyin(toks)}')
                    sents.append({'zh': clean, 'en': en,
                                  't': [[t, p, wid] if wid else ([t, p] if t not in PUNCT else [t]) for t, p, wid, lv in toks]})
                paras.append(sents)
            rnd = random.Random(st['id'])
            qs = []
            for parts in st['qs']:
                q, opts = parts[0], parts[1:]
                right = [o for o in opts if o.startswith('*')]
                if len(right) != 1:
                    errors.append(f'{st["id"]}: question needs exactly one *answer: {q}')
                    continue
                opts = [o.lstrip('*') for o in opts]
                ans = right[0][1:]
                rnd.shuffle(opts)
                qs.append({'q': q, 'options': opts, 'answer': opts.index(ans)})
            by_id = {w['id']: w for w in WORDS}
            key = [wid for wid, _ in sorted(used.items(), key=lambda kv: -kv[1]) if by_id[wid]['l'] == level]
            all_out.append({'id': st['id'], 'level': level, 'kind': m['kind'], 'title': m['title'],
                            'titleEn': m['titleEn'], 'summary': m['summary'], 'cover': m.get('cover', m['title'][0]),
                            'chars': chars, 'keyVocabIds': key[:12], 'paragraphs': paras, 'questions': qs})
    return all_out, errors, report


if __name__ == '__main__':
    here = os.path.dirname(os.path.abspath(__file__))
    files = sorted(os.path.join(here, f) for f in os.listdir(here) if re.match(r'hsk\d\.txt$', f))
    stories, errors, report = build(files)
    # words split with / and the sentence pinyin, for proofreading
    open('/tmp/stories_segmented.txt', 'w').write('\n'.join(report))
    if errors:
        print('\n'.join(errors)); sys.exit(1)
    for s in stories:
        print(f"{s['id']:<24} HSK{s['level']} {s['kind']:<5} {s['chars']:>4} chars  {len(s['questions'])} questions")
    body = json.dumps(stories, ensure_ascii=False, indent=None, separators=(',', ':'))
    # one story per line keeps git diffs readable
    body = body[1:-1].replace('},{"id"', '},\n  {"id"')
    ts = ("// Generated by tools/stories/build_stories.py from tools/stories/hsk*.txt.\n"
          "// Edit the .txt files and run the script again; do not edit this file by hand.\n"
          "import type { Story } from './storyTypes';\n\n"
          "export const STORIES: Story[] = [\n  " + body + "\n];\n")
    open(os.path.join(ROOT, 'src/data/stories.ts'), 'w', encoding='utf-8').write(ts)
