(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const bi={gameTitle:"ALWAYS FAITHFUL",tgsicPresents:"TGSIC presents",tgsicArt:"branding/tgsic-bear.png",studioMark:"ORTEGA & CO",emblem:"branding/emblem.png"};function ac(n){return"/".endsWith("/")?"/"+n:"//"+n}const Vh="af-boot-seen";function _d(){try{return localStorage.getItem(Vh)==="1"}catch{return!1}}function lo(){try{localStorage.setItem(Vh,"1")}catch{}}function vd(n,e){return n&&e}function xd(){const n=window.AudioContext||window.webkitAudioContext,e=new n,t=e.createGain();t.gain.value=0;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=220,i.Q.value=.6;const r=e.createOscillator(),s=e.createOscillator();r.type="sine",s.type="sine",r.frequency.value=41,s.frequency.value=43.5;const a=e.createGain();return a.gain.value=.22,r.connect(a),s.connect(a),a.connect(i),i.connect(t),t.connect(e.destination),r.start(),s.start(),t.gain.linearRampToValueAtTime(.18,e.currentTime+1.4),{sting:()=>{const l=e.createOscillator(),c=e.createGain();l.type="triangle",l.frequency.value=73,c.gain.setValueAtTime(1e-4,e.currentTime),c.gain.exponentialRampToValueAtTime(.08,e.currentTime+.08),c.gain.exponentialRampToValueAtTime(1e-4,e.currentTime+1.6);const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=240,l.connect(h),h.connect(c),c.connect(t),l.start(),l.stop(e.currentTime+1.7)},stop:()=>{t.gain.linearRampToValueAtTime(1e-4,e.currentTime+.6),setTimeout(()=>e.close().catch(()=>{}),800)}}}function oc(n,e){const t=document.createElement("canvas");t.width=640,t.height=360;const i=t.getContext("2d");return i.clearRect(0,0,640,360),e(i,640),t.setAttribute("aria-label",n),t}function Md(n){n.fillStyle="#6e1c22",n.fillRect(170,40,300,280),n.fillStyle="#1a1814",n.beginPath(),n.ellipse(320,190,70,80,0,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(270,120,28,0,Math.PI*2),n.arc(370,120,28,0,Math.PI*2),n.fill(),n.fillStyle="#8d2a28",n.fillRect(250,250,140,16)}function yd(n){n.strokeStyle="#d7c7a2",n.lineWidth=6,n.beginPath();const e=320,t=170,i=92;for(let r=0;r<6;r++){const s=Math.PI/3*r-Math.PI/2,a=e+Math.cos(s)*i,o=t+Math.sin(s)*i;r===0?n.moveTo(a,o):n.lineTo(a,o)}n.closePath(),n.stroke(),n.fillStyle="#d7c7a2",n.font="600 22px Palatino, Georgia, serif",n.textAlign="center",n.fillText(bi.studioMark,e,t+8)}function Sd(n,e){const t=n.canvas.width,i=n.canvas.height;n.clearRect(0,0,t,i),n.fillStyle="#14110e",n.fillRect(0,0,t,i);const r=t/2,s=i/2-10;n.save(),n.translate(r,s),n.strokeStyle="#8c7344",n.lineWidth=10,n.beginPath(),n.ellipse(0,0,210,130,0,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(215,199,162,0.35)",n.setLineDash([3,5]),n.lineWidth=2,n.beginPath(),n.ellipse(0,0,196,116,0,0,Math.PI*2),n.stroke(),n.setLineDash([]);const a=-160+Math.min(1,e/.45)*120,o=e>.55?Math.min(.3,e-.55)*80:0;n.fillStyle="#6b2424",n.beginPath(),n.ellipse(a-o,10,42,28,-.2,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(a+30-o,-4,16,0,Math.PI*2),n.fill();const l=e>.48?Math.min(1,(e-.48)/.2):0;n.strokeStyle="#c2b48a",n.lineWidth=2;for(let c=0;c<9;c++){const h=-.8+c*.18;n.beginPath(),n.moveTo(70,8),n.lineTo(70+Math.cos(h)*(18+l*36),8+Math.sin(h)*(10+l*28)),n.stroke()}n.fillStyle="#d8c49a",n.beginPath(),n.ellipse(78,16,28,16,.2,0,Math.PI*2),n.fill(),e>.62&&(n.fillStyle="#1a120e",n.beginPath(),n.arc(a+40-o,-6,4+(e>.7?3:0),0,Math.PI*2),n.fill()),n.restore()}function wd(n){const e=_d(),t=document.createElement("div");t.className="boot",t.innerHTML='<canvas class="boot-stage"></canvas><button type="button" class="boot-skip">Skip</button>',n.appendChild(t);const i=t.querySelector("canvas"),r=t.querySelector("button"),s=i.getContext("2d");(()=>{i.width=Math.min(1100,window.innerWidth*devicePixelRatio),i.height=Math.min(700,window.innerHeight*devicePixelRatio)})();let o=null;const l=()=>{if(!o)try{o=xd()}catch{o=null}};window.addEventListener("pointerdown",l,{once:!0});const c=oc("TGSIC",p=>{Md(p),p.fillStyle="#e6d7c3",p.font="600 28px Palatino, Georgia, serif",p.textAlign="center",p.fillText(bi.tgsicPresents,320,40)}),h=oc(bi.studioMark,p=>{yd(p),p.fillStyle="#e6d7c3",p.font="600 20px Palatino, Georgia, serif",p.textAlign="center",p.fillText("presents",320,300)}),u=new Image,d=new Image;u.src=ac(bi.tgsicArt),d.src=ac(bi.emblem);let f=!1;const g=()=>{f=!0,lo()};r.addEventListener("click",p=>{p.stopPropagation(),g()}),t.addEventListener("pointerdown",p=>{p.target.closest("button")||vd(e,!0)&&g()});const M=performance.now(),m=(p,v,b,S)=>p<0?0:p<v?p/v:p<v+b?1:p<v+b+S?1-(p-v-b)/S:0;return new Promise(p=>{let v=!1,b=!1;const S=R=>{if(f){o?.stop(),t.remove(),p();return}const A=(R-M)/1e3;s.setTransform(1,0,0,1,0,0),s.fillStyle="#000",s.fillRect(0,0,i.width,i.height);const _=(N,U,L)=>{if(U<=0)return;s.globalAlpha=U;const z=N instanceof HTMLImageElement&&N.complete&&N.naturalWidth>0?N:L,G=i.width*.46,k=G*.56;s.drawImage(z,(i.width-G)/2,(i.height-k)/2,G,k),s.globalAlpha=1},x=m(A-.45,2.1,1.55,.95),T=m(A-5.2,2.1,1.55,.95);x>.92&&!v&&(v=!0,o?.sting()),T>.92&&!b&&(b=!0,o?.sting()),_(u,x,c),_(d,T,h);const E=A-10.2;E>=0&&E<4.8&&Sd(s,E/4.8);const P=A-15.2;if(P>=0&&P<3.4){const N=m(P,1.7,1.2,.5);s.globalAlpha=N,s.fillStyle="#e8dcc8",s.textAlign="center",s.font=`${Math.floor(i.width*.045)}px Palatino, Georgia, serif`,s.fillText(bi.gameTitle,i.width/2,i.height/2),s.globalAlpha=1}if(A>18.8){lo(),o?.stop(),t.remove(),p();return}requestAnimationFrame(S)};requestAnimationFrame(S)})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ul="187",bd=0,lc=1,Ed=2,Pr=1,Td=2,Ar=3,Ai=0,sn=1,kt=2,ln=0,Lr=1,co=2,cc=3,hc=4,Wh=5,si=100,Ad=101,Rd=102,Cd=103,Pd=104,ho=200,Ld=201,Nd=202,Id=203,Xh=204,qh=205,Yh=206,Dd=207,$h=208,Ud=209,Fd=210,Od=211,kd=212,Bd=213,zd=214,uo=0,fo=1,po=2,Or=3,mo=4,go=5,_o=6,vo=7,Kh=0,Gd=1,Hd=2,Xn=0,dl=1,fl=2,pl=3,jr=4,ml=5,gl=6,_l=7,Zh=300,sr=301,kr=302,Ea=303,Ta=304,hi=1e3,yn=1001,xo=1002,At=1003,Vd=1004,ss=1005,Rt=1006,Aa=1007,Hn=1008,hn=1009,Jh=1010,Qh=1011,Br=1012,vl=1013,Nn=1014,rn=1015,Ct=1016,xl=1017,Ml=1018,Ri=1020,jh=35902,eu=35899,tu=1021,nu=1022,Pn=1023,ui=1026,Vn=1027,fa=1028,yl=1029,Ci=1030,Sl=1031,wl=1033,Ws=33776,Xs=33777,qs=33778,Ys=33779,Mo=35840,yo=35841,So=35842,wo=35843,bo=36196,Eo=37492,To=37496,Ao=37488,Ro=37489,Js=37490,Co=37491,Po=37808,Lo=37809,No=37810,Io=37811,Do=37812,Uo=37813,Fo=37814,Oo=37815,ko=37816,Bo=37817,zo=37818,Go=37819,Ho=37820,Vo=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Qs=36285,Ko=36286,Wd=3200,js=0,Xd=1,Cn="",vt="srgb",zr="srgb-linear",ea="linear",ot="srgb",Ra=7680,qd=519,Yd=512,$d=513,Kd=514,iu=515,Zd=516,Jd=517,ru=518,su=519,au=35044,uc="300 es",Sn=2e3,Gr=2001;function Qd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jd(){const n=Hr("canvas");return n.style.display="block",n}const dc={};function ta(...n){const e="THREE."+n.shift();console.log(e,...n)}function ou(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=ou(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function tt(...n){n=ou(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function $s(...n){const e=n.join(" ");e in dc||(dc[e]=!0,Fe(...n))}function ef(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const tf={[uo]:uo,[po]:_o,[mo]:mo,[Or]:go,[fo]:fo,[_o]:po,[vo]:vo,[go]:Or};class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fc=1234567;const Nr=Math.PI/180,Vr=180/Math.PI;function fi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Yt[n&255]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]+"-"+Yt[e&255]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[t&63|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[i&255]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]).toLowerCase()}function $e(n,e,t){return Math.max(e,Math.min(t,n))}function bl(n,e){return(n%e+e)%e}function nf(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function rf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ir(n,e,t){return(1-t)*n+t*e}function sf(n,e,t,i){return Ir(n,e,1-Math.exp(-t*i))}function af(n,e=1){return e-Math.abs(bl(n,e*2)-e)}function of(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function lf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function cf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function hf(n,e){return n+Math.random()*(e-n)}function uf(n){return n*(.5-Math.random())}function df(n){n!==void 0&&(fc=n);let e=fc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ff(n){return n*Nr}function pf(n){return n*Vr}function mf(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function gf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _f(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),h=a((e+i)/2),u=s((e-i)/2),d=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function pa(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function El(n,e){if(e.constructor===Float32Array)return n;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Tl(n,e){if(e.constructor===Float32Array)return n;const t=pa(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const xn={DEG2RAD:Nr,RAD2DEG:Vr,generateUUID:fi,clamp:$e,euclideanModulo:bl,mapLinear:nf,inverseLerp:rf,lerp:Ir,damp:sf,pingpong:af,smoothstep:of,smootherstep:lf,randInt:cf,randFloat:hf,randFloatSpread:uf,seededRandom:df,degToRad:ff,radToDeg:pf,isPowerOfTwo:mf,ceilPowerOfTwo:gf,floorPowerOfTwo:lu,setQuaternionFromProperEuler:_f,normalize:Tl,denormalize:El};class Re{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class cr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a+0],f=s[a+1],g=s[a+2],M=s[a+3];if(u!==M||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*M;m<0&&(d=-d,f=-f,g=-g,M=-M,m=-m);let p=1-o;if(m<.9995){const v=Math.acos(m),b=Math.sin(v);p=Math.sin(p*v)/b,o=Math.sin(o*v)/b,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+M*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+M*o;const v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],u=s[a],d=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),u=o(s/2),d=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(pc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(pc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*t-s*r),u=2*(s*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-s*u,this.z=r+l*u+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos($e(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new B,pc=new cr;class ze{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],M=r[0],m=r[3],p=r[6],v=r[1],b=r[4],S=r[7],R=r[2],A=r[5],_=r[8];return s[0]=a*M+o*v+l*R,s[3]=a*m+o*b+l*A,s[6]=a*p+o*S+l*_,s[1]=c*M+h*v+u*R,s[4]=c*m+h*b+u*A,s[7]=c*p+h*S+u*_,s[2]=d*M+f*v+g*R,s[5]=d*m+f*b+g*A,s[8]=d*p+f*S+g*_,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*s,f=c*s-a*l,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/g;return e[0]=u*M,e[1]=(r*c-h*i)*M,e[2]=(o*i-r*a)*M,e[3]=d*M,e[4]=(h*t-r*l)*M,e[5]=(r*s-o*t)*M,e[6]=f*M,e[7]=(i*l-c*t)*M,e[8]=(a*t-i*s)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pa.makeScale(e,t)),this}rotate(e){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pa.makeRotation(-e)),this}translate(e,t){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Pa=new ze,mc=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gc=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vf(){const n={enabled:!0,workingColorSpace:zr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Cn?ea:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[zr]:{primaries:e,whitePoint:i,transfer:ea,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:mc,fromXYZ:gc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),n}const Qe=vf();function qn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ir(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ki;class xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ki===void 0&&(ki=Hr("canvas")),ki.width=e.width,ki.height=e.height;const r=ki.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ki}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(qn(t[i]/255)*255):t[i]=qn(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Mf=0;class Al{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=fi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(La(r[a].image)):s.push(La(r[a]))}else s=La(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function La(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?xf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let yf=0;const Na=new B;class zt extends Ii{constructor(e=zt.DEFAULT_IMAGE,t=zt.DEFAULT_MAPPING,i=yn,r=yn,s=Rt,a=Hn,o=Pn,l=hn,c=zt.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=fi(),this.name="",this.source=new Al(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Na).x}get height(){return this.source.getSize(Na).y}get depth(){return this.source.getSize(Na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hi:e.x=e.x-Math.floor(e.x);break;case yn:e.x=e.x<0?0:1;break;case xo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hi:e.y=e.y-Math.floor(e.y);break;case yn:e.y=e.y<0?0:1;break;case xo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}zt.DEFAULT_IMAGE=null;zt.DEFAULT_MAPPING=Zh;zt.DEFAULT_ANISOTROPY=1;class St{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,S=(f+1)/2,R=(p+1)/2,A=(h+d)/4,_=(u+M)/4,x=(g+m)/4;return b>S&&b>R?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=A/i,s=_/i):S>R?S<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(S),i=A/r,s=x/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=_/s,r=x/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-M)/v,this.z=(d-h)/v,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar($e(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Sf extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new zt({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Al(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Zt extends Sf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class cu extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class wf extends zt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=At,this.minFilter=At,this.wrapR=yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class rt{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,c,h,u,d,f,g,M,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,h,u,d,f,g,M,m)}set(e,t,i,r,s,a,o,l,c,h,u,d,f,g,M,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=M,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-M*c,t[9]=-o*l,t[2]=M-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d+M*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=M+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d-M*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=M-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,M=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-M*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,M=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(bf,e,Ef)}lookAt(e,t,i){const r=this.elements;return an.subVectors(e,t),an.lengthSq()===0&&(an.z=1),an.normalize(),Qn.crossVectors(i,an),Qn.lengthSq()===0&&(Math.abs(i.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),Qn.crossVectors(i,an)),Qn.normalize(),as.crossVectors(an,Qn),r[0]=Qn.x,r[4]=as.x,r[8]=an.x,r[1]=Qn.y,r[5]=as.y,r[9]=an.y,r[2]=Qn.z,r[6]=as.z,r[10]=an.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],M=i[6],m=i[10],p=i[14],v=i[3],b=i[7],S=i[11],R=i[15],A=r[0],_=r[4],x=r[8],T=r[12],E=r[1],P=r[5],N=r[9],U=r[13],L=r[2],z=r[6],G=r[10],k=r[14],te=r[3],H=r[7],K=r[11],F=r[15];return s[0]=a*A+o*E+l*L+c*te,s[4]=a*_+o*P+l*z+c*H,s[8]=a*x+o*N+l*G+c*K,s[12]=a*T+o*U+l*k+c*F,s[1]=h*A+u*E+d*L+f*te,s[5]=h*_+u*P+d*z+f*H,s[9]=h*x+u*N+d*G+f*K,s[13]=h*T+u*U+d*k+f*F,s[2]=g*A+M*E+m*L+p*te,s[6]=g*_+M*P+m*z+p*H,s[10]=g*x+M*N+m*G+p*K,s[14]=g*T+M*U+m*k+p*F,s[3]=v*A+b*E+S*L+R*te,s[7]=v*_+b*P+S*z+R*H,s[11]=v*x+b*N+S*G+R*K,s[15]=v*T+b*U+S*k+R*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],M=e[7],m=e[11],p=e[15],v=l*f-c*d,b=o*f-c*u,S=o*d-l*u,R=a*f-c*h,A=a*d-l*h,_=a*u-o*h;return t*(M*v-m*b+p*S)-i*(g*v-m*R+p*A)+r*(g*b-M*R+p*_)-s*(g*S-M*A+m*_)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],M=e[13],m=e[14],p=e[15],v=t*o-i*a,b=t*l-r*a,S=t*c-s*a,R=i*l-r*o,A=i*c-s*o,_=r*c-s*l,x=h*M-u*g,T=h*m-d*g,E=h*p-f*g,P=u*m-d*M,N=u*p-f*M,U=d*p-f*m,L=v*U-b*N+S*P+R*E-A*T+_*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/L;return e[0]=(o*U-l*N+c*P)*z,e[1]=(r*N-i*U-s*P)*z,e[2]=(M*_-m*A+p*R)*z,e[3]=(d*A-u*_-f*R)*z,e[4]=(l*E-a*U-c*T)*z,e[5]=(t*U-r*E+s*T)*z,e[6]=(m*S-g*_-p*b)*z,e[7]=(h*_-d*S+f*b)*z,e[8]=(a*N-o*E+c*x)*z,e[9]=(i*E-t*N-s*x)*z,e[10]=(g*A-M*S+p*v)*z,e[11]=(u*S-h*A-f*v)*z,e[12]=(o*T-a*P-l*x)*z,e[13]=(t*P-i*T+r*x)*z,e[14]=(M*b-g*R-m*v)*z,e[15]=(h*R-u*b+d*v)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,h=a+a,u=o+o,d=s*c,f=s*h,g=s*u,M=a*h,m=a*u,p=o*u,v=l*c,b=l*h,S=l*u,R=i.x,A=i.y,_=i.z;return r[0]=(1-(M+p))*R,r[1]=(f+S)*R,r[2]=(g-b)*R,r[3]=0,r[4]=(f-S)*A,r[5]=(1-(d+p))*A,r[6]=(m+v)*A,r[7]=0,r[8]=(g+b)*_,r[9]=(m-v)*_,r[10]=(1-(d+M))*_,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Bi.set(r[0],r[1],r[2]).length();const o=Bi.set(r[4],r[5],r[6]).length(),l=Bi.set(r[8],r[9],r[10]).length();s<0&&(a=-a),gn.copy(this);const c=1/a,h=1/o,u=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,t.setFromRotationMatrix(gn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=Sn,l=!1){const c=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r);let g,M;if(l)g=s/(a-s),M=a*s/(a-s);else if(o===Sn)g=-(a+s)/(a-s),M=-2*a*s/(a-s);else if(o===Gr)g=-a/(a-s),M=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Sn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,M;if(l)g=1/(a-s),M=a/(a-s);else if(o===Sn)g=-2/(a-s),M=-(a+s)/(a-s);else if(o===Gr)g=-1/(a-s),M=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new B,gn=new rt,bf=new B(0,0,0),Ef=new B(1,1,1),Qn=new B,as=new B,an=new B,_c=new rt,vc=new cr;class di{constructor(e=0,t=0,i=0,r=di.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return _c.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_c,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vc.setFromEuler(this),this.setFromQuaternion(vc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Rl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Tf=0;const xc=new B,zi=new cr,Dn=new rt,os=new B,fr=new B,Af=new B,Rf=new cr,Mc=new B(1,0,0),yc=new B(0,1,0),Sc=new B(0,0,1),wc={type:"added"},Cf={type:"removed"},Gi={type:"childadded",child:null},Ia={type:"childremoved",child:null};class yt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yt.DEFAULT_UP.clone();const e=new B,t=new di,i=new cr,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new rt},normalMatrix:{value:new ze}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=yt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.multiply(zi),this}rotateOnWorldAxis(e,t){return zi.setFromAxisAngle(e,t),this.quaternion.premultiply(zi),this}rotateX(e){return this.rotateOnAxis(Mc,e)}rotateY(e){return this.rotateOnAxis(yc,e)}rotateZ(e){return this.rotateOnAxis(Sc,e)}translateOnAxis(e,t){return xc.copy(e).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mc,e)}translateY(e){return this.translateOnAxis(yc,e)}translateZ(e){return this.translateOnAxis(Sc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?os.copy(e):os.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(fr,os,this.up):Dn.lookAt(os,fr,this.up),this.quaternion.setFromRotationMatrix(Dn),r&&(Dn.extractRotation(r.matrixWorld),zi.setFromRotationMatrix(Dn),this.quaternion.premultiply(zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cf),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Rf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}yt.DEFAULT_UP=new B(0,1,0);yt.DEFAULT_MATRIX_AUTO_UPDATE=!0;yt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ut extends yt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pf={type:"move"};class Da{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const M of e.hand.values()){const m=t.getJointPose(M,i),p=this._getHandJoint(c,M);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pf)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function Ua(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=bl(e,1),t=$e(t,0,1),i=$e(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ua(a,s,e+1/3),this.g=Ua(a,s,e),this.b=Ua(a,s,e-1/3)}return Qe.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function i(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){const i=hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qn(e.r),this.g=qn(e.g),this.b=qn(e.b),this}copyLinearToSRGB(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return Qe.workingToColorSpace($t.copy(this),e),Math.round($e($t.r*255,0,255))*65536+Math.round($e($t.g*255,0,255))*256+Math.round($e($t.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace($t.copy(this),t);const i=$t.r,r=$t.g,s=$t.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-i)/u+2;break;case s:l=(i-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e=vt){Qe.workingToColorSpace($t.copy(this),e);const t=$t.r,i=$t.g,r=$t.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(ls);const i=Ir(jn.h,ls.h,t),r=Ir(jn.s,ls.s,t),s=Ir(jn.l,ls.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $t=new ke;ke.NAMES=hu;class Cl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new Cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ke(e),this.near=t,this.far=i}clone(){return new Pl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uu extends yt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const _n=new B,Un=new B,Fa=new B,Fn=new B,Hi=new B,Vi=new B,bc=new B,Oa=new B,ka=new B,Ba=new B,za=new St,Ga=new St,Ha=new St;class pn{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),_n.subVectors(e,t),r.cross(_n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){_n.subVectors(r,t),Un.subVectors(i,t),Fa.subVectors(e,t);const a=_n.dot(_n),o=_n.dot(Un),l=_n.dot(Fa),c=Un.dot(Un),h=Un.dot(Fa),u=a*c-o*o;if(u===0)return s.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return za.setScalar(0),Ga.setScalar(0),Ha.setScalar(0),za.fromBufferAttribute(e,t),Ga.fromBufferAttribute(e,i),Ha.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(za,s.x),a.addScaledVector(Ga,s.y),a.addScaledVector(Ha,s.z),a}static isFrontFacing(e,t,i,r){return _n.subVectors(i,t),Un.subVectors(e,t),_n.cross(Un).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),_n.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return pn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return pn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return pn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return pn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return pn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Hi.subVectors(r,i),Vi.subVectors(s,i),Oa.subVectors(e,i);const l=Hi.dot(Oa),c=Vi.dot(Oa);if(l<=0&&c<=0)return t.copy(i);ka.subVectors(e,r);const h=Hi.dot(ka),u=Vi.dot(ka);if(h>=0&&u<=h)return t.copy(r);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Hi,a);Ba.subVectors(e,s);const f=Hi.dot(Ba),g=Vi.dot(Ba);if(g>=0&&f<=g)return t.copy(s);const M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Vi,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return bc.subVectors(s,r),o=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(bc,o);const p=1/(m+M+d);return a=M*p,o=d*p,t.copy(i).addScaledVector(Hi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Di{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,vn):vn.fromBufferAttribute(s,a),vn.applyMatrix4(e.matrixWorld),this.expandByPoint(vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cs.copy(i.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vn),vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),hs.subVectors(this.max,pr),Wi.subVectors(e.a,pr),Xi.subVectors(e.b,pr),qi.subVectors(e.c,pr),ei.subVectors(Xi,Wi),ti.subVectors(qi,Xi),vi.subVectors(Wi,qi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-vi.z,vi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,vi.z,0,-vi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-vi.y,vi.x,0];return!Va(t,Wi,Xi,qi,hs)||(t=[1,0,0,0,1,0,0,0,1],!Va(t,Wi,Xi,qi,hs))?!1:(us.crossVectors(ei,ti),t=[us.x,us.y,us.z],Va(t,Wi,Xi,qi,hs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(On),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const On=[new B,new B,new B,new B,new B,new B,new B,new B],vn=new B,cs=new Di,Wi=new B,Xi=new B,qi=new B,ei=new B,ti=new B,vi=new B,pr=new B,hs=new B,us=new B,xi=new B;function Va(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){xi.fromArray(n,s);const o=r.x*Math.abs(xi.x)+r.y*Math.abs(xi.y)+r.z*Math.abs(xi.z),l=e.dot(xi),c=t.dot(xi),h=i.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Gn=Lf();function Lf(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),r=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,r[l]=24,r[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,r[l]=-c-1,r[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,r[l]=13,r[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,r[l]=24,r[l|256]=24):(i[l]=31744,i[l|256]=64512,r[l]=13,r[l|256]=13)}const s=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,s[l]=c|h}for(let l=1024;l<2048;++l)s[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:r,mantissaTable:s,exponentTable:a,offsetTable:o}}function Nf(n){Math.abs(n)>65504&&Fe("DataUtils.toHalfFloat(): Value out of range."),n=$e(n,-65504,65504),Gn.floatView[0]=n;const e=Gn.uint32View[0],t=e>>23&511;return Gn.baseTable[t]+((e&8388607)>>Gn.shiftTable[t])}function If(n){const e=n>>10;return Gn.uint32View[0]=Gn.mantissaTable[Gn.offsetTable[e]+(n&1023)]+Gn.exponentTable[e],Gn.floatView[0]}class ds{static toHalfFloat(e){return Nf(e)}static fromHalfFloat(e){return If(e)}}const bt=new B,fs=new Re;let Df=0;class tn extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Df++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=au,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?pa(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix3(e),this.setXY(t,fs.x,fs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):El(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tl(e,this.array)}}class du extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class fu extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class nt extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Uf=new Di,mr=new B,Wa=new B;class Ui{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Uf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);const t=mr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(mr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(Wa)),this.expandByPoint(mr.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Ff=0;const un=new rt,Xa=new yt,Yi=new B,on=new Di,gr=new Di,Dt=new B;class gt extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qd(e)?fu:du)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,i){return un.makeTranslation(e,t,i),this.applyMatrix4(un),this}scale(e,t,i){return un.makeScale(e,t,i),this.applyMatrix4(un),this}lookAt(e){return Xa.lookAt(e),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new nt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(on.min,gr.min),on.expandByPoint(Dt),Dt.addVectors(on.max,gr.max),on.expandByPoint(Dt)):(on.expandByPoint(gr.min),on.expandByPoint(gr.max))}on.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Dt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Dt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Dt.add(Yi)),r=Math.max(r,i.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let T=0;T<i.count;T++)o[T]=new B,l[T]=new B;const h=new B,u=new B,d=new B,f=new Re,g=new Re,M=new Re,m=new B,p=new B;function v(T,E,P){c[T]=c[E]=c[P]=1,h.fromBufferAttribute(i,T),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,P),f.fromBufferAttribute(s,T),g.fromBufferAttribute(s,E),M.fromBufferAttribute(s,P),u.sub(h),d.sub(h),g.sub(f),M.sub(f);const N=1/(g.x*M.y-M.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(N),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(N),o[T].add(m),o[E].add(m),o[P].add(m),l[T].add(p),l[E].add(p),l[P].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,E=b.length;T<E;++T){const P=b[T],N=P.start,U=P.count;for(let L=N,z=N+U;L<z;L+=3)v(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const S=new B,R=new B,A=new B,_=new B;function x(T){A.fromBufferAttribute(r,T),_.copy(A);const E=o[T];S.copy(E),S.sub(A.multiplyScalar(A.dot(E))).normalize(),R.crossVectors(_,E);const N=R.dot(l[T])<0?-1:1;a.setXYZW(T,S.x,S.y,S.z,N)}for(let T=0,E=i.count;T<E;++T)c[T]&&x(T);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const r=new B,s=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),M=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,M),a.fromBufferAttribute(t,m),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,M),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(M,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let M=0,m=l.length;M<m;M++){o.isInterleavedBufferAttribute?f=l[M]*o.data.stride+o.offset:f=l[M]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(t))}const s=e.morphAttributes;for(const c in s){const h=[],u=s[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Of{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=au,this.updateRanges=[],this.version=0,this.uuid=fi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Ec(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Ec(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const Qt=new B;class na{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?pa(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new na(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):El(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Tl(e,this.data.array)}}const qa=new B,kf=new B,Bf=new ze;class ii{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qa.subVectors(i,t).cross(kf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(qa),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Bf.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let zf=0;class $n extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=fi(),this.name="",this.type="Material",this.blending=Lr,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xh,this.blendDst=qh,this.blendEquation=si,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ii().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ar extends $n{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let $i;const _r=new B,Ki=new B,Zi=new B,Ji=new Re,vr=new Re,pu=new rt,ps=new B,xr=new B,ms=new B,Tc=new Re,Ya=new Re,Ac=new Re;class Wr extends yt{constructor(e=new ar){if(super(),this.isSprite=!0,this.type="Sprite",$i===void 0){$i=new gt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Of(t,5);$i.setIndex([0,1,2,0,2,3]),$i.setAttribute("position",new na(i,3,0,!1)),$i.setAttribute("uv",new na(i,2,3,!1))}this.geometry=$i,this.material=e,this.center=new Re(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),pu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Zi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Zi.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;gs(ps.set(-.5,-.5,0),Zi,a,Ki,r,s),gs(xr.set(.5,-.5,0),Zi,a,Ki,r,s),gs(ms.set(.5,.5,0),Zi,a,Ki,r,s),Tc.set(0,0),Ya.set(1,0),Ac.set(1,1);let o=e.ray.intersectTriangle(ps,xr,ms,!1,_r);if(o===null&&(gs(xr.set(-.5,.5,0),Zi,a,Ki,r,s),Ya.set(0,1),o=e.ray.intersectTriangle(ps,ms,xr,!1,_r),o===null))return;const l=e.ray.origin.distanceTo(_r);l<e.near||l>e.far||t.push({distance:l,point:_r.clone(),uv:pn.getInterpolation(_r,ps,xr,ms,Tc,Ya,Ac,new Re),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function gs(n,e,t,i,r,s){Ji.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(vr.x=s*Ji.x-r*Ji.y,vr.y=r*Ji.x+s*Ji.y):vr.copy(Ji),n.copy(e),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(pu)}const kn=new B,$a=new B,_s=new B,vs=new B;class ma{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.origin).addScaledVector(this.direction,t),kn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$a.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),vs.copy(this.origin).sub($a);const s=e.distanceTo(t)*.5,a=-this.direction.dot(_s),o=vs.dot(this.direction),l=-vs.dot(_s),c=vs.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=s*h,u>=0)if(d>=-g)if(d<=g){const M=1/h;u*=M,d*=M,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*s+o)),d=u>0?-s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(u=Math.max(0,-(a*s+o)),d=u>0?s:Math.min(Math.max(-s,-l),s),f=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($a).addScaledVector(_s,d),f}intersectSphere(e,t){if(e.radius<0)return null;kn.subVectors(e.center,this.origin);const i=kn.dot(this.direction),r=kn.dot(kn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,g=t.x-a.x,M=t.y-a.y,m=t.z-a.z,p=i.x-a.x,v=i.y-a.y,b=i.z-a.z,S=Math.abs(l),R=Math.abs(c),A=Math.abs(h);let _,x,T,E,P,N,U,L,z,G,k,te;if(S>=R&&S>=A?(T=l,N=u,z=g,te=p,l>=0?(_=c,x=h,E=d,P=f,U=M,L=m,G=v,k=b):(_=h,x=c,E=f,P=d,U=m,L=M,G=b,k=v)):R>=A?(T=c,N=d,z=M,te=v,c>=0?(_=h,x=l,E=f,P=u,U=m,L=g,G=b,k=p):(_=l,x=h,E=u,P=f,U=g,L=m,G=p,k=b)):(T=h,N=f,z=m,te=b,h>=0?(_=l,x=c,E=u,P=d,U=g,L=M,G=p,k=v):(_=c,x=l,E=d,P=u,U=M,L=g,G=v,k=p)),T===0)return null;const H=_/T,K=x/T,F=1/T,$=E-H*N,ne=P-K*N,q=U-H*z,se=L-K*z,xe=G-H*te,be=k-K*te,ue=xe*se-be*q,Ce=$*be-ne*xe,st=q*ne-se*$;if(r){if(ue<0||Ce<0||st<0)return null}else if((ue<0||Ce<0||st<0)&&(ue>0||Ce>0||st>0))return null;const Ie=ue+Ce+st;if(Ie===0)return null;const et=F*(ue*N+Ce*z+st*te);return(Ie>0?et<0:et>0)?null:this.at(et/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt extends $n{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=Kh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Rc=new rt,Mi=new ma,xs=new Ui,Cc=new B,Ms=new B,ys=new B,Ss=new B,Ka=new B,ws=new B,Pc=new B,bs=new B;class re extends yt{constructor(e=new gt,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){ws.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],u=s[l];h!==0&&(Ka.fromBufferAttribute(u,e),a?ws.addScaledVector(Ka,h):ws.addScaledVector(Ka.sub(t),h))}t.add(ws)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(s),Mi.copy(e.ray).recast(e.near),!(xs.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(xs,Cc)===null||Mi.origin.distanceToSquared(Cc)>(e.far-e.near)**2))&&(Rc.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(Rc),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=b;S<R;S+=3){const A=o.getX(S),_=o.getX(S+1),x=o.getX(S+2);r=Es(this,p,e,i,c,h,u,A,_,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(o.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const v=o.getX(m),b=o.getX(m+1),S=o.getX(m+2);r=Es(this,a,e,i,c,h,u,v,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,M=d.length;g<M;g++){const m=d[g],p=a[m.materialIndex],v=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=v,R=b;S<R;S+=3){const A=S,_=S+1,x=S+2;r=Es(this,p,e,i,c,h,u,A,_,x),r&&(r.faceIndex=Math.floor(S/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let m=g,p=M;m<p;m+=3){const v=m,b=m+1,S=m+2;r=Es(this,a,e,i,c,h,u,v,b,S),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Gf(n,e,t,i,r,s,a,o){let l;if(e.side===sn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ai,o),l===null)return null;bs.copy(o),bs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(bs);return c<t.near||c>t.far?null:{distance:c,point:bs.clone(),object:n}}function Es(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Ms),n.getVertexPosition(l,ys),n.getVertexPosition(c,Ss);const h=Gf(n,e,t,i,Ms,ys,Ss,Pc);if(h){const u=new B;pn.getBarycoord(Pc,Ms,ys,Ss,u),r&&(h.uv=pn.getInterpolatedAttribute(r,o,l,c,u,new Re)),s&&(h.uv1=pn.getInterpolatedAttribute(s,o,l,c,u,new Re)),a&&(h.normal=pn.getInterpolatedAttribute(a,o,l,c,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new B,materialIndex:0};pn.getNormal(Ms,ys,Ss,d.normal),h.face=d,h.barycoord=u}return h}class Xr extends zt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=At,h=At,u,d){super(null,a,o,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lc extends tn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Qi=new rt,Nc=new rt,Ts=[],Ic=new Di,Hf=new rt,Mr=new re,yr=new Ui;class Si extends re{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Hf)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qi),Ic.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(Ic)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Qi),yr.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Mr.geometry=this.geometry,Mr.material=this.material,Mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(i),e.ray.intersectsSphere(yr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qi),Nc.multiplyMatrices(i,Qi),Mr.matrixWorld=Nc,Mr.raycast(e,Ts);for(let a=0,o=Ts.length;a<o;a++){const l=Ts[a];l.instanceId=s,l.object=this,t.push(l)}Ts.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Lc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(r*this.count),r,this.count,fa,rn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;return s[l]=o,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yi=new Ui,Vf=new Re(.5,.5),As=new B;class qr{constructor(e=new ii,t=new ii,i=new ii,r=new ii,s=new ii,a=new ii){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],M=s[9],m=s[10],p=s[11],v=s[12],b=s[13],S=s[14],R=s[15];if(r[0].setComponents(c-a,f-h,p-g,R-v).normalize(),r[1].setComponents(c+a,f+h,p+g,R+v).normalize(),r[2].setComponents(c+o,f+u,p+M,R+b).normalize(),r[3].setComponents(c-o,f-u,p-M,R-b).normalize(),i)r[4].setComponents(l,d,m,S).normalize(),r[5].setComponents(c-l,f-d,p-m,R-S).normalize();else if(r[4].setComponents(c-l,f-d,p-m,R-S).normalize(),t===Sn)r[5].setComponents(c+l,f+d,p+m,R+S).normalize();else if(t===Gr)r[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),yi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),yi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(yi)}intersectsSprite(e){yi.center.set(0,0,0);const t=Vf.distanceTo(e.center);return yi.radius=.7071067811865476+t,yi.applyMatrix4(e.matrixWorld),this.intersectsSphere(yi)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(As.x=r.normal.x>0?e.max.x:e.min.x,As.y=r.normal.y>0?e.max.y:e.min.y,As.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(As)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Dc=new rt;class Ll{constructor(){this.coordinateSystem=Sn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){const s=t[r];Dc.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new qr),i[r].setFromProjectionMatrix(Dc,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new qr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new Ll().copy(this)}}class mu extends $n{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ia=new B,ra=new B,Uc=new rt,Sr=new ma,Rs=new Ui,Za=new B,Fc=new B;class Wf extends yt{constructor(e=new gt,t=new mu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ia.fromBufferAttribute(t,r-1),ra.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ia.distanceTo(ra);e.setAttribute("lineDistance",new nt(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rs.copy(i.boundingSphere),Rs.applyMatrix4(r),Rs.radius+=s,e.ray.intersectsSphere(Rs)===!1)return;Uc.copy(r).invert(),Sr.copy(e.ray).applyMatrix4(Uc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let M=f,m=g-1;M<m;M+=c){const p=h.getX(M),v=h.getX(M+1),b=Cs(this,e,Sr,l,p,v,M);b&&t.push(b)}if(this.isLineLoop){const M=h.getX(g-1),m=h.getX(f),p=Cs(this,e,Sr,l,M,m,g-1);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let M=f,m=g-1;M<m;M+=c){const p=Cs(this,e,Sr,l,M,M+1,M);p&&t.push(p)}if(this.isLineLoop){const M=Cs(this,e,Sr,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Cs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ia.fromBufferAttribute(o,r),ra.fromBufferAttribute(o,s),t.distanceSqToSegment(ia,ra,Za,Fc)>i)return;Za.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Za);if(!(c<e.near||c>e.far))return{distance:c,point:Fc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}class sa extends $n{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Oc=new rt,Zo=new ma,Ps=new Ui,Ls=new B;class Jo extends yt{constructor(e=new gt,t=new sa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(r),Ps.radius+=s,e.ray.intersectsSphere(Ps)===!1)return;Oc.copy(r).invert(),Zo.copy(e.ray).applyMatrix4(Oc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,M=f;g<M;g++){const m=c.getX(g);Ls.fromBufferAttribute(u,m),kc(Ls,m,l,r,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,M=f;g<M;g++)Ls.fromBufferAttribute(u,g),kc(Ls,g,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function kc(n,e,t,i,r,s,a){const o=Zo.distanceSqToPoint(n);if(o<t){const l=new B;Zo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gu extends zt{constructor(e=[],t=sr,i,r,s,a,o,l,c,h){super(e,t,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hr extends zt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pi extends zt{constructor(e,t,i=Nn,r,s,a,o=At,l=At,c,h=ui,u=1){if(h!==ui&&h!==Vn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Al(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _u extends Pi{constructor(e,t=Nn,i=sr,r,s,a=At,o=At,l,c=ui){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,r,s,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vu extends zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Oe extends gt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2));function g(M,m,p,v,b,S,R,A,_,x,T){const E=S/_,P=R/x,N=S/2,U=R/2,L=A/2,z=_+1,G=x+1;let k=0,te=0;const H=new B;for(let K=0;K<G;K++){const F=K*P-U;for(let $=0;$<z;$++){const ne=$*E-N;H[M]=ne*v,H[m]=F*b,H[p]=L,c.push(H.x,H.y,H.z),H[M]=0,H[m]=0,H[p]=A>0?1:-1,h.push(H.x,H.y,H.z),u.push($/_),u.push(1-K/x),k+=1}}for(let K=0;K<x;K++)for(let F=0;F<_;F++){const $=d+F+z*K,ne=d+F+z*(K+1),q=d+(F+1)+z*(K+1),se=d+(F+1)+z*K;l.push($,ne,se),l.push(ne,q,se),te+=6}o.addGroup(f,te,T),f+=te,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Yr extends gt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+s,M=r+1,m=new B,p=new B;for(let v=0;v<=g;v++){let b=0,S=0,R=0,A=0;if(v<=i){const T=v/i,E=T*Math.PI/2;S=-h-e*Math.cos(E),R=e*Math.sin(E),A=-e*Math.cos(E),b=T*u}else if(v<=i+s){const T=(v-i)/s;S=-h+T*t,R=e,A=0,b=u+T*d}else{const T=(v-i-s)/i,E=T*Math.PI/2;S=h+e*Math.sin(E),R=e*Math.cos(E),A=e*Math.sin(E),b=u+d+T*u}const _=Math.max(0,Math.min(1,b/f));let x=0;v===0?x=.5/r:v===g&&(x=-.5/r);for(let T=0;T<=r;T++){const E=T/r,P=E*Math.PI*2,N=Math.sin(P),U=Math.cos(P);p.x=-R*U,p.y=S,p.z=R*N,o.push(p.x,p.y,p.z),m.set(-R*U,A,R*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(E+x,_)}if(v>0){const T=(v-1)*M;for(let E=0;E<r;E++){const P=T+E,N=T+E+1,U=v*M+E,L=v*M+E+1;a.push(P,N,U),a.push(N,L,U)}}}this.setIndex(a),this.setAttribute("position",new nt(o,3)),this.setAttribute("normal",new nt(l,3)),this.setAttribute("uv",new nt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class Fi extends gt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new B,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new nt(a,3)),this.setAttribute("normal",new nt(o,3)),this.setAttribute("uv",new nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ut extends gt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],u=[],d=[],f=[];let g=0;const M=[],m=i/2;let p=0;v(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new nt(u,3)),this.setAttribute("normal",new nt(d,3)),this.setAttribute("uv",new nt(f,2));function v(){const S=new B,R=new B;let A=0;const _=(t-e)/i;for(let x=0;x<=s;x++){const T=[],E=x/s,P=E*(t-e)+e;for(let N=0;N<=r;N++){const U=N/r,L=U*l+o,z=Math.sin(L),G=Math.cos(L);R.x=P*z,R.y=-E*i+m,R.z=P*G,u.push(R.x,R.y,R.z),S.set(z,_,G).normalize(),d.push(S.x,S.y,S.z),f.push(U,1-E),T.push(g++)}M.push(T)}for(let x=0;x<r;x++)for(let T=0;T<s;T++){const E=M[T][x],P=M[T+1][x],N=M[T+1][x+1],U=M[T][x+1];(e>0||T!==0)&&(h.push(E,P,U),A+=3),(t>0||T!==s-1)&&(h.push(P,N,U),A+=3)}c.addGroup(p,A,0),p+=A}function b(S){const R=g,A=new Re,_=new B;let x=0;const T=S===!0?e:t,E=S===!0?1:-1;for(let N=1;N<=r;N++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),g++;const P=g;for(let N=0;N<=r;N++){const L=N/r*l+o,z=Math.cos(L),G=Math.sin(L);_.x=T*G,_.y=m*E,_.z=T*z,u.push(_.x,_.y,_.z),d.push(0,E,0),A.x=z*.5+.5,A.y=G*.5*E+.5,f.push(A.x,A.y),g++}for(let N=0;N<r;N++){const U=R+N,L=P+N;S===!0?h.push(L,L+1,U):h.push(L+1,L,U),x+=3}c.addGroup(p,x,S===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ut(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ga extends Ut{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ga(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nl extends gt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),h(),this.setAttribute("position",new nt(s,3)),this.setAttribute("normal",new nt(s.slice(),3)),this.setAttribute("uv",new nt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const b=new B,S=new B,R=new B;for(let A=0;A<t.length;A+=3)f(t[A+0],b),f(t[A+1],S),f(t[A+2],R),l(b,S,R,v)}function l(v,b,S,R){const A=R+1,_=[];for(let x=0;x<=A;x++){_[x]=[];const T=v.clone().lerp(S,x/A),E=b.clone().lerp(S,x/A),P=A-x;for(let N=0;N<=P;N++)N===0&&x===A?_[x][N]=T:_[x][N]=T.clone().lerp(E,N/P)}for(let x=0;x<A;x++)for(let T=0;T<2*(A-x)-1;T++){const E=Math.floor(T/2);T%2===0?(d(_[x][E+1]),d(_[x+1][E]),d(_[x][E])):(d(_[x][E+1]),d(_[x+1][E+1]),d(_[x+1][E]))}}function c(v){const b=new B;for(let S=0;S<s.length;S+=3)b.x=s[S+0],b.y=s[S+1],b.z=s[S+2],b.normalize().multiplyScalar(v),s[S+0]=b.x,s[S+1]=b.y,s[S+2]=b.z}function h(){const v=new B;for(let b=0;b<s.length;b+=3){v.x=s[b+0],v.y=s[b+1],v.z=s[b+2];const S=m(v)/2/Math.PI+.5,R=p(v)/Math.PI+.5;a.push(S,1-R)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){const b=a[v+0],S=a[v+2],R=a[v+4],A=Math.max(b,S,R),_=Math.min(b,S,R);A>.9&&_<.1&&(b<.2&&(a[v+0]+=1),S<.2&&(a[v+2]+=1),R<.2&&(a[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function f(v,b){const S=v*3;b.x=e[S+0],b.y=e[S+1],b.z=e[S+2]}function g(){const v=new B,b=new B,S=new B,R=new B,A=new Re,_=new Re,x=new Re;for(let T=0,E=0;T<s.length;T+=9,E+=6){v.set(s[T+0],s[T+1],s[T+2]),b.set(s[T+3],s[T+4],s[T+5]),S.set(s[T+6],s[T+7],s[T+8]),A.set(a[E+0],a[E+1]),_.set(a[E+2],a[E+3]),x.set(a[E+4],a[E+5]),R.copy(v).add(b).add(S).divideScalar(3);const P=m(R);M(A,E+0,v,P),M(_,E+2,b,P),M(x,E+4,S,P)}}function M(v,b,S,R){R<0&&v.x===1&&(a[b]=v.x-1),S.x===0&&S.z===0&&(a[b]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nl(e.vertices,e.indices,e.radius,e.detail)}}class Il extends Nl{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Il(e.radius,e.detail)}}class wn extends gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],M=[],m=[];for(let p=0;p<h;p++){const v=p*d-a;for(let b=0;b<c;b++){const S=b*u-s;g.push(S,-v,0),M.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){const b=v+c*p,S=v+c*(p+1),R=v+1+c*(p+1),A=v+1+c*p;f.push(b,S,A),f.push(S,R,A)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Dl extends gt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/r,f=new B,g=new Re;for(let M=0;M<=r;M++){for(let m=0;m<=i;m++){const p=s+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let M=0;M<r;M++){const m=M*(i+1);for(let p=0;p<i;p++){const v=p+m,b=v,S=v+i+1,R=v+i+2,A=v+1;o.push(b,S,A),o.push(S,R,A)}}this.setIndex(o),this.setAttribute("position",new nt(l,3)),this.setAttribute("normal",new nt(c,3)),this.setAttribute("uv",new nt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Bt extends gt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new B,d=new B,f=[],g=[],M=[],m=[];for(let p=0;p<=i;p++){const v=[],b=p/i,S=a+b*o,R=e*Math.cos(S),A=Math.sqrt(e*e-R*R);let _=0;p===0&&a===0?_=.5/t:p===i&&l===Math.PI&&(_=-.5/t);for(let x=0;x<=t;x++){const T=x/t,E=r+T*s;u.x=-A*Math.cos(E),u.y=R,u.z=A*Math.sin(E),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),m.push(T+_,1-b),v.push(c++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<t;v++){const b=h[p][v+1],S=h[p][v],R=h[p+1][v],A=h[p+1][v+1];(p!==0||a>0)&&f.push(b,S,A),(p!==i-1||l<Math.PI)&&f.push(S,R,A)}this.setIndex(f),this.setAttribute("position",new nt(g,3)),this.setAttribute("normal",new nt(M,3)),this.setAttribute("uv",new nt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class _a extends gt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:a,thetaLength:o},i=Math.floor(i),r=Math.floor(r);const l=[],c=[],h=[],u=[],d=new B,f=new B,g=new B;for(let M=0;M<=i;M++){const m=a+M/i*o;for(let p=0;p<=r;p++){const v=p/r*s;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(p/r),u.push(M/i)}}for(let M=1;M<=i;M++)for(let m=1;m<=r;m++){const p=(r+1)*M+m-1,v=(r+1)*(M-1)+m-1,b=(r+1)*(M-1)+m,S=(r+1)*M+m;l.push(p,v,S),l.push(v,b,S)}this.setIndex(l),this.setAttribute("position",new nt(c,3)),this.setAttribute("normal",new nt(h,3)),this.setAttribute("uv",new nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _a(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function or(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(Bc(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(Bc(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function jt(n){const e={};for(let t=0;t<n.length;t++){const i=or(n[t]);for(const r in i)e[r]=i[r]}return e}function Bc(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Xf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Wn={clone:or,merge:jt};var qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ft extends $n{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qf,this.fragmentShader=Yf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=Xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(r.value);break;case"v2":this.uniforms[i].value=new Re().fromArray(r.value);break;case"v3":this.uniforms[i].value=new B().fromArray(r.value);break;case"v4":this.uniforms[i].value=new St().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Mu extends Ft{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class je extends $n{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class $f extends $n{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Kf extends $n{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Zf extends $n{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Dr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(zc(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!zc(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function zc(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class yu{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const Jf=new yu;class es{constructor(e){this.manager=e!==void 0?e:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}es.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bn={};class Qf extends Error{constructor(e,t){super(e),this.response=t}}class jf extends es{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Dr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(Bn[e]!==void 0){Bn[e].push({onLoad:t,onProgress:i,onError:r});return}Bn[e]=[],Bn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Bn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let M=0;const m=new ReadableStream({start(p){v();function v(){u.read().then(({done:b,value:S})=>{if(b)p.close();else{M+=S.byteLength;const R=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let A=0,_=h.length;A<_;A++){const x=h[A];x.onProgress&&x.onProgress(R)}p.enqueue(S),v()}},b=>{p.error(b)})}}});return new Response(m)}else throw new Qf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Dr.add(`file:${e}`,c);const h=Bn[e];delete Bn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Bn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Bn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ji=new WeakMap;class ep extends es{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Dr.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0);else{let u=ji.get(a);u===void 0&&(u=[],ji.set(a,u)),u.push({onLoad:t,onError:r})}return a}const o=Hr("img");function l(){h(),t&&t(this);const u=ji.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ji.delete(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),Dr.remove(`image:${e}`);const d=ji.get(this)||[];for(let f=0;f<d.length;f++){const g=d[f];g.onError&&g.onError(u)}ji.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Dr.add(`image:${e}`,o),s.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class tp extends es{constructor(e){super(e)}load(e,t,i,r){const s=this,a=new Xr,o=new jf(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(s.withCredentials),o.load(e,function(l){let c;try{c=s.parse(l)}catch(h){r!==void 0?r(h):tt(h);return}s._applyTexData(a,c),t&&t(a,c)},i,r),a}createDataTexture(e){const t=new Xr;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:yn,e.wrapT=t.wrapT!==void 0?t.wrapT:yn,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Hn),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class Su extends es{constructor(e){super(e)}load(e,t,i,r){const s=new zt,a=new ep(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ul extends yt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class wu extends Ul{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Ja=new rt,Gc=new B,Hc=new B;class bu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Gc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gc),Hc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){Ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Ja,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Gr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ns=new B,Is=new cr,bn=new B;class Eu extends yt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ns,Is,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Is,bn.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ns,Is,bn),bn.x===1&&bn.y===1&&bn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ns,Is,bn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ni=new B,Vc=new Re,Wc=new Re;class cn extends Eu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Vc,Wc),t.subVectors(Wc,Vc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Nr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class np extends bu{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0}}class Fl extends Ul{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ol extends Eu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class ip extends bu{constructor(){super(new Ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rp extends Ul{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yt.DEFAULT_UP),this.updateMatrix(),this.target=new yt,this.shadow=new ip}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const er=-90,tr=1;class Qo extends yt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new cn(er,tr,e,t);r.layers=this.layers,this.add(r);const s=new cn(er,tr,e,t);s.layers=this.layers,this.add(s);const a=new cn(er,tr,e,t);a.layers=this.layers,this.add(a);const o=new cn(er,tr,e,t);o.layers=this.layers,this.add(o);const l=new cn(er,tr,e,t);l.layers=this.layers,this.add(l);const c=new cn(er,tr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class sp extends cn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ap{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=op.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function op(){this._document.hidden===!1&&this.reset()}const Xc=new rt;class lp{constructor(e,t,i=0,r=1/0){this.ray=new ma(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Rl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Xc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xc),this}intersectObject(e,t=!0,i=[]){return jo(e,this,i,t),i.sort(qc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)jo(e[r],this,i,t);return i.sort(qc),i}}function qc(n,e){return n.distance-e.distance}function jo(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)jo(s[a],e,t,!0)}}class cp{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Yc(n,e,t,i){const r=hp(i);switch(t){case tu:return n*e;case fa:return n*e/r.components*r.byteLength;case yl:return n*e/r.components*r.byteLength;case Ci:return n*e*2/r.components*r.byteLength;case Sl:return n*e*2/r.components*r.byteLength;case nu:return n*e*3/r.components*r.byteLength;case Pn:return n*e*4/r.components*r.byteLength;case wl:return n*e*4/r.components*r.byteLength;case Ws:case Xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qs:case Ys:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case wo:return Math.max(n,16)*Math.max(e,8)/4;case Mo:case So:return Math.max(n,8)*Math.max(e,8)/2;case bo:case Eo:case Ao:case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case To:case Js:case Co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Do:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ko:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Go:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ho:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yo:case $o:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Qs:case Ko:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hp(n){switch(n){case hn:case Jh:return{byteLength:1,components:1};case Br:case Qh:case Ct:return{byteLength:2,components:1};case xl:case Ml:return{byteLength:2,components:4};case Nn:case vl:case rn:return{byteLength:4,components:1};case jh:case eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ul}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ul);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Tu(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function up(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],M=u[f];M.start<=g.start+g.count+1?g.count=Math.max(g.count,M.start+M.count-g.start):(++d,u[d]=M)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const M=u[f];n.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var dp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,xp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ep=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Tp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Op=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$p=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,im=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,om=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,cm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,hm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,um=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,pm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ym=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Em=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Rm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Om=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Gm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$m=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Jm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,t0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,s0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,a0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,h0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,v0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,x0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,M0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,S0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,b0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,E0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,A0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,P0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,L0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,N0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,I0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,D0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,U0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,F0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,O0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,k0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,B0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,z0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,G0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,H0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,V0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,W0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:dp,alphahash_pars_fragment:fp,alphamap_fragment:pp,alphamap_pars_fragment:mp,alphatest_fragment:gp,alphatest_pars_fragment:_p,aomap_fragment:vp,aomap_pars_fragment:xp,batching_pars_vertex:Mp,batching_vertex:yp,begin_vertex:Sp,beginnormal_vertex:wp,bsdfs:bp,iridescence_fragment:Ep,bumpmap_pars_fragment:Tp,clipping_planes_fragment:Ap,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:Cp,clipping_planes_vertex:Pp,color_fragment:Lp,color_pars_fragment:Np,color_pars_vertex:Ip,color_vertex:Dp,common:Up,defaultnormal_vertex:Fp,displacementmap_pars_vertex:Op,displacementmap_vertex:kp,emissivemap_fragment:Bp,emissivemap_pars_fragment:zp,colorspace_fragment:Gp,colorspace_pars_fragment:Hp,envmap_fragment:Vp,envmap_common_pars_fragment:Wp,envmap_pars_fragment:Xp,envmap_pars_vertex:qp,envmap_physical_pars_fragment:im,envmap_vertex:Yp,fog_vertex:$p,fog_pars_vertex:Kp,fog_fragment:Zp,fog_pars_fragment:Jp,gradientmap_pars_fragment:Qp,lightmap_pars_fragment:jp,lights_lambert_fragment:em,lights_lambert_pars_fragment:tm,lights_pars_begin:nm,lights_toon_fragment:rm,lights_toon_pars_fragment:sm,lights_phong_fragment:am,lights_phong_pars_fragment:om,lights_physical_fragment:lm,lights_physical_pars_fragment:cm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,lightprobes_pars_fragment:fm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:_m,map_fragment:vm,map_pars_fragment:xm,map_particle_fragment:Mm,map_particle_pars_fragment:ym,metalnessmap_fragment:Sm,metalnessmap_pars_fragment:wm,morphinstance_vertex:bm,morphcolor_vertex:Em,morphnormal_vertex:Tm,morphtarget_pars_vertex:Am,morphtarget_vertex:Rm,normal_fragment_begin:Cm,normal_fragment_maps:Pm,normal_pars_fragment:Lm,normal_pars_vertex:Nm,normal_vertex:Im,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Fm,clearcoat_pars_fragment:Om,iridescence_pars_fragment:km,opaque_fragment:Bm,packing:zm,premultiplied_alpha_fragment:Gm,project_vertex:Hm,dithering_fragment:Vm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:Ym,shadowmap_pars_vertex:$m,shadowmap_vertex:Km,shadowmask_pars_fragment:Zm,skinbase_vertex:Jm,skinning_pars_vertex:Qm,skinning_vertex:jm,skinnormal_vertex:e0,specularmap_fragment:t0,specularmap_pars_fragment:n0,tonemapping_fragment:i0,tonemapping_pars_fragment:r0,transmission_fragment:s0,transmission_pars_fragment:a0,uv_pars_fragment:o0,uv_pars_vertex:l0,uv_vertex:c0,worldpos_vertex:h0,background_vert:u0,background_frag:d0,backgroundCube_vert:f0,backgroundCube_frag:p0,cube_vert:m0,cube_frag:g0,depth_vert:_0,depth_frag:v0,distance_vert:x0,distance_frag:M0,equirect_vert:y0,equirect_frag:S0,linedashed_vert:w0,linedashed_frag:b0,meshbasic_vert:E0,meshbasic_frag:T0,meshlambert_vert:A0,meshlambert_frag:R0,meshmatcap_vert:C0,meshmatcap_frag:P0,meshnormal_vert:L0,meshnormal_frag:N0,meshphong_vert:I0,meshphong_frag:D0,meshphysical_vert:U0,meshphysical_frag:F0,meshtoon_vert:O0,meshtoon_frag:k0,points_vert:B0,points_frag:z0,shadow_vert:G0,shadow_frag:H0,sprite_vert:V0,sprite_frag:W0},ve={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Rn={basic:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:jt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:jt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:jt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new ke(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:jt([ve.points,ve.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:jt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:jt([ve.common,ve.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:jt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:jt([ve.sprite,ve.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:jt([ve.common,ve.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:jt([ve.lights,ve.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Rn.physical={uniforms:jt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const Ds={r:0,b:0,g:0},X0=new rt,Au=new ze;Au.set(-1,0,0,0,1,0,0,0,1);function q0(n,e,t,i,r,s){const a=new ke(0);let o=r===!0?0:1,l,c,h=null,u=0,d=null;function f(v){let b=v.isScene===!0?v.background:null;if(b&&b.isTexture){const S=v.backgroundBlurriness>0;b=e.get(b,S)}return b}function g(v){let b=!1;const S=f(v);S===null?m(a,o):S&&S.isColor&&(m(S,1),b=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,s):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(v,b){const S=f(b);S&&S.isCubeTexture?(c===void 0&&(c=new re(new Oe(1,1,1),new Ft({name:"BackgroundCubeMaterial",uniforms:or(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=S,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(b.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Au),c.material.toneMapped=Qe.getTransfer(S.colorSpace)!==ot,(h!==S||u!==S.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new re(new wn(2,2),new Ft({name:"BackgroundMaterial",uniforms:or(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(S.colorSpace)!==ot,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,d=n.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,b){v.getRGB(Ds,xu(n)),t.buffers.color.setClear(Ds.r,Ds.g,Ds.b,b,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,b=1){a.set(v),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,m(a,o)},render:g,addToRenderList:M,dispose:p}}function Y0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(P,N,U,L,z){let G=!1;const k=u(P,L,U,N);s!==k&&(s=k,c(s.object)),G=f(P,L,U,z),G&&g(P,L,U,z),z!==null&&e.update(z,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,S(P,N,U,L),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function u(P,N,U,L){const z=L.wireframe===!0;let G=i[N.id];G===void 0&&(G={},i[N.id]=G);const k=P.isInstancedMesh===!0?P.id:0;let te=G[k];te===void 0&&(te={},G[k]=te);let H=te[U.id];H===void 0&&(H={},te[U.id]=H);let K=H[z];return K===void 0&&(K=d(l()),H[z]=K),K}function d(P){const N=[],U=[],L=[];for(let z=0;z<t;z++)N[z]=0,U[z]=0,L[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:U,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,N,U,L){const z=s.attributes,G=N.attributes;let k=0;const te=U.getAttributes();for(const H in te)if(te[H].location>=0){const F=z[H];let $=G[H];if($===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),F===void 0||F.attribute!==$||$&&F.data!==$.data)return!0;k++}return s.attributesNum!==k||s.index!==L}function g(P,N,U,L){const z={},G=N.attributes;let k=0;const te=U.getAttributes();for(const H in te)if(te[H].location>=0){let F=G[H];F===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(F=P.instanceColor));const $={};$.attribute=F,F&&F.data&&($.data=F.data),z[H]=$,k++}s.attributes=z,s.attributesNum=k,s.index=L}function M(){const P=s.newAttributes;for(let N=0,U=P.length;N<U;N++)P[N]=0}function m(P){p(P,0)}function p(P,N){const U=s.newAttributes,L=s.enabledAttributes,z=s.attributeDivisors;U[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),z[P]!==N&&(n.vertexAttribDivisor(P,N),z[P]=N)}function v(){const P=s.newAttributes,N=s.enabledAttributes;for(let U=0,L=N.length;U<L;U++)N[U]!==P[U]&&(n.disableVertexAttribArray(U),N[U]=0)}function b(P,N,U,L,z,G,k){k===!0?n.vertexAttribIPointer(P,N,U,z,G):n.vertexAttribPointer(P,N,U,L,z,G)}function S(P,N,U,L){M();const z=L.attributes,G=U.getAttributes(),k=N.defaultAttributeValues;for(const te in G){const H=G[te];if(H.location>=0){let K=z[te];if(K===void 0&&(te==="instanceMatrix"&&P.instanceMatrix&&(K=P.instanceMatrix),te==="instanceColor"&&P.instanceColor&&(K=P.instanceColor)),K!==void 0){const F=K.normalized,$=K.itemSize,ne=e.get(K);if(ne===void 0)continue;const q=ne.buffer,se=ne.type,xe=ne.bytesPerElement,be=se===n.INT||se===n.UNSIGNED_INT||K.gpuType===vl;if(K.isInterleavedBufferAttribute){const ue=K.data,Ce=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,st=K.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ie=0;Ie<H.locationSize;Ie++)p(H.location+Ie,ue.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ie=0;Ie<H.locationSize;Ie++)m(H.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Ie=0;Ie<H.locationSize;Ie++)b(H.location+Ie,$/H.locationSize,se,F,Ce*xe,(st+$/H.locationSize*Ie)*xe,be)}else{if(K.isInstancedBufferAttribute){for(let ue=0;ue<H.locationSize;ue++)p(H.location+ue,K.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ue=0;ue<H.locationSize;ue++)m(H.location+ue);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ue=0;ue<H.locationSize;ue++)b(H.location+ue,$/H.locationSize,se,F,$*xe,$/H.locationSize*ue*xe,be)}}else if(k!==void 0){const F=k[te];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(H.location,F);break;case 3:n.vertexAttrib3fv(H.location,F);break;case 4:n.vertexAttrib4fv(H.location,F);break;default:n.vertexAttrib1fv(H.location,F)}}}}v()}function R(){T();for(const P in i){const N=i[P];for(const U in N){const L=N[U];for(const z in L){const G=L[z];for(const k in G)h(G[k].object),delete G[k];delete L[z]}}delete i[P]}}function A(P){if(i[P.id]===void 0)return;const N=i[P.id];for(const U in N){const L=N[U];for(const z in L){const G=L[z];for(const k in G)h(G[k].object),delete G[k];delete L[z]}}delete i[P.id]}function _(P){for(const N in i){const U=i[N];for(const L in U){const z=U[L];if(z[P.id]===void 0)continue;const G=z[P.id];for(const k in G)h(G[k].object),delete G[k];delete z[P.id]}}}function x(P){for(const N in i){const U=i[N],L=P.isInstancedMesh===!0?P.id:0,z=U[L];if(z!==void 0){for(const G in z){const k=z[G];for(const te in k)h(k[te].object),delete k[te];delete z[G]}delete U[L],Object.keys(U).length===0&&delete i[N]}}}function T(){E(),a=!0,s!==r&&(s=r,c(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:E,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:_,initAttributes:M,enableAttribute:m,disableUnusedAttributes:v}}function $0(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function K0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const _=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(_){return!(_!==Pn&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){const x=_===Ct&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==hn&&_!==rn&&!x&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:S,maxSamples:R,samples:A}}function Z0(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ii,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{const v=s?0:i,b=v*4;let S=p.clippingState||null;l.value=S,S=h(g,d,b,f);for(let R=0;R!==b;++R)S[R]=t[R];p.clippingState=S,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const M=u!==null?u.length:0;let m=null;if(M!==0){if(m=l.value,g!==!0||m===null){const p=f+M*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,S=f;b!==M;++b,S+=4)a.copy(u[b]).applyMatrix4(v,o),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,m}}class kl extends Zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Oe(5,5,5),s=new Ft({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:sn,blending:ln});s.uniforms.tEquirect.value=t;const a=new re(r,s),o=t.minFilter;return t.minFilter===Hn&&(t.minFilter=Rt),new Qo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const $c=256,J0=3,Q0=20,Ru=256,Cu=16,j0=3,eg=new B,tg=new ke;class $r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qo(1,10,null),this._boxMesh=new re(new Oe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=eg}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(tg));const m=new Qo(i,r,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,lu(e))}_fromTexture(e,t){e.mapping===sr||e.mapping===kr?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Kc(e,!1,!1),i=Math.log2(e)-J0;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===sr||e.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ng(),this._integrationMaterial=ig());const t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Cu);for(let a=0;a<=i;a++){const o=$r.lodToRoughness(a,i);if(a>i-j0)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(Ru*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rg());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function Kc(n,e,t){return new kl(n,{minFilter:Hn,generateMipmaps:e,type:Ct,colorSpace:zr,depthBuffer:t})}function ts(n,e,t){return new Ft({name:n,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:sn,blending:ln,depthTest:!1,depthWrite:!1})}function ng(){return ts("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ru}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ig(){return ts("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Cu}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rg(){return ts("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Zc(){return ts("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Jc(){return ts("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function sg(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,f=!1){return d==null?null:f?a(d):s(d)}function s(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ea||f===Ta)if(e.has(d)){const g=e.get(d).texture;return o(g,d.mapping)}else{const g=d.image;if(g&&g.height>0){const M=new kl(g.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),o(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,g=f===Ea||f===Ta,M=f===sr||f===kr;if(g||M){let m=t.get(d);const p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new $r(n)),m=g?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const v=d.image;return g&&v&&v.height>0||M&&v&&l(v)?(i===null&&(i=new $r(n)),m=g?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ea?d.mapping=sr:f===Ta&&(d.mapping=kr),d}function l(d){let f=0;const g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){const f=d.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:u}}function ag(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$s("WebGLRenderer: "+i+" extension not supported."),r}}}function og(n,e,t,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const M=s.get(g);M&&(e.remove(M),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return r[M.id]!==void 0||(M.addEventListener("dispose",o),r[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function h(g){const M=g.attributes;for(const m in M)e.update(M[m],n.ARRAY_BUFFER)}function u(g){const M=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const v=M!==null?M.array.length:m.array.length/3-1,b=m.count>=65535?fu:du,S=new b(Math.ceil(v/3)*6,1),R=S.array;if(M!==null){const _=M.array;p=M.version;for(let x=0,T=0;x<v;x+=3){const E=_[x+0],P=_[x+1],N=_[x+2];R[T++]=E,R[T++]=P,R[T++]=P,R[T++]=N,R[T++]=N,R[T++]=E}}else{p=m.version;for(let _=0,x=0;_<v;_+=3){const T=_+0,E=_+1,P=_+2;R[x++]=T,R[x++]=E,R[x++]=E,R[x++]=P,R[x++]=P,R[x++]=T}}S.version=p;const A=s.get(g);A&&e.remove(A),s.set(g,S)}function d(g){const M=s.get(g);if(M){const m=g.index;m!==null&&M.version<m.version&&u(g)}else u(g);return s.get(g)}function f(){for(const g in r){const M=r[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function lg(n,e,t){let i;function r(u){i=u}let s,a;function o(u){s=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,s,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,s,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,u,0,f);let M=0;for(let m=0;m<f;m++)M+=d[m];t.update(M,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function cg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hg(n,e,t){const i=new WeakMap,r=new St;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let E=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var f=E;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let S=0;g===!0&&(S=1),M===!0&&(S=2),m===!0&&(S=3);let R=o.attributes.position.count*S,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const _=new Float32Array(R*A*4*u),x=new cu(_,R,A,u);x.type=rn,x.needsUpdate=!0;const T=S*4;for(let P=0;P<u;P++){const N=p[P],U=v[P],L=b[P],z=R*A*4*P;for(let G=0;G<N.count;G++){const k=G*T;g===!0&&(r.fromBufferAttribute(N,G),_[z+k+0]=r.x,_[z+k+1]=r.y,_[z+k+2]=r.z,_[z+k+3]=0),M===!0&&(r.fromBufferAttribute(U,G),_[z+k+4]=r.x,_[z+k+5]=r.y,_[z+k+6]=r.z,_[z+k+7]=0),m===!0&&(r.fromBufferAttribute(L,G),_[z+k+8]=r.x,_[z+k+9]=r.y,_[z+k+10]=r.z,_[z+k+11]=L.itemSize===4?r.w:1)}}d={count:u,texture:x,size:new Re(R,A)},i.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const M=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",M),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function ug(n,e,t,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==h&&(e.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const dg={[dl]:"LINEAR_TONE_MAPPING",[fl]:"REINHARD_TONE_MAPPING",[pl]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[gl]:"AGX_TONE_MAPPING",[_l]:"NEUTRAL_TONE_MAPPING",[ml]:"CUSTOM_TONE_MAPPING"};function fg(n,e,t,i,r,s){const a=new Zt(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new gt;h.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new nt([0,2,0,0,2,0],2));const u=new Mu({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new re(h,u),f=new Ol(-1,1,1,-1,0,1);let g=null,M=null,m=!1,p,v=null,b=[],S=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let _=0;_<b.length;_++){const x=b[_];x.setSize&&x.setSize(R,A)}},this.setEffects=function(R){b=R,S=b.length>0&&b[0].isRenderPass===!0;const A=a.width,_=a.height;b.length>0&&o===null&&(o=new Zt(A,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}),l=new Zt(A,_,{type:Ct,depthBuffer:!1,stencilBuffer:!1}));const x=r===!0&&b.some(T=>T.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Pi(A,_),s===!0&&(c.format=Vn,c.type=Ri)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let T=0;T<b.length;T++){const E=b[T];E.setSize&&E.setSize(A,_),x&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===Xn&&b.length===0)return!1;if(v=A,A!==null){const _=A.width,x=A.height;(a.width!==_||a.height!==x)&&this.setSize(_,x)}return S===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Xn,!0},this.hasRenderPass=function(){return S},this.end=function(R,A){R.toneMapping=p,m=!0;let _=a,x=o;for(let T=0;T<b.length;T++){const E=b[T];E.enabled!==!1&&(E.render(R,x,_,A),E.needsSwap!==!1&&(_=x,x=x===o?l:o))}if(g!==R.outputColorSpace||M!==R.toneMapping){g=R.outputColorSpace,M=R.toneMapping,u.defines={},Qe.getTransfer(g)===ot&&(u.defines.SRGB_TRANSFER="");const T=dg[M];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,R.setRenderTarget(v),R.render(d,f),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const Pu=new zt,Lu=new Pi(1,1),Nu=new _u(1),Iu=new cu,Du=new wf,Uu=new gu,Qc=[],jc=[],eh=new Float32Array(16),th=new Float32Array(9),nh=new Float32Array(4);function ur(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Qc[r];if(s===void 0&&(s=new Float32Array(r),Qc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Pt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Lt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function va(n,e){let t=jc[e];t===void 0&&(t=new Int32Array(e),jc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2fv(this.addr,e),Lt(t,e)}}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pt(t,e))return;n.uniform3fv(this.addr,e),Lt(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4fv(this.addr,e),Lt(t,e)}}function vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;nh.set(i),n.uniformMatrix2fv(this.addr,!1,nh),Lt(t,i)}}function xg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;th.set(i),n.uniformMatrix3fv(this.addr,!1,th),Lt(t,i)}}function Mg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Pt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Pt(t,i))return;eh.set(i),n.uniformMatrix4fv(this.addr,!1,eh),Lt(t,i)}}function yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2iv(this.addr,e),Lt(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3iv(this.addr,e),Lt(t,e)}}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4iv(this.addr,e),Lt(t,e)}}function Eg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pt(t,e))return;n.uniform2uiv(this.addr,e),Lt(t,e)}}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pt(t,e))return;n.uniform3uiv(this.addr,e),Lt(t,e)}}function Rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pt(t,e))return;n.uniform4uiv(this.addr,e),Lt(t,e)}}function xa(n){return n.version===0&&(n.compareFunction=su,n.needsUpdate=!0),n}function Cg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=xa(Lu):s=Pu,t.setTexture2D(e||s,r)}function Pg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Du,r)}function Lg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xa(Nu):s=Uu,t.setTextureCube(e||s,r)}function Ng(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Iu,r)}function Ig(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return xg;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return wg;case 35669:case 35673:return bg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Dg(n,e){n.uniform1fv(this.addr,e)}function Ug(n,e){const t=ur(e,this.size,2);n.uniform2fv(this.addr,t)}function Fg(n,e){const t=ur(e,this.size,3);n.uniform3fv(this.addr,t)}function Og(n,e){const t=ur(e,this.size,4);n.uniform4fv(this.addr,t)}function kg(n,e){const t=ur(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bg(n,e){const t=ur(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function zg(n,e){const t=ur(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Gg(n,e){n.uniform1iv(this.addr,e)}function Hg(n,e){n.uniform2iv(this.addr,e)}function Vg(n,e){n.uniform3iv(this.addr,e)}function Wg(n,e){n.uniform4iv(this.addr,e)}function Xg(n,e){n.uniform1uiv(this.addr,e)}function qg(n,e){n.uniform2uiv(this.addr,e)}function Yg(n,e){n.uniform3uiv(this.addr,e)}function $g(n,e){n.uniform4uiv(this.addr,e)}function Kg(n,e,t){const i=this.cache,r=e.length,s=va(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=xa(Lu):a=Pu;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function Zg(n,e,t){const i=this.cache,r=e.length,s=va(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Du,s[a])}function Jg(n,e,t){const i=this.cache,r=e.length,s=va(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xa(Nu):a=Uu;for(let o=0;o!==r;++o)t.setTextureCube(e[o]||a,s[o])}function Qg(n,e,t){const i=this.cache,r=e.length,s=va(t,r);Pt(i,s)||(n.uniform1iv(this.addr,s),Lt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Iu,s[a])}function jg(n){switch(n){case 5126:return Dg;case 35664:return Ug;case 35665:return Fg;case 35666:return Og;case 35674:return kg;case 35675:return Bg;case 35676:return zg;case 5124:case 35670:return Gg;case 35667:case 35671:return Hg;case 35668:case 35672:return Vg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return qg;case 36295:return Yg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Zg;case 35680:case 36300:case 36308:case 36293:return Jg;case 36289:case 36303:case 36311:case 36292:return Qg}}class e_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}}class t_{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jg(t.type)}}class n_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function ih(n,e){n.seq.push(e),n.map[e.id]=e}function i_(n,e,t){const i=n.name,r=i.length;for(Qa.lastIndex=0;;){const s=Qa.exec(i),a=Qa.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){ih(t,c===void 0?new e_(o,n,e):new t_(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new n_(o),ih(t,u)),t=u}}}class Ks{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);i_(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function rh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const r_=37297;let s_=0;function a_(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const sh=new ze;function o_(n){Qe._getMatrix(sh,Qe.workingColorSpace,n);const e=`mat3( ${sh.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case ea:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ah(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+a_(n.getShaderSource(e),o)}else return s}function l_(n,e){const t=o_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const c_={[dl]:"Linear",[fl]:"Reinhard",[pl]:"Cineon",[jr]:"ACESFilmic",[gl]:"AgX",[_l]:"Neutral",[ml]:"Custom"};function h_(n,e){const t=c_[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Us=new B;function u_(){Qe.getLuminanceCoefficients(Us);const n=Us.x.toFixed(4),e=Us.y.toFixed(4),t=Us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function d_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function f_(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function p_(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rr(n){return n!==""}function oh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const m_=/^[ \t]*#include +<([\w\d./]+)>/gm;function el(n){return n.replace(m_,g_)}function g_(n,e){const t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return el(t)}const __=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(n){return n.replace(__,v_)}function v_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function hh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const x_={[Pr]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function M_(n){return x_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const y_={[kr]:"ENVMAP_MODE_REFRACTION"};function S_(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y_[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const w_={[Kh]:"ENVMAP_BLENDING_MULTIPLY",[Gd]:"ENVMAP_BLENDING_MIX",[Hd]:"ENVMAP_BLENDING_ADD"};function b_(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":w_[n.combine]||"ENVMAP_BLENDING_NONE"}function E_(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=M_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=S_(t),u=b_(t),d=d_(t),f=f_(s),g=r.createProgram();let M,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),M.length>0&&(M+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(M=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==Xn?h_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,l_("linearToOutputTexel",t.outputColorSpace),u_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=el(a),a=oh(a,t),a=lh(a,t),o=el(o),o=oh(o,t),o=lh(o,t),a=ch(a),o=ch(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,m=["#define varying in",t.glslVersion===uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=p+M+a,b=p+m+o,S=rh(r,r.VERTEX_SHADER,v),R=rh(r,r.FRAGMENT_SHADER,b);r.attachShader(g,S),r.attachShader(g,R),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(E){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(g)||"",N=r.getShaderInfoLog(S)||"",U=r.getShaderInfoLog(R)||"",L=P.trim(),z=N.trim(),G=U.trim();let k=!0,te=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(k=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,S,R);else{const H=ah(r,S,"vertex"),K=ah(r,R,"fragment");tt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+L+`
`+H+`
`+K)}else L!==""?Fe("WebGLProgram: Program Info Log:",L):(z===""||G==="")&&(te=!1);te&&(E.diagnostics={runnable:k,programLog:L,vertexShader:{log:z,prefix:M},fragmentShader:{log:G,prefix:m}})}r.deleteShader(S),r.deleteShader(R),_=new Ks(r,g),x=p_(r,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(g,r_)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=R,this}let T_=0;class A_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new R_(e),t.set(e,i)),i}}class R_{constructor(e){this.id=T_++,this.code=e,this.usedTimes=0}}function C_(n){return n===Ci||n===Js||n===Qs}function P_(n,e,t,i,r,s){const a=new Rl,o=new A_,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,x,T,E,P,N){const U=E.fog,L=P.geometry,z=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?E.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,k=e.get(_.envMap||z,G),te=d[_.type];let H=i.precision;_.precision!==null&&(H=i.getMaxPrecision(_.precision),H!==_.precision&&Fe("WebGLProgram.getParameters:",_.precision,"not supported, using",H,"instead."));const K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,F=K!==void 0?K.length:0;let $=0;L.morphAttributes.position!==void 0&&($=1),L.morphAttributes.normal!==void 0&&($=2),L.morphAttributes.color!==void 0&&($=3);let ne,q,se,xe;if(te){const _e=Rn[te];ne=_e.vertexShader,q=_e.fragmentShader}else{ne=_.vertexShader,q=_.fragmentShader;const _e=o.getVertexShaderStage(_),lt=o.getFragmentShaderStage(_);o.update(_,_e,lt),se=_e.id,xe=lt.id}const be=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,st=P.isBatchedMesh===!0,Ie=!!_.map,et=!!_.matcap,Ne=!!k,Se=Ne&&k.isPMREMTexture===!0,Ke=!!_.aoMap,Ye=!!_.lightMap,qe=!!_.bumpMap&&_.wireframe===!1,Ge=!!_.normalMap,xt=!!_.displacementMap,Mt=!!_.emissiveMap,Gt=!!_.metalnessMap,Ht=!!_.roughnessMap,Vt=_.anisotropy>0,O=_.clearcoat>0,Wt=_.diffuseRoughness>0,ct=_.dispersion>0,ht=_.retroreflectivity>0,de=_.iridescence>0,pt=_.sheen>0,Pe=_.transmission>0,Ue=Vt&&!!_.anisotropyMap,C=O&&!!_.clearcoatMap,y=O&&!!_.clearcoatNormalMap,V=O&&!!_.clearcoatRoughnessMap,ie=Wt&&!!_.diffuseRoughnessMap,ee=de&&!!_.iridescenceMap,oe=de&&!!_.iridescenceThicknessMap,he=pt&&!!_.sheenColorMap,Z=pt&&!!_.sheenRoughnessMap,Q=!!_.specularMap,le=!!_.specularColorMap,I=!!_.specularIntensityMap,j=Pe&&!!_.transmissionMap,J=Pe&&!!_.thicknessMap,pe=!!_.gradientMap,ce=!!_.alphaMap,fe=_.alphaTest>0,Le=!!_.alphaHash,We=!!_.extensions;let ae=Xn;_.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ae=n.toneMapping);const De=Se?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,He={shaderID:te,shaderType:_.type,shaderName:_.name,vertexShader:ne,fragmentShader:q,defines:_.defines,customVertexShaderID:se,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:H,batching:st,batchingColor:st&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ie,matcap:et,envMap:Ne,envMapMode:Ne&&k.mapping,envMapPMREM:Se,envMapMaxLod:Se?De.length-1:null,envMapSize:Se?De[0].width:null,aoMap:Ke,lightMap:Ye,bumpMap:qe,normalMap:Ge,displacementMap:xt,emissiveMap:Mt,normalMapObjectSpace:Ge&&_.normalMapType===Xd,normalMapTangentSpace:Ge&&_.normalMapType===js,packedNormalMap:Ge&&_.normalMapType===js&&C_(_.normalMap.format),metalnessMap:Gt,roughnessMap:Ht,anisotropy:Vt,anisotropyMap:Ue,clearcoat:O,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:V,diffuseRoughness:Wt,diffuseRoughnessMap:ie,dispersion:ct,retroreflection:ht,iridescence:de,iridescenceMap:ee,iridescenceThicknessMap:oe,sheen:pt,sheenColorMap:he,sheenRoughnessMap:Z,specularMap:Q,specularColorMap:le,specularIntensityMap:I,transmission:Pe,transmissionMap:j,thicknessMap:J,gradientMap:pe,opaque:_.transparent===!1&&_.blending===Lr&&_.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:Le,combine:_.combine,mapUv:Ie&&f(_.map.channel),aoMapUv:Ke&&f(_.aoMap.channel),lightMapUv:Ye&&f(_.lightMap.channel),bumpMapUv:qe&&f(_.bumpMap.channel),normalMapUv:Ge&&f(_.normalMap.channel),displacementMapUv:xt&&f(_.displacementMap.channel),emissiveMapUv:Mt&&f(_.emissiveMap.channel),metalnessMapUv:Gt&&f(_.metalnessMap.channel),roughnessMapUv:Ht&&f(_.roughnessMap.channel),anisotropyMapUv:Ue&&f(_.anisotropyMap.channel),clearcoatMapUv:C&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ee&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:he&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(_.sheenRoughnessMap.channel),specularMapUv:Q&&f(_.specularMap.channel),specularColorMapUv:le&&f(_.specularColorMap.channel),specularIntensityMapUv:I&&f(_.specularIntensityMap.channel),transmissionMapUv:j&&f(_.transmissionMap.channel),thicknessMapUv:J&&f(_.thicknessMap.channel),alphaMapUv:ce&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ge||Vt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ie||ce),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&Ge===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:$,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:N.filter(_e=>_e.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&_.map.isVideoTexture===!0&&Qe.getTransfer(_.map.colorSpace)===ot,decodeVideoTextureEmissive:Mt&&_.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(_.emissiveMap.colorSpace)===ot,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===kt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:We&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&_.extensions.multiDraw===!0||st)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function M(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)x.push(T),x.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(x,_),p(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function m(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapPMREM),_.push(x.envMapMaxLod),_.push(x.envMapSize),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.diffuseRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.numSunLights),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numSunLightShadows),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.numLightProbeGrids),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function p(_,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function v(_){const x=d[_.type];let T;if(x){const E=Rn[x];T=Wn.clone(E.uniforms)}else T=_.uniforms;return T}function b(_,x){let T=h.get(x);return T!==void 0?++T.usedTimes:(T=new E_(n,x,_,r),c.push(T),h.set(x,T)),T}function S(_){if(--_.usedTimes===0){const x=c.indexOf(_);c[x]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function R(_){o.remove(_)}function A(){o.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:v,acquireProgram:b,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:A}}function L_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function N_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function uh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function dh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,M,m,p){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:m,group:p},n[e]=v):(v.id=d.id,v.object=d,v.geometry=f,v.material=g,v.materialVariant=a(d),v.groupOrder=M,v.renderOrder=d.renderOrder,v.z=m,v.group=p),e++,v}function l(d,f,g,M,m,p,v){v.reversedDepth===!0&&(m=-m);const b=o(d,f,g,M,m,p);g.transmission>0?i.push(b):g.transparent===!0?r.push(b):t.push(b)}function c(d,f,g,M,m,p){const v=o(d,f,g,M,m,p);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):t.unshift(v)}function h(d,f){t.length>1&&t.sort(d||N_),i.length>1&&i.sort(f||uh),r.length>1&&r.sort(f||uh)}function u(){for(let d=e,f=n.length;d<f;d++){const g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:h}}function I_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new dh,n.set(i,[a])):r>=s.length?(a=new dh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new ke};break;case"SpotLight":t={position:new B,direction:new B,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function U_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let F_=0;function O_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function k_(n){const e=new D_,t=U_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new B);const r=new B,s=new rt,a=new rt;function o(c){let h=0,u=0,d=0;for(let N=0;N<9;N++)i.probe[N].set(0,0,0);let f=0,g=0,M=0,m=0,p=0,v=0,b=0,S=0,R=0,A=0,_=0,x=0,T=0,E=0;c.sort(O_);for(let N=0,U=c.length;N<U;N++){const L=c[N],z=L.color,G=L.intensity,k=L.distance;let te=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ci?te=L.shadow.map.texture:te=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=z.r*G,u+=z.g*G,d+=z.b*G;else if(L.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(L.sh.coefficients[H],G);E++}else if(L.isSunLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,F=t.get(L);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[g]=F,i.sunShadowMap[g]=te;const $=K.getViewportCount();for(let ne=0;ne<$;ne++)i.sunShadowMatrix[M+ne]=K.getMatrix(ne),i.sunShadowCascade[M+ne]=K._cascadeData[ne];M+=$,g++}i.sun[f]=H,f++}else if(L.isDirectionalLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const K=L.shadow,F=t.get(L);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,i.directionalShadow[m]=F,i.directionalShadowMap[m]=te,i.directionalShadowMatrix[m]=L.shadow.matrix,R++}i.directional[m]=H,m++}else if(L.isSpotLight){const H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(z).multiplyScalar(G),H.distance=k,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,i.spot[v]=H;const K=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,K.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[v]=K.matrix,L.castShadow){const F=t.get(L);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,i.spotShadow[v]=F,i.spotShadowMap[v]=te,_++}v++}else if(L.isRectAreaLight){const H=e.get(L);H.color.copy(z).multiplyScalar(G),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=H,b++}else if(L.isPointLight){const H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){const K=L.shadow,F=t.get(L);F.shadowIntensity=K.intensity,F.shadowBias=K.bias,F.shadowNormalBias=K.normalBias,F.shadowRadius=K.radius,F.shadowMapSize=K.mapSize,F.shadowCameraNear=K.camera.near,F.shadowCameraFar=K.camera.far,i.pointShadow[p]=F,i.pointShadowMap[p]=te,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=H,p++}else if(L.isHemisphereLight){const H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(G),H.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[S]=H,S++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==p||P.spotLength!==v||P.rectAreaLength!==b||P.hemiLength!==S||P.numSunShadows!==g||P.numDirectionalShadows!==R||P.numPointShadows!==A||P.numSpotShadows!==_||P.numSpotMaps!==x||P.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=v,i.rectArea.length=b,i.point.length=p,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+x-T,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=E,P.sunLength=f,P.directionalLength=m,P.pointLength=p,P.spotLength=v,P.rectAreaLength=b,P.hemiLength=S,P.numSunShadows=g,P.numDirectionalShadows=R,P.numPointShadows=A,P.numSpotShadows=_,P.numSpotMaps=x,P.numLightProbes=E,i.version=F_++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0,m=0;const p=h.matrixWorldInverse;for(let v=0,b=c.length;v<b;v++){const S=c[v];if(S.isSunLight){const R=i.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),u++}else if(S.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),d++}else if(S.isSpotLight){const R=i.spot[g];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),g++}else if(S.isRectAreaLight){const R=i.rectArea[M];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),M++}else if(S.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:i}}function fh(n){const e=new k_(n),t=[],i=[],r=[];function s(u){h.camera=u,t.length=0,i.length=0,r.length=0}function a(u){u.isLightProbeGrid?r.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),r.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function B_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new fh(n),e.set(r,[o])):s>=a.length?(o=new fh(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,H_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],V_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ph=new rt,wr=new B,ja=new B;function W_(n,e,t){let i=new qr;const r=new Re,s=new Re,a=new St,o=new Kf,l=new Zf,c={},h=t.maxTextureSize,u={[Ai]:sn,[sn]:Ai,[kt]:kt},d=new Ft({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:z_,fragmentShader:G_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new gt;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new re(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pr;let p=this.type;this.render=function(A,_,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Td&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pr);const T=n.getRenderTarget(),E=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ln),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const U=p!==this.type;U&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(z=>z.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,z=A.length;L<z;L++){const G=A[L],k=G.shadow;if(k===void 0){Fe("WebGLShadowMap:",G,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;r.copy(k.mapSize);const te=k.getFrameExtents();r.multiply(te),s.copy(k.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,k.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,k.mapSize.y=s.y));const H=n.state.buffers.depth.getReversed();if(k.camera._reversedDepth=H,k.map===null||U===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Ar){if(G.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Zt(r.x,r.y,{format:Ci,type:Ct,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),k.map.texture.name=G.name+".shadowMap",k.map.depthTexture=new Pi(r.x,r.y,rn),k.map.depthTexture.name=G.name+".shadowMapDepth",k.map.depthTexture.format=ui,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At}else G.isPointLight?(k.map=new kl(r.x),k.map.depthTexture=new _u(r.x,Nn)):(k.map=new Zt(r.x,r.y),k.map.depthTexture=new Pi(r.x,r.y,Nn)),k.map.depthTexture.name=G.name+".shadowMap",k.map.depthTexture.format=ui,this.type===Pr?(k.map.depthTexture.compareFunction=H?ru:iu,k.map.depthTexture.minFilter=Rt,k.map.depthTexture.magFilter=Rt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=At,k.map.depthTexture.magFilter=At);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==r.x||k.map.height!==r.y)&&k.map.setSize(r.x,r.y);const K=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();G.isPointLight!==!0&&k.updateMatrices(G,x);const F=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:x.layers;for(let $=0;$<K;$++){const ne=k.getCamera($);if(G.isPointLight){const q=k.camera,se=k.matrix,xe=G.distance||q.far;xe!==q.far&&(q.far=xe,q.updateProjectionMatrix()),wr.setFromMatrixPosition(G.matrixWorld),q.position.copy(wr),ja.copy(q.position),ja.add(H_[$]),q.up.copy(V_[$]),q.lookAt(ja),q.updateMatrixWorld(),se.makeTranslation(-wr.x,-wr.y,-wr.z),ph.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),k._frustum.setFromProjectionMatrix(ph,q.coordinateSystem,q.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)n.setRenderTarget(k.map,$),n.clear();else{$===0&&(n.setRenderTarget(k.map),n.clear());const q=k.getViewport($);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),N.viewport(a)}i=k.getFrustum($),S(_,x,ne,G,F,this.type)}k.isPointLightShadow!==!0&&this.type===Ar&&v(k,x),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(T,E,P)};function v(A,_){const x=e.update(M);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new Zt(r.x,r.y,{format:Ci,type:Ct}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,x,d,M,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,x,f,M,null)}function b(A,_,x,T){let E=null;const P=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)E=P;else if(E=x.isPointLight===!0?l:o,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){const N=E.uuid,U=_.uuid;let L=c[N];L===void 0&&(L={},c[N]=L);let z=L[U];z===void 0&&(z=E.clone(),L[U]=z,_.addEventListener("dispose",R)),E=z}if(E.visible=_.visible,E.wireframe=_.wireframe,T===Ar?E.side=_.shadowSide!==null?_.shadowSide:_.side:E.side=_.shadowSide!==null?_.shadowSide:u[_.side],E.alphaMap=_.alphaMap,E.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,E.map=_.map,E.clipShadows=_.clipShadows,E.clippingPlanes=_.clippingPlanes,E.clipIntersection=_.clipIntersection,E.displacementMap=_.displacementMap,E.displacementScale=_.displacementScale,E.displacementBias=_.displacementBias,E.wireframeLinewidth=_.wireframeLinewidth,E.linewidth=_.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const N=n.properties.get(E);N.light=x}return E}function S(A,_,x,T,E,P){if(A.visible===!1)return;if(A.layers.test(E)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&P===Ar)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const L=e.update(A),z=A.material;if(Array.isArray(z)){const G=L.groups;for(let k=0,te=G.length;k<te;k++){const H=G[k],K=z[H.materialIndex];if(K&&K.visible){const F=b(A,K,T,P);A.onBeforeShadow(n,A,_,x,L,F,H),n.renderBufferDirect(x,null,L,F,A,H),A.onAfterShadow(n,A,_,x,L,F,H)}}}else if(z.visible){const G=b(A,z,T,P);A.onBeforeShadow(n,A,_,x,L,G,null),n.renderBufferDirect(x,null,L,G,A,null),A.onAfterShadow(n,A,_,x,L,G,null)}}const U=A.children;for(let L=0,z=U.length;L<z;L++)S(U[L],_,x,T,E,P)}function R(A){A.target.removeEventListener("dispose",R);for(const x in c){const T=c[x],E=A.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}function X_(n,e){function t(){let I=!1;const j=new St;let J=null;const pe=new St(0,0,0,0);return{setMask:function(ce){J!==ce&&!I&&(n.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){I=ce},setClear:function(ce,fe,Le,We,ae){ae===!0&&(ce*=We,fe*=We,Le*=We),j.set(ce,fe,Le,We),pe.equals(j)===!1&&(n.clearColor(ce,fe,Le,We),pe.copy(j))},reset:function(){I=!1,J=null,pe.set(-1,0,0,0)}}}function i(){let I=!1,j=!1,J=null,pe=null,ce=null;return{setReversed:function(fe){if(j!==fe){const Le=e.get("EXT_clip_control");fe?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),j=fe;const We=ce;ce=null,this.setClear(We)}},getReversed:function(){return j},setTest:function(fe){fe?ue(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(fe){J!==fe&&!I&&(n.depthMask(fe),J=fe)},setFunc:function(fe){if(j&&(fe=tf[fe]),pe!==fe){switch(fe){case uo:n.depthFunc(n.NEVER);break;case fo:n.depthFunc(n.ALWAYS);break;case po:n.depthFunc(n.LESS);break;case Or:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=fe}},setLocked:function(fe){I=fe},setClear:function(fe){ce!==fe&&(ce=fe,j&&(fe=1-fe),n.clearDepth(fe))},reset:function(){I=!1,J=null,pe=null,ce=null,j=!1}}}function r(){let I=!1,j=null,J=null,pe=null,ce=null,fe=null,Le=null,We=null,ae=null;return{setTest:function(De){I||(De?ue(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(De){j!==De&&!I&&(n.stencilMask(De),j=De)},setFunc:function(De,He,_e){(J!==De||pe!==He||ce!==_e)&&(n.stencilFunc(De,He,_e),J=De,pe=He,ce=_e)},setOp:function(De,He,_e){(fe!==De||Le!==He||We!==_e)&&(n.stencilOp(De,He,_e),fe=De,Le=He,We=_e)},setLocked:function(De){I=De},setClear:function(De){ae!==De&&(n.clearStencil(De),ae=De)},reset:function(){I=!1,j=null,J=null,pe=null,ce=null,fe=null,Le=null,We=null,ae=null}}}const s=new t,a=new i,o=new r;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,g=[],M=null,m=!1,p=null,v=null,b=null,S=null,R=null,A=null,_=null,x=new ke(0,0,0),T=0,E=!1,P=null,N=null,U=null,L=null,z=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,te=0;const H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=te>=1):H.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=te>=2);let K=null,F={};const $=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),q=new St().fromArray($),se=new St().fromArray(ne);function xe(I,j,J,pe){const ce=new Uint8Array(4),fe=n.createTexture();n.bindTexture(I,fe),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<J;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,ce):n.texImage2D(j+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ce);return fe}const be={};be[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ue(n.DEPTH_TEST),a.setFunc(Or),qe(!1),Ge(lc),ue(n.CULL_FACE),Ke(ln);function ue(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ce(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function st(I,j){return d[I]!==j?(n.bindFramebuffer(I,j),d[I]=j,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=j),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=j),!0):!1}function Ie(I,j){let J=g,pe=!1;if(I){J=f.get(j),J===void 0&&(J=[],f.set(j,J));const ce=I.textures;if(J.length!==ce.length||J[0]!==n.COLOR_ATTACHMENT0){for(let fe=0,Le=ce.length;fe<Le;fe++)J[fe]=n.COLOR_ATTACHMENT0+fe;J.length=ce.length,pe=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,pe=!0);pe&&n.drawBuffers(J)}function et(I){return M!==I?(n.useProgram(I),M=I,!0):!1}const Ne={[si]:n.FUNC_ADD,[Ad]:n.FUNC_SUBTRACT,[Rd]:n.FUNC_REVERSE_SUBTRACT};Ne[Cd]=n.MIN,Ne[Pd]=n.MAX;const Se={[ho]:n.ZERO,[Ld]:n.ONE,[Nd]:n.SRC_COLOR,[Xh]:n.SRC_ALPHA,[Fd]:n.SRC_ALPHA_SATURATE,[$h]:n.DST_COLOR,[Yh]:n.DST_ALPHA,[Id]:n.ONE_MINUS_SRC_COLOR,[qh]:n.ONE_MINUS_SRC_ALPHA,[Ud]:n.ONE_MINUS_DST_COLOR,[Dd]:n.ONE_MINUS_DST_ALPHA,[Od]:n.CONSTANT_COLOR,[kd]:n.ONE_MINUS_CONSTANT_COLOR,[Bd]:n.CONSTANT_ALPHA,[zd]:n.ONE_MINUS_CONSTANT_ALPHA};function Ke(I,j,J,pe,ce,fe,Le,We,ae,De){if(I===ln){m===!0&&(Ce(n.BLEND),m=!1);return}if(m===!1&&(ue(n.BLEND),m=!0),I!==Wh){if(I!==p||De!==E){if((v!==si||R!==si)&&(n.blendEquation(n.FUNC_ADD),v=si,R=si),De)switch(I){case Lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFunc(n.ONE,n.ONE);break;case cc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case hc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:tt("WebGLState: Invalid blending: ",I);break}else switch(I){case Lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case co:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cc:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",I);break}b=null,S=null,A=null,_=null,x.set(0,0,0),T=0,p=I,E=De}return}ce=ce||j,fe=fe||J,Le=Le||pe,(j!==v||ce!==R)&&(n.blendEquationSeparate(Ne[j],Ne[ce]),v=j,R=ce),(J!==b||pe!==S||fe!==A||Le!==_)&&(n.blendFuncSeparate(Se[J],Se[pe],Se[fe],Se[Le]),b=J,S=pe,A=fe,_=Le),(We.equals(x)===!1||ae!==T)&&(n.blendColor(We.r,We.g,We.b,ae),x.copy(We),T=ae),p=I,E=!1}function Ye(I,j){I.side===kt?Ce(n.CULL_FACE):ue(n.CULL_FACE);let J=I.side===sn;j&&(J=!J),qe(J),I.blending===Lr&&I.transparent===!1?Ke(ln):Ke(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const pe=I.stencilWrite;o.setTest(pe),pe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Mt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ue(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(I){P!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),P=I)}function Ge(I){I!==bd?(ue(n.CULL_FACE),I!==N&&(I===lc?n.cullFace(n.BACK):I===Ed?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),N=I}function xt(I){I!==U&&(k&&n.lineWidth(I),U=I)}function Mt(I,j,J){I?(ue(n.POLYGON_OFFSET_FILL),(L!==j||z!==J)&&(L=j,z=J,a.getReversed()&&(j=-j,J=-J),n.polygonOffset(j,J))):Ce(n.POLYGON_OFFSET_FILL)}function Gt(I){I?ue(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function Ht(I){I===void 0&&(I=n.TEXTURE0+G-1),K!==I&&(n.activeTexture(I),K=I)}function Vt(I,j,J){J===void 0&&(K===null?J=n.TEXTURE0+G-1:J=K);let pe=F[J];pe===void 0&&(pe={type:void 0,texture:void 0},F[J]=pe),(pe.type!==I||pe.texture!==j)&&(K!==J&&(n.activeTexture(J),K=J),n.bindTexture(I,j||be[I]),pe.type=I,pe.texture=j)}function O(){const I=F[K];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Wt(){try{n.compressedTexImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function ct(){try{n.compressedTexImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ht(){try{n.texSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function de(){try{n.texSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function Pe(){try{n.compressedTexSubImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function Ue(){try{n.texStorage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function C(){try{n.texStorage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function y(){try{n.texImage2D(...arguments)}catch(I){tt("WebGLState:",I)}}function V(){try{n.texImage3D(...arguments)}catch(I){tt("WebGLState:",I)}}function ie(I){return u[I]!==void 0?u[I]:n.getParameter(I)}function ee(I,j){u[I]!==j&&(n.pixelStorei(I,j),u[I]=j)}function oe(I){q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),q.copy(I))}function he(I){se.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),se.copy(I))}function Z(I,j){let J=c.get(j);J===void 0&&(J=new WeakMap,c.set(j,J));let pe=J.get(I);pe===void 0&&(pe=n.getUniformBlockIndex(j,I.name),n.uniformBlockBinding(j,pe,pe),J.set(I,pe))}function Q(I,j,J){const ce=c.get(j).get(I);l[ce]!==J&&(n.bindBufferBase(n.UNIFORM_BUFFER,ce,J),l[ce]=J)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,F={},d={},l={},f=new WeakMap,g=[],M=null,m=!1,p=null,v=null,b=null,S=null,R=null,A=null,_=null,x=new ke(0,0,0),T=0,E=!1,P=null,N=null,U=null,L=null,z=null,q.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ue,disable:Ce,bindFramebuffer:st,drawBuffers:Ie,useProgram:et,setBlending:Ke,setMaterial:Ye,setFlipSided:qe,setCullFace:Ge,setLineWidth:xt,setPolygonOffset:Mt,setScissorTest:Gt,activeTexture:Ht,bindTexture:Vt,unbindTexture:O,compressedTexImage2D:Wt,compressedTexImage3D:ct,texImage2D:y,texImage3D:V,pixelStorei:ee,getParameter:ie,updateUBOMapping:Z,uniformBlockBinding:Q,texStorage2D:Ue,texStorage3D:C,texSubImage2D:ht,texSubImage3D:de,compressedTexSubImage2D:pt,compressedTexSubImage3D:Pe,scissor:oe,viewport:he,reset:le}}function q_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u=new Set;let d;const f=new WeakMap,g=new Set,M=new FinalizationRegistry(C=>g.delete(C));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,y){return m?new OffscreenCanvas(C,y):Hr("canvas")}function v(C,y,V){let ie=1;const ee=Ue(C);if((ee.width>V||ee.height>V)&&(ie=V/Math.max(ee.width,ee.height)),ie<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const oe=Math.floor(ie*ee.width),he=Math.floor(ie*ee.height);d===void 0&&(d=p(oe,he));const Z=y?p(oe,he):d;return Z.width=oe,Z.height=he,Z.getContext("2d").drawImage(C,0,0,oe,he),Fe("WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+oe+"x"+he+")."),Z}else return"data"in C&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),C;return C}function b(C){return C.generateMipmaps}function S(C){n.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(C,y,V,ie,ee,oe=!1){if(C!==null){if(n[C]!==void 0)return n[C];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let he;ie&&(he=e.get("EXT_texture_norm16"),he||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=y;if(y===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8),V===n.UNSIGNED_SHORT&&he&&(Z=he.R16_EXT),V===n.SHORT&&he&&(Z=he.R16_SNORM_EXT)),y===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),y===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8),V===n.UNSIGNED_SHORT&&he&&(Z=he.RG16_EXT),V===n.SHORT&&he&&(Z=he.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),y===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),y===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),y===n.RGB&&(V===n.UNSIGNED_SHORT&&he&&(Z=he.RGB16_EXT),V===n.SHORT&&he&&(Z=he.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),y===n.RGBA){const Q=oe?ea:Qe.getTransfer(ee);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Q===ot?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&he&&(Z=he.RGBA16_EXT),V===n.SHORT&&he&&(Z=he.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(C,y){let V;return C?y===null||y===Nn||y===Ri?V=n.DEPTH24_STENCIL8:y===rn?V=n.DEPTH32F_STENCIL8:y===Br&&(V=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Nn||y===Ri?V=n.DEPTH_COMPONENT24:y===rn?V=n.DEPTH_COMPONENT32F:y===Br&&(V=n.DEPTH_COMPONENT16),V}function x(C,y){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==At&&C.minFilter!==Rt?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function T(C){const y=new WeakRef(C);i.get(C).__ref=y,g.add(y),M.register(C,y,y)}function E(C){const y=i.get(C).__ref;y!==void 0&&(g.delete(y),M.unregister(y))}function P(C){U(C.target)}function N(C){L(C.target)}function U(C){C.removeEventListener("dispose",P),E(C),G(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function L(C){C.removeEventListener("dispose",N),E(C),te(C)}function z(){for(const C of g){const y=C.deref();y!==void 0&&(y.isRenderTarget===!0?L(y):U(y))}g.clear(),u.clear()}function G(C){const y=i.get(C);if(y.__webglInit===void 0)return;const V=C.source,ie=f.get(V);if(ie){const ee=ie[y.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&k(C),Object.keys(ie).length===0&&f.delete(V)}i.remove(C)}function k(C){const y=i.get(C);n.deleteTexture(y.__webglTexture);const V=C.source,ie=f.get(V);delete ie[y.__cacheKey],a.memory.textures--}function te(C){const y=i.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();const V=C.depthTexture;if(V&&V.renderTarget===C&&U(V),C.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(y.__webglFramebuffer[ee]))for(let oe=0;oe<y.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(y.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(y.__webglFramebuffer[ee]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ee])}else{if(Array.isArray(y.__webglFramebuffer))for(let ee=0;ee<y.__webglFramebuffer.length;ee++)n.deleteFramebuffer(y.__webglFramebuffer[ee]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ee=0;ee<y.__webglColorRenderbuffer.length;ee++)y.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ee]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const ie=C.textures;for(let ee=0,oe=ie.length;ee<oe;ee++){const he=i.get(ie[ee]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ie[ee])}i.remove(C)}let H=0;function K(){H=0}function F(){return H}function $(C){H=C}function ne(){const C=H;return C>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+r.maxTextures),H+=1,C}function q(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function se(C,y){const V=i.get(C);if(C.isVideoTexture&&pt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){const ie=C.image;if(ie===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(V,C,y);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+y)}function xe(C,y){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ye(V,C,y);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+y)}function be(C,y){const V=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){Ye(V,C,y);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+y)}function ue(C,y){const V=i.get(C);if(C.version>0&&V.__version!==C.version){qe(V,C,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+y)}const Ce={[hi]:n.REPEAT,[yn]:n.CLAMP_TO_EDGE,[xo]:n.MIRRORED_REPEAT},st={[At]:n.NEAREST,[Vd]:n.NEAREST_MIPMAP_NEAREST,[ss]:n.NEAREST_MIPMAP_LINEAR,[Rt]:n.LINEAR,[Aa]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},Ie={[Yd]:n.NEVER,[su]:n.ALWAYS,[$d]:n.LESS,[iu]:n.LEQUAL,[Kd]:n.EQUAL,[ru]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function et(C,y){if(y.type===rn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Rt||y.magFilter===Aa||y.magFilter===ss||y.magFilter===Hn||y.minFilter===Rt||y.minFilter===Aa||y.minFilter===ss||y.minFilter===Hn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Ce[y.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Ce[y.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Ce[y.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,st[y.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,st[y.minFilter]),y.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,Ie[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===At||y.minFilter!==ss&&y.minFilter!==Hn||y.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Ne(C,y){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",P),T(y));const ie=y.source;let ee=f.get(ie);ee===void 0&&(ee={},f.set(ie,ee));const oe=q(y);if(oe!==C.__cacheKey){ee[oe]===void 0&&(ee[oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[oe].usedTimes++;const he=ee[C.__cacheKey];he!==void 0&&(ee[C.__cacheKey].usedTimes--,he.usedTimes===0&&k(y)),C.__cacheKey=oe,C.__webglTexture=ee[oe].texture}return V}function Se(C,y,V){return Math.floor(Math.floor(C/V)/y)}function Ke(C,y,V,ie){const oe=C.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,V,ie,y.data);else{oe.sort((I,j)=>I.start-j.start);let he=0;for(let I=1;I<oe.length;I++){const j=oe[he],J=oe[I],pe=j.start+j.count,ce=Se(J.start,y.width,4),fe=Se(j.start,y.width,4);J.start<=pe+1&&ce===fe&&Se(J.start+J.count-1,y.width,4)===ce?j.count=Math.max(j.count,J.start+J.count-j.start):(++he,oe[he]=J)}oe.length=he+1;const Z=t.getParameter(n.UNPACK_ROW_LENGTH),Q=t.getParameter(n.UNPACK_SKIP_PIXELS),le=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let I=0,j=oe.length;I<j;I++){const J=oe[I],pe=Math.floor(J.start/4),ce=Math.ceil(J.count/4),fe=pe%y.width,Le=Math.floor(pe/y.width),We=ce,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Le),t.texSubImage2D(n.TEXTURE_2D,0,fe,Le,We,ae,V,ie,y.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Z),t.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(n.UNPACK_SKIP_ROWS,le)}}function Ye(C,y,V){let ie=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ie=n.TEXTURE_3D);const ee=Ne(C,y),oe=y.source;t.bindTexture(ie,C.__webglTexture,n.TEXTURE0+V);const he=i.get(oe);if(oe.version!==he.__version||ee===!0){if(t.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const ae=Qe.getPrimaries(Qe.workingColorSpace),De=y.colorSpace===Cn?null:Qe.getPrimaries(y.colorSpace),He=y.colorSpace===Cn||ae===De?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=v(y.image,!1,r.maxTextureSize);Q=Pe(y,Q);const le=s.convert(y.format,y.colorSpace),I=s.convert(y.type);let j=A(y.internalFormat,le,I,y.normalized,y.colorSpace,y.isVideoTexture);et(ie,y);let J;const pe=y.mipmaps,ce=y.isVideoTexture!==!0,fe=he.__version===void 0||ee===!0,Le=oe.dataReady,We=x(y,Q);if(y.isDepthTexture)j=_(y.format===Vn,y.type),fe&&(ce?t.texStorage2D(n.TEXTURE_2D,1,j,Q.width,Q.height):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,le,I,null));else if(y.isDataTexture)if(pe.length>0){ce&&fe&&t.texStorage2D(n.TEXTURE_2D,We,j,pe[0].width,pe[0].height);for(let ae=0,De=pe.length;ae<De;ae++)J=pe[ae],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,le,I,J.data):t.texImage2D(n.TEXTURE_2D,ae,j,J.width,J.height,0,le,I,J.data);y.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(n.TEXTURE_2D,We,j,Q.width,Q.height),Le&&Ke(y,Q,le,I)):t.texImage2D(n.TEXTURE_2D,0,j,Q.width,Q.height,0,le,I,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,pe[0].width,pe[0].height,Q.depth);for(let ae=0,De=pe.length;ae<De;ae++)if(J=pe[ae],y.format!==Pn)if(le!==null)if(ce){if(Le)if(y.layerUpdates.size>0){const He=Yc(J.width,J.height,y.format,y.type);for(const _e of y.layerUpdates){const lt=J.data.subarray(_e*He/J.data.BYTES_PER_ELEMENT,(_e+1)*He/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,_e,J.width,J.height,1,le,lt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,Q.depth,le,J.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,j,J.width,J.height,Q.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Le&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,Q.depth,le,I,J.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,j,J.width,J.height,Q.depth,0,le,I,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(n.TEXTURE_2D,We,j,pe[0].width,pe[0].height);for(let ae=0,De=pe.length;ae<De;ae++)J=pe[ae],y.format!==Pn?le!==null?ce?Le&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,le,J.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,j,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,J.width,J.height,le,I,J.data):t.texImage2D(n.TEXTURE_2D,ae,j,J.width,J.height,0,le,I,J.data)}else if(y.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,We,j,Q.width,Q.height,Q.depth),Le)if(y.layerUpdates.size>0){const ae=Yc(Q.width,Q.height,y.format,y.type);for(const De of y.layerUpdates){const He=Q.data.subarray(De*ae/Q.data.BYTES_PER_ELEMENT,(De+1)*ae/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,De,Q.width,Q.height,1,le,I,He)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,le,I,Q.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,j,Q.width,Q.height,Q.depth,0,le,I,Q.data);else if(y.isData3DTexture)ce?(fe&&t.texStorage3D(n.TEXTURE_3D,We,j,Q.width,Q.height,Q.depth),Le&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,le,I,Q.data)):t.texImage3D(n.TEXTURE_3D,0,j,Q.width,Q.height,Q.depth,0,le,I,Q.data);else if(y.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(n.TEXTURE_2D,We,j,Q.width,Q.height);else{let ae=Q.width,De=Q.height;for(let He=0;He<We;He++)t.texImage2D(n.TEXTURE_2D,He,j,ae,De,0,le,I,null),ae>>=1,De>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const ae=n.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),Q.parentNode!==ae){ae.appendChild(Q),u.add(y),ae.onpaint=De=>{const He=De.changedElements;for(const _e of u)He.includes(_e.image)&&(_e.needsUpdate=!0)},ae.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{const He=n.RGBA,_e=n.RGBA,lt=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,He,_e,lt,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(ce&&fe){const ae=Ue(pe[0]);t.texStorage2D(n.TEXTURE_2D,We,j,ae.width,ae.height)}for(let ae=0,De=pe.length;ae<De;ae++)J=pe[ae],ce?Le&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,le,I,J):t.texImage2D(n.TEXTURE_2D,ae,j,le,I,J);y.generateMipmaps=!1}else if(ce){if(fe){const ae=Ue(Q);t.texStorage2D(n.TEXTURE_2D,We,j,ae.width,ae.height)}Le&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,I,Q)}else t.texImage2D(n.TEXTURE_2D,0,j,le,I,Q);b(y)&&y.mipmapsAutoUpdate===!0&&S(ie),he.__version=oe.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function qe(C,y,V){if(y.image.length!==6)return;const ie=Ne(C,y),ee=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+V);const oe=i.get(ee);if(ee.version!==oe.__version||ie===!0){t.activeTexture(n.TEXTURE0+V);const he=Qe.getPrimaries(Qe.workingColorSpace),Z=y.colorSpace===Cn?null:Qe.getPrimaries(y.colorSpace),Q=y.colorSpace===Cn||he===Z?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const le=y.isCompressedTexture||y.image[0].isCompressedTexture,I=y.image[0]&&y.image[0].isDataTexture,j=[];for(let _e=0;_e<6;_e++)!le&&!I?j[_e]=v(y.image[_e],!0,r.maxCubemapSize):j[_e]=I?y.image[_e].image:y.image[_e],j[_e]=Pe(y,j[_e]);const J=j[0],pe=s.convert(y.format,y.colorSpace),ce=s.convert(y.type);let fe=A(y.internalFormat,pe,ce,y.normalized,y.colorSpace);const Le=y.isVideoTexture!==!0,We=oe.__version===void 0||ie===!0,ae=ee.dataReady;let De=x(y,J);et(n.TEXTURE_CUBE_MAP,y);let He;if(y.isDepthTexture){if(fe=_(y.format===Vn,y.type),We)if(Le)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,J.width,J.height,0,pe,ce,null)}else if(le){Le&&We&&t.texStorage2D(n.TEXTURE_CUBE_MAP,De,fe,J.width,J.height);for(let _e=0;_e<6;_e++){He=j[_e].mipmaps;for(let lt=0;lt<He.length;lt++){const Nt=He[lt];y.format!==Pn?pe!==null?Le?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,Nt.width,Nt.height,pe,Nt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,fe,Nt.width,Nt.height,0,Nt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,0,0,Nt.width,Nt.height,pe,ce,Nt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt,fe,Nt.width,Nt.height,0,pe,ce,Nt.data)}}}else{if(He=y.mipmaps,Le&&We){He.length>0&&De++;const _e=Ue(j[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,De,fe,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(I){Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,j[_e].width,j[_e].height,pe,ce,j[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,j[_e].width,j[_e].height,0,pe,ce,j[_e].data);for(let lt=0;lt<He.length;lt++){const Zn=He[lt].image[_e].image;Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,Zn.width,Zn.height,pe,ce,Zn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,fe,Zn.width,Zn.height,0,pe,ce,Zn.data)}}else{Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,pe,ce,j[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,fe,pe,ce,j[_e]);for(let lt=0;lt<He.length;lt++){const Nt=He[lt];Le?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,0,0,pe,ce,Nt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,lt+1,fe,pe,ce,Nt.image[_e])}}}b(y)&&y.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),oe.__version=ee.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Ge(C,y,V,ie,ee,oe){const he=s.convert(V.format,V.colorSpace),Z=s.convert(V.type),Q=A(V.internalFormat,he,Z,V.normalized,V.colorSpace),le=i.get(y),I=i.get(V);if(I.__renderTarget=y,!le.__hasExternalTextures){const j=Math.max(1,y.width>>oe),J=Math.max(1,y.height>>oe);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,oe,Q,j,J,y.depth,0,he,Z,null):t.texImage2D(ee,oe,Q,j,J,0,he,Z,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,ee,I.__webglTexture,0,ht(y)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,ee,I.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(C,y,V){if(n.bindRenderbuffer(n.RENDERBUFFER,C),y.depthBuffer){const ie=y.depthTexture,ee=ie&&ie.isDepthTexture?ie.type:null,oe=_(y.stencilBuffer,ee),he=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(y),oe,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(y),oe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,oe,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,C)}else{const ie=y.textures;for(let ee=0;ee<ie.length;ee++){const oe=ie[ee],he=s.convert(oe.format,oe.colorSpace),Z=s.convert(oe.type),Q=A(oe.internalFormat,he,Z,oe.normalized,oe.colorSpace);de(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht(y),Q,y.width,y.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(C,y,V){const ie=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ee=i.get(y.depthTexture);ee.__renderTarget=y;const oe=ie?y.depthTexture.image[0]:y.depthTexture.image;(!ee.__webglTexture||oe.width!==y.width||oe.height!==y.height)&&(oe.width=y.width,oe.height=y.height,y.depthTexture.needsUpdate=!0),ie?ue(y.depthTexture,0):se(y.depthTexture,0);const he=ee.__webglTexture,Z=ht(y),Q=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,le=y.depthTexture.format===Vn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===ui)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Q,he,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,Q,he,0);else if(y.depthTexture.format===Vn)de(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,le,Q,he,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,le,Q,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Gt(C){const y=i.get(C),V=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const ie=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ie){const ee=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ie.removeEventListener("dispose",ee)};ie.addEventListener("dispose",ee),y.__depthDisposeCallback=ee}y.__boundDepthTexture=ie}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(V)for(let ie=0;ie<6;ie++)Mt(y.__webglFramebuffer[ie],C,ie);else C.texture.mipmaps.length>0?Mt(y.__webglFramebuffer[0],C,0):Mt(y.__webglFramebuffer,C,0);else if(V){y.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ie]),y.__webglDepthbuffer[ie]===void 0)y.__webglDepthbuffer[ie]=n.createRenderbuffer(),xt(y.__webglDepthbuffer[ie],C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=y.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),xt(y.__webglDepthbuffer,C,!1);else{const ee=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ht(C,y,V){const ie=i.get(C);y!==void 0&&Ge(ie.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Gt(C)}function Vt(C){const y=C.texture,V=i.get(C),ie=i.get(y);C.addEventListener("dispose",N),T(C);const ee=C.textures,oe=C.isWebGLCubeRenderTarget===!0,he=ee.length>1;if(he||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=y.version,a.memory.textures++),oe){V.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0){V.__webglFramebuffer[Z]=[];for(let Q=0;Q<y.mipmaps.length;Q++)V.__webglFramebuffer[Z][Q]=n.createFramebuffer()}else V.__webglFramebuffer[Z]=n.createFramebuffer()}else{if(y.mipmaps.length>0){V.__webglFramebuffer=[];for(let Z=0;Z<y.mipmaps.length;Z++)V.__webglFramebuffer[Z]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(he)for(let Z=0,Q=ee.length;Z<Q;Z++){const le=i.get(ee[Z]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&de(C)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Z=0;Z<ee.length;Z++){const Q=ee[Z];V.__webglColorRenderbuffer[Z]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[Z]);const le=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),j=A(Q.internalFormat,le,I,Q.normalized,Q.colorSpace,C.isXRRenderTarget===!0),J=ht(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,j,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Z,n.RENDERBUFFER,V.__webglColorRenderbuffer[Z])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),xt(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),et(n.TEXTURE_CUBE_MAP,y);for(let Z=0;Z<6;Z++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ge(V.__webglFramebuffer[Z][Q],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Q);else Ge(V.__webglFramebuffer[Z],C,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);b(y)?S(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(he){for(let Z=0,Q=ee.length;Z<Q;Z++){const le=ee[Z],I=i.get(le);let j=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(j=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(j,I.__webglTexture),et(j,le),Ge(V.__webglFramebuffer,C,le,n.COLOR_ATTACHMENT0+Z,j,0),b(le)&&S(j)}t.unbindTexture()}else{let Z=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Z,ie.__webglTexture),et(Z,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)Ge(V.__webglFramebuffer[Q],C,y,n.COLOR_ATTACHMENT0,Z,Q);else Ge(V.__webglFramebuffer,C,y,n.COLOR_ATTACHMENT0,Z,0);b(y)?S(Z):y.mipmaps.length>0&&n.texParameteri(Z,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Gt(C)}function O(C){const y=C.textures;for(let V=0,ie=y.length;V<ie;V++){const ee=y[V];if(b(ee)&&ee.mipmapsAutoUpdate===!0){const oe=R(C),he=i.get(ee).__webglTexture;t.bindTexture(oe,he),S(oe),t.unbindTexture()}}}const Wt=[];function ct(C){if(C.samples>0){if(de(C)===!1){const y=C.textures,V=C.width,ie=C.height;let ee=n.COLOR_BUFFER_BIT;const oe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(C),Z=y.length>1;if(Z)for(let le=0;le<y.length;le++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let le=0;le<y.length;le++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),Z){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);const I=i.get(y[le]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,V,ie,0,0,V,ie,ee,n.NEAREST),l===!0&&(Wt.length=0,Wt.push(n.COLOR_ATTACHMENT0+le),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Wt.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Wt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Z)for(let le=0;le<y.length;le++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,he.__webglColorRenderbuffer[le]);const I=i.get(y[le]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.TEXTURE_2D,I,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){const y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function ht(C){return Math.min(r.maxSamples,C.samples)}function de(C){const y=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function pt(C){const y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Pe(C,y){const V=C.colorSpace,ie=C.format,ee=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==zr&&V!==Cn&&(Qe.getTransfer(V)===ot?(ie!==Pn||ee!==hn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",V)),y}function Ue(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=K,this.getTextureUnits=F,this.setTextureUnits=$,this.setTexture2D=se,this.setTexture2DArray=xe,this.setTexture3D=be,this.setTextureCube=ue,this.rebindTextures=Ht,this.setupRenderTarget=Vt,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=Ge,this.useMultisampledRTT=de,this.dispose=z}function Y_(n,e){function t(i,r=Cn){let s;const a=Qe.getTransfer(r);if(i===hn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ml)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jh)return n.BYTE;if(i===Qh)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===vl)return n.INT;if(i===Nn)return n.UNSIGNED_INT;if(i===rn)return n.FLOAT;if(i===Ct)return n.HALF_FLOAT;if(i===tu)return n.ALPHA;if(i===nu)return n.RGB;if(i===Pn)return n.RGBA;if(i===ui)return n.DEPTH_COMPONENT;if(i===Vn)return n.DEPTH_STENCIL;if(i===fa)return n.RED;if(i===yl)return n.RED_INTEGER;if(i===Ci)return n.RG;if(i===Sl)return n.RG_INTEGER;if(i===wl)return n.RGBA_INTEGER;if(i===Ws||i===Xs||i===qs||i===Ys)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ws)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ys)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ws)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ys)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mo||i===yo||i===So||i===wo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===So)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bo||i===Eo||i===To||i===Ao||i===Ro||i===Js||i===Co)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===bo||i===Eo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===To)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ao)return s.COMPRESSED_R11_EAC;if(i===Ro)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Js)return s.COMPRESSED_RG11_EAC;if(i===Co)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Po||i===Lo||i===No||i===Io||i===Do||i===Uo||i===Fo||i===Oo||i===ko||i===Bo||i===zo||i===Go||i===Ho||i===Vo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===No)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Do)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Go)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Vo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Wo||i===Xo||i===qo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Wo)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===qo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yo||i===$o||i===Qs||i===Ko)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Yo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$o)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Qs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ko)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ri?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const $_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Z_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ft({vertexShader:$_,fragmentShader:K_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new re(new wn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class J_ extends Ii{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const M=typeof XRWebGLBinding<"u",m=new Z_,p={},v=t.getContextAttributes();let b=null,S=null;const R=[],A=[],_=new Re;let x=null,T=null;const E=new cn;E.viewport=new St;const P=new cn;P.viewport=new St;const N=[E,P],U=new sp;let L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let se=R[q];return se===void 0&&(se=new Da,R[q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(q){let se=R[q];return se===void 0&&(se=new Da,R[q]=se),se.getGripSpace()},this.getHand=function(q){let se=R[q];return se===void 0&&(se=new Da,R[q]=se),se.getHandSpace()};function G(q){const se=A.indexOf(q.inputSource);if(se===-1)return;const xe=R[se];xe!==void 0&&(xe.update(q.inputSource,q.frame,c||a),xe.dispatchEvent({type:q.type,data:q.inputSource}))}function k(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",te);for(let q=0;q<R.length;q++){const se=A[q];se!==null&&(A[q]=null,R[q].disconnect(se))}L=null,z=null,m.reset();for(const q in p)delete p[q];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,S=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(_.width,_.height,!1),T!==null){const q=T.camera;q.fov=T.fov,q.zoom=T.zoom,q.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",k),r.addEventListener("inputsourceschange",te),v.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(_),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,be=null,ue=null;v.depth&&(ue=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=v.stencil?Vn:ui,be=v.stencil?Ri:Nn);const Ce={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Zt(d.textureWidth,d.textureHeight,{format:Pn,type:hn,depthTexture:new Pi(d.textureWidth,d.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const xe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,xe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new Zt(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function te(q){for(let se=0;se<q.removed.length;se++){const xe=q.removed[se],be=A.indexOf(xe);be>=0&&(A[be]=null,R[be].disconnect(xe))}for(let se=0;se<q.added.length;se++){const xe=q.added[se];let be=A.indexOf(xe);if(be===-1){for(let Ce=0;Ce<R.length;Ce++)if(Ce>=A.length){A.push(xe),be=Ce;break}else if(A[Ce]===null){A[Ce]=xe,be=Ce;break}if(be===-1)break}const ue=R[be];ue&&ue.connect(xe)}}function H(q,se){se===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(se.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let se=q.near,xe=q.far;m.texture!==null&&(m.depthNear>0&&(se=m.depthNear),m.depthFar>0&&(xe=m.depthFar)),U.near=P.near=E.near=se,U.far=P.far=E.far=xe,(L!==U.near||z!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),L=U.near,z=U.far),U.layers.mask=q.layers.mask|6,E.layers.mask=U.layers.mask&-5,P.layers.mask=U.layers.mask&-3;const be=q.parent,ue=U.cameras;H(U,be);for(let Ce=0;Ce<ue.length;Ce++)H(ue[Ce],be);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),T===null&&q.isPerspectiveCamera&&(T={camera:q,fov:q.fov,zoom:q.zoom}),K(q,U,be)};function K(q,se,xe){xe===null?q.matrix.copy(se.matrixWorld):(q.matrix.copy(xe.matrixWorld),q.matrix.invert(),q.matrix.multiply(se.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(se.projectionMatrix),q.projectionMatrixInverse.copy(se.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Vr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(q){return p[q]};let F=null;function $(q,se){if(h=se.getViewerPose(c||a),g=se,h!==null){const xe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let be=!1;xe.length!==U.cameras.length&&(U.cameras.length=0,be=!0);for(let Ie=0;Ie<xe.length;Ie++){const et=xe[Ie];let Ne=null;if(f!==null)Ne=f.getViewport(et);else{const Ke=u.getViewSubImage(d,et);Ne=Ke.viewport,Ie===0&&(e.setRenderTargetTextures(S,Ke.colorTexture,Ke.depthStencilTexture),e.setRenderTarget(S))}let Se=N[Ie];Se===void 0&&(Se=new cn,Se.layers.enable(Ie),Se.viewport=new St,N[Ie]=Se),Se.matrix.fromArray(et.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(et.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Ie===0&&(U.matrix.copy(Se.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),be===!0&&U.cameras.push(Se)}const ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&M){u=i.getBinding();const Ie=u.getDepthInformation(xe[0]);Ie&&Ie.isValid&&Ie.texture&&m.init(Ie,r.renderState)}if(ue&&ue.includes("camera-access")&&M){e.state.unbindTexture(),u=i.getBinding();for(let Ie=0;Ie<xe.length;Ie++){const et=xe[Ie].camera;if(et){let Ne=p[et];Ne||(Ne=new vu,p[et]=Ne);const Se=u.getCameraImage(et);Ne.sourceTexture=Se}}}}for(let xe=0;xe<R.length;xe++){const be=A[xe],ue=R[xe];be!==null&&ue!==void 0&&ue.update(be,se,c||a)}F&&F(q,se),se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:se}),g=null}const ne=new Tu;ne.setAnimationLoop($),this.setAnimationLoop=function(q){F=q},this.dispose=function(){}}}const Q_=new rt,Fu=new ze;Fu.set(-1,0,0,0,1,0,0,0,1);function j_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,v,b,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),M(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===sn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===sn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const v=e.get(p),b=v.envMap,S=v.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Q_.makeRotationFromEuler(S)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Fu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=b*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function M(m,p){const v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ev(n,e,t,i){let r={},s={};function a(v,b){const S=b.program;i.uniformBlockBinding(v,S,r[v.id])}function o(v,b){let S=r[v.id];S===void 0&&(g(v),S=l(v),r[v.id]=S,v.addEventListener("dispose",m));const R=b.program;i.updateUBOMapping(v,R);const A=e.render.frame;s[v.id]!==A&&(c(v),s[v.id]=A)}function l(v){const b=n.createBuffer(),S=v.__size,R=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function c(v){const b=r[v.id],S=v.uniforms,R=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let A=0,_=S.length;A<_;A++){const x=S[A];if(Array.isArray(x))for(let T=0,E=x.length;T<E;T++)h(x[T],A,T,R);else h(x,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,b,S,R){if(d(v,b,S,R)===!0){const A=v.__offset,_=v.value;if(Array.isArray(_)){let x=0;for(let T=0;T<_.length;T++){const E=_[T],P=M(E,!0);u(E,v.__data,x),x+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,v.__data)}}function u(v,b,S){typeof v=="number"||typeof v=="boolean"?b[S]=v:v.isMatrix3?(b[S]=v.elements[0],b[S+1]=v.elements[1],b[S+2]=v.elements[2],b[S+3]=0,b[S+4]=v.elements[3],b[S+5]=v.elements[4],b[S+6]=v.elements[5],b[S+7]=0,b[S+8]=v.elements[6],b[S+9]=v.elements[7],b[S+10]=v.elements[8],b[S+11]=0):ArrayBuffer.isView(v)?b.set(v.subarray(0,b.length-S),S):v.toArray(b,S)}function d(v,b,S,R){const A=v.value,_=b+"_"+S;if(Array.isArray(A)){R[_]===void 0&&(R[_]=[]);const x=R[_];let T=!1;for(let E=0;E<A.length;E++)f(A[E],x,E)===!0&&(T=!0);return T}return f(A,R,_)}function f(v,b,S){if(b[S]===void 0)return typeof v=="number"||typeof v=="boolean"?b[S]=v:ArrayBuffer.isView(v)?b[S]=v.slice():b[S]=v.clone(),!0;{const R=b[S];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return b[S]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){const b=v.uniforms;let S=0;const R=16;for(let _=0,x=b.length;_<x;_++){const T=Array.isArray(b[_])?b[_]:[b[_]];for(let E=0,P=T.length;E<P;E++){const N=T[E],U=Array.isArray(N.value)?N.value:[N.value],L=Array.isArray(b[_])||Array.isArray(N.value);let z=S;for(let k=0,te=U.length;k<te;k++){const H=U[k],K=M(H,L),F=S%R,$=F%K.boundary,ne=F+$;S+=$,ne!==0&&R-ne<K.storage&&(S+=R-ne),k===0&&(z=S),S+=K.storage}const G=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new G((S-z)/Float32Array.BYTES_PER_ELEMENT),N.__offset=z}}const A=S%R;return A>0&&(S+=R-A),v.__size=S,v.__cache={},this}function M(v,b){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=16,S.storage=48):v.isMatrix4?(S.boundary=16,S.storage=64):v.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(S.boundary=16,S.storage=v.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",v),b===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(v){const b=v.target;b.removeEventListener("dispose",m),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function p(){for(const v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:p}}const tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let En=null;function nv(){return En===null&&(En=new Xr(tv,16,16,Ci,Ct),En.name="DFG_LUT",En.minFilter=Rt,En.magFilter=Rt,En.wrapS=yn,En.wrapT=yn,En.generateMipmaps=!1,En.needsUpdate=!0),En}class Ou{constructor(e={}){const{canvas:t=jd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const M=f,m=new Set([wl,Sl,yl]),p=new Set([hn,Nn,Br,Ri,xl,Ml]),v=new Uint32Array(4),b=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const _=[],x=[];let T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let P=!1,N=null,U=null,L=null,z=null;this._outputColorSpace=vt;let G=0,k=0,te=null,H=-1,K=null;const F=new St,$=new St;let ne=null;const q=new ke(0);let se=0,xe=t.width,be=t.height,ue=1,Ce=null,st=null;const Ie=new St(0,0,xe,be),et=new St(0,0,xe,be);let Ne=!1;const Se=new qr,Ke=new Ll;let Ye=!1,qe=!1;const Ge=new rt,xt=new B,Mt=new St,Gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ht=!1;function Vt(){return te===null?ue:1}let O=i;function Wt(w,D){return t.getContext(w,D)}let ct,ht,de,pt,Pe,Ue,C,y,V,ie,ee,oe,he,Z,Q,le,I,j,J,pe,ce,fe,Le;try{const w={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ul}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",_e,!1),O===null){const D="webgl2";if(O=Wt(D,w),O===null)throw Wt(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(w){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),tt("WebGLRenderer: "+w.message),w}function We(){ct=new ag(O),ct.init(),ce=new Y_(O,ct),ht=new K0(O,ct,e,ce),de=new X_(O,ct),ht.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),U=O.createFramebuffer(),L=O.createFramebuffer(),z=O.createFramebuffer(),pt=new cg(O),Pe=new L_,Ue=new q_(O,ct,de,Pe,ht,ce,pt),C=new sg(E),y=new up(O),fe=new Y0(O,y),V=new og(O,y,pt,fe),ie=new ug(O,V,y,fe,pt),j=new hg(O,ht,Ue),Q=new Z0(Pe),ee=new P_(E,C,ct,ht,fe,Q),oe=new j_(E,Pe),he=new I_,Z=new B_(ct),I=new q0(E,C,de,ie,g,l),le=new W_(E,ie,ht),Le=new ev(O,pt,ht,de),J=new $0(O,ct,pt),pe=new lg(O,ct,pt),pt.programs=ee.programs,E.capabilities=ht,E.extensions=ct,E.properties=Pe,E.renderLists=he,E.shadowMap=le,E.state=de,E.info=pt}M!==hn&&(T=new fg(M,t.width,t.height,o,r,s));const ae=new J_(E,O);this.xr=ae,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const w=ct.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ct.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(w){w!==void 0&&(ue=w,this.setSize(xe,be,!1))},this.getSize=function(w){return w.set(xe,be)},this.setSize=function(w,D,Y=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=w,be=D,t.width=Math.floor(w*ue),t.height=Math.floor(D*ue),Y===!0&&(t.style.width=w+"px",t.style.height=D+"px"),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(xe*ue,be*ue).floor()},this.setDrawingBufferSize=function(w,D,Y){xe=w,be=D,ue=Y,t.width=Math.floor(w*Y),t.height=Math.floor(D*Y),this.setViewport(0,0,w,D)},this.setEffects=function(w){if(M===hn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let D=0;D<w.length;D++)if(w[D].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(Ie)},this.setViewport=function(w,D,Y,W){w.isVector4?Ie.set(w.x,w.y,w.z,w.w):Ie.set(w,D,Y,W),de.viewport(F.copy(Ie).multiplyScalar(Vt()).round())},this.getScissor=function(w){return w.copy(et)},this.setScissor=function(w,D,Y,W){w.isVector4?et.set(w.x,w.y,w.z,w.w):et.set(w,D,Y,W),de.scissor($.copy(et).multiplyScalar(Vt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(w){de.setScissorTest(Ne=w)},this.setOpaqueSort=function(w){Ce=w},this.setTransparentSort=function(w){st=w},this.getClearColor=function(w){return w.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(w=!0,D=!0,Y=!0){let W=0;if(w){let X=!1;if(te!==null){const ge=te.texture.format;X=m.has(ge)}if(X){const ge=te.texture.type,we=p.has(ge),me=I.getClearColor(),Me=I.getClearAlpha(),Ae=me.r,Be=me.g,Ze=me.b;we?(v[0]=Ae,v[1]=Be,v[2]=Ze,v[3]=Me,O.clearBufferuiv(O.COLOR,0,v)):(b[0]=Ae,b[1]=Be,b[2]=Ze,b[3]=Me,O.clearBufferiv(O.COLOR,0,b))}else W|=O.COLOR_BUFFER_BIT}D&&(W|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(W|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&O.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),N=w},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),I.dispose(),he.dispose(),Z.dispose(),Ue.dispose(),Pe.dispose(),C.dispose(),ie.dispose(),V.dispose(),fe.dispose(),Le.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Zl),ae.removeEventListener("sessionend",Jl),mi.stop()};function De(w){w.preventDefault(),ta("WebGLRenderer: Context Lost."),P=!0}function He(){ta("WebGLRenderer: Context Restored."),P=!1;const w=pt.autoReset,D=le.enabled,Y=le.autoUpdate,W=le.needsUpdate,X=le.type;We(),pt.autoReset=w,le.enabled=D,le.autoUpdate=Y,le.needsUpdate=W,le.type=X}function _e(w){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function lt(w){const D=w.target;D.removeEventListener("dispose",lt),Nt(D)}function Nt(w){Zn(w),Pe.remove(w)}function Zn(w){const D=Pe.get(w).programs;D!==void 0&&(D.forEach(function(Y){ee.releaseProgram(Y)}),w.isShaderMaterial&&ee.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,Y,W,X,ge){D===null&&(D=Gt);const we=X.isMesh&&X.matrixWorld.determinantAffine()<0,me=pd(w,D,Y,W,X);de.setMaterial(W,we);let Me=Y.index,Ae=1;if(W.wireframe===!0){if(Me=V.getWireframeAttribute(Y),Me===void 0)return;Ae=2}const Be=Y.drawRange,Ze=Y.attributes.position;let Ee=Be.start*Ae,Je=(Be.start+Be.count)*Ae;ge!==null&&(Ee=Math.max(Ee,ge.start*Ae),Je=Math.min(Je,(ge.start+ge.count)*Ae)),Me!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,Me.count)):Ze!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,Ze.count));const wt=Je-Ee;if(wt<0||wt===1/0)return;fe.setup(X,W,me,Y,Me);let ft,dt=J;if(Me!==null&&(ft=y.get(Me),dt=pe,dt.setIndex(ft)),X.isMesh)W.wireframe===!0?(de.setLineWidth(W.wireframeLinewidth*Vt()),dt.setMode(O.LINES)):dt.setMode(O.TRIANGLES);else if(X.isLine){let Xt=W.linewidth;Xt===void 0&&(Xt=1),de.setLineWidth(Xt*Vt()),X.isLineSegments?dt.setMode(O.LINES):X.isLineLoop?dt.setMode(O.LINE_LOOP):dt.setMode(O.LINE_STRIP)}else X.isPoints?dt.setMode(O.POINTS):X.isSprite&&dt.setMode(O.TRIANGLES);if(X.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Xt=X._multiDrawStarts,Te=X._multiDrawCounts,Jt=X._multiDrawCount,at=Me?y.get(Me).bytesPerElement:1,gi=Pe.get(W).currentProgram.getUniforms();for(let qt=0;qt<Jt;qt++)gi.setValue(O,"_gl_DrawID",qt),dt.render(Xt[qt]/at,Te[qt])}else if(X.isInstancedMesh)dt.renderInstances(Ee,wt,X.count);else if(Y.isInstancedBufferGeometry){const Xt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Te=Math.min(Y.instanceCount,Xt);dt.renderInstances(Ee,wt,Te)}else dt.render(Ee,wt)};function Kl(w,D,Y,W){N!==null&&w.isNodeMaterial&&N.setObject(W,w),Ye===!0&&Q.setState(w,Y,!1),w.transparent===!0&&w.side===kt&&w.forceSinglePass===!1?(w.side=sn,w.needsUpdate=!0,dr(w,D,W),w.side=Ai,w.needsUpdate=!0,dr(w,D,W),w.side=kt):dr(w,D,W)}this.compile=function(w,D,Y=null){Y===null&&(Y=w),N!==null&&N.renderStart(w,D,Y),A=Z.get(Y),A.init(D),x.push(A),Y.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),w!==Y&&w.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),N!==null&&N.updateLights(A.state.lightsArray),qe=this.localClippingEnabled,Ye=Q.init(this.clippingPlanes,qe),Ye===!0&&Q.setGlobalState(this.clippingPlanes,D),N!==null&&le.render(A.state.shadowsArray,Y,D);const W=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ge=X.material;if(ge)if(Array.isArray(ge))for(let we=0;we<ge.length;we++){const me=ge[we];Kl(me,Y,D,X),W.add(me)}else Kl(ge,Y,D,X),W.add(ge)}),A=x.pop(),N!==null&&N.renderEnd(),W},this.compileAsync=function(w,D,Y=null){const W=this.compile(w,D,Y);return new Promise(X=>{function ge(){if(W.forEach(function(we){const Me=Pe.get(we).currentProgram;(Me===void 0||Me.isReady())&&W.delete(we)}),W.size===0){X(w);return}setTimeout(ge,10)}ct.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let wa=null;function dd(w){wa&&wa(w)}function Zl(){mi.stop()}function Jl(){mi.start()}const mi=new Tu;mi.setAnimationLoop(dd),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(w){wa=w,ae.setAnimationLoop(w),w===null?mi.stop():mi.start()},ae.addEventListener("sessionstart",Zl),ae.addEventListener("sessionend",Jl),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;N!==null&&N.renderStart(w,D);const Y=ae.enabled===!0&&ae.isPresenting===!0,W=T!==null&&(te===null||Y)&&T.begin(E,te);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(D),D=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,D,te),A=Z.get(w,x.length),A.init(D),A.state.textureUnits=Ue.getTextureUnits(),x.push(A),Ge.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?Ke.setFromArrayCamera(D):Se.setFromProjectionMatrix(Ge,Sn,D.reversedDepth),qe=this.localClippingEnabled,Ye=Q.init(this.clippingPlanes,qe),R=he.get(w,_.length),R.init(),_.push(R),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const we=E.xr.getDepthSensingMesh();we!==null&&ba(we,D,-1/0,E.sortObjects)}ba(w,D,0,E.sortObjects),R.finish(),N!==null&&N.updateLights(A.state.lightsArray),E.sortObjects===!0&&R.sort(Ce,st),Ht=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ht&&I.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&Q.beginShadows();const X=A.state.shadowsArray;if(le.render(X,w,D),Ye===!0&&Q.endShadows(),(W&&T.hasRenderPass())===!1){const we=R.opaque,me=R.transmissive;if(A.setupLights(),D.isArrayCamera){const Me=D.cameras;if(me.length>0)for(let Ae=0,Be=Me.length;Ae<Be;Ae++){const Ze=Me[Ae];jl(we,me,w,Ze)}Ht&&I.render(w);for(let Ae=0,Be=Me.length;Ae<Be;Ae++){const Ze=Me[Ae];Ql(R,w,Ze,Ze.viewport)}}else me.length>0&&jl(we,me,w,D),Ht&&I.render(w),Ql(R,w,D)}te!==null&&k===0&&(Ue.updateMultisampleRenderTarget(te),Ue.updateRenderTargetMipmap(te)),W&&T.end(E),w.isScene===!0&&w.onAfterRender(E,w,D),fe.resetDefaultState(),H=-1,K=null,x.pop(),x.length>0?(A=x[x.length-1],Ue.setTextureUnits(A.state.textureUnits),Ye===!0&&Q.setGlobalState(E.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?R=_[_.length-1]:R=null,N!==null&&N.renderEnd()};function ba(w,D,Y,W){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)Y=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)A.pushLight(w),w.castShadow&&A.pushShadow(w);else if(w.isSprite){const we=D.isArrayCamera?Ke:Se;if(!w.frustumCulled||w.intersectsFrustum(we)){W&&Mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ge);const me=ie.update(w),Me=w.material;Me.visible&&R.push(w,me,Me,Y,Mt.z,null,D)}}else if(w.isMesh||w.isLine||w.isPoints){const we=D.isArrayCamera?Ke:Se;if(!w.frustumCulled||w.intersectsFrustum(we)){const me=ie.update(w),Me=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Mt.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Mt.copy(me.boundingSphere.center)),Mt.applyMatrix4(w.matrixWorld).applyMatrix4(Ge)),Array.isArray(Me)){const Ae=me.groups;for(let Be=0,Ze=Ae.length;Be<Ze;Be++){const Ee=Ae[Be],Je=Me[Ee.materialIndex];Je&&Je.visible&&R.push(w,me,Je,Y,Mt.z,Ee,D)}}else Me.visible&&R.push(w,me,Me,Y,Mt.z,null,D)}}}const ge=w.children;for(let we=0,me=ge.length;we<me;we++)ba(ge[we],D,Y,W)}function Ql(w,D,Y,W){const{opaque:X,transmissive:ge,transparent:we}=w;A.setupLightsView(Y),Ye===!0&&Q.setGlobalState(E.clippingPlanes,Y),W&&de.viewport(F.copy(W)),X.length>0&&is(X,D,Y),ge.length>0&&is(ge,D,Y),we.length>0&&is(we,D,Y),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function jl(w,D,Y,W){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[W.id]===void 0){const Ee=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[W.id]=new Zt(1,1,{generateMipmaps:!0,type:Ee?Ct:hn,minFilter:Hn,samples:Math.max(4,ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const ge=A.state.transmissionRenderTarget[W.id],we=W.viewport||F;ge.setSize(we.z*E.transmissionResolutionScale,we.w*E.transmissionResolutionScale);const me=E.getRenderTarget(),Me=E.getActiveCubeFace(),Ae=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(q),se=E.getClearAlpha(),se<1&&E.setClearColor(16777215,.5),E.clear(),Ht&&I.render(Y);const Be=E.toneMapping;E.toneMapping=Xn;const Ze=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),A.setupLightsView(W),Ye===!0&&Q.setGlobalState(E.clippingPlanes,W),is(w,Y,W),Ue.updateMultisampleRenderTarget(ge),Ue.updateRenderTargetMipmap(ge),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let Je=0,wt=D.length;Je<wt;Je++){const ft=D[Je],{object:dt,geometry:Xt,material:Te,group:Jt}=ft;if(Te.side===kt&&dt.layers.test(W.layers)){const at=Te.side;Te.side=sn,Te.needsUpdate=!0,ec(dt,Y,W,Xt,Te,Jt),Te.side=at,Te.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ue.updateMultisampleRenderTarget(ge),Ue.updateRenderTargetMipmap(ge))}E.setRenderTarget(me,Me,Ae),E.setClearColor(q,se),Ze!==void 0&&(W.viewport=Ze),E.toneMapping=Be}function is(w,D,Y){const W=D.isScene===!0?D.overrideMaterial:null;for(let X=0,ge=w.length;X<ge;X++){const we=w[X],{object:me,geometry:Me,group:Ae}=we;let Be=we.material;Be.allowOverride===!0&&W!==null&&(Be=W),me.layers.test(Y.layers)&&ec(me,D,Y,Me,Be,Ae)}}function ec(w,D,Y,W,X,ge){N!==null&&X.isNodeMaterial&&N.setObject(w,X),w.onBeforeRender(E,D,Y,W,X,ge),w.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(E,D,Y,W,w,ge),X.transparent===!0&&X.side===kt&&X.forceSinglePass===!1?(X.side=sn,X.needsUpdate=!0,E.renderBufferDirect(Y,D,W,X,w,ge),X.side=Ai,X.needsUpdate=!0,E.renderBufferDirect(Y,D,W,X,w,ge),X.side=kt):E.renderBufferDirect(Y,D,W,X,w,ge),w.onAfterRender(E,D,Y,W,X,ge)}function tc(w){let D=0;for(const Y of w)Y.texture!==null&&D++;return D}function dr(w,D,Y){D.isScene!==!0&&(D=Gt);const W=Pe.get(w),X=A.state.lights,ge=A.state.shadowsArray,we=X.state.version,me=ee.getParameters(w,X.state,ge,D,Y,A.state.lightProbeGridArray),Me=ee.getProgramCacheKey(me);let Ae=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?D.environment:null,W.fog=D.fog;const Be=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=C.get(w.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,Ae===void 0&&(w.addEventListener("dispose",lt),Ae=new Map,W.programs=Ae,W.programVariants=new Map);let Ze=Ae.get(Me);if(Ze!==void 0){if(W.currentProgram===Ze&&W.lightsStateVersion===we)return ic(w,me),Ze}else me.uniforms=ee.getUniforms(w),N!==null&&w.isNodeMaterial&&N.build(w,Y,me),w.onBeforeCompile(me,E),Ze=ee.acquireProgram(me,Me),Ae.set(Me,Ze),W.uniforms=me.uniforms;const Ee=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=Q.uniform),ic(w,me),W.needsLights=gd(w),W.lightsStateVersion=we,W.needsLights&&(Ee.ambientLightColor.value=X.state.ambient,Ee.lightProbe.value=X.state.probe,Ee.sunLights.value=X.state.sun,Ee.sunLightShadows.value=X.state.sunShadow,Ee.directionalLights.value=X.state.directional,Ee.directionalLightShadows.value=X.state.directionalShadow,Ee.spotLights.value=X.state.spot,Ee.spotLightShadows.value=X.state.spotShadow,Ee.rectAreaLights.value=X.state.rectArea,Ee.ltc_1.value=X.state.rectAreaLTC1,Ee.ltc_2.value=X.state.rectAreaLTC2,Ee.pointLights.value=X.state.point,Ee.pointLightShadows.value=X.state.pointShadow,Ee.hemisphereLights.value=X.state.hemi,Ee.sunShadowMatrix.value=X.state.sunShadowMatrix,Ee.sunShadowCascade.value=X.state.sunShadowCascade,Ee.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ee.spotLightMatrix.value=X.state.spotLightMatrix,Ee.spotLightMap.value=X.state.spotLightMap,Ee.pointShadowMatrix.value=X.state.pointShadowMatrix),W.numLightProbeGrids=tc(A.state.lightProbeGridArray),W.currentProgram=Ze,W.uniformsList=null,Ze}function fd(w,D,Y,W,X){const ge=Pe.get(w),we=ge.currentProgram.id+","+W+","+X;let me=ge.programVariants.get(we);return me===void 0?(me=dr(w,D,Y),ge.programVariants.set(we,me)):(ge.currentProgram=me,ge.uniformsList=null,ge.outputColorSpace=W,ge.toneMapping=X),me}function nc(w){if(w.uniformsList===null){const D=w.currentProgram.getUniforms();w.uniformsList=Ks.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function ic(w,D){const Y=Pe.get(w);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function pd(w,D,Y,W,X){D.isScene!==!0&&(D=Gt),Ue.resetTextureUnits();const ge=D.fog,we=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?D.environment:null,me=te===null?E.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Qe.workingColorSpace,Me=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Ae=C.get(W.envMap||we,Me),Be=W.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ze=!!Y.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!Y.morphAttributes.position,Je=!!Y.morphAttributes.normal,wt=!!Y.morphAttributes.color;let ft=Xn;W.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ft=E.toneMapping);const dt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Xt=dt!==void 0?dt.length:0,Te=Pe.get(W),Jt=A.state.lights;if(Ye===!0&&(qe===!0||w!==K)){const _t=w===K&&W.id===H;Q.setState(W,w,_t)}let at=!1,gi=!1;W.version===Te.__version?Te.needsLights&&Te.lightsStateVersion!==Jt.state.version||X.isBatchedMesh&&Te.batching===!1||!X.isBatchedMesh&&Te.batching===!0||X.isBatchedMesh&&Te.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Te.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Te.instancing===!1||!X.isInstancedMesh&&Te.instancing===!0||X.isSkinnedMesh&&Te.skinning===!1||!X.isSkinnedMesh&&Te.skinning===!0||X.isInstancedMesh&&Te.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Te.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Te.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Te.instancingMorph===!1&&X.morphTexture!==null||Te.envMap!==Ae||W.fog===!0&&Te.fog!==ge||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==Q.numPlanes||Te.numIntersection!==Q.numIntersection)||Te.vertexAlphas!==Be||Te.vertexTangents!==Ze||Te.morphTargets!==Ee||Te.morphNormals!==Je||Te.morphColors!==wt||Te.morphTargetsCount!==Xt||Te.numLightProbeGrids!==tc(A.state.lightProbeGridArray)?at=!0:(Te.outputColorSpace!==me||Te.toneMapping!==ft)&&(gi=!0):(at=!0,Te.__version=W.version);let qt=Te.currentProgram;(at===!0||gi===!0)&&(qt=gi===!0?fd(W,D,X,me,ft):dr(W,D,X),N&&W.isNodeMaterial&&N.onUpdateProgram(W,qt,Te));let rs=!1,Jn=!1,_i=!1;const it=qt.getUniforms(),Ot=Te.uniforms;if(de.useProgram(qt.program)&&(rs=!0,Jn=!0,_i=!0),W.id!==H&&(H=W.id,Jn=!0),rs||K!==w){de.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),it.setValue(O,"projectionMatrix",w.projectionMatrix),it.setValue(O,"viewMatrix",w.matrixWorldInverse);const It=it.map.cameraPosition;It!==void 0&&It.setValue(O,xt.setFromMatrixPosition(w.matrixWorld)),ht.logarithmicDepthBuffer&&it.setValue(O,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&it.setValue(O,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Jn=!0,_i=!0)}if(Te.needsLights&&(Jt.state.sunShadowMap.length>0&&it.setValue(O,"sunShadowMap",Jt.state.sunShadowMap,Ue),Jt.state.directionalShadowMap.length>0&&it.setValue(O,"directionalShadowMap",Jt.state.directionalShadowMap,Ue),Jt.state.spotShadowMap.length>0&&it.setValue(O,"spotShadowMap",Jt.state.spotShadowMap,Ue),Jt.state.pointShadowMap.length>0&&it.setValue(O,"pointShadowMap",Jt.state.pointShadowMap,Ue)),X.isSkinnedMesh){it.setOptional(O,X,"bindMatrix"),it.setOptional(O,X,"bindMatrixInverse");const _t=X.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),it.setValue(O,"boneTexture",_t.boneTexture,Ue))}X.isBatchedMesh&&(it.setOptional(O,X,"batchingTexture"),it.setValue(O,"batchingTexture",X._matricesTexture,Ue),it.setOptional(O,X,"batchingIdTexture"),it.setValue(O,"batchingIdTexture",X._indirectTexture,Ue),it.setOptional(O,X,"batchingColorTexture"),X._colorsTexture!==null&&it.setValue(O,"batchingColorTexture",X._colorsTexture,Ue));const mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&j.update(X,Y,qt),(Jn||Te.receiveShadow!==X.receiveShadow)&&(Te.receiveShadow=X.receiveShadow,it.setValue(O,"receiveShadow",X.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&D.environment!==null&&(Ot.envMapIntensity.value=D.environmentIntensity),Ot.dfgLUT!==void 0&&(Ot.dfgLUT.value=nv()),Jn){if(it.setValue(O,"toneMappingExposure",E.toneMappingExposure),Te.needsLights&&md(Ot,_i),ge&&W.fog===!0&&oe.refreshFogUniforms(Ot,ge),oe.refreshMaterialUniforms(Ot,W,ue,be,A.state.transmissionRenderTarget[w.id]),Te.needsLights&&Te.numLightProbeGrids>0){const _t=S;let It=0;for(const In of A.state.lightProbeGridArray)In.texture!==null&&(_t.textures[It]=In.texture,_t.min[It]=In.boundingBox.min,_t.max[It]=In.boundingBox.max,_t.resolution[It]=In.resolution,It++);for(const In in _t)_t[In].length=It;Ot.probesSH.value=_t.textures,Ot.probesMin.value=_t.min,Ot.probesMax.value=_t.max,Ot.probesResolution.value=_t.resolution}Ks.upload(O,nc(Te),Ot,Ue)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Ks.upload(O,nc(Te),Ot,Ue),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&it.setValue(O,"center",X.center),it.setValue(O,"modelViewMatrix",X.modelViewMatrix),it.setValue(O,"normalMatrix",X.normalMatrix),it.setValue(O,"modelMatrix",X.matrixWorld),W.uniformsGroups!==void 0){const _t=W.uniformsGroups;for(let It=0,In=_t.length;It<In;It++){const sc=_t[It];Le.update(sc,qt),Le.bind(sc,qt)}}return qt}function md(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.sunLights.needsUpdate=D,w.sunLightShadows.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function gd(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(w,D,Y){const W=Pe.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Pe.get(w.texture).__webglTexture=D,Pe.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Y,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,D){const Y=Pe.get(w);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,Y=0){te=w,G=D,k=Y;let W=null,X=!1,ge=!1;if(w){const me=Pe.get(w);if(me.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(O.FRAMEBUFFER,me.__webglFramebuffer),F.copy(w.viewport),$.copy(w.scissor),ne=w.scissorTest,de.viewport(F),de.scissor($),de.setScissorTest(ne),H=-1;return}else if(me.__webglFramebuffer===void 0)Ue.setupRenderTarget(w);else if(me.__hasExternalTextures)Ue.rebindTextures(w,Pe.get(w.texture).__webglTexture,Pe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Be=w.depthTexture;if(me.__boundDepthTexture!==Be){if(Be!==null&&Pe.has(Be)&&(w.width!==Be.image.width||w.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(w)}}const Me=w.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);const Ae=Pe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ae[D])?W=Ae[D][Y]:W=Ae[D],X=!0):w.samples>0&&Ue.useMultisampledRTT(w)===!1?W=Pe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ae)?W=Ae[Y]:W=Ae,F.copy(w.viewport),$.copy(w.scissor),ne=w.scissorTest}else F.copy(Ie).multiplyScalar(ue).floor(),$.copy(et).multiplyScalar(ue).floor(),ne=Ne;if(Y!==0&&(W=U),de.bindFramebuffer(O.FRAMEBUFFER,W)&&de.drawBuffers(w,W),de.viewport(F),de.scissor($),de.setScissorTest(ne),X){const me=Pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+D,me.__webglTexture,Y)}else if(ge){const me=D;for(let Me=0;Me<w.textures.length;Me++){const Ae=Pe.get(w.textures[Me]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+Me,Ae.__webglTexture,Y,me)}}else if(w!==null&&Y!==0){const me=Pe.get(w.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,me.__webglTexture,Y)}H=-1};function rc(w){const D=Pe.get(w);return(D.__readFormat!==w.format||D.__readType!==w.type)&&(D.__readFormat=w.format,D.__readType=w.type,D.__formatReadable=ht.textureFormatReadable(w.format),D.__typeReadable=ht.textureTypeReadable(w.type)),D}this.readRenderTargetPixels=function(w,D,Y,W,X,ge,we,me=0){if(!(w&&w.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me){de.bindFramebuffer(O.FRAMEBUFFER,Me);try{const Ae=w.textures[me],Be=Ae.format,Ze=Ae.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);const Ee=rc(Ae);if(Ee.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-W&&Y>=0&&Y<=w.height-X&&O.readPixels(D,Y,W,X,ce.convert(Be),ce.convert(Ze),ge)}finally{const Ae=te!==null?Pe.get(te).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,Ae)}}},this.readRenderTargetPixelsAsync=async function(w,D,Y,W,X,ge,we,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Pe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&we!==void 0&&(Me=Me[we],Array.isArray(Me)&&(Me=Me[0])),Me)if(D>=0&&D<=w.width-W&&Y>=0&&Y<=w.height-X){de.bindFramebuffer(O.FRAMEBUFFER,Me);const Ae=w.textures[me],Be=Ae.format,Ze=Ae.type;w.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+me);const Ee=rc(Ae);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Je),O.bufferData(O.PIXEL_PACK_BUFFER,ge.byteLength,O.STREAM_READ),O.readPixels(D,Y,W,X,ce.convert(Be),ce.convert(Ze),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null);const wt=te!==null?Pe.get(te).__webglFramebuffer:null;de.bindFramebuffer(O.FRAMEBUFFER,wt);const ft=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ef(O,ft,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Je),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,ge),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Je),O.deleteSync(ft),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,D=null,Y=0){const W=Math.pow(2,-Y),X=Math.floor(w.image.width*W),ge=Math.floor(w.image.height*W),we=D!==null?D.x:0,me=D!==null?D.y:0;Ue.setTexture2D(w,0),O.copyTexSubImage2D(O.TEXTURE_2D,Y,0,0,we,me,X,ge),de.unbindTexture()},this.copyTextureToTexture=function(w,D,Y=null,W=null,X=0,ge=0){let we,me,Me,Ae,Be,Ze,Ee,Je,wt;const ft=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(Y!==null)we=Y.max.x-Y.min.x,me=Y.max.y-Y.min.y,Me=Y.isBox3?Y.max.z-Y.min.z:1,Ae=Y.min.x,Be=Y.min.y,Ze=Y.isBox3?Y.min.z:0;else{const it=Math.pow(2,-X);we=Math.floor(ft.width*it),me=Math.floor(ft.height*it),w.isDataArrayTexture?Me=ft.depth:w.isData3DTexture?Me=Math.floor(ft.depth*it):Me=1,Ae=0,Be=0,Ze=0}W!==null?(Ee=W.x,Je=W.y,wt=W.z):(Ee=0,Je=0,wt=0);const dt=ce.convert(D.format),Xt=ce.convert(D.type);let Te;D.isData3DTexture?(Ue.setTexture3D(D,0),Te=O.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ue.setTexture2DArray(D,0),Te=O.TEXTURE_2D_ARRAY):(Ue.setTexture2D(D,0),Te=O.TEXTURE_2D),de.activeTexture(O.TEXTURE0),de.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,D.flipY),de.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),de.pixelStorei(O.UNPACK_ALIGNMENT,D.unpackAlignment);const Jt=de.getParameter(O.UNPACK_ROW_LENGTH),at=de.getParameter(O.UNPACK_IMAGE_HEIGHT),gi=de.getParameter(O.UNPACK_SKIP_PIXELS),qt=de.getParameter(O.UNPACK_SKIP_ROWS),rs=de.getParameter(O.UNPACK_SKIP_IMAGES);de.pixelStorei(O.UNPACK_ROW_LENGTH,ft.width),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft.height),de.pixelStorei(O.UNPACK_SKIP_PIXELS,Ae),de.pixelStorei(O.UNPACK_SKIP_ROWS,Be),de.pixelStorei(O.UNPACK_SKIP_IMAGES,Ze);const Jn=w.isDataArrayTexture||w.isData3DTexture,_i=D.isDataArrayTexture||D.isData3DTexture;if(w.isDepthTexture){const it=Pe.get(w),Ot=Pe.get(D),mn=Pe.get(it.__renderTarget),_t=Pe.get(Ot.__renderTarget);de.bindFramebuffer(O.READ_FRAMEBUFFER,mn.__webglFramebuffer),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let It=0;It<Me;It++)Jn&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(w).__webglTexture,X,Ze+It),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Pe.get(D).__webglTexture,ge,wt+It)),O.blitFramebuffer(Ae,Be,Ae+we,Be+me,Ee,Je,Ee+we,Je+me,O.DEPTH_BUFFER_BIT,O.NEAREST);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||Pe.has(w)){const it=Pe.get(w),Ot=Pe.get(D);de.bindFramebuffer(O.READ_FRAMEBUFFER,L),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,z);for(let mn=0;mn<Me;mn++)Jn?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,it.__webglTexture,X,Ze+mn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,it.__webglTexture,X),_i?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ot.__webglTexture,ge,wt+mn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ot.__webglTexture,ge),X!==0?O.blitFramebuffer(Ae,Be,Ae+we,Be+me,Ee,Je,Ee+we,Je+me,O.COLOR_BUFFER_BIT,O.NEAREST):_i?O.copyTexSubImage3D(Te,ge,Ee,Je,wt+mn,Ae,Be,we,me):O.copyTexSubImage2D(Te,ge,Ee,Je,Ae,Be,we,me);de.bindFramebuffer(O.READ_FRAMEBUFFER,null),de.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _i?w.isDataTexture||w.isData3DTexture?O.texSubImage3D(Te,ge,Ee,Je,wt,we,me,Me,dt,Xt,ft.data):D.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,ge,Ee,Je,wt,we,me,Me,dt,ft.data):O.texSubImage3D(Te,ge,Ee,Je,wt,we,me,Me,dt,Xt,ft):w.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,ge,Ee,Je,we,me,dt,Xt,ft.data):w.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,ge,Ee,Je,ft.width,ft.height,dt,ft.data):O.texSubImage2D(O.TEXTURE_2D,ge,Ee,Je,we,me,dt,Xt,ft);de.pixelStorei(O.UNPACK_ROW_LENGTH,Jt),de.pixelStorei(O.UNPACK_IMAGE_HEIGHT,at),de.pixelStorei(O.UNPACK_SKIP_PIXELS,gi),de.pixelStorei(O.UNPACK_SKIP_ROWS,qt),de.pixelStorei(O.UNPACK_SKIP_IMAGES,rs),ge===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&O.generateMipmap(Te),de.unbindTexture()},this.initRenderTarget=function(w){Pe.get(w).__webglFramebuffer===void 0&&Ue.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ue.setTextureCube(w,0):w.isData3DTexture?Ue.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ue.setTexture2DArray(w,0):Ue.setTexture2D(w,0),de.unbindTexture()},this.resetState=function(){G=0,k=0,te=null,de.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}const Ti={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Oi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const iv=new Ol(-1,1,1,-1,0,1);class rv extends gt{constructor(){super(),this.setAttribute("position",new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new nt([0,2,0,0,2,0],2))}}const sv=new rv;class Ma{constructor(e){this._mesh=new re(sv,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,iv)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ku extends Oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ft?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Wn.clone(e.uniforms),this.material=new Ft({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ma(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class mh extends Oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class av extends Oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ov{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Re);this._width=i.width,this._height=i.height,t=new Zt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ct}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ku(Ti),this.copyPass.material.blending=ln,this.timer=new ap}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const a=this.passes[r];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}mh!==void 0&&(a instanceof mh?i=!0:a instanceof av&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lv extends Oi{constructor(e,t,i=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ke}render(e,t,i){const r=e.autoClear;e.autoClear=!1;let s,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}}const cv={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ke(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class lr extends Oi{constructor(e,t=1,i,r){super(),this.strength=t,this.radius=i,this.threshold=r,this.resolution=e!==void 0?new Re(e.x,e.y):new Re(256,256),this.clearColor=new ke(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Zt(s,a,{type:Ct,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Zt(s,a,{type:Ct,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Zt(s,a,{type:Ct,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),a=Math.round(a/2)}const o=cv;this.highPassUniforms=Wn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ft({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Re(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Wn.clone(Ti.uniforms),this.blendMaterial=new Ft({uniforms:this.copyUniforms,vertexShader:Ti.vertexShader,fragmentShader:Ti.fragmentShader,premultipliedAlpha:!0,blending:co,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ke,this._oldClearAlpha=1,this._basic=new mt,this._fsQuad=new Ma(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new Re(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(e,t,i,r,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=lr.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=lr.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const r=[],s=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;r.push((a*o+(a+1)*l)/c),s.push(c)}return new Ft({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new Re(.5,.5)},direction:{value:new Re(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:s}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Ft({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}lr.BlurDirectionX=new Re(1,0);lr.BlurDirectionY=new Re(0,1);const Fs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class hv extends Oi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Wn.clone(Fs.uniforms),this.material=new Mu({name:Fs.name,uniforms:this.uniforms,vertexShader:Fs.vertexShader,fragmentShader:Fs.fragmentShader}),this._fsQuad=new Ma(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Qe.getTransfer(this._outputColorSpace)===ot&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===dl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===_l?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ml&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uv{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,r,s;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,g=e-d,M=t-f;let m,p;g>M?(m=1,p=0):(m=0,p=1);const v=g-m+h,b=M-p+h,S=g-1+2*h,R=M-1+2*h,A=l&255,_=c&255,x=this.perm[A+this.perm[_]]%12,T=this.perm[A+m+this.perm[_+p]]%12,E=this.perm[A+1+this.perm[_+1]]%12;let P=.5-g*g-M*M;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[x],g,M));let N=.5-v*v-b*b;N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[T],v,b));let U=.5-S*S-R*R;return U<0?s=0:(U*=U,s=U*U*this._dot(this.grad3[E],S,R)),70*(i+r+s)}noise3d(e,t,i){let r,s,a,o;const c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,g=(h+u+d)*f,M=h-g,m=u-g,p=d-g,v=e-M,b=t-m,S=i-p;let R,A,_,x,T,E;v>=b?b>=S?(R=1,A=0,_=0,x=1,T=1,E=0):v>=S?(R=1,A=0,_=0,x=1,T=0,E=1):(R=0,A=0,_=1,x=1,T=0,E=1):b<S?(R=0,A=0,_=1,x=0,T=1,E=1):v<S?(R=0,A=1,_=0,x=0,T=1,E=1):(R=0,A=1,_=0,x=1,T=1,E=0);const P=v-R+f,N=b-A+f,U=S-_+f,L=v-x+2*f,z=b-T+2*f,G=S-E+2*f,k=v-1+3*f,te=b-1+3*f,H=S-1+3*f,K=h&255,F=u&255,$=d&255,ne=this.perm[K+this.perm[F+this.perm[$]]]%12,q=this.perm[K+R+this.perm[F+A+this.perm[$+_]]]%12,se=this.perm[K+x+this.perm[F+T+this.perm[$+E]]]%12,xe=this.perm[K+1+this.perm[F+1+this.perm[$+1]]]%12;let be=.6-v*v-b*b-S*S;be<0?r=0:(be*=be,r=be*be*this._dot3(this.grad3[ne],v,b,S));let ue=.6-P*P-N*N-U*U;ue<0?s=0:(ue*=ue,s=ue*ue*this._dot3(this.grad3[q],P,N,U));let Ce=.6-L*L-z*z-G*G;Ce<0?a=0:(Ce*=Ce,a=Ce*Ce*this._dot3(this.grad3[se],L,z,G));let st=.6-k*k-te*te-H*H;return st<0?o=0:(st*=st,o=st*st*this._dot3(this.grad3[xe],k,te,H)),32*(r+s+a+o)}noise4d(e,t,i,r){const s=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,g;const M=(e+t+i+r)*l,m=Math.floor(e+M),p=Math.floor(t+M),v=Math.floor(i+M),b=Math.floor(r+M),S=(m+p+v+b)*c,R=m-S,A=p-S,_=v-S,x=b-S,T=e-R,E=t-A,P=i-_,N=r-x,U=T>E?32:0,L=T>P?16:0,z=E>P?8:0,G=T>N?4:0,k=E>N?2:0,te=P>N?1:0,H=U+L+z+G+k+te,K=a[H][0]>=3?1:0,F=a[H][1]>=3?1:0,$=a[H][2]>=3?1:0,ne=a[H][3]>=3?1:0,q=a[H][0]>=2?1:0,se=a[H][1]>=2?1:0,xe=a[H][2]>=2?1:0,be=a[H][3]>=2?1:0,ue=a[H][0]>=1?1:0,Ce=a[H][1]>=1?1:0,st=a[H][2]>=1?1:0,Ie=a[H][3]>=1?1:0,et=T-K+c,Ne=E-F+c,Se=P-$+c,Ke=N-ne+c,Ye=T-q+2*c,qe=E-se+2*c,Ge=P-xe+2*c,xt=N-be+2*c,Mt=T-ue+3*c,Gt=E-Ce+3*c,Ht=P-st+3*c,Vt=N-Ie+3*c,O=T-1+4*c,Wt=E-1+4*c,ct=P-1+4*c,ht=N-1+4*c,de=m&255,pt=p&255,Pe=v&255,Ue=b&255,C=o[de+o[pt+o[Pe+o[Ue]]]]%32,y=o[de+K+o[pt+F+o[Pe+$+o[Ue+ne]]]]%32,V=o[de+q+o[pt+se+o[Pe+xe+o[Ue+be]]]]%32,ie=o[de+ue+o[pt+Ce+o[Pe+st+o[Ue+Ie]]]]%32,ee=o[de+1+o[pt+1+o[Pe+1+o[Ue+1]]]]%32;let oe=.6-T*T-E*E-P*P-N*N;oe<0?h=0:(oe*=oe,h=oe*oe*this._dot4(s[C],T,E,P,N));let he=.6-et*et-Ne*Ne-Se*Se-Ke*Ke;he<0?u=0:(he*=he,u=he*he*this._dot4(s[y],et,Ne,Se,Ke));let Z=.6-Ye*Ye-qe*qe-Ge*Ge-xt*xt;Z<0?d=0:(Z*=Z,d=Z*Z*this._dot4(s[V],Ye,qe,Ge,xt));let Q=.6-Mt*Mt-Gt*Gt-Ht*Ht-Vt*Vt;Q<0?f=0:(Q*=Q,f=Q*Q*this._dot4(s[ie],Mt,Gt,Ht,Vt));let le=.6-O*O-Wt*Wt-ct*ct-ht*ht;return le<0?g=0:(le*=le,g=le*le*this._dot4(s[ee],O,Wt,ct,ht)),27*(h+u+d+f+g)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,r){return e[0]*t+e[1]*i+e[2]*r}_dot4(e,t,i,r,s){return e[0]*t+e[1]*i+e[2]*r+e[3]*s}}const Os={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Re},cameraProjectionMatrix:{value:new rt},cameraInverseProjectionMatrix:{value:new rt},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		#ifdef USE_REVERSED_DEPTH_BUFFER

			const float depthThreshold = 0.0;

		#else

			const float depthThreshold = 1.0;

		#endif

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == depthThreshold ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background

			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},ks={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Bs={uniforms:{tDiffuse:{value:null},resolution:{value:new Re}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class ai extends Oi{constructor(e,t,i=512,r=512,s=32){super(),this.width=i,this.height=r,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(s),this._generateRandomKernelRotations();const a=new Pi;a.format=Vn,a.type=Ri,this.normalRenderTarget=new Zt(this.width,this.height,{minFilter:At,magFilter:At,type:Ct,depthTexture:a}),this.ssaoRenderTarget=new Zt(this.width,this.height,{type:Ct,depthBuffer:!1}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Ft({defines:Object.assign({},Os.defines),uniforms:Wn.clone(Os.uniforms),vertexShader:Os.vertexShader,fragmentShader:Os.fragmentShader,blending:ln}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new $f,this.normalMaterial.blending=ln,this.blurMaterial=new Ft({defines:Object.assign({},Bs.defines),uniforms:Wn.clone(Bs.uniforms),vertexShader:Bs.vertexShader,fragmentShader:Bs.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Ft({defines:Object.assign({},ks.defines),uniforms:Wn.clone(ks.uniforms),vertexShader:ks.vertexShader,fragmentShader:ks.fragmentShader,blending:ln}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ft({uniforms:Wn.clone(Ti.uniforms),vertexShader:Ti.vertexShader,fragmentShader:Ti.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:$h,blendDst:ho,blendEquation:si,blendSrcAlpha:Yh,blendDstAlpha:ho,blendEquationAlpha:si}),this._fsQuad=new Ma(null),this._originalClearColor=new ke}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(e,t,i){switch(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case ai.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case ai.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case ai.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:i);break;case ai.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=ln,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case ai.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Wh,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}_renderPass(e,t,i,r,s){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,r,s){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,r=t.clearColor||r,s=t.clearAlpha||s,r!=null&&(e.setClearColor(r),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_generateSampleKernel(e){const t=this.kernel;for(let i=0;i<e;i++){const r=new B;r.x=Math.random()*2-1,r.y=Math.random()*2-1,r.z=Math.random(),r.normalize();let s=i/e;s=xn.lerp(.1,1,s*s),r.multiplyScalar(s),t.push(r)}}_generateRandomKernelRotations(){const i=new uv,r=16,s=new Float32Array(r);for(let a=0;a<r;a++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;s[a]=i.noise3d(o,l,c)}this.noiseTexture=new Xr(s,4,4,fa,rn),this.noiseTexture.wrapS=hi,this.noiseTexture.wrapT=hi,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}}ai.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};class dv extends tp{constructor(e){super(e),this.type=Ct}parse(e){const a=function(x,T){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(T||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(T||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(T||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(T||""))}},u=function(x,T,E){T=T||1024;let N=x.pos,U=-1,L=0,z="",G=String.fromCharCode.apply(null,new Uint16Array(x.subarray(N,N+128)));for(;0>(U=G.indexOf(`
`))&&L<T&&N<x.byteLength;)z+=G,L+=G.length,N+=128,G=String.fromCharCode.apply(null,new Uint16Array(x.subarray(N,N+128)));return-1<U?(x.pos+=L+U+1,z+G.slice(0,U)):!1},d=function(x){const T=/^#\?(\S+)/,E=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,N=/^\s*FORMAT=(\S+)\s*$/,U=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let z,G;for((x.pos>=x.byteLength||!(z=u(x)))&&a(1,"no header found"),(G=z.match(T))||a(3,"bad initial token"),L.valid|=1,L.programtype=G[1],L.string+=z+`
`;z=u(x),z!==!1;){if(L.string+=z+`
`,z.charAt(0)==="#"){L.comments+=z+`
`;continue}if((G=z.match(E))&&(L.gamma=parseFloat(G[1])),(G=z.match(P))&&(L.exposure=parseFloat(G[1])),(G=z.match(N))&&(L.valid|=2,L.format=G[1]),(G=z.match(U))&&(L.valid|=4,L.height=parseInt(G[1],10),L.width=parseInt(G[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(x,T,E){const P=T;if(P<8||P>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);P!==(x[2]<<8|x[3])&&a(3,"wrong scanline width");const N=new Uint8Array(4*T*E);N.length||a(4,"unable to allocate buffer space");let U=0,L=0;const z=4*P,G=new Uint8Array(4),k=new Uint8Array(z);let te=E;for(;te>0&&L<x.byteLength;){L+4>x.byteLength&&a(1),G[0]=x[L++],G[1]=x[L++],G[2]=x[L++],G[3]=x[L++],(G[0]!=2||G[1]!=2||(G[2]<<8|G[3])!=P)&&a(3,"bad rgbe scanline format");let H=0,K;for(;H<z&&L<x.byteLength;){K=x[L++];const $=K>128;if($&&(K-=128),(K===0||H+K>z)&&a(3,"bad scanline data"),$){const ne=x[L++];for(let q=0;q<K;q++)k[H++]=ne}else k.set(x.subarray(L,L+K),H),H+=K,L+=K}const F=P;for(let $=0;$<F;$++){let ne=0;N[U]=k[$+ne],ne+=P,N[U+1]=k[$+ne],ne+=P,N[U+2]=k[$+ne],ne+=P,N[U+3]=k[$+ne],U+=4}te--}return N},g=function(x,T,E,P){const N=x[T+3],U=Math.pow(2,N-128)/255;E[P+0]=x[T+0]*U,E[P+1]=x[T+1]*U,E[P+2]=x[T+2]*U,E[P+3]=1},M=function(x,T,E,P){const N=x[T+3],U=Math.pow(2,N-128)/255;E[P+0]=ds.toHalfFloat(Math.min(x[T+0]*U,65504)),E[P+1]=ds.toHalfFloat(Math.min(x[T+1]*U,65504)),E[P+2]=ds.toHalfFloat(Math.min(x[T+2]*U,65504)),E[P+3]=ds.toHalfFloat(1)},m=new Uint8Array(e);m.pos=0;const p=d(m),v=p.width,b=p.height,S=f(m.subarray(m.pos),v,b);let R,A,_;switch(this.type){case rn:_=S.length/4;const x=new Float32Array(_*4);for(let E=0;E<_;E++)g(S,E*4,x,E*4);R=x,A=rn;break;case Ct:_=S.length/4;const T=new Uint16Array(_*4);for(let E=0;E<_;E++)M(S,E*4,T,E*4);R=T,A=Ct;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:v,height:b,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A,colorSpace:zr,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class fv extends dv{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}}const pv={w:52,h:36,label:"Small",note:"A short fight. Fewer objectives than the standard table."},mv={w:78,h:52,label:"Standard",note:"The default. A R.U.S.E. or Halo Wars 2 table: several objectives across one front. Omaha is this size."},gv={w:114,h:76,label:"Large",note:"A wider front than the standard table. Same kind of fight, more ground."},_v={small:pv,standard:mv,large:gv},vv=_v,xv=["small","standard","large"],Bl="standard";function Mv(n){return n==="small"||n==="standard"||n==="large"}function aa(n=Bl){return vv[n]}const tl=2,Cr=3,Ur=0,Bu=4,nl=1,rr=7;function zu(n){return n.id==="omaha"?yv():n.ground==="beach"||n.id==="hoc"||n.id==="utah"?Sv(n.id):n.ground==="city"||n.era==="gwot"&&n.id!=="torabora"&&n.id!=="redwings"?wv(n):bv(n)}function yv(){const{w:n,h:e}=aa("standard"),t=new Uint8Array(n*e),i=new Float32Array(n*e),r=[16,28,42,54,64],s=(a,o,l,c)=>{if(a<0||o<0||a>=n||o>=e)return;const h=o*n+a;t[h]=l,i[h]=c};for(let a=0;a<e;a++)for(let o=0;o<n;o++){const l=r.some(f=>Math.abs(o-f)<=1),c=o<6&&a>=26,h=.36+Math.max(0,a-24)*.18;let u=Ur,d=4.55;if(a<12)u=tl,d=-1.35;else if(a<15)u=tl,d=-.38;else if(a<22)u=Cr,d=.05+(a-15)*.025;else if(a<24)u=Cr,d=.32+(a-22)*.08;else if(a<28)l?(u=rr,d=h):a===24?(u=Cr,d=.55):o%17<4?(u=nl,d=.38+(a-25)*.05):(u=Cr,d=.36+(a-25)*.05);else if(a<40)c?(u=Ur,d=5.2):l?(u=rr,d=h):(u=Ur,d=Math.min(4.4,h+1.15));else{const f=Math.abs(o-16)<3&&a>46||Math.abs(o-42)<3&&a>46||Math.abs(o-54)<3&&a>46,g=r.some(M=>Math.abs(o-M)<=3);u=f?Bu:l&&a<48?rr:nl,d=4.55+(o*5+a)%4*.03,l&&a<48?d=Math.min(d,h):g&&a<48&&(d=Math.min(d,h+.16))}s(o,a,u,d)}return{w:n,h:e,tiles:t,heights:i,note:"Low Y is the Channel, north. Inland is south: tidal flat, shingle, seawall, bluffs in the 100–170 foot band, then bocage. Draws are D-1, D-3, E-1, E-3, and F-1. Not a surveyed DEM."}}function Sv(n){const i=new Uint8Array(864),r=new Float32Array(864);for(let a=0;a<24;a++)for(let o=0;o<36;o++){const l=a*36+o;if(a<4)i[l]=tl,r[l]=-.6;else if(a<8)i[l]=Cr,r[l]=(a-4)*.02;else if(a<14){i[l]=Ur;const c=(a-8)/6;r[l]=c*1.6}else i[l]=nl,r[l]=1.7+(o*3+a)%5*.04;a>=8&&(o===8||o===18||o===28)&&a<18&&(i[l]=rr,r[l]*=.85)}return{w:36,h:24,tiles:i,heights:r,note:n==="omaha"?"Schematic of Omaha: tidal flat, shingle, then a bluff. The War Department book describes bluffs of 100–170 feet. This is not a Copernicus or SRTM grid.":"Schematic beach and exit. Not a surveyed DEM."}}function wv(n){const i=new Uint8Array(768),r=new Float32Array(768);for(let s=0;s<24;s++)for(let a=0;a<32;a++){const o=s*32+a,l=a%6===0||s%5===0;i[o]=l?rr:Bu,r[o]=.05+(a+s)%3*.02}return{w:32,h:24,tiles:i,heights:r,note:`${n.place} is a street grid for the fight, not a surveyed city plan. Coordinates on the briefing are a centroid.`}}function bv(n){const i=new Uint8Array(616),r=new Float32Array(616);for(let s=0;s<22;s++)for(let a=0;a<28;a++){const o=s*28+a,l=Math.abs(a-28/2);i[o]=l<3?rr:Ur,r[o]=l*.18}return{w:28,h:22,tiles:i,heights:r,note:`${n.title}: a valley schematic. The real spur was not re-surveyed for this build.`}}const Ev=[{id:"garand",name:"M1 rifle squad",kind:"rifle",era:"ww2",side:"usa",hp:120,dps:9,range:7,speed:2.1,armor:0,sight:9,fuel:0,mag:"8-round en bloc",standIn:!0,standInNote:"Four original figures, not a scanned squad.",statNote:"Range stands in for 500 yards. Aimed rate 16–24 rpm from the technical manual citation, scaled into squad damage.",source:"garand-tm",uncertain:!1},{id:"m4a1",name:"M4A1 Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:420,dps:16,range:9,speed:2.3,armor:26,sight:8,fuel:50,pen:66,mag:"75mm rounds in the hull, not a detachable magazine. Stowage count not copied from a TM here.",standIn:!0,standInNote:"Original mesh: rounded cast upper hull, small turret, short 75mm. Not a licensed model.",statNote:"Penetration uses 66 mm at 500 m at 30° for M61. A 0° table gives about 81 mm at 500 yards. Game pen uses the 30° figure.",source:"m3-75",uncertain:!0},{id:"m4a3",name:"M4A3 Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:440,dps:16,range:9,speed:2.4,armor:28,sight:8,fuel:48,pen:66,mag:"75mm M3, welded hull, Ford GAA. Engine difference is not simulated beyond a small speed step.",standIn:!0,standInNote:"Original mesh: sharper welded hull and a sloped glacis, distinct from the M4A1 cast shape.",statNote:"Same 75mm M3 figures as the M4A1. Uncertain: production sub-variants (wet stowage, DV) are not split.",source:"m3-75",uncertain:!0},{id:"stug-g",name:"StuG III Ausf. G",kind:"vehicle",era:"ww2",side:"germany",hp:380,dps:18,range:10,speed:1.9,armor:30,sight:8,fuel:42,pen:90,mag:"Long 75mm in a casemate. Penetration is a placeholder band, not a Wa Prüf table copied here.",standIn:!0,standInNote:"Original mesh: low casemate, no turret, gun stepped to one side. Ausf. G only in outline.",statNote:"Flagged. Do not treat the penetration number as a primary-source figure.",source:"m3-75",uncertain:!0},{id:"lcvp",name:"LCVP (Higgins boat)",kind:"truck",era:"ww2",side:"usa",hp:160,dps:2,range:3,speed:2.6,armor:2,sight:7,fuel:30,standIn:!0,standInNote:"Original hull with a bow ramp. Dimensions are only roughly the real boat.",statNote:"A transport. No weapon table.",source:"omaha-afa",uncertain:!1},{id:"dd-sherman",name:"DD Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:300,dps:14,range:8,speed:1.6,armor:20,sight:7,fuel:40,pen:66,standIn:!0,standInNote:"M4A1 shape with a tall canvas screen. The screen is a block, not a sewn skirt.",statNote:"In rough water at Omaha the screen fails and the tank is lost. That outcome is the historical one; the fraction lost is flagged.",source:"omaha-afa",uncertain:!0},{id:"m1919",name:"M1919 MG team",kind:"mg",era:"ww2",side:"usa",hp:90,dps:14,range:9,speed:1.7,armor:1,sight:9,fuel:0,standIn:!0,standInNote:"Original gunner figures. Not a scanned Browning.",statNote:"A game team for the beach fight. Cyclic rate is not copied from a technical manual.",source:"omaha-afa",uncertain:!0},{id:"m2-mortar",name:"60mm mortar team",kind:"mg",era:"ww2",side:"usa",hp:80,dps:11,range:12,speed:1.55,armor:0,sight:10,fuel:0,standIn:!0,standInNote:"Original crew with a short tube. Not a licensed mortar.",statNote:"Indirect fire is shortened to a range band. Charge tables are not copied here.",source:"omaha-afa",uncertain:!0},{id:"engineer",name:"Engineer team",kind:"rifle",era:"ww2",side:"usa",hp:100,dps:6,range:5,speed:2,armor:0,sight:8,fuel:0,standIn:!0,standInNote:"Original figures with satchels. Not a photographed company.",statNote:"They clear wire and beach obstacles. Blast tables are not copied here.",source:"omaha-afa",uncertain:!0},{id:"ranger",name:"Ranger squad",kind:"sof",era:"ww2",side:"usa",hp:130,dps:12,range:8,speed:2.25,armor:1,sight:10,fuel:0,standIn:!0,standInNote:"Original squad figures. Not portraits of the 2nd or 5th Ranger Battalion.",statNote:"A tougher rifle team for the draws. Not a man-for-man roster.",source:"ranger-assoc",uncertain:!0},{id:"mg42",name:"MG 42 team",kind:"mg",era:"ww2",side:"germany",hp:110,dps:16,range:13,speed:0,armor:2,sight:14,fuel:0,standIn:!0,standInNote:"Original gunner figures on a bipod. Not a scanned MG 42.",statNote:"Cyclic rate in the audio and shot clock is about 1,200 rounds per minute, in short bursts. The published cyclic band is roughly 1,100–1,200.",source:"omaha-afa",uncertain:!0},{id:"kar98",name:"Kar98k squad",kind:"rifle",era:"ww2",side:"germany",hp:100,dps:8,range:11,speed:1.5,armor:0,sight:11,fuel:0,standIn:!0,standInNote:"Original rifle figures. Not a scanned Mauser.",statNote:"Bolt-action cadence is about 15 aimed rounds per minute, with a bolt cycle between shots.",source:"omaha-afa",uncertain:!0},{id:"mortar81",name:"81mm mortar",kind:"mg",era:"ww2",side:"germany",hp:80,dps:10,range:16,speed:0,armor:0,sight:12,fuel:0,standIn:!0,standInNote:"Original tube and crew. Not a licensed mortar.",statNote:"The report is a thump, a whistle, then the impact. Rate is a deliberate bomb every few seconds, not a machine gun.",source:"omaha-afa",uncertain:!0},{id:"flak88",name:"88mm gun",kind:"at",era:"ww2",side:"germany",hp:220,dps:5,range:18,speed:0,armor:8,sight:16,fuel:0,pen:120,standIn:!0,standInNote:"Original shield and long barrel. Not a scanned FlaK 36.",statNote:"Slow, high-velocity crack. About one aimed round every eight seconds.",source:"omaha-afa",uncertain:!0},{id:"pak75",name:"75mm gun",kind:"at",era:"ww2",side:"germany",hp:160,dps:4,range:16,speed:0,armor:5,sight:14,fuel:0,pen:70,standIn:!0,standInNote:"Original shield and barrel for a 75mm in a casemate or pit. Not a scanned gun.",statNote:"One aimed crack every few seconds. The embrasure, not the barrel, sets the arc.",source:"omaha-afa",uncertain:!0},{id:"pak50",name:"50mm gun",kind:"at",era:"ww2",side:"germany",hp:120,dps:3.2,range:13,speed:0,armor:4,sight:12,fuel:0,pen:40,standIn:!0,standInNote:"Original short barrel for a 50mm pedestal or KwK. Not a scanned gun.",statNote:"Faster than the 88, and stopped by the concrete opening it sits in.",source:"omaha-afa",uncertain:!0},{id:"nebel",name:"Nebelwerfer",kind:"at",era:"ww2",side:"germany",hp:90,dps:7,range:17,speed:0,armor:0,sight:12,fuel:0,standIn:!0,standInNote:"Original rocket rack. Not a scanned launcher.",statNote:"A ripple of screaming rockets, then a long reload. The howl is synthesized, not taken from a film.",source:"omaha-afa",uncertain:!0},{id:"m4-carbine",name:"M4 carbine team",kind:"rifle",era:"gwot",from:1994,to:2014,side:"usa",hp:110,dps:11,range:6.5,speed:2.3,armor:2,sight:9,fuel:0,mag:"30-round magazine typical. Exact issue mix of 20- and 30-round is not asserted.",standIn:!0,standInNote:"Original figures with a short carbine silhouette.",statNote:"5.56. Effective range shortened in-game versus the M16A4. Muzzle velocity not copied from a TM this session.",source:"macfarland",uncertain:!0},{id:"m16a4",name:"M16A4 team",kind:"rifle",era:"gwot",from:1998,to:2014,side:"usa",hp:120,dps:10,range:8,speed:2.15,armor:2,sight:10,fuel:0,mag:"30-round magazine. ACOG common for Marines by Fallujah; not asserted for every 2003 soldier.",standIn:!0,standInNote:"Original figures, longer rifle than the M4.",statNote:"Range edge over the carbine is a game distinction, not a measured table.",source:"anbar-mcup",uncertain:!0},{id:"mk12",name:"Mk 12 SPR",kind:"sof",era:"gwot",from:2002,to:2014,side:"usa",hp:90,dps:12,range:12,speed:2.2,armor:1,sight:14,fuel:0,mag:"5.56 designated marksman rifle. Magazine and exact optic package flagged.",standIn:!0,standInNote:"A longer M4-like figure. Not a parts-correct Mk 12.",statNote:"Used as the SOF marksman. Uncertain ballistic card.",source:"lee-memorial",uncertain:!0},{id:"m14ebr",name:"M14 EBR",kind:"sof",era:"gwot",from:2004,to:2014,side:"usa",hp:95,dps:13,range:13,speed:2.1,armor:1,sight:14,fuel:0,mag:"7.62 magazine rifle. Capacity not asserted.",standIn:!0,standInNote:"Original figure with a longer stock. Not a Sage-chassis replica.",statNote:"Flagged stats.",source:"lee-memorial",uncertain:!0},{id:"saw",name:"M249 SAW",kind:"mg",era:"gwot",from:2001,to:2014,side:"usa",hp:100,dps:16,range:8,speed:2,armor:1,sight:9,fuel:0,mag:"Belt. Cyclic rate not copied from a TM here.",standIn:!0,standInNote:"Original gunner figure.",statNote:"Suppression is the point of the piece. Rate of fire is flagged.",source:"macfarland",uncertain:!0},{id:"m1114",name:"M1114 HMMWV",kind:"truck",era:"gwot",from:2003,to:2011,side:"usa",hp:220,dps:8,range:7,speed:3.1,armor:8,sight:8,fuel:36,standIn:!0,standInNote:"Boxy up-armored humvee. Not an AM General model.",statNote:"Armor is only a game step above a soft truck. Real protection levels are not from a test report here.",source:"onpoint",uncertain:!0},{id:"mrap",name:"MRAP",kind:"truck",era:"gwot",from:2007,to:2014,side:"usa",hp:280,dps:7,range:6,speed:2.6,armor:14,sight:8,fuel:40,standIn:!0,standInNote:"Tall V-hull truck. Not a specific Cougar or M-ATV model.",statNote:"Not used before 2007 in this build. Route-clearance role is the gameplay.",source:"macfarland",uncertain:!0},{id:"stryker",name:"Stryker",kind:"vehicle",era:"gwot",from:2003,to:2014,side:"usa",hp:340,dps:12,range:8,speed:3.2,armor:16,sight:9,fuel:44,standIn:!0,standInNote:"Eight-wheeled hull. Not used for the 3rd Infantry Division thunder run.",statNote:"Which brigades had them in 2003–04 is not re-listed here. Excluded from Thunder Run and Nasiriyah.",source:"onpoint",uncertain:!0},{id:"m1a1",name:"M1A1 Abrams",kind:"vehicle",era:"gwot",from:2001,to:2014,side:"usa",hp:640,dps:22,range:10,speed:2.5,armor:48,sight:9,fuel:70,pen:140,standIn:!0,standInNote:"Original Abrams silhouette, 120mm. Not a General Dynamics model. 2003 thunder run uses this, not an A2.",statNote:"Penetration is a game band, flagged, not a classified or TM figure.",source:"onpoint",uncertain:!0},{id:"m1a2",name:"M1A2 Abrams",kind:"vehicle",era:"gwot",from:2005,to:2014,side:"usa",hp:680,dps:23,range:11,speed:2.45,armor:52,sight:11,fuel:72,pen:140,standIn:!0,standInNote:"Same family mesh with a slightly different turret. Not a confirmed Ramadi variant.",statNote:"Which armor battalions in Ramadi had A2s was not re-checked. The 2006 battle allows either; the note says so.",source:"macfarland",uncertain:!0},{id:"bradley",name:"M2 Bradley",kind:"vehicle",era:"gwot",from:2001,to:2014,side:"usa",hp:460,dps:16,range:9,speed:2.8,armor:24,sight:9,fuel:50,standIn:!0,standInNote:"Original IFV: hull, turret, small gun. Not a BAE model.",statNote:"25mm and TOW are one weapon profile. TOW range is not a real meter figure.",source:"onpoint",uncertain:!0},{id:"apache",name:"AH-64 Apache",kind:"air",era:"gwot",from:2001,to:2014,side:"usa",hp:240,dps:20,range:12,speed:5.2,armor:8,sight:14,fuel:46,standIn:!0,standInNote:"Original helicopter. Rotor is a disc.",statNote:"Ceiling and weather limits are game rules. Ordnance load is not a real pylons table.",source:"onpoint",uncertain:!0},{id:"ac130",name:"AC-130",kind:"air",era:"gwot",from:2001,to:2014,side:"usa",hp:280,dps:26,range:16,speed:3.4,armor:6,sight:16,fuel:60,standIn:!0,standInNote:"A transport silhouette. Not a gunship model. Night and clear ceiling only.",statNote:"Used as a leader power, not a unit you park on the street.",source:"macfarland",uncertain:!0},{id:"predator",name:"MQ-1 Predator",kind:"drone",era:"gwot",from:2001,to:2010,side:"usa",hp:60,dps:6,range:14,speed:3.2,armor:0,sight:18,fuel:20,standIn:!0,standInNote:"Original pusher-prop drone.",statNote:"A sensor first. Weapon use is limited and flagged.",source:"macfarland",uncertain:!0},{id:"reaper",name:"MQ-9 Reaper",kind:"drone",era:"gwot",from:2007,to:2014,side:"usa",hp:80,dps:12,range:16,speed:3.6,armor:0,sight:20,fuel:28,standIn:!0,standInNote:"Larger drone than the Predator. Not a General Atomics model.",statNote:"Not available in 2001–2006 scenarios.",source:"macfarland",uncertain:!0},{id:"insurgent",name:"Local fighters",kind:"rifle",era:"gwot",from:2001,to:2014,side:"insurgent",hp:80,dps:8,range:6,speed:2.2,armor:0,sight:8,fuel:0,standIn:!0,standInNote:"Ununiformed figures. No real person’s likeness.",statNote:"Abstract. IEDs are a route hazard, not a depicted device.",source:"macfarland",uncertain:!0}];function Li(n){return Ev.find(e=>e.id===n)}const Tv=[{id:"omaha",size:"standard",era:"ww2",year:1944,month:6,day:6,title:"Omaha",place:"Omaha Beach, Colleville-sur-Mer",lat:49.37,lon:-.87,theater:"Normandy",player:"usa",enemy:"germany",briefing:"V Corps lands on a tidal flat under bluffs 100 to 170 feet high. H-Hour is 0630, on a rising tide, so the obstacles are still exposed and the engineers can open lanes. The planned exits are the draws. The strongpoints sit on those draws.",objective:"Get a rifle company onto the bluff crest. Do not spend the force in the draw.",advice:[{id:"hhour",at:2,speaker:"Staff, from the written plan",text:"H-Hour is 0630. Low tide on the operational clock is 0525, and the first high water is 1100. Send the engineers at the obstacles while they are bare. Do not wait for a later tide.",source:"omaha-afa"},{id:"bluff",at:18,speaker:"Inspired by the 29th Division’s assistant commander",text:"The draw is where their guns are pointed. Get people off the shingle and up the face of the bluff. A fictional officer is saying this. The historical man walked that sea wall and pushed troops inland.",source:"omaha-afa"},{id:"rangers",at:28,speaker:"History note, not a character",text:"The 5th Ranger Battalion is on Dog White with Company C of the 116th. Use them to lead through the wire, then re-form on the crest. The motto people quote is attributed, and the longer wording is not stable across accounts.",source:"ranger-assoc",quote:"Rangers, lead the way",quoteFlag:"Attributed by ranger associations. Not the sentence in the War Department chapter opened for this build. A company history adds words before it."},{id:"dd",at:8,speaker:"Naval liaison",text:"Duplex-drive tanks launched far out in this sea are being lost. Do not hold the infantry for armor that is still in the water. Tanks that land from the boat ramp can still help.",source:"omaha-afa",quoteFlag:"The loss of DD tanks launched at sea is the standard account. The exact fraction was not re-counted from a table in this session."}],really:["Bombardment before H-Hour did not knock out the bluff strongpoints. The War Department book describes the plan to neutralize them and the defenses still firing.","Troops were pinned on the shingle. The penetration on the western beach included Company C, 116th Infantry, and the 5th Ranger Battalion, urged off the sea wall by General Cota’s command group.","Pointe du Hoc was a separate 2nd Ranger mission against guns that had been moved inland. That fight is its own operation in this game.","An independent astronomer puts high water at 1012, not 1100. The match uses 0525 and 1100 from the official narrative and shows the disagreement here."],sources:["omaha-afa","olson-2019","ranger-assoc","open-meteo"],uncertain:["Exact fraction of DD tanks lost.","Verbatim Cota sentence.","ERA5 visibility, which came back null."],roster:["garand","lcvp","dd-sherman","m4a1"],banned:["mrap","reaper","m1a1"],towns:[{name:"Vierville",kind:"village",title:"Mayor"},{name:"Colleville farm",kind:"farm",title:"Farmer"}],facts:[{text:"Omaha H-Hour was 0630. The official narrative puts low tide at 0525.",source:"War Department, Omaha Beachhead"},{text:"The bluffs behind Omaha are described as 100 to 170 feet.",source:"War Department, Omaha Beachhead"}],gear:"M1 rifles, Higgins boats, M4A1 and duplex-drive Shermans. No later vehicles."},{id:"utah",era:"ww2",year:1944,month:6,day:6,title:"Utah",place:"Utah Beach",lat:49.41,lon:-1.18,theater:"Normandy",player:"usa",enemy:"germany",briefing:"The 4th Infantry Division is about a mile south of the planned beach. The airborne divisions were to seize the causeway exits inland. Flooded fields sit behind the beach.",objective:"Take the exit in front of you and link with the airborne at a causeway.",advice:[{id:"here",at:4,speaker:"Inspired by the 4th Division’s deputy",text:"You are on the wrong beach and the next wave is coming in behind you. Do not walk the division back to the diagram. Start inland from this exit.",source:"roosevelt-secondary",quote:"We’ll start the war from here",quoteFlag:"Secondary accounts disagree on “from here” versus “from right here.” The decision to fight from the actual landing is the sourced event."},{id:"cause",at:20,speaker:"Airborne liaison",text:"The night drop was scattered. The job that still matters is the causeway exits, so the beach does not sit behind flooded ground with no road.",source:"omaha-afa",quoteFlag:"Scattered drops and causeway exits are standard in the Utah narrative. This build did not re-open Utah Beach to Cherbourg page by page."}],really:["The landing was offset south. Brig. Gen. Theodore Roosevelt Jr. was with the early wave and chose to push inland from the beach they had, rather than reorient the whole force onto the planned sand.","The 82nd and 101st were to hold the exits. The drop was scattered and many small groups still fought for those exits."],sources:["roosevelt-secondary","open-meteo"],uncertain:["Exact quote.","This build did not re-read CMH Pub. 100-12 cover to cover."],roster:["garand","lcvp","m4a1"],banned:["mrap","reaper"],towns:[{name:"Ste-Marie-du-Mont",kind:"village",title:"Mayor"}],facts:[{text:"Utah’s landing came in south of the planned beach. The decision was to start the inland fight from there.",source:"Secondary accounts of Roosevelt Jr.; wording flagged"}],gear:"1944 US infantry and M4A1s. Flooded ground is part of the map."},{id:"hoc",era:"ww2",year:1944,month:6,day:6,title:"Pointe du Hoc",place:"Pointe du Hoc",lat:49.395,lon:-.99,theater:"Normandy",player:"usa",enemy:"germany",briefing:"2nd Ranger Battalion scales the cliff to take the coastal battery. The plan assumes the guns are on the point.",objective:"Climb, clear the point, then find the guns if the pits are empty.",advice:[{id:"guns",at:6,speaker:"Ranger captain, fictional",text:"If the pits are empty, the guns were moved. Search inland. Do not spend the company on empty concrete.",source:"omaha-afa",quoteFlag:"That the guns had been moved inland is the accepted outcome. The company’s exact search path was not re-traced from a primary diary here."}],really:["The 2nd Rangers took the point and found the guns displaced inland, then put them out of use."],sources:["omaha-afa","ranger-assoc"],uncertain:["Minute-by-minute chronology of the cliff climb."],roster:["garand"],banned:["m1a1","mrap"],towns:[],facts:[{text:"Pointe du Hoc was the 2nd Ranger Battalion’s D-Day mission. The guns were not in the pits.",source:"Ranger association note and the Omaha narrative’s ranger section"}],gear:"Ranger companies, rifles, no armor in the first climb."},{id:"ramadi",era:"gwot",year:2006,month:6,day:14,title:"Ramadi",place:"Ramadi, Al Anbar",lat:33.425,lon:43.3,theater:"Iraq",player:"usa",enemy:"insurgent",briefing:"Ready First is told to take Ramadi back and not make it another Fallujah. The method is combat outposts: clear, hold, build. 1-37 Armor is Task Force Bandit. A SEAL task unit is in the city. The people have leaders, and Al-Qaeda has been coercing them.",objective:"Plant two outposts and raise the neighborhood’s opinion of you above the armed group’s. Do not raze the blocks you mean to hold.",advice:[{id:"not-fallujah",at:3,speaker:"Brigade staff, fictional, from the published plan",text:"Do not storm the city in one blow. Take a block, leave a post, and stay. The published guidance was to take Ramadi without making another Fallujah.",source:"macfarland"},{id:"own",at:16,speaker:"Fictional task-unit commander",text:"If the squad fails, you own it. Do not pass the failure down to them and do not invent a story for the report. This is an original line in that spirit, not a quotation from a living officer.",source:"macfarland",quoteFlag:"Tone only, after leadership writing by officers who served in this campaign. No sentence is copied from Extreme Ownership."},{id:"sheikh",at:30,speaker:"Civil affairs, fictional",text:"Ask the elder what he needs, then do it where he can see it. If you shell his street, he will not become your ally just because the other side is worse. He may fight the worse side and still buy rifles from you.",source:"macfarland-coin"}],really:["1st BCT, 1st Armored Division, under Col. Sean MacFarland, relieved 2nd Brigade, 28th Infantry Division, in June 2006 and pushed outposts into the city.","The Army article names Task Force Bandit as 1-37 Armor and describes a rotating main effort to ring the city with outposts.","A SEAL detachment worked with the brigade. A family organization’s note says Task Unit Bruiser and 1-37 opened COP Falcon. That note is not an official history.","Sunni sheikhs in Anbar turned against Al-Qaeda in this period. Sheikh Abdul Sattar Abu Risha is the name most often given. He is not a character in this mission. The elder on the map is fictional.","Marc Lee, Michael Monsoor, and Chris Kyle are not characters. Monsoor’s Medal of Honor was for Ramadi later in 2006. This mission does not reenact their deaths."],sources:["macfarland","macfarland-coin","lee-memorial"],uncertain:["Which COP was built on which day. Secondary maps name Iron, Spear, and Falcon. The Army article confirms the method and 1-37’s role.","Jocko Willink is a living person and is not depicted. The task-unit commander on the radio is fictional.","M1A1 versus M1A2 in this brigade was not re-checked."],roster:["m4-carbine","saw","mk12","m1114","m1a1","bradley"],banned:["mrap","reaper","multicam"],towns:[{name:"South Ramadi",kind:"town",title:"Tribal sheikh"},{name:"Canal farm",kind:"farm",title:"Farmer"}],facts:[{text:"Ready First’s published method in Ramadi was clear, hold, build from combat outposts, not a second Fallujah.",source:"MacFarland, Military Review"},{text:"1-37 Armor is named as Task Force Bandit in that account.",source:"MacFarland, Military Review"}],gear:"2006: M4s, SAW, Mk 12, M1114, Abrams, Bradley. No MRAP program fleet. No Reaper. Army ACU is the uniform note. SEALs’ kit varied and is not drawn as a specific living man’s gear."},{id:"fallujah",era:"gwot",year:2004,month:11,day:8,title:"Al-Fajr",place:"Fallujah",lat:33.35,lon:43.78,theater:"Iraq",player:"usa",enemy:"insurgent",briefing:"Operation Phantom Fury was renamed al-Fajr. RCT-1 and RCT-7 clear a city the armed groups have held since the spring. The Marine command wrote that they were thinking about the day after the assault before they crossed the line of departure.",objective:"Clear the western blocks, then hold them. A ruined city with no post does not count as a win.",advice:[{id:"phase4",at:5,speaker:"Division staff, fictional",text:"The assault is not the end of the order. Leave a post and a way to feed it, or the people who fled come back to an empty city and the fighters return with them.",source:"anbar-mcup"}],really:["Al-Fajr / Phantom Fury began in November 2004 under I MEF. RCT-1 and RCT-7 were the Marine regimental combat teams. Army battalions fought inside the city as well.","The MCU volume quotes Lt. Gen. Sattler that they were oriented on the aftermath before the attack."],sources:["anbar-mcup"],uncertain:["Company-level order of battle was not copied from a task organization annex."],roster:["m16a4","saw","m1114","m1a1"],banned:["mrap","reaper","ucp"],towns:[{name:"Jolan edge",kind:"town",title:"Neighborhood elder"}],facts:[{text:"The November 2004 assault was Phantom Fury, renamed al-Fajr. RCT-1 and RCT-7 led the Marine side.",source:"Marine Corps University Press, Al-Anbar Awakening, Vol. I"}],gear:"Late 2004 Marines: M16A4, desert MARPAT as the usual uniform note. No MRAPs."},{id:"thunder",era:"gwot",year:2003,month:4,day:7,title:"Thunder Run",place:"Highway 8 into Baghdad",lat:33.3,lon:44.38,theater:"Iraq",player:"usa",enemy:"iraq",briefing:"2nd Brigade, 3rd Infantry Division, attacks into the city on 7 April. TF 1-64 Armor leads. TF 4-64 Armor follows to the palace objectives. TF 3-15 Infantry holds the highway junctions. A stopped column gets swarmed.",objective:"Reach the center and stay. The supply column has to arrive or you cannot remain.",advice:[{id:"move",at:4,speaker:"Brigade staff, from the published scheme",text:"Do not halt on the highway. Lead vehicles pass targets to the trail. The junctions have to stay open behind you or the stay in the city is a bluff.",source:"onpoint"},{id:"stay",at:40,speaker:"Inspired by the brigade commander",text:"If fuel and ammunition arrive, stay the night. Leaving after one pass teaches them the city is still theirs.",source:"perkins"}],really:["On Point describes the 7 April mission: seize Objective DIANE, with TF 1-64 Armor leading and TF 4-64 Armor on the palace objectives.","Perkins told FRONTLINE he stayed when resupply arrived."],sources:["onpoint","perkins","westpoint-oif"],uncertain:["This scenario uses M1A1s. It does not claim an A2."],roster:["m1a1","bradley","m1114","m4-carbine"],banned:["mrap","stryker","reaper","m1a2","multicam"],towns:[{name:"Outer district",kind:"town",title:"Foreman"}],facts:[{text:"The 7 April 2003 run was 2nd Brigade, 3rd Infantry Division, up Highway 8. The published point was to keep moving.",source:"On Point, chapter 6"}],gear:"April 2003: DCU, M1A1, Bradley, M1114. No MRAP, no Stryker in this brigade, no Reaper, no UCP."},{id:"nasiriyah",era:"gwot",year:2003,month:3,day:23,title:"Nasiriyah",place:"An Nasiriyah bridges",lat:31.04,lon:46.26,theater:"Iraq",player:"usa",enemy:"iraq",briefing:"Task Force Tarawa has the bridges. 3rd Infantry Division handed off the Highway 1 bridge. The city punishes a column that stops in the street.",objective:"Hold both bridgeheads. Do not park the trains in the avenue.",advice:[{id:"bridges",at:3,speaker:"Staff",text:"The bridges are the objective, because the force behind you has to cross. Fight for the banks, not for every block on the first day.",source:"westpoint-oif"}],really:["The West Point campaign text says Task Force Tarawa attacked into An Nasiriyah and seized additional bridges after taking over the Highway 1 bridge on 23 March 2003.","The 507th Maintenance Company ambush is part of the public story of that day. This build did not re-read the Army’s official account of that ambush, and it is not played as a spectacle."],sources:["westpoint-oif"],uncertain:["507th narrative details."],roster:["m16a4","m1114","m1a1"],banned:["mrap","reaper","stryker","m1a2"],towns:[{name:"East bank",kind:"town",title:"Mayor"}],facts:[{text:"Task Force Tarawa’s Nasiriyah fight on 23 March 2003 was about the bridges.",source:"USMA, Operation Iraqi Freedom text"}],gear:"March 2003 Marine and Army mix. No MRAP."},{id:"redwings",era:"gwot",year:2005,month:6,day:28,title:"Red Wings",place:"Kunar valleys",lat:34.95,lon:70.8,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"A small reconnaissance team is on a ridge. If it is seen, the mission becomes recovery. A helicopter in a narrow valley is exposed. This is not a retelling of any named living person.",objective:"Hide, watch, and if compromised get the team out without flying the recovery aircraft into the valley floor.",advice:[{id:"compromise",at:8,speaker:"Fictional SOF lead",text:"If the goatherds have seen you, assume the ridge is no longer a hide. Call early. Do not orbit a helicopter in the cleft.",source:"redwings-public",quoteFlag:"The June 2005 outcome — a compromised reconnaissance and a lost recovery helicopter — is public. The Murphy Medal of Honor citation was not re-opened this session. No one who lived through it is a character."}],really:["Operation Red Wings, late June 2005, in Kunar, ended with a destroyed reconnaissance element and a recovery helicopter shot down. Nineteen Americans were killed. The game does not depict those deaths.","Coordinates of the specific spur are approximate."],sources:["macfarland"],uncertain:["Exact grid.","Callsign of the helicopter.","Medal of Honor citation text not re-read here."],roster:["m4-carbine","mk12","m14ebr"],banned:["mrap","m1a2","stryker","reaper"],towns:[{name:"Valley hamlet",kind:"village",title:"Elder"}],facts:[{text:"Red Wings was a June 2005 reconnaissance in Kunar that became a recovery after the team was compromised.",source:"Public Navy and press record; citation text not re-opened here"}],gear:"2005 SOF: M4, Mk 12, M14 EBR. No MRAP. Uniform is deliberately generic, not a living person’s kit."},{id:"marjah",era:"gwot",year:2010,month:2,day:13,title:"Moshtarak",place:"Marjah, Helmand",lat:31.52,lon:64.12,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"Operation Moshtarak, early 2010. Marines and Afghan forces go into Marjah. The clear is the easy sentence in the order. The hold, and whether the local leaders trust you, is the campaign.",objective:"Clear the bazaar blocks and keep the elder from turning the militia on you.",advice:[{id:"hold",at:6,speaker:"Regimental staff, fictional",text:"Do not measure the day by how fast the blocks fall. Leave a post, a route the convoys can survive, and a leader you have not lied to.",source:"macfarland",quoteFlag:"“Government in a box” was a public phrase from Gen. Stanley McChrystal in press at the time. It is not copied here as an order."}],really:["Moshtarak’s first phase, early 2010, was a Marine-led push into Marjah. Exact battalion task organization was not copied from a regimental order in this session."],sources:["macfarland"],uncertain:["Battalion list.","Map coordinates are a town centroid, not a surveyed line of departure."],roster:["m16a4","saw","mrap","m1114"],banned:[],towns:[{name:"Marjah bazaar",kind:"town",title:"Elder"}],facts:[{text:"Moshtarak Phase I, early 2010, was the Marine-led operation to retake Marjah.",source:"Public ISAF record; battalion list flagged"}],gear:"2010: desert MARPAT for Marines, M16A4, MRAPs exist. Multicam is not the Marine uniform."},{id:"sangin",era:"gwot",year:2010,month:10,day:1,title:"Sangin",place:"Sangin, Helmand",lat:32.07,lon:64.83,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"Sangin was a British fight before 3rd Battalion, 5th Marines took the district in 2010. The roads are the danger. This scenario is the later Marine period and says so.",objective:"Keep the route open with engineers and do not empty the villages to do it.",advice:[{id:"route",at:5,speaker:"Company commander, fictional",text:"The convoy is the target. Dismount, clear the road, and do not punish the farm beside it for a device you have not seen.",source:"macfarland",quoteFlag:"3/5’s 2010 Sangin tour and the earlier British tours are public. The handover date and the British unit list were not re-checked against a regimental war diary here."}],really:["British units fought in Sangin for years. 3/5 Marines fought there in 2010 and took heavy losses. The game does not depict those losses as scenes."],sources:["macfarland"],uncertain:["Handover date.","Which British commando battalion was in the district in a given month."],roster:["m16a4","saw","mrap"],banned:["reaper"],towns:[{name:"Sangin lane",kind:"village",title:"Elder"}],facts:[{text:"Sangin was held by British forces and later by 3/5 Marines in 2010. The route was the fight.",source:"Public USMC and British accounts; diary not re-read here"}],gear:"2010 Marines, MRAPs, route clearance. British MTP is noted as a 2010-era uniform and not drawn as a specific regiment’s issue."},{id:"torabora",era:"gwot",year:2001,month:12,day:12,title:"Tora Bora",place:"Spin Ghar",lat:34.12,lon:70.13,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"December 2001. A small CIA and SOF element with Afghan allies and aircraft is in the mountains. Air on the caves does not close a pass.",objective:"Watch the eastern exits. Bombardment without a post on the pass is a failed order.",advice:[{id:"pass",at:4,speaker:"Fictional agency officer",text:"Put someone on the pass. Aircraft cannot sit on a goat trail at night. If the exit is empty, the people in the caves leave.",source:"open-meteo",quoteFlag:"The failure to seal the routes toward Pakistan is the standard judgment. This build did not re-read the CIA history or the Senate study. No living officer is depicted."}],really:["Tora Bora was fought in December 2001 with CIA, Special Forces, Afghan allies, and air power. The al-Qaeda leadership escaped the cordon. Numbers and which hour anyone was in which cave are uncertain."],sources:["open-meteo"],uncertain:["Cave grids.","Which allied commander held which spur.","No primary study was re-read this session."],roster:["m4-carbine","predator","apache"],banned:["mrap","stryker","m1a1","reaper","ucp","m1114"],towns:[{name:"Valley camp",kind:"village",title:"Elder"}],facts:[{text:"Tora Bora, December 2001, was a CIA and SOF fight with Afghan allies and air. The passes were not sealed.",source:"Standard public histories; primary study not re-read this session"}],gear:"2001: BDUs, M4s, Predator, Apache. No MRAP, no UCP, no Stryker, no Abrams in this valley fight."}];function oa(n){return Tv.find(e=>e.id===n)}function Av(n){return n.roster.map(e=>Li(e)).filter(e=>!!e)}function Rv(n,e){const t=[{text:"Surfaces and gaps: put strength against weakness, and do not grind the front they prepared.",source:"MCDP 1, Warfighting"},{text:"A squad in contact that cannot see should not sprint. Bound, or break contact.",source:"MCRP 3-10A.4, Marine Rifle Squad"},{text:"Weather data on the card is from Open-Meteo. The license is CC BY 4.0.",source:"open-meteo.com/en/license"}],i=n?.facts??[];return e==="gwot"&&i.push({text:"In Ramadi the published method was an outpost you stay in, not a city cleared and left.",source:"MacFarland, Military Review"}),[...i,...t]}const Cv=2,gh=7,_h=new Map;function pi(n){const e=_h.get(n.id);if(e)return e;const t=zu(n);return _h.set(n.id,t),t}function en(n,e,t){const i=Kt(Math.floor(e),0,n.w-1),r=Kt(Math.floor(t),0,n.h-1),s=Math.min(n.w-1,i+1),a=Math.min(n.h-1,r+1),o=s===i?0:Kt(e-i,0,1),l=a===r?0:Kt(t-r,0,1),c=n.heights[r*n.w+i]??0,h=n.heights[r*n.w+s]??0,u=n.heights[a*n.w+i]??0,d=n.heights[a*n.w+s]??0;return(c*(1-o)+h*o)*(1-l)+(u*(1-o)+d*o)*l}function ya(n,e,t,i=.45){return{x:Kt(e,i,n.w-i),y:Kt(t,i,n.h-i)}}function vh(n,e,t){const i=Kt(Math.round(e),0,n.w-1),r=Kt(Math.round(t),0,n.h-1);return n.tiles[r*n.w+i]??0}function eo(n,e,t){const i=Kt(Math.round(e),0,n.w-1),r=Kt(Math.round(t),0,n.h-1);return n.heights[r*n.w+i]??0}function Kr(n,e,t,i,r,s,a=[]){if(i<0||r<0||i>=n.w||r>=n.h)return!1;if(s==="air")return!0;const o=vh(n,i,r);if(o===Cv&&s!=="amphib"||s==="defender"&&eo(n,i,r)<.7||Pv(a,i,r,s))return!1;const l=eo(n,i,r)-eo(n,e,t);return(vh(n,e,t)===gh||o===gh)&&l<.9?!0:!(l>.22||e!==i&&t!==r&&(!Kr(n,e,t,i,t,s,a)||!Kr(n,e,t,e,r,s,a)))}function Pv(n,e,t,i){if(i==="engineer"||i==="vehicle"||i==="amphib"||i==="air")return!1;for(const r of n)if(r.alive&&Math.hypot(r.x-e,r.y-t)<=r.r)return!0;return!1}function Lv(n,e,t,i,r,s,a=[]){const o=Math.hypot(i-e,r-t),l=Math.max(1,Math.ceil(o/.45));let c=Math.round(e),h=Math.round(t);for(let u=1;u<=l;u++){const d=u/l,f=e+(i-e)*d,g=t+(r-t)*d,M=Math.round(f),m=Math.round(g);if(!(M===c&&m===h)){if(!Kr(n,c,h,M,m,s,a))return!1;c=M,h=m}}return!0}function Gu(n,e,t,i,r){const s=Math.hypot(i-e,r-t),a=Math.max(2,Math.ceil(s*2)),o=en(n,e,t)+1.25,l=en(n,i,r)+.85;for(let c=1;c<a;c++){const h=c/a,u=e+(i-e)*h,d=t+(r-t)*h,f=en(n,u,d),g=o+(l-o)*h;if(f>g+.2)return!1}return!0}function Hu(n,e,t,i,r,s,a=[]){const o={x:Kt(Math.round(e),0,n.w-1),y:Kt(Math.round(t),0,n.h-1)},l=Nv(n,i,r,s,a)??{x:Kt(Math.round(i),0,n.w-1),y:Kt(Math.round(r),0,n.h-1)};if(o.x===l.x&&o.y===l.y)return[];const c=n.w,h=(v,b)=>b*c+v,u=[h(o.x,o.y)],d=new Map,f=new Map([[h(o.x,o.y),0]]),g=new Map([[h(o.x,o.y),Math.hypot(l.x-o.x,l.y-o.y)]]),M=new Set,m=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];let p=0;for(;u.length&&p++<12e3;){u.sort((R,A)=>(g.get(R)??1e9)-(g.get(A)??1e9));const v=u.shift();if(M.has(v))continue;if(v===h(l.x,l.y))return Iv(d,v,c,e,t);M.add(v);const b=v%c,S=(v-b)/c;for(const[R,A]of m){const _=b+R,x=S+A;if(!Kr(n,b,S,_,x,s,a))continue;const T=h(_,x);if(M.has(T))continue;const E=R!==0&&A!==0?1.414:1,P=(f.get(v)??1e9)+E;P>=(f.get(T)??1e9)||(d.set(T,v),f.set(T,P),g.set(T,P+Math.hypot(l.x-_,l.y-x)),u.push(T))}}return[]}function Nv(n,e,t,i,r){const s=Kt(Math.round(e),0,n.w-1),a=Kt(Math.round(t),0,n.h-1);if(xh(n,s,a,i,r))return{x:s,y:a};for(let o=1;o<=8;o++)for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;const h=s+c,u=a+l;if(xh(n,h,u,i,r))return{x:h,y:u}}return null}function xh(n,e,t,i,r){return e<0||t<0||e>=n.w||t>=n.h?!1:Kr(n,e,t,e,t,i,r)}function Iv(n,e,t,i,r){const s=[];let a=e;const o=new Set;for(;a!=null&&!o.has(a);){o.add(a);const l=a%t,c=(a-l)/t;s.push({x:l,y:c}),a=n.get(a)}return s.reverse(),s.length&&Math.hypot(s[0].x-i,s[0].y-r)<.6&&s.shift(),s}function Kt(n,e,t){return Math.max(e,Math.min(t,n))}function Fr(n,e){let t=e-n;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function zs(n,e,t,i){const r=Fr(n,e),s=Math.max(0,t)*i;return Math.abs(r)<=s?e:n+Math.sign(r)*s}const Vu="always-faithful-settings",to=()=>({music:.7,voice:.85,sfx:.6,subtitles:!0,graphics:"medium",graphicsAuto:!0,leftHanded:!1,cameraSpeed:1,uiScale:1,colorblind:!1,advisor:"normal",advisorId:"intel",llmEnabled:!1,llmBase:"https://api.openai.com/v1",llmModel:"gpt-4o-mini",llmKey:"",ttsEnabled:!1,ttsBase:"https://api.openai.com/v1",ttsModel:"gpt-4o-mini-tts",ttsKey:"",memorial:!0,master:1,ambient:.7,ruleset:"historical",panSens:1,zoomSens:1,twistSens:1,stickSens:1,invertPan:!1,invertZoom:!1,invertTwist:!1,requests:{naval:"ask",smoke:"ask",medic:"ask",ammo:"ask",reinforcements:"ask",fallback:"ask",assault:"ask"}});function oi(){try{const n=localStorage.getItem(Vu);if(!n)return to();const e=JSON.parse(n),t=to();return{...t,...e,requests:{...t.requests,...e.requests??{}}}}catch{return to()}}function Mh(n){localStorage.setItem(Vu,JSON.stringify(n))}function Dv(){const n=navigator.hardwareConcurrency||4,e=navigator.deviceMemory??4,t=window.matchMedia?.("(pointer: coarse)").matches??!1;return t&&(n<=4||e<=3)?"low":t?"medium":n>=8&&e>=8?"ultra":n>=6?"high":"medium"}function Uv(n,e){return e?Dv():n==="battery"||n==="low"?"low":n==="high"?"high":n==="ultra"?"ultra":"medium"}function Fv(n){const e=Math.min(window.devicePixelRatio||1,n==="ultra"?2:n==="high"?1.5:n==="medium"?1.25:1);return n==="low"?{tier:n,pixelRatio:1,shadows:512,bloom:!1,ssao:!1,vignette:!1,particles:80,env:!0}:n==="medium"?{tier:n,pixelRatio:e,shadows:1024,bloom:!1,ssao:!1,vignette:!0,particles:160,env:!0}:n==="high"?{tier:n,pixelRatio:e,shadows:1024,bloom:!0,ssao:!1,vignette:!0,particles:260,env:!0}:{tier:n,pixelRatio:e,shadows:2048,bloom:!0,ssao:!0,vignette:!0,particles:400,env:!0}}function Ov(n,e){return n.wrapS=n.wrapT=hi,n.colorSpace=e?vt:Cn,n.needsUpdate=!0,n}function kv(n){for(const e of Object.keys(n))Ov(n[e],e.endsWith("D"))}function Bv(n){const e=new je({color:16777215,roughness:1,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.uSandD={value:n.sandD},t.uniforms.uSandN={value:n.sandN},t.uniforms.uSandR={value:n.sandR},t.uniforms.uSandA={value:n.sandA},t.uniforms.uShD={value:n.shingleD},t.uniforms.uShN={value:n.shingleN},t.uniforms.uShR={value:n.shingleR},t.uniforms.uShA={value:n.shingleA},t.uniforms.uGrD={value:n.grassD},t.uniforms.uGrN={value:n.grassN},t.uniforms.uGrR={value:n.grassR},t.uniforms.uGrA={value:n.grassA},t.uniforms.uRkD={value:n.rockD},t.uniforms.uRkN={value:n.rockN},t.uniforms.uRkR={value:n.rockR},t.uniforms.uRkA={value:n.rockA},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 splat;
        varying vec4 vSplat;
        varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vSplat = splat;
        vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uSandD, uSandN, uSandR, uSandA;
        uniform sampler2D uShD, uShN, uShR, uShA;
        uniform sampler2D uGrD, uGrN, uGrR, uGrA;
        uniform sampler2D uRkD, uRkN, uRkR, uRkA;
        varying vec4 vSplat;
        varying vec3 vWP;`).replace("#include <color_fragment>",`{
          vec2 uv = vWP.xz * 0.38;
          float ws = vSplat.x, wh = vSplat.y, wg = vSplat.z, wr = vSplat.w;
          float sumw = ws + wh + wg + wr + 0.0001;
          vec3 alb = (
            texture2D(uSandD, uv).rgb * ws +
            texture2D(uShD, uv * 1.3).rgb * wh +
            texture2D(uGrD, uv * 0.85).rgb * wg +
            texture2D(uRkD, uv * 0.7).rgb * wr
          ) / sumw;
          alb *= mix(vec3(1.0), vec3(0.42, 0.5, 0.28), clamp(wg, 0.0, 1.0));
          alb *= mix(vec3(1.0), vec3(0.5, 0.46, 0.4), clamp(wr, 0.0, 1.0));
          diffuseColor.rgb *= alb;
        }`).replace("#include <roughnessmap_fragment>",`vec2 uvR = vWP.xz * 0.38;
          float wsR = vSplat.x, whR = vSplat.y, wgR = vSplat.z, wrR = vSplat.w;
          float sumR = wsR + whR + wgR + wrR + 0.0001;
          float rg = (
            texture2D(uSandR, uvR).g * wsR +
            texture2D(uShR, uvR * 1.3).g * whR +
            texture2D(uGrR, uvR * 0.85).g * wgR +
            texture2D(uRkR, uvR * 0.7).g * wrR
          ) / sumR;
          float roughnessFactor = clamp(rg, 0.35, 1.0);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        {
          vec2 uv = vWP.xz * 0.38;
          float ws = vSplat.x, wh = vSplat.y, wg = vSplat.z, wr = vSplat.w;
          float sumw = ws + wh + wg + wr + 0.0001;
          vec3 n = (
            (texture2D(uSandN, uv).xyz * 2.0 - 1.0) * ws +
            (texture2D(uShN, uv * 1.3).xyz * 2.0 - 1.0) * wh +
            (texture2D(uGrN, uv * 0.85).xyz * 2.0 - 1.0) * wg +
            (texture2D(uRkN, uv * 0.7).xyz * 2.0 - 1.0) * wr
          ) / sumw;
          vec2 det = vWP.xz * 1.7;
          vec3 detail = texture2D(uRkN, det).xyz * 2.0 - 1.0;
          n = normalize(n + detail * 0.35);
          normal = normalize(vec3(normal.x + n.x * 0.55, normal.y, normal.z + n.y * 0.55));
        }`).replace("#include <aomap_fragment>",`{
          vec2 uv = vWP.xz * 0.38;
          float ws = vSplat.x, wh = vSplat.y, wg = vSplat.z, wr = vSplat.w;
          float sumw = ws + wh + wg + wr + 0.0001;
          float ao = (
            texture2D(uSandA, uv).r * ws +
            texture2D(uShA, uv * 1.3).r * wh +
            texture2D(uGrA, uv * 0.85).r * wg +
            texture2D(uRkA, uv * 0.7).r * wr
          ) / sumw;
          reflectedLight.indirectDiffuse *= mix(0.55, 1.0, ao);
        }`)},e.customProgramCacheKey=()=>"af-splat-v2",e}function Wu(n,e,t=3.4){const i=new ut,r=new je({color:4861980,roughness:.82}),s=new je({color:11569733,metalness:.72,roughness:.32}),a=new je({color:14996400,roughness:.95}),o=new je({color:2763824,metalness:.45,roughness:.55}),l=new je({color:4015668,roughness:.9}),c=new je({color:9075288,roughness:.95}),h=new je({color:1709586,roughness:.92}),u=n*2+t*2,d=e*2+t*2,f=7,g=new re(new Oe(u,.2,d),h);g.position.y=-1.3,i.add(g);const M=(Ne,Se,Ke,Ye,qe,Ge)=>{const xt=new re(new Oe(Ne,Se,Ke),h);xt.position.set(Ye,qe,Ge),i.add(xt)};M(u,f,.4,0,f/2-1.2,-d/2),M(u,f,.4,0,f/2-1.2,d/2),M(.4,f,d,-u/2,f/2-1.2,0),M(.4,f,d,u/2,f/2-1.2,0);const m=(Ne,Se,Ke,Ye)=>{const qe=new re(new Oe(Ne,.08,Se),s);qe.position.set(Ke,.06,Ye),i.add(qe)};m(n*2+.4,.12,0,-e),m(n*2+.4,.12,0,e),m(.12,e*2,-n,0),m(.12,e*2,n,0);const p=new re(new wn(1.1,.8),a);p.rotation.x=-Math.PI/2,p.position.set(n-.7,.02,e-.55),p.rotation.z=.2,i.add(p);const v=p.clone();v.position.set(-n+.75,.02,-e+.6),v.rotation.z=-.4,i.add(v);const b=new re(new Ut(.16,.14,.28,8),o);b.position.set(n-.45,.16,-e+.5),i.add(b);const S=new ut,R=new re(new Oe(.55,.16,.34),o),A=new re(new Oe(.42,.08,.1),s);A.position.y=.14,S.add(R,A),S.position.set(-n+.55,.1,e-.5),i.add(S);const _=new ut;_.add(new re(new Oe(.7,.38,.4),o));const x=new re(new Bt(.07,8,6),new mt({color:8257434}));x.position.set(.18,.08,.18),_.add(x),_.position.set(n-.9,.22,e-.85),i.add(_);const T=new ut,E=new re(new Ut(.06,.06,.28,6),o);E.rotation.z=Math.PI/2;const P=E.clone();P.position.z=.16,T.add(E,P),T.position.set(-n+1.05,.16,-e+.45),i.add(T);const N=new re(new Oe(.28,.06,.1),o);N.position.set(-n+.4,.05,e-.35),N.rotation.y=.6,i.add(N);const U=new re(new Bt(.22,8,6,0,Math.PI*2,0,Math.PI/2),l);U.position.set(-n+.55,.12,e-.85),i.add(U);const L=new re(new Ut(.14,.12,.06,8),o);L.position.set(n-.35,.05,e-.28),i.add(L);const z=Gv(),G=(Ne,Se,Ke,Ye)=>{const qe=new re(new wn(2.2,1.4),new je({map:z,roughness:.95}));qe.position.set(Ne,Se,Ke),qe.rotation.y=Ye,i.add(qe)};G(0,2.4,-d/2+.3,0),G(-u/2+.3,2.2,0,Math.PI/2);const k=new re(new Oe(1.6,2.2,.7),r);k.position.set(u/2-1.4,.2,-d/2+1.6),i.add(k);const te=k.clone();te.position.z=-d/2+3.4,i.add(te);const H=new ut;H.add(new re(new Ut(.45,.45,.08,12),s));const K=new re(new Fi(.36,16),a);K.position.y=.05,K.rotation.x=-Math.PI/2,H.add(K);const F=new re(new Oe(.04,.02,.28),o);F.position.set(0,.08,.08),F.name="minute";const $=new re(new Oe(.05,.02,.18),o);$.position.set(0,.09,.04),$.name="hour",H.add(F,$),H.position.set(u/2-.5,3.2,0),H.rotation.z=Math.PI/2,i.add(H);const ne=zv(c);ne.position.set(0,.4,d/2-.6),i.add(ne);const q=new re(new wn(3.2,1.6),new mt({color:1845296}));q.position.set(0,2.6,d/2-.25),i.add(q);const se=[],xe=[];for(const Ne of[-n*.6,n*.55]){const Se=new ut,Ke=new re(new ga(.45,.4,8,1,!0),new je({color:2235414,side:kt,metalness:.3,roughness:.6}));Ke.position.y=-.2;const Ye=new re(new Bt(.08,8,6),new mt({color:16765600})),qe=new re(new Ut(.015,.015,1.2,4),o);qe.position.y=.5,Se.add(Ke,Ye,qe),Se.position.set(Ne,4.6,0);const Ge=new Fl(16758122,6,16,2);Ge.castShadow=!1,Se.add(Ge),se.push(Se),xe.push(Ge),i.add(Se)}const be=[],ue=new je({color:2896440,roughness:.9});for(let Ne=0;Ne<3;Ne++){const Se=new ut,Ke=new re(new Yr(.22,.7,2,6),ue);Ke.position.y=1.05;const Ye=new re(new Bt(.16,6,5),ue);Ye.position.y=1.65,Se.add(Ke,Ye),Se.position.set(-n-.15+Ne*.7,0,e+Math.min(1.1,t*.45)),Se.userData.base=Se.position.clone(),be.push(Se),i.add(Se)}const Ce=new ut,st=new mt({color:13157048,transparent:!0,opacity:.28,depthWrite:!1}),Ie=[];for(let Ne=0;Ne<5;Ne++){const Se=new re(new Bt(.08,6,5),st);Se.position.set(0,Ne*.12,0),Ie.push(Se),Ce.add(Se)}return Ce.position.copy(L.position),Ce.position.y+=.1,i.add(Ce),{root:i,update:Ne=>{se.forEach((qe,Ge)=>{qe.rotation.z=Math.sin(Ne*.6+Ge)*.04,xe[Ge].intensity=5.5+Math.sin(Ne*9+Ge*2)*.35});const Se=x.material;Se.color.setScalar(0),Se.color.setHex(Math.sin(Ne*6)*.5+.5>.2?9306010:1718818);const Ke=H.getObjectByName("minute"),Ye=H.getObjectByName("hour");Ke&&(Ke.rotation.y=Ne*.4),Ye&&(Ye.rotation.y=Ne*.03),Ie.forEach((qe,Ge)=>{const xt=(Ne*.25+Ge*.2)%1*.7;qe.position.y=xt,qe.scale.setScalar(.6+xt)}),be.forEach((qe,Ge)=>{const xt=qe.userData.base;qe.position.x=xt.x+Math.sin(Ne*.35+Ge)*.45,qe.rotation.y=Math.sin(Ne*.35+Ge)*.4})}}}function zv(n){const e=new Bt(.18,6,5),t=new Si(e,n,18),i=new yt;for(let r=0;r<18;r++)i.position.set(r%9*.32-1.3,Math.floor(r/9)*.28,0),i.scale.set(1.3,.7,1),i.updateMatrix(),t.setMatrixAt(r,i.matrix);return t}function Gv(){const n=document.createElement("canvas");n.width=256,n.height=160;const e=n.getContext("2d");e.fillStyle="#d7c49a",e.fillRect(0,0,256,160),e.strokeStyle="rgba(80,60,30,0.35)",e.strokeRect(8,8,240,144),e.beginPath(),e.moveTo(20,120),e.bezierCurveTo(80,40,140,130,230,50),e.stroke(),e.fillStyle="#5c4630",e.font="16px Palatino, Georgia, serif",e.fillText("SECTOR",16,28);const t=new hr(n);return t.colorSpace=vt,t}function Hv(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},a={},o=n[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const g in u.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;s[g]===void 0&&(s[g]=[]),s[g].push(u.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const g in u.morphAttributes){if(!r.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),f++}if(f!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in s){const u=yh(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let M=0;M<a[h].length;++M)f.push(a[h][M][d]);const g=yh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function yh(n){let e,t,i,r=-1,s=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}const a=new e(s),o=new tn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const M=h.getComponent(d,g);o.setComponent(d+u,g,M)}}else a.set(h.array,l);l+=h.count*t}return r!==void 0&&(o.gpuType=r),o}const Sh=Math.PI/2,wh=-Math.PI/2,bh=Math.PI,Eh=56/2*(Math.PI/180),Gs=60/2*(Math.PI/180);function Tn(n,e,t,i){return Math.atan2(t-n,i-e)}const Sa=[{wn:"WN 72",name:"WN 72 88mm",x:13.2,y:23.4,piece:"flak88",arcs:[{center:Sh,half:Eh}],reach:34,form:"casemate",wing:!0,mark:!0},{wn:"WN 72",name:"WN 72 50mm",x:11.6,y:24.6,piece:"pak50",arcs:[{center:Sh,half:.45},{center:wh,half:.45}],reach:14,form:"casemate",wing:!0,mark:!0},{wn:"WN 71",name:"WN 71 mortar",x:19,y:38,piece:"mortar81",arcs:[{center:Tn(19,38,16,20),half:.95}],reach:16,form:"pit",wing:!1,mark:!1},{wn:"WN 71",name:"WN 71 MG",x:18.2,y:36.5,piece:"mg42",arcs:[{center:Tn(18.2,36.5,16,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 70",name:"WN 70 75mm",x:23,y:39,piece:"pak75",arcs:[{center:Tn(23,39,24,18),half:Gs}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 68",name:"WN 68 50mm",x:26,y:31,piece:"pak50",arcs:[{center:Tn(26,31,28,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 66",name:"WN 66 MG",x:31,y:30,piece:"mg42",arcs:[{center:Tn(31,30,28,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 65",name:"WN 65 75mm",x:39,y:31,piece:"pak75",arcs:[{center:Tn(39,31,42,20),half:Gs}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 64",name:"WN 64 mortar",x:45,y:38,piece:"mortar81",arcs:[{center:Tn(45,38,42,18),half:.95}],reach:16,form:"pit",wing:!1,mark:!1},{wn:"WN 62",name:"WN 62 75mm",x:50,y:36,piece:"pak75",arcs:[{center:Tn(50,36,46,18),half:Gs}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 62",name:"WN 62 MG",x:51.4,y:34.5,piece:"mg42",arcs:[{center:Tn(51.4,34.5,46,18),half:.95}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 61",name:"WN 61 88mm",x:57,y:23.4,piece:"flak88",arcs:[{center:wh,half:Eh}],reach:34,form:"casemate",wing:!0,mark:!0},{wn:"WN 60",name:"WN 60 75mm",x:67,y:39,piece:"pak75",arcs:[{center:Tn(67,39,64,18),half:Gs}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"Pointe du Hoc",name:"Pointe du Hoc",x:2.4,y:28,piece:null,arcs:[{center:bh,half:.6}],reach:0,form:"casemate",wing:!1,mark:!1},{wn:"Pointe du Hoc",name:"Pointe du Hoc",x:4.2,y:30,piece:null,arcs:[{center:bh,half:.6}],reach:0,form:"casemate",wing:!1,mark:!1}];function Vv(n,e,t,i,r){const s=Math.atan2(i-e,r-t);return n.some(a=>Math.abs(Fr(s,a.center))<=a.half+.03)}function Wv(n,e){if(n.some(r=>Math.abs(Fr(e,r.center))<=r.half))return e;let t=n[0]?.center??e,i=1/0;for(const r of n){const s=Fr(r.center,e),a=r.center+Math.max(-r.half,Math.min(r.half,s)),o=Math.abs(Fr(e,a));o<i&&(i=o,t=a)}return t}const Th=[16,28,42,54,64];function Xv(n,e){const t=new ut,i=new ut,r=new ut;r.name="detail";const s=[];t.add(i,r);const a=(F,$,ne,q)=>{s.push({x:ne,z:q,hide:()=>{v.position.set(0,-40,0),v.scale.set(.001,.001,.001),v.rotation.set(0,0,0),v.updateMatrix(),F.setMatrixAt($,v.matrix),F.instanceMatrix.needsUpdate=!0},scar:()=>{}})},o=e!=="low",l=new je({color:3814448,roughness:.7,metalness:.45}),c=new je({color:9143936,roughness:.88}),h=new je({color:6966834,roughness:.86}),u=new je({color:4870472,roughness:.62,metalness:.25}),d=new mt({color:2763306,transparent:!0,opacity:.45,depthWrite:!1}),f=(F,$)=>{const ne=Math.max(0,Math.min(n.w-1,Math.round(F))),q=Math.max(0,Math.min(n.h-1,Math.round($)));return n.heights[q*n.w+ne]??0},g=F=>Th.some($=>Math.abs(F-$)<2.2),M=Yv(),m=o?36:18,p=new Si(M,l,m),v=new yt;let b=0;for(let F=0;F<m;F++){const $=8+F*5%62;if(g($))continue;const ne=17+F%3;v.position.set($,f($,ne)+.25,ne),v.rotation.y=F,v.updateMatrix(),p.setMatrixAt(b,v.matrix),a(p,b,$,ne),b+=1}p.count=b,r.add(p);const S=new Si(new Oe(1.4,.7,.12),l,o?14:7);let R=0;for(let F=0;F<S.count;F++){const $=10+F*4.5;g($)||(v.position.set($,f($,19)+.35,19),v.rotation.set(0,.2,0),v.scale.set(1,1,1),v.updateMatrix(),S.setMatrixAt(R,v.matrix),a(S,R,$,19),R+=1)}S.count=R,r.add(S);const A=new Si(new Oe(.9,.12,.28),h,o?12:6);let _=0;for(let F=0;F<A.count;F++){const $=12+F*5;g($)||(v.position.set($,f($,20.5)+.2,20.5),v.rotation.set(-.7,.4,0),v.updateMatrix(),A.setMatrixAt(_,v.matrix),a(A,_,$,20.5),_+=1)}A.count=_,r.add(A),no(t,u,18,10),no(t,u,42,9.2),no(t,u,64,10.4);for(const F of[22,36,50,68])$v(t,u,F,14.2,f);const x=new Set;for(const F of Sa){const $=f(F.x,F.y);if(F.form==="casemate"){const ne=new re(new Oe(1.9,.75,1.2),c);ne.position.set(F.x,$+.38,F.y),ne.rotation.y=(F.arcs[0]?.center??0)-Math.PI/2,t.add(ne);const q=new re(new Oe(.16,.16,.55),l);if(q.position.set(.95,.05,0),ne.add(q),F.wing){const se=new re(new Oe(2.3,.95,.16),c);se.position.set(F.x,$+.5,F.y-.85),t.add(se)}F.mark&&qv(ne)}else{const ne=new re(new Ut(.38,.46,.28,8),c);ne.position.set(F.x,$+.12,F.y),r.add(ne)}x.has(F.wn)||(x.add(F.wn),zn(i,F.wn,F.x,$+1.7,F.y))}const T=[["CHARLIE",8],["DOG GREEN",14],["DOG WHITE",22],["DOG RED",30],["EASY GREEN",36],["EASY RED",46],["FOX GREEN",58],["FOX RED",68]];for(const[F,$]of T)zn(i,F,$,.8,18);const E=[["D-1 VIERVILLE",16],["D-3 LES MOULINS",28],["E-1 ST. LAURENT",42],["E-3 COLLEVILLE",54],["F-1",64]];for(const[F,$]of E)zn(i,F,$,f($,30)+1.2,30);zn(i,"VIERVILLE",16,f(16,47)+1.4,47),zn(i,"ST. LAURENT",42,f(42,47)+1.4,47),zn(i,"COLLEVILLE",54,f(54,47)+1.4,47),zn(i,"POINTE DU HOC",3,5.6,28);for(const F of[16,42,54])for(let $=0;$<4;$++){const ne=new re(new Oe(.9,.7+$%2*.3,.8),h),q=F-1.2+$*.8,se=46+$%2*.6;ne.position.set(q,f(F,46)+.4,se),t.add(ne),s.push({x:q,z:se,hide:()=>{ne.visible=!1},scar:xe=>{ne.scale.setScalar(xe==="heavy"?.65:.85),ne.rotation.z=xe==="heavy"?.15:.04}})}const P=new je({color:4016690,roughness:.9}),N=new Si(new Oe(2.2,.55,.28),P,o?24:10);let U=0;for(let F=0;F<3;F++)for(let $=0;$<10&&U<N.count;$++){const ne=8+$*6+F%2*2,q=43+F*1.6;Math.abs(ne-16)<3||Math.abs(ne-42)<3||Math.abs(ne-54)<3||(v.position.set(ne,f(ne,q)+.28,q),v.rotation.set(0,0,0),v.scale.set(1,1,1),v.updateMatrix(),N.setMatrixAt(U++,v.matrix))}N.count=Math.max(1,U),r.add(N);const L=new je({color:2893858,roughness:1}),z=new Si(new Oe(1.6,.18,.45),L,16);for(let F=0;F<16;F++){const $=10+F*4;v.position.set($,f($,40)+.08,40),v.rotation.set(0,0,0),v.scale.set(1,1,1),v.updateMatrix(),z.setMatrixAt(F,v.matrix)}r.add(z);for(const[F,$]of[[16,38],[54,38],[42,38],[28,38]]){const ne=new re(new Ut(.35,.4,.25,8),c);ne.position.set(F+1.2,f(F,$)+.12,$+.8),r.add(ne)}const G=new je({color:6972768,roughness:.5,metalness:.4});for(const F of Th){const $=new re(new Oe(1.6,.35,.08),G);$.position.set(F,f(F,23.2)+.25,23.2),r.add($)}const k=new je({color:10130572,roughness:.84}),te=new Si(new Oe(1.7,.38,.22),k,40);let H=0;for(let F=2;F<76&&H<te.count;F+=2)g(F)||(v.position.set(F,f(F,24)+.2,24),v.rotation.set(0,0,0),v.scale.set(1,1,1),v.updateMatrix(),te.setMatrixAt(H++,v.matrix));te.count=Math.max(1,H),te.instanceMatrix.needsUpdate=!0,t.add(te);const K=[];if(o){for(const F of[24,58]){const $=new re(new Oe(1.3,.4,.7),l);$.position.set(F,f(F,18)+.25,18),$.rotation.y=.5,$.rotation.z=.15,t.add($);const ne=new re(new Bt(.22,6,5),new mt({color:16738842}));ne.position.set(F,f(F,18)+.55,18),t.add(ne),K.push(ne);for(let q=0;q<3;q++){const se=new re(new Bt(.18,6,5),d);se.position.set(F,f(F,18)+.8+q*.25,18),se.userData.base=se.position.y,K.push(se),t.add(se)}}for(let F=0;F<10;F++){const $=12+F*6,ne=new re(new Fi(.55,8),new mt({color:3814444,transparent:!0,opacity:.65,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.set($,f($,21)+.05,21),r.add(ne)}}return zn(t,"MINES",22,.9,26),zn(t,"MINES",48,.9,26),{root:t,labels:i,bits:s,update:(F,$)=>{r.visible=$<64,K.forEach((ne,q)=>{const se=ne.userData.base||ne.position.y;ne.userData.base?ne.position.y=se+Math.sin(F*1.4+q)*.08:ne.scale.setScalar(.85+Math.sin(F*8+q)*.15)})}}}function qv(n){const e=new mt({color:16052714}),t=new mt({color:1710618}),i=new re(new Oe(.62,.04,.16),e),r=new re(new Oe(.16,.05,.62),e),s=new re(new Oe(.72,.02,.26),t),a=new re(new Oe(.26,.03,.72),t);i.position.y=.42,r.position.y=.42,s.position.y=.39,a.position.y=.39,n.add(s,a,i,r)}function Yv(){const n=new Oe(.85,.05,.05),e=n.clone();e.rotateZ(Math.PI/3);const t=n.clone();return t.rotateZ(-Math.PI/3),Hv([n,e,t])??n}function no(n,e,t,i){const r=new re(new Oe(4.6,.7,1.15),e);r.position.set(t,-.15,i);const s=new re(new Oe(.35,.5,.3),e);s.position.set(t-.4,.25,i),n.add(r,s)}function $v(n,e,t,i,r){const s=new re(new Oe(2.1,.4,.7),e);s.position.set(t,r(t,i)+.2,i),n.add(s)}function zn(n,e,t,i,r){const s=document.createElement("canvas");s.width=512,s.height=96;const a=s.getContext("2d");a.clearRect(0,0,512,96),a.fillStyle="rgba(20,16,12,0.55)",a.fillRect(8,18,496,60),a.fillStyle="#f0e6d0",a.font="600 36px Palatino, Georgia, serif",a.textAlign="center",a.fillText(e,256,60);const o=new hr(s);o.colorSpace=vt;const l=new Wr(new ar({map:o,transparent:!0,depthWrite:!1}));l.position.set(t,i,r),l.scale.set(e.length>10?7:4.5,1.15,1),n.add(l)}function io(n){return n.tier==="low"?{puffs:3,lights:1,tracers:8,debris:4}:n.tier==="medium"?{puffs:5,lights:2,tracers:16,debris:8}:n.tier==="high"?{puffs:6,lights:3,tracers:24,debris:10}:{puffs:7,lights:4,tracers:36,debris:14}}let br=null;function la(){if(br)return br;const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.45,"rgba(255,255,255,0.28)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),br=new hr(n),br.colorSpace=vt,br}function Kv(n,e){return n==="mg42"?10354538:n==="m1919"||n==="bar"?16730666:n==="flak88"||n==="gun75"||n==="gun50"||n==="sherman75"?16769704:e==="de"?14087592:16762218}function Zv(n,e){const t=new ut,i=n.role==="marker"?Math.max(3,e-1):e,r=new ar({map:la(),color:n.color,transparent:!0,depthWrite:!1,opacity:.55});for(let s=0;s<i;s++){const a=new Wr(r.clone());a.userData.ox=(s-i/2)*.35,a.userData.oz=s*3%5*.18,a.userData.phase=s*1.3,t.add(a)}return t.userData.role=n.role,t}function Jv(n,e,t){const i=Math.max(0,e.life/e.max),r=e.role==="marker";n.children.forEach((s,a)=>{const o=s,l=(1-i)*(r?1.4:2.8)+a*.22,c=(1-i)*(r?.4:1.1);o.position.set(o.userData.ox+c,l+Math.sin(t+o.userData.phase)*.12,o.userData.oz);const h=(r?.8:1.3)*e.r*(.65+a*.12);o.scale.setScalar(Math.max(.3,h));const u=o.material;u.opacity=i*(r?.72:.4),u.color.set(e.color)})}const Qv={red:12863290,violet:8212136,yellow:13809738,green:4099910,white:16052708};function jv(n){return Qv[n]??16052708}function ex(n,e,t){const i=new ut,r=jv(e),s=new re(new Bt(.12,8,6),new mt({color:r}));if(s.name="flame",i.add(s),n==="para"||n==="star"){const a=new re(new Fi(.45,10),new mt({color:14603974,side:kt}));a.position.y=.7,a.rotation.x=.4,a.name="chute",i.add(a)}if(t){const a=new Fl(r,6,14,1.4);a.castShadow=!1,a.name="flareLight",i.add(a)}return i.userData.method=n,i}function tx(n,e,t,i){const r=n.userData.method,s=r==="para"||r==="star"?(1-e/t)*4.2:0;n.position.y-=0,n.userData.fall=s;const a=n.getObjectByName("flame");a&&a.scale.setScalar(.85+Math.sin(i*14)*.2);const o=n.getObjectByName("flareLight");o&&(o.intensity=e/t*(6+Math.sin(i*10)*1.2))}function nx(n,e){const t=new ut,i=new ar({map:la(),color:12037792,transparent:!0,depthWrite:!1,opacity:.5});for(let a=0;a<Math.min(4,e);a++){const o=new Wr(i.clone());o.name="column",o.userData.i=a,t.add(o)}const r=new re(new Bt(.22,8,6),new mt({color:16738842}));r.name="fire",t.add(r);const s=Math.min(e,8);for(let a=0;a<s;a++){const o=new re(new Oe(.18+a%3*.08,.1,.14),new je({color:n.kind==="bunker"?9077884:3814448,roughness:.9}));o.position.set((a-s/2)*.22,.08,a%2*.2),o.rotation.y=a,o.name="debris",t.add(o)}return t}function ix(n,e,t){const i=1-e.life/e.max,r=n.getObjectByName("fire");r&&(r.visible=i<.72,r.scale.setScalar(.7+Math.sin(t*12)*.25),r.position.y=.35),n.children.forEach(s=>{if(s.name==="column"){const a=s.userData.i;s.position.set(Math.sin(a)*.2,.6+i*3.2+a*.45,0),s.scale.setScalar(.8+i*1.6+a*.2),s.material.opacity=Math.max(0,e.life/e.max)*.45}s.name==="debris"&&(s.position.y=.08+Math.max(0,.6-i*2)*((s.position.x+1)%.4),s.rotation.x=i*2)})}function rx(n){const e=new ut,t=n==="killed"?16052708:n==="request"?14857815:n==="smoke"?14144198:n==="destroyed"?16742970:n==="objective"?9270084:12863290,i=new re(new Il(.28,0),new mt({color:t,transparent:!0,depthWrite:!1}));i.position.y=.9,i.name="gem";const r=new re(new Dl(.35,.48,4),new mt({color:t,side:kt,transparent:!0,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.rotation.z=Math.PI/4,e.add(i,r),e}const sx={small:{wood:7,masonry:2,concrete:.35,steel:2,wire:5,hedge:6,sand:1,mine:0},he:{wood:34,masonry:26,concrete:9,steel:14,wire:36,hedge:28,sand:6,mine:80},ap:{wood:12,masonry:10,concrete:16,steel:46,wire:8,hedge:6,sand:3,mine:16},naval:{wood:90,masonry:80,concrete:62,steel:70,wire:80,hedge:55,sand:18,mine:80},demo:{wood:64,masonry:48,concrete:36,steel:22,wire:100,hedge:42,sand:8,mine:80},mine:{wood:38,masonry:28,concrete:10,steel:26,wire:24,hedge:18,sand:5,mine:0}},Xu={small:.55,he:2.4,ap:.7,naval:3.4,demo:1.8,mine:2.6};let Zr=1;function ax(n){return n==="naval"?"naval":n==="mortar81"||n==="mortar60"||n==="nebel"?"he":n==="flak88"||n==="gun75"||n==="gun50"||n==="sherman75"?"ap":n==="demo"?"demo":n==="mine"?"mine":"small"}function il(n){const e=n.hp/n.hpMax;return e<=0?"rubble":e<.34?"heavy":e<.67?"damaged":"intact"}function nn(n,e,t,i,r,s,a,o,l="none"){n.push({id:Zr++,name:e,x:t,y:i,r,hp:s,hpMax:s,material:a,blocks:o,cover:a==="concrete"?.62:a==="masonry"||a==="hedge"?.74:.86,rubbleCover:.9,boom:l})}const Er=[16,28,42,54,64];function ox(){const n=[];for(let e=0;e<36;e++){const t=8+e*5%62;Er.some(i=>Math.abs(t-i)<2.2)||nn(n,"Czech hedgehog",t,17+e%3,.5,42,"steel",!0)}for(let e=0;e<14;e++){const t=10+e*4.5;Er.some(i=>Math.abs(t-i)<2.2)||nn(n,"Belgian gate",t,19,.7,55,"steel",!0)}for(let e=0;e<12;e++){const t=12+e*5;Er.some(i=>Math.abs(t-i)<2.2)||nn(n,"Teller stake",t,20.5,.45,20,"mine",!1,"mine")}for(const e of Er)nn(n,"Wire",e,23.2,1.2,48,"wire",!0);for(let e=6;e<74;e+=8)Er.some(t=>Math.abs(e-t)<2.4)||nn(n,"Seawall",e,24,.8,280,"masonry",!1);for(const[e,t]of[["Vierville house",15],["Vierville house",17],["Les Moulins",27],["Les Moulins",29],["Saint-Laurent house",41],["Saint-Laurent house",43],["Colleville house",53],["Colleville house",55]])nn(n,e,t,46,.9,170,"masonry",!0);for(let e=0;e<3;e++)for(let t=0;t<8;t++){const i=10+t*8;Math.abs(i-16)<3||Math.abs(i-42)<3||Math.abs(i-54)<3||nn(n,"Hedgerow",i,43+e*1.6,.8,64,"hedge",!0)}for(const e of Sa)e.piece&&(e.form==="casemate"?nn(n,e.wn,e.x,e.y,1.1,460,"concrete",!1):nn(n,e.wn,e.x,e.y,.6,90,"concrete",!1));return nn(n,"LCT",18,10,1.6,240,"steel",!1,"blast"),nn(n,"LCT",42,9.2,1.6,240,"steel",!1,"blast"),nn(n,"LCT",64,10.4,1.6,240,"steel",!1,"blast"),nn(n,"Mine belt",22,26,1.3,12,"mine",!1,"mine"),nn(n,"Mine belt",48,26,1.3,12,"mine",!1,"mine"),n}function zl(n){n.obstacles=n.props.filter(e=>e.blocks&&e.hp>0).map(e=>({id:e.id,x:e.x,y:e.y,r:e.r,hp:e.hp,alive:!0,kind:"wire"}))}function qu(n,e,t){e.hp=0,e.blocks=!1,zl(n),Gl(n,e.x,e.y,"mine",t,e.id)}function Gl(n,e,t,i,r,s){const a=Xu[i];n.booms.push({id:Zr++,x:e,y:t,life:2.4,max:2.4,kind:r}),(i==="he"||i==="naval"||i==="mine"||i==="demo")&&n.craters.length<28&&n.craters.push({id:Zr++,x:e,y:t,r:i==="naval"?2.4:1.5,depth:.1});for(const o of n.units){if(!o.alive)continue;const l=Math.hypot(o.x-e,o.y-t);if(l>a)continue;const c=1-l/a;(o.kind==="rifle"||o.kind==="mg"||o.kind==="sof"||o.kind==="engineer")&&(o.knockUntil=n.time+1.4),o.hp-=(i==="naval"?28:16)*c}for(const o of n.props)o.id===s||o.hp<=0||Math.hypot(o.x-e,o.y-t)>a+o.r||Hl(n,o,i,r)}function Hl(n,e,t,i){const r=il(e);if(e.hp=Math.max(0,e.hp-sx[t][e.material]),e.material==="mine"&&t!=="small"&&e.hp<=0){qu(n,e,"sand");return}if(e.hp<=0){e.blocks=!1,zl(n),e.boom==="blast"?Gl(n,e.x,e.y,"he","water",e.id):n.booms.push({id:Zr++,x:e.x,y:e.y,life:1.6,max:1.6,kind:e.material==="concrete"?"concrete":i});const s=n.units.find(a=>a.alive&&a.fixed&&Math.hypot(a.x-e.x,a.y-e.y)<1.3);s&&(s.hp=0)}else il(e)!==r&&n.booms.push({id:Zr++,x:e.x,y:e.y,life:.8,max:.8,kind:i})}function Yu(n,e,t,i,r,s,a){const o=Xu[s];for(const l of n.props)l.hp<=0||hx(l.x,l.y,e,t,i,r)>l.r+o*.45||Hl(n,l,s,a);(s==="he"||s==="naval")&&Gl(n,i,r,s,a,-1)}function lx(n,e){for(const t of n.props){if(t.hp<=0||t.material!=="mine")continue;n.units.some(r=>r.alive&&Math.hypot(r.x-t.x,r.y-t.y)<t.r+.3)&&qu(n,t,"sand")}for(const t of n.units){if(!t.alive||t.piece!=="engineer")continue;const i=n.props.find(r=>r.hp>0&&(r.blocks||r.material==="concrete"||r.material==="wire")&&Math.hypot(r.x-t.x,r.y-t.y)<r.r+.45);i&&Hl(n,i,"demo","concrete")}for(const t of n.booms)t.life-=e;n.booms=n.booms.filter(t=>t.life>0)}function cx(n,e){let t=1;for(const i of n.props)Math.hypot(i.x-e.x,i.y-e.y)>i.r+.8||(t*=i.hp>0?i.cover:i.rubbleCover);for(const i of n.craters)Math.hypot(i.x-e.x,i.y-e.y)<=i.r&&(e.kind==="rifle"||e.kind==="mg"||e.kind==="sof"||e.kind==="engineer")&&(t*=.8);return t}function hx(n,e,t,i,r,s){const a=r-t,o=s-i,l=a*a+o*o||1,c=Math.max(0,Math.min(1,((n-t)*a+(e-i)*o)/l));return Math.hypot(n-(t+a*c),e-(i+o*c))}function Ah(n,e,t,i,r,s){const o=[0,.08,0];for(let u=0;u<=10;u++){const d=t-i+2*i*u/10;o.push(Math.sin(d)*r,.08,Math.cos(d)*r)}const l=new gt;l.setAttribute("position",new nt(o,3));const c=[];for(let u=1;u<=10;u++)c.push(0,u,u+1);l.setIndex(c),l.computeVertexNormals();const h=new re(l,new mt({color:s?14856538:9270084,transparent:!0,opacity:s?.38:.22,depthWrite:!1,side:kt}));return h.position.set(n,0,e),h.renderOrder=2,h}class $u{canvas;renderer;scene=new uu;camera=new cn(42,1,.1,400);dist=28;zoomMin=8;zoomMax=70;yaw=.4;focus=new B(16,0,12);sun=new rp(16773590,2.2);amb=new wu(10400968,3814444,.7);tex=new Map;units=new Map;rain=null;grid=null;terrain=null;clock=0;alive=!0;glide=null;field=new Map;flareGeo=new Ut(.05,.05,2.4,6);quality;composer=null;waterMat=null;sparks=null;sparkLife=new Float32Array(0);envLoaded=!1;hq=null;omaha=null;arcGroup=new ut;arcKey="";tracers=[];flareLights=0;shake=0;seenCraters=new Set;scarred=new Set;booms=new Map;constructor(e){this.canvas=document.createElement("canvas"),this.canvas.className="table",e.appendChild(this.canvas),this.renderer=new Ou({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1)),this.renderer.toneMapping=jr,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=vt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pr,this.scene.add(this.amb),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.scene.add(this.sun),this.scene.fog=new Cl(10134440,.012);const t=oi();this.quality=Fv(Uv(t.graphics,t.graphicsAuto)),this.applyQuality(),this.resize()}resize(){const e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setPixelRatio(this.quality.pixelRatio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.composer?.setSize(e,t)}applyQuality(){const e=this.quality;this.renderer.setPixelRatio(e.pixelRatio),this.sun.shadow.mapSize.set(e.shadows,e.shadows),this.sun.shadow.radius=e.tier==="low"?1:2.5;const t=this.sun.shadow.camera,i=28;if(t.left=-i,t.right=i,t.top=i,t.bottom=-i,t.near=.5,t.far=90,t.updateProjectionMatrix(),this.composer=null,!e.bloom&&!e.ssao&&!e.vignette)return;const r=new ov(this.renderer);if(r.addPass(new lv(this.scene,this.camera)),e.ssao){const s=new ai(this.scene,this.camera,512,512);s.kernelRadius=6,r.addPass(s)}e.bloom&&r.addPass(new lr(new Re(256,256),.22,.35,.86)),e.vignette&&r.addPass(new ku({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c=texture2D(tDiffuse,vUv); float d=distance(vUv,vec2(0.5)); c.rgb*=smoothstep(0.92,0.28,d); gl_FragColor=c; }"})),r.addPass(new hv),this.composer=r}loadEnv(){this.envLoaded||!this.quality.env||(this.envLoaded=!0,new fv().load("/hdri/kloofendal_1k.hdr",e=>{const t=new $r(this.renderer);this.scene.environment=t.fromEquirectangular(e).texture,e.dispose(),t.dispose()},void 0,()=>{this.envLoaded=!1}))}async prepare(e,t){const i=new yu;i.onProgress=(s,a,o)=>{t(o?a/o:1)};const r=new Su(i);await Promise.all(e.map(s=>new Promise(a=>{r.load(s,o=>{const l=/(_diff|wood_diff|grass_diff|forest_diff|rock_diff|mud_diff|road_diff|concrete_diff|bark_diff)\.jpg/.test(s);o.colorSpace=l?vt:Cn,o.wrapS=o.wrapT=hi,this.tex.set(s,o),a()},void 0,()=>a())}))),t(1)}mount(e){this.clearField(),this.grid=zu(e.op),this.terrain=this.makeTerrain(this.grid),this.scene.add(this.terrain),this.addWater(this.grid),this.addDressing(this.grid),this.loadEnv();const t=this.tex.get("/textures/wood_diff.jpg"),i=new re(new Oe(this.grid.w+8,.6,this.grid.h+8),new je({map:t??null,color:t?16777215:5914672,roughness:.8}));i.position.set(this.grid.w/2,-.8,this.grid.h/2),i.receiveShadow=!0,this.scene.add(i);const r=Wu(4.2,2.8,3.8);r.root.scale.setScalar((this.grid.w+8)/2/4.2),r.root.position.set(this.grid.w/2,-.5,this.grid.h/2),r.root.visible=!1,this.hq=r,this.scene.add(r.root),e.op.id==="omaha"&&(this.omaha=Xv(this.grid,this.quality.tier),this.scene.add(this.omaha.root)),this.scene.add(this.arcGroup),this.focus.set(this.grid.w/2,0,this.grid.h/2),this.applySky(e.sky)}makeTerrain(e){const t=new wn(e.w,e.h,e.w,e.h);t.rotateX(-Math.PI/2);const i=t.attributes.position,r=new Float32Array(i.count*4);for(let l=0;l<i.count;l++){const c=Math.min(e.w-1,Math.max(0,Math.round(i.getX(l)+e.w/2))),u=Math.min(e.h-1,Math.max(0,Math.round(i.getZ(l)+e.h/2)))*e.w+c,d=e.heights[u]??0;i.setY(l,d);const f=e.tiles[u]??0;let g=0,M=0,m=0,p=0;f===2?g=1:f===4?(m=.3,p=.7):f===7?(g=.2,p=.45,m=.35):f===1&&d<.5?(m=.55,g=.45):(f===3||d<.55)&&d>=.28&&d<.6?M=1:f===3||d<.4?g=1:d<4.35?p=1:m=1;const v=g+M+m+p||1;r[l*4]=g/v,r[l*4+1]=M/v,r[l*4+2]=m/v,r[l*4+3]=p/v}t.setAttribute("splat",new tn(r,4)),t.computeVertexNormals();const s=this.splatMaps(),a=s?Bv(s):new je({color:6976336,roughness:.92}),o=new re(t,a);return o.position.set(e.w/2,0,e.h/2),o.receiveShadow=!0,o.castShadow=!0,o}splatMaps(){const e=b=>this.tex.get(`/textures/cc0/${b}.jpg`)??null,t=e("coast_sand_01_diff"),i=e("coast_sand_01_nor"),r=e("coast_sand_01_rough"),s=e("coast_sand_01_ao"),a=e("pebble_ground_01_diff"),o=e("pebble_ground_01_nor"),l=e("pebble_ground_01_rough"),c=e("pebble_ground_01_ao"),h=e("grass_ground_diff"),u=e("grass_ground_nor"),d=e("grass_ground_rough"),f=e("grass_ground_ao"),g=e("rock_boulder_dry_diff"),M=e("rock_boulder_dry_nor"),m=e("rock_boulder_dry_rough"),p=e("rock_boulder_dry_ao");if(!t||!i||!r||!s||!a||!o||!l||!c||!h||!u||!d||!f||!g||!M||!m||!p)return null;const v={sandD:t,sandN:i,sandR:r,sandA:s,shingleD:a,shingleN:o,shingleR:l,shingleA:c,grassD:h,grassN:u,grassR:d,grassA:f,rockD:g,rockN:M,rockR:m,rockA:p};return kv(v),v}addWater(e){const t=e.h>30?15.5:4.2,i=new wn(e.w,t,32,10);i.rotateX(-Math.PI/2),this.waterMat=new Ft({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vPos; void main(){ vUv=uv; vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
        uniform float uTime; varying vec2 vUv; varying vec3 vPos;
        void main(){
          float w = sin(vPos.x * 0.35 + uTime * 1.1) * 0.5 + sin(vPos.z * 0.55 - uTime * 0.7) * 0.5;
          vec3 deep = vec3(0.03, 0.13, 0.22);
          vec3 crest = vec3(0.1, 0.26, 0.32);
          vec3 col = mix(deep, crest, clamp(w * 0.22 + 0.45, 0.0, 1.0));
          float shore = smoothstep(0.86, 0.98, vUv.y);
          float foam = shore * (0.4 + 0.6 * sin(vPos.x * 1.5 + uTime * 2.0));
          col = mix(col, vec3(0.78, 0.84, 0.82), foam);
          gl_FragColor = vec4(col, 0.9);
        }`});const r=new re(i,this.waterMat);r.position.set(e.w/2,e.h>30?-.5:-.35,t/2),r.name="water",this.scene.add(r)}addDressing(e){if(e.h>30)return;const t=this.tex.get("/textures/cc0/rock_boulder_dry_diff.jpg"),i=new je({map:t??null,color:t?16777215:6971990,roughness:.9}),r=[[8,13.4],[18,14],[22,14.4],[28,14]];for(const[s,a]of r){const o=new re(new _a(.85,.22,6,10),i);o.rotation.x=Math.PI/2;const l=en(e,s,a);o.position.set(s,l+.15,a),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o)}}ensureSparks(){if(this.sparks)return;const e=this.quality.particles,t=new Float32Array(e*3),i=new Float32Array(e*3);this.sparkLife=new Float32Array(e);const r=new gt;r.setAttribute("position",new tn(t,3)),r.setAttribute("color",new tn(i,3)),this.sparks=new Jo(r,new sa({size:.18,vertexColors:!0,transparent:!0,depthWrite:!1})),this.scene.add(this.sparks)}emit(e,t,i,r,s,a){if(this.ensureSparks(),!this.sparks)return;const o=this.sparks.geometry.attributes.position,l=this.sparks.geometry.attributes.color;let c=s;for(let h=0;h<this.sparkLife.length&&c>0;h++)this.sparkLife[h]>0||(o.setXYZ(h,e+(Math.random()-.5)*.4,t+Math.random()*.4,i+(Math.random()-.5)*.4),l.setXYZ(h,r.r,r.g,r.b),this.sparkLife[h]=.35+Math.random()*.4,c--);o.needsUpdate=!0,l.needsUpdate=!0}stepSparks(e){if(!this.sparks)return;const t=this.sparks.geometry.attributes.position;for(let i=0;i<this.sparkLife.length;i++)this.sparkLife[i]<=0||(this.sparkLife[i]-=e,t.setY(i,t.getY(i)+e*.8));t.needsUpdate=!0}sync(e,t){if(!this.alive)return;this.clock+=t;const i=new Set,r=io(this.quality);for(const s of e.units){const a=!s.alive&&s.down>0&&e.time-s.down<12;if(!s.alive&&!a)continue;i.add(s.id);let o=this.units.get(s.id);o||(o=this.makeUnit(s),this.units.set(s.id,o),this.scene.add(o));const l=this.grid?en(this.grid,s.x,s.y):0,c=s.kind==="vehicle"?.36:s.kind==="at"?.2:.08,h=a?e.time-s.down:0,u=a?Math.max(0,Math.min(1,(h-.9)/4))*1.6:0,d=a?e.units.find(x=>x.alive&&x.owner===s.owner&&x.id!==s.id):void 0,f=d?d.x-s.x:0,g=d?d.y-s.y:-1,M=Math.hypot(f,g)||1;o.position.set(s.x+f/M*u,l+c,s.y+g/M*u),o.rotation.y=s.facing-Math.PI/2;const m=s.alive&&s.knockUntil>e.time;o.rotation.z=a?Math.min(Math.PI/2,h*2):m?.75:0,o.position.y=l+(a?.16:c);const p=o.getObjectByName("turret");if(p){let x=s.turret-s.facing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;p.rotation.y=x}this.applyLod(o);const v=e.sky.rain>.2||e.sky.snow>0,b=o.getObjectByName("legL"),S=o.getObjectByName("legR"),A=s.path.length>0?Math.sin(this.clock*9+s.id)*.7:0;b&&(b.rotation.x=A),S&&(S.rotation.x=-A);const _=o.getObjectByName("armR");_&&(_.rotation.x=s.order==="attack"||s.order==="defend"?-1.1:-.2),o.traverse(x=>{const T=x;T.material&&v&&T.material instanceof je&&(T.material.roughness=.35)})}for(const[s,a]of this.units)i.has(s)||(this.scene.remove(a),this.units.delete(s));if(this.puffWeather(e.sky),this.applySky(e.sky),this.easeFocus(t),this.syncField(e),this.syncBreaks(e,t),this.syncArcs(e),this.placeCamera(),this.hq){const s=this.dist>=this.zoomMax*.78;this.hq.root.visible=s,s&&this.hq.update(this.clock)}this.omaha&&(this.omaha.labels.visible=this.dist>18&&this.dist<80,this.omaha.update(this.clock,this.dist)),this.waterMat&&(this.waterMat.uniforms.uTime.value=this.clock);for(const s of e.shots){const a=s.weapon==="naval"||s.weapon==="flak88"||s.weapon==="gun75"||s.weapon==="sherman75"||!!s.mortar,o=new ke(s.weapon==="mg42"?14090138:a?16756832:16770736);if(this.emit(s.x,1.1,s.y,o,a?8:3,1),s.tx!=null&&s.ty!=null&&this.tracers.length<r.tracers&&this.addTracer(s.x,s.y,s.tx,s.ty,Kv(s.weapon,s.side??"us")),s.tx!=null&&s.ty!=null){const l=s.surface==="water"?14018282:s.surface==="sand"?13812386:s.surface==="concrete"?13157050:9075298;this.emit(s.tx,(this.grid?en(this.grid,s.tx,s.ty):0)+.3,s.ty,new ke(l),s.surface==="water"?8:5,s.surface==="water"?1.4:.6)}}this.stepTracers(t),this.stepSparks(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}makeUnit(e){const t=new ut,i=this.makeToken(e),r=this.buildModel(e);return i.name="token",r.name="model",t.add(i,r),t}makeToken(e){const t=new ut,i=e.kind==="vehicle"||e.kind==="air"||e.kind==="truck"||e.kind==="drone",r=new re(new Ut(i?.55:.4,i?.58:.44,.14,10),new je({color:i?e.owner===0?12041408:9070428:7030320,roughness:i?.38:.84,metalness:i?.7:.04,transparent:!0})),s=new re(new Ut(.02,.02,.8,4),new je({color:2366484,roughness:.7,transparent:!0}));s.position.y=.46;const a=new re(new wn(.4,.22),new je({color:e.owner===0?1985926:9252394,roughness:.55,side:kt,transparent:!0}));return a.position.set(.18,.7,0),t.add(r,s,a),t}buildModel(e){const t=new ut,i=Li(e.piece),r=new je({color:e.owner===0?7172936:6961714,roughness:.55,metalness:.45,transparent:!0}),s=new je({color:e.owner===0?5134908:5916214,roughness:.9,transparent:!0});if(e.piece==="m4a1"||e.piece==="dd-sherman"){const a=new re(new Bt(.55,12,8),r);a.scale.set(1.5,.55,.9);const o=new re(new Bt(.28,10,8),r);o.position.set(.1,.45,0);const l=new re(new Ut(.04,.05,.9,6),r);l.rotation.z=Math.PI/2,l.position.set(.7,.5,0),t.add(a);const c=new ut;if(c.name="turret",c.position.set(.1,.45,0),o.position.set(0,0,0),l.position.set(.6,.05,0),c.add(o,l),t.add(c),e.piece==="dd-sherman"){const h=new re(new Ut(.7,.75,.7,8,1,!0),new je({color:12760202,roughness:.8,side:kt}));h.position.y=.7,t.add(h)}}else if(e.piece==="m4a3"||e.piece==="m1a1"||e.piece==="m1a2"){const a=new re(new Oe(1.5,.4,.8),r),o=new re(new Oe(.7,.25,.78),r);o.position.set(.7,.2,0),o.rotation.z=-.5;const l=new re(new Oe(.55,.28,.5),r);l.position.y=.4;const c=new re(new Ut(.04,.05,e.piece.startsWith("m1")?1.3:.85,6),r);c.rotation.z=Math.PI/2,c.position.set(.9,.45,0),t.add(a,o);const h=new ut;h.name="turret",h.position.set(0,.4,0),l.position.set(0,0,0),c.position.set(.9,.05,0),h.add(l,c),t.add(h)}else if(e.piece==="flak88"||e.piece==="pak75"||e.piece==="pak50"||e.piece==="mg42"||e.piece==="mortar81"){const a=e.piece==="flak88"?1.5:e.piece==="mortar81"?.7:e.piece==="mg42"?.8:1,o=new re(new Ut(e.piece==="mg42"?.03:.045,.05,a,6),r);o.rotation.z=Math.PI/2,o.position.set(a*.45,0,0);const l=new ut;l.name="turret",l.position.y=.4,l.add(o),t.add(l)}else if(e.piece==="stug-g"){const a=new re(new Oe(1.4,.35,.75),r),o=new re(new Oe(.7,.32,.6),r);o.position.set(-.05,.3,0);const l=new re(new Ut(.045,.05,1.1,6),r);l.rotation.z=Math.PI/2,l.position.set(.7,.38,.08),t.add(a,o);const c=new ut;c.name="turret",c.position.set(.2,.38,0),l.position.set(.5,0,.08),c.add(l),t.add(c)}else if(e.piece==="mrap"){const a=new re(new Oe(1.3,.7,.7),r);a.position.y=.45,t.add(a)}else if(e.piece==="m1114"){const a=new re(new Oe(1.15,.45,.62),r);a.position.y=.35,t.add(a)}else if(i?.kind==="air"||i?.kind==="drone"){const a=new re(new Yr(.12,.8,4,8),r);a.rotation.z=Math.PI/2,a.position.y=3,t.add(a)}else for(let a=0;a<4;a++){const o=new re(new Yr(.08,.28,3,6),s);o.position.set((a-1.5)*.22,.3,a%2*.18),t.add(o)}return t.traverse(a=>{const o=a;o.isMesh&&(o.castShadow=!0,o.userData.unit=e.id)}),t}puffWeather(e){const t=e.rain>0||e.snow>0;if(t&&!this.rain){const r=new Float32Array(1800);for(let a=0;a<600;a++)r[a*3]=Math.random()*40,r[a*3+1]=Math.random()*12,r[a*3+2]=Math.random()*30;const s=new gt;s.setAttribute("position",new tn(r,3)),this.rain=new Jo(s,new sa({color:e.snow>0?14542058:10466500,size:e.snow>0?.12:.05})),this.scene.add(this.rain)}if(!t&&this.rain&&(this.scene.remove(this.rain),this.rain=null),this.rain){const i=this.rain.geometry.attributes.position;for(let r=0;r<i.count;r++){let s=i.getY(r)-(e.snow>0?.03:.18);s<0&&(s=12),i.setY(r,s)}i.needsUpdate=!0}}applySky(e){const t=e.night,i=t?12175103:e.storm?12963030:16769712;this.sun.color.set(i),this.sun.intensity=t?.25:e.storm?.7:2.1;const r=t?.35:1.4;this.sun.position.set(10,r*18,6);const s=this.scene.fog;s.density=e.fog||e.cloud>90?.045:t?.02:.01,s.color.set(t?1844272:e.fog?12040114:10134440),e.storm&&Math.sin(this.clock*9)>.97?this.amb.intensity=1.6:this.amb.intensity=t?.25:.65}tokenMix(){return xn.smoothstep(this.dist,15,40)}applyLod(e){const t=this.tokenMix(),i=e.getObjectByName("token"),r=e.getObjectByName("model");if(i&&(this.fade(i,t),i.scale.setScalar(xn.lerp(.85,1.35,t))),r){this.fade(r,1-t);const s=xn.lerp(1,.7,t);r.scale.setScalar(s)}}fade(e,t){e.visible=t>.04,e.traverse(i=>{const s=i.material;!s||Array.isArray(s)||!("opacity"in s)||(s.transparent=!0,s.opacity=t,s.depthWrite=t>.85)})}glideTo(e,t){this.glide={x:e,z:t}}aim(e){this.yaw=e}get focusPoint(){return{x:this.focus.x,z:this.focus.z}}get distance(){return this.dist}easeFocus(e){if(!this.glide)return;const t=1-Math.exp(-Math.max(.001,e)*4.2);this.focus.x+=(this.glide.x-this.focus.x)*t,this.focus.z+=(this.glide.z-this.focus.z)*t,Math.hypot(this.glide.x-this.focus.x,this.glide.z-this.focus.z)<.2&&(this.glide=null)}syncArcs(e){const t=e.units.filter(a=>a.alive&&a.arcs&&(e.arcsOn||a.id===e.picked)),i=e.arcsOn?Sa.filter(a=>!a.piece):[],r=`${e.arcsOn?"A":""}${e.picked??""}:${t.map(a=>a.id).join(",")}:${i.length}`;if(r===this.arcKey)return;this.arcKey=r;for(const a of[...this.arcGroup.children]){this.arcGroup.remove(a);const o=a;o.geometry?.dispose();const l=o.material;l&&!Array.isArray(l)&&l.dispose()}const s=(a,o,l)=>{l.position.y=(this.grid?en(this.grid,a,o):0)+.2,this.arcGroup.add(l)};for(const a of t)for(const o of a.arcs??[])s(a.x,a.y,Ah(a.x,a.y,o.center,o.half,a.reach??12,a.id===e.picked));for(const a of i)for(const o of a.arcs)s(a.x,a.y,Ah(a.x,a.y,o.center,o.half,14,!1))}syncBreaks(e,t){this.shake=Math.max(0,this.shake-t*1.1);const i=(a,o)=>this.grid?en(this.grid,a,o):0;for(const a of e.craters){if(this.seenCraters.has(a.id))continue;this.seenCraters.add(a.id),this.punch(a.x,a.y,a.r,a.depth),this.shake=Math.max(this.shake,a.r>2?.55:.28);const o=new re(new Fi(a.r,10),new mt({color:3814444,transparent:!0,opacity:.7,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(a.x,i(a.x,a.y)+.08,a.y),this.scene.add(o)}const r=io(this.quality),s=new Set;for(const a of e.booms){if(s.size>=r.debris)break;s.add(a.id);let o=this.booms.get(a.id);if(!o){o=new ut;const u=new Wr(new ar({map:la(),color:a.kind==="water"?14020338:16769696,transparent:!0,depthWrite:!1}));u.name="flash";const d=new Wr(new ar({map:la(),color:a.kind==="water"?10473688:16738842,transparent:!0,depthWrite:!1}));d.name="fire",o.add(u,d),this.booms.set(a.id,o),this.scene.add(o)}o.position.set(a.x,i(a.x,a.y)+.4,a.y);const l=a.life/a.max,c=o.getObjectByName("flash"),h=o.getObjectByName("fire");c&&c.scale.setScalar((1.2+(1-l)*3)*(a.kind==="water"?1.4:1)),h&&h.scale.setScalar(.6+(1-l)*1.8)}for(const[a,o]of this.booms)s.has(a)||(this.scene.remove(o),this.booms.delete(a));if(this.omaha)for(const a of e.props){const o=il(a);if(o==="intact")continue;const l=`${a.id}:${o}`;if(this.scarred.has(l))continue;this.scarred.add(l);const c=this.omaha.bits.find(h=>Math.hypot(h.x-a.x,h.z-a.y)<.85);if(o==="rubble"){c?.hide();const h=new re(new Oe(a.r*1.4,.16,a.r),new je({color:a.material==="concrete"?9078400:6968128,roughness:1}));h.position.set(a.x,i(a.x,a.y)+.08,a.y),this.scene.add(h)}else c?.scar(o)}}punch(e,t,i,r){if(!this.terrain||!this.grid)return;const s=this.terrain.geometry.attributes.position,a=this.grid;for(let o=0;o<s.count;o++){const l=s.getX(o)+a.w/2,c=s.getZ(o)+a.h/2,h=Math.hypot(l-e,c-t);if(h>i)continue;const u=r*(1-h/i);s.setY(o,s.getY(o)-u);const d=Math.max(0,Math.min(a.w-1,Math.round(l))),f=Math.max(0,Math.min(a.h-1,Math.round(c)));a.heights[f*a.w+d]=Math.max(-1.5,(a.heights[f*a.w+d]??0)-u)}s.needsUpdate=!0,this.terrain.geometry.computeVertexNormals()}syncField(e){const t=new Set,i=(s,a)=>this.grid?en(this.grid,s,a):0,r=io(this.quality);this.flareLights=0;for(const s of e.smokes){const a=`s${s.id}`;t.add(a);let o=this.field.get(a);o||(o=Zv(s,r.puffs),this.field.set(a,o),this.scene.add(o)),o.position.set(s.x,i(s.x,s.y)+.35,s.y),Jv(o,s,this.clock)}for(const s of e.marks){const a=`m${s.id}`;t.add(a);let o=this.field.get(a);if(o)o.getObjectByName("flareLight")&&(this.flareLights+=1);else{const h=(s.method==="flare"||s.method==="para"||s.method==="star")&&this.flareLights<r.lights;o=s.method==="flare"||s.method==="para"||s.method==="star"?ex(s.method,s.color,h):this.makeMark(s.method,s.color),h&&(this.flareLights+=1),this.field.set(a,o),this.scene.add(o)}const l=o.userData.fall||0,c=s.method==="star"||s.method==="para"?6.2-l:s.method==="flare"?2.4:.45;o.position.set(s.x,i(s.x,s.y)+Math.max(.6,c),s.y),(s.method==="flare"||s.method==="para"||s.method==="star")&&tx(o,s.life,18,this.clock)}for(const s of e.ruins){const a=`r${s.id}`;t.add(a);let o=this.field.get(a);o||(o=nx(s,r.debris),this.field.set(a,o),this.scene.add(o)),o.position.set(s.x,i(s.x,s.y),s.y),ix(o,s,this.clock)}for(const s of e.events){const a=`e${s.id}`;t.add(a);let o=this.field.get(a);o||(o=rx(s.kind),this.field.set(a,o),this.scene.add(o)),o.position.set(s.x,i(s.x,s.y)+.05,s.y);const l=1+Math.sin(this.clock*5)*.08;o.scale.setScalar(l*(.8+(1-Math.max(0,s.life)/9)*.4)),o.traverse(c=>{const h=c;h.material&&!Array.isArray(h.material)&&"opacity"in h.material&&(h.material.opacity=Math.max(.15,s.life/9))})}for(const[s,a]of this.field)t.has(s)||(this.scene.remove(a),this.field.delete(s))}addTracer(e,t,i,r,s){const a=(this.grid?en(this.grid,e,t):0)+.7,o=(this.grid?en(this.grid,i,r):0)+.45,l=new gt().setFromPoints([new B(e,a,t),new B(i,o,r)]),c=new Wf(l,new mu({color:s,transparent:!0,opacity:.95}));this.scene.add(c),this.tracers.push({line:c,life:.16})}stepTracers(e){this.tracers=this.tracers.filter(t=>{t.life-=e;const i=t.line.material;return i.opacity=Math.max(0,t.life/.16),t.life>0?!0:(this.scene.remove(t.line),t.line.geometry.dispose(),i.dispose(),!1)})}makeMark(e,t){const i=t==="red"?12863290:t==="violet"?8212136:t==="yellow"?13809738:t==="green"?4099910:16052708;return e==="laser"?new re(new Oe(.05,.05,3),new mt({color:16729156})):e==="ir"?new re(new Bt(.18,8,8),new mt({color:7175423})):e==="flare"||e==="para"||e==="star"?new re(this.flareGeo,new mt({color:i})):new re(new Bt(.28,10,8),new mt({color:i,transparent:!0,opacity:.92}))}placeCamera(){const e=xn.clamp((this.dist-10)/52,0,1),t=xn.lerp(7.4,this.dist*.62,e),i=xn.lerp(1.45,this.dist*.8,e);this.camera.position.set(this.focus.x+Math.sin(this.yaw)*t,i,this.focus.z+Math.cos(this.yaw)*t),this.camera.position.x+=Math.sin(this.clock*42)*this.shake,this.camera.position.y+=Math.cos(this.clock*31)*this.shake*.65,this.camera.lookAt(this.focus.x,xn.lerp(.55,0,e),this.focus.z)}setZoomRange(e,t){this.zoomMin=e,this.zoomMax=t,this.dist=xn.clamp(this.dist,e,t)}look(e,t,i){this.dist=xn.clamp(e,this.zoomMin,this.zoomMax),t!=null&&i!=null&&this.focus.set(t,0,i)}snapToTable(){this.dist=Math.min(this.zoomMax,64)}attachInput(e){const t=this.canvas,i=new Map;let r=0,s=0,a=0,o=0,l=!1,c=!1,h=0,u=0;t.addEventListener("wheel",f=>{f.preventDefault(),this.zoom(f.deltaY>0?1.07:.93)},{passive:!1}),t.addEventListener("pointerdown",f=>{if(t.setPointerCapture(f.pointerId),i.set(f.pointerId,{x:f.clientX,y:f.clientY}),i.size===1&&(a=f.clientX,o=f.clientY,l=!1,c=!1,window.clearTimeout(h),h=window.setTimeout(()=>{!l&&i.size===1&&(c=!0,e.hold(a,o))},460)),i.size===2){window.clearTimeout(h);const[g,M]=[...i.values()];r=Math.hypot(g.x-M.x,g.y-M.y)}}),t.addEventListener("pointermove",f=>{const g=i.get(f.pointerId);if(g)if(i.set(f.pointerId,{x:f.clientX,y:f.clientY}),Math.hypot(f.clientX-a,f.clientY-o)>10&&(l=!0,window.clearTimeout(h)),i.size===2){const[M,m]=[...i.values()],p=Math.hypot(M.x-m.x,M.y-m.y),v=Math.atan2(m.y-M.y,m.x-M.x);if(r>0){this.zoom(r/p);let b=v-s;for(;b>Math.PI;)b-=Math.PI*2;for(;b<-Math.PI;)b+=Math.PI*2;Math.abs(b)<1.1&&this.twist(b)}r=p,s=v}else i.size===1&&l&&this.pan(f.clientX-g.x,f.clientY-g.y)});const d=f=>{if(i.delete(f.pointerId),i.size<2&&(r=0),f.type!=="pointerup"||(window.clearTimeout(h),l||c||i.size>0))return;const g=performance.now();if(g-u<280){u=0,this.snapToTable();return}u=g;const M=this.groundAt(f.clientX,f.clientY);M&&e.tap(M.x,M.y)};t.addEventListener("pointerup",d),t.addEventListener("pointercancel",d)}zoom(e){const t=oi(),i=t.zoomSens||1,r=e>=1?1+(e-1)*i:1-(1-e)*i,s=t.invertZoom?1/Math.max(.05,r):r;this.dist=xn.clamp(this.dist*s,this.zoomMin,this.zoomMax)}pan(e,t){const i=oi(),r=i.invertPan?-1:1,s=this.dist*.0022*(i.panSens||1)*r;this.focus.x-=e*s,this.focus.z-=t*s}twist(e){const t=oi(),i=t.invertTwist?-1:1;this.yaw+=e*(t.twistSens||1)*i}groundAt(e,t){const i=this.canvas.getBoundingClientRect(),r=new Re((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),s=new lp;if(s.setFromCamera(r,this.camera),!this.terrain)return null;const a=s.intersectObject(this.terrain,!1)[0];return a?{x:a.point.x,y:a.point.z}:null}clearField(){for(const e of this.units.values())this.scene.remove(e);this.units.clear(),this.terrain&&this.scene.remove(this.terrain)}dispose(){this.alive=!1,this.renderer.dispose(),this.canvas.remove()}}const ux=[{id:"dummy",name:"DUMMY POSITION",stamp:"SECRET",cost:20,seconds:42,cooldown:28,blurb:"Fake units and a fake base signature in the sector.",era:{modern:"Inflatable shapes and a false electronic signature.",ww2:"Ghost Army inflatable armor, nets, and loudspeakers.",vietnam:"Dummy firebase, empty hootches, and recorded chatter."}},{id:"concealment",name:"CONCEALMENT",stamp:"SECRET",cost:16,seconds:30,cooldown:24,blurb:"Friendly units in the sector stay off enemy eyes.",era:{modern:"Camouflage, thermal screens, and discipline.",ww2:"Nets, foliage, and smoke over the guns.",vietnam:"Canopy, mud, and no fresh tracks."}},{id:"emcon",name:"EMCON",stamp:"SECRET",cost:12,seconds:28,cooldown:22,blurb:"Emissions control. Enemy signals tools go deaf here.",era:{modern:"Radios cold. Datalinks off.",ww2:"Radio silence. Wireless sets stay off.",vietnam:"Radio silence on the team net."}},{id:"humint",name:"HUMINT",stamp:"SECRET",cost:22,seconds:18,cooldown:26,blurb:"A source confirms the real units in the sector.",era:{modern:"A walk-in marks who is actually there.",ww2:"A patrol and a prisoner. Real guns only.",vietnam:"A trail watcher counts real bodies, not props."}},{id:"sigint",name:"SIGINT",stamp:"SECRET",cost:24,seconds:20,cooldown:26,blurb:"Read enemy orders in the sector.",era:{modern:"Traffic analysis on their command net.",ww2:"Wireless intercept. You hear the next bound.",vietnam:"A monitor set on their battalion frequency."}},{id:"tempo",name:"TEMPO",stamp:"SECRET",cost:18,seconds:18,cooldown:24,blurb:"Friendly units in the sector move faster.",era:{modern:"A short, violent bound before they reset.",ww2:"Push while their guns are still shifting.",vietnam:"Move in the gap between their adjustments."}},{id:"psyop",name:"PSYOP",stamp:"SECRET",cost:22,seconds:16,cooldown:30,blurb:"Enemy morale drops. A rout comes sooner.",era:{modern:"Broadcasts aimed at a unit that is already shaking.",ww2:"Leaflets and a loudspeaker calling them out.",vietnam:"Loudspeakers on the tree line."}},{id:"hold",name:"HOLD THE LINE",stamp:"SECRET",cost:14,seconds:24,cooldown:28,blurb:"No retreat. Morale cannot fall through the floor.",era:{modern:"The order is to stay. Leaders keep the line.",ww2:"Stand fast. No voluntary retreat.",vietnam:"Hold the wire until the guns shift."}},{id:"isr",name:"ISR SWEEP",stamp:"SECRET",cost:26,seconds:14,cooldown:24,blurb:"Reveal the sector, including what is fake.",era:{modern:"A pass with radar and a drone.",ww2:"Photo run and a low reconnaissance.",vietnam:"A bird dog and a flare pass."}},{id:"feint",name:"FEINT / MEACONING",stamp:"SECRET",cost:18,seconds:22,cooldown:26,blurb:"False radio traffic. A contact that is not there.",era:{modern:"Meaconing and a fake net in the wrong sector.",ww2:"A wireless deception. The attack seems to be elsewhere.",vietnam:"A false team net. Their reserves turn the wrong way."}},{id:"jam",name:"JAM",stamp:"SECRET",cost:20,seconds:16,cooldown:22,blurb:"Their radios in the sector fill with noise.",era:{modern:"Barrage jamming on the command net.",ww2:"A transmitter sat on their frequency.",vietnam:"The battalion net is a wall of static."}},{id:"spoof",name:"SPOOF",stamp:"SECRET",cost:28,seconds:8,cooldown:34,blurb:"A false order pulls an enemy unit off its line.",era:{modern:"A mimicked callsign and a bad grid.",ww2:"A stolen callsign sends one platoon the wrong way.",vietnam:"A false extraction azimuth."}},{id:"cyber",name:"CYBER INTRUSION",stamp:"SECRET",cost:32,seconds:18,cooldown:40,blurb:"Enemy production in the sector stops.",era:{modern:"Their headquarters network locks up.",ww2:"The switchboard and the fuel point are sabotaged.",vietnam:"A sapper team cuts the generator and the wire."}},{id:"comsec",name:"COMSEC",stamp:"SECRET",cost:16,seconds:30,cooldown:20,blurb:"Counters enemy signals intelligence and jamming.",era:{modern:"New fills. Their intercept goes stale.",ww2:"Codes changed. The jammer loses the net.",vietnam:"A burst transmission and a new SOI."}}];function rl(n){return ux.find(e=>e.id===n)}const dx={dummy:"Dummy vehicles and a false radio picture on a side street.",concealment:"Nets, dust, and no lights. The post looks empty from the road.",emcon:"Emissions control. The outpost net stays off.",humint:"A local source marks who is actually in the neighborhood.",sigint:"A monitor on their handheld radios.",tempo:"A short bound before they reset the ambush.",psyop:"A loudspeaker truck. It can hurry a break, or harden one.",hold:"Hold the outpost. Do not give the block back.",isr:"A drone pass. It shows the real posts and the dummies.",feint:"False traffic on a net they are listening to.",jam:"Their handhelds fill with noise.",spoof:"A mimicked call pulls a group the wrong way.",cyber:"A headquarters computer and a generator go down.",comsec:"New fills. Their eavesdrop goes stale."};function sl(n,e){return e==="gwot"?dx[n.id]??n.era.modern:n.era[e]}function fx(n){let e=1,t=1,i=1,r=1,s=1,a=1,o=1,l=0,c=1,h=1,u=1,d=0,f=1;return(n.rain>.4||n.code===61||n.code===63||n.code===65||n.code===51)&&(e*=.82,t*=.78,i*=.62),(n.snow>0||n.code===71||n.code===73||n.code===75)&&(e*=.7,t*=.66,i*=.5),(n.fog||n.cloud>90)&&(r*=.62,s*=.45,a*=.4),n.wind>35&&(a*=.55,o*=.5,l=n.wind/40),(n.storm||n.gust>55||n.code>=95)&&(c*=.45,h*=.4,s*=.35,r*=.8),(n.heat||n.temp>=35)&&(u*=1.25,d=.35),n.night&&(r*=.42,f*=1.35,s*=.7),{armor:e,truck:t,offroad:i,sight:r,air:s,drone:a,para:o,smokeDrift:l,radio:c,ew:h,fuel:u,fatigue:d,sof:f}}function Jr(n,e){return n==="modern"||n==="gwot"?e==="vehicle"||e==="sof"||e==="air"||e==="drone":!1}function px(n,e,t,i,r,s,a,o){const c=r>92,h=i>=60;return{code:n,temp:e,wind:t,gust:i,cloud:r,rain:s,snow:0,fog:c,storm:h,heat:e>=35,night:o,hour:a}}function mx(n=12){return{...px(1,16,8,14,20,0,n,n<6||n>=20),source:"clear",label:"Clear",credit:"No fetch. Clear setting."}}const gx=/fictional officer|historical man|not a character|this build|secondary accounts|wording is not|do not treat/i;function Ku(n){return/history note|not a character/i.test(n)}function _x(n,e){if(Ku(n))return null;const i=e.split(/(?<=\.)\s+/).map(r=>r.trim()).filter(r=>r&&!gx.test(r)).join(" ").trim();return i?{who:vx(n),text:i}:null}function vx(n){return/naval/i.test(n)?"NAVAL":/staff/i.test(n)?"STAFF":/civil/i.test(n)?"CIVIL":/liaison/i.test(n)?"LIAISON":/intel/i.test(n)?"INTEL":/command|captain|lead/i.test(n)?"COMMAND":"NET"}function xx(n,e){const t=Rv(n,e).map(i=>({text:i.text,source:i.source}));for(const i of n.advice)Ku(i.speaker)&&t.push({text:i.text,source:i.source});for(const i of n.really)t.push({text:i,source:n.sources[0]??""});return t.length?t:[{text:n.briefing,source:n.sources[0]??""}]}const Rh="af-load-note";function Mx(n){const e=xx(n,n.era);let t=0;try{t=Number(localStorage.getItem(Rh)??"0")||0}catch{t=0}const i=e[(t%e.length+e.length)%e.length];try{localStorage.setItem(Rh,String(t+1))}catch{}return i}const Zu={garand:{id:"garand",round:.7,burst:1,rest:0,clip:8},bar:{id:"bar",round:60/550,burst:5,rest:.65},m1919:{id:"m1919",round:60/500,burst:8,rest:.4},thompson:{id:"thompson",round:60/700,burst:4,rest:.4},carbine:{id:"carbine",round:60/45,burst:1,rest:0},bazooka:{id:"bazooka",round:8,burst:1,rest:0},mg42:{id:"mg42",round:60/1200,burst:12,rest:.5},mp40:{id:"mp40",round:60/500,burst:5,rest:.45},kar98:{id:"kar98",round:60/15,burst:1,rest:0,bolt:!0},g43:{id:"g43",round:2,burst:1,rest:0},flak88:{id:"flak88",round:8,burst:1,rest:0,cannon:"88"},gun75:{id:"gun75",round:5.5,burst:1,rest:0,cannon:"75"},gun50:{id:"gun50",round:4,burst:1,rest:0,cannon:"50"},mortar81:{id:"mortar81",round:6,burst:1,rest:0,mortar:!0},mortar60:{id:"mortar60",round:5,burst:1,rest:0,mortar:!0},nebel:{id:"nebel",round:.28,burst:5,rest:16,scream:!0},naval:{id:"naval",round:7,burst:1,rest:0,cannon:"naval"},sherman75:{id:"sherman75",round:6,burst:1,rest:0,cannon:"75"}},yx={garand:"garand",ranger:"bar",engineer:"carbine",m1919:"m1919","m2-mortar":"mortar60","m4-carbine":"carbine",m4a1:"sherman75","dd-sherman":"sherman75",m4a3:"sherman75","stug-g":"gun75",mg42:"mg42",kar98:"kar98",mortar81:"mortar81",flak88:"flak88",pak75:"gun75",pak50:"gun50",nebel:"nebel",m16a4:"garand",saw:"m1919"};function Ch(n){const e=yx[n];return e?Zu[e]??null:null}function Sx(n){return n.round+n.rest/Math.max(1,n.burst)}const wi={red:"#c4473a",violet:"#7d4ea8",yellow:"#d2b84a",green:"#3e8f46",white:"#f4f1e4"};function wx(n){return wi[n]}function bx(n,e,t,i){return n==="modern"||n==="gwot"?e==="enemy"?{method:"laser",color:"red",name:"laser designator"}:{method:"ir",color:"violet",name:e==="supply"||e==="landing"?"IR strobe, landing":"IR strobe"}:n==="vietnam"?t?{method:"flare",color:e==="enemy"?"red":"white",name:"pen flare"}:e==="enemy"?{method:"smoke",color:"red",name:"red smoke"}:e==="supply"||e==="landing"?{method:"smoke",color:"violet",name:"violet smoke"}:e==="friendly"?{method:"smoke",color:"yellow",name:"yellow smoke"}:{method:"smoke",color:"green",name:"green smoke"}:t?e==="enemy"?{method:"star",color:"white",name:"star shell"}:{method:"para",color:e==="supply"||e==="landing"?"violet":"green",name:"parachute flare"}:e==="enemy"?{method:"smoke",color:"red",name:"M18 red smoke"}:e==="supply"||e==="landing"?{method:"smoke",color:"violet",name:"M18 violet smoke"}:e==="friendly"?{method:"smoke",color:"yellow",name:"M18 yellow smoke"}:{method:"smoke",color:"green",name:"M18 green smoke"}}function Ex(n,e){if(n==="modern"||n==="gwot")return[{color:wi.red,text:"Laser — enemy"},{color:"#6d7cff",text:"IR strobe — friendly / landing"}];const t=[{color:wi.red,text:"Red — enemy target"},{color:wi.violet,text:"Violet — supply or landing"},{color:wi.yellow,text:"Yellow — friendly"},{color:wi.green,text:"Green — assault lane"}];return e&&t.push({color:wi.white,text:n==="vietnam"?"Pen flare":"Flare or star shell"}),t}function Tx(n,e){const t="ABCDEFGHIJKLMNOP";return`${t[Math.max(0,Math.min(t.length-1,Math.floor(n/3)))]??"A"}${Math.max(1,Math.round(e))}`}function Ax(n){return n==="naval"?"enemy":n==="assault"?"lane":n==="ammo"||n==="reinforcements"?"supply":"friendly"}let Ni=1;function Rx(n,e){const t=.55+n.sky.wind/22,i=-.7;for(const s of n.smokes)s.life-=e,s.x+=Math.cos(i)*t*(s.role==="marker"?.22:.4)*e,s.y+=Math.sin(i)*t*(s.role==="marker"?.22:.4)*e,s.r=Math.min(s.role==="marker"?2.2:4.2,s.r+e*.12);n.smokes=n.smokes.filter(s=>s.life>0);for(const s of n.ruins)s.life-=e;n.ruins=n.ruins.filter(s=>s.life>0);for(const s of n.marks)s.life-=e;n.marks=n.marks.filter(s=>s.life>0);for(const s of n.events)s.life-=e;n.events=n.events.filter(s=>s.life>0);for(const s of n.heals){const a=n.units.find(o=>o.id===s.id&&o.alive);a&&(a.hp=Math.min(a.hpMax,a.hp+8*e))}n.heals=n.heals.filter(s=>s.until>n.time);const r=n.strikes.filter(s=>n.time>=s.at);n.strikes=n.strikes.filter(s=>n.time<s.at);for(const s of r){for(const a of n.units)a.alive&&(Math.hypot(a.x-s.x,a.y-s.y)>s.r||(a.hp-=s.dmg*(a.owner===n.human?.25:1),a.hp<=0&&(Wl(n,a),Ln(n,"killed",a.x,a.y,`${a.callsign||a.name} is gone.`))));n.shots.push({weapon:s.weapon,x:s.x,y:s.y,tx:s.x,ty:s.y,side:"us",surface:"sand"}),Yu(n,s.x,s.y,s.x,s.y,"naval","sand"),Ln(n,"destroyed",s.x,s.y,"Fire mission on the deck.")}Ux(n);for(const s of n.units)!s.alive||s.smokes<=0||n.time<s.smokeAt||Px(n,s)&&Vl(n,s,"HC smoke")}function Ju(n,e,t,i,r){for(const s of n.smokes)if(!(s.life/s.max<.22)&&Ox(s.x,s.y,e,t,i,r)<=s.r*.72)return!0;return!1}function Cx(n,e,t,i){n.time-t.underFireAt>8&&(t.underFireAt=n.time,Ln(n,"underfire",t.x,t.y,`${t.callsign||t.name} is under fire.`),ha(n,t,`${t.callsign}, taking fire.`,"contact"));const r=e.piece==="flak88"||e.piece==="mg42"||e.piece==="stug-g"||e.kind==="vehicle";r&&!e.hurtPing&&e.hp<e.hpMax*.55&&e.owner!==n.human&&(e.hurtPing=!0,Ln(n,"damaged",e.x,e.y,`${e.name} is hit.`)),i&&(Ln(n,"killed",t.x,t.y,`${t.callsign||t.name} is down.`),ha(n,t.owner===n.human?t:e,`${t.callsign||t.name} is down.`,"sitrep"),r&&Ln(n,"destroyed",t.x,t.y,`${t.name} destroyed.`)),t.owner===n.human&&t.hp<t.hpMax*.55&&t.smokes>0&&n.time>=t.smokeAt&&Vl(n,t,"Pulling smoke on the wounded.")}function Vl(n,e,t){if(e.smokes<=0)return;e.smokes-=1,e.smokeAt=n.time+18;const i=e.owner!==n.human,r=i?"#d9d4c8":"#e6e2d4";ca(n,e.x,e.y,r,i?"Smoke candle":"HC smoke","screen"),Ln(n,"smoke",e.x,e.y,t),ha(n,e,`${e.callsign}, smoke out.`,"break")}function Px(n,e){if(e.kind==="vehicle"||e.kind==="air"||e.kind==="drone"||e.kind==="at")return!1;const t=e.y<26&&e.y>14;return!n.units.some(r=>r.alive&&r.owner!==e.owner&&(r.piece==="mg42"||r.piece==="m1919"||r.piece==="flak88")&&Math.hypot(r.x-e.x,r.y-e.y)<16)||!t?!1:e.hp<e.hpMax*.72?!0:(e.order==="move"||e.order==="attack")&&e.path.length>0}function ca(n,e,t,i,r,s){n.smokes.push({id:Ni++,x:e,y:t,r:s==="marker"?.7:1.15,life:s==="marker"?26:32,max:s==="marker"?26:32,color:i,vx:0,vy:0,label:r,role:s})}const Lx=new Set(["rifle","mg","sof","engineer"]);function Wl(n,e){if(e.alive=!1,e.path=[],Lx.has(e.kind)){e.down=n.time;return}n.ruins.push({id:Ni++,x:e.x,y:e.y,life:18,max:18,kind:e.fixed||e.kind==="at"?"bunker":"vehicle"})}function Nx(n,e,t,i,r){const s=n.sky.night,a=bx(n.op.era,i,s),o=Tx(e,t),l={id:Ni++,x:e,y:t,life:a.method==="smoke"?32:s?18:14,method:a.method,color:a.color,name:a.name,german:r,text:`${a.name}, grid ${o}`};return n.marks.push(l),a.method==="smoke"&&ca(n,e,t,wx(a.color),a.name,"marker"),l}function Ix(n){ca(n,34,18,"#c4473a","red smoke","marker"),ca(n,28,17,"#e6e2d4","HC smoke","screen"),n.marks.push({id:Ni++,x:40,y:16,life:16,method:"para",color:"white",name:"parachute flare",german:!1,text:"parachute flare"}),n.ruins.push({id:Ni++,x:50,y:36,life:16,max:16,kind:"bunker"}),n.time=1.2;const e=n.units.find(t=>t.owner===n.human&&t.piece==="garand");e&&(e.alive=!1,e.down=.3),Ln(n,"destroyed",50,36,"The casemate is burning."),Ln(n,"killed",e?.x??26,e?.y??16,"A rifleman is down.")}function Ln(n,e,t,i,r){n.events.push({id:Ni++,kind:e,x:t,y:i,text:r,life:9,at:n.time}),n.log.push(r)}function ha(n,e,t,i){const r=.82+e.id%5*.06,s=.9+e.id%3*.05;n.radio.push({who:e.callsign||e.name,text:t,clip:i,say:t,pitch:r,rate:s})}const Dx=[{t:14,kind:"smoke",x:40,y:22.4,line:"Smoke on the shingle. We are in the open.",clip:"break"},{t:30,kind:"naval",x:54,y:37,line:"Naval guns on WN-62.",clip:"call_for_fire"},{t:48,kind:"medic",x:26,y:17,line:"Need a medic. Man down on the sand.",clip:"sitrep"},{t:68,kind:"ammo",x:36,y:16,line:"Need ammo on the landing point.",clip:"need_ammo"},{t:92,kind:"reinforcements",x:44,y:14,line:"Request the next wave at the waterline.",clip:"initiate"},{t:116,kind:"assault",x:42,y:34,line:"Permission to assault the E-1 draw.",clip:"moving"},{t:142,kind:"fallback",x:30,y:18,line:"Permission to fall back to the shingle.",clip:"extract"}];function Ux(n){if(n.op.id!=="omaha")return;const e=n.units.find(t=>t.alive&&t.owner===n.human&&t.piece==="garand")??n.units.find(t=>t.alive&&t.owner===n.human);if(e)for(const t of Dx)n.beats[t.kind]||n.time<t.t||(n.beats[t.kind]=!0,Fx(n,e,t.kind,t.x,t.y,t.line,t.clip))}function Fx(n,e,t,i,r,s,a){const l=Ax(t),c=Nx(n,i,r,l,!1),h=`${s} ${c.text}.`,u={id:Ni++,kind:t,unitId:e.id,who:e.callsign||e.name,text:h,clip:a,say:h,x:i,y:r,left:28};n.opened+=1,Ln(n,"request",i,r,h);const d=n.policy[t]??"ask",f=t==="naval"||t==="assault"||t==="fallback";u.auto=d==="staff"||d==="risky"&&!f,n.requests.push(u),ha(n,e,h,a)}function Ox(n,e,t,i,r,s){const a=r-t,o=s-i,l=a*a+o*o||1;let c=((n-t)*a+(e-i)*o)/l;c=Math.max(0,Math.min(1,c));const h=t+a*c,u=i+o*c;return Math.hypot(n-h,e-u)}const kx=[{id:"rifle",name:"Rifle squad",piece:"garand",supply:28,man:8,fuel:0,seconds:8,needsHq:!1,pop:!0,blurb:"Landing craft to the waterline.",symbol:"rifle"},{id:"mg",name:"MG team",piece:"m1919",supply:36,man:6,fuel:0,seconds:10,needsHq:!1,pop:!0,blurb:"Belt gun. Comes in by boat.",symbol:"mg"},{id:"mortar",name:"Mortar team",piece:"m2-mortar",supply:40,man:5,fuel:0,seconds:11,needsHq:!1,pop:!0,blurb:"60mm. Comes in by boat.",symbol:"mortar"},{id:"engineer",name:"Engineers",piece:"engineer",supply:32,man:6,fuel:0,seconds:9,needsHq:!1,pop:!0,blurb:"Blow wire and beach obstacles.",symbol:"engineer"},{id:"ranger",name:"Rangers",piece:"ranger",supply:48,man:8,fuel:0,seconds:12,needsHq:!1,pop:!0,blurb:"A harder squad for the draw.",symbol:"rifle"},{id:"dd",name:"DD tank",piece:"dd-sherman",supply:70,man:4,fuel:16,seconds:14,needsHq:!1,pop:!0,blurb:"Swims in, then drops the screen.",symbol:"armor"},{id:"supply",name:"Supply",piece:null,structure:"supply",supply:40,man:0,fuel:0,seconds:6,needsHq:!0,pop:!1,blurb:"A dump on the beachhead. Feeds the net.",symbol:"rifle"},{id:"aid",name:"Aid station",piece:null,structure:"aid",supply:36,man:4,fuel:0,seconds:6,needsHq:!0,pop:!1,blurb:"Patches men near the beachhead.",symbol:"rifle"}];function Bx(n,e){return n.includes("mortar")?"mortar":n==="engineer"?"engineer":e==="mg"?"mg":e==="vehicle"?"armor":e==="air"||e==="drone"?"air":n==="lcvp"?"boat":"rifle"}let Qr=1;function zx(n,e,t=[],i){const r=typeof n=="string"?oa(n)??oa("omaha"):n,s={op:r,time:0,sky:e,hourly:t,players:[{id:0,nation:r.player,supply:200,fuel:80,manpower:40,team:0},{id:1,nation:r.enemy==="iraq"?"insurgent":r.enemy,supply:160,fuel:60,manpower:30,team:1}],units:[],towns:[],agents:[],cops:0,bluffHeld:!1,log:[],adviceShown:[],pendingAdvice:[],outcome:"play",fog:i?.fog??!0,human:i?.human??0,pass:null,seed:1,persist:i?.persist??!1,known:{0:[],1:[]},obstacles:[],objectives:[],waves:[],hq:!1,hqAt:null,supplyAt:null,aidAt:null,supplyTick:0,popCap:12,rallyAt:0,justDone:[],shots:[],radio:[],requests:[],opened:0,beats:{},strikes:[],smoke:null,heals:[],smokes:[],ruins:[],props:[],craters:[],booms:[],marks:[],events:[],aim:null,arcsOn:!1,picked:null,policy:{naval:"ask",smoke:"ask",medic:"ask",ammo:"ask",reinforcements:"ask",fallback:"ask",assault:"ask"}};r.id==="omaha"?Gx(s):Hx(s);const a=[{x:16,y:48},{x:54,y:48}];return r.towns.forEach((o,l)=>{const c=r.id==="omaha"?a[l]:void 0;s.towns.push({id:Qr++,name:o.name,title:o.title,kind:o.kind,x:c?.x??14,y:c?.y??8+l*4,opinion:{0:0,1:-5},harm:{0:0,1:0},trust:{0:10,1:0},personality:l===0?"frightened":"honest",risen:!1,against:null,weapons:0,armedBy:null,memory:[]})}),s}function Gx(n){const e=[{id:"lcvp",x:30,y:13.2},{id:"lcvp",x:48,y:13.4},{id:"garand",x:26,y:16.4},{id:"dd-sherman",x:36,y:16.2},{id:"m4a1",x:44,y:16.6},{id:"garand",x:56,y:16.8}];for(const t of e){const i=li(n,0,t.id,t.x,t.y);i&&(i.role="assault",i.facing=0,i.turret=0)}for(const t of Sa){if(!t.piece)continue;const i=li(n,1,t.piece,t.x,t.y);i&&(i.role="defend",i.order="defend",i.name=t.name,i.wn=t.wn,i.arcs=t.arcs,i.reach=t.reach,i.fixed=!0,i.garrison=!0,i.facing=t.arcs[0]?.center??Math.PI,i.turret=i.facing,i.homeX=i.x,i.homeY=i.y)}n.props=ox(),zl(n),n.objectives=[{id:"beach",text:"Get off the beach: reach the shingle",x:42,y:22.6,n:1,kind:"reach",radius:8,line:22.2,done:!1},{id:"e1",text:"Open the E-1 draw",x:42,y:36,n:2,kind:"clear",radius:3.2,done:!1},{id:"wn62",text:"Clear WN-62",x:54,y:38,n:3,kind:"clear",radius:3.2,done:!1},{id:"bluff",text:"Hold the bluff top",x:42,y:44,n:4,kind:"hold",radius:4,done:!1}]}function Hx(n){Av(n.op).forEach((t,i)=>li(n,0,t.id,4+i%4*2,6+Math.floor(i/4)*2)),li(n,1,n.op.era==="ww2"?"stug-g":"insurgent",22,8),li(n,1,n.op.era==="ww2"?"stug-g":"insurgent",24,12),n.objectives=[{id:"hold",text:"Break the force in front of you",x:18,y:10,n:1,kind:"clear",radius:8,done:!1}]}function li(n,e,t,i,r){const s=Li(t);if(!s||n.op.banned.includes(t)||s.from&&n.op.year<s.from)return null;const a=ya(pi(n.op),i,r,.4),o=e===n.human?0:Math.PI,l={id:Qr++,owner:e,piece:s.id,name:s.name,kind:s.kind,x:a.x,y:a.y,hp:s.hp,hpMax:s.hp,supply:80,fuel:s.fuel>0?70:100,morale:70,vet:0,alive:!0,order:"hold",nx:a.x,ny:a.y,path:[],homeX:a.x,homeY:a.y,role:"assault",target:null,symbol:Bx(s.id,s.kind),facing:o,turret:o,lockUntil:0,repath:0,garrison:!1,cool:Qr%7*.08,burstLeft:0,clip:0,callsign:"",smokes:e===n.human&&(s.kind==="rifle"||s.kind==="sof"||s.kind==="mg")?2:s.kind==="rifle"||s.kind==="mg"?1:0,smokeAt:0,hurtPing:!1,underFireAt:0,arcs:null,reach:null,fixed:!1,wn:"",down:0,knockUntil:0},c=n.units.filter(h=>h.owner===e).length;return l.callsign=e===n.human?`Blue ${c}`:`Red ${c}`,n.units.push(l),l}function Vx(n,e){if(n.outcome!=="play")return;n.shots=[],n.time+=e,n.justDone=[],Wx(n);const t=pi(n.op);sM(n,e),rM(n,e),lx(n,e),iM(n),n.op.id==="omaha"?qx(n):Xx(n);const i=fx(n.sky);for(const a of n.units){if(!a.alive)continue;$x(n,a,e,i);const o=ya(t,a.x,a.y,.4);a.x=o.x,a.y=o.y,a.garrison=(a.role==="defend"||a.role==="reserve")&&Math.hypot(a.x-a.homeX,a.y-a.homeY)<1.25,Kx(n,a,e),n.op.id==="omaha"&&a.owner===n.human&&a.kind!=="air"&&tM(a,e)}Jx(n,i),jx(n,e,i),Qx(n,e),aM(n),Rx(n,e);const r=n.requests.filter(a=>a.auto).map(a=>a.id);for(const a of r)nr(n,a,"approve");for(const a of n.requests)a.left-=e;const s=n.requests.filter(a=>a.left<=0);n.requests=n.requests.filter(a=>a.left>0);for(const a of s)Mn(n,a.who,`${a.who}, no reply. Holding.`,"holding",.9,1);for(const a of n.op.advice){if(n.time<a.at||n.adviceShown.includes(a.id))continue;n.adviceShown.push(a.id);const o=_x(a.speaker,a.text);o&&n.pendingAdvice.push({speaker:o.who,text:o.text,source:a.source})}oM(n)}function Wx(n){if(!n.hourly.length)return;const e=(n.sky.hour+Math.floor(n.time/30))%24,t=n.hourly.find(i=>i.hour===e);if(t&&t.hour!==n.sky.hour){const i=n.sky.label;n.sky={...t},n.sky.label!==i&&n.log.push(`Weather is now ${n.sky.label}. ${n.sky.credit}`)}}function Xl(n){return n.obstacles}function Qu(n){return n.kind==="air"||n.kind==="drone"?"air":n.role==="defend"||n.role==="reserve"?"defender":n.piece==="lcvp"||n.piece==="dd-sherman"?"amphib":n.piece==="engineer"?"engineer":n.kind==="vehicle"?"vehicle":"foot"}function Xx(n){for(const e of n.units){if(!e.alive||e.owner===n.human||e.role!=="assault"||e.order!=="hold"||n.time<4)continue;const t=n.units.find(i=>i.alive&&i.owner===n.human);t&&(ns(n,e,t.x,t.y),e.order="move")}}function qx(n){const e=n.objectives.filter(t=>t.kind==="clear"||t.kind==="hold");for(const t of n.units){if(!t.alive||t.owner===n.human||t.fixed||t.path.length&&t.lockUntil>n.time)continue;const i=t.hp<t.hpMax*.28;if(t.role==="defend"&&i){const r=e.filter(s=>Math.hypot(s.x-t.homeX,s.y-t.homeY)>3).sort((s,a)=>Math.hypot(s.x-t.x,s.y-t.y)-Math.hypot(a.x-t.x,a.y-t.y))[0];r&&(t.homeX=r.x,t.homeY=r.y,t.role="reserve",Hs(n,t,r.x,r.y));continue}if(t.role==="reserve"){const r=e.find(s=>Yx(n,s)&&Math.hypot(s.x-t.x,s.y-t.y)<11);if(r&&Math.hypot(t.x-t.homeX,t.y-t.homeY)<1.4){t.homeX=r.x,t.homeY=r.y,Hs(n,t,r.x,r.y);continue}!t.path.length&&Math.hypot(t.x-t.homeX,t.y-t.homeY)>.85&&Hs(n,t,t.homeX,t.homeY);continue}!t.path.length&&Math.hypot(t.x-t.homeX,t.y-t.homeY)>.55?Hs(n,t,t.homeX,t.homeY):t.path.length||(t.order="defend")}}function Yx(n,e){const t=n.units.some(r=>r.alive&&r.owner===n.human&&Math.hypot(r.x-e.x,r.y-e.y)<2.5),i=n.units.some(r=>r.alive&&r.owner!==n.human&&r.role==="defend"&&Math.hypot(r.x-e.x,r.y-e.y)<2.8);return t&&!i}function Hs(n,e,t,i){const r=pi(n.op),s=n.op.id==="omaha"?28:11.2,a=ya(r,t,Math.max(s,i),.5);e.path=Hu(r,e.x,e.y,a.x,a.y,"defender",Xl(n)),e.order="shift",e.lockUntil=n.time+5,e.nx=a.x,e.ny=a.y}function $x(n,e,t,i){if(e.fixed)return;const r=Li(e.piece);if(!r)return;if(e.order==="attack"){const c=e.target!=null?n.units.find(h=>h.alive&&h.id===e.target):null;if(c&&n.time>=e.repath){const h=cM(e,c,r.range);Math.hypot(c.x-e.x,c.y-e.y)<=r.range*.92?e.path=[]:ns(n,e,h.x,h.y),e.repath=n.time+.75}else!c&&!e.path.length&&(e.order="hold")}let s=r.speed*(e.kind==="vehicle"||e.kind==="truck"?i.armor:1);if(e.kind==="truck"&&(s=r.speed*i.truck),e.kind==="air"&&(s=r.speed*i.air),e.kind==="drone"&&(s=r.speed*i.drone),n.sky.night&&!Jr(n.op.era,e.kind)&&(s*=.85),!e.path.length)return;const a=pi(n.op),o=Qu(e);let l=s*t;for(;l>0&&e.path.length;){const c=e.path[0],h=c.x-e.x,u=c.y-e.y,d=Math.hypot(h,u);if(d<.12){e.path.shift();continue}const f=Math.min(l,d),g=e.x+h/d*f,M=e.y+u/d*f;if(!Lv(a,e.x,e.y,g,M,o,Xl(n))){e.path=[],e.order==="move"&&(e.order="hold");break}e.x=g,e.y=M,l-=f,f>=d-1e-4&&e.path.shift()}!e.path.length&&(e.order==="move"||e.order==="shift")&&(e.order=e.role==="assault"?"hold":"defend")}function Kx(n,e,t){if(e.arcs&&e.arcs.length){const f=Ph(n,e);e.facing=e.arcs[0].center;const g=f==null?e.facing:Wv(e.arcs,f);e.turret=zs(e.turret,g,.28,t);return}const i=Ph(n,e),r=e.path.length>0,s=e.path[0],a=s?Math.atan2(s.x-e.x,s.y-e.y):e.facing,o=e.kind==="vehicle",l=e.piece==="stug-g",c=Zx(e);let h=c;o?h=r?a:i??c:h=i??(r?a:c);const u=o?r?1.22:e.garrison?.31:.52:2.4;e.facing=zs(e.facing,h,u,t);const d=i??c;if(o){const f=l?.175:Math.PI;let g=d-e.facing;for(;g>Math.PI;)g-=Math.PI*2;for(;g<-Math.PI;)g+=Math.PI*2;g=Math.max(-f,Math.min(f,g));const M=e.facing+g,m=l?.2:e.piece==="dd-sherman"?.35:.42;e.turret=zs(e.turret,M,m,t)}else e.turret=zs(e.turret,e.facing,2.4,t)}function Zx(n){return n.role==="defend"||n.role==="reserve"||n.owner!==0?Math.PI:0}function Ph(n,e){const t=(n.known[e.owner]??[]).filter(s=>s.conf>.18);if(!t.length)return null;let i=t[0],r=1/0;for(const s of t){const a=Math.hypot(s.x-e.x,s.y-e.y)/Math.max(.25,s.conf);a<r&&(r=a,i=s)}return Math.atan2(i.x-e.x,i.y-e.y)}function Jx(n,e){const t=pi(n.op);for(const i of n.units){if(!i.alive)continue;const r=Li(i.piece);if(!r)continue;let s=r.sight*e.sight;n.sky.night&&Jr(n.op.era,i.kind)&&(s*=1.4),n.sky.night&&!Jr(n.op.era,i.kind)&&(s*=.5),i.kind==="sof"&&n.sky.night&&(s*=e.sof),en(t,i.x,i.y)>.6&&(s*=1.12);for(const o of n.units)!o.alive||o.owner===i.owner||Math.hypot(o.x-i.x,o.y-i.y)>s||!Gu(t,i.x,i.y,o.x,o.y)||Ju(n,i.x,i.y,o.x,o.y)||al(n,i.owner,o,1)}}function al(n,e,t,i){const r=n.known[e]??(n.known[e]=[]);let s=r.find(a=>a.id===t.id);s||(s={id:t.id,x:t.x,y:t.y,conf:i},r.push(s)),s.x=t.x,s.y=t.y,s.conf=Math.max(s.conf,i)}function Qx(n,e){for(const t of Object.keys(n.known)){const i=n.known[Number(t)]??[];for(const r of i){const s=n.units.find(o=>o.id===r.id),a=!s||!s.alive?.22:.03;r.conf=Math.max(0,r.conf-e*a)}n.known[Number(t)]=i.filter(r=>r.conf>.08)}}function jx(n,e,t){const i=pi(n.op);for(const r of n.units){if(!r.alive)continue;const s=Li(r.piece);if(!s)continue;let a=s.sight*t.sight;if(n.sky.night&&Jr(n.op.era,r.kind)&&(a*=1.4),n.sky.night&&!Jr(n.op.era,r.kind)&&(a*=.5),r.kind==="sof"&&n.sky.night&&(a*=t.sof),r.kind==="air"&&t.air<.5||r.kind==="drone"&&t.drone<.5)continue;const o=Math.min(r.reach??s.range,a),l=eM(n,r,o);if(!l||!(Ch(r.piece)?.mortar&&r.arcs)&&!Gu(i,r.x,r.y,l.x,l.y)&&r.order!=="attack"||Ju(n,r.x,r.y,l.x,l.y))continue;const h=Ch(r.piece);if(h){if(r.cool-=e,r.cool>0)continue;r.burstLeft<=0&&(r.burstLeft=h.burst),r.burstLeft-=1,r.cool=r.burstLeft>0?h.round:h.round+h.rest,r.clip+=1}const u=Li(l.piece),d=(s.pen??20)/Math.max(8,u?.armor??4),f=en(i,r.x,r.y)>en(i,l.x,l.y)+.35?1.18:1,g=nM(i,n,l),M=h?Sx(h):e,m=s.dps*M*Math.min(2,d)*(r.supply>10?1:.35)*f*g;if(l.hp-=m,r.supply>0&&h?r.supply=Math.max(0,r.supply-(h.cannon||h.mortar?4:.4)):r.supply=Math.max(0,r.supply-e*2),h){const v=i.tiles[Math.max(0,Math.min(i.h-1,Math.round(l.y)))*i.w+Math.max(0,Math.min(i.w-1,Math.round(l.x)))]??0,b=en(i,l.x,l.y),S=v===2?"water":v===3?"sand":v===4||b>2.2||l.fixed?"concrete":"earth";Yu(n,r.x,r.y,l.x,l.y,ax(h.id),S==="water"?"water":S==="concrete"?"concrete":"sand"),n.shots.push({weapon:h.id,x:r.x,y:r.y,tx:l.x,ty:l.y,side:r.owner===n.human?"us":"de",surface:S,ping:!!h.clip&&r.clip%h.clip===0,bolt:h.bolt&&r.burstLeft===0,mortar:h.mortar,scream:h.scream})}al(n,l.owner,r,.9),al(n,r.owner,l,1);const p=l.hp<=0;if(p){const v=l.piece==="lcvp";Wl(n,l),v&&ju(n,l),r.vet+=1,n.log.push(`${r.name} destroyed a ${l.name}.`)}Cx(n,r,l,p)}}function eM(n,e,t){let i=null,r=t;for(const s of n.units){if(!s.alive||s.owner===e.owner||e.arcs&&!Vv(e.arcs,e.x,e.y,s.x,s.y))continue;const a=Math.hypot(s.x-e.x,s.y-e.y);a<r&&(r=a,i=s)}return i}function tM(n,e){n.y<25.2||n.y>27.4||Math.abs(n.x-22)>3&&Math.abs(n.x-48)>3||[16,28,42,54,64].some(t=>Math.abs(n.x-t)<2.2)||(n.hp-=6*e)}function nM(n,e,t){let i=1;const r=Math.max(0,Math.min(n.w-1,Math.round(t.x))),s=Math.max(0,Math.min(n.h-1,Math.round(t.y))),a=n.tiles[s*n.w+r]??0;return(a===7||a===1)&&(i*=.86),(n.heights[s*n.w+r]??0)>1.4&&(t.role==="defend"||t.role==="reserve")&&(i*=.72),(t.role==="defend"||t.role==="reserve")&&Math.hypot(t.x-t.homeX,t.y-t.homeY)<2.2&&(i*=.78),e.aidAt&&t.owner===e.human&&Math.hypot(t.x-e.aidAt.x,t.y-e.aidAt.y)<4&&(i*=.94),i*cx(e,t)}function iM(n){for(const e of n.units){if(!e.alive||e.hp>0)continue;const t=e.piece==="lcvp";Wl(n,e),t&&ju(n,e)}}function ju(n,e){for(let t=0;t<2;t++){const i=li(n,e.owner,"garand",e.x+(t===0?-.7:.7),e.y+.5);i&&(i.alive=!1,i.hp=0,i.down=n.time)}n.pendingAdvice.push({speaker:"NET",text:"The boat is hit. Men in the water.",source:"orders"})}function rM(n,e){if(n.supplyAt&&n.time-n.supplyTick>=5&&(n.players[0].supply+=8,n.supplyTick=n.time),!!n.aidAt)for(const t of n.units)!t.alive||t.owner!==n.human||Math.hypot(t.x-n.aidAt.x,t.y-n.aidAt.y)>4.5||(t.hp=Math.min(t.hpMax,t.hp+3*e),t.morale=Math.min(100,t.morale+2*e))}function sM(n,e){for(const t of n.waves){t.left-=e;const i=1-Math.max(0,t.left)/Math.max(.01,t.dur);if(t.y=t.fromY+(t.toY-t.fromY)*Math.max(0,Math.min(1,i)),t.x=t.toX,t.left>0)continue;const r=kx.find(s=>s.id===t.build);if(r){if(r.structure==="supply")n.supplyAt={x:t.toX,y:t.toY};else if(r.structure==="aid")n.aidAt={x:t.toX,y:t.toY};else if(r.piece){const s=li(n,n.human,r.piece,t.toX,t.toY);s&&(s.facing=0,s.turret=0,s.order="hold")}}}n.waves=n.waves.filter(t=>t.left>0)}function aM(n){const e=n.units.filter(i=>i.alive&&i.owner===n.human),t=n.units.filter(i=>i.alive&&i.owner!==n.human);for(const i of n.objectives){if(i.done)continue;const r=e.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius||i.line!=null&&o.y>=i.line&&o.kind!=="truck"),s=t.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius+.4);let a=!1;i.kind==="reach"&&(a=e.some(o=>o.kind!=="truck"&&(o.y>=(i.line??99)||Math.hypot(o.x-i.x,o.y-i.y)<=1.6))),i.kind==="clear"&&(a=r&&!s),i.kind==="hold"&&(a=r&&!t.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius+1)),a&&(i.done=!0,n.justDone.push(i.id),n.pendingAdvice.push({speaker:"NET",text:`${i.text}. Done.`,source:"orders"}),n.events.push({id:Qr++,kind:"objective",x:i.x,y:i.y,text:i.text,life:10,at:n.time}),!n.hq&&(i.id==="beach"||i.kind==="clear")&&(n.hq=!0,n.hqAt={x:i.x,y:i.id==="beach"?i.y:n.op.id==="omaha"?22.4:Math.min(i.y,12)},n.pendingAdvice.push({speaker:"STAFF",text:"Beachhead is in. You can build supply and an aid station.",source:"orders"})))}}function oM(n){n.op.id==="omaha"?n.objectives.length&&n.objectives.every(t=>t.done)&&(n.outcome="win",n.log.push("The draw exits and the crest are yours.")):n.op.id==="ramadi"&&n.cops>=2&&n.towns.some(t=>t.opinion[0]>25&&!t.risen)?(n.outcome="win",n.log.push("The outposts are in, and the neighborhood has not risen against you.")):n.op.id!=="ramadi"&&n.units.filter(i=>i.owner===1&&i.alive).length===0&&n.time>5&&(n.outcome="win"),n.units.filter(t=>t.owner===n.human&&t.alive).length===0&&n.waves.length===0&&(n.outcome="loss")}function ns(n,e,t,i){const r=pi(n.op),s=ya(r,t,i,.5),a=Qu(e);if(a!=="amphib"&&a!=="air"){const o=Math.round(s.y),l=Math.round(s.x);r.tiles[Math.max(0,o)*r.w+Math.max(0,l)]===2&&(s.y=Math.max(s.y,4.3))}return e.nx=s.x,e.ny=s.y,Math.hypot(s.x-e.x,s.y-e.y)<.35?(e.path=[],!0):(e.path=Hu(r,e.x,e.y,s.x,s.y,a,Xl(n)),e.path.length>0)}function ql(n,e){return n.units.filter(t=>e.includes(t.id)&&t.owner===n.human&&t.alive)}function ol(n,e){for(const t of ql(n,e))t.path=[],t.nx=t.x,t.ny=t.y,t.order="hold",t.target=null}function lM(n,e,t,i){const r=ql(n,e);if(!r.length)return"No one selected.";let s=!1;return r.forEach((a,o)=>{const l=(o%3-1)*.7,c=Math.floor(o/3)%2*.6;a.order="move",a.target=null,ns(n,a,t+l,i+c)&&(s=!0)}),s?null:"No way through. The bluff face is closed. Use a draw."}function cM(n,e,t){const i=Math.hypot(e.x-n.x,e.y-n.y)||1,r=Math.max(1.2,t*.78);if(i<=r)return{x:n.x,y:n.y};const s=(i-r)/i;return{x:n.x+(e.x-n.x)*s,y:n.y+(e.y-n.y)*s}}function hM(n,e){const t=ql(n,e);if(!t.length)return"No one selected.";for(const i of t){const r=(n.known[i.owner]??[]).slice().sort((o,l)=>Math.hypot(o.x-i.x,o.y-i.y)-Math.hypot(l.x-i.x,l.y-i.y))[0];let s=i.x,a=Math.max(4.3,i.y-5);if(r){const o=Math.hypot(i.x-r.x,i.y-r.y)||1;s=i.x+(i.x-r.x)/o*5,a=i.y+(i.y-r.y)/o*5}i.role!=="defend"&&(a=Math.max(4.2,a)),i.order="move",i.target=null,ns(n,i,s,a)}return null}function uM(n,e){const t=rl(e);return t?n.players[0].supply<t.cost?"Need supply.":(n.players[0].supply-=t.cost,n.log.push(t.name),n.pendingAdvice.push({speaker:"Intel",text:sl(t,n.op.era),source:"MILDEC"}),null):"No such card."}function Mn(n,e,t,i,r,s){n.radio.push({who:e,text:t,clip:i,say:t,pitch:r,rate:s})}function nr(n,e,t,i,r){const s=n.requests.findIndex(h=>h.id===e);if(s<0)return"That call is gone.";const a=n.requests[s];if(t==="redirect")return n.aim=a.id,Mn(n,a.who,`${a.who}, mark the target.`,"clarify",.94,1),"pick";n.requests.splice(s,1),n.aim===e&&(n.aim=null);const o=n.units.find(h=>h.id===a.unitId&&h.alive),l=i??a.x,c=r??a.y;if(t==="deny")return Mn(n,a.who,`${a.who}, negative. Hold what you have.`,"holding",.9,1),o&&ol(n,[o.id]),null;if(t==="hold")return Mn(n,a.who,`${a.who}, hold.`,"holding",.92,.98),o&&ol(n,[o.id]),null;if(a.kind==="naval")n.strikes.push({at:n.time+4,x:l,y:c,r:2.6,dmg:80,weapon:"naval"}),Mn(n,"NAVAL",`Shot, grid ${l.toFixed(0)}-${c.toFixed(0)}.`,"roger",.78,.92);else if(a.kind==="smoke")o&&o.smokes>0?Vl(n,o,"Smoke out."):n.smokes.push({id:Qr++,x:l,y:c,r:1.2,life:26,max:26,color:"#d2b84a",vx:0,vy:0,label:"Smoke",role:"marker"}),Mn(n,a.who,`${a.who}, smoke is out.`,"roger",.95,1);else if(a.kind==="medic")o&&n.heals.push({id:o.id,until:n.time+14}),Mn(n,a.who,`${a.who}, medic is with you.`,"roger",.96,1);else if(a.kind==="ammo")o&&(o.supply=100),n.players[n.human].supply+=15,Mn(n,a.who,`${a.who}, ammo on the mark.`,"roger",.94,1);else if(a.kind==="reinforcements"){const h=li(n,n.human,"garand",l,Math.max(4.2,c));h&&(h.facing=0,h.turret=0),Mn(n,a.who,"Wave is on the beach.","moving",.9,1)}else a.kind==="fallback"?(o&&hM(n,[o.id]),Mn(n,a.who,`${a.who}, falling back.`,"extract",.9,1)):a.kind==="assault"&&(o&&(o.order="attack",ns(n,o,l,c)),Mn(n,a.who,`${a.who}, assaulting the draw.`,"moving",.98,1.04));return null}const dM=2,fM=3,ll=0,pM=4,Yl=7,ed="af-map-draft";function mM(){return{title:"New map",size:Bl,ground:"beach"}}function gM(){try{const n=JSON.parse(localStorage.getItem(ed)||""),e=n.size&&Mv(n.size)?n.size:Bl,t=n.ground==="city"||n.ground==="valley"||n.ground==="beach"?n.ground:"beach";return{title:n.title||"New map",size:e,ground:t}}catch{return mM()}}function _M(n){localStorage.setItem(ed,JSON.stringify(n))}function vM(n){const e=aa(n.size);return n.ground==="city"?MM(e.w,e.h,n.title):n.ground==="valley"?yM(e.w,e.h,n.title):xM(e.w,e.h,n.title)}function xM(n,e,t){const i=new Uint8Array(n*e),r=new Float32Array(n*e),s=Math.round(e*.18),a=Math.round(e*.38),o=Math.round(e*.62),l=[.22,.5,.78].map(c=>Math.round(c*(n-1)));for(let c=0;c<e;c++)for(let h=0;h<n;h++){const u=c*n+h,d=l.some(f=>Math.abs(h-f)<=1);if(c<s)i[u]=dM,r[u]=-.6;else if(c<a)i[u]=fM,r[u]=(c-s)/Math.max(1,a-s)*.2;else if(c<o){i[u]=d?Yl:ll;const f=(c-a)/Math.max(1,o-a);r[u]=d?.3+f*1.2:.4+f*2.2}else i[u]=ll,r[u]=2.5}return{w:n,h:e,tiles:i,heights:r,note:`${t} at ${n} by ${e}. Generated beach. Not a surveyed coast.`}}function MM(n,e,t){const i=new Uint8Array(n*e),r=new Float32Array(n*e),s=Math.max(4,Math.round(n/10)),a=Math.max(4,Math.round(e/8));for(let o=0;o<e;o++)for(let l=0;l<n;l++){const c=o*n+l;i[c]=l%s===0||o%a===0?Yl:pM,r[c]=.05}return{w:n,h:e,tiles:i,heights:r,note:`${t} at ${n} by ${e}. Generated streets. Not a surveyed city.`}}function yM(n,e,t){const i=new Uint8Array(n*e),r=new Float32Array(n*e),s=n/2;for(let a=0;a<e;a++)for(let o=0;o<n;o++){const l=a*n+o,c=Math.abs(o-s);i[l]=c<Math.max(2,n*.06)?Yl:ll,r[l]=c*.12}return{w:n,h:e,tiles:i,heights:r,note:`${t} at ${n} by ${e}. Generated valley. Not a surveyed spur.`}}let ye=null,ri=null,fn=null,Ve=null,Yn=null,dn=null,Vs=null,ci=null,Lh=!1,td=1,cl={x:16,y:8},ro=!1;const nd=[];let Nh=0,Ih=0;function SM(){return window.AudioContext||window.webkitAudioContext}function wM(){const n=()=>{Kn()};window.addEventListener("pointerdown",n,{capture:!0}),window.addEventListener("touchend",n,{capture:!0}),window.addEventListener("keydown",n,{capture:!0})}function Kn(){const n=SM();if(n){if(!ye){ye=new n,ri=ye.createGain(),fn=ye.createGain(),Ve=ye.createGain(),Yn=ye.createGain(),dn=ye.createGain(),Vs=ye.createAnalyser(),Vs.fftSize=1024,fn.connect(ri),Ve.connect(ri),Yn.connect(ri),dn.connect(ri),ri.connect(Vs),Vs.connect(ye.destination);const e=ye.createBuffer(1,ye.sampleRate*2,ye.sampleRate),t=e.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;ci=e}ye.state==="suspended"&&ye.resume(),bM(),ye.state,ye.state==="running"&&id()}}function bM(){if(!ye||!ri||!fn||!Ve||!Yn||!dn)return;const n=oi(),e=Ei(n.master,0,1);ri.gain.value=e,fn.gain.value=Ei(n.music,0,1),Ve.gain.value=Ei(n.sfx,0,1),Yn.gain.value=Ei(n.voice,0,1),dn.gain.value=Ei(n.ambient,0,1)}let ua="none",Zs=0,da=null;function id(){!ye||ye.state!=="running"||(ua==="beach"&&!Lh&&(Lh=!0,NM()),ua==="room"&&EM())}function hl(n){n==="beach"&&TM(),ua=n,Kn(),id()}function Dh(){return!!ye&&ye.state==="running"}function EM(){if(!ye||!fn||!ci||da)return;const n=ye.createBufferSource();n.buffer=ci,n.loop=!0;const e=ye.createBiquadFilter();e.type="highpass",e.frequency.value=900;const t=ye.createGain();t.gain.value=.035,n.connect(e),e.connect(t),t.connect(fn),n.start(),da=n;const i=()=>{ua!=="room"||!fn||(Et(fn,1400,.025,.015,"square"),Math.random()<.18&&Tt(fn,.02,.07,500,2400),Math.random()<.12&&Et(fn,42,.07,.7,"sine"),Zs=window.setTimeout(i,1e3))};i()}function TM(){Zs&&window.clearTimeout(Zs),Zs=0;try{da?.stop()}catch{}da=null}function AM(){Kn(),!(!ye||!Ve||ye.state!=="running")&&(Et(Ve,196,.11,.42,"sawtooth"),Et(Ve,294,.07,.32,"triangle"),Tt(Ve,.14,.07,180,2200))}function rd(){Kn(),!(!ye||!Ve||ye.state!=="running")&&Et(Ve,740,.045,.035,"square")}function RM(n,e,t){cl={x:n,y:e},td=Ei(1.35-t/68,.28,1.25)}function Ei(n,e,t){return Math.max(e,Math.min(t,n))}function CM(n,e){const i=1/(1+Math.hypot(n-cl.x,e-cl.y)*.09);return Ei(i*td,.05,1.3)}function $l(n,e,t,i,r){if(!ye)return null;const s=ye.createGain(),a=ye.currentTime;return s.gain.setValueAtTime(1e-4,a),s.gain.exponentialRampToValueAtTime(Math.max(.001,e),a+t),s.gain.setValueAtTime(Math.max(.001,e*.7),a+t+i),s.gain.exponentialRampToValueAtTime(1e-4,a+t+i+r),s.connect(n),s}function Tt(n,e,t,i,r){if(!ye||!ci)return;const s=ye.createBufferSource();s.buffer=ci;const a=ye.createBiquadFilter();a.type="highpass",a.frequency.value=i;const o=ye.createBiquadFilter();o.type="lowpass",o.frequency.value=r;const l=$l(n,e,.005,t*.25,t);l&&(s.connect(a),a.connect(o),o.connect(l),s.start(),s.stop(ye.currentTime+t+.05))}function Et(n,e,t,i,r="sine"){if(!ye)return;const s=ye.createOscillator();s.type=r,s.frequency.setValueAtTime(e,ye.currentTime);const a=$l(n,t,.008,i*.2,i);a&&(s.connect(a),s.start(),s.stop(ye.currentTime+i+.02))}function Uh(n,e,t,i,r){if(!ye)return;const s=ye.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(e,ye.currentTime),s.frequency.exponentialRampToValueAtTime(Math.max(40,t),ye.currentTime+r);const a=ye.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=4;const o=$l(n,i,.02,r*.5,r*.4);o&&(s.connect(a),a.connect(o),s.start(),s.stop(ye.currentTime+r+.05))}function PM(n){if(Kn(),!(!ye||!Ve||ye.state!=="running"))for(const e of n){const t=Zu[e.weapon],i=CM(e.x,e.y);LM(t,i,e),e.weapon}}function LM(n,e,t){if(!Ve)return;const i=n?.id??t.weapon;if(t.ping&&Et(Ve,3100,.18*e,.28,"sine"),t.bolt&&(window.setTimeout(()=>Tt(Ve,.12*e,.05,180,900),280),window.setTimeout(()=>Tt(Ve,.1*e,.04,220,1100),460)),i==="mg42"){Tt(Ve,.22*e,.028,900,5200);return}if(i==="m1919"||i==="bar"){Tt(Ve,.26*e,.055,350,2800),Et(Ve,140,.08*e,.05,"triangle");return}if(i==="thompson"||i==="mp40"){Tt(Ve,.2*e,.04,500,3400);return}if(i==="garand"||i==="g43"||i==="carbine"){Tt(Ve,.32*e,.07,280,2400),Et(Ve,i==="carbine"?180:130,.1*e,.06,"triangle");return}if(i==="kar98"){Tt(Ve,.38*e,.09,250,2200),Et(Ve,110,.14*e,.08,"sine");return}if(i==="flak88"||t.weapon==="flak88"){Tt(Ve,.55*e,.04,1200,7e3),Et(Ve,90,.28*e,.22,"sine");return}if(i==="naval"){Et(Ve,48,.4*e,.7,"sine"),Tt(Ve,.35*e,.45,40,280);return}if(n?.cannon==="75"||i==="gun75"||i==="sherman75"){Et(Ve,70,.34*e,.35,"sine"),Tt(Ve,.3*e,.18,80,600);return}if(n?.cannon==="50"){Et(Ve,95,.26*e,.2,"triangle"),Tt(Ve,.28*e,.1,200,1400);return}if(t.mortar||n?.mortar){Et(Ve,80,.3*e,.18,"sine"),window.setTimeout(()=>Uh(Ve,420,1700,.12*e,1.1),180),window.setTimeout(()=>{Et(Ve,60,.36*e,.4,"sine"),Tt(Ve,.28*e,.25,60,400)},1400);return}if(t.scream||n?.scream){Uh(Ve,220,1900,.16*e,1.15),window.setTimeout(()=>{Et(Ve,55,.3*e,.35,"sine"),Tt(Ve,.22*e,.2,70,500)},1200);return}if(i==="bazooka"){Tt(Ve,.4*e,.12,100,800),Et(Ve,70,.2*e,.2,"sine");return}Tt(Ve,.25*e,.06,300,2500)}function NM(){if(!ye||!dn||!fn||!ci)return;const n=ye.createBufferSource();n.buffer=ci,n.loop=!0;const e=ye.createBiquadFilter();e.type="lowpass",e.frequency.value=520;const t=ye.createGain();t.gain.value=.18,n.connect(e),e.connect(t),t.connect(dn),n.start();const i=ye.createBufferSource();i.buffer=ci,i.loop=!0;const r=ye.createBiquadFilter();r.type="bandpass",r.frequency.value=340,r.Q.value=.6;const s=ye.createGain();s.gain.value=.05,i.connect(r),r.connect(s),s.connect(dn),i.start();const a=ye.createOscillator();a.type="sine",a.frequency.value=55;const o=ye.createGain();o.gain.value=.015,a.connect(o),o.connect(fn),a.start();const l=()=>{if(!ye||!dn)return;window.setTimeout(l,400);const c=ye.currentTime;c>Nh&&(Nh=c+7+Math.random()*9,Et(dn,1500+Math.random()*600,.05,.35,"sine"),Et(dn,1800+Math.random()*400,.03,.22,"sine")),c>Ih&&(Ih=c+5+Math.random()*6,Et(dn,52,.06,.45,"sine"),Tt(dn,.04,.2,40,240))};l()}function so(n){Kn(),nd.push(n),sd()}async function sd(){if(ro)return;const n=nd.shift();if(!n||!ye||!Yn)return;ro=!0,Fh();const e=n.clip?await IM(n.clip):null;e&&ye.state==="running"?await DM(e):(UM(n),await Oh(Math.min(4200,900+n.text.length*45))),Fh(),await Oh(180),ro=!1,sd()}const Tr=new Map;async function IM(n){if(!ye)return null;if(Tr.has(n))return Tr.get(n)??null;try{const e=await fetch(`/audio/v/us_steady/calm/${n}.m4a`);if(!e.ok)return Tr.set(n,null),null;const t=await e.arrayBuffer(),i=await ye.decodeAudioData(t.slice(0));return Tr.set(n,i),i}catch{return Tr.set(n,null),null}}function DM(n){return new Promise(e=>{if(!ye||!Yn){e();return}const t=ye.createBufferSource();t.buffer=n;const i=ye.createBiquadFilter();i.type="bandpass",i.frequency.value=1400,i.Q.value=.7;const r=ye.createBiquadFilter();r.type="highpass",r.frequency.value=280;const s=ye.createGain();s.gain.value=.9,t.connect(r),r.connect(i),i.connect(s),s.connect(Yn),t.onended=()=>e(),t.start()})}function Fh(){Yn&&Tt(Yn,.2,.03,800,3200)}function UM(n){const e=window.speechSynthesis;if(!(!e||!n.say&&!n.text))try{const t=new SpeechSynthesisUtterance(n.say||n.text);t.lang="en-US",t.pitch=n.pitch,t.rate=n.rate;const i=e.getVoices(),r=i.find(s=>/en[-_]US/i.test(s.lang))??i.find(s=>s.lang.toLowerCase().startsWith("en"));r&&(t.voice=r),e.speak(t)}catch{}}function Oh(n){return new Promise(e=>window.setTimeout(e,n))}const FM=[{id:"career",title:"Career"},{id:"campaign",title:"War Campaign"},{id:"story",title:"Story"},{id:"operations",title:"Operations",ops:!0},{id:"battle",title:"Battle",play:!0},{id:"multi",title:"Multiplayer"},{id:"maps",title:"Map Builder"},{id:"options",title:"Options"}];function OM(n){const e=gM();n.replaceChildren();const t=document.createElement("b");t.textContent="Map Builder";const i=document.createElement("span"),r=document.createElement("span");r.className="war-sizes";const s=()=>{const a=aa(e.size),o=vM(e);i.textContent=`${a.label}, ${o.w} by ${o.h}. Painting is still coming. The generator uses this footprint.`};for(const a of xv){const o=document.createElement("button");o.type="button",o.textContent=aa(a).label,o.classList.toggle("on",a===e.size),o.addEventListener("click",()=>{rd(),e.size=a,_M(e),r.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l===o)),s()}),r.appendChild(o)}n.append(t,i,r),s()}function ad(n,e){const t=oa("omaha"),i=t?Mx(t):{text:"The draws are the way off the beach.",source:"omaha-afa"},r=document.createElement("section");r.className="war-room",r.innerHTML=`
    <div class="war-ui">
      <div class="war-brand">
        <canvas class="war-emblem" width="72" height="72"></canvas>
        <div>
          <h1>${bi.gameTitle}</h1>
          <p class="war-rule"><i></i><b>★</b><i></i></p>
        </div>
      </div>
      <nav class="war-nav" hidden></nav>
      <aside class="war-rank">
        <canvas width="54" height="64"></canvas>
        <div>
          <b>RANK 12</b>
          <strong>STAFF SERGEANT</strong>
          <span class="xp"><i></i></span>
          <small>3,250 / 5,000 XP</small>
        </div>
      </aside>
      <article class="desk-note">
        <h2>PACIFIC THEATER</h2>
        <p class="fact"></p>
        <cite></cite>
        <div class="bar"><span></span></div>
      </article>
      <footer class="war-foot"><i></i><span>U.S. MARINE CORPS</span><i></i><b>★</b></footer>
      <p class="war-soon" hidden></p>
      <button type="button" class="tap-begin">Tap to begin</button>
    </div>`,n.appendChild(r);const s=r.querySelector(".war-emblem");HM(s.getContext("2d"));const a=r.querySelector(".war-rank canvas");VM(a.getContext("2d"));const o=r.querySelector(".fact"),l=r.querySelector("cite");o.textContent=i.text,l.textContent=i.source;const c=r.querySelector(".war-nav"),h=r.querySelector(".war-soon"),u=r.querySelector(".tap-begin"),d=r.querySelector(".bar span"),f=r.querySelector(".desk-note");for(const v of FM){const b=document.createElement("button");b.type="button",b.className="war-item"+(v.play?" on":""),b.textContent=v.title,b.addEventListener("click",()=>{if(rd(),h.hidden=!0,v.play||v.ops){e.onPlay();return}if(v.id==="options"){e.onOptions();return}if(h.hidden=!1,v.id==="maps"){OM(h);return}h.textContent=v.soon??`${v.title} — Coming soon.`}),c.appendChild(b)}const g=kM(r);let M=!e.loading;const m=()=>{u.hidden=!0,M&&!e.loading&&(c.hidden=!1),hl("room"),AM()};e.immediate||Dh()?(u.hidden=!0,e.loading||(c.hidden=!1),Dh()&&hl("room")):(c.hidden=!0,u.addEventListener("click",()=>{Kn(),m()})),e.loading?(c.hidden=!0,f.classList.add("show")):(f.classList.add("show"),window.setTimeout(()=>f.classList.remove("show"),4200));const p={root:r,setLoad:v=>{d.style.width=`${Math.round(Math.max(0,Math.min(1,v))*100)}%`,f.classList.add("show")},showMenu:()=>{M=!0,c.hidden=!u.hidden,f.classList.remove("show")},destroy:()=>{g.stop(),r.remove()}};return r.querySelector(".war-foot").addEventListener("click",()=>e.onSources()),p}function kM(n){const e=document.createElement("canvas");e.className="war-canvas",n.prepend(e);const t=new Ou({canvas:e,antialias:!0});t.setPixelRatio(Math.min(1.5,devicePixelRatio||1)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=jr,t.outputColorSpace=vt,t.shadowMap.enabled=!0;const i=new uu;i.background=new ke(460293),i.fog=new Pl(460293,4.5,11);const r=new cn(38,window.innerWidth/window.innerHeight,.1,30),s=new wu(2761756,525828,.35);i.add(s);const a=new Fl(16757082,18,7,1.6);a.position.set(1.05,1.15,.15),a.castShadow=!0,i.add(a);const o=new re(new ga(.28,.32,16,1,!0),new je({color:1709586,side:kt,roughness:.6,metalness:.4}));o.position.set(1.05,1.28,.15),i.add(o);const l=new re(new Bt(.06,10,8),new mt({color:16765600}));l.position.copy(a.position),i.add(l);const c=new je({color:5913380,roughness:.78});new Su().load("/textures/wood_diff.jpg",T=>{T.colorSpace=vt,T.wrapS=T.wrapT=hi,T.repeat.set(2,2),c.map=T,c.needsUpdate=!0});const h=new re(new Oe(5.4,.14,3.1),c);h.position.set(.35,-.07,0),h.receiveShadow=!0,i.add(h);const u=Wu(2.7,1.55,2.5);u.root.position.set(.35,0,0),i.add(u.root);const d=new re(new wn(1.7,1.15),new je({map:BM(),roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(.72,.01,.15),d.receiveShadow=!0,i.add(d);const f=new je({map:GM(),color:13153418,roughness:.7}),g=[[.25,.05],[.55,.22],[.9,-.05],[1.15,.28],[.4,-.28]];for(const[T,E]of g){const P=new re(new Oe(.12,.12,.12),f);P.position.set(T,.08,E),P.castShadow=!0,i.add(P)}const M=new re(new _a(.28,.045,12,28),new je({color:13017434,metalness:.85,roughness:.28})),m=new re(new Fi(.24,28),new mt({map:zM(),side:kt}));m.position.set(.05,.34,.55),m.rotation.x=-.4,i.add(m),M.position.copy(m.position),M.rotation.copy(m.rotation),i.add(M);const p=new gt,v=70,b=new Float32Array(v*3);for(let T=0;T<v;T++)b[T*3]=(Math.random()-.4)*3,b[T*3+1]=Math.random()*1.6,b[T*3+2]=(Math.random()-.5)*2;p.setAttribute("position",new tn(b,3));const S=new Jo(p,new sa({color:16769208,size:.015,transparent:!0,opacity:.55}));i.add(S);let R=!0;const A=new cp,_=()=>{if(!R)return;const T=A.getElapsedTime();a.intensity=16+Math.sin(T*13)*.45+(Math.random()<.015?2.4:0),u.update(T),r.position.set(-.55+Math.sin(T*.13)*.06,1.42+Math.sin(T*.09)*.03,2.15),r.lookAt(.35,.12,.05);const E=S.geometry.attributes.position;for(let P=0;P<v;P++){let N=E.getY(P)+.004;N>1.7&&(N=.05),E.setY(P,N)}E.needsUpdate=!0,t.render(i,r),requestAnimationFrame(_)},x=()=>{r.aspect=window.innerWidth/Math.max(1,window.innerHeight),r.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",x),_(),{stop:()=>{R=!1,window.removeEventListener("resize",x),t.dispose()}}}function BM(){const n=document.createElement("canvas");n.width=1024,n.height=680;const e=n.getContext("2d");e.fillStyle="#d9c7a2",e.fillRect(0,0,1024,680),e.strokeStyle="rgba(90,70,40,0.25)";for(let i=0;i<16;i++)e.beginPath(),e.moveTo(40,40+i*38),e.lineTo(980,30+i*40),e.stroke();e.fillStyle="rgba(70,90,70,0.35)",e.beginPath(),e.ellipse(220,220,90,50,.4,0,Math.PI*2),e.ellipse(480,300,140,70,-.2,0,Math.PI*2),e.ellipse(760,180,70,40,.3,0,Math.PI*2),e.fill(),e.fillStyle="#5a4632",e.font="600 42px Palatino, Georgia, serif",e.fillText("PACIFIC THEATER",48,80),e.font="18px Palatino, Georgia, serif",e.fillText("A drawn table map. Not a chart.",48,112);const t=new hr(n);return t.colorSpace=vt,t}function zM(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.beginPath(),e.arc(128,128,124,0,Math.PI*2),e.clip();for(let i=0;i<13;i++)e.fillStyle=i%2?"#f4f0e6":"#b22234",e.fillRect(0,256/13*i,256,256/13+1);e.fillStyle="#3c3b6e",e.fillRect(0,0,112,138),e.fillStyle="#f4f0e6";for(let i=0;i<5;i++)for(let r=0;r<6;r++)e.beginPath(),e.arc(12+r*16,16+i*24,2.1,0,Math.PI*2),e.fill();const t=new hr(n);return t.colorSpace=vt,t}function GM(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d");e.fillStyle="#6a4a2c",e.fillRect(0,0,64,64),e.fillStyle="#f0e2c0",e.beginPath();for(let i=0;i<10;i++){const r=-Math.PI/2+i*Math.PI/5,s=i%2===0?22:9,a=32+Math.cos(r)*s,o=32+Math.sin(r)*s;i===0?e.moveTo(a,o):e.lineTo(a,o)}e.closePath(),e.fill();const t=new hr(n);return t.colorSpace=vt,t}function HM(n){n.clearRect(0,0,72,72),n.strokeStyle="#d4af5a",n.lineWidth=2,n.strokeRect(8,8,56,56),n.fillStyle="#e6d7b8",n.beginPath(),n.moveTo(36,16),n.lineTo(42,30),n.lineTo(56,32),n.lineTo(46,42),n.lineTo(49,56),n.lineTo(36,48),n.lineTo(23,56),n.lineTo(26,42),n.lineTo(16,32),n.lineTo(30,30),n.closePath(),n.fill()}function VM(n){n.clearRect(0,0,54,64),n.fillStyle="#1c2430",n.fillRect(6,4,42,56),n.strokeStyle="#d4af5a",n.strokeRect(6,4,42,56),n.fillStyle="#e6d7b8";for(let e=0;e<3;e++)n.beginPath(),n.moveTo(14,40-e*8),n.lineTo(27,28-e*8),n.lineTo(40,40-e*8),n.lineTo(36,40-e*8),n.lineTo(27,33-e*8),n.lineTo(18,40-e*8),n.fill();n.beginPath(),n.arc(27,16,4,0,Math.PI*2),n.fill()}const kh=[{id:"nimitz-uncommon-valor",text:"Among the Americans who served on Iwo Island, uncommon valor was a common virtue.",speaker:"Fleet Admiral Chester W. Nimitz",work:"CINCPOA Communiqué No. 300",era:"ww2",nation:"usa",branch:"navy",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/battle-of-iwo-jima/iwo-jima-sailors-view.html",citation:"Naval History and Heritage Command, reprint of the 16 March 1945 communiqué."},{id:"churchill-the-few",text:"Never in the field of human conflict was so much owed by so many to so few.",speaker:"Winston Churchill",work:"House of Commons, 20 August 1940",era:"ww2",nation:"uk",branch:"air",sourceUrl:"https://api.parliament.uk/historic-hansard/commons/1940/aug/20/war-situation",citation:"Hansard, HC Deb 20 August 1940, vol. 364."},{id:"kohima-epitaph",text:"When you go home, tell them of us and say, for your tomorrow, we gave our today.",speaker:"British 2nd Division memorial, Kohima War Cemetery",work:"Inscription on the 2nd Division memorial",era:"ww2",nation:"uk",branch:"army",sourceUrl:"https://www.cwgc.org/visit-us/find-cemeteries-memorials/cemetery-details/2058100/kohima-war-cemetery/",citation:"Commonwealth War Graves Commission. The earlier 1919 wording is John Maxwell Edmonds; this is the cemetery inscription."},{id:"olive-mates",text:"So many of my mates are dead and gone, were killed in the war.",speaker:"Billy Olive",work:"Veterans History Project interview, 14 August 2004",era:"ww2",nation:"usa",branch:"army",sourceUrl:"https://tile.loc.gov/storage-services/service/vhp/1259/125909/pd0001.pdf",citation:"Library of Congress, Veterans History Project. Company L, 378th Infantry, 95th Division."},{id:"kellogg-brother",text:"You're happy you're home, but you're sad for your brother and your friends that you left over there and -- it's hard to explain.",speaker:"Raymond E. Kellogg",work:"Veterans History Project interview",era:"ww2",nation:"usa",branch:"army",sourceUrl:"https://www.loc.gov/item/afc2001001.01499/",citation:"Library of Congress, Veterans History Project. Technician Five, 504th Military Police Battalion."},{id:"korea-freedom",text:"Freedom Is Not Free.",speaker:"Korean War Veterans Memorial",work:"Granite inscription, National Mall",era:"korea",nation:"usa",branch:"joint",sourceUrl:"https://www.nps.gov/kowa/kowahome.htm",citation:"National Park Service. The wall does not name an author. It is the memorial’s own line, not a soldier’s speech."},{id:"willink-remember-us",text:"Live a life that honors us, the fallen heroes. Remember us.",speaker:"Jocko Willink",work:"The Fallen Soldier",era:"gwot",nation:"usa",branch:"navy",sourceUrl:"https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf",citation:"Transcript PDF. The next sentence in the transcript is “And make every day...Memorial Day.” The honor roll uses only the two sentences above. He is not depicted in the game."},{id:"willink-remember-us-modern",text:"Live a life that honors us, the fallen heroes. Remember us.",speaker:"Jocko Willink",work:"The Fallen Soldier",era:"modern",nation:"usa",branch:"navy",sourceUrl:"https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf",citation:"Same transcript as the GWOT default. Present-day battles use it until a checked present-day speech is added."}],Bh="af-memorial-quote";function WM(n,e){const t=kh.filter(s=>s.era===n),i=t.length?t:kh.filter(s=>s.era==="gwot"),r=i.filter(s=>s.nation===e);return r.length?r.concat(i.filter(s=>s.nation!==e)):i}function XM(n,e){const t=WM(n,e);let i=0;try{i=Number(localStorage.getItem(Bh)??"0")||0,localStorage.setItem(Bh,String(i+1))}catch{i=0}return(n==="gwot"||n==="modern")&&i%t.length===0?t.find(r=>r.id.startsWith("willink"))??t[0]:t[i%t.length]}const zh=[{id:"monteith",rank:"First Lieutenant",name:"Jimmie W. Monteith Jr.",unit:"16th Infantry, 1st Infantry Division",died:"6 June 1944",place:"Near Colleville-sur-Mer, France",award:"Medal of Honor",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"Congressional Medal of Honor Society",sourceUrl:"https://www.cmohs.org/recipients/jimmie-w-monteith"},{id:"benn",rank:"Technical Sergeant",name:"William R. Benn Jr.",unit:"16th Infantry Regiment, 1st Infantry Division",died:"6 June 1944",place:"Omaha Beach, France",award:"Distinguished Service Cross, Silver Star, Purple Heart",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"American Battle Monuments Commission",sourceUrl:"https://www.abmc.gov/news-events/news/remembered-across-generations-tech-sgt-william-r-benn-jr-at-cambridge-american-cemetery/"},{id:"peregory",rank:"Technical Sergeant",name:"Frank D. Peregory",unit:"Company K, 116th Infantry, 29th Infantry Division",died:"14 June 1944",place:"France. The Medal of Honor action was at Grandcamp on 8 June.",award:"Medal of Honor",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"Congressional Medal of Honor Society",sourceUrl:"https://www.cmohs.org/recipients/frank-d-peregory"},{id:"murphy",rank:"Lieutenant",name:"Michael P. Murphy",unit:"Naval Special Warfare Task Unit Afghanistan",died:"28 June 2005",place:"Near Asadabad, Konar Province, Afghanistan",award:"Medal of Honor",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"U.S. Navy Medal of Honor citation",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-P-MURPHY/"},{id:"dietz",rank:"Gunner's Mate Second Class",name:"Danny Dietz",mos:"Gunner's Mate",unit:"Navy SEAL",died:"28 June 2005",place:"Near Asadabad, Afghanistan, on Operation Red Wings",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"U.S. Navy account of Operation Red Wings, on the Murphy citation page",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-P-MURPHY/"},{id:"axelson",rank:"Sonar Technician (Surface) Second Class",name:"Matthew G. Axelson",mos:"Sonar Technician (Surface)",unit:"SEAL Delivery Vehicle Team 1",died:"28 June 2005",place:"Afghanistan, Operation Red Wings",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command caption; Navy file photo on the Murphy page names SEAL Delivery Vehicle Team 1",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"healy",rank:"Senior Chief Information Systems Technician",name:"Daniel R. Healy",mos:"Information Systems Technician",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"suh",rank:"Quartermaster Second Class",name:"James Suh",mos:"Quartermaster",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"patton-eric",rank:"Machinist's Mate Second Class",name:"Eric S. Patton",mos:"Machinist's Mate",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"monsoor",rank:"Master-at-Arms Second Class",name:"Michael A. Monsoor",mos:"Master-at-Arms",unit:"Naval Special Warfare Task Group Arabian Peninsula",died:"29 September 2006",place:"Ar Ramadi, Iraq",award:"Medal of Honor",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["ramadi"],era:"gwot",nation:"usa",source:"U.S. Navy Medal of Honor citation",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-A-MONSOOR/"},{id:"marc-lee",rank:"Aviation Ordnanceman Second Class",name:"Marc Alan Lee",mos:"AO — Aviation Ordnanceman",unit:"SEAL Team 3",died:"2 August 2006",place:"Ramadi, Iraq",award:"Silver Star",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["ramadi"],era:"gwot",nation:"usa",source:"National Navy UDT-SEAL Museum memorial wall",sourceUrl:"https://www.navysealmuseum.org/memorial-wall/global-war-on-terror/marc-alan-lee"},{id:"schwarz",rank:"Lance Corporal",name:"Michael A. Schwarz",unit:"Company A, 1st Battalion, 6th Marine Regiment",died:"27 November 2006",place:"Ar Ramadi, Iraq",branch:"usmc",branchMark:"usmc",unitMark:"usmc",ops:["ramadi"],era:"gwot",nation:"usa",source:"I Marine Expeditionary Force",sourceUrl:"https://www.imef.marines.mil/Media-Room/Stories/Article/Article/534637/16-mourns-fallen-warrior-in-ramadi/"}],Gh="af-memorial-roll";function qM(n,e){const t=zh.filter(l=>l.ops.includes(n)),i=t.length?t:zh.filter(l=>l.era===e&&l.nation==="usa");if(!i.length)return[];let r=0;try{r=Number(localStorage.getItem(Gh)??"0")||0,localStorage.setItem(Gh,String(r+1))}catch{r=0}const s=Math.min(5,Math.max(3,Math.min(4,i.length))),a=Math.min(s,i.length),o=[];for(let l=0;l<a;l++)o.push(i[(r+l)%i.length]);return o}function YM(n,e){return XM(n==="modern"?"modern":n==="vietnam"?"vietnam":n==="ww2"?"ww2":"gwot","usa")}function $M(n,e,t){if(n.clearRect(0,0,t,t),n.fillStyle="#1a2433",n.fillRect(0,0,t,t),n.strokeStyle="#c6b48a",n.lineWidth=2,n.strokeRect(3,3,t-6,t-6),n.strokeStyle="#e6d7c3",n.fillStyle="#e6d7c3",e==="us-army"){n.beginPath(),n.moveTo(t/2,10);for(let i=0;i<5;i++){const r=-Math.PI/2+i*2*Math.PI/5,s=r+Math.PI/5;n.lineTo(t/2+Math.cos(r)*16,t/2+Math.sin(r)*16),n.lineTo(t/2+Math.cos(s)*7,t/2+Math.sin(s)*7)}n.closePath(),n.fill()}else e==="us-navy"||e==="seals"?(n.beginPath(),n.arc(t/2,18,7,Math.PI,0),n.stroke(),n.beginPath(),n.moveTo(t/2,18),n.lineTo(t/2,t-14),n.moveTo(t/2-10,t-22),n.lineTo(t/2+10,t-22),n.stroke()):(n.beginPath(),n.arc(t/2,t/2,12,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(t/2,12),n.lineTo(t/2,t-12),n.stroke())}function Hh(n,e){const t=document.createElement("canvas");t.width=64,t.height=64,t.className="mark",n.appendChild(t);const i=t.getContext("2d");if(!i)return;$M(i,e,64);const r=new Image;r.onload=()=>{r.naturalWidth>0&&i.drawImage(r,0,0,64,64)},r.src=`/insignia/${e}.png`}function KM(){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;const e=new n,t=[392,392,523,392,523,659,784,784,523,659,784,523,659,784,659,523,392,523],i=e.createGain();i.gain.value=.04,i.connect(e.destination),t.forEach((r,s)=>{const a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=r,a.connect(o),o.connect(i);const l=e.currentTime+.6+s*.42;o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(.8,l+.05),o.gain.exponentialRampToValueAtTime(.01,l+.4),a.start(l),a.stop(l+.42)}),window.setTimeout(()=>e.close().catch(()=>{}),12e3)}function ZM(n,e,t,i=!1){const r=document.createElement("section");r.className="memorial",r.innerHTML='<div class="mem-flag" aria-hidden="true"></div><div class="mem-cards"></div><blockquote class="mem-close"></blockquote><button type="button" class="mem-go" disabled>Tap to continue</button>';const s=r.querySelector(".mem-cards");e.forEach((c,h)=>{const u=document.createElement("article");u.className="mem-card",u.style.animationDelay=`${.4+h*.7}s`;const d=document.createElement("div");d.className="mem-marks",Hh(d,c.branchMark),Hh(d,c.unitMark),u.appendChild(d);const f=document.createElement("div"),g=c.mos?`<p class="mos">${c.mos}</p>`:"",M=c.award?`<p class="award">${c.award}</p>`:"";f.innerHTML=`<p class="rank">${c.rank}</p><h2>${c.name}</h2>${g}<p>${c.unit}</p><p>${c.died}</p><p>${c.place}</p>${M}`,u.appendChild(f),s.appendChild(u)});const a=r.querySelector(".mem-close");a.innerHTML=`<p>${t.text}</p><footer>— ${t.speaker}, “${t.work}”</footer>`,n.appendChild(r),i?r.classList.add("mem-ready"):window.setTimeout(()=>r.classList.add("mem-ready"),400);try{KM()}catch{}const o=r.querySelector("button"),l=i?400:4e3;return new Promise(c=>{window.setTimeout(()=>{o.disabled=!1;const h=()=>{r.remove(),c()};o.addEventListener("click",h),r.addEventListener("pointerdown",u=>{u.target.closest("button")||o.disabled||h()})},l)})}const JM=[{heading:"Always Faithful",lines:["TGSIC presents","Developed by Ortega & Co","Original table, figures, and flag drawings."]},{heading:"Honor roll",lines:["Names are taken from the citations stored on each card. They are not characters.","Jocko Willink, “The Fallen Soldier,” transcript: “Live a life that honors us, the fallen heroes. Remember us.”","https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf","Chester W. Nimitz, CINCPOA Communiqué No. 300, 16 March 1945. Naval History and Heritage Command.","Winston Churchill, House of Commons, 20 August 1940. Hansard, vol. 364.","Kohima War Cemetery, 2nd Division memorial. Commonwealth War Graves Commission.","Billy Olive and Raymond E. Kellogg. Library of Congress, Veterans History Project.","“Freedom Is Not Free.” Korean War Veterans Memorial. National Park Service.","Michael P. Murphy and Michael A. Monsoor. U.S. Navy Medal of Honor pages.","Matthew G. Axelson, Daniel R. Healy, James Suh, Eric S. Patton. Naval History and Heritage Command. Marcus Luttrell survived and is not listed.","Marc Alan Lee. National Navy UDT-SEAL Museum memorial wall.","Michael A. Schwarz. I Marine Expeditionary Force, 29 November 2006.","Jimmie W. Monteith Jr. and Frank D. Peregory. Congressional Medal of Honor Society.","William R. Benn Jr. American Battle Monuments Commission, 10 June 2026."]},{heading:"Weather",lines:["Weather data by Open-Meteo.com","https://open-meteo.com/en/license","CC BY 4.0"]},{heading:"Stand-in models",lines:["Every vehicle and figure is an original mesh. None is a licensed scan.","M4A1 is a rounded cast hull. M4A3 is a welded hull. The DD Sherman adds a canvas screen.","The StuG III is a low casemate. GWOT vehicles are silhouettes: Abrams, Bradley, M1114, a generic MRAP, Stryker, Apache, Predator, Reaper.","Replace a mesh by dropping a model in public/models using the piece id as the file name."]},{heading:"Sound",lines:["Gunfire, surf, wind, gulls, the match bed, and the war-room bed are original synthesis in the Web Audio API. No game audio was copied.","The war-room bed is a clock tick, radio-static noise, distant low booms, and a paper rustle. The title sting is a short synthesized brass fifth plus a snare noise. Menu clicks are a short square tick. Music and effects sliders control those buses. iOS starts them on Tap to begin.","Spoken lines use this project's own clips in public/audio/v when a line exists. Otherwise the browser speech synthesizer speaks, after the first tap.","Cadence follows published figures: M1 Garand aimed fire with an en-bloc ping on the eighth round, M1919 about 500 rpm, MG 42 about 1,200 rpm, Kar98k about 15 rpm with a bolt cycle, the 75mm and 88mm as single cracks, the 81mm as thump-whistle-impact, and the Nebelwerfer as a scream."]},{heading:"Omaha map",lines:["The beach is a schematic you can read from the sea inland. It is not a surveyed elevation model and it is not Copernicus or SRTM.","Sector order west to east (Charlie, Dog Green, Dog White, Dog Red, Easy Green, Easy Red, Fox Green, Fox Red), the five draws (D-1 Vierville, D-3 Les Moulins, E-1 St. Laurent, E-3 Colleville, F-1), and bluffs in the 100–170 foot band follow War Department, Omaha Beachhead (6 June–13 June 1944), American Forces in Action.","Widerstandsnester are spaced on that front so the fight stays readable. Positions are a layout, not a survey plot.","WN 72, at the D-1 Vierville exit: an 8.8 cm Pak 43/41 in a Regelbau 677 (surveys also write R677 or H677). The embrasure faces east along the beach, not out to sea, and a concrete cheek stands between the opening and the Channel. The type sheet gives that 677 a 56° traverse for the 8.8 cm. A 5 cm gun in a double embrasure could fire east or west along the sand. Steven Zaloga, Armored Attack 1944; Normandy bunker surveys; Yves Cordelle’s notes on the Vierville exit, including Michel Hardelay.","WN 61, on the beach just east of the E-3 Colleville draw: the other 8.8 cm Pak 43/41 in a Regelbau 677, embrasure west along the beach, same 56° design traverse, same seaward cheek. Zaloga describes the pair at the two ends of the landing zone. Ian R. Gumm’s survey of the German defences lists the WN 61 armament. Some lists call the casemate a 667. This table uses 677.","The 56° and 60° figures are the Regelbau type-sheet traverses (677 for the 8.8 cm, 669 for a field gun), as summarized from the Typenheft. They are not angles measured inside the Omaha embrasures on 6 June.","WN 62, on the spur west of E-3: Belgian 7.5 cm guns, one in a Regelbau 669, plus a 5 cm, a mortar, and machine guns, looking down onto Easy Red and the draw. The table shows one 75mm and one MG 42 for that nest, not every tube. Gumm’s list and the 352nd Division bunker notes disagree on some calibers. Where they disagree, the gun on the table follows Gumm.","WN 60, 64, 65, 66, 68, 70, and 71 each have one representative gun, mortar, or MG 42 covering that nest’s draw and the flat in front. The same two surveys name the classes of weapon. A full inventory is not on the table.","A gun fires only inside its embrasure. Troops outside that arc are not in the beaten zone. That is how the enfilade 88s are flanked.","The mark on a casemate is a Balkenkreuz, the straight military cross. There is no swastika.","Vierville-sur-Mer, Saint-Laurent-sur-Mer, and Colleville-sur-Mer sit behind the draws they adjoin. Pointe du Hoc is the cliff on the west flank. Its battery was built to face the sea. The 155 mm guns had been moved inland before H-Hour, so the pits are empty and do not shoot. War Department, Omaha Beachhead; the Ranger association note already in this game.","Map size is a setting on each map: Small, Standard, or Large. Standard is the default, the R.U.S.E. or Halo Wars 2 table, and Omaha is built at that size (Vierville to Colleville). The map editor and the map generator both take all three presets. Small obstacles drop out when the camera pulls back.","Czech hedgehogs, Belgian gates, and log ramps are the obstacle types described on the tidal flat. Mine signs mark belts. There is no gore.","Smoke, flares, tracers, impacts, and ruins are drawn in this project. Screening smoke is gray and drifts with the wind. Marker smoke keeps its signal color. German MG 42 tracers are green. US machine-gun tracers are red. A soldier who is hit falls and may be dragged clear. There is no blood.","Houses, casemates, Tobruks, hedgerows, beach obstacles, the seawall, wire, mines, and landing craft have hit points. Small arms chip them. High explosive, naval shells, and demolition charges break them in stages down to rubble. A crater stays for the match and is light cover. Concrete needs a naval shell or a charge. There is no gore."]},{heading:"Textures",lines:["Poly Haven, CC0: coast_sand_01, grass_ground, pebble_ground_01, rock_boulder_dry, and the HDRI kloofendal_48d_partly_cloudy_puresky. https://polyhaven.com","The desk flag, Pacific table map, star blocks, and the gold star emblem are drawn in this project. The emblem is not the Eagle, Globe, and Anchor."]}];async function QM(n,e){if(wM(),e==="load"){await ao(n,!0);return}if(!e||e==="menu"){e||await ao(n,!1),ld(n,e==="menu");return}if(e==="memorial"){await hd(n,"ramadi","gwot",!0);return}await ao(n,!1),await ud(n,"omaha",e)}async function ao(n,e){const t=ad(n,{immediate:!0,loading:!0,onPlay:()=>{},onOptions:()=>{},onSources:()=>cd(n)});if(e){t.setLoad(.42);return}const i=new $u(n);i.canvas.style.visibility="hidden",await i.prepare(od,r=>t.setLoad(r)),i.dispose(),t.destroy()}const od=["/textures/wood_diff.jpg","/textures/cc0/coast_sand_01_diff.jpg","/textures/cc0/coast_sand_01_nor.jpg","/textures/cc0/coast_sand_01_rough.jpg","/textures/cc0/coast_sand_01_ao.jpg","/textures/cc0/grass_ground_diff.jpg","/textures/cc0/grass_ground_nor.jpg","/textures/cc0/grass_ground_rough.jpg","/textures/cc0/grass_ground_ao.jpg","/textures/cc0/pebble_ground_01_diff.jpg","/textures/cc0/pebble_ground_01_nor.jpg","/textures/cc0/pebble_ground_01_rough.jpg","/textures/cc0/pebble_ground_01_ao.jpg","/textures/cc0/rock_boulder_dry_diff.jpg","/textures/cc0/rock_boulder_dry_nor.jpg","/textures/cc0/rock_boulder_dry_rough.jpg","/textures/cc0/rock_boulder_dry_ao.jpg"];function ld(n,e=!1){const t=ad(n,{immediate:e,onPlay:()=>{t.destroy(),ud(n,"omaha",null)},onOptions:()=>jM(n),onSources:()=>cd(n)})}function cd(n){const e=document.createElement("section");e.className="sheet",e.innerHTML=JM.map(t=>`<h2>${t.heading}</h2>${t.lines.map(i=>`<p>${i}</p>`).join("")}`).join("")+'<div class="row"><button type="button" class="choice">Back</button></div>',e.querySelector("button").addEventListener("click",()=>e.remove()),n.appendChild(e)}function jM(n){const e=oi(),t=document.createElement("section");t.className="sheet",t.innerHTML='<h2>Options</h2><p>Graphics quality is used the next time a battle starts. Low keeps the phone smooth.</p><div class="row"><button type="button" class="choice" data-gfx="low">Low</button><button type="button" class="choice" data-gfx="medium">Medium</button><button type="button" class="choice" data-gfx="high">High</button></div><p>After a lost battle, a quiet honor roll. No tally on that screen.</p><div class="row"><button type="button" class="choice" data-on="1">Honor roll on</button><button type="button" class="choice" data-on="0">Honor roll off</button><button type="button" class="choice" data-back="1">Back</button></div>';const i=e.graphics==="low"||e.graphics==="battery"?"low":e.graphics==="high"||e.graphics==="ultra"?"high":"medium";t.querySelectorAll("[data-gfx]").forEach(r=>r.classList.toggle("on",r.dataset.gfx===i)),t.querySelectorAll("button").forEach(r=>{r.addEventListener("click",()=>{const s=r;if(s.dataset.back){t.remove();return}if(s.dataset.gfx==="low"||s.dataset.gfx==="medium"||s.dataset.gfx==="high"){e.graphics=s.dataset.gfx,e.graphicsAuto=!1,Mh(e),t.querySelectorAll("[data-gfx]").forEach(a=>a.classList.toggle("on",a===s));return}e.memorial=s.dataset.on==="1",Mh(e),t.remove()})}),n.appendChild(t)}async function hd(n,e,t,i){const r=qM(e,t),s=YM(t);await ZM(n,r,s,i),i||ld(n)}async function ud(n,e,t){const i=oa(e),r=zx(i,mx(7),[],{persist:!1}),s=new $u(n);hl("beach"),await s.prepare(od,()=>{}),t==="vfx"&&Ix(r),s.mount(r),s.setZoomRange(8,72),i.id==="omaha"?(s.setZoomRange(12,100),s.look(t==="vfx"?26:t==="zoom"?54:50,t==="vfx"?36:40,t==="vfx"?20:24)):t==="battle"||t==="zoom"?s.look(t==="zoom"?36:22,14,8):t==="table"?s.look(36,16,12):s.look(22,14,8),s.aim(Math.PI);const a=document.createElement("div");a.className="hud",a.innerHTML='<div class="strip"><span id="sup">SUPPLY</span><span id="fuel">FUEL</span><span id="man">MANPOWER</span></div><button type="button" class="corner wide" id="arcs">ARCS</button><button type="button" class="corner" id="pause">II</button>',n.appendChild(a);const o=document.createElement("div");o.className="radio",o.innerHTML="<b>INTEL</b><p>The draws are the exits. Do not sit on the shingle.</p>",n.appendChild(o);const l=document.createElement("div");l.className="legend",n.appendChild(l);const c=document.createElement("div");c.className="feed",n.appendChild(c);const h=document.createElement("div");h.className="reqs",n.appendChild(h);const u=document.createElement("div");u.className="req-q",u.textContent="Requests 0",n.appendChild(u);const d=document.createElement("canvas");d.className="minimap",d.width=156,d.height=104,n.appendChild(d);const f=pi(i);d.addEventListener("click",T=>{const E=d.getBoundingClientRect(),P=(T.clientX-E.left)/E.width*f.w,N=(T.clientY-E.top)/E.height*f.h;let U=null;for(const L of r.events){const z=L.x/f.w*E.width,G=L.y/f.h*E.height,k=Math.hypot(z-(T.clientX-E.left),G-(T.clientY-E.top));k<14&&(!U||k<U.d)&&(U={x:L.x,y:L.y,d:k})}s.glideTo(U?U.x:P,U?U.y:N)});const g=document.createElement("button");g.type="button",g.className="mic",g.textContent="MIC",g.addEventListener("click",()=>An(o,"Intel","Pinch the table to go down to the companies. Double-tap to come back up.")),n.appendChild(g);const M=document.createElement("div");M.className="radial",M.hidden=t!=="radial";const m=document.createElement("div");m.className="fan",m.hidden=t!=="mildec";const p=["dummy","concealment","emcon","hold"];m.innerHTML=p.map(T=>{const E=rl(T);return`<button type="button" class="mcard" data-card="${T}"><b>${E.stamp}</b><h3>${E.name}</h3><p>${sl(E,i.era==="gwot"?"gwot":i.era)}</p></button>`}).join(""),t==="mildec"&&m.querySelector(".mcard")?.classList.add("on"),n.appendChild(M),n.appendChild(m);const v=()=>r.units.filter(T=>T.owner===0&&T.alive).map(T=>T.id),b=()=>{M.hidden=!0,m.hidden=!0},S=(T,E)=>{const P=document.createElement("button");P.type="button",P.textContent=T,P.addEventListener("click",()=>{E(),b()}),M.appendChild(P)};S("Move",()=>An(o,"Orders","Tap the ground. They will move.")),S("Wedge",()=>An(o,"Orders","Wedge. Keep the intervals.")),S("Halt",()=>ol(r,v())),S("Cards",()=>{m.hidden=!1}),m.querySelectorAll("button").forEach(T=>{T.addEventListener("click",()=>{const E=T.dataset.card??"",P=uM(r,E),N=rl(E);m.querySelectorAll(".mcard").forEach(U=>U.classList.remove("on")),T.classList.add("on"),An(o,"Intel",P??(N?sl(N,i.era==="gwot"?"gwot":i.era):"Card played.")),P||window.setTimeout(()=>{m.hidden=!0},900)})});const R=a.querySelector("#arcs");R.addEventListener("click",()=>{r.arcsOn=!r.arcsOn,R.classList.toggle("on",r.arcsOn)}),s.attachInput({tap:(T,E)=>{if(Kn(),r.aim!=null){nr(r,r.aim,"approve",T,E);return}if(!M.hidden||!m.hidden){b();return}const P=r.units.find(U=>U.alive&&U.arcs&&Math.hypot(U.x-T,U.y-E)<2.6);if(P){r.picked=r.picked===P.id?null:P.id,An(o,P.wn||P.name,r.picked?`${P.name}. The arc is the embrasure. They cannot fire outside it.`:"Arc cleared.");return}const N=lM(r,v(),T,E);An(o,"Blue",N??"Moving."),so({who:"Blue",text:N??"Moving.",clip:N?"clarify":"moving",pitch:.95,rate:1})},hold:(T,E)=>{M.hidden=!1,M.style.left=`${T}px`,M.style.top=`${E}px`}});let A=performance.now(),_=!1;const x=T=>{const E=Math.min(.05,(T-A)/1e3);A=T,Vx(r,E);const P=oi();if(r.policy={...P.requests},RM(s.focusPoint.x,s.focusPoint.z,s.distance),PM(r.shots),P.subtitles)for(const k of r.radio)An(o,k.who,k.text),so(k);else for(const k of r.radio)so(k);r.radio=[],iy(d,r,f),ey(l,i.era,r.sky.night),ty(c,r),ny(h,u,r,o,s),s.sync(r,E);const N=r.players[0],U=a.querySelector("#sup"),L=a.querySelector("#fuel"),z=a.querySelector("#man");U&&(U.textContent=`SUPPLY ${Math.round(N.supply)}`),L&&(L.textContent=`FUEL ${Math.round(N.fuel)}`),z&&(z.textContent=`MANPOWER ${Math.round(N.manpower)}`);const G=r.pendingAdvice.shift();if(G&&An(o,G.speaker,G.text),!_&&r.outcome!=="play"&&!t&&(_=!0,An(o,"Net",r.outcome==="win"?"The crest is yours.":"The companies are gone."),r.outcome==="loss"&&oi().memorial)){window.setTimeout(()=>{s.dispose(),a.remove(),o.remove(),g.remove(),M.remove(),m.remove(),hd(n,i.id,i.era==="modern"?"modern":i.era,!1)},1600);return}requestAnimationFrame(x)};requestAnimationFrame(x)}function An(n,e,t){n.innerHTML=`<b>${e}</b><p>${t}</p>`,n.classList.add("on")}function ey(n,e,t){n.innerHTML=Ex(e,t).map(i=>`<span><i style="background:${i.color}"></i>${i.text}</span>`).join("")}function ty(n,e){const t=e.events.slice(-3).reverse();n.innerHTML=t.map(i=>`<p>${i.text}</p>`).join("")}function ny(n,e,t,i,r){e.textContent=`Requests ${t.requests.length}`;const s=t.requests.map(a=>a.id).join(",");if(n.dataset.key===s){n.querySelectorAll(".req").forEach((a,o)=>{const l=a.querySelector("i"),c=t.requests[o];l&&c&&(l.style.transform=`scaleX(${Math.max(0,c.left/28)})`)});return}n.dataset.key=s,n.innerHTML="";for(const a of t.requests){const o=document.createElement("article");o.className="req",o.innerHTML=`<b>${a.who}</b><p>${a.text}</p><i></i><div class="req-acts"></div>`;const l=o.querySelector(".req-acts"),c=(h,u)=>{const d=document.createElement("button");d.type="button",d.textContent=h,d.addEventListener("click",()=>{Kn(),u(),n.dataset.key=""}),l.appendChild(d)};c("Approve",()=>{nr(t,a.id,"approve"),An(i,a.who,"Approved.")}),c("Deny",()=>nr(t,a.id,"deny")),c("Hold",()=>nr(t,a.id,"hold")),c("Pick target",()=>nr(t,a.id,"redirect")),c("Look",()=>r.glideTo(a.x,a.y)),n.appendChild(o)}}function iy(n,e,t){const i=n.getContext("2d");if(!i)return;const r=n.width,s=n.height;i.clearRect(0,0,r,s),i.fillStyle="#1a1612",i.fillRect(0,0,r,s);const a=l=>l/t.w*(r-8)+4,o=l=>l/t.h*(s-8)+4;for(let l=0;l<t.h;l++)for(let c=0;c<t.w;c++){const h=t.tiles[l*t.w+c];i.fillStyle=h===2?"#1a4d5c":h===3?"#c4b08a":h===7?"#8a8174":h===4?"#6e6a64":h===1?"#3e5234":"#5d6b48",i.fillRect(a(c),o(l),(r-8)/t.w+1,(s-8)/t.h+1)}for(const l of e.smokes)i.fillStyle=l.role==="marker"?l.color:"rgba(214,210,200,0.55)",i.globalAlpha=.55,i.beginPath(),i.arc(a(l.x),o(l.y),l.role==="marker"?4:6,0,Math.PI*2),i.fill(),i.globalAlpha=1;for(const l of e.ruins)i.fillStyle="#ff7a3a",i.fillRect(a(l.x)-2,o(l.y)-2,4,4);for(const l of e.units)!l.alive&&!(l.down>0)||(i.save(),i.translate(a(l.x),o(l.y)),i.fillStyle=l.alive?l.owner===0?"#8ec0f0":"#e08078":"#f4f1e4",i.beginPath(),l.alive?(i.moveTo(0,-3.5),i.lineTo(2.6,2.4),i.lineTo(-2.6,2.4),i.closePath(),i.fill()):(i.moveTo(-3,0),i.lineTo(3,0),i.lineWidth=1.5,i.strokeStyle="#f4f1e4",i.stroke()),i.restore());for(const l of e.events)i.strokeStyle=l.kind==="request"?"#e2b657":l.kind==="killed"?"#f4f1e4":l.kind==="destroyed"?"#ff7a3a":l.kind==="smoke"?"#d7d2c6":"#c4473a",i.lineWidth=1.25,i.strokeRect(a(l.x)-3,o(l.y)-3,6,6);for(const l of e.marks)i.fillStyle=l.color==="red"?"#c4473a":l.color==="violet"?"#7d4ea8":l.color==="yellow"?"#d2b84a":l.color==="green"?"#3e8f46":"#f4f1e4",i.beginPath(),i.arc(a(l.x),o(l.y),3.2,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,255,255,0.7)",i.stroke();i.strokeStyle="#d4af5a",i.lineWidth=2,i.strokeRect(1,1,r-2,s-2)}const oo=document.getElementById("app");if(oo){const n=new URLSearchParams(location.search).get("shot");(async()=>{n&&n!=="boot"&&lo(),(!n||n==="boot")&&await wd(oo),n!=="boot"&&await QM(oo,n)})()}
