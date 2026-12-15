
import io,json,os,re,shutil,subprocess,time
from pathlib import Path
from PIL import Image,ImageStat
from playwright.sync_api import sync_playwright
SPECS=json.loads("{\"rayler\":{\"desktop\":\"https://www.rayler.ir/studio/image\",\"mobile\":\"https://www.rayler.ir/#rayler-workspace\",\"motion\":true,\"device\":\"width\",\"name\":\"Studio image feature and workspace\",\"publicCheck\":\"Rayler\"},\"torghabe-bazar\":{\"desktop\":\"https://www.torghabebazar.ir/shop\",\"mobile\":\"https://www.torghabebazar.ir/product/bath-soap/aloe-vera-soap-5880\",\"motion\":true,\"name\":\"Catalog and product purchase controls\",\"publicCheck\":\"\"},\"chapsense\":{\"desktop\":\"https://www.chapsense.ir/\",\"mobile\":\"https://www.chapsense.ir/#how-it-works\",\"motion\":true,\"name\":\"Print-order landing and QR walkthrough\",\"publicCheck\":\"\"},\"kerpino-mvp\":{\"desktop\":\"https://kerpino.vercel.app/\",\"mobile\":\"https://planner.kerpino.io/\",\"motion\":false,\"name\":\"Room-planning hero and public room form\",\"publicCheck\":\"\"},\"baroque\":{\"desktop\":\"https://baroquegp.vercel.app/projects/baroque10\",\"mobile\":\"https://baroquegp.vercel.app/projects/baroque10\",\"motion\":false,\"name\":\"Baroque 10 architectural project\",\"publicCheck\":\"\"},\"alirezas-portfolio\":{\"desktop\":\"https://www.alirezarefaei.com/works/commercial\",\"mobile\":\"https://www.alirezarefaei.com/works/commercial\",\"motion\":true,\"name\":\"Commercial photography gallery\",\"publicCheck\":\"\"},\"morph-architects\":{\"desktop\":\"https://morph-architects.com/project/cafe-morph#slide-2\",\"mobile\":\"https://morph-architects.com/project/cafe-morph#slide-2\",\"motion\":false,\"name\":\"Café Morph project photographs\",\"publicCheck\":\"\"},\"my-portfolio\":{\"desktop\":\"https://www.emjayi.ir/projects/torghabe-bazar#gallery-title\",\"mobile\":\"https://www.emjayi.ir/projects/torghabe-bazar#gallery-title\",\"motion\":true,\"name\":\"Case-study gallery and mobile bottom-navbar design\",\"publicCheck\":\"\"},\"takfazkala\":{\"desktop\":\"https://takfazkala.com/product-category/contactor/\",\"mobile\":\"https://takfazkala.com/product/chinet-miniature-series-nb1/\",\"motion\":true,\"name\":\"Contactor catalog and circuit breaker detail\",\"publicCheck\":\"\"},\"pooladsazeh\":{\"desktop\":\"https://poolad-sazeh.com/\",\"mobile\":\"https://poolad-sazeh.com/\",\"motion\":false,\"name\":\"Poolad’s live entrance and visual identity\",\"publicCheck\":\"\"}}")
slug=os.environ["PROJECT"]
spec=SPECS[slug]
out=Path("payload/public")
recipe={}
rejected={}

def ff(*args):
    return subprocess.run(["ffmpeg","-nostdin","-loglevel","error","-y",*args],check=True,timeout=75)

def wait_photos(page):
    page.evaluate("""() => Promise.race([Promise.allSettled([...document.images].filter(img=>{let r=img.getBoundingClientRect();return r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight}).map(img=>img.decode())),new Promise(r=>setTimeout(r,2500))])""")
    page.wait_for_timeout(450)

def photo_scroll(page,side):
    if slug=="my-portfolio":
        heading=page.locator("#gallery-title")
        heading.evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
        shot=page.locator("button").filter(has_text=re.compile("^$")).count()
        target=page.locator("button[aria-label='Show screenshot 7']")
        if target.is_visible(): target.click()
    elif slug=="baroque":
        page.evaluate("""() => {
          const main=document.querySelector('main')||document.body;
          const rail=[...main.querySelectorAll('*')].filter(e=>e instanceof HTMLElement&&e.scrollWidth>e.clientWidth+220&&e.clientWidth>innerWidth*.75).find(e=>['auto','scroll'].includes(getComputedStyle(e).overflowX));
          if(rail) rail.scrollLeft=Math.min(rail.scrollWidth-rail.clientWidth,innerWidth*1.12);
          window.scrollTo(0, Math.min(innerHeight*.63, Math.max(0,document.documentElement.scrollHeight-innerHeight)));
        }""")
    elif slug=="pooladsazeh":
        enter=page.get_by_text(re.compile(r"^\s*(enter|ورود)\s*$",re.I)).first
        if not enter.is_visible():
            enter.wait_for(timeout=8000)
        enter.click()
        page.wait_for_timeout(2400)
        menu=page.get_by_role("button",name=re.compile("menu|navigation|منو",re.I)).first
        if menu.is_visible(): menu.click()
    elif slug=="morph-architects":
        page.wait_for_timeout(1200)
    elif slug=="rayler" and side=="mobile":
        area=page.locator("#rayler-workspace")
        if area.count(): area.evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    elif slug=="chapsense" and side=="mobile":
        area=page.locator("#how-it-works")
        if area.count(): area.evaluate("el=>el.scrollIntoView({block:'start',behavior:'instant'})")
    elif slug=="alirezas-portfolio":
        images=page.locator("main img")
        if images.count()>=2: images.nth(1).evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")

def still(page,side,path):
    raw=page.screenshot(type="png",animations="allow",timeout=20000)
    img=Image.open(io.BytesIO(raw)).convert("RGB")
    levels=ImageStat.Stat(img.resize((90,120))).stddev
    if max(levels)<12: raise RuntimeError("The visible frame was nearly flat")
    live=page.evaluate("""() => [...document.images].filter(x=>{let r=x.getBoundingClientRect();return x.naturalWidth>50&&r.width>25&&r.height>25&&r.bottom>0&&r.top<innerHeight&&r.left<innerWidth&&r.right>0}).length""")
    if slug in {"torghabe-bazar","takfazkala","alirezas-portfolio","morph-architects","baroque","my-portfolio"} and live==0: raise RuntimeError("No design image loaded in the captured viewport")
    path.parent.mkdir(parents=True,exist_ok=True)
    img.save(path,"WEBP",quality=87,method=5)
    print("STILL",slug,side,page.url,img.size,live,path.stat().st_size,flush=True)

def interact(page,side):
    if slug=="my-portfolio":
        group=page.get_by_role("group",name="Choose screenshot")
        target=group.get_by_role("button",name="Show screenshot 4")
        target.click(timeout=5000)
        page.wait_for_timeout(1400)
        group.get_by_role("button",name="Show screenshot 7").click(timeout=5000)
        page.wait_for_timeout(3400)
        return
    # Each source was picked for its real content. Use its native scroll and a steady
    # easing pass to show the layout, instead of synthesizing a fake zoom over a still.
    start=page.evaluate("scrollY")
    available=page.evaluate("document.documentElement.scrollHeight-innerHeight")
    span=min(max(available-start,0),page.viewport_size["height"]*1.2)
    if span<100: raise RuntimeError("No native content to scroll beyond the still")
    page.evaluate("""([start,span])=>new Promise(resolve=>{
      let t=performance.now();
      function frame(now) {
        let f=Math.min(1,(now-t)/3900);
        const eased=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;
        window.scrollTo(0,start+span*eased);
        if(f<1)requestAnimationFrame(frame);else resolve();
      }
      requestAnimationFrame(frame);
    })""",[start,span])
    page.wait_for_timeout(1100)
    if abs(page.evaluate("scrollY")-start)<80: raise RuntimeError("Native scroll was intercepted")

with sync_playwright() as p:
    b=p.chromium.launch(headless=True,args=["--no-sandbox","--disable-dev-shm-usage"])
    for side in ("desktop","mobile"):
        portrait=side=="mobile"
        width,height=(400,800) if portrait else (1280,800)
        record=bool(spec["motion"])
        opts={"viewport":{"width":width,"height":height},"device_scale_factor":1,"locale":"en-US","color_scheme":"dark","reduced_motion":"no-preference","is_mobile":portrait,"has_touch":portrait}
        if portrait:
            opts["user_agent"]="Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/145.0.0.0 Mobile Safari/537.36"
        if record: opts["record_video_dir"]="/tmp/showcase-video";opts["record_video_size"]={"width":width,"height":height}
        ctx=b.new_context(**opts)
        started=time.monotonic()
        page=ctx.new_page()
        video=page.video
        motion_start=None
        try:
            res=page.goto(spec[side],wait_until="domcontentloaded",timeout=24000)
            if res is None or not res.ok: raise RuntimeError("Public page did not return HTTP 200")
            page.wait_for_timeout(3000)
            title=page.title().lower()
            if any(x in title for x in ("application error","just a moment","access denied","page not found","vercel authentication")):
                raise RuntimeError("Page showed an error or access screen")
            photo_scroll(page,side)
            wait_photos(page)
            path=out/"images"/"case-studies"/slug/f"showcase-{side}.webp"
            still(page,side,path)
            recipe[side]={"url":page.url,"width":width,"height":height,"path":str(path),"motion":False}
            if record:
                motion_start=max(0,time.monotonic()-started-.35)
                try:
                    interact(page,side)
                except Exception as e:
                    motion_start=None
                    print("RETAIN EXISTING MOTION",slug,side,str(e)[:140])
        except Exception as e:
            print("RETAIN EXISTING STILL",slug,side,str(e)[:180],flush=True)
            rejected[side]=str(e)[:180]
        finally: ctx.close()

        if motion_start is not None and side in recipe and video:
            try:
                raw=str(video.path())
                path=out/"video"/"projects"/(slug+("-mobile" if portrait else ""))
                path.parent.mkdir(parents=True,exist_ok=True)
                vf=f"scale={360 if portrait else 720}:-2:flags=lanczos,fps=25"
                ff("-ss",str(motion_start),"-i",raw,"-t","5.1","-an","-vf",vf,"-c:v","libx264","-pix_fmt","yuv420p","-crf","24","-maxrate","290k","-bufsize","430k","-movflags","+faststart",str(path)+".mp4")
                ff("-i",str(path)+".mp4","-an","-c:v","libvpx-vp9","-b:v","190k","-crf","32","-deadline","good","-cpu-used","5","-row-mt","1",str(path)+".webm")
                for ext in (".webm",".mp4"):
                    ff("-xerror","-i",str(path)+ext,"-f","null","-")
                    if not 10_000<Path(str(path)+ext).stat().st_size<800_000: raise RuntimeError("Invalid teaser file size")
                frame=Path(f"payload/check/{slug}-{side}.jpg")
                frame.parent.mkdir(parents=True,exist_ok=True)
                ff("-ss","2.5","-i",str(path)+".mp4","-frames:v","1","-q:v","4",str(frame))
                if max(ImageStat.Stat(Image.open(frame).convert("RGB").resize((70,90))).stddev)<11:
                    raise RuntimeError("Teaser frame is flat or blank")
                recipe[side]["motion"]=True
                print("REAL MOTION",slug,side,flush=True)
            except Exception as e:
                for ext in (".webm",".mp4"):
                    f=Path(str(path)+ext)
                    if f.exists(): f.unlink()
                print("RETAIN EXISTING MOTION",slug,side,str(e)[:140])
    b.close()
Path("payload").mkdir(exist_ok=True)
Path(f"payload/{slug}.json").write_text(json.dumps({"slug":slug,"captured":recipe,"retained":rejected},sort_keys=True),encoding="utf-8")
