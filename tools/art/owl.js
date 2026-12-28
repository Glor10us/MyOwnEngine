// Cú huấn luyện viên. mood: calm | happy | wow | worry | think
export const STUDIO={reflect:7,skyTop:['#e6efff',.50],skyLow:['#b79d8a',.26],lights:[[-3.6,5.2,5.4,2.0,'#fff2e0',1.5],[4.4,3.4,-3.2,1.5,'#c9ecff',2.2],[3.6,1.0,5,1.6,'#ffd9b0',.22]]};
const M={
 calm:{pup:[0,0],pr:.23,brow:[[1.0,.99],[1.0,.99]],wing:[[1.03,-.80,.12],[1.03,-.80,.12]]},
 happy:{closed:1,brow:[[1.05,.98],[1.05,.98]],wing:[[1.52,-.46,.16],[1.52,-.46,.16]]},
 wow:{pup:[0,.02],pr:.20,er:1.10,brow:[[1.16,1.08],[1.16,1.08]],wing:[[1.62,.50,.12],[1.62,.50,.12]]},
 worry:{pup:[0,-.05],pr:.17,brow:[[1.10,.90],[1.10,.90]],wing:[[.70,-.06,.92],[.70,-.06,.92]]},
 think:{pup:[-.10,.12],pr:.21,brow:[[1.02,.98],[1.14,1.13]],wing:[[1.03,-.80,.12],[.20,-.16,1.06]]},
};
export const owl=(mood)=>{const m=M[mood],er=m.er??1;return{cam:{from:[0,.9,9.5],to:[0,.12,0],fov:20.5},bound:[0,.2,0,2.1],studio:STUDIO,relax:.8,scene:`
  vec3 BR=#8d5b3b, DK=#6b4028, CR=#f3dfbf, OR=#f59a2e; vec3 q=mir(p); float sd=p.x<0.?1.:-1.;
  // thân
  float body=ell(p-vec3(0,-.18,0),vec3(1.02,1.06,.86)); body=smin(body,ell(p-vec3(0,.38,.02),vec3(1.0,.84,.82)),.35);
  body=smin(body,rcone(q,vec3(.62,.86,0),vec3(.86,1.34,-.02),.24,.05),.22);
  D=body; C=BR; G=.35;
  // bụng và mặt sáng màu
  vec3 b=p-vec3(0,-.62,0); float belly=length(vec2(b.x,b.y*.92))-.64; if(p.z>0.) paint(belly,CR,.025);
  if(p.z>0.){ for(int r=0;r<3;r++) for(int i=0;i<3;i++){ vec2 c=vec2((float(i)-1.)*.30+(r==1?.15:0.),-.50-float(r)*.20); if(r==1&&i==2) continue; vec2 v=p.xy-c; float t=abs(length(v+vec2(0,-.06))-.075)-.016; t=max(t,v.y-.045); paint(t,#cf9f6c,.008); } }
  // đĩa mặt
  float disc=ell(q-vec3(.40,.44,.60),vec3(.52,.52,.26)); mold(disc,CR,.3,.10);
  float lens=ell(q-vec3(.40,.46,.72),vec3(.375,.375,.22)*${er.toFixed(2)});
  ${m.closed?`{ vec2 e=q.xy-vec2(.40,.40); float a=arc(e,1.15,.20,.052); if(p.z>0.) paint(a,#3a2417,.012); }`:`add(lens,#fffdf6,.95);
  { vec2 e=p.xy-vec2(-sd*.40+${m.pup[0].toFixed(2)},.46+${m.pup[1].toFixed(2)}); e.x+=sd*.05; if(D==lens){ paint(length(e)-${(m.pr+.065).toFixed(3)},#f2a51f,.012); paint(length(e)-${m.pr.toFixed(3)},#1d1410,.012); paint(length(e-vec2(-.08,.09))-.062,#ffffff,.01); paint(length(e-vec2(.07,-.08))-.03,#ffffff,.01); } }
  ${m.half?`{ float lid=ell(q-vec3(.40,.47,.715),vec3(.40,.40,.245)); lid=max(lid,-(p.y-.60)); add(lid,BR*1.1,.3); }`:''}`}
  // lông mày
  { float bi=p.x>0.?${m.brow[1][0].toFixed(2)}:${m.brow[0][0].toFixed(2)}, bo=p.x>0.?${m.brow[1][1].toFixed(2)}:${m.brow[0][1].toFixed(2)}; add(rcone(q,vec3(.24,bi,.80),vec3(.58,bo,.68),.066,.046),DK,.3); }
  // mỏ
  mold(rcone(p,vec3(0,.33,.93),vec3(0,.10,1.0),.125,.035),OR,.6,.02);
  ${mood==='wow'?`{ float mo=ell(p-vec3(0,-.06,.86),vec3(.11,.10,.10)); add(mo,#7c2d1c,.2);}`:''}
  // má hồng
  if(p.z>0.) paint(length((q.xy-vec2(.74,.08))*vec2(1.,1.35))-.085,#f0a082,.07);
  // cánh
  { vec3 tip=p.x>0.?vec3(${m.wing[1].map(v=>v.toFixed(2))}):vec3(${m.wing[0].map(v=>v.toFixed(2))}); vec3 s=vec3(.90,-.04,.08), mid=mix(s,tip,.48); float wing=rcone(q,s,tip,.25,.11); wing=smin(wing,rcone(q,mid+vec3(.05,-.04,0),tip+vec3(.02,.06,0),.19,.09),.06); mold(wing,DK,.35,.05); }
  // chân
  for(int i=0;i<3;i++) mold(rcone(q,vec3(.30,-1.16,.50),vec3(.30+(float(i)-1.)*.13,-1.24,.74),.075,.06),OR,.5,.03);
  // mũ cử nhân
  { vec3 h=p-vec3(0,1.23,-.02); h=rx(h,-.10); h=rz(h,.07); vec3 gr=#2f7a45; float cap_=tap(h-vec3(0,-.02,0),.17,.60,.52,.05); add(cap_,gr*.8,.35);
    vec3 s=ry(h-vec3(0,.19,0),.785); add(box(s,vec3(.68,.045,.68),.035),gr,.4); add(sph(h-vec3(0,.25,0),.06),#f7c23c,.7);
    add(cap(h,vec3(0,.25,0),vec3(.62,.245,.42),.022),#f7c23c,.6); add(cap(h,vec3(.62,.245,.42),vec3(.66,-.06,.46),.022),#f7c23c,.6); add(rcone(h,vec3(.66,-.06,.46),vec3(.67,-.27,.47),.05,.085),#f7c23c,.5); }
`}};
export const SCENES=Object.fromEntries(Object.keys(M).map(m=>['owl-'+m,owl(m)]));
