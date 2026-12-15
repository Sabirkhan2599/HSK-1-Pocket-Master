# Records the comparison lines with open-source CosyVoice models on CPU and times them.
import json, os, sys, time
sys.path.append('CosyVoice')
sys.path.append('CosyVoice/third_party/Matcha-TTS')
import soundfile as sf
from cosyvoice.cli.cosyvoice import AutoModel

samples = json.load(open('tools/voice-compare/samples.json'))
which = sys.argv[1]
timings = {}

def run(name, gen):
    os.makedirs(f'out/{name}', exist_ok=True)
    per = []
    audio_secs = 0.0
    for s in samples:
        t0 = time.time()
        try:
            chunks = [j['tts_speech'] for j in gen(s['text'])]
        except Exception as e:  # keep going, report it
            print(name, s['id'], 'failed', e)
            continue
        import torch
        wav = torch.cat(chunks, dim=1)
        sf.write(f'out/{name}/{s["id"]}.wav', wav.squeeze(0).numpy(), model.sample_rate)
        per.append(time.time() - t0)
        audio_secs += wav.shape[1] / model.sample_rate
        print(name, s['id'], f'{per[-1]:.1f}s')
    timings[name] = {'clips': len(per), 'compute_seconds': round(sum(per), 1), 'audio_seconds': round(audio_secs, 1),
                     'seconds_per_clip': round(sum(per) / max(1, len(per)), 2)}

PROMPT_WAV = 'CosyVoice/asset/zero_shot_prompt.wav'
PROMPT_TEXT = '希望你以后能够做的比我还好呦。'

if which == 'cosyvoice3':
    model = AutoModel(model_dir='models/Fun-CosyVoice3-0.5B')
    run('cosyvoice3', lambda t: model.inference_zero_shot(t, 'You are a helpful assistant.<|endofprompt|>' + PROMPT_TEXT, PROMPT_WAV, stream=False))
elif which == 'cosyvoice-sft':
    model = AutoModel(model_dir='models/CosyVoice-300M-SFT')
    print(model.list_available_spks())
    run('cosyvoice-sft-female', lambda t: model.inference_sft(t, '中文女', stream=False))
    run('cosyvoice-sft-male', lambda t: model.inference_sft(t, '中文男', stream=False))

json.dump(timings, open(f'out/{which}-timings.json', 'w'), indent=2)
