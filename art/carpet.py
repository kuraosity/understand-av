# ballroom carpet: slate ground, wave lines that echo the stage screen
import numpy as np
from PIL import Image
N=3600;y,x=np.mgrid[0:N,0:N].astype(np.float32)/N
im=np.zeros((N,N,3),np.float32)+np.array([62,78,99],np.float32)
def line(c,w,col,a):
    global im
    d=np.abs(y-c)*N;m=np.clip(1-(d-w)/1.6,0,1)*a;im+=(np.array(col,np.float32)-im)*m[...,None]
P=2*np.pi
for b in range(-1,7):                       # broad ribbons, each made of fine lines that open and close
    for i in range(13):
        k=i/12-.5
        c=(b+.5)/6+.052*np.sin(P*(x*3+b/3))+k*(.050+.040*np.sin(P*(x*3+b/3+.21)))
        edge=i in(0,12);line(c,4.0 if edge else 2.2,(143,208,255) if i==6 and b%2 else (112,146,184),.85 if i==6 else .62)
rng=np.random.default_rng(2);im+=rng.normal(0,3.5,(N,N,1))
Image.fromarray(np.clip(im,0,255).astype('uint8')).save('carpet.png')
