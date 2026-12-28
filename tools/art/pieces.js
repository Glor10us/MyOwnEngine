import {MEN_DEFS} from './men.js';import {KNIGHT_DEFS} from './knight.js';
const T={w:{c:'#f6eedd',g:'.5',eye:'#33291f',out:['#4a4036',2.4,.95],st:{reflect:6,skyTop:['#eef2ff',.40],skyLow:['#c2ad98',.15],lights:[[-4.4,6.4,4.6,2.0,'#fff3e2',1.35],[4.8,2.6,-2.6,1.4,'#d9efff',.9],[4,1.5,5,1.6,'#ffd9b0',.10]]}},
 b:{c:'#403c3f',g:'.7',eye:'#d9cbb2',out:['#17151a',2.4,.95],st:{reflect:9,skyTop:['#dfe8ff',.75],skyLow:['#a89a90',.35],lights:[[-4.4,6.4,4.6,2.4,'#fff3e2',2.0],[4.8,3.0,-2.6,1.6,'#cfe8ff',3.0],[4,1.5,5,1.6,'#ffe3c4',.5]]}}};
const M={P:['pawn',1.14,1.12],R:['rook',1.14,1.12],N:['knight',1.08,1.05,-.18],B:['bishop',1.13,1.05],Q:['queen',1.1,1.04],K:['king',1.09,.95]};
export const SCENES={};
for(const [k,t] of Object.entries(T))for(const [n,[m,sx,sy,turn=0]] of Object.entries(M))SCENES[k+n]={size:[256,256],spp:320,defs:`const vec3 EYE=${t.eye};`+MEN_DEFS+KNIGHT_DEFS,
 scene:`vec3 s=vec3(${sx},${sy},${sx}); p=ry(p,${turn.toFixed(2)})/s; ${m}(p,${t.c},${t.g}); D*=${Math.min(sx,sy)};`,relax:m==='knight'?.8:.9,cam:{from:[0,11,58],to:[0,1.43,0],fov:3.62},bound:[0,1.6,0,2.2],studio:t.st,outline:t.out,shadow:[.5,.884,.37,.07,.42]};
// Bộ quân gỗ: gỗ hoàng dương và gỗ cẩm.
const W={w:{c:'#e9bd7c',g:'.55',eye:'#3a2414',out:['#5b3a1e',2.4,.95],st:T.w.st},b:{c:'#7a3a24',g:'.7',eye:'#f0d2a0',out:['#2a120b',2.4,.95],st:{...T.b.st,skyTop:['#ffeedd',.62],lights:[[-4.4,6.4,4.6,2.4,'#fff0dc',1.7],[4.8,3.0,-2.6,1.6,'#ffe2c0',2.4],[4,1.5,5,1.6,'#ffe3c4',.4]]}}};
for(const [k,t] of Object.entries(W))for(const n of Object.keys(M)){const base=SCENES[k+n];const grain=`float gr=fract(sin(floor((p.x+.18*sin(p.y*2.3)+p.z*.6)*16.))*43.7); C*=.90+.16*gr;`;SCENES['go-'+k+n]={...base,defs:base.defs.replace(T[k].eye,t.eye),scene:base.scene.replaceAll(T[k].c,t.c).replace(`,${T[k].g})`,`,${t.g})`)+grain,studio:t.st,outline:t.out}}
