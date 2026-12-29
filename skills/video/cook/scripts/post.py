#!/usr/bin/env python3
"""Post a video to YouTube and Instagram through Upload-Post.
post.py check                  which accounts are connected, uploads left
post.py send  FILE.json        show what would be posted
post.py send  FILE.json --go   post it, or schedule it when "when" is set
post.py status ID              result of a post
post.py key                    save the API key you just copied, then check it
API key: macOS Keychain item "upload-post"."""
import sys,os,json,subprocess,hashlib,time
API=os.environ.get("UPLOAD_POST_API","https://api.upload-post.com")
def key():
    if "UPLOAD_POST_API" in os.environ: return "test"
    r=subprocess.run(["security","find-generic-password","-s","upload-post","-w"],capture_output=True,text=True)
    if r.returncode: sys.exit("No API key yet. Copy it, then run: post.py key")
    return r.stdout.strip()
def call(path,*args,head=(),limit=60):
    # The key goes in on stdin so it never shows in the process list.
    cfg="".join(f'header = "{h}"\n' for h in (f"Authorization: Apikey {key()}",*head))
    r=subprocess.run(["curl","-sS","-K","-","--max-time",str(limit),"-w","\n%{http_code}",*args,API+path],input=cfg,capture_output=True,text=True)
    if r.returncode: return 0,{"message":r.stderr.strip()}
    body,code=r.stdout.rsplit("\n",1)
    try: return int(code),json.loads(body)
    except ValueError: return int(code),{"message":body[:300]}
def save():
    # From the clipboard: the prompt of `security` cuts keys at 128 characters.
    k=subprocess.run(["pbpaste"],capture_output=True,text=True).stdout.strip()
    if len(k)<20 or not all(c.isalnum() or c in "-_.=" for c in k): sys.exit("The clipboard doesn't hold an API key. Copy the key and run this again.")
    subprocess.run(["security","-i"],input=f'add-generic-password -U -a upload-post -s upload-post -w "{k}"\n',capture_output=True,text=True)
    if key()!=k: sys.exit("The key did not save correctly.")
    subprocess.run(["pbcopy"],input="",text=True); print(f"Saved ({len(k)} characters), clipboard cleared.")
def accounts():
    c,d=call("/api/uploadposts/users")
    if c!=200: sys.exit(f"Could not read accounts ({c}): {d.get('message')}")
    out={}
    for p in d.get("profiles",[]):
        out[p["username"]]={k:[str(v[n]) for n in ("handle","username","display_name") if v.get(n)] for k,v in (p.get("social_accounts") or {}).items() if isinstance(v,dict)}
    return out
def show(d): print(json.dumps(d,indent=1,ensure_ascii=False))
def send(f,go):
    base=os.path.dirname(os.path.abspath(f)); p=json.load(open(f)); path=lambda n:os.path.join(base,n)
    for n in (p["video"],p["cover"]):
        if not os.path.isfile(path(n)): sys.exit("Missing file: "+path(n))
    print(f"{p['video']} -> {', '.join(p['to'])}, {p.get('when') or 'NOW'} {p.get('timezone','') if p.get('when') else ''}")
    if "youtube" in p["to"]: print(f" YouTube:   {p['youtube_title']} [{p.get('privacy','public')}]")
    if "instagram" in p["to"]: print(f" Instagram: {p['instagram_caption'].splitlines()[0]}")
    if not go: return print("Nothing sent. Add --go to post.")
    acc=accounts(); prof=p.get("profile") or (list(acc)[0] if len(acc)==1 else sys.exit(f"Set \"profile\" to one of {list(acc)}"))
    have=acc.get(prof,{}); print(" Accounts: ",have)
    miss=[x for x in p["to"] if x not in have]
    if miss: sys.exit(f"Not connected: {miss}. Nothing sent.")
    for x in p["to"]:
        want=p.get(x+"_account")
        if want and want.lower() not in [n.lstrip("@").lower() for n in have[x]]: sys.exit(f"{x} is connected to {have[x]}, expected {want}. Nothing sent.")
    txt={"user":prof,"title":p.get("youtube_title") or p["instagram_caption"],"youtube_title":p.get("youtube_title",""),"youtube_description":p.get("youtube_description",""),"instagram_description":p.get("instagram_caption",""),"media_type":"REELS","privacyStatus":p.get("privacy","public"),"selfDeclaredMadeForKids":"false","async_upload":"true"}
    if p.get("when"): txt|={"scheduled_date":p["when"],"timezone":p["timezone"]}
    a=[]
    for k,v in txt.items(): a+=["--form-string",f"{k}={v}"]
    for x in p["to"]: a+=["--form-string",f"platform[]={x}"]
    for x in p.get("tags",[]): a+=["--form-string",f"tags[]={x}"]
    kind="image/png" if p["cover"].lower().endswith(".png") else "image/jpeg"
    a+=["-F",f'video=@"{path(p["video"])}";type=video/mp4',"-F",f'thumbnail=@"{path(p["cover"])}";type={kind}',"-F",f'cover_image=@"{path(p["cover"])}";type={kind}']
    # Same file, time and places = same id, so running it twice can't post twice.
    h=hashlib.sha256(open(path(p["video"]),"rb").read()+json.dumps([p.get("when"),p["to"]]).encode()).hexdigest()[:32]
    c,d=call("/api/upload",*a,head=(f"Idempotency-Key: {h}",),limit=1200); print("HTTP",c); show(d)
    if c not in (200,202): sys.exit("Not accepted. Check `status` before trying again.")
    if p.get("when") and d.get("job_id"): return print("Scheduled. Check with: post.py status",d["job_id"])
    i=d.get("request_id")
    for _ in range(40):
        if not i: break
        time.sleep(0 if API.startswith("http://127") else 15); s=status(i)
        if s.get("status") in ("completed","failed","retryable"): return show(s)
    if i: print("Still processing. Check with: post.py status",i)
def status(i):
    for n in ("request_id","job_id"):
        c,d=call(f"/api/uploadposts/status?{n}={i}")
        if c!=404: break
    return d
a=sys.argv[1:]
if a[:1]==["key"]: save(); a=["check"]
if a[:1]==["check"]: show(accounts()); c,d=call("/api/uploadposts/me"); show(d)
elif a[:1]==["send"] and len(a)>1: send(a[1],"--go" in a)
elif a[:1]==["status"] and len(a)>1: show(status(a[1]))
else: print(__doc__)
