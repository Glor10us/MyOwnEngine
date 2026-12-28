// Mô hình 3D của sáu quân cờ. Trục y hướng lên, chân đế nằm trên y=0. c: màu, g: độ bóng (viết trong GLSL là c, g).
export const MEN_DEFS=`
float prof(vec2 q,float y0,float y1,float r0,float r1,float e){ float t=clamp((q.y-y0)/(y1-y0),0.,1.), r=r1+(r0-r1)*pow(1.-t,e); return max((q.x-r)*.72,abs(q.y-(y0+y1)*.5)-(y1-y0)*.5); }
float disc(vec2 q,float y,float r,float h){ vec2 d=abs(vec2(q.x,q.y-y))-vec2(r-h,0.); return length(max(d,0.))+min(max(d.x,d.y),0.)-h; }
float slab(vec2 q,float y0,float y1,float r,float e){ vec2 d=abs(vec2(q.x,q.y-(y0+y1)*.5))-vec2(r,(y1-y0)*.5)+e; return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
vec3 around(vec3 p,float n,float off){ float a=atan(p.x,p.z)+off, s=2.*PI/n; a=mod(a+s*.5,s)-s*.5; float r=length(p.xz); return vec3(r*sin(a),p.y,r*cos(a)); }
void foot(vec2 q,float w,vec3 c,float g){ mold(slab(q,0.,.27,.93*w,.1),c,g,.001); mold(slab(q,.2,.42,.78*w,.1),c,g,.1); }
void pawn(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,.93,c,g); mold(prof(q,.36,1.2,.68,.27,2.1),c,g,.12); mold(disc(q,1.22,.53,.085),c,g,.05); mold(length(q-vec2(0,1.68))-.5,c,g,.06); }
void rook(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,1.,c,g); mold(prof(q,.36,1.5,.74,.47,1.9),c,g,.12); mold(disc(q,1.47,.66,.09),c,g,.06);
  float top=slab(q,1.5,2.18,.72,.06); vec3 a=around(p,6.,PI/6.); top=smax(top,-box(a-vec3(0,2.2,.6),vec3(.13,.26,.6),.03),.04); top=smax(top,-slab(q,1.98,2.6,.46,.04),.05); mold(top,c,g,.05); }
void bishop(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,.95,c,g); mold(prof(q,.36,1.42,.7,.27,2.2),c,g,.12); mold(disc(q,1.36,.56,.085),c,g,.05); mold(disc(q,1.54,.42,.07),c,g,.04);
  float r=.5*sqrt(max(0.,1.-pow(abs((q.y-1.95)/.62),2.2))); float head=smin(ell(vec3(q.x,q.y-1.97,0),vec3(.5,.5,.5)),rcone(vec3(q.x,q.y,0),vec3(0,2.0,0),vec3(0,2.52,0),.44,.1),.1);
  vec3 s=p-vec3(.3,2.3,0); s.xy=rot(.72)*s.xy; head=smax(head,-box(s,vec3(.055,.42,1.),.02),.035); mold(head,c,g,.05); mold(length(q-vec2(0,2.68))-.15,c,g,.05); }
void queen(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,1.02,c,g); mold(prof(q,.36,1.62,.76,.28,2.3),c,g,.12); mold(disc(q,1.5,.58,.085),c,g,.05); mold(disc(q,1.68,.44,.07),c,g,.04);
  float cup=prof(vec2(q.x,4.12-q.y),1.62,2.42,.8,.34,1.5); vec3 a=around(p,8.,PI/8.); cup=smax(cup,-(length(a-vec3(0,2.62,.8))-.3),.05); cup=smax(cup,-(length(q-vec2(0,2.86))-.62),.05); mold(cup,c,g,.04);
  mold(ell(vec3(q.x,q.y-2.2,0),vec3(.5,.4,.5)),c,g,.05); vec3 b=around(p,8.,0.); mold(length(b-vec3(0,2.52,.76))-.135,c,g,.05); mold(length(q-vec2(0,2.7))-.17,c,g,.05); }
void king(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,1.04,c,g); mold(prof(q,.36,1.7,.78,.3,2.3),c,g,.12); mold(disc(q,1.56,.6,.085),c,g,.05); mold(disc(q,1.74,.46,.07),c,g,.04);
  float cup=prof(vec2(q.x,4.24-q.y),1.72,2.5,.72,.36,1.35); mold(cup,c,g,.05); mold(disc(q,2.5,.75,.075),c,g,.05); mold(ell(vec3(q.x,q.y-2.52,0),vec3(.6,.26,.6)),c,g,.04);
  float x=box(p-vec3(0,3.02,0),vec3(.105,.32,.1),.035); x=smin(x,box(p-vec3(0,3.06,0),vec3(.27,.1,.1),.035),.03); mold(x,c,g,.06); }
`;
