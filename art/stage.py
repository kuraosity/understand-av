"""Turns the three stage renders into the homepage pictures. Run: python3 art/stage.py FOLDER_WITH_RENDERS
Renders: scene.py view=home dx=0 lens=32 tz=3.0 res=2400x1760, with beams=0 (still), as is (show), state=off ev=.2 (house), and beams=0 mask=1 (mask)."""
import sys,os
from PIL import Image
D,OUT=sys.argv[1],os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
for n in('show','still','house'):
    p=os.path.join(D,'home-%s.png'%n)
    if not os.path.exists(p):print('no',n);continue
    # The top strip is empty ceiling. Nothing on the stage is cropped.
    i=Image.open(p).convert('RGB').crop((0,80,2400,1760))
    # The moving show draws over the still at 1680 wide at most. The first picture also comes at 1280, for screens that don't need more.
    (i.resize((1680,1176),Image.LANCZOS) if n=='still' else i).save(os.path.join(OUT,'home-%s.webp'%n),quality=80,method=6)
    if n=='show':i.resize((1280,896),Image.LANCZOS).save(os.path.join(OUT,'home-show-1280.webp'),quality=82,method=6)
    if n!='house':i.resize((1080,756),Image.LANCZOS).save(os.path.join(OUT,'home-phone%s.webp'%('-still' if n=='still' else '')),quality=80,method=6)
    print(n)
m=os.path.join(D,'mask.png')
if os.path.exists(m):
    a=Image.open(m).convert('L').crop((740,728,1660,1084)).point(lambda v:0 if v<14 else v)
    w=Image.new('RGBA',a.size,(255,255,255,0));w.putalpha(a);w.save(os.path.join(OUT,'home-wall.webp'),lossless=True,quality=100,method=6);print('wall')
