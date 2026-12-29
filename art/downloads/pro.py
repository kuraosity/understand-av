"""Builds the three downloads for working crews into public/: the channel list, the wireless sheet, and the troubleshooting checklist.
Run: python3 art/downloads/pro.py, then recalculate the Excel files so previews show their answers."""
import os
here=os.path.dirname(os.path.abspath(__file__))
exec(open(here+'/sheets.py').read().split('# ---- 1. Budget')[0])
# ---- Microphone and channel list
wb=Workbook();p=Page(wb,'Inputs','Microphone and Channel List','Everything that plugs into the mixer, in order. Light blue cells are yours to fill in.',[10,26,22,14,12,9,32],land=False);ws=p.ws
p.pair(5,2,'Event','Sample conference');p.pair(5,4,'Mixer','Name and location');p.pair(5,6,'Date','Add it')
p.head(7,['Channel','What it is','Mic or box','Stand','Box input','48 V','Notes'],right=(0,))
rows=[('Host','Headset, wireless','None','','No','Pack 1. Spare handheld at the desk'),('Guest speaker','Clip-on, wireless','None','','No','Pack 2. Fit it ten minutes early'),('Lectern','Gooseneck','Lectern',1,'Yes','Mute it when nobody is there'),('Panel 1','Handheld, wireless','Short table','','No',''),('Panel 2','Handheld, wireless','Short table','','No',''),('Audience questions','Handheld, wireless','Runner','','No','Open it only for questions'),('Laptop, left','DI box','None',2,'Check','Many DI boxes run on 48 V. Read the label'),('Laptop, right','DI box','None',3,'Check',''),('Video playback, left','Direct','None',4,'No',''),('Video playback, right','Direct','None',5,'No','')]
for i in range(32):
    r=rows[i] if i<len(rows) else ('','','','','','');p.row(8+i,[i+1,*r],edit=range(1,7),right=(0,),wrap=(6,),h=22)
p.pick('G8:G39',['Yes','No','Check']);p.note(41,'48 V, or phantom power, is needed by many condenser mics and some DI boxes. Turn the channel down before you switch it on or off. The names here are examples.',30);ws.freeze_panes='D8';ws.print_title_rows='7:7'
o=Page(wb,'Outputs','Where the Sound Goes','One line for every place the mixer sends sound.',[12,30,34,22,40]);o.head(5,['Output','Where it goes','What’s in it','Stage box output','Notes'])
for i in range(16):
    r=[('Main left','Left speakers','Everything the room should hear',1,''),('Main right','Right speakers','Everything the room should hear',2,''),('Mix 1','Stage monitor','Host and laptop',3,'Keep the lectern mic out of it'),('Mix 2','Video call','Everything except the remote guest','','So they don’t hear their own echo'),('Mix 3','Recording','All voices, before the room’s volume','','Check it on headphones')][i:i+1] or [('','','','','')];o.row(6+i,r[0],edit=range(5),wrap=(2,4),h=24)
o.note(23,'Say it out loud with someone at the other end: “Main left, output 1.” It finds a swapped cable in seconds.',24)
save(wb,'av-channel-list.xlsx','Microphone and Channel List')
# ---- Wireless channel sheet. 24 rows: each gets its nearest neighbour, and a check against the extra signals the others make.
n=24;a,z=8,7+n
wb=Workbook();p=Page(wb,'Channels','Wireless Channel Sheet','Every wireless mic, earpiece, and headset in one place. Light blue cells are yours to fill in.',[7,26,20,15,14,16,20,30]);ws=p.ws
p.pair(5,2,'Event','Sample');p.pair(5,4,'Smallest gap, MHz',.35,'0.00');p.pair(5,6,'Date','Add it')
p.head(7,['No.','Who has it','What it is','Channel, MHz','US TV channel','Nearest, MHz','Check','Notes'],right=(0,3,4,5))
demo=[('Host','Headset',518.0,'On air'),('Guest speaker','Clip-on',519.4,'On air'),('Lectern spare','Handheld',520.8,'Clashes with 1 and 2. Try 521.700'),('Audience 1','Handheld',525.1,''),('Audience 2','Handheld',526.5,''),('Stage manager','Earpiece',541.2,'')]
E="Extras!$C$6:$Z$29";R="$E$%d:$E$%d"%(a,z)
for i in range(n):
    k=a+i;d=demo[i] if i<len(demo) else ('','',None,'')
    near='=IF(OR(E%d="",COUNT(%s)<2),"",MIN(IF(COUNTIF(%s,"<"&E%d)>0,E%d-LARGE(%s,COUNTIF(%s,">="&E%d)+1),9999),IF(COUNTIF(%s,E%d)>1,0,9999),IF(COUNTIF(%s,">"&E%d)>0,SMALL(%s,COUNTIF(%s,"<="&E%d)+1)-E%d,9999)))'%(k,R,R,k,k,R,R,k,R,k,R,k,R,R,k,k)
    chk='=IF(E%d="","",IF(G%d="","OK",IF(ROUND(G%d,3)<$E$5,"Too close",IF(COUNTIFS(%s,">"&(E%d-0.25),%s,"<"&(E%d+0.25))>0,"Extra signal","OK"))))'%(k,k,k,E,k,E,k)
    p.row(k,[i+1,d[0],d[1],d[2],'=IF(E%d="","",IF(AND(E%d>=470,E%d<608),INT((E%d-470)/6)+14,"None"))'%(k,k,k,k),near,chk,d[3]],edit=(1,2,3,7),fmt={3:'0.000',5:'0.000'},right=(0,3,4,5),h=22)
p.pick('D%d:D%d'%(a,z),['Handheld','Headset','Clip-on','Earpiece','Crew headset','Other']);p.number('E%d:E%d'%(a,z),30,8000,'Enter the channel in megahertz, such as 518.000.')
p.tint('H%d:H%d'%(a,z),'OR(H%d="Too close",H%d="Extra signal")'%(a,a))
p.note(z+2,'“Extra signal” means two of the others make a new signal within 0.25 MHz of this one. It checks the two strongest extras from each pair. For more than about ten, or for any important show, use your maker’s software and scan the room.',34)
p.note(z+3,'Check which channels are open and legal where you are. The channels here are examples, not a plan for your venue.',20,RED);ws.freeze_panes='D8';ws.print_title_rows='7:7'
x=Page(wb,'Extras','Extra Signals','Nothing to fill in here. Each cell is twice the channel on the left, minus the channel at the top.',[7]);w=x.ws
for i in range(n):
    from openpyxl.utils import get_column_letter as L2
    h=w.cell(5,3+i,'=IF(Channels!$E$%d="","",Channels!$E$%d)'%(a+i,a+i));v=w.cell(6+i,2,'=IF(Channels!$E$%d="","",Channels!$E$%d)'%(a+i,a+i))
    for c in(h,v):c.font=font(8,True,W);c.fill=fill(D);c.number_format='0.000'
    w.column_dimensions[L2(3+i)].width=9
    for j in range(n):
        c=w.cell(6+i,3+j,'' if i==j else '=IF(OR($B%d="",%s$5=""),"",2*$B%d-%s$5)'%(6+i,L2(3+j),6+i,L2(3+j)));c.font=font(8,False,G);c.number_format='0.000';c.border=Border(bottom=line)
save(wb,'av-wireless-sheet.xlsx','Wireless Channel Sheet')
# ---- Troubleshooting checklist
exec(open(here+'/sheets_pdf.py').read().split('# ---- Conference checklist')[0])
d=Doc('av-troubleshooting.pdf','AV Troubleshooting Checklist','A two-page guide to finding a fault fast');d.band('AV Troubleshooting Checklist','Keep one at every desk. Work from the top, and change one thing at a time.')
y=d.y-32;d.label('Event','Event',40,y,190);d.label('Room','Room',240,y,130);d.label('Your name','Your name',380,y,192)
y-=30;d.head(40,y,'First, Keep the Show Going');d.c.setStrokeColor(L);d.c.line(40,y-6,572,y-6)
y=d.checks(40,y-15,532,['If anyone could get hurt, stop and call for help','Tell the caller what’s wrong in one sentence','Switch to the backup if you have one. Fix the broken part afterward'],'First')-14
d.head(40,y,'Then, Find It');d.c.setStrokeColor(L);d.c.line(40,y-6,572,y-6)
y=d.checks(40,y-15,532,['Is it on, plugged in, and turned up? Look for the lights','What changed last? Put it back and test again','Is it one thing or everything? If it’s everything, look at the part they share','Test near the middle of the chain. Good there? The fault is further along','Swap one part for one you know works. Change nothing else','When it works again, test it twice, then label the bad part'],'Find')-14
d.head(40,y,'Quick Answers');q=y-16
Q=[('No sound at all',['Is the main output muted, or turned down?','Are the speakers on? Is their light green?','Does another source work, such as music?']),('One mic is silent',['Is the mic on, with a fresh battery?','Is its channel muted?','Does it work with another cable?']),('A hum or a buzz',['Unplug the laptop’s charger. Does it stop?','Use a DI box with its ground switch','Move sound cables away from power cables']),
('No picture',['Is the screen on the right input?','Unplug the video cable, count to ten, plug it back in','Try a short cable straight to the screen']),('A flickering picture',['Swap the video cable first','Try a lower picture size','Take out any adapters you don’t need']),('The network is down',['Did someone add a device or a cable?','Unplug the last one added','Do two devices have the same address?'])]
low=[]
for col,x in((Q[:3],40),(Q[3:],316)):
    yy=q
    for h,it in col:d.text(x,yy-4,h,10,True,D);yy=d.checks(x,yy-12,256,it,h,step=4)-10
    low.append(yy)
d.tip(40,min(low)-2,532,'Never open equipment, and never touch damaged power cables. Turn it off, keep people away, and call a qualified electrician.')
d.next();d.band('Fault Log','Write it down while you remember. The next crew will thank you.');y=d.y-26
y=d.table(40,y,[52,112,128,132,108],['Time','What happened','What it was','What fixed it','Still to do'],16,'Log',27)
d.head(40,y-26,'Parts to Repair or Replace');y=d.table(40,y-34,[190,210,132],['Item and label number','What’s wrong with it','Who has it now'],5,'Repair',22)
d.next();d.save()
