// Quân mã ngà cho biểu tượng ứng dụng, nền trong suốt.
import {MEN_DEFS} from './men.js';import {KNIGHT_DEFS} from './knight.js';import {STUDIO} from './owl.js';
export const SCENES={logo:{size:[256,256],cam:{from:[0,1.5,10],to:[.02,.05,0],fov:16.4},bound:[0,0,0,1.9],studio:STUDIO,relax:.75,defs:'const vec3 EYE=#2c3a1c;'+MEN_DEFS+KNIGHT_DEFS,scene:`p=(p-vec3(.0,-1.36,0))/.98; D=1e9; knight(ry(p,-.20),#fff4df,.6); D*=.98;`}};
