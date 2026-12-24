"""Makes the pictures on the Downloads page from page one of each file. Run: python3 art/downloads/previews.py FOLDER_WITH_PDFS"""
import sys,os,glob,io,subprocess
from PIL import Image,ImageDraw,ImageFilter
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public')
for f in sorted(p for d in sys.argv[1:] for p in glob.glob(d+'/av-*.pdf')):
    p=Image.open(io.BytesIO(subprocess.run(['pdftoppm','-r','200','-f','1','-l','1','-png',f],capture_output=True,check=True).stdout)).convert('RGB');wide=p.width>p.height
    w=1500 if wide else 1180;p=p.resize((w,round(p.height*w/p.width)),Image.LANCZOS)
    o=Image.new('RGB',(1920,1080),'#eff7ff');x,y=(1920-w)//2,110
    s=Image.new('L',o.size,0);ImageDraw.Draw(s).rounded_rectangle((x,y+18,x+w,y+p.height+18),16,fill=52);o.paste(Image.new('RGB',o.size,'#0d4488'),(0,0),s.filter(ImageFilter.GaussianBlur(34)))
    m=Image.new('L',p.size,0);ImageDraw.Draw(m).rounded_rectangle((0,0,p.width-1,p.height+40),14,fill=255);o.paste(p,(x,y),m)
    n=os.path.basename(f)[:-4];o.resize((960,540),Image.LANCZOS).save(os.path.join(OUT,'file-'+n+'.webp'),quality=84,method=6);print(n)
