# Listens to every sample with a native Chinese speech recogniser (FunASR
# Paraformer, from Alibaba) and checks whether it hears the right characters.
import glob, json, os, re
from funasr import AutoModel

samples = {s['id']: s['text'] for s in json.load(open('tools/voice-compare/samples.json'))}
model = AutoModel(model='funasr/paraformer-zh', hub='hf', disable_update=True)

def clean(t):
    return re.sub(r'[^一-鿿]', '', t)

def cer(ref, hyp):
    d = list(range(len(hyp) + 1))
    for i, r in enumerate(ref, 1):
        prev, d[0] = d[0], i
        for j, h in enumerate(hyp, 1):
            prev, d[j] = d[j], min(d[j] + 1, d[j - 1] + 1, prev + (r != h))
    return d[len(hyp)] / max(1, len(ref))

out = {}
for voice_dir in sorted(glob.glob('tools/voice-compare/results/*/')):
    voice = os.path.basename(voice_dir.rstrip('/'))
    out[voice] = {}
    for f in sorted(glob.glob(voice_dir + '*.mp3')):
        sid = os.path.basename(f)[:-4]
        res = model.generate(input=f)
        hyp = clean(res[0]['text'].replace(' ', '')) if res else ''
        out[voice][sid] = {'heard': hyp, 'cer': round(cer(clean(samples[sid]), hyp), 3)}
        print(voice, sid, samples[sid], '->', hyp)
json.dump(out, open('tools/voice-compare/results/asr.json', 'w'), ensure_ascii=False, indent=1)
