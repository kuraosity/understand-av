"""Turns the three stage renders into the homepage pictures. Run: python3 art/stage.py FOLDER_WITH_RENDERS
Renders: scene.py view=home dx=0 lens=32 tz=3.0 res=1680x1232, with beams=0 (still), as is (show), and state=off ev=.2 (house)."""
import sys,os
from PIL import Image
D,OUT=sys.argv[1],os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','public')
for n in('show','still','house'):
    p=os.path.join(D,'home-%s.png'%n)
    if not os.path.exists(p):print('no',n);continue
    # The top strip is empty ceiling. Nothing on the stage is cropped.
    i=Image.open(p).convert('RGB').crop((0,56,1680,1232))
    i.save(os.path.join(OUT,'home-%s.webp'%n),quality=84,method=6)
    if n=='show':i.resize((900,630),Image.LANCZOS).save(os.path.join(OUT,'home-phone.webp'),quality=80,method=6)
    print(n)
