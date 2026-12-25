"""Builds the Excel downloads into public/. Run: python3 art/downloads/sheets.py, then recalculate each file so previews show totals."""
import os,datetime as dt
from openpyxl import Workbook
from openpyxl.styles import Font,PatternFill,Alignment,Border,Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule
from openpyxl.chart import BarChart,Reference
from openpyxl.chart.label import DataLabelList
from openpyxl.chart.shapes import GraphicalProperties
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','public')
S,D,B,F,P,K,G,L,W='0B5AE8','0843B3','7CCAFF','F1F7FF','C2E0FF','0F1B36','4A5A75','DAE5F3','FFFFFF'
RED,BLUSH,GREEN,MINT='B4401F','FDF0EC','0F1B36','F1F7FF'
font=lambda size=10,bold=False,color=K,italic=False:Font(name='Arial',size=size,bold=bold,color=color,italic=italic)
fill=lambda c:PatternFill('solid',start_color=c,end_color=c)
line=Side(style='thin',color=L);strong=Side(style='medium',color=S)
USD='$#,##0;($#,##0);"-"'
class Page:
    """One sheet: column A is a margin, the title sits on a blue band, and cells to fill in are light blue."""
    def __init__(s,wb,name,title,sub,widths,land=True,pages=1):
        ws=s.ws=wb.active if wb.active and wb.active.title=='Sheet' else wb.create_sheet()
        ws.title=name;ws.sheet_view.showGridLines=False;s.n=len(widths)
        ws.column_dimensions['A'].width=2.5
        for i,w in enumerate(widths):ws.column_dimensions[chr(66+i)].width=w
        for r,h in((1,8),(2,34),(3,22),(4,10)):ws.row_dimensions[r].height=h
        for r in(1,2,3):
            for c in range(1,s.n+3):ws.cell(r,c).fill=fill(S)
        ws.column_dimensions[chr(66+s.n)].width=2.5
        ws['B2']=title;ws['B2'].font=font(20,True,W);ws['B2'].alignment=Alignment(vertical='center')
        ws['B3']=sub;ws['B3'].font=font(10.5,False,W);ws['B3'].alignment=Alignment(vertical='top')
        ws.page_setup.orientation='landscape' if land else 'portrait';ws.page_setup.paperSize=1;ws.page_setup.fitToWidth=1;ws.page_setup.fitToHeight=pages
        ws.sheet_properties.pageSetUpPr.fitToPage=True;ws.sheet_properties.tabColor=S
        ws.page_margins.left=ws.page_margins.right=.4;ws.page_margins.top=.45;ws.page_margins.bottom=.6
        ws.oddFooter.left.text='understandav.com';ws.oddFooter.right.text='Page &P of &N';ws.oddFooter.left.size=ws.oddFooter.right.size=8
    def head(s,r,names,right=()):
        s.ws.row_dimensions[r].height=30
        for i,t in enumerate(names):
            c=s.ws.cell(r,2+i,t);c.font=font(10,True,W);c.fill=fill(D);c.alignment=Alignment(horizontal='right' if i in right else 'left',vertical='center',wrap_text=True,indent=1)
    def group(s,r,t):
        s.ws.row_dimensions[r].height=22
        for i in range(s.n):c=s.ws.cell(r,2+i);c.fill=fill(P);c.border=Border(bottom=line)
        c=s.ws.cell(r,2,t);c.font=font(10.5,True,D);c.alignment=Alignment(horizontal='left',vertical='center',indent=1)
    def row(s,r,vals,edit=(),fmt={},right=(),h=21,bold=False,wrap=()):
        s.ws.row_dimensions[r].height=h
        for i,v in enumerate(vals):
            c=s.ws.cell(r,2+i,v);e=i in edit
            c.font=font(10,bold,S if e else K);c.border=Border(bottom=line,left=line if e else None,right=line if e else None)
            if e:c.fill=fill(F)
            c.alignment=Alignment(horizontal='right' if i in right else 'left',vertical='center',wrap_text=i in wrap,indent=1)
            if i in fmt:c.number_format=fmt[i]
    def total(s,r,label,col,formula,fmt=USD,big=False,note=None):
        s.ws.row_dimensions[r].height=30 if big else 22
        for i in range(s.n):
            c=s.ws.cell(r,2+i);c.border=Border(top=strong if big else line,bottom=line)
            if big:c.fill=fill(F)
        c=s.ws.cell(r,2,label);c.font=font(13 if big else 10,True,S if big else K);c.alignment=Alignment(horizontal='left',vertical='center',indent=1)
        c=s.ws[col+str(r)];c.value=formula;c.number_format=fmt;c.font=font(13 if big else 10,True,S if big else K);c.alignment=Alignment(horizontal='right',vertical='center',indent=1)
        if note:n=s.ws.cell(r,note[0],note[1]);n.font=font(9,False,G);n.alignment=Alignment(vertical='center')
    def note(s,r,t,h=30,color=G):
        s.ws.merge_cells(start_row=r,start_column=2,end_row=r,end_column=1+s.n);c=s.ws.cell(r,2,t);c.font=font(9.5,False,color);c.alignment=Alignment(wrap_text=True,vertical='center');s.ws.row_dimensions[r].height=h
    def pair(s,r,c,label,v,fmt=None,span=1):
        a=s.ws.cell(r,c,label);a.font=font(9.5,True,G);a.alignment=Alignment(horizontal='left' if c==2 else 'right',vertical='center',indent=1)
        b=s.ws.cell(r,c+1,v);b.font=font(10.5,True,S);b.fill=fill(F);b.alignment=Alignment(horizontal='left',vertical='center')
        for i in range(span):s.ws.cell(r,c+1+i).border=Border(top=line,bottom=line,left=line if not i else None,right=line if i==span-1 else None);s.ws.cell(r,c+1+i).fill=fill(F)
        if span>1:s.ws.merge_cells(start_row=r,start_column=c+1,end_row=r,end_column=c+span)
        if fmt:b.number_format=fmt
        s.ws.row_dimensions[r].height=23
    def pick(s,area,options):
        v=DataValidation(type='list',formula1='"'+','.join(options)+'"',allow_blank=True);v.error='Pick one from the list.';s.ws.add_data_validation(v);v.add(area)
    def number(s,area,lo=0,hi=1e9,msg='Enter a number, zero or higher.'):
        v=DataValidation(type='decimal',operator='between',formula1=str(lo),formula2=str(hi),allow_blank=True);v.error=msg;s.ws.add_data_validation(v);v.add(area)
    def tint(s,area,formula,color=RED,bg=BLUSH):
        s.ws.conditional_formatting.add(area,FormulaRule(formula=[formula],font=Font(color=color,bold=True),fill=fill(bg)))
def save(wb,f,title):
    wb.properties.creator='Understand AV';wb.properties.title=title;wb.properties.lastModifiedBy='Understand AV'
    wb.save(os.path.join(OUT,f));print(f)
KEY='Light blue cells are yours to fill in. Everything else adds up by itself.'
FICTION='For education only. The figures are made up to show how the math works. They aren’t market rates or advice on what to spend.'

# ---- 1. Budget
wb=Workbook();p=Page(wb,'Budget','How an AV Budget Adds Up',KEY,[32,17,11,13,13,13,13,14,42]);ws=p.ws
p.pair(5,2,'Event','Sample conference',span=2);p.pair(5,5,'Date','Add the date',span=2);p.pair(5,8,'Attendees',250,'#,##0');ws['I5'].alignment=Alignment(horizontal='right',vertical='center',indent=1)
p.head(7,['Item','Unit','Quantity','Unit price','Planned','Quoted','Difference','Status','Scope, supplier, or question'],right=(2,3,4,5,6))
groups=[('Equipment',[('Main room','Package',1,3200,'Audio, video, and lighting for one day'),('Breakout rooms','Room',2,550,'One day each'),('Recording','Package',0,0,''),('Live stream','Package',0,0,''),('Captions and hearing assistance','Package',0,0,''),('Other equipment','Item',0,0,'')]),
 ('Labor',[('Crew','See the Crew tab',None,None,'Setup through teardown'),('Rehearsal, if quoted separately','Hour',0,0,'Leave at zero if the crew hours already cover it')]),
 ('Venue and Delivery',[('Venue services','Flat fee',1,600,'Confirm what this includes'),('Internet','Line',0,0,''),('Power','Connection',0,0,''),('Transport','Trip',2,150,'Delivery and return'),('Other charges','Item',0,0,'')])]
r=8;subs=[]
for name,items in groups:
    p.group(r,name);r+=1;a=r
    for it,u,q,c,n in items:
        crew=it=='Crew'
        p.row(r,[it,u,'=Crew!G17' if crew else q,'=IF(D%d>0,Crew!H17/D%d,0)'%(r,r) if crew else c,'=Crew!H17' if crew else '=D%d*E%d'%(r,r),None,'=IF(G%d="","",G%d-F%d)'%(r,r,r),'Estimate',n],edit=(0,5,7,8) if crew else (0,1,2,3,5,7,8),fmt={2:'#,##0.##;-#,##0.##;"-"',3:USD,4:USD,5:USD,6:'+$#,##0;-$#,##0;"-"'},right=(2,3,4,5,6),wrap=(8,))
        r+=1
    subs.append((name,a,r-1))
last=r-1
p.pick('I9:I%d'%last,['Estimate','Quoted','Approved','Not needed']);p.number('D9:E%d'%last);p.number('G9:G%d'%last)
p.tint('H9:H%d'%last,'AND(ISNUMBER(H9),H9>0)')
r+=1;SUB=r;p.total(r,'Subtotal','F','='+'+'.join('SUM(F%d:F%d)'%(a,b) for _,a,b in subs));ws['G%d'%r]='=SUM(G9:G%d)'%last;ws['G%d'%r].number_format=USD;ws['G%d'%r].font=font(10,True);ws['G%d'%r].alignment=Alignment(horizontal='right',vertical='center',indent=1)
def pct(r,label,v,base,why):
    p.total(r,label,'F','=%s*E%d'%(base,r),note=(10,why));c=ws['E%d'%r];c.value=v;c.number_format='0.0%';c.font=font(10,True,S);c.fill=fill(F);c.alignment=Alignment(horizontal='right',vertical='center',indent=1);c.border=Border(top=line,bottom=line,left=line,right=line)
pct(r+1,'Extra for changes',0,'F%d'%SUB,'Some planners add a cushion. It’s up to you.')
pct(r+2,'Tax and service charge',0,'F%d'%SUB,'These vary by place and supplier.')
p.total(r+3,'Total','F','=SUM(F%d:F%d)'%(SUB,SUB+2),big=True)
p.total(r+4,'Per attendee','F','=IF(I5>0,F%d/I5,0)'%(r+3),'$#,##0.00')
p.note(r+6,FICTION);ws.freeze_panes='C8';ws.print_title_rows='7:7'
c=Page(wb,'Crew','Crew Hours',"Count every person from load-in to load-out. The total feeds the Budget tab.",[28,11,13,13,14,13,15,38]);cs=c.ws
heads=['Role','People','Hours each','Hourly rate','Extra hours each','Total hours','Cost','Which rooms and times'];c.head(5,heads,right=(1,2,3,4,5,6))
crew=[('Sound operator',1,8,75,0,'Main room'),('Video operator',1,8,75,0,'Main room'),('Lighting operator',1,8,75,0,'Main room'),('Room technician',1,8,75,0,'Both breakout rooms')]+[('',None,None,None,None,'')]*7
for i,(a,b,h,q,x,n) in enumerate(crew):
    k=6+i;c.row(k,[a,b,h,q,x,'=C%d*(D%d+F%d)'%(k,k,k),'=C%d*(D%d*E%d+F%d*E%d*$E$19)'%(k,k,k,k,k),n],edit=(0,1,2,3,4,7),fmt={1:'0',2:'0.##',3:USD,4:'0.##;-0.##;"-"',5:'#,##0.##;-#,##0.##;"-"',6:USD},right=(1,2,3,4,5,6),wrap=(7,))
c.total(17,'All crew','G','=SUM(G6:G16)','#,##0.##',big=True);cs['H17']='=SUM(H6:H16)';cs['H17'].number_format=USD;cs['H17'].font=font(13,True,S);cs['H17'].alignment=Alignment(horizontal='right',vertical='center',indent=1)
c.row(19,['Extra hours are billed at',None,None,1.5,'times the hourly rate. Check your supplier’s terms.'],edit=(3,),fmt={3:'0.0#'},right=(3,));c.number('C6:F16')
c.note(21,'Ask whether there is a minimum call, when extra hours begin, and what the billing unit is. '+FICTION);cs.freeze_panes='C6'
w=Page(wb,'What If','What If?','Change something and watch the total move. The Budget tab stays as it is.',[44,15,14,16,56]);x=w.ws
w.head(5,['Change','Add or remove','Unit price','Effect','Why'],right=(1,2,3))
ex=[('Use one breakout room instead of two',-1,'=Budget!E10','Run the two workshops back to back in the same room'),('Two more hours for four crew members',8,75,'The longer program keeps everyone later')]+[('',None,None,'')]*6
for i,(a,q,u,n) in enumerate(ex):
    k=6+i;w.row(k,[a,q,u,'=C%d*D%d'%(k,k),n],edit=(0,1,2,4),fmt={1:'+#,##0.##;-#,##0.##;0',2:USD,3:'+$#,##0;-$#,##0;"-"'},right=(1,2,3),wrap=(4,),h=24)
w.total(15,'Subtotal now','E','=Budget!F%d'%SUB);w.total(16,'All changes','E','=SUM(E6:E13)','+$#,##0;-$#,##0;"-"');w.total(17,'Subtotal with changes','E','=E15+E16',big=True)
w.note(19,'In this example, using one room takes off $550, and the longer day adds $600. The total ends up $50 higher.');x.freeze_panes='B6'
s=Page(wb,'Summary','Where the Money Goes','This page fills itself in from the Budget tab.',[30,16,16,50],land=False);y=s.ws
s.head(5,['Category','Planned','Share'],right=(1,2))
for i,(n,a,b) in enumerate(subs):
    s.row(6+i,[n,'=SUM(Budget!F%d:F%d)'%(a,b),'=IF($C$9>0,C%d/$C$9,0)'%(6+i)],fmt={1:USD,2:'0%'},right=(1,2))
s.total(9,'Subtotal','C','=SUM(C6:C8)')
ch=BarChart();ch.type='bar';ch.style=10;ch.add_data(Reference(y,min_col=3,min_row=6,max_row=8));ch.set_categories(Reference(y,min_col=2,min_row=6,max_row=8));ch.legend=None;ch.title=None;ch.height=7;ch.width=19;ch.gapWidth=45;ch.roundedCorners=False
q=ch.series[0];q.graphicalProperties=GraphicalProperties(solidFill=S);q.dLbls=DataLabelList();q.dLbls.showVal=True;q.dLbls.showSerName=q.dLbls.showCatName=q.dLbls.showLegendKey=False
ch.x_axis.delete=False;ch.y_axis.delete=False;ch.x_axis.scaling.orientation='maxMin';ch.y_axis.crosses='max';ch.y_axis.majorGridlines=None;ch.y_axis.numFmt='$#,##0';ch.y_axis.number_format='$#,##0';y.add_chart(ch,'B12')
save(wb,'av-budget.xlsx','AV Budget Worksheet')

# ---- 2. Quote comparison
wb=Workbook();p=Page(wb,'Side by Side','Two Quotes, Side by Side',KEY,[38,14,15,14,15,14,15,42]);ws=p.ws
p.pair(5,2,'Event','Sample conference',span=2);p.pair(5,6,'Compared on','Add the date',span=2)
ws.row_dimensions[7].height=26
for i,n in enumerate(('Bid A','Bid B','Bid C')):
    a=3+i*2;ws.merge_cells(start_row=7,start_column=a,end_row=7,end_column=a+1);k=ws.cell(7,a,n);k.font=font(12,True,S);k.fill=fill(F);k.alignment=Alignment(horizontal='center',vertical='center')
    for j in(0,1):ws.cell(7,a+j).border=Border(top=line,bottom=line,left=line if not j else None,right=line if j else None);ws.cell(7,a+j).fill=fill(F)
ws['B7']='Type each supplier’s name';ws['B7'].font=font(9.5,True,G);ws['B7'].alignment=Alignment(vertical='center')
p.head(8,['Same job, line by line','Amount','Status','Amount','Status','Amount','Status','Question to ask'],right=(1,3,5))
rows=[('Quoted total',4800,'Included',5400,'Included','Which hours and rooms does this cover?'),('Early rehearsal',350,'Extra',0,'Included','Who is there, and from what time?'),('Breakout operator, equal hours',450,'Extra',0,'Included','Dedicated to one room, or shared?'),
 ('Venue internet',300,'Extra',300,'Extra','The venue bills this under either plan.'),('Recording, checked and delivered',0,'Not needed',0,'Not needed','Who checks the file, and who gets it?'),('Transport',0,'Included',0,'Included','Is there a second trip for pickup?'),('Teardown after a late finish',0,'Included',0,'Included','What does each extra hour cost?'),('Tax and service charge',0,'Pending',0,'Pending','Ask for a rate, not “plus tax.”')]+[('',None,'',None,'','')]*4
for i,(a,b,bs,q,qs,n) in enumerate(rows):
    p.row(9+i,[a,b,bs,q,qs,None,None,n],edit=range(8),fmt={1:USD,3:USD,5:USD},right=(1,3,5),wrap=(7,),h=24)
e=8+len(rows);
for col in 'DFH':p.pick('%s9:%s%d'%(col,col,e),['Included','Extra','Pending','Missing','Not needed']);p.tint('%s9:%s%d'%(col,col,e),'OR(%s9="Pending",%s9="Missing")'%(col,col))
for col in 'CEG':p.number('%s9:%s%d'%(col,col,e))
def tri(r,label,f,fmt,big=False):
    p.total(r,label,'C',f('C','D'),fmt,big)
    for a,b in(('E','F'),('G','H')):
        k=ws[a+str(r)];k.value=f(a,b);k.number_format=fmt;k.font=font(13 if big else 10,True,S if big else K);k.alignment=Alignment(horizontal='right',vertical='center',indent=1)
tri(e+2,'Comparable total',lambda a,b:'=IF(COUNT(%s9:%s%d)=0,"",SUM(%s9:%s%d))'%(a,a,e,a,a,e),USD,True)
T=e+2
tri(T+1,'More than the lowest',lambda a,b:'=IF(%s%d="","",%s%d-MIN($C$%d,$E$%d,$G$%d))'%(a,T,a,T,T,T,T),USD)
tri(T+2,'Lines still open',lambda a,b:'=IF(%s%d="","",COUNTIF(%s9:%s%d,"Pending")+COUNTIF(%s9:%s%d,"Missing"))'%(a,T,b,b,e,b,b,e),'0')
p.note(T+5,'In this example, Bid A looks $600 cheaper at first. Once both bids cover the same work, its total is $200 higher. That’s why totals only make sense next to what they include. A pending line isn’t zero. It’s a number nobody has given yet.');p.note(T+6,FICTION,20);ws.freeze_panes='C9'
h=Page(wb,'Hours','Compare the Hours','Two quotes can both say “two technicians” and still cover different days.',[24,11,12,12,14,4,11,12,12,14]);z=h.ws
for a,n in((3,'=\'Side by Side\'!C7'),(8,'=\'Side by Side\'!E7')):
    z.merge_cells(start_row=5,start_column=a,end_row=5,end_column=a+3);k=z.cell(5,a,n);k.font=font(12,True,S);k.alignment=Alignment(horizontal='center',vertical='center');z.row_dimensions[5].height=24
h.head(6,['Role','People','Start','Finish','Person-hours','','People','Start','Finish','Person-hours'],right=(1,2,3,4,6,7,8,9))
T0=lambda H,M=0:dt.time(H,M)
rows=[('Technicians',2,T0(8),T0(17),2,T0(7),T0(18))]+[('',)+(None,)*6]*9
for i,(a,b,c1,c2,q,d1,d2) in enumerate(rows):
    k=7+i;h.row(k,[a,b,c1,c2,'=IF(COUNT(C%d:E%d)=3,C%d*MOD(E%d-D%d,1)*24,0)'%(k,k,k,k,k),None,q,d1,d2,'=IF(COUNT(H%d:J%d)=3,H%d*MOD(J%d-I%d,1)*24,0)'%(k,k,k,k,k)],edit=(0,1,2,3,6,7,8),fmt={1:'0',2:'h:mm AM/PM',3:'h:mm AM/PM',4:'0.##;-0.##;"-"',6:'0',7:'h:mm AM/PM',8:'h:mm AM/PM',9:'0.##;-0.##;"-"'},right=(1,2,3,4,6,7,8,9))
h.total(18,'Total person-hours','F','=SUM(F7:F16)','0.##',big=True);k=z['K18'];k.value='=SUM(K7:K16)';k.number_format='0.##';k.font=font(13,True,S);k.alignment=Alignment(horizontal='right',vertical='center',indent=1)
h.note(20,'Hours are before breaks and billing rules. In this example, the same two technicians work four more hours in total under Bid B.');z.freeze_panes='C7'
save(wb,'av-quote-comparison.xlsx','Two AV Quotes, Side by Side')

# ---- 3. Run of show
wb=Workbook();p=Page(wb,'Run of Show','Run of Show','Set the first time and each length. Later times move on their own. '+KEY.split('. ')[0]+'.',[8,12,10,30,34,22,20,19,13,30,12,12]);ws=p.ws
p.pair(5,2,'Event','Sample conference',span=2);p.pair(5,6,'Show date','Add the date');p.pair(5,8,'Caller','Name',span=2);p.pair(5,11,'Revision','v1')
p.head(7,['Cue','Planned','Minutes','Trigger: what you see or hear','What happens','Sound','Screens','Lights','Owner','If it goes wrong','Actual start','Now expected'],right=(1,2,10,11))
cues=[('Q01',2,'Host is in position','Stand by for the opening','Check the host’s mic','Welcome slide loaded','House lights up','Stage lead','Hold the music and wait'),
 ('Q02',4,'Caller says “go”','Host walks on and welcomes everyone','Fade music, open host mic','Welcome slide','Stage up, house to half','Caller','Use the handheld at the lectern'),
 ('Q03',1,'Host says “let’s take a look”','Opening video plays','Video sound up, host mic muted','Opening video','Stage down','Graphics','Hold the slide. Host introduces the guest'),
 ('Q04',1,'Final logo appears','Back to the host','Host mic open','Welcome slide','Stage up','Graphics','Host continues without the slide'),
 ('Q05',37,'Host says the guest’s name','Keynote','Guest mic open, host mic muted','Keynote slides','Stage up','Stage lead','Swap to the spare mic'),
 ('Q06',2,'Final keynote line ends','Holding slide, recording stops','Host mic open','Holding slide','House to half','Caller','Keep the slide up until the stop is confirmed'),
 ('Q07',28,'Recording lead confirms the stop','Panel starts','Panel mics open','Panel slide','Stage up','Stage lead','Moderator fills while we fix it'),
 ('Q08',None,'Moderator thanks the panel','Break. Doors open','Fade music up, mute all mics','Break slide','House up','Caller','')]+[('',None,'','','','','','','')]*16
for i,(q,m,t,a,s1,v1,l1,o,f) in enumerate(cues):
    k=8+i;prev=k-1
    plan=dt.time(8,58) if i==0 else '=IF(OR(C%d="",D%d=""),"",C%d+D%d/1440)'%(prev,prev,prev,prev)
    now='=IF(C8="","",IF(L8<>"",L8,C8))' if i==0 else '=IF(L%d<>"",L%d,IF(OR(M%d="",D%d=""),"",M%d+D%d/1440))'%(k,k,prev,prev,prev,prev)
    p.row(k,[q,plan,m,t,a,s1,v1,l1,o,f,None,now],edit=(0,2,3,4,5,6,7,8,9,10) if i else (0,1,2,3,4,5,6,7,8,9,10),fmt={1:'h:mm AM/PM',2:'0.##',10:'h:mm AM/PM',11:'h:mm AM/PM'},right=(1,2,10,11),wrap=(3,4,5,6,7,8,9),h=34 if q else 24)
p.tint('M8:M31','AND(ISNUMBER(M8),ISNUMBER(C8),ROUND((M8-C8)*1440,0)>0)');p.number('D8:D31',0,1440,'Enter minutes.')
p.note(33,'On show day, type the actual start when a cue runs late. Every “Now expected” time after it moves too, and late times turn red. A new cue between Q02 and Q03 is Q02B, so nobody has to renumber.',32)
p.note(34,'The sequence is an example. For education only.',18);ws.freeze_panes='D8';ws.print_title_rows='7:7'
c=Page(wb,'People','Who’s Who','Print this and tape it at the desk.',[24,24,18,18,38],land=False);c.head(5,['Role','Name','Phone','Headset channel','Reports to, or decides'])
for i,a in enumerate(['Show caller','Stage lead','Sound','Graphics and video','Lighting','Recording and stream','Venue contact','Client contact','Catering contact','','','']):c.row(6+i,[a,'','','',''],edit=range(5),h=25)
c.note(19,'Name one person who can change the schedule during the show.',22)
k=Page(wb,'Crew Words','Words the Crew Uses','Agree on these before rehearsal. Everyone should mean the same thing.',[24,60,36],land=False);k.head(5,['The caller says','It means','You answer'])
for i,t in enumerate([('“Stand by video 12”','Get ready. Don’t press anything yet.','“Video standing by”'),('“Video 12, go”','Do it now. The word “go” is only for this.','Nothing. Just do it'),('“Hold”','Stop where you are and wait.','“Holding”'),('“Clear”','That cue is finished.','Nothing')]):k.row(6+i,t,h=28,wrap=(0,1,2))
save(wb,'av-run-of-show.xlsx','Run of Show')

# ---- 4. Power
wb=Workbook();p=Page(wb,'Equipment','Event Power Worksheet','List what plugs in and pick a circuit. '+KEY.split('. ')[0]+'.',[34,12,12,14,14,12,34]);ws=p.ws
p.head(5,['Equipment','Circuit','Quantity','Watts each','Total watts','Amps','Where it plugs in'],right=(2,3,4,5))
gear=[('Projector','B',1,600,'Back of the room'),('Show laptops','B',2,90,'Control desk'),('Video switcher','B',1,100,'Control desk'),('Powered speakers','A',2,350,'Both sides of the stage'),('Sound mixer','A',1,120,'Control desk'),('Wireless mic receivers','A',4,15,'Control desk'),('LED stage lights','C',8,150,'Front truss'),('Lighting controller','C',1,30,'Control desk'),('Coffee urn','D',1,1500,'Catering table')]+[('','',None,None,'')]*15
for i,(a,b,q,w1,n) in enumerate(gear):
    k=6+i;p.row(k,[a,b,q,w1,'=D%d*E%d'%(k,k),'=IF(OR(C%d="",F%d=0),0,F%d/IFERROR(INDEX(Circuits!$C$8:$C$15,MATCH(C%d,Circuits!$B$8:$B$15,0)),Circuits!$C$5))'%(k,k,k,k),n],edit=(0,1,2,3,6),fmt={2:'0;-0;"-"',3:'#,##0;-#,##0;"-"',4:'#,##0;-#,##0;"-"',5:'0.0;-0.0;"-"'},right=(2,3,4,5),wrap=(6,))
p.pick('C6:C29',list('ABCDEFGH'));p.number('D6:E29')
p.total(31,'Everything together','F','=SUM(F6:F29)','#,##0',big=True)
p.note(33,'Read the watts on each item’s label. If the label shows amps only, multiply amps by volts. The wattages here are examples.');ws.freeze_panes='C6'
c=Page(wb,'Circuits','How Full Is Each Circuit?','Fill in what the venue tells you. The Equipment tab does the rest.',[11,11,15,15,14,14,14,16,40]);z=c.ws
c.pair(5,2,'Usual volts',120,'0');z['C5'].alignment=Alignment(horizontal='right',vertical='center',indent=1);c.pair(5,5,'Plan to use',.8,'0%');z['F5'].alignment=Alignment(horizontal='right',vertical='center',indent=1);k=z['G5'];k.value='of each breaker for equipment that runs for hours';k.font=font(9.5,False,G);k.alignment=Alignment(horizontal='left',vertical='center',indent=1)
c.head(7,['Circuit','Volts','Breaker amps','Watts to plan','Watts used','Watts left','Share used','Status','What it feeds'],right=(1,2,3,4,5,6))
for i,(a,n) in enumerate(zip('ABCDEFGH',['Sound','Video','Stage lights','Catering. Keep it off every AV circuit','','','',''])):
    k=8+i;c.row(k,[a,'=$C$5',20 if n else None,'=C%d*D%d*$F$5'%(k,k),'=SUMIF(Equipment!$C$6:$C$29,B%d,Equipment!$F$6:$F$29)'%k,'=E%d-F%d'%(k,k),'=IF(E%d>0,F%d/E%d,0)'%(k,k,k),'=IF(AND(D%d="",F%d=0),"",IF(D%d="","Add breaker",IF(F%d>E%d,"Too much",IF(F%d>0.9*E%d,"Nearly full","OK"))))'%((k,)*7),n],edit=(1,2,8),fmt={1:'0',2:'0',3:'#,##0;-#,##0;"-"',4:'#,##0;-#,##0;"-"',5:'#,##0;-#,##0;"-"',6:'0%;-0%;"-"'},right=(1,2,3,4,5,6),wrap=(8,),h=25)
c.tint('I8:I15','OR(I8="Too much",I8="Add breaker")');c.tint('I8:I15','I8="Nearly full"',color=D,bg=P)
c.note(17,'Watts ÷ volts = amps. A 20-amp breaker at 120 volts tops out at 2,400 watts. At 80%, you plan for 1,920.',22)
c.note(18,'For planning conversations only. The venue’s engineer or a licensed electrician decides what can be connected and where. If a breaker trips, unplug something and call the venue.',32,RED);z.freeze_panes='C8'
save(wb,'av-power-worksheet.xlsx','Event Power Worksheet')
