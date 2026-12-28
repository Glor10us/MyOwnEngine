import {MEN_DEFS} from './men.js';import {KNIGHT_DEFS} from './knight.js';import {owl} from './owl.js';
const IV='#f3e8d2',DK='#3f4a45',GN='#6fae48';
const owlFn=`void owlFn(vec3 p){ ${owl('happy').scene} }`;
const men=[ // [tên, x, z, cỡ, xoay, màu, bóng]
 ['rook',4.35,.55,1.12,0,IV],['knight',1.55,1.75,1.08,-.35,IV],['queen',6.55,-1.6,1.12,0,IV],['king',2.65,-2.3,1.18,.3,IV],
 ['pawn',3.05,3.35,1.02,0,IV],['pawn',6.35,2.6,1.02,0,IV],['bishop',.10,-1.15,1.02,-.5,DK],['pawn',-1.15,.95,.98,0,DK],['rook',-1.7,-4.2,1.0,0,DK],
];
const height={rook:2.3,knight:3,queen:3,king:3.5,pawn:2.3,bishop:3};
const place=men.map(([m,x,z,s,a,c])=>{const h=height[m]*s/2;return`{ vec3 k=p-vec3(${x.toFixed(2)},0,${z.toFixed(2)}); float far=box(k-vec3(0,${h.toFixed(2)},0),vec3(${(1.12*s).toFixed(2)},${h.toFixed(2)},${(1.12*s).toFixed(2)}),.2); if(far<D){ if(far>.5){ D=far; } else PUT(${m}(ry(k,${a.toFixed(2)})/${s.toFixed(2)},${c},.55); D*=${s.toFixed(2)};) } }`}).join('\n');
const lamps=[[.55,4.35,-.9,.50],[6.35,4.55,.9,.52],[-2.7,4.3,-6,.55],[4.3,5.35,-6.5,.55],[-6.9,3.1,-15,.62],[-11.5,4.6,-9,.62]];
const lantern=([x,y,z,s])=>`{ vec3 k=(p-vec3(${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}))/${s.toFixed(2)}; float far=length(k-vec3(0,-.2,0))-1.9; if(far*${s.toFixed(2)}<D){ if(far>.6) D=far*${s.toFixed(2)}; else PUT(lamp(k); D*=${s.toFixed(2)};) } }`;
export const HERO={size:[1400,500],cam:{from:[-2.3,3.15,21],to:[-.95,2.42,0],fov:15.8,aperture:.06,focus:20.4},bloom:[.85,7,.55],bound:[0,0,-20,70],steps:220,relax:.8,bounces:6,opaque:true,mirror:5,clamp:8,falloff:'(1./(dist*dist))',neps:.0025,eps:.0015,tone:'neutral',
 studio:{reflect:0,skyTop:['#12304a',.5],skyLow:['#2a5a5c',.5],lights:[[13,24,-34,4,'#cfe4ff',2300],...lamps.slice(0,3).map(([x,y,z,s])=>[x,y,z,s*1.06,'#ff8a35',s*s*46]),[-8,10,16,2.6,'#ffe2c2',265]]},
 defs:`#define PUT(code) { float d0=D,g0=G,e0=E; vec3 c0=C; D=1e9; E=0.; code if(d0<D){ D=d0; C=c0; G=g0; E=e0; } }
 const vec3 EYE=#33291f;
 float hash(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
 float noise(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y); }
 ${MEN_DEFS}${KNIGHT_DEFS}${owlFn}
 void lamp(vec3 k){ float a=atan(k.x,k.z), y=k.y; float r=.98+.035*abs(cos(a*7.)); float b=ell(k/vec3(r,1.,r),vec3(.92,.80,.92)); D=b; C=mix(#f2380f,#ff9a3a,smoothstep(-.9,.55,-abs(y)*1.2+.45)); E=1.75*(.50+.50*pow(abs(cos(a*7.)),.7))*(1.-.5*y*y); G=0.;
   add(cyl(k-vec3(0,.78,0),.40,.07,.03),#c98a2e,.8); add(cyl(k-vec3(0,-.78,0),.40,.07,.03),#c98a2e,.8); add(cap(k,vec3(0,.8,0),vec3(0,1.5,0),.03),#c98a2e,.5); add(sph(k-vec3(0,-.98,0),.10),#e8453c,.4); add(rcone(k,vec3(0,-1.05,0),vec3(0,-1.72,0),.06,.13),#e8453c,.2); }
 float karst(vec3 p,vec3 c,float w,float h){ vec3 k=p-c; float d=ell(k-vec3(0,h*.35,0),vec3(w,h*.65,w*.8)); d=smin(d,ell(k-vec3(w*.42,h*.16,0),vec3(w*.72,h*.46,w*.7)),w*.35); d=smin(d,ell(k-vec3(-w*.5,h*.08,w*.1),vec3(w*.62,h*.34,w*.6)),w*.35); return d+.10*w*(noise(k.xy*vec2(2.6,1.0)/w*2.+c.x)-.5)*1.2; }`,
 scene:`D=1e9; C=vec3(0);
  { vec3 b=ry(p-vec3(4.4,-.28,-1.2),.30); float slab=box(b,vec3(7.4,.26,6.2),.10); add(slab,#7a4a30,.45); float top=box(b-vec3(0,.24,0),vec3(7.05,.045,5.85),.02); if(top<D){ vec2 u=b.xz/1.76; float ch=mod(floor(u.x+20.)+floor(u.y+20.5),2.); add(top,ch>.5?#e9ebcf:${GN},.62); } }
  ${place}
  { vec3 k=(p-vec3(4.35,3.42,.55))/.80; float far=length(k)-1.75; if(far*.8<D){ if(far>.4) D=far*.8; else PUT(owlFn(ry(k,-.22)); D*=.80;) } }
  ${lamps.map(lantern).join('\n')}
  if(p.z<-26.){ float m=karst(p,vec3(-27.,-1.,-46.),5.4,8.6); m=min(m,karst(p,vec3(-16.5,-1.,-54.),4.6,6.2)); m=min(m,karst(p,vec3(-7.5,-1.,-47.),4.2,7.6)); m=min(m,karst(p,vec3(1.8,-1.,-58.),5.0,4.0)); m=min(m,karst(p,vec3(11.5,-1.,-52.),4.6,6.6)); m=min(m,karst(p,vec3(20.,-1.,-46.),5.4,9.4)); m=min(m,karst(p,vec3(31.,-1.,-52.),6.,8.)); add(m*.7,mix(#2f6b52,#5d8f6a,noise(p.xy*.9)),.05); } else add(max(p.z+34.,.6),vec3(.1),.0);
  add(p.y+.62,#07343a,1.);`,
 bump:`if(p.y<-.55){ vec2 u=p.xz; float e=.05; vec2 s=vec2(1.1,2.6); float h0=noise(u*s)+.5*noise(u*s*2.3+4.), hx=noise((u+vec2(e,0))*s)+.5*noise((u+vec2(e,0))*s*2.3+4.), hz=noise((u+vec2(0,e))*s)+.5*noise((u+vec2(0,e))*s*2.3+4.); float k=.030*exp(-length(p.xz)*.012); n=normalize(vec3(-(hx-h0)/e*k,1.,-(hz-h0)/e*k)); } return n;`,
 fog:`float d=max(0.,t-24.); float a=1.-exp(-d*.030); vec3 f=mix(vec3(.030,.115,.130),vec3(.10,.22,.22),smoothstep(-.3,.8,rd.x)); return vec4(f,a*.92);`,
 sky:`float y=d.y; vec3 c=mix(vec3(.050,.155,.165),vec3(.006,.022,.045),smoothstep(-.02,.16,y)); vec3 m=normalize(vec3(26,34,-46)-vec3(0,0,0)); vec3 md=normalize(vec3(.052,.046,-1.)); float a=length(d-md); if(spec){ { vec2 u=(d.xy/abs(d.z)-md.xy/abs(md.z))*62.; float ma=smoothstep(.45,.75,noise(u*1.1+3.))*.26+smoothstep(.5,.8,noise(u*2.3+9.))*.14; c+=vec3(1.,.95,.78)*(1.02-ma)*smoothstep(.0312,.0300,a)*(depth>0?9.:1.); } vec2 g=d.xy/abs(d.z)*62.; vec2 i=floor(g); float s=hash(i); if(s>.93&&y>.02&&a>.05){ vec2 o=fract(g)-.5-.3*(vec2(hash(i+3.),hash(i+7.))-.5); c+=vec3(.75,.85,1.)*smoothstep(.10,.02,length(o))*(s-.93)*14.; } } c+=vec3(.40,.44,.34)*exp(-a*13.)*.42+vec3(.14,.27,.25)*exp(-a*5.)*.30; return c;`,
};
export const SCENES={hero:HERO};
