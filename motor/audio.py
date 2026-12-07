import numpy as np, subprocess, wave, sys
SR=44100;DUR=44.76;N=int(DUR*SR)
VOICE="/mnt/user-data/uploads/38b4b5dc-ttsmaker_file_2026_12_5_11_44_28.mp3"
subprocess.run(["ffmpeg","-v","error","-y","-i",VOICE,"-ac","1","-ar",str(SR),"-f","wav","out/voice.wav"],check=True)
def rd(p):
    w=wave.open(p);d=np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float64)/32768;return d
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
voice=rd("out/voice.wav");L=len(voice)
N=max(N,L)
rng=np.random.default_rng(3)
def t_(d):return np.arange(int(d*SR))/SR
def put(buf,x,t0,g=1.0):
    i=int(t0*SR);j=min(len(buf),i+len(x))
    if i<len(buf):buf[i:j]+=x[:j-i]*g
def adsr(n,a,d,s,r):
    e=np.ones(n);a=int(a*SR);d=int(d*SR);r=int(r*SR)
    e[:a]=np.linspace(0,1,a,endpoint=False) if a>0 else 1
    e[a:a+d]=np.linspace(1,s,d) if d>0 else 1
    e[a+d:n-r]=s
    e[n-r:]=np.linspace(s,0,r) if r>0 else s
    return e
def lp(x,k):
    c=np.cumsum(np.insert(x,0,0));y=(c[k:]-c[:-k])/k;return np.concatenate([np.zeros(k-1),y])
def noise(d):return rng.standard_normal(int(d*SR))
def tone(f,d,kind='sin'):
    t=t_(d);
    if kind=='tri':return 2/np.pi*np.arcsin(np.sin(2*np.pi*f*t))
    return np.sin(2*np.pi*f*t)
def whoosh(d=.55):
    n=noise(d);x=lp(n,6)-lp(n,60);t=t_(d);e=np.sin(np.pi*np.clip(t/d,0,1))**2;return x*e/np.max(np.abs(x))*.8
def plink(f,d=.35):
    t=t_(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*9)*.7
def boom(d=.8):
    t=t_(d);f=90*np.exp(-t*4)+35;ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.exp(-t*4.2)+0.15*noise(d)*np.exp(-t*25)
def sweep(f0,f1,d):
    t=t_(d);f=f0*(f1/f0)**(t/d);ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.sin(np.pi*np.clip(t/d,0,1))**.7*.6
def buzz(d=.3):
    t=t_(d);return (np.sign(np.sin(2*np.pi*110*t))*.5+np.sign(np.sin(2*np.pi*117*t))*.3)*adsr(len(t),.01,.0,1,.08)*.5
def tick(d=.03):
    t=t_(d);return np.sin(2*np.pi*1800*t)*np.exp(-t*160)
def gong(d=1.6):
    t=t_(d);return (np.sin(2*np.pi*130*t)+.6*np.sin(2*np.pi*196*t)+.4*np.sin(2*np.pi*311*t))*np.exp(-t*2.2)*.6
def hiss(d,g=1):
    n=noise(d);x=n-lp(n,4);e=adsr(len(x),.05,.1,.7,d*.4*1.0 if d*.4<d else .1);return x*e*.35*g
def windn(d):
    n=noise(d);x=lp(n,40)-lp(n,300);t=t_(d);return x/np.max(np.abs(x))*np.sin(np.pi*t/d)**.6*.9
def chatter(d):
    t=t_(d);return np.sign(np.sin(2*np.pi*14*t))*0.0+tick(.02).repeat(1)[:0].sum()*0+ (noise(d)*((np.sin(2*np.pi*16*t)>0.6))*.5)
def leafsfx(d=.5):
    n=noise(d);x=lp(n,3)-lp(n,12);t=t_(d);return x*np.exp(-t*7)*2.5
def chalk(d=.5):
    n=noise(d);x=n-lp(n,2);t=t_(d);return x*(np.sin(2*np.pi*9*t)>0)*np.minimum(1,(d-t)/.1)*.6
def glitch(d):
    t=t_(d);x=np.sign(np.sin(2*np.pi*(200+400*(np.sin(2*np.pi*7*t)>0))*t))*.4+noise(d)*.3*(np.sin(2*np.pi*13*t)>.3);return x
def heart(d=.5):
    t=t_(d);return (np.sin(2*np.pi*55*t)*np.exp(-t*14)+.6*np.sin(2*np.pi*50*(t-.18))*np.exp(-np.clip(t-.18,0,None)*14)*(t>.18))
sfx=np.zeros(N)
for c in[2.9,6.42,8.28,12.4,14.94,19.45,23.68,35.12,41.38]:put(sfx,whoosh(),c-.18,.8)
put(sfx,boom(),.05,1.0);put(sfx,plink(1319),.6);put(sfx,noise(.4)*np.exp(-t_(.4)*8),1.65,.8);put(sfx,boom(.5),1.65,.5)
put(sfx,plink(988),3.5);put(sfx,plink(1319),5.0)
put(sfx,plink(1175),6.7)
for t in[10.8,11.15,11.5]:put(sfx,chalk(.3),t,.9)
put(sfx,buzz(.3),11.8,.5)
put(sfx,sweep(600,200,.9),13.2,.5)
for i,t in enumerate([15.4,15.95,16.5,18.3]):put(sfx,plink(1300-i*150),t)
put(sfx,plink(1047),20.0);put(sfx,sweep(800,150,.8),22.4,.6);put(sfx,boom(.4),22.6,.5)
put(sfx,plink(1568),24.3);put(sfx,glitch(2.4),27.8,.7);put(sfx,glitch(1.0),29.4,1.0)
for i in range(5):put(sfx,heart(),31.0+i*.85,1.0)
put(sfx,sweep(150,600,1.2),33.4,.4)
put(sfx,plink(1568,.9),35.2);put(sfx,plink(1976,.7),35.45,.7);put(sfx,plink(1319),37.6)
for i,t in enumerate([39.0,39.45,39.9]):put(sfx,plink(988+i*160),t)
put(sfx,plink(988),41.9);put(sfx,plink(1245),42.8);put(sfx,sweep(300,800,.9),43.3,.4)
# music
mus=np.zeros(N)
bpm=96;beat=60/bpm
chords=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]
mf=lambda m:440*2**((m-69)/12)
nb=int(DUR/beat)+4
for b in range(nb):
    t0=b*beat;ch=chords[(b//4)%4]
    if b%4==0:
        for m in ch:
            d=beat*4;pad=(tone(mf(m-12),d,'tri')+.5*tone(mf(m),d))*adsr(int(d*SR),.5,.3,.7,.7)*.35;put(mus,pad,t0)
    for h in range(2):
        m=ch[(b*2+h)%3]+12
        d=beat*.9;x=tone(mf(m),d,'tri')*np.exp(-t_(d)*4.5)*.55;put(mus,x,t0+h*beat/2)
    k=t_(.25);f=110*np.exp(-k*18)+45;kick=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*12)*.9
    if b%2==0:put(mus,kick,t0,.8)
    hh=noise(.05);hh=(hh-lp(hh,3))*np.exp(-t_(.05)*70)*.25;put(mus,hh,t0+beat/2)
mus=mus[:N]
fade=np.ones(N);fi=int(.6*SR);fo=int(1.8*SR);end=int(DUR*SR)
fade[:fi]=np.linspace(0,1,fi);fade[end-fo:end]=np.linspace(1,.6,fo);fade[end:]=0
mus*=fade
v=np.zeros(N);v[:L]=voice
# loudness refs
fr=SR//20;rms=np.array([np.sqrt(np.mean(v[i:i+fr]**2)) for i in range(0,N-fr,fr)])
act=rms>10**(-45/20);vr=np.sqrt(np.mean(rms[act]**2));vpk=np.max(np.abs(v))
def grms(x):
    r=np.array([np.sqrt(np.mean(x[i:i+fr]**2)) for i in range(0,len(x)-fr,fr)]);a=r>1e-4;return np.sqrt(np.mean(r[a]**2))
mus*=0.5*vr/grms(mus)
tt_=np.arange(N)/SR
env=np.where((tt_>30.9)&(tt_<35.1),0.2,1.0)
env=lp(env,int(.3*SR));mus*=env
sfx*=0.5*vr/grms(sfx)
pk=np.max(np.abs(sfx));
if pk>0.7*vpk:sfx*=0.7*vpk/pk
print('voice rms %.4f (%.1f dB)  music %.1f dB  sfx %.1f dB  sfxpk/voicepk %.2f'%(vr,20*np.log10(vr),20*np.log10(grms(mus)),20*np.log10(grms(sfx)),np.max(np.abs(sfx))/vpk))
mix=v+mus+sfx
wr("out/mix_raw.wav",mix)
