# Windows desktop crop for an open browser control. Never save a desktop frame.
import ctypes as c, sys
from ctypes import wintypes as w
from PIL import ImageGrab
u = c.windll.user32
u.SetProcessDPIAware()
pid,x,y,width,height,vw,vh = map(int,sys.argv[1:8])
def owner(hwnd):
    p=w.DWORD()
    u.GetWindowThreadProcessId(hwnd,c.byref(p))
    return p.value
hwnd=u.GetForegroundWindow()
if owner(hwnd)!=pid: sys.exit('Review browser is not in front')
bounds=[]
@c.WINFUNCTYPE(w.BOOL,w.HWND,w.LPARAM)
def visit(h,_):
    name=c.create_unicode_buffer(128)
    u.GetClassNameW(h,name,128)
    if name.value=='Chrome_RenderWidgetHostHWND' and u.IsWindowVisible(h):
        r=w.RECT()
        u.GetWindowRect(h,c.byref(r))
        bounds.append((r.left,r.top,r.right,r.bottom))
    return True
u.EnumChildWindows(hwnd,visit,0)
if not bounds: sys.exit('No visible browser content area')
l,t,r,b=max(bounds,key=lambda a:(a[2]-a[0])*(a[3]-a[1]))
if abs(r-l-vw)>3 or abs(b-t-vh)>3: sys.exit(f'Viewport mismatch {bounds} vs {vw}x{vh}')
left=max(l,l+x-48)
right=min(r,max(l+x+width+48,left+410))
left=max(l,min(left,right-410))
top=max(t,t+y-330)
bottom=min(b,t+y+height+330)
if left<0 or top<0 or right>u.GetSystemMetrics(0) or bottom>u.GetSystemMetrics(1):
    sys.exit('Control outside primary screen')
def check():
    if u.GetForegroundWindow()!=hwnd:sys.exit('Focus changed')
    for i in range(left,right,32):
        for j in range(top,bottom,32):
            if owner(u.WindowFromPoint(w.POINT(i,j)))!=pid:sys.exit('Browser obscured')
check()
im=ImageGrab.grab((left,top,right,bottom),include_layered_windows=True)
check()
im.save(sys.argv[8])
