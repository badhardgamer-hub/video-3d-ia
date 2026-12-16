# Áudio do vídeo "E se os Manuscritos do Mar Morto nunca fossem encontrados?" — música + efeitos a -6 dB da voz, depois mixa.
# Uso: python3 mar_morto_audio.py voz.mp3 saida_dir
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
def vento(d,g=1.0):
    n=noise(d);x=lp(n,30)-lp(n,250);t=t_(d);return x/np.max(np.abs(x))*(.6+.4*np.sin(2*np.pi*t/3.1))*env(len(t),.3,.3)*g
def chuva(d):
    n=noise(d);x=n-lp(n,4);t=t_(d);return x/np.max(np.abs(x))*env(len(t),.2,.2)*.5
def mee(d=.55,f=420):
    t=t_(d);v=f*(1+.05*np.sign(np.sin(2*np.pi*13*t)))*(1-.12*t/d);ph=2*np.pi*np.cumsum(v)/SR;x=sum(np.sin(k*ph)/k**.8 for k in range(1,9))
    x*=(.65+.35*np.sin(2*np.pi*13*t))*env(len(t),.04,.12);return x/np.max(np.abs(x))*.7
def caco(d=.5):
    t=t_(d);x=sum(np.sin(2*np.pi*f*t)*np.exp(-t*(16+i*4)) for i,f in enumerate([1870,2630,3410,4370,5210]));n=noise(d);return x*.25+(n-lp(n,3))*np.exp(-t*28)*.8
def gota(d=.18):
    t=t_(d);f=700+900*t/d;return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*26)*.6
for c in[3.42,7.5,8.78,11.1,13.5,16.42,18.15,21.65,24.27,25.25,27.8,29.15,32.0,34.1,36.55,38.98,43.12,46.72,49.82]:put(sfx,whoosh(),c-.2,.6)
put(sfx,vento(11.1),0,.5);put(sfx,mee(),1.3,1.0);put(sfx,mee(.4,470),2.0,.8);put(sfx,mee(.5,450),8.1,.7)
for t in np.arange(2.0,3.3,.17):put(sfx,tick(),t,.6)
put(sfx,plink(988),4.2);put(sfx,plink(1319),4.9)
put(sfx,whoosh(1.0),9.5,.8)
put(sfx,caco(),11.26,1.5);put(sfx,boom(.7,120),11.26,.9)
for i,t in enumerate([11.6,11.75,11.95,12.2]):put(sfx,caco(.25),t,.6-.1*i)
put(sfx,plink(784,.8),13.7);put(sfx,plink(1175,.8),14.5,.8);put(sfx,plink(1568,.8),15.3,.7)
put(sfx,sweep(180,320,1.5),16.5,.8);put(sfx,heart(),16.6);put(sfx,heart(),17.3)
put(sfx,boom(.8),18.2,1.0)
for t in np.arange(19.3,21.6,.18):put(sfx,crunch(.08),t,.5)
put(sfx,mee(.35,470),20.5,.35)
put(sfx,chuva(6.1),21.65,.8);put(sfx,boom(1.8,60),21.7,1.2);put(sfx,rugido_agua(3.6),21.7,1.1);put(sfx,boom(1.4,55),23.2,1.0)
put(sfx,boom(2.2,70),25.5,1.4)
for i in range(14):put(sfx,boom(.35,150+20*(i%4)),25.6+i*.13,.7-.03*i)
for t in np.arange(27.9,32,.22):put(sfx,tick(),t,.9)
for t in[29.3,29.9,30.35,31.0,31.6]:put(sfx,gota(),t,1.0)
put(sfx,vento(2.2),32.0,.6)
for t in[32.4,33.0,33.6]:put(sfx,crunch(.1),t,.6)
put(sfx,sweep(140,260,.6),34.7,.7);put(sfx,whoosh(1.0),35.25,1.0);put(sfx,boom(1.4,60),35.45,1.1)
put(sfx,whoosh(2.0),36.8,.9);put(sfx,sweep(700,180,1.8),37.0,.4)
put(sfx,plink(659,.8),39.2);put(sfx,boom(.6,110),40.75,1.0)
for t in np.arange(43.2,46.6,.18):put(sfx,crunch(.08),t,.4)
put(sfx,mee(),44.35,1.2);put(sfx,mee(.4,480),45.4,.9)
put(sfx,plink(988),46.8);put(sfx,plink(1245),47.4);put(sfx,mee(.45,450),49.55,.7);put(sfx,plink(1568),49.95);put(sfx,sweep(300,900,.9),52.3,.4);put(sfx,vento(7.4),46.8,.35)
# música (tensa, mi frígio), mais rápida na perseguição
mus=np.zeros(N);mf=lambda m:440*2**((m-69)/12)
chords=[[52,56,59],[53,57,60],[52,56,59],[50,53,57]]
t0=0.0;b=0
while t0<DUR:
    bpm=126 if 18.15<=t0<27.8 else 100;beat=60/bpm;ch=chords[(b//4)%4]
    if b%4==0:
        for m in ch:
            d=beat*4;pad=(tone(mf(m-12),d,'tri')+.4*tone(mf(m),d))*env(int(d*SR),.3,.5)*.3;put(mus,pad,t0)
    for h in range(2):
        m=ch[(b*2+h)%3]+12;d=beat*.8;put(mus,tone(mf(m),d,'tri')*np.exp(-t_(d)*5)*.45,t0+h*beat/2)
    k=t_(.25);f=110*np.exp(-k*18)+45;kick=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k*12)*.9
    if b%2==0 or 18.15<=t0<27.8:put(mus,kick,t0,.8)
    hh=noise(.05);hh=(hh-lp(hh,3))*np.exp(-t_(.05)*70)*.25;put(mus,hh,t0+beat/2)
    t0+=beat;b+=1
mus=mus[:N]
v=voice.copy();fr=SR//20
rms=np.array([np.sqrt(np.mean(v[i:i+fr]**2)) for i in range(0,N-fr,fr)]);act=rms>10**(-45/20);vr=np.sqrt(np.mean(rms[act]**2));vpk=np.max(np.abs(v))
def grms(x):
    r=np.array([np.sqrt(np.mean(x[i:i+fr]**2)) for i in range(0,len(x)-fr,fr)]);a=r>1e-4;return np.sqrt(np.mean(r[a]**2))
mus*=0.5*vr/grms(mus)
tt=np.arange(N)/SR;e=np.where((tt>11.0)&(tt<12.6),.4,1.0);e=np.where((tt>34.9)&(tt<43.1),.55,e);e=lp(e,int(.3*SR));mus*=e
fi=int(.3*SR);mus[:fi]*=np.linspace(0,1,fi)
sfx*=0.5*vr/grms(sfx);pk=np.max(np.abs(sfx))
if pk>0.7*vpk:sfx*=0.7*vpk/pk
print('voz %.1f dB  música %.1f dB  efeitos %.1f dB  pico efeitos/voz %.2f'%(20*np.log10(vr),20*np.log10(grms(mus)),20*np.log10(grms(sfx)),np.max(np.abs(sfx))/vpk))
wr(OUT+"/mix_raw.wav",v+mus+sfx)
