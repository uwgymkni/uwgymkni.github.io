from lib import *
def baum(x,y,h,z=0,c='#1D5A45'):
    m=mat('nadel'+c,c,.8); cyl(.025*h/.5,.12*h/.5,(x,y,z),mat('stamm','#6B4A32',.9),seg=10)
    for i in range(3):
        r=(.17-.04*i)*h/.5; cyl(r,.24*h/.5,(x,y,z+(.08+.13*i)*h/.5),m,r2=.012,seg=14,bev=.006)
def berg():
    platte(mat('wiese','#4F8F5E',.9),mat('erde','#8A6A4C',.95),mat('fels','#5E6B78',.9))
    rnd=random.Random(5); N=84; half=1.86
    def hgt(x,y):
        e=max(0,1-((max(abs(x),abs(y))/half)**6))
        def pk(cx,cy,h,w): 
            d=math.hypot((x-cx),(y-cy)); return h*max(0,1-d/w)**1.25
        base=max(pk(-.45,.55,3.05,1.75),pk(.75,.95,1.95,1.15),pk(-1.2,-.45,1.55,1.05),pk(.35,-.15,1.0,.95))
        n=noise.fractal(Vector((x*1.35+3.1,y*1.35+1.7,0)),.9,2.1,5); rd=1-abs(noise.noise(Vector((x*1.7+9,y*1.7+4,.3))))*2
        return max(0,(base*(1+.26*n+.16*(rd-.5))-.10))*min(1,e*1.4)
    me=bpy.data.meshes.new('berg'); bm=bmesh.new(); V={}
    for i in range(N+1):
        for j in range(N+1):
            x=-half+2*half*i/N; y=-half+2*half*j/N
            if 0<i<N and 0<j<N: x+=rnd.uniform(-.35,.35)*2*half/N; y+=rnd.uniform(-.35,.35)*2*half/N
            V[i,j]=bm.verts.new((x,y,hgt(x,y)-.004))
    for i in range(N):
        for j in range(N):
            a,b,c,d=V[i,j],V[i+1,j],V[i+1,j+1],V[i,j+1]
            for t in ((a,b,c),(a,c,d)) if (i+j)%2 else ((a,b,d),(b,c,d)):
                f=bm.faces.new(t); z=f.calc_center_median().z; f.normal_update(); st=f.normal.z; c0=f.calc_center_median()
                q=z+.35*noise.noise(Vector((c0.x*3,c0.y*3,7)))
                if z<.03: f.material_index=0
                elif q<.42: f.material_index=1 if st>.45 else 2
                elif q<1.15: f.material_index=2 if st<.72 else 1 if q<.75 else 2
                else: f.material_index=3 if (st>.36 or q>2.0) else 4
    bm.to_mesh(me); bm.free()
    obj(me,'berg',[mat('wiese','#4F8F5E',.9),mat('alm','#6FA765',.9),mat('fels2','#7F97AE',.85),mat('schnee','#FAFDFF',.55),mat('fels3','#5F83A8',.8)])
    # Weg und Kreuz
    pts=[]; way=[(1.5,-1.55),(1.05,-1.25),(1.2,-.75),(.55,-.75),(.75,-.3),(.1,-.35),(.25,.1),(-.25,.0),(-.1,.32),(-.45,.55)]
    way=[(p[0],p[1],0) for p in rund([(a,b,0) for a,b in way],.18,6)]
    for a,b in zip(way,way[1:]):
        n=max(1,int(math.dist(a,b)/.03))
        for k in range(n):
            x=a[0]+(b[0]-a[0])*k/n; y=a[1]+(b[1]-a[1])*k/n; pts.append((x,y,hgt(x,y)+.03))
    # glätten
    for _ in range(6): pts=[pts[0]]+[(b[0],b[1],max(b[2],(a[2]+b[2]+c[2])/3)) for a,b,c in zip(pts,pts[1:],pts[2:])]+[pts[-1]]
    r=mat('markierung','#D5252E',.5); tube(pts,.026,r)
    zt=max(hgt(-.45+i*.02,.55+j*.02) for i in range(-6,7) for j in range(-6,7)); k=mat('kreuz','#5A3B22',.7)
    box(.05,.05,.46,(-.45,.55,zt-.06),k,.008); box(.26,.05,.05,(-.45,.55,zt+.22),k,.008,rot=(0,0,math.radians(45)))
    # Wald
    n=0
    while n<74:
        x=rnd.uniform(-1.78,1.78); y=rnd.uniform(-1.78,1.78); z=hgt(x,y)
        if z<.42 and min(math.hypot(x-w[0],y-w[1]) for w in way)>.2 and not(x>.75 and y<-.75) : baum(x,y,rnd.uniform(.34,.6),z-.02,rnd.choice(['#1D5A45','#26684E','#174A39'])); n+=1
    # Wegweiser
    px,py=1.35,-1.05; w=mat('weiss','#FFFFFF',.5); g=mat('gelb','#FFC91F',.45)
    for i in range(6): cyl(.045,.2,(px,py,i*.2),w if i%2 else r,seg=20)
    def schild(z,l,c,a):
        o=prism([(0,-.13),(l,-.13),(l+.15,0),(l,.13),(0,.13)],.045,(px,py,z),c,.012); o.rotation_euler=(math.radians(90),0,0)
        o.matrix_world=Matrix.Translation((px,py,z))@Matrix.Rotation(math.radians(a),4,'Z')@Matrix.Translation((-.1,-.05,0))@Matrix.Rotation(math.radians(90),4,'X')
    schild(1.02,.78,g,42); schild(.7,.62,g,48)
    # Hütte
    hx,hy=-1.0,-1.45; h=mat('holz','#8C5A34',.8); box(.5,.38,.26,(hx,hy,0),h,.01); 
    d=prism([(-.32,0),(.32,0),(0,.26)],.5,(0,0,0),mat('dach','#B9352F',.7),.01); d.matrix_world=Matrix.Translation((hx,hy+.25,.26))@Matrix.Rotation(math.radians(90),4,'X')
    box(.09,.02,.15,(hx+.02,hy-.19,0),mat('tuer','#3A2414',.7),0); 
def stadt():
    platte(mat('nacht','#16203A',.55),mat('nacht2','#0D1428',.7),mat('nacht3','#070B17',.8))
    rnd=random.Random(11); W=[mat('haus%d'%i,c,.5,spec=.5) for i,c in enumerate(['#24304F','#2B3860','#1E2947','#33416B'])]
    fa=mat('fenster','#FFC772',.4,emit=5.5); fb=mat('fensterk','#9CC4FF',.4,emit=2.2); fz=mat('fensteraus','#141C33',.25)
    # Fluss
    fl=[(-2.0,-1.15,0),(-1.2,-1.0,0),(-.5,-1.35,0),(.3,-1.2,0),(1.0,-1.5,0),(2.0,-1.35,0)]; fl=rund(fl,.6,10)
    L=[(p[0],p[1]-.2) for p in fl]+[(p[0],p[1]+.2) for p in reversed(fl)]; L=[(max(-1.985,min(1.985,x)),y) for x,y in L]
    prism(L,.012,(0,0,0),mat('mur','#2F6FA8',.08,spec=.8),0)
    linien=[('#FF8A5B',[(-1.95,.0),(-.4,.0),(0,.0),(0,.0),(.0,1.95)]),('#59B8FF',[(1.95,.55),(.75,.55),(.2,.0),(0,0),(-.5,-.5),(-.5,-1.95)]),('#FF6FA8',[(0.08,-1.95),(.08,-.1),(1.0,-.1),(1.95,-.1)]),('#F7D64A',[(-1.1,1.95),(-1.1,.9),(-.2,.05),(.5,-.65),(.95,-.65),(.95,-1.95)]),('#56D79B',[(-1.95,-.62),(-1.0,-.62),(-.45,-.08),(.9,1.27),(.9,1.95)])]
    seg=[]
    for k,(c,p) in enumerate(linien):
        P=rund([(x,y,.05+.012*k) for x,y in p],.22,8); tube(P,.05,mat('linie'+c,c,.35,emit=.85)); seg+=[(Vector(a),Vector(b)) for a,b in zip(P,P[1:])]
        for q in p[1:-1:2]: cyl(.085,.05,(q[0],q[1],.03),mat('halt','#FFFFFF',.4,emit=1.2),seg=24)
    def dist(x,y):
        p=Vector((x,y,0)); m=9
        for a,b in seg:
            a=Vector((a.x,a.y,0)); b=Vector((b.x,b.y,0)); d=b-a; t=0 if d.length<1e-6 else max(0,min(1,(p-a).dot(d)/d.dot(d))); m=min(m,(a+d*t-p).length)
        for a in fl: m=min(m,math.hypot(a[0]-x,a[1]-y)-.12)
        return m
    prism([(math.cos(a)*.3,math.sin(a)*.3) for a in [i*math.pi/20 for i in range(40)]],.07,(0,0,.02),mat('platz','#FFF6E3',.5,emit=1.0),.02)
    feld=[]; n=0; tries=0
    while tries<5200:
        tries+=1; sx=rnd.uniform(.2,.34); sy=rnd.uniform(.2,.34); x=rnd.uniform(-1.8,1.8); y=rnd.uniform(-1.8,1.8)
        if abs(x)+sx/2>1.88 or abs(y)+sy/2>1.88: continue
        if dist(x,y)<max(sx,sy)*.62+.10: continue
        if any(abs(x-a)<(sx+c)/2+.035 and abs(y-b)<(sy+d)/2+.035 for a,b,c,d in feld): continue
        back=(y-x)/3.6 # hinten höher
        vorn=max(0,min(1,(y-x+2.2)/3.4)); h=.16+.16*rnd.random()+rnd.random()**1.5*1.75*vorn**1.7+.8*math.exp(-((x+1.05)**2+(y-1.05)**2)/.5)*rnd.random()
        feld.append((x,y,sx,sy)); box(sx,sy,h,(x,y,0),rnd.choice(W),.012,seg=2)
        if h>.95 and rnd.random()<.6: box(sx*.5,sy*.5,.09,(x,y,h),W[0],.008,seg=2)
        # Fenster auf den sichtbaren Seiten (+x und -y)
        hh=.075
        for side in (0,1):
            br=sy if side==0 else sx; nc=max(2,int(br/.075)); nr=int((h-.08)/hh)
            for r in range(nr):
                for c in range(nc):
                    u=(c+.5)/nc*br-br/2; z=.06+r*hh; t=rnd.random(); m=fa if t<.42 else fb if t<.5 else fz
                    q=.040; 
                    if side==0: P=[(x+sx/2+.003,y+u-q/2,z),(x+sx/2+.003,y+u+q/2,z),(x+sx/2+.003,y+u+q/2,z+q*1.05),(x+sx/2+.003,y+u-q/2,z+q*1.05)]
                    else: P=[(x+u-q/2,y-sy/2-.003,z),(x+u+q/2,y-sy/2-.003,z),(x+u+q/2,y-sy/2-.003,z+q*1.05),(x+u-q/2,y-sy/2-.003,z+q*1.05)]
                    FEN.setdefault(m,[]).append(P)
    for m,Q in FEN.items():
        me=bpy.data.meshes.new('f'); me.from_pydata([p for q in Q for p in q],[],[(4*i,4*i+1,4*i+2,4*i+3) for i in range(len(Q))]); obj(me,'f',m)
    # Straßenbahn
    for i in range(3): box(.34,.13,.17,(1.02+i*.36,-.1,.07),mat('tram','#F4F6FA',.3,coat=.6),.035); box(.3,.134,.05,(1.02+i*.36,-.1,.15),mat('tramf','#FFD27A',.3,emit=3),.004)
FEN={}
def rom():
    perg=mat('perg','#F1E6CB',.85); platte(perg,mat('perg2','#D9C49A',.9),mat('perg3','#A98C5C',.9))
    gr=mat('gruen','#A5C7A9',.85); wa=mat('wasser','#7FB9AE',.25,spec=.7); rot=mat('strasse','#D85C45',.6); dach=mat('ziegel','#C8432F',.65); mau=mat('mauer','#FBF4E2',.8); lin=mat('linie','#5B4A33',.8)
    # Wasserband
    L=[]; n=60
    for i in range(n+1):
        x=-1.98+3.96*i/n; L.append((x,-1.42+.16*math.sin(x*2.1)+.05*math.sin(x*5)))
    prism(L+[(x,y-.42-.07*math.sin(x*3)) for x,y in reversed(L)],.03,(0,0,0),wa,.01)
    # Straße mit Haken wie in der Tabula
    P=[(-1.98,-.55),(-1.2,-.55),(-1.12,-.72),(-.35,-.72),(-.27,-.55),(.5,-.55),(.58,-.72),(1.2,-.72),(1.28,-.55),(1.98,-.55)]
    tube([(x,y,.03) for x,y in P],.055,rot,smooth=False,flat=1)
    Q=[(-1.98,.75),(-1.45,.75),(-1.37,.58),(-.7,.58),(-.62,.75),(.15,.75),(.23,.58),(.62,.58)]
    tube([(x,y,.03) for x,y in Q],.055,rot,smooth=False)
    tube([(-.31,-.6,.03),(-.31,.6,.03)],.055,rot,smooth=False)
    # Hügel
    rnd=random.Random(3)
    for x,y,r in [(-1.5,1.55,.42),(-1.05,1.7,.3),(1.6,1.6,.36),(1.72,1.1,.28),(-1.62,.1,.26),(1.7,-.05,.24)]: ball(r,(x,y,-.03),gr,scale=(1,1,.62))
    def turmhaus(x,y,s=1,z=0):
        for dx in (-.2,.2):
            cyl(.13*s,.62*s,(x+dx*s,y,z),mau,seg=28); cyl(.185*s,.26*s,(x+dx*s,y,z+.62*s),dach,r2=.004,seg=28)
            box(.045*s,.02,.11*s,(x+dx*s,y-.128*s,z+.36*s),lin,0); box(.02,.045*s,.11*s,(x+dx*s+.128*s,y,z+.36*s),lin,0)
        box(.3*s,.2*s,.36*s,(x,y,z),mau,.008); d=prism([(-.13*s,0),(.13*s,0),(0,.14*s)],.32*s,(0,0,0),dach,.005); d.matrix_world=Matrix.Translation((x-.16*s,y,z+.36*s))@Matrix.Rotation(math.radians(90),4,'Z')@Matrix.Rotation(math.radians(90),4,'X')
        box(.09*s,.02,.17*s,(x,y-.1*s,z),lin,0)
    turmhaus(-1.35,-.18,.95); turmhaus(.05,-.16,.85); turmhaus(-1.0,1.12,.8)
    # Tempel
    tx,ty=1.12,.55; 
    for i in range(3): box(1.25-.1*i,.95-.1*i,.06,(tx,ty,.06*i),mau,.01)
    for i in range(5):
        for j in (0,1): cyl(.048,.62,(tx-.44+.22*i,ty-.3+.6*j,.18),mau,r2=.04,seg=20)
    for j in range(1,3): cyl(.048,.62,(tx+.44,ty-.3+.2*j,.18),mau,r2=.04,seg=20)
    box(.62,.36,.58,(tx-.06,ty,.18),mat('cella','#EBDDBB',.8),.01); box(1.06,.78,.08,(tx,ty,.8),mau,.008)
    g=prism([(-.44,0),(.44,0),(0,.26)],1.14,(0,0,0),dach,.008); g.matrix_world=Matrix.Translation((tx-.57,ty,.88))@Matrix.Rotation(math.radians(90),4,'Z')@Matrix.Rotation(math.radians(90),4,'X')
    # Aquädukt hinten
    y0=1.42; 
    def arches(z,h,w,cnt,x0,t):
        me=[]
        for i in range(cnt):
            x=x0+i*w; r=w*.36; poly=[(0,0),((w-2*r)/2,0),((w-2*r)/2,h-r-.1)]+[(w/2-r*math.cos(a),h-r-.1+r*math.sin(a)) for a in [math.pi*k/14 for k in range(1,14)]]+[((w+2*r)/2,h-r-.1),((w+2*r)/2,0),(w,0),(w,h),(0,h)]
            o=prism(poly,t,(0,0,0),mat('aq','#E9D3A4',.85),.006); o.matrix_world=Matrix.Translation((x,y0+t/2,z))@Matrix.Rotation(math.radians(90),4,'X')
    arches(0,.72,.5,7,-1.62,.2); arches(.72,.42,.25,14,-1.62,.16); box(3.54,.24,.06,(.12,y0,.72-.03),mau,.006); box(3.54,.2,.06,(.12,y0,1.14),mau,.006)
    # Zypressen
    zy=mat('zyp','#3F6B4F',.85)
    for x,y,h in [(-.62,-.2,.62),(-.72,.02,.5),(.62,-.1,.6),(.75,-.28,.45),(-1.8,-.9,.45),(1.62,-.95,.55),(1.45,-1.02,.42),(-.2,1.05,.5),(.1,1.1,.62),(-1.72,1.1,.5),(.35,-.95,.4)]:
        ball(.1,(x,y,h*.52),zy,scale=(1,1,h*4.6),seg=20); cyl(.02,.08,(x,y,0),lin,seg=8)
def wuerfel():
    platte(mat('tinte','#13212F',.5),mat('tinte2','#0B1520',.65),mat('tinte3','#060C13',.8))
    # Rubikon
    n=70; L=[(-1.985+3.97*i/n, -1.18+.17*math.sin(-1.985*1.5+3.97*i/n*1.9)) for i in range(n+1)]
    prism(L+[(x,y-.46-.06*math.sin(x*2.7)) for x,y in reversed(L)],.014,(0,0,0),mat('rubikon','#3C8CB8',.07,spec=.9),0)
    # Würfel
    s=1.28; rot=mat('wrot','#C8141E',.16,coat=1,spec=.6); w=mat('auge','#FFFFFF',.35)
    M=Matrix.Translation((.62,-.55,s/2+.004))@Matrix.Rotation(math.radians(17),4,'Z')
    o=box(s,s,s,(0,0,0),rot,.17,seg=8); o.data.transform(Matrix.Translation((0,0,-s/2))); o.matrix_world=M
    a=.31
    P={1:[(0,0)],2:[(-a,-a),(a,a)],3:[(-a,-a),(0,0),(a,a)],4:[(-a,-a),(a,-a),(-a,a),(a,a)],5:[(-a,-a),(a,-a),(-a,a),(a,a),(0,0)],6:[(-a,-a),(a,-a),(-a,0),(a,0),(-a,a),(a,a)]}
    def auge(face,num):
        for u,v in P[num]:
            u*=.92;v*=.92
            p={'z':(u,v,s/2),'x':(s/2,u,v),'y':(u,-s/2,v)}[face]; sc={'z':(1,1,.12),'x':(.12,1,1),'y':(1,.12,1)}[face]
            b=ball(.115,(0,0,0),w,24); b.matrix_world=M@Matrix.Translation(p)@Matrix.Diagonal((*sc,1))
    auge('z',5); auge('x',3); auge('y',1)
    # Glockenkurve aus Kugeln
    from math import comb
    r=.133; c=[round(comb(12,k)/comb(12,6)*10) for k in range(1,12)]; c=[max(1,x) for x in c]
    el=mat('elf','#F6F1E4',.22,coat=.7); og=mat('ora','#F2A33A',.22,coat=.7)
    y=1.42; x0=-(len(c)-1)/2*.31-.05
    box(3.62,.42,.09,(x0+(len(c)-1)/2*.31,y,0),mat('leiste','#25384B',.4),.03)
    for i,k in enumerate(c):
        for j in range(k): ball(r,(x0+i*.31,y,.09+r+j*2*r),og if abs(i-5)<=1 else el,28)
    pts=[]; 
    for i in range(121):
        t=-5.4+10.8*i/120; pts.append((x0+(t+5)*.31,y-.17,.09+2*r*10*math.exp(-t*t/(2*1.73**2))+.06))
    tube(pts,.026,mat('kurve','#5BC4E8',.3,emit=1.6))
    # Trittsteine
    for x,yy in [(-1.25,-1.12),(-1.2,-1.38),(-1.16,-1.62)]: cyl(.13,.05,(x,yy,0),mat('stein','#8FA0AE',.8),seg=9,bev=.015)
    for x,yy,a in [(-1.25,.25,20),(-.75,-.15,50)]:
        o=box(.36,.36,.36,(0,0,0),el,.05,seg=5); o.data.transform(Matrix.Translation((0,0,-.18))); m=Matrix.Translation((x,yy,.183))@Matrix.Rotation(math.radians(a),4,'Z'); o.matrix_world=m
        for (f,k) in (('z',2 if a>30 else 6),('x',4),('y',5)):
            for u,v in P[k]:
                u*=.27;v*=.27; p={'z':(u,v,.18),'x':(.18,u,v),'y':(u,-.18,v)}[f]; sc={'z':(1,1,.12),'x':(.12,1,1),'y':(1,.12,1)}[f]
                b=ball(.03,(0,0,0),mat('augd','#13212F',.4),14); b.matrix_world=m@Matrix.Translation(p)@Matrix.Diagonal((*sc,1))
def flug():
    vorher=set(bpy.data.objects)
    platte(mat('vorfeld','#1B2438',.75),mat('vf2','#10182A',.8),mat('vf3','#080D19',.85))
    we=mat('mark','#F3F5F8',.6); am=mat('lampe','#FFB547',.4,emit=9); wl=mat('lampew','#FFFFFF',.4,emit=5)
    box(3.86,.86,.02,(0,-.75,0),mat('piste','#2E3850',.8),.004)
    for i in range(9): box(.24,.035,.004,(-1.35+i*.36,-.75,.021),we,0)
    for i in range(6): box(.28,.05,.004,(1.68,-1.05+i*.12,.021),we,0)
    for i in range(13):
        for y in (-1.22,-.28): ball(.028,(-1.8+i*.3,y,.03),am if i<11 else wl,14)
    for i in range(6): ball(.024,(-1.05+i*.02,-.1+i*.22,.03),mat('taxi','#4D8DFF',.4,emit=6),12)
    prism([(-.95,-.3),(-.62,-.3),(-.45,.9),(-.8,.9)],.014,(0,0,0),mat('piste','#2E3850',.8),0)
    # Terminal und Tower
    box(1.7,.55,.34,(.75,1.35,0),mat('term','#DDE4EE',.4),.05); box(1.72,.02,.15,(.75,1.07,.1),mat('glas','#FFD08A',.2,emit=2.4),0); box(.02,.44,.15,(-.105,1.35,.1),mat('glas','#FFD08A',.2,emit=2.4),0); box(1.8,.66,.05,(.75,1.35,.34),mat('dachw','#F3F5F8',.4),.02)
    cyl(.13,1.15,(-1.25,1.3,0),mat('term','#DDE4EE',.4),r2=.1); cyl(.17,.08,(-1.25,1.3,1.15),mat('dachw','#F3F5F8',.4),r2=.27); cyl(.25,.2,(-1.25,1.3,1.23),mat('glas2','#FFC772',.15,emit=2),r2=.3,seg=10); cyl(.33,.05,(-1.25,1.3,1.43),mat('dachw','#F3F5F8',.4)); cyl(.012,.35,(-1.25,1.3,1.48),we); ball(.03,(-1.25,1.3,1.85),mat('rotl','#FF4438',.4,emit=9),12)
    # Flugzeug
    B=[]; add=B.append; ws=mat('rumpf','#FBFCFE',.22,coat=.8); og=mat('leitw','#FFB03A',.3,coat=.6); gr=mat('trieb','#C6CFDB',.3,metal=.3); dk=mat('fensterd','#1B2740',.2)
    prof=[(-1.0,.012),(-.93,.05),(-.78,.10),(-.55,.145),(-.3,.155),(.45,.155),(.62,.148),(.76,.122),(.86,.08),(.92,.035),(.935,.003)]
    me=bpy.data.meshes.new('r'); bm=bmesh.new(); ring=[]
    for x,r in prof: ring.append([bm.verts.new((x,r*math.cos(a),r*math.sin(a)+(.07*max(0,-x-.45)))) for a in [2*math.pi*k/36 for k in range(36)]])
    for a,b in zip(ring,ring[1:]):
        for k in range(36): bm.faces.new((a[k],b[k],b[(k+1)%36],a[(k+1)%36]))
    bm.faces.new(ring[0]); bm.faces.new(list(reversed(ring[-1]))); bmesh.ops.recalc_face_normals(bm,faces=bm.faces); bm.to_mesh(me); bm.free(); add(obj(me,'r',ws,smooth=True))
    def fl(poly,h,m,T): o=prism(poly,h,(0,0,0),m,.008); o.matrix_world=T; add(o)
    for sgn in (1,-1):
        fl([(.28,.1*sgn),(-.12,.1*sgn),(-.42,1.02*sgn),(-.28,1.04*sgn)],.028,ws,Matrix.Translation((0,0,-.07))@Matrix.Rotation(math.radians(5*sgn),4,'X'))
        fl([(-.72,.03*sgn),(-.93,.03*sgn),(-1.05,.4*sgn),(-.96,.41*sgn)],.02,ws,Matrix.Translation((0,0,.05)))
        fl([(0,0),(.1,0),(-.03,.16),(-.1,.16)],.015,og,Matrix.Translation((-.33,1.035*sgn,.012))@Matrix.Rotation(math.radians(90),4,'X'))
        e=cyl(.068,.3,(0,0,0),gr,r2=.055,seg=28,bev=.01); e.matrix_world=Matrix.Translation((.02,.38*sgn,-.13))@Matrix.Rotation(math.radians(90),4,'Y'); add(e)
        e=cyl(.055,.012,(0,0,0),dk,seg=28); e.matrix_world=Matrix.Translation((.318,.38*sgn,-.13))@Matrix.Rotation(math.radians(90),4,'Y'); add(e)
        for i in range(15):
            b=ball(.018,(0,0,0),dk,10); b.matrix_world=Matrix.Translation((-.5+i*.07,.1515*sgn,.035))@Matrix.Diagonal((.8,.25,1.2,1)); add(b)
    fl([(-.62,.1),(-.95,.1),(-1.12,.52),(-.97,.52)],.026,og,Matrix.Translation((0,.013,0))@Matrix.Rotation(math.radians(90),4,'X'))
    b=box(.09,.2,.05,(0,0,0),dk,.02); b.matrix_world=Matrix.Translation((.77,0,.065))@Matrix.Rotation(math.radians(32),4,'Y'); add(b)
    T=Matrix.Translation((.45,-.75,1.55))@Matrix.Rotation(math.radians(-16),4,'Y')@Matrix.Rotation(math.radians(8),4,'X')@Matrix.Scale(1.34,4)
    for o in B: o.matrix_world=T@o.matrix_world
    bpy.context.view_layer.update()
    R=Matrix.Rotation(math.radians(90),4,'Z')
    for o in set(bpy.data.objects)-vorher: o.matrix_world=R@o.matrix_world
