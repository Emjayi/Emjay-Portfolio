"""Create the foreground-only star image and its browser hover points.
Pass a transparent portrait owned by the site operator; the input is not published.
"""
from pathlib import Path
import math
import random
import struct
import sys
from PIL import Image, ImageDraw, ImageFilter

out=Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
source=Image.open(sys.argv[1]).convert("RGBA")
# Frame this portrait around the head and shoulders, not the blank space above it.
w,h=source.size
crop_y=round(h*.092)
photo=source.crop((0,crop_y,w,crop_y+w)).resize((1008,1008),Image.Resampling.LANCZOS)
rgba=photo.load()
mask=photo.getchannel("A").point(lambda a: 255 if a>242 else 0,mode="L")
safe=mask.filter(ImageFilter.MinFilter(27)).load()
size=1008
scale=2
base=Image.new("RGBA",(size*scale,size*scale))
draw=ImageDraw.Draw(base)
rng=random.Random(1759)
flight=bytearray()
count=0
pitch=3.0
for row,y0 in enumerate(range(2,size-2,int(pitch))):
    for col,x0 in enumerate(range(2,size-2,int(pitch))):
        x=x0+(row%2)*.62+rng.uniform(-.58,.58)
        y=y0+rng.uniform(-.54,.54)
        ix,iy=int(x),int(y)
        r,g,b,a=rgba[ix,iy]
        if a<154:continue
        lum=(.2126*r+.7152*g+.0722*b)/255
        floor=19 if lum<.32 else 8
        glow=1+rng.uniform(-.13,.16)
        rgb=tuple(round(min(250, (floor+228*(v/255)**.86)*glow)) for v in (r,g,b))
        fade=max(0,min(1,(size-y)/103))**.85
        opacity=round(min(255, a * fade * rng.uniform(.86,1)))
        radius=rng.uniform(.93,1.30)+min(.25,lum*.36)
        if rng.random()<.012 and lum>.32:
            radius+=.29
        if opacity<11:continue
        count+=1
        draw.ellipse(((x-radius)*scale,(y-radius)*scale,(x+radius)*scale,(y+radius)*scale),fill=(*rgb,opacity))
        # Only points safely inside the silhouette react. The boundary stays clean.
        if safe[ix,iy] and (row+col*2)%7==0 and fade>.14:
            hover_rgb=tuple(min(255,round(v*1.17+24)) for v in rgb)
            flight.extend(struct.pack('<HHBBBB',round(x*64),round(y*64),*hover_rgb,round(215*fade)))
im=base.resize((size,size),Image.Resampling.LANCZOS)
# Lanczos can add a faint alpha halo. Keep even that inside the source silhouette.
im.putalpha(Image.composite(im.getchannel("A"),Image.new("L",im.size),mask.filter(ImageFilter.MaxFilter(3))))
im.save(out/"emjay-fine-stars.webp","WEBP",quality=87,method=6)
(out/"emjay-fine-stars.bin").write_bytes(flight)
preview=Image.new("RGBA",im.size,(9,9,13,255));preview.alpha_composite(im);preview.thumbnail((540,540))
preview.convert("RGB").save("/tmp/emjay-fine-stars-review.jpg",quality=90)
print(f"{count} visible stars; {len(flight)//8} hover stars")
