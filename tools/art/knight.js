// Quân mã: hình bóng nhìn ngang (đường cong Bezier) đùn dày, rồi khắc bờm, mắt, mũi, miệng.
const start=[-.50,.40];
const curves=[
 [-.62,.86,-.24,1.02,-.13,1.40],
 [-.27,1.30,-.40,1.34,-.52,1.20],
 [-.64,1.06,-.90,1.14,-.95,1.38],
 [-.97,1.58,-.74,1.80,-.62,2.02],
 [-.54,2.20,-.44,2.34,-.27,2.44],
 [-.29,2.56,-.27,2.70,-.20,2.84],
 [-.06,2.76,.04,2.64,.08,2.52],
 [.66,2.42,.92,1.80,.84,1.20],
 [.79,.86,.66,.66,.66,.40]];
export const outline=(()=>{const out=[start];let[a,b]=start;for(const[c,d,e,f,g,h]of curves){const n=Math.abs(e-a)+Math.abs(h-b)>1?12:5;for(let i=1;i<=n;i++){const t=i/n,u=1-t;out.push([u**3*a+3*u*u*t*c+3*u*t*t*e+t**3*g,u**3*b+3*u*u*t*d+3*u*t*t*f+t**3*h])}[a,b]=[g,h]}return out})();
const pts=outline.map(([x,y])=>`vec2(${x.toFixed(3)},${y.toFixed(3)})`).join(',');
export const KNIGHT_DEFS=`
const int KN=${outline.length}; const vec2 K[KN]=vec2[KN](${pts});
float horse2(vec2 p){ float d=dot(p-K[0],p-K[0]), s=1.; for(int i=0,j=KN-1;i<KN;j=i,i++){ vec2 e=K[j]-K[i], w=p-K[i], b=w-e*clamp(dot(w,e)/dot(e,e),0.,1.); d=min(d,dot(b,b)); bvec3 c=bvec3(p.y>=K[i].y,p.y<K[j].y,e.x*w.y>e.y*w.x); if(all(c)||all(not(c))) s=-s; } return s*sqrt(d); }
void knight(vec3 p,vec3 c,float g){ vec2 q=vec2(length(p.xz),p.y); foot(q,1.,c,g); mold(prof(q,.36,.72,.74,.52,1.6),c,g,.1);
  vec3 k=p; float far=box(k-vec3(0,1.6,0),vec3(1.,1.3,.55),.2); if(far>.35){ mold(far,c,g,.001); return; }
  float d=horse2(k.xy), az=abs(k.z), half_=mix(.47,.27,smoothstep(.5,2.5,k.y))-.10*smoothstep(-.35,-.95,k.x);
  float h=ext(d,k.z,half_,.17);
  h=smin(h,ell(vec3(k.x+.12,k.y-1.72,az-.16),vec3(.36,.40,.20)),.12);            // má
  vec2 v=k.xy-vec2(-.36,1.35);                                                      // bờm: các rãnh cong sau gáy
  for(int i=0;i<5;i++){ float a=1.30-float(i)*.30; vec2 u=vec2(.12,1.42)+vec2(cos(a),sin(a))*vec2(.46,.92), w=vec2(.12,1.42)+vec2(cos(a-.05),sin(a-.05))*vec2(.92,1.30); h=smax(h,-(length(vec2(seg(k.xy,u,w,0.),az-half_-.02))-.055),.05); }
  h=smax(h,-(length(vec2(seg(k.xy,vec2(-1.0,1.36),vec2(-.66,1.44),0.),max(az-.6,0.)))-.022),.03);   // miệng
  h=smax(h,-sph(vec3(k.x+.80,k.y-1.52,az-half_+.02),.06),.04);                      // mũi
  h=smax(h,-ell(vec3(k.x+.46,k.y-1.98,az-half_-.03),vec3(.12,.085,.10)),.05);        // hốc mắt
  mold(h,c,g,.07); paint(ell(vec3(k.x+.46,k.y-1.98,az-half_-.03),vec3(.125,.095,.12)),c*.45,.02);
  add(sph(vec3(k.x+.455,k.y-1.975,az-half_+.045),.066),EYE,.9); }
`;
