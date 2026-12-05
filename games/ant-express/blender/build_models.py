"""Rebuild the Ant Express model library with blender -b --python build_models.py.
Shapes below use game coordinates (Y up, camera on +Z). Each entry in the
editable file has its own display spot; exported roots are at the origin.
"""
from pathlib import Path
from math import sin, cos, pi, tau
from mathutils import Vector
import bpy

ROOT = Path(__file__).resolve().parents[1]
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.context.preferences.filepaths.save_version = 0
WHITE = 'ffffff'
INK = '352631'
WOOD = '935435'
GOLD = 'ffbd48'
CREAM = 'fff1cd'
GREEN = '579c47'
roots, batches = [], {}
parent = None


def linear(c):
    v = int(c, 16) / 255
    return v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4


def rgba(code):
    return tuple(linear(code[i:i+2]) for i in (0, 2, 4)) + (1,)


def axis(p):
    x, y, z = p
    return (x, -z, y)


def empty(name, owner=None, pos=(0, 0, 0)):
    o = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(o)
    o.empty_display_size = .15
    o.parent = owner
    o.location = axis(pos)
    return o


def model(name):
    global parent
    parent = empty(name)
    roots.append(parent)
    return parent


def surface(verts, faces, color, part='paint', smooth=True):
    points, polys, colors, shading = batches.setdefault((parent, part), ([], [], [], []))
    start = len(points)
    points.extend(axis(v) for v in verts)
    polys.extend(tuple(start + i for i in f) for f in faces)
    colors.extend([rgba(color)] * len(verts))
    shading.extend([smooth] * len(faces))


def tube(path, radii, color, n=8, part='paint', smooth=True):
    """Sweep a capped circular section along a curved stroke."""
    path = list(map(Vector, path))
    v, f = [], []
    ref = (path[-1] - path[0]).normalized()
    ref = min([Vector((1,0,0)), Vector((0,1,0)), Vector((0,0,1))], key=lambda a: abs(ref.dot(a)))
    for i, p in enumerate(path):
        d = (path[min(i+1, len(path)-1)] - path[max(i-1, 0)]).normalized()
        a = d.cross(ref).normalized()
        b = d.cross(a)
        r = radii[i] if isinstance(radii, (list, tuple)) else radii
        for j in range(n):
            angle = tau*j/n
            v.append(p + (a*cos(angle) + b*sin(angle))*r)
            if i:
                k = (i-1)*n+j
                h = (i-1)*n+(j+1)%n
                f.append((k,h,h+n,k+n))
    f.extend([tuple(reversed(range(n))), tuple(range(len(v)-n,len(v)))])
    surface(v,f,color,part,smooth)


def lathe(center, rings, color, n=14, part='paint', smooth=True, lobes=0, depth=0):
    """Stack elliptical rings (height, X radius, Z radius) from bottom to top."""
    x,y,z = center
    v,f = [], []
    for i,(h,rx,rz) in enumerate(rings):
        for j in range(n):
            a = tau*j/n
            r = 1 + depth*cos(lobes*a)
            v.append((x+rx*r*cos(a), y+h, z+rz*r*sin(a)))
            if i:
                k=(i-1)*n+j
                l=(i-1)*n+(j+1)%n
                f.append((k,k+n,l+n,l))
    f.extend([tuple(range(n)), tuple(reversed(range(len(v)-n,len(v))))])
    surface(v,f,color,part,smooth)


def oval(p, size, color, n=10, rings=5, part='paint'):
    rx,ry,rz=size
    x,y,z=p
    v=[(x,y-ry,z)]
    f=[]
    for i in range(1,rings):
        theta=pi*i/rings
        for j in range(n):
            a=tau*j/n
            v.append((x+rx*sin(theta)*cos(a),y-ry*cos(theta),z+rz*sin(theta)*sin(a)))
            k=1+(i-1)*n+j; h=1+(i-1)*n+(j+1)%n
            if i==1: f.append((0,k,h))
            else: f.append((k-n,k,h,h-n))
            if i==rings-1: f.append((k,1+(rings-1)*n,h))
    v.append((x,y+ry,z))
    surface(v,f,color,part)



def leaf(base, tip, width, cross, color, part='paint', curl=(0,0,0), scallop=False):
    """Folded, tapered leaf with a central ridge and a closed underside."""
    base,tip=Vector(base),Vector(tip)
    across=Vector(cross).normalized()
    ridge=(tip-base).cross(across).normalized()
    if ridge.y < 0: ridge.negate()
    v,f=[base],[]
    widths = [.65,1,.77,.45] if not scallop else [.95,.60,1,.55]
    for i,w in enumerate(widths):
        t=(i+1)/(len(widths)+1)
        p=base.lerp(tip,t)+Vector(curl)*sin(pi*t)
        v.extend([p+across*w*width,p+ridge*w*width*.32,p-across*w*width,p-ridge*w*width*.13])
        for j in range(4):
            k=1+4*i+j
            h=1+4*i+(j+1)%4
            if i:
                f.append((k-4,h-4,h,k))
            else:
                f.append((0,h,k))
            if i==len(widths)-1:
                f.append((k,h,1+4*len(widths)))
    v.append(tip)
    # Orient the ridge regardless of the ordering of the chosen axes.
    if across.cross(ridge).dot(tip-base)<0:
        f=[tuple(reversed(face)) for face in f]
    surface(v,f,color,part,False)


def panel(poly, z, thickness, color, part='paint'):
    """An extruded outline drawn in the camera-facing XY plane, CCW."""
    if sum(x*poly[(i+1)%len(poly)][1]-y*poly[(i+1)%len(poly)][0] for i,(x,y) in enumerate(poly))<0:
        poly=list(reversed(poly))
    n=len(poly)
    v=[(x,y,z+d) for d in (-thickness/2,thickness/2) for x,y in poly]
    f=[tuple(reversed(range(n))), tuple(range(n,2*n))]
    f += [(i,(i+1)%n,n+(i+1)%n,n+i) for i in range(n)]
    surface(v,f,color,part,False)


def eyes(y,z,spread,r):
    for side in (-1,1):
        x=side*spread
        oval((x,y,z),(r,r*1.14,r*.75),'fff9e8',10,5)
        oval((x-side*r*.08,y+.01,z+r*.56),(r*.59,r*.75,r*.32),INK,9,4)
        oval((x-r*.18,y+r*.35,z+r*.82),(r*.19,r*.20,r*.09),WHITE,6,3)


# Characters face the camera in the library. The cart driver turns around in game.
ant=model('ant')
oval((0,.48,-.42),(.42,.39,.52), '784735',14,7,'chitin')
oval((0,.65,.025),(.28,.34,.29), '784735',12,6,'chitin')
oval((0,1.10,.23),(.45,.41,.38), '784735',16,7,'chitin')
eyes(1.17,.54,.19,.155)
for s in (-1,1):
    tube([(s*.19,1.42,.20),(s*.25,1.68,.18),(s*.40,1.82,.33)], [.04,.032,.03],INK,7)
    oval((s*.40,1.83,.34),(.074,.075,.09),'ffab68',8,4)
    for z in (-.43,-.13,.14):
        tube([(s*.21,.54,z),(s*.48,.30,z-.05),(s*.48,.075,z+.04),(s*.57,.06,z+.15)],
             [.065,.058,.045,.052],WOOD,6)
    oval((s*.31,1.02,.47),(.085,.045,.065),'ef936e',8,4)
# Red neckerchief with forked tails readable from the chase camera.
lathe((0,.81,.03),[(0,.27,.25),(.08,.30,.27),(.14,.28,.24)],'ef574c')
for s in (-1,1):
    leaf((s*.04,.91,-.17),(s*.24,.62,-.69),.115,(1,0,0),'f7644f')
tube([(-.10,1.04,.59),(0,1.01,.611),(.10,1.04,.59)],.015,INK,5)

for name,body,face in [('ladybug','ed3949','453244'),('beetle','327fb9','355176'),
                       ('bee','ffc547','f6b13b'),('cricket','68ad51','8ec54f'),
                       ('snail','9ac95a','a9d969'),('caterpillar','78bf54','a2d853')]:
    friend=model(name)
    if name=='snail':
        oval((0,.20,.02),(.31,.20,.66),body,12,5)
        oval((0,.53,.42),(.24,.34,.21),face)
        oval((0,.56,-.19),(.39,.49,.48),'f4ac59',14,7)
        for s in (-1,1):
            spiral=[]
            for j in range(26):
                t=j/25
                a=t*2.9*pi
                r=.035+.39*t
                spiral.append((s*(.405-.18*t*t),.56+r*sin(a),-.19+r*cos(a)))
            tube(spiral,.027,'af5f3d',5)
            tube([(s*.1,.66,.42),(s*.20,.87,.51)],.045,body)
        eyes(.88,.52,.20,.108)
        continue
    for s in (-1,1):
        for j in range(3):
            z=-.34+j*.26
            oval((s*.28,.10,z),(.127,.095,.13),'6d503b',8,4)
    if name=='caterpillar':
        for j in range(4):
            oval((0,.26+.09*sin(j),-.67+j*.24),(.25+j*.024,.25,.25),
                 [body,face][j%2])
    elif name in ('ladybug','beetle'):
        oval((0,.35,-.10),(.46,.29,.55),INK)
        for s in (-1,1):
            oval((s*.186,.42,-.15),(.28,.33,.51),body,12,6)
            if name=='ladybug':
                for x,y,z,r in [(.21,.733,-.22,.084),(.38,.655,-.02,.077),(.24,.65,-.48,.065)]:
                    oval((s*x,y,z),(r,.036,r),INK,8,4)
            else:
                tube([(s*.24,.68,.10),(s*.31,.73,-.13),(s*.24,.66,-.48)],.018,'83d8df',5)
    elif name=='bee':
        oval((0,.42,-.14),(.35,.34,.51),body,12,6)
        for z,r in [(-.36,.32),(-.13,.36)]:
            oval((0,.42,z),(r,r*.98,.13),'624138',12,5)
        for s in (-1,1):
            parent=empty('wing' if s<0 else 'wing_right',friend,(s*.17,.65,-.14))
            leaf((0,0,0),(s*.49,.41,-.22),.21,(0,0,1),'ceeff2',curl=(0,.06,0))
            parent=friend
    else:
        oval((0,.39,-.13),(.31,.29,.51),body)
        for s in (-1,1):
            tube([(s*.23,.26,.03),(s*.41,.64,-.42),(s*.48,.10,-.52),(s*.53,.07,-.32)],
                 [.07,.085,.044,.035],'447a46',7)
            leaf((s*.13,.60,.09),(s*.23,.40,-.68),.14,(1,0,0),'468f52')
    oval((0,.56,.34),(.33,.31,.27),face,12,6)
    eyes(.63,.55,.147,.122)
    tube([(-.08,.51,.59),(0,.485,.605),(.08,.51,.59)],.013,INK,5)
    for s in (-1,1):
        if name=='beetle': continue
        tip=(s*.26,.99,.31)
        tube([(s*.12,.78,.34),(s*.17,.92,.29),tip],[.031,.025,.02],INK,6)
        oval(tip,(.048,.052,.045),GOLD if name=='caterpillar' else face,7,4)
    if name=='beetle':
        tube([(0,.77,.40),(0,.94,.46),(0,1.06,.40)],[.085,.06,.015],face)

cart=model('cart')
# A cupped leaf hull with a raised prow, fluted edge and branching golden veins.
v,f=[],[]
for i,(z,w,h) in enumerate([(-1.68,.045,.89),(-1.36,.52,.64),(-.86,.80,.52),(-.24,.92,.49),
                             (.44,.89,.49),(1.05,.72,.52),(1.43,.44,.60),(1.57,.10,.65)]):
    for x,y in [(-w,h+.14),(-w*.54,h+.055),(0,h+.075),(w*.54,h+.055),(w,h+.14),
                (w*.91,h-.005),(0,h-.19),(-w*.91,h-.005)]:
        v.append((x,y,z))
    if i:
        for j in range(8):
            k=(i-1)*8+j; l=(i-1)*8+(j+1)%8
            f.append((k,k+8,l+8,l))
f.extend([tuple(range(8)),tuple(reversed(range(56,64)))])
surface(v,f,'71bc3e')
tube([(0,.97,-1.65),(0,.66,-1.1),(0,.57,-.3),(0,.57,.53),(0,.71,1.53)], [.025,.045,.05,.05,.035],'d7dd69')
for s in (-1,1):
    for z,w in [(-.88,.62),(-.23,.81),(.45,.68)]:
        tube([(0,.585,z),(s*w*.57,.58,z+.16),(s*w,.62,z+.34)], [.034,.026,.014],'c5dd60',6)
for s,side in [(-1,'l'),(1,'r')]:
    for z,end in [(-.88,'f'),(.91,'r')]:
        parent=empty('wheel_'+end+side,cart,(s*.86,.34,z))
        tube([(-.115,0,0),(-.083,0,0),(.083,0,0),(.115,0,0)],[.29,.34,.34,.29],'7e4c34',16)
        tube([(s*.108,0,0),(s*.124,0,0)],[.272,.24],'e5b46b',16)
        for i in range(5):
            a=i*tau/5
            tube([(s*.13,0,0),(s*.131,.199*sin(a),.199*cos(a))],[.037,.028],'ab723e',6)
        oval((s*.146,0,0),(.045,.088,.088),GOLD)
parent=cart
oval((0,.62,-.35),(.39,.12,.33),'dc9e53')
panel([(-.32,.62),(.32,.62),(.35,.83),(.24,.91),(-.24,.91),(-.35,.83)],-.08,.09,'e0a455')
# Driver's curved wood steering hoop.
wheelpath=[(.23*cos(i*tau/16),.95+.10*sin(i*tau/16),-.90+.20*sin(i*tau/16)) for i in range(17)]
tube(wheelpath,.043,WOOD)
empty('driver',cart,(0,.57,-.35))
for i,(x,z) in enumerate([(-.42,.45),(.42,.45),(0,1)]):
    empty('seat_'+str(i),cart,(x,.60,z))
empty('pile',cart,(0,.64,1.43))

# Bread has a distinct toasted crust and little dimples on its cut face.
model('crumb')
toast=[(-.34,.08),(-.39,.42),(-.31,.53),(-.37,.64),(-.27,.73),(-.04,.78),
       (.16,.73),(.32,.68),(.37,.56),(.30,.48),(.34,.11),(.22,.025),(-.19,0)]
panel(toast,0,.40,'c88037')
for s in (-1,1):
    panel([(x*.87,(y-.38)*.86+.38) for x,y in toast],s*.208,.026,'f6cf81')
    for x,y,r in [(-.16,.52,.049),(.14,.28,.036),(.09,.56,.035)]:
        oval((x,y,s*.225),(r,r*.75,.012),'d9a25c',6,3)

model('berry')
lathe((0,0,0),[(0,.04,.05),(.12,.22,.21),(.39,.36,.33),(.56,.33,.31),(.65,.20,.18)],'ed4055',14)
for i in range(5):
    a=tau*i/5
    leaf((0,.67,0),(.31*cos(a),.58,.31*sin(a)),.10,(-sin(a),0,cos(a)),GREEN)
tube([(0,.64,0),(.03,.77,.02)],[.05,.035],GREEN)
for i in range(6):
    a=tau*i/6
    oval((.353*cos(a),.40,.33*sin(a)),(.022,.038,.022),'ffdb84',6,3)
model('sugar')
# Three octagonal rings give the sugar block little cut corners.
def softbox(size, height, bevel, color, center=(0,0,0)):
    x,z=size
    cx,cy,cz=center
    v,f=[],[]
    for i,(y,k) in enumerate([(0,.88),(bevel,1),(height-bevel,1),(height,.88)]):
        for a,b in [(-x+bevel,-z),(x-bevel,-z),(x,-z+bevel),(x,z-bevel),
                    (x-bevel,z),(-x+bevel,z),(-x,z-bevel),(-x,-z+bevel)]:
            v.append((cx+a*k,cy+y,cz+b*k))
        if i:
            for j in range(8):
                k=(i-1)*8+j; l=(i-1)*8+(j+1)%8
                f.append((k,k+8,l+8,l))
    f.extend([tuple(range(8)),tuple(reversed(range(24,32)))])
    surface(v,f,color,smooth=False)
softbox((.34,.32),.68,.065,'fff6e2')
for x,y,s in [(-.13,.42,.074),(.15,.23,.043)]:
    panel([(x-s,y),(x,y+s*1.35),(x+s,y),(x,y-s*1.35)],.325,.012,'dfdce5')
model('pebble')
lathe((0,0,0),[(0,.60,.43),(.16,.76,.53),(.47,.59,.42),(.63,.32,.20)],'9da2af',9,smooth=False,lobes=3,depth=.07)
model('twig')
tube([(-1.18,.19,-.18),(-.66,.15,-.09),(.06,.17,.12),(.63,.19,.09),(1.17,.23,.17)],
     [.18,.17,.17,.145,.12],WOOD,9)
tube([(.14,.21,.10),(.36,.39,-.06),(.62,.54,-.22)],[.11,.085,.045],WOOD)
for x,y,z,r in [(-1.18,.19,-.18,.15),(1.17,.23,.17,.10)]:
    tube([(x,y,z),(x*1.012,y,z)],r,'e8ba7c',9)
leaf((.47,.45,-.12),(.76,.67,-.23),.10,(0,0,1),'9bbd52')
model('acorn')
lathe((0,0,0),[(0,.07,.07),(.14,.25,.25),(.44,.43,.43),(.83,.49,.49),(1,.42,.42)],'cb8843',14)
lathe((0,0,0),[(.83,.48,.48),(.89,.55,.55),(1.03,.55,.55),(1.23,.42,.42),(1.32,.15,.15)],'88603b',14,lobes=7,depth=.045)
tube([(0,1.27,0),(.04,1.47,0),(.14,1.55,-.03)],[.09,.075,.05],WOOD)
for i in range(7):
    a=tau*i/7
    oval((.51*cos(a),1.01,.51*sin(a)),(.043,.047,.043),'b48856',6,3)

sign=model('signpost')
tube([(0,0,0),(-.05,1.7,-.02),(0,3.8,0),(.06,4.14,0)],[.21,.17,.16,.12],WOOD,9)
oval((.06,4.10,0),(.18,.13,.18),'e0ae66')
for side,name in [(-1,'left'),(1,'right')]:
    parent=empty('board_'+name,sign,(side*1.20,3.35-(side+1)*.52,.08))
    p=[(-1.10,-.49),(-.99,-.59),(.70,-.59),(.70,-.70),(1.52,0),(.70,.70),(.70,.57),(-1.10,.55)]
    panel([(side*x,y) for x,y in p],0,.23,'b77944')
    panel([(side*x*.96,y*.87) for x,y in p],.119,.022,'ffe2a5')
    oval((-side*.89,0,.14),(.067,.067,.027),WOOD,8,4)

model('anthill')
# Cut away the lower front sectors for a recessed, vaulted entrance.
v,f=[],[]
for i,(y,r) in enumerate([(0,7),(.85,6.42),(2.15,5.08),(3.35,3.87),(4.38,2.38),(4.92,1.34),(5.10,.32)]):
    for j in range(32):
        a=tau*j/32
        w=1+.031*sin(3*a)+.019*sin(7*a+.5)
        v.append((r*w*sin(a),y,r*w*cos(a)))
        if i and not(i<=2 and j in [0,31]):
            k=(i-1)*32+j; l=(i-1)*32+(j+1)%32
            f.append((k,l,l+32,k+32))
f.append(tuple(range(192,224)))
surface(v,f,'d89357')
arch=[(1.46*cos(i*pi/16),2.02*sin(i*pi/16)) for i in range(17)]
panel(arch,5.08,.14,'442d30')
for i in range(16):
    a,b=arch[i:i+2]
    v=[(a[0],a[1],5.12),(b[0],b[1],5.12),(b[0],b[1],7.04-.37*b[1]),(a[0],a[1],7.04-.37*a[1])]
    surface(v,[(3,2,1,0)],'70462f')
# Thick earthen archstones overlap the tunnel lip and merge into the slope.
for j in range(11):
    a,b=pi*j/11,pi*(j+1)/11
    p=[(cos(a)*1.44,sin(a)*1.99),(cos(a)*1.92,sin(a)*2.46),
       (cos(b)*1.92,sin(b)*2.46),(cos(b)*1.44,sin(b)*1.99)]
    v=[(x,y,z-.37*y) for z in [5.0,7.12] for x,y in p]
    surface(v,[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)],
            ['bc794b','e9ac6a','df9e5e'][j%3],smooth=False)
for j in range(35):
    a=j*2.399
    y=.42+(j%8)*.51
    r=7.20-y*1.10
    if cos(a)>.83 and y<2.8: continue
    oval((sin(a)*r,y,cos(a)*r),(.23+(j%3)*.10,.11,.21),'ba794a',8,3)
tube([(0,5,0),(.08,6.99,0)],[.10,.07],WOOD)
panel([(.07,6.94),(.58,6.99),(1.28,6.76),(.91,6.51),(1.16,6.21),(.58,6.37),(.07,6.35)],0,.065,'f35956')
oval((.40,6.66,.039),(.12,.12,.02),'ffe591')

model('apple')
lathe((0,0,0),[(0,.82,.80),(.24,1.70,1.66),(1.30,2.50,2.44),(3.0,3.02,2.92),
                 (4.39,3.00,2.85),(5.27,2.34,2.30),(5.54,1.35,1.32),(5.18,.24,.24)],
      'ed4c49',28,lobes=5,depth=.038)
tube([(0,5.13,0),(.10,5.94,0),(.43,6.49,-.13)],[.22,.19,.14],WOOD)
leaf((.18,5.94,0),(2.05,6.29,-.39),.56,(0,.6,1),'74ad47',curl=(0,.29,0))
model('basket')
softbox((3.44,2.36),4.25,.40,'b87943')
for j in range(6):
    y=.22+j*.71
    softbox((3.50,2.42),.29,.135,'e2ad67' if j%2 else 'dda060',(0,y,0))
for s in (-1,1):
    for j in range(9):
        x=-2.88+j*.72
        path=[(x,.16+i*.35,s*(2.39+.08*cos(i*pi/2+j*pi))) for i in range(12)]
        tube(path,.083,'f1c185',6)
softbox((3.56,2.48),.29,.13,'925d37',(0,4.18,0))
tube([(3.12*cos(i*pi/20),4.35+2.65*sin(i*pi/20),0) for i in range(21)],.21,'a16b3f',10)
# Cream picnic cloth folded over the rim, stitched with a cherry-red stripe.
softbox((3.36,2.29),.14,.065,'fff0cd',(0,4.40,0))
for s in (-1,1):
    corners=[(-1.04,4.52),(1.04,4.52),(.93,4.10),(0,3.54),(-.97,4.12)]
    panel(corners,s*2.50,.055,'fff0cd')
    panel([(-.96,4.21),(0,3.71),(.96,4.21),(.94,4.12),(0,3.62),(-.95,4.13)],
          s*2.54,.02,'e36456')
model('biscuit')
lathe((0,0,0),[(0,2.28,2.28),(.11,2.4,2.4),(.38,2.4,2.4),(.55,2.25,2.25)],'ebbb75',24,lobes=12,depth=.04)
for i in range(7):
    a=2.4*i; r=.45+.21*i
    oval((r*cos(a),.55,r*sin(a)),(.17,.05,.19),'ac7346')

# Scenery part names correspond to the palettes in models.ts. White surfaces
# receive their color per instance. Greys give folded leaves subtle variation.
def stalk(h,part='stem',lean=.18):
    tube([(0,0,0),(-.09,h*.46,.06),(lean,h,0)],[.14,.11,.082],WHITE,7,part)
    for s,k in [(-1,.27),(1,.49)]:
        leaf((0,h*k,0),(s*min(h*.28,1.5),h*(k+.19),.23),min(h*.07,.45),
             (0,.5,1),WHITE,part,curl=(0,.13,0))

model('grass')
for x,h,dx,dz in [(-.24,4.7,-1.15,.42),(0,5.74,.61,-.31),(.38,4.22,1.35,.49)]:
    leaf((x,0,0),(x+dx,h,dz),.32,(1,0,.2),WHITE,'blades',curl=(-dx*.32,.12,0))

model('clover')
tube([(0,0,0),(.06,.65,0),(.17,1.19,0)],[.09,.07,.05],WHITE,6,'stem')
for j in range(3):
    a=tau*j/3
    # Twin lobes and a crease create a heart-shaped leaflet.
    for off in (-.22,.22):
        b=a+off
        leaf((.17,1.16,0),(.17+cos(b)*1.11,1.50,sin(b)*1.11),.30,
             (-sin(b),0,cos(b)),WHITE,'leaves',curl=(0,.12,0))

def blossom(height,count,radius,petal_width,vertical=False):
    stalk(height,lean=0)
    for j in range(count):
        a=tau*j/count
        if vertical:
            base=(cos(a)*.58,height+sin(a)*.58,.04)
            tip=(cos(a)*radius,height+sin(a)*radius,.21)
            cross=(-sin(a),cos(a),0)
        else:
            base=(cos(a)*.22,height,sin(a)*.22)
            tip=(cos(a)*radius,height+.16+sin(a)*.38,sin(a)*radius)
            cross=(-sin(a),0,cos(a))
        leaf(base,tip,petal_width,cross,WHITE,'petals',curl=(0,.10,.08))
    size=(.94,.97,.32) if vertical else (.46,.30,.45)
    oval((0,height,.23 if vertical else 0),size,WHITE,12,5,'heart')

model('daisy')
blossom(3.75,9,1.33,.25)
model('sunflower')
blossom(9.30,10,2.04,.40,True)
model('dandelion')
stalk(6.26)
oval((.18,6.36,0),(.72,.76,.72),'eeeeee',10,4,'puff')
for j in range(12):
    y=1-2*(j+.5)/12
    a=j*2.4; r=(1-y*y)**.5
    dx,dz=r*cos(a),r*sin(a)
    oval((.18+.85*dx,6.55+.87*y,.85*dz),(.45,.44,.45),WHITE,6,3,'puff')
model('tulip')
stalk(4.53)
lathe((.18,4.36,0),[(0,.18,.18),(.37,.54,.54),(.93,.68,.68),(1.20,.60,.60)],WHITE,12,'head')
for i in range(5):
    a=tau*i/5
    leaf((.18+.20*cos(a),4.46,.20*sin(a)),(.18+.64*cos(a),6.02+.14*cos(a),.64*sin(a)),
         .46,(-sin(a),0,cos(a)),WHITE,'head',curl=(.28*cos(a),0,.28*sin(a)))
model('carrot')
lathe((0,0,0),[(0,.83,.80),(.34,.86,.84),(.62,.67,.68),(.82,.24,.26)],WHITE,10,'root')
for j in range(5):
    a=j*2.4
    leaf((0,.76,0),(1.07*cos(a),3.5-.22*(j%3),sin(a)),.30,(-sin(a),0,cos(a)),
         WHITE,'tops',scallop=True)
model('lettuce')
for j in range(11):
    a=2.4*j; r=1.80-.083*j
    leaf((0,.015,0),(r*cos(a),1.15+j*.081,r*sin(a)),.75,(-sin(a),0,cos(a)),
         'eeeeee' if j%3==0 else WHITE,'leaves',curl=(.48*cos(a),-.18,.48*sin(a)),scallop=True)
model('pumpkin')
lathe((0,0,0),[(0,.66,.65),(.21,1.29,1.27),(.84,1.61,1.59),(1.61,1.70,1.68),
                 (2.19,1.41,1.39),(2.52,.83,.80),(2.43,.22,.20)],WHITE,32,'fruit',lobes=8,depth=.10)
tube([(0,2.40,0),(.07,2.73,0),(.29,3.06,0)],[.24,.17,.12],WHITE,7,'stem')
leaf((.10,2.68,0),(.93,2.56,.40),.26,(0,0,1),WHITE,'stem')
model('reed')
stalk(7.10)
for x,h in [(-.48,5.1),(.48,6.6)]:
    leaf((0,0,.06),(x*2,h,x),.18,(1,0,.1),WHITE,'stem',curl=(0,.32,0))
lathe((.18,7.01,0),[(0,.12,.12),(.19,.31,.31),(1.48,.30,.30),(1.74,.13,.13)],WHITE,9,'head')
tube([(.18,8.69,0),(.18,9.12,0)],[.05,.027],WHITE,6,'head')
model('pool')
lathe((0,0,0),[(.05,4.96,3.38),(.10,5,3.42)],WHITE,24,'water',lobes=3,depth=.05)
for x,z,r,turn in [(1.66,.52,1.15,.2),(-2.01,-.65,.91,2),(.46,-1.84,.63,1)]:
    v=[(x,.15,z)]+[(x+r*cos(turn+.42+i*5.82/14),.16,z+r*sin(turn+.42+i*5.82/14)) for i in range(15)]
    surface(v,[(0,j+2,j+1) for j in range(14)],WHITE,'pads')
model('bush')
for x,y,z,r in [(0,2.1,0,2.15),(-1.55,1.67,.24,1.71),(1.78,1.60,.14,1.64),(.42,3.80,-.31,2.15)]:
    oval((x,y,z),(r,r,r*.86),WHITE,10,5,'leaves')
model('fern')
for j in range(5):
    a=tau*j/5
    def frond(t):
        return Vector((2.26*t*cos(a),3.52*t+1.32*sin(pi*t),2.26*t*sin(a)))
    tube([frond(t) for t in (0,.33,.66,1)],[.07,.06,.045,.02],WHITE,5,'leaves')
    sideways=Vector((-sin(a),0,cos(a)))
    for i in range(3):
        t=.20+i*.23
        for s in (-1,1):
            p=frond(t); q=frond(t+.20)+sideways*s*(.67-.42*t)
            # A folded four-sided leaflet, tapered to a point.
            mid=p.lerp(q,.57)
            v=[p,mid+Vector((0,.16,0)),q,mid-Vector((0,.13,0)),mid+sideways*s*.09]
            surface(v,[(0,1,4),(1,2,4),(2,3,4),(3,0,4),(3,2,1,0)],WHITE,'leaves')
model('mushroom')
lathe((0,0,0),[(0,.53,.52),(.24,.56,.54),(1.28,.34,.33),(1.80,.41,.42)],WHITE,10,'stem')
lathe((0,0,0),[(1.62,.35,.34),(1.78,1.29,1.27),(1.92,1.40,1.39),(2.30,1.22,1.21),
                 (2.69,.86,.86),(2.94,.39,.39),(2.98,.11,.11)],WHITE,14,'cap')
for j in range(6):
    a=tau*j/6
    oval((.87*cos(a),2.60,.87*sin(a)),(.23,.12,.23),WHITE,7,3,'stem')
model('stone')
lathe((0,0,0),[(0,.94,.75),(.29,1.31,1.04),(.79,1.16,.90),(1.21,.62,.48)],
      WHITE,8,'rock',smooth=False,lobes=3,depth=.11)

# Batch connected and disconnected details into a single draw per painted
# part. Uniform surfaces use a base color, multicolor paint uses vertex colors.
materials={}
for (owner, part),(verts,faces,colors,shading) in batches.items():
    name=owner.name+'_'+part
    mesh=bpy.data.meshes.new(name)
    mesh.from_pydata(verts,[],faces)
    mesh.update()
    obj=bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent=owner
    uniform=all(c==colors[0] for c in colors)
    key=colors[0] if uniform else 'Paint'
    if key not in materials:
        mat=bpy.data.materials.new('Garden paint' if not uniform else 'Solid '+str(len(materials)))
        mat.use_nodes=True
        bsdf=mat.node_tree.nodes.get('Principled BSDF')
        bsdf.inputs['Roughness'].default_value=.92
        if uniform:
            mat.diffuse_color=colors[0]
            bsdf.inputs['Base Color'].default_value=colors[0]
        else:
            attr=mat.node_tree.nodes.new('ShaderNodeVertexColor')
            attr.layer_name='Paint'
            mat.node_tree.links.new(attr.outputs['Color'],bsdf.inputs['Base Color'])
        materials[key]=mat
    mesh.materials.append(materials[key])
    if not uniform:
        attr=mesh.color_attributes.new(name='Paint',type='BYTE_COLOR',domain='POINT')
        attr.data.foreach_set('color',[v for c in colors for v in c])
    for poly,sm in zip(mesh.polygons,shading):
        poly.use_smooth=sm

for i,root in enumerate(roots):
    root.location=((i%7)*16,(i//7)*15,0)
for area in bpy.context.screen.areas:
    if area.type=='VIEW_3D':
        area.spaces.active.region_3d.view_distance=70
        area.spaces.active.region_3d.view_location=(45,24,1)
        area.spaces.active.shading.type='MATERIAL'
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender'/'ant-express.blend'),compress=True)
for root in roots:
    root.location=(0,0,0)
(ROOT/'assets').mkdir(exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'assets'/'ant-express.glb'),export_format='GLB',
                          export_yup=True,export_animations=False,export_texcoords=False)
