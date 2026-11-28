# Mellow lo-fi groove: FM electric piano, round bass, soft drums. Pure numpy.
import numpy as np, wave, sys
SR=44100; DUR=float(sys.argv[1]); OUT=sys.argv[2]
BPM=82; beat=60/BPM; bar=4*beat
N=int(SR*DUR); L=np.zeros(N); R=np.zeros(N)
rng=np.random.default_rng(3)
def hz(m): return 440*2**((m-69)/12)
def put(sig,t,pan=0.5,g=1.0):
    s=int(t*SR); 
    if s>=N: return
    e=min(N,s+len(sig)); seg=sig[:e-s]*g
    L[s:e]+=seg*np.sqrt(1-pan); R[s:e]+=seg*np.sqrt(pan)
def onepole_lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR); y=np.empty_like(x); acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc; y[i]=acc
    return y
def epiano(m,dur=2.6,vel=1.0):
    f=hz(m); n=int(dur*SR); t=np.arange(n)/SR
    idx=1.6*np.exp(-t*6)+0.25                        # bright attack, mellow tail
    mod=np.sin(2*np.pi*f*t)*idx
    car=np.sin(2*np.pi*f*t+mod)
    tine=0.12*np.sin(2*np.pi*f*7.0*t)*np.exp(-t*18) # soft bell at the start
    env=np.minimum(t/0.004,1)*np.exp(-t*1.1)*np.clip((dur-t)/0.3,0,1)
    trem=1+0.12*np.sin(2*np.pi*4.2*t)
    return (car+tine)*env*trem*vel
def bass(m,dur):
    f=hz(m); n=int(dur*SR); t=np.arange(n)/SR
    x=np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*2*f*t)
    x=np.tanh(1.5*x)/1.2
    env=np.minimum(t/0.01,1)*np.exp(-t*1.6)*np.clip((dur-t)/0.06,0,1)
    return x*env
def kick():
    n=int(0.35*SR); t=np.arange(n)/SR
    f=45+70*np.exp(-t*30); ph=2*np.pi*np.cumsum(f)/SR
    return np.sin(ph)*np.exp(-t*9)*np.minimum(t/0.002,1)
NOISE=rng.standard_normal(int(0.3*SR))
SNARE=onepole_lp(NOISE.copy(),3500)
def snare():
    n=int(0.22*SR); t=np.arange(n)/SR
    body=0.4*np.sin(2*np.pi*190*t)*np.exp(-t*30)
    return (SNARE[:n]*np.exp(-t*20)*0.9+body)
HAT=NOISE-onepole_lp(NOISE.copy(),6000)
def hat(open_=False):
    n=int((0.12 if open_ else 0.04)*SR); t=np.arange(n)/SR
    return HAT[:n]*np.exp(-t*(25 if open_ else 90))
K,S=kick(),snare()
# Fmaj9 - Em7 - Dm9 - Cmaj9, warm mid voicings (MIDI)
chords=[[53,57,60,64,67],[52,55,59,62,67],[50,53,57,60,64],[48,55,59,62,64]]
roots=[41,40,38,36]
melody=[[None,(72,1.5),(69,0.5),(67,1)],[(64,2),None,(67,0.5),(69,0.5)],[(72,1),(74,1),(72,1),(69,1)],[(67,3),None,None,None]]
nbars=int(DUR/bar)+1
for b in range(nbars):
    t0=b*bar; ci=b%4; sect=(b//8)
    intro=b<4; outro=b>=nbars-4; brk=(b%16) in (14,15)
    drums=not intro and not outro and not brk
    # chords: on 1 and a lazy push before 3
    for j,m in enumerate(chords[ci]):
        put(epiano(m,2.4,0.55),t0+j*0.012,pan=0.35+0.07*j,g=0.33)
        put(epiano(m,1.6,0.35),t0+2.5*beat+j*0.012,pan=0.35+0.07*j,g=0.25)
    if not intro:
        put(bass(roots[ci],1.4*beat),t0,0.5,0.55)
        put(bass(roots[ci]+7 if ci%2 else roots[ci],1.0*beat),t0+2.5*beat,0.5,0.45)
        put(bass(roots[ci]+12,0.4*beat),t0+3.5*beat,0.5,0.3)
    if drums:
        put(K,t0,0.5,0.8); put(K,t0+2.5*beat,0.5,0.6)
        if b%2: put(K,t0+1.75*beat,0.5,0.35)
        put(S,t0+beat,0.55,0.32); put(S,t0+3*beat,0.55,0.32)
        for h in range(8):
            sw=0.09*beat if h%2 else 0      # swing
            put(hat(h==7 and b%4==3),t0+h*beat/2+sw,0.62,0.12 if h%2 else 0.17)
    # melody every other 8-bar section, never in the intro
    if sect%2==1 and not outro:
        tt=t0
        for ev in melody[ci]:
            if ev: put(epiano(ev[0]+0,ev[1]*beat+0.6,0.6),tt,0.6,0.28); tt+=ev[1]*beat
            else: tt+=beat
mix=np.stack([L,R],1)
# gentle tape-ish warmth: soft clip, master fade
mix=np.tanh(mix*1.2)
fade=np.minimum(np.arange(N)/SR/3,1)*np.clip((DUR-np.arange(N)/SR)/6,0,1)
mix*=fade[:,None]; mix/=np.abs(mix).max()*1.12
with wave.open(OUT,'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype('<i2').tobytes())
