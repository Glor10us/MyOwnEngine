// Bộ dò tia nhỏ cho các mô hình viết bằng hàm khoảng cách (SDF), chạy trên WebGL2.
const HEAD = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D;
uniform sampler2D prev; uniform int frame; uniform vec2 res; uniform vec3 camPos, camTo; uniform float fov, aperture, focus, roll; uniform vec4 bound;
uniform vec4 lightPos[8]; uniform vec3 lightCol[8]; int depth; uniform int lights; uniform vec3 skyTop, skyLow; uniform float reflectAmount;
out vec4 fragColor;
uint seed;
float rnd(){ seed = seed*747796405u+2891336453u; uint w=((seed>>((seed>>28u)+4u))^seed)*277803737u; w=(w>>22u)^w; return float(w)/4294967296.; }
const float PI=3.14159265;
float D; vec3 C; float G; float E;
mat2 rot(float a){ float c=cos(a), s=sin(a); return mat2(c,-s,s,c); }
vec3 rx(vec3 p,float a){ p.yz=rot(a)*p.yz; return p; }
vec3 ry(vec3 p,float a){ p.xz=rot(a)*p.xz; return p; }
vec3 rz(vec3 p,float a){ p.xy=rot(a)*p.xy; return p; }
vec3 mir(vec3 p){ p.x=abs(p.x); return p; }
float sph(vec3 p,float r){ return length(p)-r; }
float ell(vec3 p,vec3 r){ float a=length(p/r), b=length(p/(r*r)); return b<1e-6?-min(r.x,min(r.y,r.z)):a*(a-1.)/b; }
float box(vec3 p,vec3 b,float r){ vec3 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r; }
float cap(vec3 p,vec3 a,vec3 b,float r){ vec3 pa=p-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); return length(pa-ba*h)-r; }
float rcone(vec3 p,vec3 a,vec3 b,float r1,float r2){
  vec3 ba=b-a; float l2=dot(ba,ba), rr=r1-r2, a2=l2-rr*rr, il2=1./l2; vec3 pa=p-a; float y=dot(pa,ba), z=y-l2; vec3 x=pa*l2-ba*y; float x2=dot(x,x), y2=y*y*l2, z2=z*z*l2;
  float k=sign(rr)*rr*rr*x2; if(sign(z)*a2*z2>k) return sqrt(x2+z2)*il2-r2; if(sign(y)*a2*y2<k) return sqrt(x2+y2)*il2-r1; return (sqrt(x2*a2*il2)+y*rr)*il2-r1; }
float tor(vec3 p,float R,float r){ return length(vec2(length(p.xz)-R,p.y))-r; }
float cyl(vec3 p,float r,float h,float e){ vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h)+e; return min(max(d.x,d.y),0.)+length(max(d,0.))-e; }
// Nón cụt quanh trục y, cao 2h, bán kính dưới r1, trên r2, bo góc e.
float tap(vec3 p,float h,float r1,float r2,float e){ r1-=e; r2-=e; h-=e; vec2 q=vec2(length(p.xz),p.y), k1=vec2(r2,h), k2=vec2(r2-r1,2.*h); vec2 ca=vec2(q.x-min(q.x,q.y<0.?r1:r2),abs(q.y)-h), cb=q-k1+k2*clamp(dot(k1-q,k2)/dot(k2,k2),0.,1.); float s=(cb.x<0.&&ca.y<0.)?-1.:1.; return s*sqrt(min(dot(ca,ca),dot(cb,cb)))-e; }
float smin(float a,float b,float k){ if(k<=0.) return min(a,b); float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
float smax(float a,float b,float k){ return -smin(-a,-b,k); }
// Đùn một hình phẳng d dày 2h theo trục z, bo mép e.
float ext(float d,float z,float h,float e){ vec2 w=vec2(d+e,abs(z)-h+e); return min(max(w.x,w.y),0.)+length(max(w,0.))-e; }
float seg(vec2 p,vec2 a,vec2 b,float r){ vec2 pa=p-a, ba=b-a; return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.))-r; }
float box2(vec2 p,vec2 b,float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
float arc(vec2 p,float a,float R,float r){ vec2 s=vec2(sin(a),cos(a)); p.x=abs(p.x); return (s.y*p.x>s.x*p.y?length(p-s*R):abs(length(p)-R))-r; }
float bez(vec3 pos,vec3 A,vec3 B,vec3 Q,float r1,float r2){ // ống cong bậc hai, dò gần đúng
  float best=1e9; vec3 a=A; float ra=r1; for(int i=1;i<=8;i++){ float t=float(i)/8.; vec3 b=mix(mix(A,B,t),mix(B,Q,t),t); float rb=mix(r1,r2,t); vec3 pa=pos-a, ba=b-a; float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.); best=min(best,length(pa-ba*h)-mix(ra,rb,h)); a=b; ra=rb; } return best; }
void add(float d,vec3 c,float g){ if(d<D){ D=d; C=c; G=g; E=0.; } }
void glow(float d,vec3 c,float e){ if(d<D){ D=d; C=c; G=0.; E=e; } }
void mold(float d,vec3 c,float g,float k){ float h=clamp(.5+.5*(D-d)/k,0.,1.); D=smin(D,d,k); C=mix(C,c,smoothstep(.0,1.,h)); G=mix(G,g,h); if(h>.5) E=0.; }
void fuse(float d,float k){ D=smin(D,d,k); }
void cut(float d,float k){ D=smax(D,-d,k); }
void keep(float d,float k){ D=smax(D,d,k); }
void paint(float d,vec3 c,float k){ C=mix(c,C,smoothstep(-k,k,d)); } // tô màu lên bề mặt, không đổi hình
void paintg(float d,vec3 c,float g,float k){ float m=smoothstep(-k,k,d); C=mix(c,C,m); G=mix(g,G,m); }
`;
const TAIL = `
void field(vec3 p){ D=1e9; C=vec3(.5); G=.5; E=0.; scene(p); }
bool march(vec3 ro,vec3 rd,float tmin,float tmax,out float t){ t=tmin; for(int i=0;i<STEPS;i++){ field(ro+rd*t); if(D<EPS) return true; t+=D*RELAX; if(t>tmax) return false; } return D<EPS*8.; }
vec3 normalAt(vec3 p){ vec3 n=vec3(0); for(int i=min(frame,0);i<4;i++){ vec3 e=.5773*(2.*vec3(((i+3)>>1)&1,(i>>1)&1,i&1)-1.); field(p+NEPS*e); n+=e*D; } return normalize(n); }
vec3 ball(){ float z=rnd()*2.-1., a=rnd()*2.*PI, r=sqrt(max(0.,1.-z*z)); return vec3(r*cos(a),r*sin(a),z); }
vec3 hemi(vec3 n){ return normalize(n+ball()*.9999); }
#ifndef SKY
vec3 sky(vec3 d,bool spec){ vec3 c=mix(skyLow,skyTop,smoothstep(-.6,.9,d.y));
  if(spec){ c*=.55; for(int i=0;i<lights;i++){ vec3 l=lightPos[i].xyz-camTo; float a=lightPos[i].w/length(l); c+=lightCol[i]*reflectAmount*smoothstep(a*1.25,a*.85,length(d-normalize(l))); } }
  return c; }
#endif
bool toBound(vec3 ro,vec3 rd,out float a,out float b){ vec3 o=ro-bound.xyz; float h=dot(o,rd), c=dot(o,o)-bound.w*bound.w, d=h*h-c; if(d<0.) return false; d=sqrt(d); a=max(0.,-h-d); b=-h+d; return b>0.; }
vec3 trace(vec3 ro,vec3 rd,out float alpha){
  vec3 L=vec3(0), T=vec3(1); alpha=0.; bool spec=true;
  for(int b=0;b<BOUNCES;b++){ depth=b;
    float t=0., near, far; bool hit=toBound(ro,rd,near,far)&&march(ro,rd,near,far,t);
    if(!hit){ if(b>0||OPAQUE) L+=T*sky(rd,spec); break; }
    alpha=1.;
    vec3 p=ro+rd*t; field(p); vec3 c=C; float g=G, e=E;
    if(e>0.){ if(spec) L+=T*c*e*(b>0?MIRROR:1.); break; }
    vec3 n=normalAt(p);
#ifdef BUMP
    n=bump(p,n);
#endif
#ifdef FOG
    if(b==0){ vec4 f=fogAt(ro,rd,t); L+=T*f.rgb*f.a; T*=1.-f.a; }
#endif
    float cosv=max(dot(-rd,n),0.), F=(.04+.96*pow(1.-cosv,5.))*smoothstep(0.,.25,g);
    vec3 at=p+n*.003;
    if(rnd()<F){ float rough=mix(.55,.06,clamp(g,0.,1.)); vec3 m=normalize(n+ball()*rough*rough*1.6); rd=reflect(rd,m); if(dot(rd,n)<=0.) break; spec=true; ro=at; continue; }
    T*=c;
    if(lights>0){ int i=min(int(rnd()*float(lights)),lights-1); vec3 to=lightPos[i].xyz+ball()*lightPos[i].w-at; float dist=length(to); vec3 l=to/dist; float cs=dot(n,l);
      if(cs>0.){ float st, sn, sf; bool block=toBound(at,l,sn,sf)&&march(at,l,sn,min(sf,dist-lightPos[i].w),st); if(!block) L+=T*lightCol[i]*cs*float(lights)*FALLOFF; } }
    rd=hemi(n); ro=at; spec=false;
    if(b>1){ float q=max(T.x,max(T.y,T.z)); if(rnd()>q) break; T/=max(q,.001); }
  }
  return L; }
void main(){
  ivec2 at=ivec2(gl_FragCoord.xy); seed=uint(at.x)*1973u+uint(at.y)*9277u+uint(frame)*26699u+1u; rnd(); rnd();
  vec4 sum=vec4(0);
  for(int s=0;s<SPP;s++){
    vec2 uv=(gl_FragCoord.xy+vec2(rnd(),rnd())-.5-res*.5)/res.y; uv=rot(roll)*uv;
    vec3 f=normalize(camTo-camPos), r=normalize(cross(f,vec3(0,1,0))), u=cross(r,f);
    vec3 rd=normalize(f+(uv.x*r+uv.y*u)*2.*tan(fov*.5)), ro=camPos;
    if(aperture>0.){ vec3 fp=ro+rd*(focus/dot(rd,f)); float a=rnd()*2.*PI, q=sqrt(rnd())*aperture; ro+=(r*cos(a)+u*sin(a))*q; rd=normalize(fp-ro); }
    float a; vec3 c=trace(ro,rd,a); if(any(isnan(c))||any(isinf(c))) c=vec3(0); sum+=vec4(min(c,vec3(CLAMP)),OPAQUE?1.:a);
  }
  fragColor=texelFetch(prev,at,0)+sum;
}`;
const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const rgb = (hex) => [0, 2, 4].map((i) => linear(parseInt(hex.slice(1 + i, 3 + i), 16) / 255));
const STUDIO = { lights: [[-3.2, 5.2, 5, 1.7, '#fff3e2', 2.5], [4.2, 3.2, -3.6, 1.3, '#bfe8ff', 1.7], [3.4, 1.2, 4.5, 1.4, '#ffd9b0', 0.35]], skyTop: ['#dfeaff', 0.62], skyLow: ['#8f8a86', 0.42] };

function glowUp(data, w, h, n, [threshold, radius, amount]) {
  let src = new Float32Array(w * h * 3);
  for (let i = 0; i < w * h; i++) { const v = [0, 1, 2].map((k) => data[i * 4 + k] / n), m = Math.max(...v), s = m > threshold ? (m - threshold) / m : 0; for (let k = 0; k < 3; k++) src[i * 3 + k] = Math.min(v[k] * s, 6); }
  const blur = (from, dx, dy, r) => { const to = new Float32Array(from.length), len = dx ? w : h, lines = dx ? h : w; for (let l = 0; l < lines; l++) for (let k = 0; k < 3; k++) { let sum = 0; const at = (i) => ((dx ? l * w + i : i * w + l) * 3 + k); for (let i = -r; i <= r; i++) sum += from[at(Math.max(0, Math.min(len - 1, i)))]; for (let i = 0; i < len; i++) { to[at(i)] = sum / (2 * r + 1); sum += from[at(Math.min(len - 1, i + r + 1))] - from[at(Math.max(0, i - r))]; } } return to; };
  for (const [r, a] of [[radius * w / 1000, .55], [radius * 3.2 * w / 1000, .45]]) { let g = src; for (let i = 0; i < 3; i++) g = blur(blur(g, 1, 0, Math.max(1, Math.round(r))), 0, 1, Math.max(1, Math.round(r))); for (let i = 0; i < w * h; i++) for (let k = 0; k < 3; k++) data[i * 4 + k] += g[i * 3 + k] * a * amount * n; }
}
window.renderArt = async ({ scene, defs = '', size = [256, 256], spp = 64, cam, bound = [0, 0, 0, 6], studio = {}, sky, fog, steps = 140, relax = 0.9, bounces = 5, opaque = false, mirror = 1, bump, clamp = 12, exposure = 1, per = 1, falloff = '1.', eps = 0.0007, type = 'image/png', quality = 0.92, neps = 0.0012, tone = 'neutral', outline, shadow, bloom }) => {
  const color = (code) => code.replace(/#([0-9a-f]{6})\b/gi, (m) => `vec3(${rgb(m).map((v) => v.toFixed(5)).join(',')})`);
  const st = { ...STUDIO, ...studio };
  const [w, h] = size, canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { powerPreference: 'high-performance' });
  if (!gl.getExtension('EXT_color_buffer_float')) throw Error('float');
  const source = HEAD + color(`${defs}\nvoid scene(vec3 p){\n${scene}\n}\n${sky ? `#define SKY\nvec3 sky(vec3 d,bool spec){${sky}}` : ''}\n${bump ? `#define BUMP\nvec3 bump(vec3 p,vec3 n){${bump}}` : ''}\n${fog ? `#define FOG\nvec4 fogAt(vec3 ro,vec3 rd,float t){${fog}}` : ''}`)
    + TAIL.replaceAll('STEPS', steps).replaceAll('RELAX', relax.toFixed(3)).replaceAll('BOUNCES', bounces).replaceAll('OPAQUE', opaque).replaceAll('CLAMP', clamp.toFixed(2)).replaceAll('SPP', per).replaceAll('MIRROR', mirror.toFixed(2)).replaceAll('FALLOFF', falloff).replaceAll('NEPS', neps.toFixed(5)).replaceAll('EPS', eps.toFixed(6));
  const make = (kind, text) => { const s = gl.createShader(kind); gl.shaderSource(s, text); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(s) + '\n' + text.split('\n').map((l, i) => `${i + 1}: ${l}`).filter((l) => (gl.getShaderInfoLog(s).match(/0:(\d+)/g) ?? []).some((m) => l.startsWith(m.slice(2) + ':'))).join('\n')); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, make(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0,1); }'));
  gl.attachShader(program, make(gl.FRAGMENT_SHADER, source));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const u = (n) => gl.getUniformLocation(program, n);
  const targets = [0, 1].map(() => {
    const tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST);
    const fb = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    return { tex, fb };
  });
  gl.viewport(0, 0, w, h);
  gl.uniform2f(u('res'), w, h); gl.uniform3f(u('camPos'), ...cam.from); gl.uniform3f(u('camTo'), ...cam.to);
  gl.uniform1f(u('fov'), (cam.fov ?? 24) * Math.PI / 180); gl.uniform1f(u('aperture'), cam.aperture ?? 0); gl.uniform1f(u('roll'), cam.roll ?? 0);
  gl.uniform1f(u('focus'), cam.focus ?? Math.hypot(...cam.from.map((v, i) => v - cam.to[i]))); gl.uniform4f(u('bound'), ...bound);
  gl.uniform1i(u('lights'), st.lights.length); gl.uniform1f(u('reflectAmount'), st.reflect ?? 1.6);
  if (st.lights.length) { gl.uniform4fv(u('lightPos'), st.lights.flatMap((l) => l.slice(0, 4))); gl.uniform3fv(u('lightCol'), st.lights.flatMap((l) => rgb(l[4]).map((v) => v * l[5]))); }
  gl.uniform3f(u('skyTop'), ...rgb(st.skyTop[0]).map((v) => v * st.skyTop[1])); gl.uniform3f(u('skyLow'), ...rgb(st.skyLow[0]).map((v) => v * st.skyLow[1]));
  gl.uniform1i(u('prev'), 0);
  const began = performance.now();
  for (let i = 0; i < spp; i++) {
    const [from, to] = i % 2 ? [targets[1], targets[0]] : [targets[0], targets[1]];
    gl.bindTexture(gl.TEXTURE_2D, from.tex); gl.bindFramebuffer(gl.FRAMEBUFFER, to.fb); gl.uniform1i(u('frame'), i); gl.drawArrays(gl.TRIANGLES, 0, 3);
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush();
    while (gl.clientWaitSync(sync, 0, 0) === gl.TIMEOUT_EXPIRED) await new Promise((r) => { const c = new MessageChannel(); c.port1.onmessage = r; c.port2.postMessage(0); });
    gl.deleteSync(sync);
  }
  const data = new Float32Array(w * h * 4);
  gl.readPixels(0, 0, w, h, gl.RGBA, gl.FLOAT, data);
  if (bloom) glowUp(data, w, h, spp * per, bloom);
  const out = document.createElement('canvas'); out.width = w; out.height = h;
  const ctx = out.getContext('2d'), image = ctx.createImageData(w, h);
  const srgb = (v) => 255 * (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055), n = spp * per;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = ((h - 1 - y) * w + x) * 4, o = (y * w + x) * 4, a = data[i + 3] / n; let c = [0, 1, 2].map((k) => (a ? data[i + k] / n / a * exposure : 0));
    if (tone === 'neutral') {
      const low = Math.min(...c), off = low < 0.08 ? low - 6.25 * low * low : 0.04; c = c.map((v) => v - off); const peak = Math.max(...c), s = 0.76;
      if (peak >= s) { const d = 1 - s, np = 1 - d * d / (peak + d - s), g = 1 - 1 / (0.15 * (peak - np) + 1); c = c.map((v) => v * np / peak * (1 - g) + np * g); }
    } else c = c.map((v) => (v * (2.51 * v + 0.03)) / (v * (2.43 * v + 0.59) + 0.14));
    for (let k = 0; k < 3; k++) image.data[o + k] = Math.round(srgb(Math.max(0, Math.min(1, c[k]))));
    image.data[o + 3] = Math.round(a * 255);
  }
  ctx.putImageData(image, 0, 0);
  if (outline || shadow) { // viền đều quanh hình, và bóng mờ dưới chân
    const art = document.createElement('canvas'); art.width = w; art.height = h; art.getContext('2d').drawImage(out, 0, 0); ctx.clearRect(0, 0, w, h);
    if (shadow) { const [cx, cy, rx, ry, a] = shadow; ctx.save(); ctx.translate(cx * w, cy * h); ctx.scale(rx * w, ry * h); const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(.55, `rgba(0,0,0,${a * .75})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(-1, -1, 2, 2); ctx.restore(); }
    if (outline) { const [hex, width, alpha] = outline, ink = document.createElement('canvas'); ink.width = w; ink.height = h; const k = ink.getContext('2d'); for (let i = 0; i < 40; i++) k.drawImage(art, Math.cos(i * Math.PI / 20) * width, Math.sin(i * Math.PI / 20) * width); k.globalCompositeOperation = 'source-in'; k.fillStyle = hex; k.fillRect(0, 0, w, h); ctx.globalAlpha = alpha; ctx.drawImage(ink, 0, 0); ctx.globalAlpha = 1; }
    ctx.drawImage(art, 0, 0);
  }
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  const blob = await new Promise((r) => out.toBlob(r, type, quality));
  const url = await new Promise((r) => { const f = new FileReader(); f.onload = () => r(f.result); f.readAsDataURL(blob); });
  return { url, ms: Math.round(performance.now() - began), bytes: blob.size };
};
