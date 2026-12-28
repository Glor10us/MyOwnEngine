import {STUDIO} from './owl.js';
const f=(n)=>n<0?`(${Number(n).toFixed(3)})`:Number(n).toFixed(3);
// Khung chung của một người: đầu, tai, mũi, mắt, lông mày, miệng, cổ, vai.
export function human({skin,hairFirst='',hair='',eyes={},brow={},mouth='smile',nose=1,blush=.5,shirt,extra='',ears=1,neck=1,cam,lash=0}){
 const e={x:.30,y:.05,rx:.082,ry:.118,c:'#24160f',closed:0,...eyes}, b={c:'#3a2620',in:.30,out:.30,r:.034,x0:.17,x1:.45,...brow};
 const mouths={
  smile:`{ vec2 m=vec2(p.x,-(p.y+.21)); float a=arc(m,.80,.20,.021); if(p.z>.3) paint(a,#8a3a2c,.007); }`,
  small:`{ vec2 m=vec2(p.x,-(p.y+.27)); float a=arc(m,.75,.13,.020); if(p.z>.3) paint(a,#8a3a2c,.007); }`,
  open:`{ vec2 m=vec2(p.x,p.y+.29); float a=max(length(m*vec2(1.,.92))-.185,m.y)-.018; if(p.z>.3){ paint(a,#7c2a22,.007); paint(max(length(m+vec2(0,.17))-.10,a+.012),#ee7f74,.007); paint(max(max(length(m*vec2(1.,.92))-.165,m.y+.012),-m.y-.055),#fffaf0,.006);} }`,
  smirk:`{ vec2 m=vec2(p.x+.03,-(p.y+.18)); m=rot(-.22)*m; float a=arc(m,.62,.22,.021); if(p.z>.3) paint(a,#8a3a2c,.007); }`,
  lips:`{ vec2 m=vec2(p.x,p.y+.36); float u=length(vec2(abs(m.x)-.048,m.y-.012)*vec2(1.,1.35))-.062, l=length(m*vec2(.62,1.3)+vec2(0,.04))-.058; if(p.z>.3){ paint(min(u,l),#d2433f,.008); paint(abs(m.y+.008+abs(m.x)*-.06)-.006+smoothstep(.09,.13,abs(m.x))*.02,#8f2624,.005);} }`,
  none:'',
 };
 return{cam:cam??{from:[0,.25,10],to:[0,-.13,0],fov:17.6},bound:[0,-.1,0,2.35],studio:STUDIO,relax:.8,scene:`
  vec3 q=mir(p); float sd=p.x<0.?1.:-1.; vec3 SK=${skin};
  D=ell(p-vec3(0,.10,0),vec3(.84,.90,.80)); C=SK; G=.28; fuse(ell(p-vec3(0,-.26,.08),vec3(.68,.56,.64)),.28);
  ${ears?`mold(ell(q-vec3(.83,-.02,-.02),vec3(.13,.19,.10)),SK*.94,.25,.05);`:''}
  ${neck?`mold(cap(p,vec3(0,-.6,-.05),vec3(0,-1.25,-.08),.29),SK*.92,.25,.06);`:''}
  mold(ell(p-vec3(0,-.09,.83),vec3(.10,.08,.10)*${f(nose)}),SK*vec3(1.03,.96,.93),.3,.06);
  if(p.z>0.&&${f(blush)}>0.){ float bl=1.-smoothstep(-.10,.10,length((q.xy-vec2(.50,-.19))*vec2(1.,1.25))-.10); C=mix(C,#f07a68,bl*${f(blush)}); }
  ${mouths[mouth]}
  ${e.closed?`{ vec2 a=q.xy-vec2(${f(e.x)},${f(e.y-.05)}); if(p.z>.2) paint(arc(a,1.05,.115,.024),#3a241a,.007); }`:`{ float ey=ell(q-vec3(${f(e.x)},${f(e.y)},${f(e.z??.745)}),vec3(${f(e.rx)},${f(e.ry)},.06)); add(ey,${e.c},.9); if(D==ey){ vec2 g=p.xy-vec2(-sd*${f(e.x)},${f(e.y)}); paint(length(g-vec2(-.026,.045))-.028,#ffffff,.006); paint(length(g-vec2(.028,-.05))-.013,#ffffff,.005);} }`}
  ${lash?`{ vec3 a=q-vec3(${f(e.x)},${f(e.y)},.77); for(int i=0;i<2;i++){ float k=.55+float(i)*.45; vec2 d=vec2(cos(k),sin(k)); add(rcone(a,vec3(d*vec2(${f(e.rx)},${f(e.ry)}),0.),vec3(d*vec2(${f(e.rx+.055)},${f(e.ry+.055)}),-.03),.013,.006),#24160f,.3);} }`:''}
  add(rcone(q,vec3(${f(b.x0)},${f(b.in)},${f(b.z??.785)}),vec3(${f(b.x1)},${f(b.out)},${f((b.z??.785)-.09)}),${f(b.r)},${f(b.r*.7)}),${b.c},.2);
  ${shirt}
  ${hair}
  ${extra}`};
}
const shoulders=(c,g=.2,w=1.24)=>`float sh=ell(p-vec3(0,-1.78,-.10),vec3(${f(w)},.84,.60)); add(sh,${c},${f(g)});`;
const cap3=(c)=>`float hs=ell(p-vec3(0,.20,-.07),vec3(.94,.94,.90)); vec3 HR=${c};`;
export const PEOPLE={
 l1:human({skin:'#f6c9a4',eyes:{rx:.098,ry:.135,y:.02,x:.32},brow:{in:.27,out:.29,r:.024,c:'#5a3a2c'},mouth:'open',blush:.75,nose:.8,
  shirt:shoulders('#f9c93f')+`{ vec3 k=q-vec3(.27,-1.10,.36); k=rz(k,.5); add(box(k,vec3(.26,.10,.07),.06),#fff8ea,.25); }`,
  hair:cap3('#3b2620')+`{ float cutb=box(p-vec3(0,-.42,.75),vec3(.70,.80,.62),.16); add(smax(hs,-cutb,.05),HR,.45);
   for(int i=0;i<4;i++){ float x=-.46+float(i)*.305; float gr=length(vec2(p.x-x,max(0.,.36-p.y)))-.012; if(p.z>.3&&D==smax(hs,-cutb,.05)) paint(max(gr,p.y-.70),HR*.55,.012);} 
   float pg=ell(q-vec3(1.10,.34,-.12),vec3(.30,.36,.28)); pg=smin(pg,rcone(q,vec3(1.14,.2,-.12),vec3(1.24,-.36,-.08),.24,.07),.12); add(pg,HR,.45); add(ell(q-vec3(.88,.52,-.10),vec3(.12,.13,.13)),#e8483c,.5);
   add(ell(rz(q-vec3(.93,.72,-.02),.7),vec3(.19,.09,.08)),#e8483c,.5); add(ell(rz(q-vec3(.80,.72,.02),-.5),vec3(.17,.09,.08)),#e8483c,.5);} `}),
 l1b:human({skin:'#cf9468',eyes:{closed:1},brow:{c:'#d9d5cf',r:.055,in:.27,out:.23,x1:.48},mouth:'none',blush:.30,nose:1.35,
  shirt:shoulders('#6b4a36')+`{ vec3 k=p-vec3(0,-.98,.02); k=rx(k,.22); float s=tor(k,.47,.20); s=smin(s,rcone(p,vec3(.25,-1.06,.44),vec3(.36,-1.75,.60),.17,.20),.08); float ck=step(.5,fract((p.x+p.y)*2.6))+step(.5,fract((p.x-p.y)*2.6)); add(s,ck>1.5?#22201f:ck>.5?#8b8782:#f4f1ea,.12);} `,
  hair:cap3('#c9c5bf')+`{ float s=smax(hs,p.y-.34,.1); s=smax(s,-(ell(p-vec3(0,-.1,.72),vec3(.80,.9,.75))),.06); add(s,HR,.2);
   float mu=rcone(q,vec3(.05,-.24,.80),vec3(.34,-.33,.66),.085,.04); add(mu,HR*1.08,.2); vec2 m=vec2(p.x,-(p.y+.26)); float a=arc(m,.62,.20,.020); if(p.z>.3&&D<.05) paint(a,#7c3527,.007);
   for(int i=0;i<2;i++){ vec2 w=q.xy-vec2(.55,.06+float(i)*-.08); if(p.z>.2) paint(seg(w,vec2(-.02,0),vec2(.07,.03-float(i)*.05),.007),SK*.62,.006);} }`}),
 l2:human({skin:'#f0bd91',eyes:{rx:.092,ry:.125,x:.31},brow:{in:.33,out:.31,r:.032},mouth:'open',blush:.65,nose:.95,
  shirt:`float sh=ell(p-vec3(0,-1.78,-.10),vec3(1.18,.84,.60)); add(sh,SK*.95,.25); { float y=sh-.03; y=smax(y,length((p.xy-vec2(0,-1.95))*vec2(1.,.9))-.86,.03); y=smax(y,-p.z,.02); add(y,#e2392f,.3); add(cap(q,vec3(.22,-1.16,.30),vec3(.36,-.86,-.05),.028),#e2392f,.3); vec2 d=p.xy-vec2(0,-1.44); if(D==y) paint(abs(length(d)-.16)-.018,#ffd35a,.008);} `,
  hair:`{ vec3 HR=#2a1d1a; float sc=1.-smoothstep(-.12,.2,.52-p.y-.10*abs(p.x)); if(p.y>.3) C=mix(C,SK*vec3(.80,.80,.84),.45*sc);
   float t=ell(p-vec3(0,.98,.26),vec3(.30,.20,.30)); t=smin(t,rcone(p,vec3(.02,1.02,.36),vec3(-.12,.72,.70),.17,.05),.1); t=smin(t,rcone(p,vec3(0,1.05,.22),vec3(.16,1.26,.20),.12,.03),.08); add(t,HR,.45);
   add(ell(q-vec3(.80,.36,.06),vec3(.10,.17,.17)),HR,.45);} `}),
 l2a:human({cam:{from:[0,.6,10.6],to:[0,.10,0],fov:18.6},skin:'#efbf95',lash:1,eyes:{rx:.082,ry:.11,y:.0},brow:{in:.25,out:.23,r:.024,c:'#2f2220'},mouth:'smile',blush:.6,nose:.85,
  shirt:shoulders('#a274d6')+`{ float v=abs(p.x)-.012; if(D==sh&&p.z>0.) paint(max(v,p.y+1.05),#6f47a3,.008); add(ell(p-vec3(0,-1.50,.52),vec3(.045)),#f4e7ff,.6);} `,
  hair:cap3('#221a1c')+`{ add(smax(hs,-ell(p-vec3(0,-.30,.80),vec3(.70,.78,.72)),.05),HR,.55); add(rcone(q,vec3(.76,-.15,.06),vec3(.62,-1.30,.40),.18,.13),HR,.55);
   vec3 h=rz(rx(p-vec3(0,.52,-.05),-.12),.05); float r=1.46*(1.-(h.y)/1.02); float co=max((length(h.xz)-r)*.55,-h.y); co=abs(co)-.018; co=smax(co,-h.y-.01,.02); vec3 ST=#ecd49a; float w=.5+.5*sin(length(h.xz)*42.); add(co,mix(ST,ST*.82,w*.55),.25); if(D==co) paint(abs(length(h.xz)-1.43)-.03,#c69a52,.01);
   add(length(vec2(length((q-vec3(0,.28,.08)).xy*vec2(1.,.72))-.80,p.z-.30))-.026+step(.45,p.y),#d970a8,.3);} `}),
 l2b:human({skin:'#f7cfae',lash:1,eyes:{rx:.086,ry:.12},brow:{in:.30,out:.27,r:.022,c:'#33221e'},mouth:'lips',blush:.55,nose:.8,
  shirt:shoulders('#f7a8b8')+`{ add(cyl(p-vec3(0,-.98,-.05),.335,.16,.05),#f7a8b8,.25); vec2 d=vec2(mod(p.x+.2,.4)-.2,mod(p.y+.1,.36)-.18); if(D==sh) paint(length(d)-.045,#fff3f4,.01);} `,
  hair:cap3('#2a1c1d')+`{ float h=smax(hs,-ell(p-vec3(0,-.26,.84),vec3(.66,.86,.76)),.06); h=smin(h,ell(p-vec3(0,-.55,-.50),vec3(1.0,1.15,.42)),.15); h=smin(h,rcone(q,vec3(.80,-.05,-.05),vec3(.86,-1.35,.02),.20,.24),.12); add(h,HR,.55); if(D==h&&p.y>.5) paint(abs(p.x-.02)-.008,HR*.5,.012);
   vec3 k=p-vec3(-.80,.42,.42); k=ry(k,.75); add(sph(k-vec3(0,0,.05),.07),#e0762a,.4); for(int i=0;i<5;i++){ float a=float(i)*1.2566+.3; add(ell(rz(k,a)-vec3(0,.13,0),vec3(.095,.115,.045)),#ffd23f,.35);} }`}),
 l2c:human({skin:'#dda679',eyes:{rx:.075,ry:.10},brow:{in:.29,out:.27,r:.050,c:'#2c2220'},mouth:'none',blush:.35,nose:1.25,
  shirt:shoulders('#3f7fc4')+`{ vec3 k=q-vec3(.24,-1.06,.38); k=rz(k,.62); add(box(k,vec3(.27,.10,.07),.05),#2f66a3,.25); if(D==sh&&p.z>0.) paint(max(abs(p.x)-.10,-p.y-1.62),#2f66a3,.01); add(sph(p-vec3(0,-1.36,.50),.035),#f3f3f3,.5);} `,
  hair:cap3('#2c2220')+`{ add(smax(smax(hs,p.y-.45,.05),-ell(p-vec3(0,-.25,.80),vec3(.76,.9,.72)),.05),HR,.4);
   float mu=rcone(q,vec3(.06,-.235,.80),vec3(.30,-.30,.68),.075,.035); add(mu,HR,.35); { vec2 m=vec2(p.x,-(p.y+.24)); float a=arc(m,.60,.20,.020); if(p.z>.3&&D!=mu) paint(a,#7c3527,.007); }
   vec3 h=rx(p-vec3(0,.62,.02),.10); vec3 CP=#8a6a48; float b=ell(h-vec3(0,.14,-.06),vec3(1.02,.42,.98)); b=smax(b,-(h.y+.14),.06); add(b,CP,.15); if(D==b){ float w=max(sin(p.x*26.),sin(p.z*26.)); C*=1.-.13*smoothstep(.6,1.,w);} float br=ell(h-vec3(0,-.09,.80),vec3(.62,.07,.36)); add(br,CP*.75,.2); add(sph(h-vec3(0,.56,-.06),.065),CP*.8,.2);} `}),
 l3:human({skin:'#f1c39c',eyes:{rx:.080,ry:.112},brow:{in:.27,out:.32,r:.036,c:'#33211b'},mouth:'smirk',blush:.35,nose:1,
  shirt:shoulders('#ee7a34')+`{ float hd=tor(rx(p-vec3(0,-1.08,-.08),.20),.52,.19); add(hd,#d9662a,.15); add(rcone(q,vec3(.17,-1.18,.52),vec3(.19,-1.62,.56),.028,.028),#fff4e4,.3); } `,
  hair:cap3('#3a241c')+`{ float h=smax(hs,-ell(p-vec3(0,-.36,.78),vec3(.78,.86,.74)),.05); add(h,HR,.4); float t=ell(rz(p-vec3(-.02,.94,.22),-.18),vec3(.78,.30,.55)); t=smin(t,rcone(p,vec3(-.45,.90,.50),vec3(.42,1.10,.62),.24,.20),.15); t=smin(t,rcone(p,vec3(.3,1.05,.55),vec3(.72,1.18,.35),.18,.06),.12); mold(t,HR*1.15,.45,.08); for(int i=0;i<4;i++){ vec2 u=vec2(-.42+float(i)*.25,.82); if(p.z>.2&&p.y>.62) paint(seg(p.xy,u,u+vec2(.22,.26),.008),HR*.6,.012);} 
   float bd=length(vec2(length(p.xy-vec2(0,.12))-1.04,p.z+.04))-.055; bd=max(bd,-(p.y-.05)); add(bd,#2b2f36,.6); add(cyl(rz(q-vec3(.97,-.02,-.02),1.5708),.25,.10,.05),#2b2f36,.6); add(cyl(rz(q-vec3(1.07,-.02,-.02),1.5708),.17,.04,.03),#f5b83d,.6);} `}),
 l4:human({skin:'#edbd94',eyes:{rx:.072,ry:.10},brow:{in:.33,out:.33,r:.034,c:'#2b201d'},mouth:'smile',blush:.35,nose:1.05,
  shirt:shoulders('#3b5a4c')+`{ float v=max(abs(p.x)-.36-(p.y+1.0)*.42,-p.z); if(D==sh) paint(v,#fbfaf4,.01); vec3 k=q-vec3(.18,-1.03,.40); k=rz(k,.72); add(box(k,vec3(.22,.09,.06),.04),#ffffff,.25); add(rcone(p,vec3(0,-1.10,.50),vec3(0,-1.16,.52),.075,.06),#c93a32,.35); add(rcone(p,vec3(0,-1.20,.52),vec3(0,-1.85,.60),.05,.13),#c93a32,.35);} `,
  hair:cap3('#29201f')+`{ float h=smax(hs,-ell(p-vec3(.06,-.34,.80),vec3(.80,.88,.74)),.05); float t=ell(rz(p-vec3(.10,.80,.20),.16),vec3(.82,.26,.66)); h=smin(h,t,.10); add(h,HR,.6); if(D==h&&p.y>.55) paint(seg(p.xy,vec2(-.44,.62),vec2(-.36,1.05),.010),HR*.4,.012);
   vec2 g=q.xy-vec2(.315,.03); float r=abs(length(max(abs(g)-vec2(.10,.05),0.))-.135)-.024; float gl=max(r,abs(p.z-.86+.10*q.x*q.x)-.022); add(gl,#1d1f24,.8); add(cap(p,vec3(-.09,.07,.87),vec3(.09,.07,.87),.02),#1d1f24,.8); add(cap(q,vec3(.54,.07,.82),vec3(.84,.06,.08),.02),#1d1f24,.8);} `}),
 l4b:human({skin:'#f7cda8',lash:1,eyes:{rx:.084,ry:.115},brow:{in:.29,out:.27,r:.024,c:'#5a3222'},mouth:'smile',blush:.6,nose:.85,
  shirt:shoulders('#f0e3cb')+`add(cyl(p-vec3(0,-.98,-.05),.40,.20,.10),#f0e3cb,.12);`,
  hair:cap3('#7a432a')+`{ float h=smax(hs,-ell(p-vec3(.05,-.30,.86),vec3(.66,.80,.78)),.05); float s=ell(q-vec3(.70,-.34,-.02),vec3(.32,.62,.56)); h=smin(h,s,.15); h=smin(h,ell(p-vec3(0,-.30,-.45),vec3(.95,.72,.42)),.15); h=smax(h,-(p.y+.86),.08); add(h,HR,.55);
   vec3 b=rz(rx(p-vec3(.10,.80,-.05),-.12),-.20); float be=ell(b-vec3(.08,.12,0),vec3(1.02,.34,.94)); add(be,#d23c46,.12); add(tor(b-vec3(-.02,-.10,.02),.80,.075),#b52f3a,.12); add(cap(b,vec3(.08,.42,0),vec3(.12,.60,0),.045),#d23c46,.12);} `}),
 l5:human({skin:'#f3c6a2',lash:1,eyes:{rx:.078,ry:.105},brow:{in:.30,out:.28,r:.024,c:'#2b1d1e'},mouth:'lips',blush:.40,nose:.9,
  shirt:shoulders('#8c2f4a')+`{ float v=max(abs(p.x)-.30-(p.y+1.0)*.40,-p.z); if(D==sh) paint(v,#fdf4ea,.01); for(int i=0;i<9;i++){ float a=-1.0+float(i)*.25; add(sph(p-vec3(sin(a)*.42,-1.06-cos(a)*.13,.10+cos(a)*.36),.055),#fff6e6,.9);} vec3 k=q-vec3(.38,-1.34,.44); k=rz(k,1.0); add(box(k,vec3(.30,.09,.05),.04),#a53a58,.2);} `,
  hair:cap3('#241a1f')+`{ float h=smax(hs,-ell(p-vec3(-.06,-.30,.84),vec3(.70,.86,.76)),.05); add(h,HR,.6); float bn=sph(p-vec3(0,1.18,-.18),.36); add(bn,HR,.6); if(D==bn) paint(abs(sin((p.x+p.y*.6)*13.))-.12,HR*.6,.05); add(tor(p-vec3(0,.92,-.14),.25,.055),#f5c04a,.7); add(sph(q-vec3(.90,-.26,.06),.075),#f5c04a,.85);} `}),
 l5b:human({cam:{from:[0,.25,10.2],to:[0,-.16,0],fov:18.2},skin:'#e2b189',eyes:{rx:.070,ry:.085,y:.03},brow:{in:.26,out:.17,r:.062,c:'#f7f4ee',x1:.52},mouth:'none',blush:.35,nose:1.15,
  shirt:shoulders('#28447a')+`add(cyl(p-vec3(0,-1.0,-.05),.37,.14,.05),#28447a,.2); { vec2 d=p.xy-vec2(p.x>0.?.72:-.72,-1.52); if(D==sh&&p.z>0.) paint(min(abs(length(d)-.17)-.018,length(d)-.05),#e8c15a,.008);} `,
  hair:`{ vec3 WH=#f6f3ec; float bd=rcone(p,vec3(0,-.52,.56),vec3(0,-1.40,.74),.34,.07); bd=smin(bd,rcone(q,vec3(.38,-.40,.52),vec3(.12,-.95,.68),.17,.10),.12); if(true){ add(bd,WH,.25); if(D==bd) paint(abs(sin(p.x*21.+sin(p.y*5.)))-.10,WH*.80,.07);} float mu=rcone(q,vec3(.05,-.235,.84),vec3(.44,-.52,.70),.085,.03); add(mu,WH,.25); { vec2 m=p.xy-vec2(0,-.36); if(p.z>.3&&D==bd) paint(length(m*vec2(.75,1.5))-.055,#9c4436,.008); }
   add(smax(ell(p-vec3(0,.16,-.08),vec3(.90,.92,.88)),p.y-.42,.05)+smoothstep(.0,.3,p.z-.05),WH*.92,.25);
   vec3 T=#26283a; for(int i=0;i<4;i++){ float y=.50+float(i)*.145; add(tor(rx(p-vec3(0,y,.0),-.16+float(i)*.03),.80-float(i)*.02,.115),i%2==0?T:T*1.25,.35);} add(ell(p-vec3(0,.98,-.05),vec3(.74,.16,.74)),T*.8,.2);} `}),
};
export const SCENES=PEOPLE;
