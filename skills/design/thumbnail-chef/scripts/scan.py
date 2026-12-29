import subprocess,sys,numpy as np
v,s,n=sys.argv[1],float(sys.argv[2]),float(sys.argv[3])
w,h=1000,760
p=subprocess.Popen(['ffmpeg','-v','error','-hwaccel','videotoolbox','-ss',str(s),'-t',str(n),'-i',v,'-vf',f'fps=10,crop={w}:{h}:420:0,format=gray','-f','rawvideo','-'],stdout=subprocess.PIPE)
i=0
while True:
    b=p.stdout.read(w*h)
    if len(b)<w*h: break
    a=np.frombuffer(b,np.uint8).reshape(h,w).astype(np.float32)
    L=np.abs(4*a[1:-1,1:-1]-a[:-2,1:-1]-a[2:,1:-1]-a[1:-1,:-2]-a[1:-1,2:])
    print(f'{s+i/10:.1f},{np.minimum(L,40).mean():.3f}'); i+=1
