# Records the comparison lines with open-source Kokoro (Chinese v1.1) on CPU.
import json, os, time
import soundfile as sf
import numpy as np
from kokoro import KModel, KPipeline

samples = json.load(open('tools/voice-compare/samples.json'))
REPO = 'hexgrad/Kokoro-82M-v1.1-zh'
model = KModel(repo_id=REPO).eval()
en = KPipeline(lang_code='a', repo_id=REPO, model=False)
pipe = KPipeline(lang_code='z', repo_id=REPO, model=model, en_callable=lambda t: next(en(t)).phonemes)
timings = {}
for name, voice in [('kokoro-female', 'zf_001'), ('kokoro-male', 'zm_010')]:
    os.makedirs(f'out/{name}', exist_ok=True)
    per = []
    for s in samples:
        t0 = time.time()
        parts = [r.audio.numpy() for r in pipe(s['text'], voice=voice, speed=1.0)]
        sf.write(f'out/{name}/{s["id"]}.wav', np.concatenate(parts), 24000)
        per.append(time.time() - t0)
    timings[name] = {'clips': len(per), 'compute_seconds': round(sum(per), 1), 'seconds_per_clip': round(sum(per) / len(per), 2)}
json.dump(timings, open('out/kokoro-timings.json', 'w'), indent=2)
