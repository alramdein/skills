"""Person-only cutout with Apple's Vision framework.
person.py film.mp4 START END CROP(w:h:x:y) out.mkv   -> grayscale matte, one frame per film frame"""
import io,subprocess,sys,time,numpy as np,objc,Vision,Quartz
from PIL import Image
from Foundation import NSData
film,s,e,crop,out=sys.argv[1:6];s,e=float(s),float(e);w,h=map(int,crop.split(":")[:2])
def person(im):
    f=io.BytesIO();im.save(f,"BMP");b=f.getvalue()
    r=Vision.VNGeneratePersonSegmentationRequest.alloc().initWithCompletionHandler_(None)
    r.setQualityLevel_(0);r.setOutputPixelFormat_(Quartz.kCVPixelFormatType_OneComponent8)
    k=Vision.VNImageRequestHandler.alloc().initWithData_options_(NSData.dataWithBytes_length_(b,len(b)),None)
    ok,err=k.performRequests_error_([r],None)
    if not ok: raise SystemExit(err)
    p=r.results()[0].pixelBuffer();Quartz.CVPixelBufferLockBaseAddress(p,1)
    W,H,R=Quartz.CVPixelBufferGetWidth(p),Quartz.CVPixelBufferGetHeight(p),Quartz.CVPixelBufferGetBytesPerRow(p)
    a=np.frombuffer(Quartz.CVPixelBufferGetBaseAddress(p).as_buffer(R*H),np.uint8).reshape(H,R)[:,:W].copy()
    Quartz.CVPixelBufferUnlockBaseAddress(p,1);return a
# Faint matte is always furniture, never hair.
LUT=(np.clip((np.arange(256)/255-.3)/.62,0,1)*255).astype(np.uint8)
d=subprocess.Popen(["ffmpeg","-v","error","-ss",str(s),"-i",film,"-t",str(round(e-s,3)),"-vf","crop="+crop,"-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
fps=subprocess.run(["ffprobe","-v","error","-select_streams","v","-show_entries","stream=r_frame_rate","-of","csv=p=0",film],capture_output=True,text=True).stdout.strip()
o=subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","gray","-s",f"{w}x{h}","-r",fps,"-i","-","-c:v","ffv1",out],stdin=subprocess.PIPE)
n=0;t=time.time()
while len(b:=d.stdout.read(w*h*3))==w*h*3:
    with objc.autorelease_pool():
        a=LUT[person(Image.frombuffer("RGB",(w,h),b))]
        o.stdin.write(Image.fromarray(a).resize((w,h),Image.LANCZOS).tobytes())
    n+=1
    if n%100==0: print(n,round(n/(time.time()-t),1),"fps",flush=True)
o.stdin.close();o.wait();print("done",n)
