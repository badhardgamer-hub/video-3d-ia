# Áudio do vídeo "E se um meteoro de 1 km caísse no Atlântico?" — música + efeitos a -6 dB da voz, depois mixa.
# Uso: python3 meteoro_atlantico_audio.py voz.mp3 saida_dir
import numpy as np, subprocess, wave, sys, os
VOICE, OUT = sys.argv[1], sys.argv[2]
SR = 44100
subprocess.run(["ffmpeg","-v","error","-y","-i",VOICE,"-ac","1","-ar",str(SR),"-f","wav",OUT+"/voice.wav"],check=True)
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),dtype='<i2').astype(np.float64)/32768
def wr(p,x):
    w=wave.open(p,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(x,-1,1)*32767).astype('<i2').tobytes());w.close()
voice=rd(OUT+"/voice.wav");L=len(voice);N=L;DUR=N/SR
rng=np.random.default_rng(3)
def t_(d):return np.arange(int(d*SR))/SR
def put(buf,x,t0,g=1.0):
    i=int(t0*SR);j=min(len(buf),i+len(x))
    if 0<=i<len(buf):buf[i:j]+=x[:j-i]*g
def lp(x,k):
    c=np.cumsum(np.insert(x,0,0));y=(c[k:]-c[:-k])/k;return np.concatenate([np.zeros(k-1),y])
def noise(d):return rng.standard_normal(int(d*SR))
def tone(f,d,kind='sin'):
    t=t_(d)
    if kind=='tri':return 2/np.pi*np.arcsin(np.sin(2*np.pi*f*t))
    if kind=='saw':return 2*((f*t)%1)-1
    return np.sin(2*np.pi*f*t)
def env(n,a,r):
    e=np.ones(n);a=int(a*SR);r=int(r*SR)
    if a>0:e[:a]=np.linspace(0,1,a)
    if r>0:e[-r:]*=np.linspace(1,0,r)
    return e
def whoosh(d=.55):
    n=noise(d);x=lp(n,6)-lp(n,60);t=t_(d);e=np.sin(np.pi*np.clip(t/d,0,1))**2;return x*e/np.max(np.abs(x))*.8
def plink(f,d=.35):
    t=t_(d);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*2.01*t))*np.exp(-t*9)*.7
def boom(d=.8,f0=90):
    t=t_(d);f=f0*np.exp(-t*4)+35;ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.exp(-t*4.2)+0.15*noise(d)*np.exp(-t*25)
def sweep(f0,f1,d):
    t=t_(d);f=f0*(f1/f0)**(t/d);ph=2*np.pi*np.cumsum(f)/SR;return np.sin(ph)*np.sin(np.pi*np.clip(t/d,0,1))**.7*.6
def beep(d=.22):
    t=t_(d);return np.sign(np.sin(2*np.pi*880*t))*.35*env(len(t),.005,.03)
def tick(d=.03):
    t=t_(d);return np.sin(2*np.pi*2200*t)*np.exp(-t*160)
def heart(d=.5):
    t=t_(d);return (np.sin(2*np.pi*55*t)*np.exp(-t*14)+.6*np.sin(2*np.pi*50*(t-.18))*np.exp(-np.clip(t-.18,0,None)*14)*(t>.18))
def roar(d=1.4):
    t=t_(d);n=lp(noise(d),5)-lp(noise(d),80);f=170*np.exp(-t*.8)+60;ph=2*np.pi*np.cumsum(f)/SR
    x=np.tanh(3*(np.sin(ph)+.5*np.sin(2.03*ph)))*.5+n*2.2*(1+.6*np.sin(2*np.pi*28*t))
    e=np.minimum(1,t/.12)*np.exp(-np.clip(t-d*.55,0,None)*5);return x/np.max(np.abs(x))*e
def sniff(d=.16):
    n=noise(d);x=n-lp(n,3);t=t_(d);return x*np.sin(np.pi*t/d)**2*.5
def crunch(d=.12):
    n=noise(d);x=n-lp(n,2);t=t_(d);return x*np.exp(-t*30)*(np.sin(2*np.pi*60*t)>0)*.9
sfx=np.zeros(N)
def mar_amb(d,forca=1.0):
    n=noise(d);x=lp(n,40)-lp(n,400);t=t_(d);e=.55+.45*np.sin(2*np.pi*t/5.5)**2;return x/np.max(np.abs(x))*e*forca
def rugido_agua(d):
    n=noise(d);x=lp(n,12)-lp(n,300);t=t_(d);return x/np.max(np.abs(x))*np.minimum(1,t/1.0)
for c in[2.9,7.3,12.3,16.3,19.15,23.3,27.0,31.25,34.2,36.9,39.5,42.9,44.1,47.3]:put(sfx,whoosh(),c-.2,.7)
put(sfx,mar_amb(7.3),0,.5);put(sfx,mar_amb(4.2),19.15,.6)
put(sfx,plink(1319),1.4,.8);put(sfx,plink(988),3.8);put(sfx,plink(1319),4.6)
put(sfx,sweep(70,160,5.0),7.3,.8);put(sfx,whoosh(4.8),7.4,.9)
for t in[9.0,9.6,10.2,10.8,11.4,11.8,12.1]:put(sfx,beep(),t,.5)
put(sfx,boom(2.4,70),12.33,1.3);put(sfx,boom(1.2,140),12.35,.8);put(sfx,rugido_agua(3.5),12.6,.7)
for t in np.arange(16.4,19.0,.7):put(sfx,boom(.6,60),t,.6)
for t in[20.3,21.4,22.5]:put(sfx,whoosh(.8),t,.5)
put(sfx,plink(1568),22.4);put(sfx,plink(1976),22.6,.7)
put(sfx,heart(),23.4,1.0);put(sfx,rugido_agua(3.7),23.3,.8);put(sfx,sweep(120,60,1.4),25.6,.6)
put(sfx,boom(1.0),27.1,1.0);put(sfx,rugido_agua(4.2),27.0,1.0)
for t in np.arange(28.5,31.2,.3):put(sfx,tick(),t,.6)
put(sfx,rugido_agua(5.7),31.2,1.0);put(sfx,boom(1.4,50),35.4,1.0)
for t in np.arange(36.9,39.4,.62):put(sfx,heart(),t,1.0)
put(sfx,rugido_agua(3.4),39.5,.7);put(sfx,plink(1175),39.9,.8);put(sfx,sweep(600,300,.8),41.9,.4)
put(sfx,boom(1.6,60),42.95,1.2);put(sfx,rugido_agua(2.0),42.9,1.0)
put(sfx,mar_amb(7.1),44.1,.5)
put(sfx,plink(988),44.2);put(sfx,plink(1245),44.8);put(sfx,plink(1568),47.4);put(sfx,sweep(300,900,.9),49.6,.4)
# música (tensa, lá menor), mais rápida na perseguição
mus=np.zeros(N);mf=lambda m:440*2**((m-69)/12)
chords=[[57,60,64],[53,57,60],[50,53,57],[52,56,59]]
t0=0.0;b=0
while t0<DUR:
    bpm=126 if 27.0<=t0<44.1 else 100;beat=60/bpm;ch=chords[(b//4)%4]
    if b%4==0:
        for m in ch:
            d=beat*4;pad=(tone(mf(m-12),d,'tri')+.4*tone(mf(m),d))*env(int(d*SR),.3,.5)*.3;put(mus,pad,t0)
    for h in range(2):
        m=ch[(b*2+h)%3]+12;d=beat*.8;put(mus,tone(mf(m),d,'tri')*np.exp(-t_(d)*5)*.45,t0+h*beat/2)
    k=t_(.25);f=110*np.exp(-k*18)+45;kick=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*12)*.9
    if b%2==0 or 27.0<=t0<44.1:put(mus,kick,t0,.8)
    hh=noise(.05);hh=(hh-lp(hh,3))*np.exp(-t_(.05)*70)*.25;put(mus,hh,t0+beat/2)
    t0+=beat;b+=1
mus=mus[:N]
v=voice.copy();fr=SR//20
rms=np.array([np.sqrt(np.mean(v[i:i+fr]**2)) for i in range(0,N-fr,fr)]);act=rms>10**(-45/20);vr=np.sqrt(np.mean(rms[act]**2));vpk=np.max(np.abs(v))
def grms(x):
    r=np.array([np.sqrt(np.mean(x[i:i+fr]**2)) for i in range(0,len(x)-fr,fr)]);a=r>1e-4;return np.sqrt(np.mean(r[a]**2))
mus*=0.5*vr/grms(mus)
tt=np.arange(N)/SR;e=np.where((tt>12.3)&(tt<14.0),.4,1.0);e=np.where((tt>39.5)&(tt<42.8),.5,e);e=lp(e,int(.3*SR));mus*=e
fi=int(.3*SR);mus[:fi]*=np.linspace(0,1,fi)
sfx*=0.5*vr/grms(sfx);pk=np.max(np.abs(sfx))
if pk>0.7*vpk:sfx*=0.7*vpk/pk
print('voz %.1f dB  música %.1f dB  efeitos %.1f dB  pico efeitos/voz %.2f'%(20*np.log10(vr),20*np.log10(grms(mus)),20*np.log10(grms(sfx)),np.max(np.abs(sfx))/vpk))
wr(OUT+"/mix_raw.wav",v+mus+sfx)
