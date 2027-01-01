(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const xc={gameTitle:"ALWAYS FAITHFUL",tgsicArt:"branding/tgsic-bear.png",emblem:"branding/emblem.png"};function gu(i){const e="/test/";return e.endsWith("/")?e+i:e+"/"+i}const Tp="always-faithful-settings",mu=()=>({music:.7,voice:.85,sfx:.6,subtitles:!0,graphics:"medium",graphicsAuto:!0,leftHanded:!1,cameraSpeed:1,uiScale:1,colorblind:!1,advisor:"normal",advisorId:"intel",llmEnabled:!1,llmBase:"https://api.openai.com/v1",llmModel:"gpt-4o-mini",llmKey:"",ttsEnabled:!1,ttsBase:"https://api.openai.com/v1",ttsModel:"gpt-4o-mini-tts",ttsKey:"",memorial:!0,quality:"medium",qualityAuto:!0,barks:!0,fpsDebug:!1,master:1,ambient:.7,ruleset:"historical",panSens:1,zoomSens:1,twistSens:1,stickSens:1,invertPan:!1,invertZoom:!1,invertTwist:!1,cameraShake:!0,requests:{naval:"ask",smoke:"ask",medic:"ask",ammo:"ask",reinforcements:"ask",fallback:"ask",assault:"ask"}});function Co(){if(typeof navigator>"u")return"medium";const i=navigator.deviceMemory??8,e=navigator.hardwareConcurrency||4,t=typeof matchMedia=="function"&&matchMedia("(pointer: coarse)").matches;return i<=3||e<=4||t&&i<=4?"low":t||i<=6?"medium":"high"}function Nt(){try{const i=localStorage.getItem(Tp),e=mu();if(!i)return{...e,quality:Co()};const t=JSON.parse(i),n={...e,...t,requests:{...e.requests,...t.requests??{}}};return n.qualityAuto&&(n.quality=Co()),n.quality!=="low"&&n.quality!=="medium"&&n.quality!=="high"&&(n.quality=Co()),n}catch{return{...mu(),quality:Co()}}}function pa(i){localStorage.setItem(Tp,JSON.stringify(i))}let We=null,ss=null,mi=null,wl=null,Il=null,Ai=null,Vs=null,gi=null,Ln=null,To=null,ps=null,bu=!1,xu=0,_u=0;function Im(){return window.AudioContext||window.webkitAudioContext}function Cm(){const i=()=>{ec()};window.addEventListener("pointerdown",i,{capture:!0}),window.addEventListener("touchend",i,{capture:!0}),window.addEventListener("keydown",i,{capture:!0})}function ec(){const i=Im();if(i){if(!We){We=new i,ss=We.createGain(),mi=We.createGain(),wl=We.createGain(),Il=We.createGain(),Ai=We.createGain(),To=We.createAnalyser(),To.fftSize=1024,Vs=We.createGain(),gi=We.createGain(),Ln=We.createGain(),mi.connect(ss),wl.connect(Vs),Vs.connect(ss),Il.connect(ss),Ai.connect(ss),gi.connect(mi),Ln.connect(Ai),ss.connect(To),To.connect(We.destination);const e=We.createBuffer(1,We.sampleRate*2,We.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;ps=e}We.state==="suspended"&&We.resume(),Bp(),We.state,We.state==="running"&&Rp()}}function Bp(){if(!We||!ss||!mi||!wl||!Il||!Ai)return;const i=Nt(),e=Aa(i.master,0,1);ss.gain.value=e,mi.gain.value=Aa(i.music,0,1),wl.gain.value=Aa(i.sfx,0,1),Il.gain.value=Aa(i.voice,0,1),Ai.gain.value=Aa(i.ambient,0,1)}let Lr="none",Eu=null;function Rp(){!We||We.state!=="running"||(Lr==="beach"&&!bu&&(bu=!0,Lm()),(Lr==="beach"||Lr==="room")&&Dm(),Lr==="room"&&(Rr=0,Fa=1,_d=!1,Vs&&(Vs.gain.value=0),gi&&(gi.gain.value=1),Ln&&(Ln.gain.value=0)))}let Rr=1,Fa=0,_d=!1;function Tm(i,e,t=!1){const n=e*.78,s=Math.max(22,e*.28);return t?{battle:0,room:1,staff:0}:i>=n?{battle:.05,room:1,staff:1}:i>=s?{battle:.48,room:.2,staff:.2}:{battle:1,room:0,staff:0}}function Bm(i,e){const t=Tm(i,e,Lr==="room");let n=t.battle,s=t.room;t.staff,_d?(Rr+=(n-Rr)*.08,Fa+=(s-Fa)*.08):(Rr=n,Fa=s,_d=!0),Vs&&(Vs.gain.value=Rr),gi&&(gi.gain.value=Fa),Ln&&(Ln.gain.value=Rr)}function Rm(i){Lr=i,ec(),Rp()}function Dm(){if(!We||!mi||!ps||Eu)return;const i=We.createBufferSource();i.buffer=ps,i.loop=!0;const e=We.createBiquadFilter();e.type="highpass",e.frequency.value=900;const t=We.createGain();t.gain.value=.035,i.connect(e),e.connect(t),t.connect(gi??mi),i.start(),Eu=i;const n=()=>{if(!gi||gi.gain.value<.04){window.setTimeout(n,1200);return}const s=gi??mi;Or(s,1400,.04,.02,"square"),Math.random()<.22&&Lp(s,.03,.05,700,2800),Math.random()<.16&&Or(s,90,.05,.12,"sine"),Math.random()<.1&&Or(s,42,.06,.4,"sine"),window.setTimeout(n,1e3)};n()}function Aa(i,e,t){return Math.max(e,Math.min(t,i))}function Dp(i,e,t,n,s){if(!We)return null;const r=We.createGain(),a=We.currentTime;return r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(Math.max(.001,e),a+t),r.gain.setValueAtTime(Math.max(.001,e*.7),a+t+n),r.gain.exponentialRampToValueAtTime(1e-4,a+t+n+s),r.connect(i),r}function Lp(i,e,t,n,s){if(!We||!ps)return;const r=We.createBufferSource();r.buffer=ps;const a=We.createBiquadFilter();a.type="highpass",a.frequency.value=n;const o=We.createBiquadFilter();o.type="lowpass",o.frequency.value=s;const l=Dp(i,e,.005,t*.25,t);l&&(r.connect(a),a.connect(o),o.connect(l),r.start(),r.stop(We.currentTime+t+.05))}function Or(i,e,t,n,s="sine"){if(!We)return;const r=We.createOscillator();r.type=s,r.frequency.setValueAtTime(e,We.currentTime);const a=Dp(i,t,.008,n*.2,n);a&&(r.connect(a),r.start(),r.stop(We.currentTime+n+.02))}function Lm(){if(!We||!Ai||!mi||!ps)return;const i=We.createBufferSource();i.buffer=ps,i.loop=!0;const e=We.createBiquadFilter();e.type="lowpass",e.frequency.value=520;const t=We.createGain();t.gain.value=.18,i.connect(e),e.connect(t),t.connect(Ln??Ai),i.start();const n=We.createBufferSource();n.buffer=ps,n.loop=!0;const s=We.createBiquadFilter();s.type="bandpass",s.frequency.value=340,s.Q.value=.6;const r=We.createGain();r.gain.value=.05,n.connect(s),s.connect(r),r.connect(Ln??Ai),n.start();const a=We.createOscillator();a.type="sine",a.frequency.value=55;const o=We.createGain();o.gain.value=.015,a.connect(o),o.connect(mi),a.start();const l=()=>{if(!We||!Ai)return;window.setTimeout(l,400);const c=We.currentTime,d=Ln??Ai;Ln&&Ln.gain.value<.08||c>xu&&(xu=c+7+Math.random()*9,Or(d,1500+Math.random()*600,.05,.35,"sine"),Or(d,1800+Math.random()*400,.03,.22,"sine")),Ln&&Ln.gain.value<.08||c>_u&&(_u=c+5+Math.random()*6,Or(d,52,.06,.45,"sine"),Lp(d,.04,.2,40,240))};l()}const Pp="af-boot-seen";function Pm(){try{return localStorage.getItem(Pp)==="1"}catch{return!1}}function Fm(){try{localStorage.setItem(Pp,"1")}catch{}}const Bo={bear:1,ortega:5.75,patch:10.75,droneDone:15.5};function km(i,e){return i<Bo.bear?"loading":i<Bo.ortega?"bear":i<Bo.patch?"ortega":i<Bo.droneDone?"patch":"title"}function Nm(){const i=Nt();return Math.max(0,Math.min(1,i.music*i.master))}function Um(){const i=Nt();return Math.max(0,Math.min(1,i.sfx*i.master))}function Qm(i){return new Promise(e=>{const t=document.createElement("section");t.className="boot",t.innerHTML=`
      <p class="boot-loading">Loading</p>
      <div class="boot-card" data-card="bear" hidden>
        <img src="${gu(xc.tgsicArt)}" alt="TGSIC bear">
        <p>Brought to you by TGSIC</p>
      </div>
      <div class="boot-card" data-card="ortega" hidden>
        <img src="${gu(xc.emblem)}" alt="Ortega and Co emblem">
        <p>Ortega &amp; Co</p>
      </div>
      <div class="boot-card" data-card="patch" hidden>
        <img class="boot-patch-art" src="/test/assets/tf93-patch.webp" alt="Task Force 93 patch">
        <p>Task Force 93</p>
      </div>
      <div class="boot-card boot-title" data-card="title" hidden>
        <img class="boot-emblem" src="/test/assets/tf93-patch.webp" alt="">
        <h1>${xc.gameTitle}</h1>
        <button type="button" class="boot-start">START</button>
      </div>
      <button type="button" class="boot-skip" hidden>Skip</button>`,i.appendChild(t);const n=new Audio("/test/audio/tf93_intro.mp3");n.volume=Nm();const s=new Audio("/test/audio/radio_static.ogg");s.volume=Um()*.45;const r=()=>{ec(),n.play().catch(()=>{})};r(),t.addEventListener("pointerdown",r,{once:!0}),window.addEventListener("touchend",r,{once:!0});const a=t.querySelector(".boot-skip");Pm()&&(a.hidden=!1);const o={bear:t.querySelector("[data-card=bear]"),ortega:t.querySelector("[data-card=ortega]"),patch:t.querySelector("[data-card=patch]"),title:t.querySelector("[data-card=title]")},l=t.querySelector(".boot-loading"),c=performance.now();let d=!1,h=!1;const u=()=>{d||(d=!0,Fm(),n.pause(),s.pause(),t.remove(),e())},f=p=>{if(d)return;const m=km((p-c)/1e3);if(l.hidden=m!=="loading",o.bear.hidden=m!=="bear",o.ortega.hidden=m!=="ortega",o.patch.hidden=m!=="patch",o.title.hidden=m!=="title",(m==="bear"||m==="ortega")&&!h&&(h=!0,s.play().catch(()=>{})),m==="title"){s.pause();return}requestAnimationFrame(f)};requestAnimationFrame(f),a.addEventListener("click",u),t.querySelector(".boot-start").addEventListener("click",u)})}const Ve={halfX:46,halfZ:54,flagRadius:7.2},Om={depot:150,infantry:60,recon:120,abrams:250},or={x:0,z:-42},lr={x:0,z:42},Gm=[{id:0,x:-10,z:-34},{id:1,x:0,z:-32},{id:2,x:10,z:-34},{id:3,x:-14,z:-40},{id:4,x:14,z:-40},{id:5,x:-8,z:-47},{id:6,x:8,z:-47}];function zm(i){return i<=0?3:i===1?5:7}const As=[{id:0,x:-30,z:-18,name:"West supply"},{id:1,x:30,z:18,name:"East supply"}],gh=[{id:0,x:-22,z:0,name:"West"},{id:1,x:0,z:2,name:"Center"},{id:2,x:22,z:0,name:"East"}];function ga(i){const e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function Ro(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Hm(i,e){const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r),l=Ro(t,n),c=Ro(t+1,n),d=Ro(t,n+1),h=Ro(t+1,n+1);return l+(c-l)*a+(d-l)*o+(l-c-d+h)*a*o}function _c(i,e){let t=0,n=.5,s=1;for(let r=0;r<5;r++)t+=n*Hm(i*s,e*s),n*=.5,s*=2.03;return t}const Fp=[{x:-14,z:-16,r:3.4,depth:.62},{x:12,z:14,r:2.8,depth:.52},{x:-6,z:18,r:2.3,depth:.44},{x:16,z:-22,r:3.1,depth:.56},{x:8,z:-8,r:2,depth:.36}];function tc(i,e){const t=i<-39.2,n=Math.abs(e)<3.8&&i>-42.5&&i<16.5;return t||n}const ls=184,Os=216;function qe(i,e){const t=_c(i*.028+3.1,e*.028-1.7),n=_c(i*.09+11.4,e*.09+4.2);let s=1.18+(t-.45)*1.85+(n-.5)*.42;const r=ga((i-25)/7);s+=r*(3.35+_c(i*.07,e*.05)*1.05),s+=ga((i-31.2)/2.4)*1.65;const a=mo(i,e),o=Math.max(0,1-Math.abs(a-.34)/.22);if(s-=o*.34,s=s*(1-a*.55)+(1.02+(t-.5)*.08)*a*.55,tc(i,e)&&!Ed(i,e))s=.12;else if(Ed(i,e))s=s*.25+1.08*.75;else{const c=i>-41.5&&i<-36.5?ga(1-Math.abs(i+39)/2.6):0,d=Math.abs(e)>3.2&&Math.abs(e)<6.4&&i>-42&&i<17?ga(1-(Math.abs(e)-3.2)/3.2):0;s+=Math.max(0,c,d)*.55}for(const c of Fp){const d=Math.hypot(i-c.x,e-c.z);if(d>=c.r)continue;const h=d/c.r;s-=c.depth*(1-h*h),h>.72&&(s+=c.depth*.28*ga((h-.72)/.28))}const l=Math.exp(-(i*i/180+(e+42)*(e+42)/140))+Math.exp(-(i*i/180+(e-42)*(e-42)/140));return s=s*(1-Math.min(1,l)*.82)+1.08*Math.min(1,l)*.82,e<-47&&(s=s*.35+.32*.65),Math.max(.08,s)}let Ec=null;function Vm(i,e){const t=-46+i/ls*Ve.halfX*2,n=-54+e/Os*Ve.halfZ*2;return qe(t,n)}function qm(){if(Ec)return Ec;const i=ls+1,e=Os+1,t=new Float32Array(i*e);for(let n=0;n<e;n++)for(let s=0;s<i;s++)t[n*i+s]=Vm(s,n);return Ec=t,t}function vu(i,e,t,n,s,r,a,o,l,c,d){const h=n-i,u=s-e,f=a-i,p=o-e,m=c-i,g=d-e,A=h*p-f*u;if(Math.abs(A)<1e-8)return t;const x=(m*p-f*g)/A,_=(h*g-m*u)/A,E=1-x-_;return t*E+r*x+l*_}function Pr(i,e){const t=qm(),n=ls+1,s=(i+Ve.halfX)/(Ve.halfX*2)*ls,r=(e+Ve.halfZ)/(Ve.halfZ*2)*Os,a=Math.max(0,Math.min(ls-1,Math.floor(s))),o=Math.max(0,Math.min(Os-1,Math.floor(r))),l=Math.max(0,Math.min(1,s-a)),c=Math.max(0,Math.min(1,r-o)),d=-46+a/ls*Ve.halfX*2,h=-46+(a+1)/ls*Ve.halfX*2,u=-54+o/Os*Ve.halfZ*2,f=-54+(o+1)/Os*Ve.halfZ*2,p=t[o*n+a],m=t[o*n+a+1],g=t[(o+1)*n+a],A=t[(o+1)*n+a+1];return l+c<=1?vu(d,u,p,d,f,g,h,u,m,i,e):vu(h,u,m,d,f,g,h,f,A,i,e)}function mh(i,e){const n=qe(i+.7,e)-qe(i-.7,e),s=qe(i,e+.7)-qe(i,e-.7);return Math.hypot(n,s)/(2*.7)}function nc(i,e){return{x:Math.max(-46+1.4,Math.min(Ve.halfX-1.4,i)),z:Math.max(-54+1.4,Math.min(Ve.halfZ-1.4,e))}}const Gr={x:9.2,z:6.4,radius:2.8};function Wm(i,e){return Math.hypot(i-Gr.x,e-Gr.z)<Gr.radius}function Ed(i,e){return Math.abs(e)>4.2?!1:Math.abs(i+22)<4.2||Math.abs(i)<4.2}function go(i,e){if(Ed(i,e))return!1;const t=i<-40,n=Math.abs(e)<3.4&&i>-42&&i<16;return t||n}function mo(i,e){const t=Math.exp(-(i*i)/18),n=Math.exp(-(e*e)/22)*Math.exp(-(i*i)/1400),s=Math.exp(-((i+22)*(i+22))/16)*(Math.abs(e)<38?1:.2),r=Math.exp(-((i-22)*(i-22))/16)*(Math.abs(e)<38?1:.2);return Math.min(1,t*.95+n*.7+s*.55+r*.55)}function kp(i,e){const t=Math.exp(-(i*i/220+(e+40)*(e+40)/160)),n=Math.exp(-(i*i/220+(e-40)*(e-40)/160)),s=gh.reduce((r,a)=>r+Math.exp(-(((i-a.x)*(i-a.x)+(e-a.z)*(e-a.z))/70)),0);return Math.min(1,t+n+s*.55)}const Np={infantry:{hp:600,speed:5,range:9.6,damage:30,cool:1,radius:1.15,mobile:!0},recon:{hp:450,speed:10,range:7.2,damage:15,cool:1,radius:1.15,mobile:!0},abrams:{hp:3200,speed:4,range:16.8,damage:120,cool:1,radius:1.85,mobile:!0},aateam:{hp:500,speed:4,range:16.8,damage:8,cool:1,radius:1.15,mobile:!0},sniper:{hp:350,speed:4,range:21.6,damage:90,cool:1,radius:1.15,mobile:!0},antiarmor:{hp:550,speed:4,range:14.4,damage:12,cool:1,radius:1.15,mobile:!0},engineer:{hp:500,speed:4,range:7.2,damage:12,cool:1,radius:1.15,mobile:!0},hq:{hp:3e4,speed:0,range:14,damage:18,cool:.7,radius:3.4,mobile:!1},depot:{hp:3500,speed:0,range:0,damage:0,cool:1,radius:1.8,mobile:!1},fuel:{hp:3500,speed:0,range:0,damage:0,cool:1,radius:1.8,mobile:!1},barracks:{hp:4500,speed:0,range:0,damage:0,cool:1,radius:2.1,mobile:!1},motor:{hp:5500,speed:0,range:0,damage:0,cool:1,radius:2.2,mobile:!1},airfield:{hp:5e3,speed:0,range:0,damage:0,cool:1,radius:2.4,mobile:!1},guntruck:{hp:900,speed:9,range:12,damage:75,cool:1,radius:1.2,mobile:!0},aadv:{hp:1400,speed:6,range:19.2,damage:20,cool:1,radius:1.25,mobile:!0},howitzer:{hp:1200,speed:3,range:24,damage:110,cool:1,radius:1.5,mobile:!0},drone:{hp:150,speed:10,range:0,damage:0,cool:1,radius:.8,mobile:!0},heli:{hp:1300,speed:8,range:14.4,damage:40,cool:1,radius:1.3,mobile:!0},tiltrotor:{hp:1100,speed:8,range:7.2,damage:20,cool:1,radius:1.4,mobile:!0},gunship:{hp:4200,speed:4,range:19.2,damage:130,cool:1,radius:1.6,mobile:!0},turret:{hp:2500,speed:0,range:12,damage:65,cool:1,radius:1.2,mobile:!1},intel:{hp:4e3,speed:0,range:0,damage:0,cool:1,radius:2,mobile:!1},lab:{hp:4500,speed:0,range:0,damage:0,cool:1,radius:2,mobile:!1},bunker:{hp:1800,speed:0,range:9.6,damage:40,cool:1,radius:1.6,mobile:!1}};function Cl(){try{return localStorage.getItem("af-faction")==="china"?"china":"us"}catch{return"us"}}function Xm(i){try{localStorage.setItem("af-faction",i)}catch{}}function On(i){const e=Cl();return i===0?e:e==="china"?"us":"china"}function bh(i){return i==="china"?"Strike Group 71":"Task Force 93"}function Km(i){return i==="china"?"SG71":"TF93"}function yu(i){return i==="china"?"/test/assets/sg71-main.webp":"/test/assets/tf93-patch.webp"}function vc(i){return On(i)==="china"?12859954:13939818}function Jm(i){return On(i)==="china"?"#c43a32":"#d4b46a"}const Ym=2.4,mn={infantry:{supply:150,fuel:0,cap:3,time:20,hp:600,armor:"infantry",speed:5,sight:5,range:4,dpsInf:30,dpsVeh:10,dpsAir:22,dpsBld:12,canHitAir:!0,tier:0},aateam:{supply:200,fuel:50,cap:3,time:25,hp:500,armor:"infantry",speed:4,sight:6,range:7,dpsInf:8,dpsVeh:6,dpsAir:95,dpsBld:5,canHitAir:!0,tier:1},sniper:{supply:250,fuel:75,cap:3,time:30,hp:350,armor:"infantry",speed:4,sight:9,range:9,dpsInf:90,dpsVeh:3,dpsAir:0,dpsBld:2,canHitAir:!1,tier:1},antiarmor:{supply:250,fuel:100,cap:4,time:30,hp:550,armor:"infantry",speed:4,sight:6,range:6,dpsInf:12,dpsVeh:110,dpsAir:0,dpsBld:55,canHitAir:!1,tier:2},engineer:{supply:200,fuel:25,cap:3,time:25,hp:500,armor:"infantry",speed:4,sight:5,range:3,dpsInf:12,dpsVeh:8,dpsAir:0,dpsBld:20,canHitAir:!1,tier:1},guntruck:{supply:250,fuel:25,cap:3,time:25,hp:900,armor:"light",speed:9,sight:6,range:5,dpsInf:75,dpsVeh:18,dpsAir:20,dpsBld:20,canHitAir:!0,tier:1},aadv:{supply:350,fuel:125,cap:4,time:35,hp:1400,armor:"medium",speed:6,sight:7,range:8,dpsInf:20,dpsVeh:12,dpsAir:170,dpsBld:10,canHitAir:!0,tier:2},abrams:{supply:550,fuel:200,cap:6,time:50,hp:3200,armor:"heavy",speed:4,sight:6,range:7,dpsInf:100,dpsVeh:120,dpsAir:0,dpsBld:100,canHitAir:!1,tier:3},howitzer:{supply:450,fuel:200,cap:5,time:45,hp:1200,armor:"medium",speed:3,sight:5,range:10,dpsInf:110,dpsVeh:75,dpsAir:0,dpsBld:180,canHitAir:!1,tier:3},drone:{supply:100,fuel:25,cap:1,time:15,hp:150,armor:"air",speed:10,sight:10,range:0,dpsInf:0,dpsVeh:0,dpsAir:0,dpsBld:0,canHitAir:!1,tier:1},heli:{supply:350,fuel:125,cap:4,time:35,hp:1300,armor:"air",speed:8,sight:7,range:6,dpsInf:40,dpsVeh:115,dpsAir:25,dpsBld:65,canHitAir:!0,tier:2},tiltrotor:{supply:300,fuel:75,cap:3,time:30,hp:1100,armor:"air",speed:8,sight:6,range:3,dpsInf:20,dpsVeh:5,dpsAir:0,dpsBld:5,canHitAir:!1,tier:2},gunship:{supply:800,fuel:350,cap:9,time:65,hp:4200,armor:"air",speed:4,sight:8,range:8,dpsInf:130,dpsVeh:220,dpsAir:45,dpsBld:150,canHitAir:!0,tier:3},recon:{supply:100,fuel:0,cap:2,time:15,hp:450,armor:"light",speed:10,sight:9,range:3,dpsInf:15,dpsVeh:5,dpsAir:0,dpsBld:5,canHitAir:!1,tier:0},bunker:{supply:200,fuel:75,cap:0,time:0,hp:1800,armor:"building",speed:0,sight:5,range:4,dpsInf:40,dpsVeh:5,dpsAir:0,dpsBld:5,canHitAir:!1,tier:1}},Li=[[-38,-28],[-36,8],[-39,30],[38,-26],[37,12],[39,32],[-18,-24],[20,24],[-26,36],[24,-38],[-34,-16],[-32,18],[-28,-34],[33,-8],[34,22],[-14,28],[16,-32],[-22,14],[12,26],[-8,-18],[-42,-40],[-43,-20],[-42,20],[-43,40],[42,-40],[43,-18],[42,8],[43,28],[41,44],[-30,-46],[-18,-48],[18,-48],[30,-46],[-28,48],[-12,49],[14,49],[28,47],[-36,-8],[36,-32],[36,36],[-20,40],[22,-44],[-8,44]];function xh(i,e){return mo(i,e)>.45?"road":Li.some(([t,n])=>Math.hypot(i-t,e-n)<6)?"forest":gh.some(t=>Math.hypot(i-t.x,e-t.z)<8)?"town":qe(i,e)>2.6?"hills":"open"}function Nn(i){return mn[i]?.armor??"building"}function Pn(i){return Nn(i)==="air"}function Jn(i){return Nn(i)==="infantry"}function ic(i,e){return i==="recon"&&On(e)==="china"}function Up(i,e,t,n=0){const s=xh(e,t),r=Nn(i);return r==="air"?1:go(e,t)&&ic(i,n)?.42:s==="road"?r==="infantry"?1:1.25:s==="forest"?r==="infantry"?1:r==="heavy"?.65:.8:s==="town"?r==="infantry"?1:r==="heavy"?.7:.85:s==="hills"?r==="infantry"?.9:r==="heavy"?.5:.75:1}function jm(i,e,t){const n=xh(e,t),s=Nn(i);return s==="infantry"&&n==="forest"?.7:s==="infantry"&&n==="town"?.65:s==="heavy"&&n==="forest"?1.25:s==="heavy"&&n==="town"?1.3:1}function Zm(i,e,t){const n=xh(e,t);return Nn(i)!=="air"&&(n==="forest"||n==="town")}function Mu(i,e){const t=mn[i];if(!t)return 0;const n=Nn(e);return n==="air"?t.canHitAir?t.dpsAir:0:n==="infantry"?t.dpsInf:n==="building"?t.dpsBld:t.dpsVeh}function jr(i,e){const t=(mn[i]?.sight??4)*Ym;return On(e)==="china"?t*1.15:t}const $m=[[-30,-18,1.4],[31,-16,1.2],[-28,16,1.5],[29,18,1.3],[-12,-12,.9],[14,10,1.1],[-8,20,1],[10,-20,1.2],[-34,4,1.6],[35,-2,1.4]],e0=[[-4,6],[5,4],[-3,-2],[6,-3],[0,8]],t0=[[-6,-30],[6,-30],[-6,30],[6,30]];function n0(){const i=[];for(let e=0;e<6;e++)for(let t=0;t<6;t++){const n=-8+t*3.1,s=-6+e*3;Math.hypot(n,s-2)<3.2||Math.abs(n)<2.4||i.push({x:n,z:s,r:1.15,kind:"house"})}return i}function i0(){const i=[];for(const[e,t,n]of[[0,-42,-34.8],[0,42,34.8]])for(let s=-6;s<=6;s++){const r=s*1.05;Math.abs(r)<3.4&&Math.abs(t+7.2-n)<.2||i.push({x:e+r,z:t+7.2,r:.48,kind:"wall"}),Math.abs(r)<3.4&&Math.abs(t-7.2-n)<.2||i.push({x:e+r,z:t-7.2,r:.48,kind:"wall"}),i.push({x:e-7.2,z:t+r,r:.48,kind:"wall"}),i.push({x:e+7.2,z:t+r,r:.48,kind:"wall"})}return i}let vd=[],Qp=0;function Op(i){const e=i.map(n=>`${n.x.toFixed(1)},${n.z.toFixed(1)},${n.r.toFixed(1)}`).join("|"),t=vd.map(n=>`${n.x.toFixed(1)},${n.z.toFixed(1)},${n.r.toFixed(1)}`).join("|");return e===t?!1:(vd=i,Qp+=1,!0)}function qs(){return vd}function Gp(){return Qp}const s0=[...$m.map(([i,e,t])=>({x:i,z:e,r:t*.85,kind:"rock"})),...e0.map(([i,e])=>({x:i,z:e,r:1.45,kind:"house"})),...n0(),{x:1.6,z:2.4,r:.55,kind:"tower"},...t0.map(([i,e])=>({x:i,z:e,r:1.5,kind:"bag"})),{x:Gr.x,z:Gr.z,r:Gr.radius,kind:"dozer"},...i0()];function r0(i,e){return mh(i,e)>1.15||i>Ve.halfX-2.2||i<-46+2.2}function zp(i,e,t=.18){if(r0(i,e))return!0;for(const n of s0)if(Math.hypot(i-n.x,e-n.z)<n.r+t)return!0;return!1}function a0(i,e,t,n=.2){for(const s of t)if(Math.hypot(i-s.x,e-s.z)<s.r+n)return s;return null}function Ws(i,e,t,n,s){return go(i,e)&&!ic(t,n)||zp(i,e)?!0:!!a0(i,e,s,.15)}const la=2,cn=Math.ceil(Ve.halfX*2/la),Zr=Math.ceil(Ve.halfZ*2/la),Ns=new Map;function o0(i,e,t,n,s,r){return`${i}|${e}|${Wa(t)},${Xa(n)}|${Wa(s)},${Xa(r)}`}function bo(i){return-46+(i+.5)*la}function xo(i){return-54+(i+.5)*la}function Wa(i){return Math.max(0,Math.min(cn-1,Math.floor((i+Ve.halfX)/la)))}function Xa(i){return Math.max(0,Math.min(Zr-1,Math.floor((i+Ve.halfZ)/la)))}function Oa(i,e,t,n){const s=bo(i),r=xo(e);return t==="drone"||t==="heli"||t==="tiltrotor"||t==="gunship"?!1:Ws(s,r,t,n,qs())}function Ka(i,e,t="infantry",n=0){const s=nc(i,e);if(!Oa(Wa(s.x),Xa(s.z),t,n)&&(!go(s.x,s.z)||ic(t,n)))return s;let r=s,a=1/0;for(let o=0;o<Zr;o++)for(let l=0;l<cn;l++){if(Oa(l,o,t,n))continue;const c=bo(l),d=xo(o),h=(c-s.x)**2+(d-s.z)**2;h<a&&(a=h,r={x:c,z:d})}return r}const Hp=new Float32Array(cn*Zr);let Vp=-1;function qp(){Ns.clear(),Vp=Gp();for(let i=0;i<Zr;i++)for(let e=0;e<cn;e++){const t=bo(e),n=xo(i);Hp[i*cn+e]=1+mh(t,n)*1.55}}qp();function l0(i,e,t,n){const s=Math.max(.35,Up(i,bo(t),xo(n),e));return Hp[n*cn+t]/s}function Wp(i,e,t,n,s,r=0){Vp!==Gp()&&qp();const a=o0(i,r,e,t,n,s),o=Ns.get(a);if(o)return o.map(C=>({x:C.x,z:C.z}));const l=Ka(e,t,i,r),c=Ka(n,s,i,r),d=Wa(l.x),h=Xa(l.z),u=Wa(c.x),f=Xa(c.z);if(d===u&&h===f)return Ns.set(a,[c]),[c];const p=cn*Zr,m=new Int32Array(p).fill(-1),g=new Float32Array(p).fill(1/0),A=[],x=h*cn+d,_=f*cn+u;g[x]=0,A.push(x);const E=C=>{const I=C%cn,R=Math.floor(C/cn);return Math.hypot(I-u,R-f)};for(;A.length;){let C=0,I=1/0;for(let T=0;T<A.length;T++){const U=g[A[T]]+E(A[T]);U<I&&(I=U,C=T)}const R=A[C];if(A[C]=A[A.length-1],A.pop(),R===_)break;const D=R%cn,k=Math.floor(R/cn);for(let T=-1;T<=1;T++)for(let U=-1;U<=1;U++){if(!U&&!T)continue;const Q=D+U,O=k+T;if(Q<0||O<0||Q>=cn||O>=Zr||Oa(Q,O,i,r)||U&&T&&(Oa(D+U,k,i,r)||Oa(D,k+T,i,r)))continue;const $=O*cn+Q,G=(U&&T?1.414:1)*l0(i,r,Q,O),W=g[R]+G;W>=g[$]||(m[$]=R,g[$]=W,A.includes($)||A.push($))}}if(m[_]<0&&x!==_)return Ns.set(a,[]),[];const y=[];let M=_;for(y.push(M);M!==x&&m[M]>=0;)M=m[M],y.push(M);y.reverse();const b=y.map(C=>({x:bo(C%cn),z:xo(Math.floor(C/cn))}));b[b.length-1]=c;const v=d0(b,i,r);return Ns.size>400&&Ns.clear(),Ns.set(a,v),v.map(C=>({x:C.x,z:C.z}))}function c0(i,e,t,n){const s=Math.hypot(e.x-i.x,e.z-i.z),r=Math.max(2,Math.ceil(s/.4));for(let a=1;a<=r;a++){const o=a/r,l=i.x+(e.x-i.x)*o,c=i.z+(e.z-i.z)*o;if(t!=="drone"&&t!=="heli"&&t!=="tiltrotor"&&t!=="gunship"&&Ws(l,c,t,n,qs())||go(l,c)&&!ic(t,n))return!1}return!0}function d0(i,e,t){if(i.length<=2)return i;const n=[i[0]];let s=0;for(let r=2;r<i.length;r++)c0(i[s],i[r],e,t)||(n.push(i[r-1]),s=r-1);return n.push(i[i.length-1]),n}const h0=3,u0=.72,f0=1.35,p0=0,A0={assault:3,engineer:2,medic:1,sniper:0},_o={leaderShockSeconds:h0,leaderShockAccuracy:u0,leaderShockReaction:f0,replacementRank:p0,defaultByClass:A0},g0=_o.leaderShockSeconds,m0=_o.leaderShockAccuracy,b0=_o.leaderShockReaction;function x0(i){return i.map(e=>_o.defaultByClass[e]??0)}function yd(i,e){if(!i||!e)return 0;let t=-1,n=-1;for(let s=0;s<i.length;s++){if((i[s]??0)<=0)continue;const r=e[s]??0;r>n&&(n=r,t=s)}return t<0?0:t}function _0(){return _o.replacementRank}const Fr=4,Ja=32,_h=32,Md=Array.from({length:Ja*_h},()=>[]);function E0(i,e){const t=Math.max(0,Math.min(Ja-1,Math.floor((i+64)/Fr)));return Math.max(0,Math.min(_h-1,Math.floor((e+64)/Fr)))*Ja+t}function Su(i){for(const e of Md)e.length=0;for(const e of i)e.alive&&Md[E0(e.x,e.z)].push(e)}function Xp(i,e,t,n){n.length=0;const s=Math.max(0,Math.floor((i-t+64)/Fr)),r=Math.min(Ja-1,Math.floor((i+t+64)/Fr)),a=Math.max(0,Math.floor((e-t+64)/Fr)),o=Math.min(_h-1,Math.floor((e+t+64)/Fr));for(let l=a;l<=o;l++)for(let c=s;c<=r;c++){const d=Md[l*Ja+c];for(let h=0;h<d.length;h++)n.push(d[h])}return n}const v0={depot:{name:"Supply Depot",supply:150,time:20,tier:0},fuel:{name:"Fuel Depot",supply:200,time:25,tier:0},barracks:{name:"Barracks",supply:150,time:25,tier:0},motor:{name:"Motor Pool",supply:175,time:30,tier:1},airfield:{name:"Airfield",supply:200,time:35,tier:1},intel:{name:"Intel Center",supply:250,time:35,tier:1},lab:{name:"R&D and Logistics Lab",supply:300,time:40,tier:1}},Kp=[{tier:1,fuel:400,time:45,hp:54e3},{tier:2,fuel:1e3,time:75,hp:84e3},{tier:3,fuel:1500,time:100,hp:111e3}];function y0(i,e){const t=i.units.filter(s=>s.alive&&s.team===e&&s.kind==="fuel").length,n=i.jobs.filter(s=>s.team===e&&s.kind==="fuel").length;return 200+(t+n)*300}function yc(i,e,t){const n=i.units.filter(r=>r.alive&&r.team===e&&(t?r.kind===t:r.kind==="depot"||r.kind==="fuel")).length,s=i.jobs.filter(r=>r.team===e&&(t?r.kind===t:r.kind==="depot"||r.kind==="fuel")).length;return n+s}const M0=[[-10,8],[0,10],[10,8],[-14,2],[14,2],[-8,-5],[8,-5]];function ki(i,e){const t=[];return i.bases.filter(n=>n.team===e).forEach((n,s)=>{for(let r=0;r<zm(n.tier);r++){const[a,o]=M0[r];t.push({id:s*10+r,x:n.x+a,z:n.z+(e===0?o:-o)})}}),t}function Eh(i,e,t){const n=ki(i,e).find(s=>s.id===t);return!n||i.jobs.some(s=>s.team===e&&s.pad===t)?!1:!i.units.some(s=>s.alive&&s.team===e&&s.kind!=="hq"&&s.kind!=="infantry"&&s.kind!=="recon"&&s.kind!=="abrams"&&Math.hypot(s.x-n.x,s.z-n.z)<2.4)}function ns(i,e,t,n){const s=v0[n];if(i.hqTier[e]<s.tier)return`${s.name} needs HQ T${s.tier}`;if(!Eh(i,e,t))return"Pad is busy";if(n==="depot"&&yc(i,e,"depot")>=4)return"Supply Depot limit is 4";if(n==="fuel"&&yc(i,e,"fuel")>=3)return"Fuel Depot limit is 3";if((n==="depot"||n==="fuel")&&yc(i,e)>=5)return"Depot limit is 5";const r=n==="fuel"?y0(i,e):s.supply,a=n==="intel"?100:n==="lab"?150:0;return i.supplies[e]<r?"Not enough Supply":i.fuel[e]<a?"Not enough Fuel":(i.supplies[e]-=r,i.fuel[e]-=a,i.jobs.push({team:e,pad:t,kind:n,left:s.time,total:s.time,supply:r,fuel:a}),null)}function Sd(i,e,t){const n=i.bases.find(r=>r.team===e&&t===void 0)??i.bases.find(r=>r.team===e);if(!n)return"No HQ";const s=Kp[n.tier];return s?i.jobs.some(r=>r.team===e&&r.kind==="upgrade"&&r.pad===n.hqId)?"HQ upgrade already running":i.fuel[e]<s.fuel?"Not enough Fuel":(i.fuel[e]-=s.fuel,i.jobs.push({team:e,pad:n.hqId,kind:"upgrade",left:s.time,total:s.time,supply:0,fuel:s.fuel}),null):"HQ is already T3"}function S0(i,e,t){const n=i.jobs.findIndex(r=>r.team===e&&r.pad===t);if(n<0)return"Nothing to cancel";const s=i.jobs[n];return i.supplies[e]+=s.supply,i.fuel[e]+=s.fuel,i.jobs.splice(n,1),null}function w0(i,e,t){for(const n of[...i.jobs]){if(n.left-=e,n.left>0)continue;if(i.jobs=i.jobs.filter(r=>r!==n),n.kind==="upgrade"){const r=i.bases.find(l=>l.team===n.team&&l.hqId===n.pad)??i.bases.find(l=>l.team===n.team);r&&(r.tier+=1),i.hqTier[n.team]=Math.max(...i.bases.filter(l=>l.team===n.team).map(l=>l.tier),0);const a=i.units.find(l=>l.id===r?.hqId),o=Kp[(r?.tier??1)-1];if(a&&o){const l=a.hp/a.hpMax;a.hpMax=o.hp,a.hp=Math.max(1,o.hp*l)}continue}const s=ki(i,n.team).find(r=>r.id===n.pad);s&&t(n.team,n.kind,s.x,s.z)}}const ui=2,ni=Math.ceil(Ve.halfX*2/ui),ei=Math.ceil(Ve.halfZ*2/ui);function wu(){const i=ni*ei;return{visible:new Uint8Array(i),explored:new Uint8Array(i)}}function I0(i,e){const t=Math.max(0,Math.min(ni-1,Math.floor((i+Ve.halfX)/ui)));return Math.max(0,Math.min(ei-1,Math.floor((e+Ve.halfZ)/ui)))*ni+t}function Jp(i){i.fogVisible.fill(0);for(const e of i.units){if(!e.alive||e.team!==0)continue;const t=jr(e.kind,0),n=Math.max(0,Math.floor((e.x-t+Ve.halfX)/ui)),s=Math.min(ni-1,Math.floor((e.x+t+Ve.halfX)/ui)),r=Math.max(0,Math.floor((e.z-t+Ve.halfZ)/ui)),a=Math.min(ei-1,Math.floor((e.z+t+Ve.halfZ)/ui));for(let o=r;o<=a;o++)for(let l=n;l<=s;l++){const c=-46+(l+.5)*ui,d=-54+(o+.5)*ui;if(Math.hypot(c-e.x,d-e.z)>t)continue;const h=o*ni+l;i.fogVisible[h]=1,i.fogExplored[h]=1}}}function zr(i,e,t){const n=I0(e,t);return i.fogVisible[n]?2:i.fogExplored[n]?1:0}function Us(i,e,t){return zr(i,e,t)===2}const Yp=[];function Xs(i,e){const t=Yp.pop();if(!t){i.fx.push(e);return}t.kind=e.kind,t.x=e.x,t.y=e.y,t.z=e.z,t.tx=e.tx,t.ty=e.ty,t.tz=e.tz,t.team=e.team,t.life=e.life,i.fx.push(t)}function Ct(i){return Np[i]}function $r(i){const e=nc(i.x,i.z);i.x=e.x,i.z=e.z,i.y=Pr(i.x,i.z)+(i.kind==="drone"||i.kind==="heli"||i.kind==="tiltrotor"||i.kind==="gunship"?4.2:0)}function jp(i){const e=[];for(const t of i.units)!t.alive||Ct(t.kind).mobile||e.push({x:t.x,z:t.z,r:Ct(t.kind).radius,kind:"building"});return e}function C0(i){Op(jp(i))}function Gs(i,e){if(!Ct(e.kind).mobile||Pn(e.kind)){$r(e);return}const t=nc(e.x,e.z);if(e.x=t.x,e.z=t.z,Ws(e.x,e.z,e.kind,e.team,qs())||zp(e.x,e.z,.2)){const n=Ka(e.x,e.z,e.kind,e.team);e.x=n.x,e.z=n.z}$r(e)}function Vn(i,e,t,n,s){const r=Ct(t),a={id:i.nextId++,team:e,kind:t,x:n,z:s,y:0,hp:r.hp,hpMax:r.hp,facing:e===0?0:Math.PI,turret:e===0?0:Math.PI,alive:!0,order:"idle",tx:n,tz:s,targetId:null,cool:0,walk:0,flash:0,destroyed:!1},o=Sh(i,e,t);if(o>0&&(a.hpMax=Math.round(a.hpMax*(1+o)),a.hp=a.hpMax),Jn(t)){a.squad=!0,a.hpMax=On(e)==="china"?Math.round(a.hpMax*.9):a.hpMax,a.hp=a.hpMax;const l=a.hpMax/4;a.members=[l,l,l,l],a.classes=["assault","engineer","medic","sniper"],a.ranks=x0(a.classes),a.leader=yd(a.members,a.ranks),a.xp=0}return i.research[e].fortify&&!Ct(t).mobile&&(a.hpMax=Math.round(a.hpMax*1.2),a.hp=a.hpMax),$r(a),i.units.push(a),Ct(t).mobile&&(i.tally.built[e]+=1),a}function T0(i,e,t,n){const s=mn[t]?.armor==="light"||mn[t]?.armor==="medium"||mn[t]?.armor==="heavy"||mn[t]?.armor==="air";return i.research[e].fuelEff&&s?Math.round(n*.85):n}function B0(i="normal",e=!1){const t={time:0,paused:!1,supplies:[750,750],fuel:[200,200],hqTier:[0,0],jobs:[],buildPad:null,rallyBuilding:null,selectedTurret:null,difficulty:i,bases:[],research:[{inf:0,veh:0,air:0,grenade:!1,logistics:0,reinforce:0,fortify:!1,fuelEff:!1},{inf:0,veh:0,air:0,grenade:!1,logistics:0,reinforce:0,fortify:!1,fuelEff:!1}],researchJobs:[],powerCd:[{},{}],armedPower:null,zones:[],bunkers:[],queues:[],armyCap:60,units:[],flags:gh.map(r=>({...r,owner:-1,capture:0,capturing:-1})),expansions:As.map(r=>({id:r.id,owner:-1,capture:0,capturing:-1,built:!1,buildLeft:0})),nextId:1,selected:[],winner:null,artilleryCd:0,artilleryArmed:!1,fps:!1,fpsUnitId:null,aiTimer:8,aiWave:0,shotsFired:0,lastShotKind:"rifle",fx:[],toast:"",toastUntil:0,toastHideAt:0,depotCount:0,fogVisible:wu().visible,fogExplored:wu().explored,tutorial:e,tutorialHold:e,tutorialMark:e?{x:-22,z:-14}:null,tutorialFoe:null,pathLeft:8,tally:{built:[0,0],lost:[0,0],killed:[0,0],supply:[0,0],fuel:[0,0],powers:[0,0]}},n=Vn(t,0,"hq",or.x,or.z),s=Vn(t,1,"hq",lr.x,lr.z);n.rallyX=or.x,n.rallyZ=or.z+6,s.rallyX=lr.x,s.rallyZ=lr.z-6,t.bases.push({team:0,hqId:n.id,tier:0,x:or.x,z:or.z}),t.bases.push({team:1,hqId:s.id,tier:0,x:lr.x,z:lr.z});for(const[r,a]of[[-3,-35],[3,-35]])Vn(t,0,"infantry",r,a);for(const[r,a]of[[-3,35],[3,35]])Vn(t,1,"infantry",r,a);if(e){Vn(t,0,"antiarmor",6,-36);const r=t.units.find(a=>a.team===1&&a.kind==="hq");r&&(r.hpMax=900,r.hp=900)}return Jp(t),t}function ci(i,e,t,n,s){return Vn(i,e,t,n,s)}function Jt(i,e){return i.units.find(t=>t.id===e)}function lt(i,e){return i.units.filter(t=>t.alive&&(e===void 0||t.team===e))}function vh(i){return lt(i,0).filter(e=>Ct(e.kind).mobile)}function R0(i,e=0){return i.flags.filter(t=>t.owner===e).length}function Do(i,e){const t=i.units.filter(r=>r.alive&&r.team===e&&r.kind==="depot").length*2.7,n=i.expansions.filter(r=>r.owner===e&&r.built).length*2.2,s=i.flags.filter(r=>r.owner===e&&r.id!==1).length*1.8;return t+n+s}function Zp(i,e){return i.flags.some(t=>t.id===1&&t.owner===e)}function $p(i,e,t){const n=i.expansions.find(s=>s.id===t);return!n||n.owner!==e?"Capture the expansion first":n.built||n.buildLeft>0?"Expansion already building":i.supplies[e]<200?"Not enough Supply":(i.supplies[e]-=200,n.buildLeft=12,null)}function Lo(i,e){return i.units.filter(t=>t.alive&&t.team===e&&t.kind==="fuel").length*3}function sc(i,e){let t=0;for(const n of i.units)!n.alive||n.team!==e||(t+=mn[n.kind]?.cap??0);return t+=i.queues.filter(n=>n.team===e).reduce((n,s)=>n+s.cap,0),t}function nn(i,e,t=2){i.toast=e,i.toastUntil=i.time+t;const n=typeof performance<"u"?performance.now():Date.now();i.toastHideAt=n+t*1e3}function wd(i,e){i.selected=[];for(const t of i.units)e!==null&&t.id===e&&t.alive&&t.team===0&&Ct(t.kind).mobile&&i.selected.push(t.id)}function Mc(i){i.selected=vh(i).map(e=>e.id)}function Iu(i,e){i.selected=vh(i).filter(t=>e.includes(t.id)).map(t=>t.id)}function D0(i,e){i.selected=vh(i).filter(t=>t.kind===e).map(t=>t.id)}function L0(i){i.selected=[]}function Ya(i){return i.selected.map(e=>Jt(i,e)).filter(e=>!!e&&e.alive)}function P0(i,e,t){const n=Math.max(1,Math.ceil(Math.sqrt(i))),s=i>6?2.6:2.3,r=Math.ceil(i/n),a=[];for(let o=0;o<i;o++){const l=o%n,c=Math.floor(o/n),d=e+(l-(n-1)/2)*s,h=t+(c-(r-1)/2)*s;a.push(Ka(d,h))}return a}function eA(i,e,t){const n=Ya(i);if(!n.length)return!1;const s=P0(n.length,e,t);return n.forEach((r,a)=>{r.order="move",r.tx=s[a].x,r.tz=s[a].z,r.targetId=null}),!0}function F0(i,e){const t=Jt(i,e),n=Ya(i);if(!t||!t.alive||t.team===0||!n.length)return!1;for(const s of n)s.order="attack",s.targetId=t.id,s.tx=t.x,s.tz=t.z;return!0}function k0(i,e,t=0){const n=Om[e];if(i.supplies[t]<n)return"Not enough supplies";const s=lt(i,t).find(o=>o.kind==="hq");if(!s)return"HQ destroyed";i.supplies[t]-=n;const r=t===0?-1:1,a=(Math.random()-.5)*6;return Vn(i,t,e,s.x+a,s.z+r*6),null}function Cu(i){return i.artilleryCd>0?`Artillery ready in ${Math.ceil(i.artilleryCd)}s`:(i.artilleryArmed=!0,nn(i,"Tap the ground to call the strike"),null)}function N0(i,e,t){if(i.artilleryCd>0)return`Artillery ready in ${Math.ceil(i.artilleryCd)}s`;const n=nc(e,t),s=qe(n.x,n.z);Xs(i,{kind:"artillery",x:n.x,y:s+.2,z:n.z,tx:n.x,ty:s,tz:n.z,team:0,life:1.8}),Xs(i,{kind:"boom",x:n.x,y:s+.4,z:n.z,tx:n.x,ty:s,tz:n.z,team:0,life:1.35});for(const r of i.units){if(!r.alive)continue;const a=Math.hypot(r.x-n.x,r.z-n.z);if(a<9){const o=(r.kind==="hq"?90:r.kind==="abrams"?70:110)*(1-a/9);nA(i,r,o)}}return i.artilleryCd=45,i.artilleryArmed=!1,nn(i,"Artillery strike"),null}function tA(i){const e=Ya(i);return e.length===1&&(e[0].kind==="infantry"||e[0].kind==="abrams")}function Tu(i){return tA(i)?(i.fps=!0,i.fpsUnitId=i.selected[0],i.toast="",i.toastUntil=0,i.toastHideAt=0,!0):!1}function gs(i){i.fps=!1,i.fpsUnitId=null}function U0(i,e,t,n,s){if(!i.fps||i.fpsUnitId===null)return;const r=Jt(i,i.fpsUnitId);if(!r||!r.alive){gs(i);return}r.facing+=t*s*(r.kind==="abrams"?1.3:2.1),r.turret=r.facing;const a=Ct(r.kind).speed*.92,o=r.x+Math.sin(r.facing)*e*a*s,l=r.z+Math.cos(r.facing)*e*a*s;!Pn(r.kind)&&Ws(o,l,r.kind,r.team,qs())?$r(r):(r.x=o,r.z=l,r.walk+=Math.abs(e)*s*8,Gs(i,r)),r.order="idle",n&&sA(i,r,!0)}const Q0=[80,200,400];function O0(i){let e=0;for(const t of Q0)i>=t&&(e+=1);return e}function yh(i,e,t){if(!e.alive||t<=0)return;e.xp=(e.xp??0)+t;const n=O0(e.xp);if(n<=(e.rank??0))return;const s=n-(e.rank??0);e.rank=n,e.rankPop=.7;for(let r=0;r<s;r++)e.hpMax=Math.round(e.hpMax*1.1),e.hp=Math.min(e.hpMax,Math.round(e.hp*1.1)),e.members&&(e.members=e.members.map(a=>a<=0?0:Math.min(e.hpMax/e.members.length,a*1.1)));e.team===0&&nn(i,e.kind==="infantry"?"Squad ranked up":"Unit ranked up"),i.rankChime=!0}function G0(i,e){if(e===void 0)return;const t=Jt(i,e);!t||!t.alive||(t.kills=(t.kills??0)+1,yh(i,t,40))}function Id(i){if(!i.members)return;const e=i.leader??yd(i.members,i.ranks),t=yd(i.members,i.ranks);i.alive&&i.hp>0&&t!==e&&(i.leaderShock=g0,i.leaderBark=!0),i.leader=t}function zs(i,e){return!i.members||!i.classes?!1:i.classes.some((t,n)=>t===e&&(i.members?.[n]??0)>0)}function z0(i,e,t){const n=Jt(i,t);if(!n||!n.alive||n.team!==e||!n.members)return"Select a squad";const s=n.members.findIndex(o=>o<=0);if(s<0)return"Squad is full";if((n.reinforceLeft??0)>0)return"Already reinforcing";const r=lt(i,e).find(o=>o.kind==="hq"&&Math.hypot(o.x-n.x,o.z-n.z)<14),a=i.zones.some(o=>o.kind==="resupply"&&o.team===e&&Math.hypot(o.x-n.x,o.z-n.z)<=o.radius);return!r&&!a?"Reinforce near HQ or Resupply":i.supplies[e]<40?"Not enough Supply":(i.supplies[e]-=40,n.reinforceLeft=8,n.reinforceSlot=s,null)}function nA(i,e,t){if(e.garrison&&(t*=.5),e.members){let n=t;for(let s=0;s<e.members.length&&n>0;s++){if(e.members[s]<=0)continue;const r=Math.min(e.members[s],n);e.members[s]-=r,n-=r}e.hp=e.members.reduce((s,r)=>s+Math.max(0,r),0),Id(e)}else e.hp-=t;e.hp<=0&&(e.hp=0,e.alive=!1,e.destroyed=!0,Ct(e.kind).mobile||Op(jp(i)),Xs(i,{kind:"boom",x:e.x,y:e.y+1,z:e.z,tx:e.x,ty:e.y,tz:e.z,team:e.team,life:1.2}),Xs(i,{kind:"smoke",x:e.x,y:e.y+1.2,z:e.z,tx:e.x,ty:e.y,tz:e.z,team:e.team,life:3.5}),i.selected=i.selected.filter(n=>n!==e.id),i.fpsUnitId===e.id&&gs(i),i.tally.lost[e.team]+=1,i.tally.killed[e.team===0?1:0]+=1,G0(i,e.lastHit))}const iA=[];function Mh(i,e,t){if(e.targetId!==null&&i.time<(e.acquireAt??0)){const a=Jt(i,e.targetId);if(a&&a.alive&&a.team!==e.team)return a}let n=null,s=t;const r=Xp(e.x,e.z,t,iA);for(let a=0;a<r.length;a++){const o=r[a];if(!o.alive||o.team===e.team)continue;const l=Math.hypot(o.x-e.x,o.z-e.z);Zm(o.kind,o.x,o.z)&&l>jr(e.kind,e.team)*(e.kind==="infantry"&&zs(e,"sniper")?1.25:1)*.45||l<s&&(s=l,n=o)}return e.acquireAt=i.time+.22+e.id%5*.02,n&&(e.targetId=e.order==="attack"&&e.targetId!==null?e.targetId:n.id),n}function H0(i){return i.kind==="abrams"||i.kind==="howitzer"||i.kind==="aadv"?"cannon":i.kind==="turret"?(i.gun??0)>=2?"cannon":"mg":i.kind==="guntruck"||i.kind==="heli"||i.kind==="gunship"?"mg":"rifle"}function sA(i,e,t=!1){if(!e.alive||e.cool>0)return;const n=Ct(e.kind);if(n.damage<=0)return;let s=null;if(e.order==="attack"&&e.targetId!==null){const p=Jt(i,e.targetId);p&&p.alive&&(s=p)}const r=jr(e.kind,e.team);if(s||(s=Mh(i,e,t?r*1.15:r)),!s)return;const a=i.zones.some(p=>p.kind==="smoke"&&Math.hypot(s.x-p.x,s.z-p.z)<=p.radius),o=i.zones.some(p=>p.kind==="smoke"&&Math.hypot(e.x-p.x,e.z-p.z)<=p.radius);if(a&&!o&&!Pn(e.kind)&&e.kind!=="howitzer"||Pn(s.kind)&&Mu(e.kind,s.kind)<=0||Math.hypot(s.x-e.x,s.z-e.z)>(t?n.range*1.15:n.range)+.4)return;const c=Math.atan2(s.x-e.x,s.z-e.z);if(e.kind==="abrams"){let p=c-e.turret;for(;p>Math.PI;)p-=Math.PI*2;for(;p<-Math.PI;)p+=Math.PI*2;if(Math.abs(p)>.18&&!t)return;e.turret=c}else e.facing=c,e.turret=c;e.cool=n.cool*((e.leaderShock??0)>0?b0:1),e.flash=.14,i.shotsFired+=1,i.lastShotKind=H0(e);const d=e.y+(e.kind==="abrams"?1.7:e.kind==="recon"?1.5:1.35),h=e.kind==="abrams"?4.6:e.kind==="recon"?1.6:.95;Xs(i,{kind:"muzzle",x:e.x+Math.sin(e.turret)*h,y:d,z:e.z+Math.cos(e.turret)*h,tx:s.x,ty:s.y+1,tz:s.z,team:e.team,life:.16}),Xs(i,{kind:"tracer",x:e.x+Math.sin(e.turret)*h,y:d,z:e.z+Math.cos(e.turret)*h,tx:s.x,ty:s.y+1,tz:s.z,team:e.team,life:.22}),Xs(i,{kind:e.kind==="abrams"?"boom":"impact",x:s.x,y:s.y+.8,z:s.z,tx:s.x,ty:s.y+.7,tz:s.z,team:e.team,life:e.kind==="abrams"?.5:.28});let u=Mu(e.kind,s.kind);if((e.leaderShock??0)>0&&(u*=m0),e.kind==="infantry"&&e.members&&(Nn(s.kind)!=="infantry"&&Nn(s.kind)!=="air"&&(u*=zs(e,"engineer")?1.45:.55),Nn(s.kind)==="infantry"&&zs(e,"assault")&&(u*=1.35),Nn(s.kind)==="infantry"&&zs(e,"sniper")&&Math.hypot(s.x-e.x,s.z-e.z)>8&&(u*=1.3),zs(e,"sniper")&&(s.markedUntil=i.time+4),(s.markedUntil??0)>i.time&&(u*=1.1)),e.kind==="turret"&&(e.buildLeft??0)>0)return;if(e.kind==="turret"){const p=e.gun??0,m=Pn(s.kind),g=s.kind==="infantry"||s.kind==="aateam"||s.kind==="sniper"||s.kind==="antiarmor";if(u=m?p===2?65:0:g?p===2?145:p===1?100:65:p===2?90:p===1?35:10,e.addon==="grenade"&&(u+=m?0:g?100:15),e.addon==="at"&&(u+=m||g?5:180),e.addon==="aa"&&m&&(u+=200),u<=0)return}s.lastHit=e.id;const f=u*(1+Sh(i,e.team,e.kind))*(1+(e.rank??0)*.1)*jm(s.kind,s.x,s.z);nA(i,s,f),yh(i,e,f*.12),e.combatT=i.time}const Sc=[];function V0(i){Sc.length=0;for(const t of i.units)t.alive&&Sc.push(t);const e=Sc;for(let t=0;t<e.length;t++){const n=e[t],s=Xp(n.x,n.z,4.2,iA);for(let r=0;r<s.length;r++){const a=s[r];if(a.id<=n.id)continue;const o=Ct(n.kind).radius,l=Ct(a.kind).radius;let c=a.x-n.x,d=a.z-n.z,h=Math.hypot(c,d);const u=o+l;if(h<.001&&(c=.02,d=.01,h=Math.hypot(c,d)),h<u){const f=(u-h)*.52,p=c/h,m=d/h;Ct(n.kind).mobile&&(n.x-=p*f,n.z-=m*f),Ct(a.kind).mobile&&(a.x+=p*f,a.z+=m*f)}}}for(const t of e)Ct(t.kind).mobile&&Gs(i,t)}function q0(i,e){for(const t of i.units){if(!t.alive||!Ct(t.kind).mobile||i.fps&&i.fpsUnitId===t.id)continue;if(t.garrison){const m=Jt(i,t.garrison);if(m&&m.alive&&t.order!=="move"){t.x=m.x,t.z=m.z,$r(t);continue}t.garrison=null}let n=t.tx,s=t.tz;if(t.order==="attack"&&t.targetId!==null){const m=Jt(i,t.targetId);m&&m.alive?(Math.hypot(m.x-t.x,m.z-t.z)>Ct(t.kind).range*.82?(n=m.x,s=m.z):(n=t.x,s=t.z),t.tx=m.x,t.tz=m.z):(t.order="idle",t.targetId=null)}if(t.order==="idle"){t.walk*=.9,Gs(i,t);continue}Pn(t.kind)||W0(i,t,n,s);const r=!Pn(t.kind)&&t.path&&t.path.length?t.path[Math.min(t.pathI??0,t.path.length-1)].x:n,a=!Pn(t.kind)&&t.path&&t.path.length?t.path[Math.min(t.pathI??0,t.path.length-1)].z:s,o=r-t.x,l=a-t.z,c=Math.hypot(o,l);if(c<.28){if(t.path&&(t.pathI??0)<t.path.length-1){t.pathI=(t.pathI??0)+1;continue}t.order==="move"&&(t.order="idle");continue}const d=Ct(t.kind).speed*Up(t.kind,t.x,t.z,t.team),h=Math.min(c,d*e),u=t.x+o/c*h,f=t.z+l/c*h;if(!Pn(t.kind)&&(Ws(u,f,t.kind,t.team,qs())||Wm(u,f))){const m=t.x+o/c*h,g=t.z+l/c*h;Ws(m,t.z,t.kind,t.team,qs())?Ws(t.x,g,t.kind,t.team,qs())||(t.z=g):t.x=m,t.path=void 0,Gs(i,t);continue}const p=i.units.some(m=>m.alive&&m.id!==t.id&&Ct(m.kind).mobile&&!Pn(m.kind)&&Math.hypot(m.x-u,m.z-f)<(Ct(m.kind).radius+Ct(t.kind).radius)*.72);if(!Pn(t.kind)&&p){t.path=void 0,Gs(i,t);continue}t.x=u,t.z=f,t.facing=Math.atan2(o,l),t.kind!=="abrams"&&(t.turret=t.facing),t.walk+=e*9,Gs(i,t)}}function W0(i,e,t,n){const s=e.pathX===void 0||Math.hypot(t-e.pathX,n-(e.pathZ??0))>4,r=i.time-(e.pathAt??0)>.5+e.id%5*.05;(!e.path||!e.path.length||s||e.order==="attack"&&r)&&(i.pathLeft<=0&&e.path&&e.path.length||(i.pathLeft-=1,e.path=Wp(e.kind,e.x,e.z,t,n,e.team),e.pathI=0,e.pathX=t,e.pathZ=n,e.pathAt=i.time))}function X0(i,e){for(const t of i.flags){let n=0,s=0;for(const r of i.units)!r.alive||!Ct(r.kind).mobile||Math.hypot(r.x-t.x,r.z-t.z)<=Ve.flagRadius&&(r.team===0?n+=1:s+=1);n>0&&s===0?(t.capturing=0,t.capture=Math.min(1,t.capture+e*.32*Math.min(3,n)),t.capture>=1&&(t.owner=0)):s>0&&n===0?(t.capturing=1,t.capture=Math.max(-1,t.capture-e*.32*Math.min(3,s)),t.capture<=-1&&(t.owner=1)):n===0&&s===0?t.capturing=-1:t.capturing=n>=s?0:1}for(const t of i.expansions){const n=As[t.id];let s=0,r=0;for(const a of i.units)!a.alive||!Jn(a.kind)||Math.hypot(a.x-n.x,a.z-n.z)<=6.2&&(a.team===0?s+=1:r+=1);s>0&&r===0?(t.capturing=0,t.capture=Math.min(1,t.capture+e*.28*Math.min(3,s)),t.capture>=1&&(t.owner=0)):r>0&&s===0?(t.capturing=1,t.capture=Math.max(-1,t.capture-e*.28*Math.min(3,r)),t.capture<=-1&&(t.owner=1)):s===0&&r===0&&(t.capturing=-1),t.buildLeft>0&&(t.buildLeft-=e,t.buildLeft<=0&&(t.buildLeft=0,t.built=!0))}}function K0(i){for(const e of ki(i,1))if(Eh(i,1,e.id))return e.id;return null}function J0(i){const t=p=>lt(i,1).filter(m=>m.kind===p).length+i.jobs.filter(m=>m.team===1&&m.kind===p).length,n=K0(i);t("depot")<1&&n!==null?ns(i,1,n,"depot"):t("fuel")<1&&n!==null?ns(i,1,n,"fuel"):t("barracks")<1&&n!==null&&ns(i,1,n,"barracks");const s=lt(i,1).find(p=>p.kind==="hq");s&&t("recon")<1&&!i.queues.some(p=>p.team===1&&p.kind==="recon")&&Dr(i,1,s.id,"recon");const r=lt(i,1).find(p=>p.kind==="barracks"),a=lt(i,1).filter(p=>p.kind==="infantry").length+i.queues.filter(p=>p.team===1&&p.kind==="infantry").length;r&&a<2&&Cd(i,1,r.id),i.hqTier[1]<1&&i.fuel[1]>=400&&Sd(i,1),i.hqTier[1]>=1&&t("motor")<1&&n!==null&&ns(i,1,n,"motor");const o=lt(i,1).find(p=>p.kind==="motor");o&&t("guntruck")<1&&Dr(i,1,o.id,"guntruck"),i.hqTier[1]>=1&&t("depot")<2&&n!==null&&ns(i,1,n,"depot"),i.hqTier[1]>=1&&i.fuel[1]>=1e3&&Sd(i,1);const l=i.difficulty==="easy"?720:i.difficulty==="normal"?480:300;if(i.time>=l&&i.supplies[1]>=500&&lt(i,1).filter(p=>p.kind==="hq").length<2){i.supplies[1]-=500;const p=Vn(i,1,"hq",22,28);i.bases.push({team:1,hqId:p.id,tier:0,x:p.x,z:p.z})}const c=sc(i,1)||1,d=lt(i,1).filter(p=>mn[p.kind]?.armor==="infantry").reduce((p,m)=>p+(mn[m.kind]?.cap??0),0),h=lt(i,1).filter(p=>mn[p.kind]?.armor==="air").reduce((p,m)=>p+(mn[m.kind]?.cap??0),0);r&&d/c<.4&&Cd(i,1,r.id),o&&d/c>=.4&&Dr(i,1,o.id,"guntruck");const u=lt(i,1).find(p=>p.kind==="airfield");u&&i.hqTier[1]>=2&&h/c<.2&&Dr(i,1,u.id,"heli"),i.hqTier[1]>=1&&i.difficulty==="easy"&&oA(i,1),i.hqTier[1]>=1&&t("intel")<1&&n!==null&&ns(i,1,n,"intel"),rb(i,1),i.hqTier[1]>=1&&!u&&n!==null&&i.difficulty!=="easy"&&ns(i,1,n,"airfield"),u&&i.hqTier[1]>=2&&Dr(i,1,u.id,"heli");const f=i.expansions.find(p=>p.owner===1&&!p.built&&p.buildLeft<=0);f&&$p(i,1,f.id)}function Y0(i,e){if(i.tutorialHold)return;i.aiTimer-=e;const t=lt(i,1).filter(l=>Ct(l.kind).mobile);i.aiTimer<=0&&(i.aiWave+=1,i.aiTimer=2,J0(i));const n=lt(i,0).find(l=>l.kind==="hq"),s=i.difficulty==="easy"?360:i.difficulty==="normal"?240:180,r=i.time>=s&&t.length>=2&&n,a=i.difficulty==="easy"?.15:i.difficulty==="normal"?.25:.35,o=[...i.flags].sort((l,c)=>{const d=h=>h.owner===1?2:h.owner===-1?0:1;return d(l)-d(c)});t.forEach((l,c)=>{if(l.hp/l.hpMax<=a){const f=lt(i,1).find(p=>p.kind==="hq");f&&wc(l,f.x,f.z-4);return}if(l.order==="attack"&&l.targetId!==null){const f=Jt(i,l.targetId);if(f&&f.alive)return}const d=Mh(i,l,jr(l.kind,1));if(d&&d.kind!=="depot"){l.order="attack",l.targetId=d.id;return}if(r&&n&&c%3!==0&&Math.hypot(n.x-l.x,n.z-l.z)<=jr(l.kind,1)){l.order="attack",l.targetId=n.id;return}const h=i.expansions.find(f=>f.owner!==1);if(h&&l.kind==="infantry"&&c===0){const f=As[h.id];wc(l,f.x,f.z);return}const u=o[c%o.length];wc(l,u.x+(c%3-1)*2.2,u.z+(c%2-.5)*2.2)})}function wc(i,e,t){const n=Ka(e,t,i.kind,i.team);i.order="move",i.tx=n.x,i.tz=n.z,i.targetId=null,i.path=Wp(i.kind,i.x,i.z,n.x,n.z,i.team),i.pathI=0,i.pathX=n.x,i.pathZ=n.z,i.pathAt=0}function Sh(i,e,t){const n=i.research[e];return Jn(t)?n.inf*.1:mn[t]?.armor==="air"?n.air*.1:mn[t]?.armor==="light"||mn[t]?.armor==="medium"||mn[t]?.armor==="heavy"?n.veh*.1:0}const Tl={inf1:{name:"Infantry Upgrade I",building:"barracks",tier:1,supply:100,fuel:150,time:30},inf2:{name:"Infantry Upgrade II",building:"barracks",tier:2,supply:150,fuel:250,time:45,need:"inf1"},inf3:{name:"Infantry Upgrade III",building:"barracks",tier:3,supply:200,fuel:400,time:60,need:"inf2"},grenade:{name:"Grenade Throw",building:"barracks",tier:1,supply:100,fuel:100,time:25},veh1:{name:"Vehicle Upgrade I",building:"motor",tier:1,supply:150,fuel:200,time:35},veh2:{name:"Vehicle Upgrade II",building:"motor",tier:2,supply:200,fuel:350,time:50,need:"veh1"},veh3:{name:"Vehicle Upgrade III",building:"motor",tier:3,supply:300,fuel:500,time:65,need:"veh2"},air1:{name:"Air Upgrade I",building:"airfield",tier:1,supply:150,fuel:200,time:35},air2:{name:"Air Upgrade II",building:"airfield",tier:2,supply:200,fuel:350,time:50,need:"air1"},air3:{name:"Air Upgrade III",building:"airfield",tier:3,supply:300,fuel:500,time:65,need:"air2"},log1:{name:"Advanced Logistics I",building:"lab",tier:1,supply:150,fuel:150,time:30},log2:{name:"Advanced Logistics II",building:"lab",tier:2,supply:200,fuel:250,time:45,need:"log1"},log3:{name:"Advanced Logistics III",building:"lab",tier:3,supply:300,fuel:400,time:60,need:"log2"},re1:{name:"Reinforcements I",building:"lab",tier:2,supply:250,fuel:300,time:45},re2:{name:"Reinforcements II",building:"lab",tier:3,supply:400,fuel:500,time:60,need:"re1"},fortify:{name:"Fortify Base",building:"lab",tier:1,supply:200,fuel:150,time:35},fueleff:{name:"Fuel Efficiency",building:"lab",tier:1,supply:150,fuel:200,time:35}};function j0(i){return Object.keys(Tl).filter(e=>Tl[e].building===i)}function Bu(i,e,t){const n=i.research[e];return t==="inf1"?n.inf>=1:t==="inf2"?n.inf>=2:t==="veh1"?n.veh>=1:t==="veh2"?n.veh>=2:t==="air1"?n.air>=1:t==="air2"?n.air>=2:t==="log1"?n.logistics>=1:t==="log2"?n.logistics>=2:t==="re1"?n.reinforce>=1:t==="fortify"?n.fortify:t==="fueleff"?n.fuelEff:!1}function Z0(i,e,t){const n=Tl[t];return n?i.hqTier[e]<n.tier?`Needs HQ T${n.tier}`:lt(i,e).some(s=>s.kind===n.building)?n.need&&!Bu(i,e,n.need)?"Finish the previous upgrade first":Bu(i,e,t)||t==="inf3"&&i.research[e].inf>=3||t==="grenade"&&i.research[e].grenade||t==="fortify"&&i.research[e].fortify||t==="fueleff"&&i.research[e].fuelEff?"Already researched":i.researchJobs.some(s=>s.team===e)?"Research already running":i.supplies[e]<n.supply||i.fuel[e]<n.fuel?"Not enough resources":(i.supplies[e]-=n.supply,i.fuel[e]-=n.fuel,i.researchJobs.push({team:e,id:t,left:n.time}),null):"Need the research building":"Unknown research"}function $0(i,e){for(const t of[...i.researchJobs]){if(t.left-=e,t.left>0)continue;i.researchJobs=i.researchJobs.filter(s=>s!==t);const n=i.research[t.team];if(t.id.startsWith("inf")&&(n.inf=Number(t.id.slice(3))),t.id.startsWith("veh")&&(n.veh=Number(t.id.slice(3))),t.id.startsWith("air")&&(n.air=Number(t.id.slice(3))),t.id.startsWith("log")&&(n.logistics=Number(t.id.slice(3))),t.id==="grenade"&&(n.grenade=!0),t.id==="fueleff"&&(n.fuelEff=!0),t.id==="fortify"){n.fortify=!0;for(const s of i.units){if(!s.alive||s.team!==t.team||Ct(s.kind).mobile)continue;const r=Math.round(s.hpMax*1.2),a=s.hp/Math.max(1,s.hpMax);s.hpMax=r,s.hp=Math.max(1,r*a)}}t.id==="re1"&&(n.reinforce=1,i.armyCap=Math.max(i.armyCap,80)),t.id==="re2"&&(n.reinforce=2,i.armyCap=100);for(const s of i.units){if(!s.alive||s.team!==t.team)continue;const r=Sh(i,t.team,s.kind);if(r<=0)continue;const a=Np[s.kind].hp*(Jn(s.kind)&&On(t.team)==="china"?.9:1),o=Math.round(a*(1+r)),l=s.hp/s.hpMax;s.hpMax=o,s.hp=Math.max(1,o*l),s.members&&(s.members=s.members.map(c=>c<=0?0:c*(o/Math.max(1,s.hpMax))))}}}const Bl={bunker:{name:"Forward Bunker",tier:1,supply:200,fuel:75,cd:120,radius:4.8,duration:90},smoke:{name:"Smoke Screen",tier:1,supply:75,fuel:50,cd:60,radius:9.6,duration:15},repair:{name:"Field Repair",tier:2,supply:150,fuel:100,cd:120,radius:9.6,duration:20},resupply:{name:"Emergency Resupply",tier:2,supply:150,fuel:75,cd:90,radius:9.6,duration:15}};function eb(i,e,t,n){return lt(i,e).some(s=>Math.hypot(s.x-t,s.z-n)<=jr(s.kind,e))}function wh(i,e,t){const n=Bl[t];return lt(i,e).some(s=>s.kind==="intel")?i.hqTier[e]<n.tier?`Needs HQ T${n.tier}`:(i.powerCd[e][t]??0)>0?"Power cooling down":i.supplies[e]<n.supply||i.fuel[e]<n.fuel?"Not enough resources":null:"Need an Intel Center"}function tb(i,e,t,n,s){return eb(i,e,n,s)?lt(i).some(a=>!Ct(a.kind).mobile&&Math.hypot(a.x-n,a.z-s)<1.8)||t==="bunker"&&lt(i).some(a=>Math.hypot(a.x-n,a.z-s)<1.6)?"Need clear ground":null:"Unexplored ground"}function nb(i,e,t){const n=wh(i,e,t);return n||(i.armedPower=t,null)}function rA(i,e,t,n,s){const r=s??i.armedPower;if(!r||!Bl[r])return"No power armed";const a=wh(i,e,r);if(a)return a;const o=tb(i,e,r,t,n);if(o)return o;const l=Bl[r];if(i.supplies[e]-=l.supply,i.fuel[e]-=l.fuel,i.powerCd[e][r]=Zp(i,e)?l.cd*.8:l.cd,i.tally.powers[e]+=1,s||(i.armedPower=null),r==="bunker"){const c=Vn(i,e,"bunker",t,n),d=lt(i,e).filter(h=>Jn(h.kind)&&!h.garrison&&Math.hypot(h.x-t,h.z-n)<=l.radius).sort((h,u)=>Math.hypot(h.x-t,h.z-n)-Math.hypot(u.x-t,u.z-n))[0];d&&(d.garrison=c.id,d.x=t,d.z=n,$r(d)),i.bunkers.push({id:c.id,left:l.duration,squadId:d?.id??null})}else i.zones.push({kind:r,team:e,x:t,z:n,radius:l.radius,left:l.duration,healed:{}});return null}function ib(i,e){for(const t of i.units){if(!t.alive)continue;if(t.rankPop=Math.max(0,(t.rankPop??0)-e),t.leaderShock=Math.max(0,(t.leaderShock??0)-e),(t.reinforceLeft??0)>0&&t.members&&(t.reinforceLeft=(t.reinforceLeft??0)-e,(t.reinforceLeft??0)<=0&&t.reinforceSlot!==void 0)){const s=t.hpMax/t.members.length;t.members[t.reinforceSlot]=s,t.ranks&&(t.ranks[t.reinforceSlot]=_0()),Id(t),t.hp=t.members.reduce((r,a)=>r+Math.max(0,a),0),t.reinforceSlot=void 0}if(!t.members)continue;const n=i.time-(t.combatT??-99)<2.5;if(n?yh(i,t,2*e):i.time-(t.combatT??-99)>8&&(t.reviveUsed=!1),zs(t,"medic")&&!n&&(aA(t,8*e),!t.reviveUsed)){const s=t.members.findIndex(r=>r<=0);s>=0&&(t.members[s]=t.hpMax/t.members.length*.45,t.hp=t.members.reduce((r,a)=>r+Math.max(0,a),0),t.reviveUsed=!0,Id(t))}if(zs(t,"engineer")&&t.order==="idle"){const s=lt(i,t.team).find(r=>r.alive&&r.hp<r.hpMax&&Nn(r.kind)!=="infantry"&&Nn(r.kind)!=="building"&&Math.hypot(r.x-t.x,r.z-t.z)<6);s&&(s.hp=Math.min(s.hpMax,s.hp+18*e))}}}function aA(i,e){if(i.members){const t=i.hpMax/i.members.length;let n=e;for(let s=0;s<i.members.length&&n>0;s++){if(i.members[s]<=0)continue;const r=Math.min(t-i.members[s],n);r<=0||(i.members[s]+=r,n-=r)}i.hp=i.members.reduce((s,r)=>s+Math.max(0,r),0);return}i.hp=Math.min(i.hpMax,i.hp+e)}function sb(i,e){for(const t of[0,1]){const n=Zp(i,t)?e/.8:e;for(const s of Object.keys(i.powerCd[t]))i.powerCd[t][s]=Math.max(0,i.powerCd[t][s]-n)}for(const t of i.zones)if(t.left-=e,t.kind==="repair"||t.kind==="resupply"){const n=t.kind==="repair"?.015:.03,s=t.kind==="repair"?.3:.45;for(const r of i.units){if(!r.alive||r.team!==t.team||Math.hypot(r.x-t.x,r.z-t.z)>t.radius||t.kind==="resupply"&&!Jn(r.kind)||t.kind==="repair"&&(Jn(r.kind)||Pn(r.kind))||i.zones.some(d=>d!==t&&d.kind===t.kind&&d.team===t.team&&Math.hypot(r.x-d.x,r.z-d.z)<=d.radius))continue;const o=t.healed[r.id]??0,l=Math.max(0,r.hpMax*s-o),c=Math.min(l,r.hpMax*n*e,Math.max(0,r.hpMax-r.hp));c<=0||(aA(r,c),t.healed[r.id]=o+c)}}i.zones=i.zones.filter(t=>t.left>0);for(const t of i.bunkers){t.left-=e;const n=Jt(i,t.id);if((!n||!n.alive||t.left<=0)&&(n&&n.alive&&t.left<=0&&(n.alive=!1,n.hp=0),t.squadId!==null)){const s=Jt(i,t.squadId);s&&(s.garrison=null)}}i.bunkers=i.bunkers.filter(t=>{const n=Jt(i,t.id);return t.left>0&&!!n?.alive})}function rb(i,e){if(!lt(i,e).some(l=>l.kind==="intel"))return;const t=i.difficulty==="easy"?6:i.difficulty==="normal"?3:1;if(i.aiWave%t!==0)return;const n=lt(i,e).find(l=>l.kind==="hq");if(!n)return;const s=lt(i,e).find(l=>l.hp<l.hpMax*.75&&!Jn(l.kind)&&!Pn(l.kind)&&l.kind!=="hq"),r=lt(i,e).find(l=>Jn(l.kind)&&l.hp<l.hpMax*.8),a=lt(i,e).find(l=>Ct(l.kind).mobile)??n,o=(l,c,d)=>wh(i,e,l)?!1:rA(i,e,c,d,l)===null;if(!(i.hqTier[e]>=2&&s&&o("repair",s.x,s.z))&&!(i.hqTier[e]>=2&&r&&o("resupply",r.x,r.z))&&!(i.hqTier[e]>=1&&o("smoke",a.x,a.z))&&i.hqTier[e]>=1){const l={x:n.x+6,z:n.z+-8};o("bunker",l.x,l.z)}}function Cd(i,e,t){const n=Jt(i,t);return!n||!n.alive||n.kind!=="barracks"||n.team!==e?"Select a Barracks":i.queues.some(s=>s.barracksId===t)?"Barracks is busy":sc(i,e)+3>i.armyCap?"Army cap reached":i.supplies[e]<150?"Not enough Supply":(i.supplies[e]-=150,i.queues.push({team:e,barracksId:t,kind:"infantry",left:20*(1-i.research[e].logistics*.1),supply:150,fuel:0,cap:3}),null)}const Td=[{kind:"recon",from:"hq",name:"Scout Vehicle",supply:100,fuel:0,time:15,cap:2,tier:0},{kind:"aateam",from:"barracks",name:"Air Defense Team",supply:200,fuel:50,time:25,cap:3,tier:1},{kind:"sniper",from:"barracks",name:"Sniper Team",supply:250,fuel:75,time:30,cap:3,tier:1},{kind:"antiarmor",from:"barracks",name:"Anti-Armor Team",supply:250,fuel:100,time:30,cap:4,tier:2},{kind:"engineer",from:"barracks",name:"Engineer Squad",supply:200,fuel:25,time:25,cap:3,tier:1},{kind:"guntruck",from:"motor",name:"Gun Truck",supply:250,fuel:25,time:25,cap:3,tier:1},{kind:"aadv",from:"motor",name:"Air Defense Vehicle",supply:350,fuel:125,time:35,cap:4,tier:2},{kind:"abrams",from:"motor",name:"Battle Tank",supply:550,fuel:200,time:50,cap:6,tier:3},{kind:"howitzer",from:"motor",name:"Mobile Howitzer",supply:450,fuel:200,time:45,cap:5,tier:3},{kind:"drone",from:"airfield",name:"Scout Drone",supply:100,fuel:25,time:15,cap:1,tier:1},{kind:"heli",from:"airfield",name:"Attack Helicopter",supply:350,fuel:125,time:35,cap:4,tier:2},{kind:"tiltrotor",from:"airfield",name:"Tiltrotor",supply:300,fuel:75,time:30,cap:3,tier:2},{kind:"gunship",from:"airfield",name:"Heavy Gunship",supply:800,fuel:350,time:65,cap:9,tier:3}],Ru=[{x:-7,z:-36},{x:7,z:-36},{x:-7,z:-48},{x:7,z:-48}];function oA(i,e){if(i.hqTier[e]<1)return"Turrets need HQ T1";const n=(e===0?Ru:Ru.map(r=>({x:r.x,z:-r.z}))).find(r=>!i.units.some(a=>a.alive&&a.kind==="turret"&&Math.hypot(a.x-r.x,a.z-r.z)<2));if(!n)return"All turret spots are filled";if(i.supplies[e]<300)return"Not enough Supply";i.supplies[e]-=300;const s=Vn(i,e,"turret",n.x,n.z);return s.gun=0,s.addon=null,s.buildLeft=30,null}function ab(i,e,t,n){const s=Jt(i,t);if(!s||!s.alive||s.kind!=="turret"||s.team!==e)return"Select a turret";if(n==="gun"){const a=(s.gun??0)+1;if(a>2)return"Gun is already 30mm";if(i.hqTier[e]<a+1)return`Gun upgrade needs HQ T${a+1}`;const o=a===1?150:250,l=a===1?200:350;return s.workLeft&&s.workLeft>0?"Turret is busy":i.supplies[e]<o||i.fuel[e]<l?"Not enough resources":(i.supplies[e]-=o,i.fuel[e]-=l,s.pending="gun",s.workLeft=a===1?30:45,null)}if(s.workLeft&&s.workLeft>0)return"Turret is busy";if(s.addon)return"Turret already has an add-on";const r=n==="grenade"?1:2;return i.hqTier[e]<r?`Add-on needs HQ T${r}`:i.fuel[e]<300?"Not enough Fuel":(i.fuel[e]-=300,s.pending=n,s.workLeft=n==="grenade"?25:30,null)}function ob(i,e){for(const t of i.units)if(!(!t.alive||t.kind!=="turret")){if(t.buildLeft&&t.buildLeft>0){t.buildLeft-=e;continue}!t.workLeft||t.workLeft<=0||(t.workLeft-=e,!(t.workLeft>0)&&(t.pending==="gun"?(t.gun=(t.gun??0)+1,t.hpMax=t.gun===1?4e3:6e3,t.hp=t.hpMax):t.pending&&(t.addon=t.pending),t.pending=void 0))}}function Dr(i,e,t,n){const s=Td.find(o=>o.kind===n),r=Jt(i,t);if(!s||!r||!r.alive||r.team!==e||r.kind!==s.from)return"Wrong building";if(i.hqTier[e]<s.tier)return`${s.name} needs HQ T${s.tier}`;if(i.queues.some(o=>o.barracksId===t))return"Building is busy";if(sc(i,e)+s.cap>i.armyCap)return"Army cap reached";if(i.supplies[e]<s.supply)return"Not enough Supply";const a=T0(i,e,n,s.fuel);return i.fuel[e]<a?"Not enough Fuel":(i.supplies[e]-=s.supply,i.fuel[e]-=a,i.queues.push({team:e,barracksId:t,kind:n,left:s.time*(1-i.research[e].logistics*.1),supply:s.supply,fuel:a,cap:s.cap}),null)}function lb(i,e){for(const t of[...i.queues]){if(t.left-=e,t.left>0)continue;i.queues=i.queues.filter(r=>r!==t);const n=Jt(i,t.barracksId);if(!n||!n.alive){i.supplies[t.team]+=t.supply,i.fuel[t.team]+=t.fuel;continue}const s=Vn(i,t.team,t.kind,n.x,n.z+(t.team===0?3:-3));Jn(t.kind)&&(s.squad=!0),s.order="move",s.tx=n.rallyX??s.x,s.tz=n.rallyZ??s.z}}function cb(i,e){if(i.paused||i.winner!==null){i.winner!==null&&gs(i);return}const t=Math.min(.05,Math.max(0,e));i.time+=t,i.pathLeft=8,C0(i),i.supplies[0]+=Do(i,0)*t;const n=i.difficulty==="bonus"?1.25:1;i.supplies[1]+=Do(i,1)*t*n,i.fuel[0]+=Lo(i,0)*t,i.fuel[1]+=Lo(i,1)*t*n,i.tally.supply[0]+=Do(i,0)*t,i.tally.supply[1]+=Do(i,1)*t*n,i.tally.fuel[0]+=Lo(i,0)*t,i.tally.fuel[1]+=Lo(i,1)*t*n,lb(i,t),ob(i,t),$0(i,t),sb(i,t),Su(i.units),Jp(i),w0(i,t,(l,c,d,h)=>{const u=Vn(i,l,c,d,h);(c==="barracks"||c==="motor"||c==="airfield"||c==="hq")&&(u.rallyX=d,u.rallyZ=h+(l===0?5:-5))}),i.artilleryCd=Math.max(0,i.artilleryCd-t);for(const l of i.units)if(l.cool=Math.max(0,l.cool-t),l.flash=Math.max(0,l.flash-t),l.kind==="abrams"&&l.alive){const c=l.order==="attack"&&l.targetId!==null?Jt(i,l.targetId):Mh(i,l,Ct(l.kind).range);if(c&&c.alive){let h=Math.atan2(c.x-l.x,c.z-l.z)-l.turret;for(;h>Math.PI;)h-=Math.PI*2;for(;h<-Math.PI;)h+=Math.PI*2;l.turret+=Math.max(-1.8*t,Math.min(1.8*t,h))}}Y0(i,t),q0(i,t),Su(i.units),V0(i);for(const l of i.units)l.alive&&Gs(i,l);X0(i,t);for(const l of i.units)l.alive&&(i.fps&&i.fpsUnitId===l.id||sA(i,l,!1));ib(i,t);let s=0;for(let l=0;l<i.fx.length;l++){const c=i.fx[l];c.life-=t,c.life>0?i.fx[s++]=c:Yp.push(c)}i.fx.length=s;const r=typeof performance<"u"?performance.now():Date.now();i.toast&&i.toastHideAt>0&&r>=i.toastHideAt&&(i.toast=""),i.fps&&(i.toast="");const a=i.units.some(l=>l.kind==="hq"&&l.team===0&&l.alive),o=i.units.some(l=>l.kind==="hq"&&l.team===1&&l.alive);if(a||(i.winner=1),o||(i.winner=0),i.winner!==null&&gs(i),i.fps&&i.fpsUnitId!==null){const l=Jt(i,i.fpsUnitId);(!l||!l.alive)&&gs(i)}}function Ic(i,e,t,n){if(i.artilleryArmed){N0(i,e,t);return}if(n!==null){const s=Jt(i,n);if(s&&s.alive&&s.team===0&&Ct(s.kind).mobile){wd(i,s.id);return}if(s&&s.alive&&s.team===1){if(!Us(i,s.x,s.z))return;Ya(i).length&&F0(i,s.id);return}}Ya(i).length?eA(i,e,t):wd(i,null)}const Po={infantry:"Four-soldier squad: Assault, Engineer, Medic, Sniper. A dead soldier takes that ability with them. The highest-ranked living soldier leads.",aateam:"Portable missiles shred aircraft. Vulnerable to vehicles.",sniper:"Long-range marksmen. Picks off infantry, weak against vehicles.",antiarmor:"Missiles crack vehicles. Weak against infantry.",recon:"Fast spotter. Harasses infantry, weak against aircraft.",guntruck:"Quick gun platform. Mows down infantry, weak against aircraft.",aadv:"Mobile anti-air. Destroys aircraft, weak against tanks.",abrams:"Heavy armor. Crushes infantry, weak against aircraft and anti-armor.",howitzer:"Long-range shells batter infantry and buildings. Weak against aircraft.",drone:"Cheap flying eyes. Reveals enemies; fragile under fire.",heli:"Rockets wreck vehicles. Weak against infantry and air defense.",tiltrotor:"Fast. Carries 2 squads with light door guns. Weak against infantry and air defense.",gunship:"Slow orbiting gunfire wrecks vehicles. Weak against air defense."},Ki={depot:"Generates supplies to buy units and upgrades.",fuel:"Generates fuel for vehicles and aircraft.",barracks:"Trains infantry squads.",motor:"Builds combat vehicles.",airfield:"Launches drones and aircraft.",intel:"Improves battlefield vision and intelligence.",lab:"Researches upgrades to strengthen your army and economy.",turret:"Defends your base. Its gun grows with each HQ tier."},Du=["7.62 mm medium machine gun. Good against infantry.",".50 cal heavy machine gun. Hits infantry and light vehicles.","30 mm autocannon. Hits vehicles hard; can fire at aircraft."],db={grenade:"Adds explosive fire against clustered infantry.",at:"Lets the turret destroy vehicles.",aa:"Lets the turret shoot down aircraft."},hb={inf1:"Infantry become tougher.",inf2:"Infantry become even tougher.",inf3:"Maximum infantry toughness.",veh1:"Vehicles gain better firepower and armor.",veh2:"Further boosts vehicle firepower and armor.",veh3:"Maximum vehicle firepower and armor.",air1:"Aircraft gain better firepower and durability.",air2:"Further boosts aircraft firepower and durability.",air3:"Maximum aircraft firepower and durability.",log1:"Units train faster.",log2:"Units train even faster.",log3:"Maximum training speed.",re1:"Raises your army size limit.",re2:"Raises your army size limit even higher.",grenade:"Unlocks an active grenade attack for Rifle Squads.",fortify:"Toughens your buildings and turrets.",fueleff:"Reduces fuel costs for vehicles and aircraft."},Lu={bunker:"Drops a defensive bunker where your troops need cover.",smoke:"Hides troops in smoke. Great for advances and retreats.",repair:"Repairs vehicles and buildings in an area.",resupply:"Heals and refills infantry in an area."};function ub(i,e){const t=i.dataset.unit;if(t&&Po[t])return Po[t];const n=i.dataset.act;if(n==="depot")return Ki.depot;if(n==="fuel")return Ki.fuel;if(n==="barracks")return Ki.barracks;if(n==="motor")return Ki.motor;if(n==="airfield")return Ki.airfield;if(n==="intel")return Ki.intel;if(n==="lab")return Ki.lab;if(n==="turret")return Ki.turret;if(n==="gun")return Du[Math.max(0,Math.min(2,e-1))]??Du[0];if(n==="grenade"||n==="at"||n==="aa")return db[n];if(n==="research"&&i.dataset.kind)return hb[i.dataset.kind]??null;if(n==="recruit")return Po.infantry;if(n==="produce"&&i.dataset.kind)return Po[i.dataset.kind]??null;const s=i.dataset.power;return s&&Lu[s]?Lu[s]:null}const fb={infantry:"Rifle Squad",aateam:"Air Defense Team",sniper:"Sniper Team",antiarmor:"Anti-Armor Team",engineer:"Engineer Squad",guntruck:"Gun Truck",aadv:"Air Defense Vehicle",abrams:"Battle Tank",howitzer:"Mobile Howitzer",drone:"Scout Drone",heli:"Attack Helicopter",tiltrotor:"Tiltrotor Transport",recon:"Scout Vehicle",gunship:"Heavy Gunship"},pb={infantry:"Assault Section",aateam:"Sky Guard Team",sniper:"Longwatch Pair",antiarmor:"Tankbreaker Team",engineer:"Field Engineer",guntruck:"Patrol Gun Carrier",aadv:"Sky Shield Carrier",abrams:"Main Assault Tank",howitzer:"Thunder Gun",drone:"Kite Drone",heli:"Talon Gunship",tiltrotor:"Heavy Lift Helicopter",recon:"Lynx Scout",gunship:"Sky Fortress Gunship"};function is(i,e){return(On(e)==="china"?pb[i]:fb[i])??i}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ih="187",Ab=0,Pu=1,gb=2,xl=1,lA=2,ka=3,ms=0,Sn=1,zt=2,Fn=0,Ga=1,hi=2,Fu=3,ku=4,cA=5,cs=100,mb=101,bb=102,xb=103,_b=104,Bd=200,Eb=201,vb=202,yb=203,dA=204,hA=205,uA=206,Mb=207,fA=208,Sb=209,wb=210,Ib=211,Cb=212,Tb=213,Bb=214,Rd=0,Dd=1,Ld=2,ja=3,Pd=4,Fd=5,kd=6,Nd=7,pA=0,Rb=1,Db=2,Hi=0,Ch=1,Th=2,Bh=3,Eo=4,Rh=5,Dh=6,Lh=7,Nu="attached",Lb="detached",AA=300,er=301,Za=302,Cc=303,Tc=304,xi=1e3,Un=1001,Rl=1002,Ot=1003,Ph=1004,Na=1005,Rt=1006,_l=1007,Qn=1008,je=1009,gA=1010,mA=1011,tr=1012,Fh=1013,_i=1014,Kt=1015,Pt=1016,kh=1017,Nh=1018,nr=1020,rc=35902,ac=35899,bA=1021,$a=1022,rn=1023,bs=1026,Ui=1027,Qi=1028,Uh=1029,Xn=1030,Qh=1031,Oh=1033,Hr=33776,Ks=33777,El=33778,Js=33779,Dl=35840,Ud=35841,ea=35842,eo=35843,Ll=36196,to=37492,no=37496,Pl=37488,Fl=37489,io=37490,kl=37491,Ys=37808,Qd=37809,Od=37810,Gd=37811,Vr=37812,zd=37813,Hd=37814,Vd=37815,qd=37816,Wd=37817,Xd=37818,Kd=37819,Jd=37820,Yd=37821,ta=36492,jd=36494,Nl=36495,Ul=36283,Ql=36284,so=36285,Ol=36286,xA=2200,Pb=2201,Fb=2202,ro=2300,ao=2301,Bc=2302,Uu=2303,kr=2400,Nr=2401,Gl=2402,Gh=2500,kb=2501,Nb=0,_A=1,Zd=2,Ub=3200,zl=0,Qb=1,ti="",yt="srgb",In="srgb-linear",Hl="linear",Mt="srgb",Rc=7680,Ob=519,Gb=512,zb=513,Hb=514,EA=515,Vb=516,qb=517,vA=518,yA=519,MA=35044,vl=35048,Qu="300 es",ii=2e3,oo=2001;function Wb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Xb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kb(){const i=lo("canvas");return i.style.display="block",i}const Ou={};function Vl(...i){const e="THREE."+i.shift();console.log(e,...i)}function SA(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ke(...i){i=SA(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Xe(...i){i=SA(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function qr(...i){const e=i.join(" ");e in Ou||(Ou[e]=!0,ke(...i))}function Jb(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const Yb={[Rd]:Rd,[Ld]:kd,[Pd]:Pd,[ja]:Fd,[Dd]:Dd,[kd]:Ld,[Nd]:Nd,[Fd]:ja};class ys{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gu=1234567;const za=Math.PI/180,na=180/Math.PI;function Ei(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[t&63|128]+pn[t>>8&255]+"-"+pn[t>>16&255]+pn[t>>24&255]+pn[n&255]+pn[n>>8&255]+pn[n>>16&255]+pn[n>>24&255]).toLowerCase()}function ht(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function jb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Zb(i,e,t){return i!==e?(t-i)/(e-i):0}function Ha(i,e,t){return(1-t)*i+t*e}function $b(i,e,t,n){return Ha(i,e,1-Math.exp(-t*n))}function ex(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function tx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function nx(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ix(i,e){return i+Math.floor(Math.random()*(e-i+1))}function sx(i,e){return i+Math.random()*(e-i)}function rx(i){return i*(.5-Math.random())}function ax(i){i!==void 0&&(Gu=i);let e=Gu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ox(i){return i*za}function lx(i){return i*na}function cx(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wA(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hx(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),d=a((e+n)/2),h=r((e-n)/2),u=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*d,l*h,l*u,o*c);break;case"YZY":i.set(l*u,o*d,l*h,o*c);break;case"ZXZ":i.set(l*h,l*u,o*d,o*c);break;case"XZX":i.set(o*d,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*d,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*d,o*c);break;default:ke("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hh(i,e){if(e.constructor===Float32Array)return i;const t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vh(i,e){if(e.constructor===Float32Array)return i;const t=oc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const gt={DEG2RAD:za,RAD2DEG:na,generateUUID:Ei,clamp:ht,euclideanModulo:zh,mapLinear:jb,inverseLerp:Zb,lerp:Ha,damp:$b,pingpong:ex,smoothstep:tx,smootherstep:nx,randInt:ix,randFloat:sx,randFloatSpread:rx,seededRandom:ax,degToRad:ox,radToDeg:lx,isPowerOfTwo:cx,ceilPowerOfTwo:dx,floorPowerOfTwo:wA,setQuaternionFromProperEuler:hx,normalize:Vh,denormalize:Hh};class Ce{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class on{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],h=n[s+3],u=r[a+0],f=r[a+1],p=r[a+2],m=r[a+3];if(h!==m||l!==u||c!==f||d!==p){let g=l*u+c*f+d*p+h*m;g<0&&(u=-u,f=-f,p=-p,m=-m,g=-g);let A=1-o;if(g<.9995){const x=Math.acos(g),_=Math.sin(x);A=Math.sin(A*x)/_,o=Math.sin(o*x)/_,l=l*A+u*o,c=c*A+f*o,d=d*A+p*o,h=h*A+m*o}else{l=l*A+u*o,c=c*A+f*o,d=d*A+p*o,h=h*A+m*o;const x=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=x,c*=x,d*=x,h*=x}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],h=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+d*h+l*f-c*u,e[t+1]=l*p+d*u+c*h-o*f,e[t+2]=c*p+d*f+o*u-l*h,e[t+3]=d*p-o*h-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),h=o(r/2),u=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"YXZ":this._x=u*d*h+c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"ZXY":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h-u*f*p;break;case"ZYX":this._x=u*d*h-c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h+u*f*p;break;case"YZX":this._x=u*d*h+c*f*p,this._y=c*f*h+u*d*p,this._z=c*d*p-u*f*h,this._w=c*d*h-u*f*p;break;case"XZY":this._x=u*d*h-c*f*p,this._y=c*f*h-u*d*p,this._z=c*d*p+u*f*h,this._w=c*d*h+u*f*p;break;default:ke("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],u=n+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ht(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),d=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*d,this.y=n+l*d+o*c-r*h,this.z=s+l*h+r*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dc.copy(this).projectOnVector(e),this.sub(Dc)}reflect(e){return this.sub(Dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Dc=new L,zu=new on;class et{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=s,d[2]=o,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],h=n[7],u=n[2],f=n[5],p=n[8],m=s[0],g=s[3],A=s[6],x=s[1],_=s[4],E=s[7],y=s[2],M=s[5],b=s[8];return r[0]=a*m+o*x+l*y,r[3]=a*g+o*_+l*M,r[6]=a*A+o*E+l*b,r[1]=c*m+d*x+h*y,r[4]=c*g+d*_+h*M,r[7]=c*A+d*E+h*b,r[2]=u*m+f*x+p*y,r[5]=u*g+f*_+p*M,r[8]=u*A+f*E+p*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,u=o*l-d*r,f=c*r-a*l,p=t*h+n*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/p;return e[0]=h*m,e[1]=(s*c-d*n)*m,e[2]=(o*n-s*a)*m,e[3]=u*m,e[4]=(d*t-s*l)*m,e[5]=(s*r-o*t)*m,e[6]=f*m,e[7]=(n*l-c*t)*m,e[8]=(a*t-n*r)*m,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Lc.makeScale(e,t)),this}rotate(e){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Lc.makeRotation(-e)),this}translate(e,t){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Lc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Lc=new et,Hu=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vu=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ux(){const i={enabled:!0,workingColorSpace:In,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Mt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Mt&&(s.r=Wr(s.r),s.g=Wr(s.g),s.b=Wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ti?Hl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[In]:{primaries:e,whitePoint:n,transfer:Hl,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Hu,fromXYZ:Vu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}const ot=ux();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let cr;class fx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cr===void 0&&(cr=lo("canvas")),cr.width=e.width,cr.height=e.height;const s=cr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=lo("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Vi(t[n]/255)*255):t[n]=Vi(t[n]);return{data:t,width:e.width,height:e.height}}else return ke("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let px=0;class qh{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:px++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pc(s[a].image)):r.push(Pc(s[a]))}else r=Pc(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Pc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fx.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ke("Texture: Unable to serialize Texture."),{})}let Ax=0;const Fc=new L;class Yt extends ys{constructor(e=Yt.DEFAULT_IMAGE,t=Yt.DEFAULT_MAPPING,n=Un,s=Un,r=Rt,a=Qn,o=rn,l=je,c=Yt.DEFAULT_ANISOTROPY,d=ti){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ax++}),this.uuid=Ei(),this.name="",this.source=new qh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){ke(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==AA)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xi:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Rl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xi:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Rl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=AA;Yt.DEFAULT_ANISOTROPY=1;class Ft{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],d=l[4],h=l[8],u=l[1],f=l[5],p=l[9],m=l[2],g=l[6],A=l[10];if(Math.abs(d-u)<.01&&Math.abs(h-m)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+m)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,E=(f+1)/2,y=(A+1)/2,M=(d+u)/4,b=(h+m)/4,v=(p+g)/4;return _>E&&_>y?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=b/n):E>y?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=M/s,r=v/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=b/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-p)*(g-p)+(h-m)*(h-m)+(u-d)*(u-d));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(h-m)/x,this.z=(u-d)/x,this.w=Math.acos((c+f+A-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ht(this.x,e.x,t.x),this.y=ht(this.y,e.y,t.y),this.z=ht(this.z,e.z,t.z),this.w=ht(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ht(this.x,e,t),this.y=ht(this.y,e,t),this.z=ht(this.z,e,t),this.w=ht(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ht(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gx extends ys{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ft(0,0,e,t),this.scissorTest=!1,this.viewport=new Ft(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Yt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Rt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new qh(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bn extends gx{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class IA extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class CA extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class Ye{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,d,h,u,f,p,m,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,d,h,u,f,p,m,g)}set(e,t,n,s,r,a,o,l,c,d,h,u,f,p,m,g){const A=this.elements;return A[0]=e,A[4]=t,A[8]=n,A[12]=s,A[1]=r,A[5]=a,A[9]=o,A[13]=l,A[2]=c,A[6]=d,A[10]=h,A[14]=u,A[3]=f,A[7]=p,A[11]=m,A[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ye().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),a=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const u=a*d,f=a*h,p=o*d,m=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=f+p*c,t[5]=u-m*c,t[9]=-o*l,t[2]=m-u*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const u=l*d,f=l*h,p=c*d,m=c*h;t[0]=u+m*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-p,t[6]=m+u*o,t[10]=a*l}else if(e.order==="ZXY"){const u=l*d,f=l*h,p=c*d,m=c*h;t[0]=u-m*o,t[4]=-a*h,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*d,t[9]=m-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const u=a*d,f=a*h,p=o*d,m=o*h;t[0]=l*d,t[4]=p*c-f,t[8]=u*c+m,t[1]=l*h,t[5]=m*c+u,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,p=o*l,m=o*c;t[0]=l*d,t[4]=m-u*h,t[8]=p*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=f*h+p,t[10]=u-m*h}else if(e.order==="XZY"){const u=a*l,f=a*c,p=o*l,m=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=u*h+m,t[5]=a*d,t[9]=f*h-p,t[2]=p*h-f,t[6]=o*d,t[10]=m*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mx,e,bx)}lookAt(e,t,n){const s=this.elements;return Bn.subVectors(e,t),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ji.crossVectors(n,Bn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ji.crossVectors(n,Bn)),Ji.normalize(),Fo.crossVectors(Bn,Ji),s[0]=Ji.x,s[4]=Fo.x,s[8]=Bn.x,s[1]=Ji.y,s[5]=Fo.y,s[9]=Bn.y,s[2]=Ji.z,s[6]=Fo.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],h=n[5],u=n[9],f=n[13],p=n[2],m=n[6],g=n[10],A=n[14],x=n[3],_=n[7],E=n[11],y=n[15],M=s[0],b=s[4],v=s[8],C=s[12],I=s[1],R=s[5],D=s[9],k=s[13],T=s[2],U=s[6],Q=s[10],O=s[14],$=s[3],G=s[7],W=s[11],q=s[15];return r[0]=a*M+o*I+l*T+c*$,r[4]=a*b+o*R+l*U+c*G,r[8]=a*v+o*D+l*Q+c*W,r[12]=a*C+o*k+l*O+c*q,r[1]=d*M+h*I+u*T+f*$,r[5]=d*b+h*R+u*U+f*G,r[9]=d*v+h*D+u*Q+f*W,r[13]=d*C+h*k+u*O+f*q,r[2]=p*M+m*I+g*T+A*$,r[6]=p*b+m*R+g*U+A*G,r[10]=p*v+m*D+g*Q+A*W,r[14]=p*C+m*k+g*O+A*q,r[3]=x*M+_*I+E*T+y*$,r[7]=x*b+_*R+E*U+y*G,r[11]=x*v+_*D+E*Q+y*W,r[15]=x*C+_*k+E*O+y*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],u=e[10],f=e[14],p=e[3],m=e[7],g=e[11],A=e[15],x=l*f-c*u,_=o*f-c*h,E=o*u-l*h,y=a*f-c*d,M=a*u-l*d,b=a*h-o*d;return t*(m*x-g*_+A*E)-n*(p*x-g*y+A*M)+s*(p*_-m*y+A*b)-r*(p*E-m*M+g*b)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],u=e[10],f=e[11],p=e[12],m=e[13],g=e[14],A=e[15],x=t*o-n*a,_=t*l-s*a,E=t*c-r*a,y=n*l-s*o,M=n*c-r*o,b=s*c-r*l,v=d*m-h*p,C=d*g-u*p,I=d*A-f*p,R=h*g-u*m,D=h*A-f*m,k=u*A-f*g,T=x*k-_*D+E*R+y*I-M*C+b*v;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/T;return e[0]=(o*k-l*D+c*R)*U,e[1]=(s*D-n*k-r*R)*U,e[2]=(m*b-g*M+A*y)*U,e[3]=(u*M-h*b-f*y)*U,e[4]=(l*I-a*k-c*C)*U,e[5]=(t*k-s*I+r*C)*U,e[6]=(g*E-p*b-A*_)*U,e[7]=(d*b-u*E+f*_)*U,e[8]=(a*D-o*I+c*v)*U,e[9]=(n*I-t*D-r*v)*U,e[10]=(p*M-m*E+A*x)*U,e[11]=(h*E-d*M-f*x)*U,e[12]=(o*C-a*R-l*v)*U,e[13]=(t*R-n*C+s*v)*U,e[14]=(m*_-p*y-g*x)*U,e[15]=(d*y-h*_+u*x)*U,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,d=a+a,h=o+o,u=r*c,f=r*d,p=r*h,m=a*d,g=a*h,A=o*h,x=l*c,_=l*d,E=l*h,y=n.x,M=n.y,b=n.z;return s[0]=(1-(m+A))*y,s[1]=(f+E)*y,s[2]=(p-_)*y,s[3]=0,s[4]=(f-E)*M,s[5]=(1-(u+A))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(p+_)*b,s[9]=(g-x)*b,s[10]=(1-(u+m))*b,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=dr.set(s[0],s[1],s[2]).length();const o=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);const c=1/a,d=1/o,h=1/l;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=d,jn.elements[5]*=d,jn.elements[6]*=d,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ii,l=!1){const c=this.elements,d=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s);let p,m;if(l)p=r/(a-r),m=a*r/(a-r);else if(o===ii)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===oo)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ii,l=!1){const c=this.elements,d=2/(t-e),h=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,m;if(l)p=1/(a-r),m=a/(a-r);else if(o===ii)p=-2/(a-r),m=-(a+r)/(a-r);else if(o===oo)p=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const dr=new L,jn=new Ye,mx=new L(0,0,0),bx=new L(1,1,1),Ji=new L,Fo=new L,Bn=new L,qu=new Ye,Wu=new on;class xs{constructor(e=0,t=0,n=0,s=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ht(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:ke("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wu.setFromEuler(this),this.setFromQuaternion(Wu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class Wh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xx=0;const Xu=new L,hr=new on,Si=new Ye,ko=new L,ma=new L,_x=new L,Ex=new on,Ku=new L(1,0,0),Ju=new L(0,1,0),Yu=new L(0,0,1),ju={type:"added"},vx={type:"removed"},ur={type:"childadded",child:null},kc={type:"childremoved",child:null};class Tt extends ys{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xx++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tt.DEFAULT_UP.clone();const e=new L,t=new xs,n=new on,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ye},normalMatrix:{value:new et}}),this.matrix=new Ye,this.matrixWorld=new Ye,this.matrixAutoUpdate=Tt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.multiply(hr),this}rotateOnWorldAxis(e,t){return hr.setFromAxisAngle(e,t),this.quaternion.premultiply(hr),this}rotateX(e){return this.rotateOnAxis(Ku,e)}rotateY(e){return this.rotateOnAxis(Ju,e)}rotateZ(e){return this.rotateOnAxis(Yu,e)}translateOnAxis(e,t){return Xu.copy(e).applyQuaternion(this.quaternion),this.position.add(Xu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ku,e)}translateY(e){return this.translateOnAxis(Ju,e)}translateZ(e){return this.translateOnAxis(Yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(ma,ko,this.up):Si.lookAt(ko,ma,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Si),this.quaternion.premultiply(hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ju),ur.child=e,this.dispatchEvent(ur),ur.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vx),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ju),ur.child=e,this.dispatchEvent(ur),ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,e,_x),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ma,Ex,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Tt.DEFAULT_UP=new L(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $e extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const yx={type:"move"};class Nc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const m of e.hand.values()){const g=t.getJointPose(m,n),A=this._getHandJoint(c,m);g!==null&&(A.matrix.fromArray(g.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=g.radius),A.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,p=.005;c.inputState.pinching&&u>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const TA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},No={h:0,s:0,l:0};function Uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Le{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=zh(e,1),t=ht(t,0,1),n=ht(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uc(a,r,e+1/3),this.g=Uc(a,r,e),this.b=Uc(a,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=yt){function n(r){r!==void 0&&parseFloat(r)<1&&ke("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ke("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ke("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){const n=TA[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ke("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}copyLinearToSRGB(e){return this.r=Wr(e.r),this.g=Wr(e.g),this.b=Wr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ot.workingToColorSpace(An.copy(this),e),Math.round(ht(An.r*255,0,255))*65536+Math.round(ht(An.g*255,0,255))*256+Math.round(ht(An.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(An.copy(this),t);const n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=yt){ot.workingToColorSpace(An.copy(this),e);const t=An.r,n=An.g,s=An.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(No);const n=Ha(Yi.h,No.h,t),s=Ha(Yi.s,No.s,t),r=Ha(Yi.l,No.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new Le;Le.NAMES=TA;class co{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=n}clone(){return new co(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class BA extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Zn=new L,wi=new L,Qc=new L,Ii=new L,fr=new L,pr=new L,Zu=new L,Oc=new L,Gc=new L,zc=new L,Hc=new Ft,Vc=new Ft,qc=new Ft;class qn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zn.subVectors(e,t),s.cross(Zn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zn.subVectors(s,t),wi.subVectors(n,t),Qc.subVectors(e,t);const a=Zn.dot(Zn),o=Zn.dot(wi),l=Zn.dot(Qc),c=wi.dot(wi),d=wi.dot(Qc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;const u=1/h,f=(c*l-o*d)*u,p=(a*d-o*l)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(a,Ii.y),l.addScaledVector(o,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Hc.setScalar(0),Vc.setScalar(0),qc.setScalar(0),Hc.fromBufferAttribute(e,t),Vc.fromBufferAttribute(e,n),qc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(Vc,r.y),a.addScaledVector(qc,r.z),a}static isFrontFacing(e,t,n,s){return Zn.subVectors(n,t),wi.subVectors(e,t),Zn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Zn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return qn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return qn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return qn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return qn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return qn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;fr.subVectors(s,n),pr.subVectors(r,n),Oc.subVectors(e,n);const l=fr.dot(Oc),c=pr.dot(Oc);if(l<=0&&c<=0)return t.copy(n);Gc.subVectors(e,s);const d=fr.dot(Gc),h=pr.dot(Gc);if(d>=0&&h<=d)return t.copy(s);const u=l*h-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),t.copy(n).addScaledVector(fr,a);zc.subVectors(e,r);const f=fr.dot(zc),p=pr.dot(zc);if(p>=0&&f<=p)return t.copy(r);const m=f*c-l*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(pr,o);const g=d*p-f*h;if(g<=0&&h-d>=0&&f-p>=0)return Zu.subVectors(r,s),o=(h-d)/(h-d+(f-p)),t.copy(s).addScaledVector(Zu,o);const A=1/(g+m+u);return a=m*A,o=u*A,t.copy(n).addScaledVector(fr,a).addScaledVector(pr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Uo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Uo.copy(n.boundingBox)),Uo.applyMatrix4(e.matrixWorld),this.union(Uo)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ba),Qo.subVectors(this.max,ba),Ar.subVectors(e.a,ba),gr.subVectors(e.b,ba),mr.subVectors(e.c,ba),ji.subVectors(gr,Ar),Zi.subVectors(mr,gr),Cs.subVectors(Ar,mr);let t=[0,-ji.z,ji.y,0,-Zi.z,Zi.y,0,-Cs.z,Cs.y,ji.z,0,-ji.x,Zi.z,0,-Zi.x,Cs.z,0,-Cs.x,-ji.y,ji.x,0,-Zi.y,Zi.x,0,-Cs.y,Cs.x,0];return!Wc(t,Ar,gr,mr,Qo)||(t=[1,0,0,0,1,0,0,0,1],!Wc(t,Ar,gr,mr,Qo))?!1:(Oo.crossVectors(ji,Zi),t=[Oo.x,Oo.y,Oo.z],Wc(t,Ar,gr,mr,Qo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ci=[new L,new L,new L,new L,new L,new L,new L,new L],$n=new L,Uo=new vi,Ar=new L,gr=new L,mr=new L,ji=new L,Zi=new L,Cs=new L,ba=new L,Qo=new L,Oo=new L,Ts=new L;function Wc(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ts.fromArray(i,r);const o=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),d=n.dot(Ts);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const Ni=Mx();function Mx(){const i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,d=0;for(;(c&8388608)===0;)c<<=1,d-=8388608;c&=-8388609,d+=947912704,r[l]=c|d}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Sx(i){Math.abs(i)>65504&&ke("DataUtils.toHalfFloat(): Value out of range."),i=ht(i,-65504,65504),Ni.floatView[0]=i;const e=Ni.uint32View[0],t=e>>23&511;return Ni.baseTable[t]+((e&8388607)>>Ni.shiftTable[t])}function wx(i){const e=i>>10;return Ni.uint32View[0]=Ni.mantissaTable[Ni.offsetTable[e]+(i&1023)]+Ni.exponentTable[e],Ni.floatView[0]}class Go{static toHalfFloat(e){return Sx(e)}static fromHalfFloat(e){return wx(e)}}const Xt=new L,zo=new Ce;let Ix=0;class wn extends ys{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ix++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=MA,this.updateRanges=[],this.gpuType=Kt,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.array)}}class RA extends wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class DA extends wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class bt extends wn{constructor(e,t,n){super(new Float32Array(e),t,n)}}const Cx=new vi,xa=new L,Xc=new L;class yi{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Cx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);const t=xa.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(xa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Xc)),this.expandByPoint(xa.copy(e.center).sub(Xc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Tx=0;const Gn=new Ye,Kc=new Tt,br=new L,Rn=new vi,_a=new vi,tn=new L;class Ht extends ys{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wb(e)?DA:RA)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Gn.makeRotationFromQuaternion(e),this.applyMatrix4(Gn),this}rotateX(e){return Gn.makeRotationX(e),this.applyMatrix4(Gn),this}rotateY(e){return Gn.makeRotationY(e),this.applyMatrix4(Gn),this}rotateZ(e){return Gn.makeRotationZ(e),this.applyMatrix4(Gn),this}translate(e,t,n){return Gn.makeTranslation(e,t,n),this.applyMatrix4(Gn),this}scale(e,t,n){return Gn.makeScale(e,t,n),this.applyMatrix4(Gn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ke("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(Rn.min,_a.min),Rn.expandByPoint(tn),tn.addVectors(Rn.max,_a.max),Rn.expandByPoint(tn)):(Rn.expandByPoint(_a.min),Rn.expandByPoint(_a.max))}Rn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)tn.fromBufferAttribute(o,c),l&&(br.fromBufferAttribute(e,c),tn.add(br)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new L,l[C]=new L;const d=new L,h=new L,u=new L,f=new Ce,p=new Ce,m=new Ce,g=new L,A=new L;function x(C,I,R){c[C]=c[I]=c[R]=1,d.fromBufferAttribute(n,C),h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),h.sub(d),u.sub(d),p.sub(f),m.sub(f);const D=1/(p.x*m.y-m.x*p.y);isFinite(D)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(D),A.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(D),o[C].add(g),o[I].add(g),o[R].add(g),l[C].add(A),l[I].add(A),l[R].add(A))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,I=_.length;C<I;++C){const R=_[C],D=R.start,k=R.count;for(let T=D,U=D+k;T<U;T+=3)x(e.getX(T+0),e.getX(T+1),e.getX(T+2))}const E=new L,y=new L,M=new L,b=new L;function v(C){M.fromBufferAttribute(s,C),b.copy(M);const I=o[C];E.copy(I),E.sub(M.multiplyScalar(M.dot(I))).normalize(),y.crossVectors(b,I);const D=y.dot(l[C])<0?-1:1;a.setXYZW(C,E.x,E.y,E.z,D)}for(let C=0,I=n.count;C<I;++C)c[C]&&v(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new wn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,d=new L,h=new L;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),m=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,g),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),o.add(d),l.add(d),c.add(d),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),d.subVectors(a,r),h.subVectors(s,r),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,u=new c.constructor(l.length*d);let f=0,p=0;for(let m=0,g=l.length;m<g;m++){o.isInterleavedBufferAttribute?f=l[m]*o.data.stride+o.offset:f=l[m]*d;for(let A=0;A<d;A++)u[p++]=c[f++]}return new wn(u,d,h)}if(this.index===null)return ke("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let d=0,h=c.length;d<h;d++){const u=c[d],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,u=c.length;h<u;h++){const f=c[h];d.push(f.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(t))}const r=e.morphAttributes;for(const c in r){const d=[],h=r[c];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class LA{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=MA,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=$u(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function $u(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ei()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const _n=new L;class ho{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Vl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new wn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ho(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Vl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hh(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vh(e,this.data.array)}}const Jc=new L,Bx=new L,Rx=new et;class Fi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Jc.subVectors(n,t).cross(Bx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Rx.getNormalMatrix(e),s=this.coplanarPoint(Jc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Dx=0;class Kn extends ys{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=Ga,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dA,this.blendDst=hA,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=ja,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ob,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){ke(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){ke(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Le().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Fi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Xh extends Kn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let xr;const Ea=new L,_r=new L,Er=new L,vr=new Ce,va=new Ce,PA=new Ye,Ho=new L,ya=new L,Vo=new L,ef=new Ce,Yc=new Ce,tf=new Ce;class FA extends Tt{constructor(e=new Xh){if(super(),this.isSprite=!0,this.type="Sprite",xr===void 0){xr=new Ht;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new LA(t,5);xr.setIndex([0,1,2,0,2,3]),xr.setAttribute("position",new ho(n,3,0,!1)),xr.setAttribute("uv",new ho(n,2,3,!1))}this.geometry=xr,this.material=e,this.center=new Ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_r.setFromMatrixScale(this.matrixWorld),PA.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_r.multiplyScalar(-Er.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;qo(Ho.set(-.5,-.5,0),Er,a,_r,s,r),qo(ya.set(.5,-.5,0),Er,a,_r,s,r),qo(Vo.set(.5,.5,0),Er,a,_r,s,r),ef.set(0,0),Yc.set(1,0),tf.set(1,1);let o=e.ray.intersectTriangle(Ho,ya,Vo,!1,Ea);if(o===null&&(qo(ya.set(-.5,.5,0),Er,a,_r,s,r),Yc.set(0,1),o=e.ray.intersectTriangle(Ho,Vo,ya,!1,Ea),o===null))return;const l=e.ray.origin.distanceTo(Ea);l<e.near||l>e.far||t.push({distance:l,point:Ea.clone(),uv:qn.getInterpolation(Ea,Ho,ya,Vo,ef,Yc,tf,new Ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function qo(i,e,t,n,s,r){vr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(va.x=r*vr.x-s*vr.y,va.y=s*vr.x+r*vr.y):va.copy(vr),i.copy(e),i.x+=va.x,i.y+=va.y,i.applyMatrix4(PA)}const Ti=new L,jc=new L,Wo=new L,Xo=new L;class vo{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jc.copy(e).add(t).multiplyScalar(.5),Wo.copy(t).sub(e).normalize(),Xo.copy(this.origin).sub(jc);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Wo),o=Xo.dot(this.direction),l=-Xo.dot(Wo),c=Xo.lengthSq(),d=Math.abs(1-a*a);let h,u,f,p;if(d>0)if(h=a*l-o,u=a*o-l,p=r*d,h>=0)if(u>=-p)if(u<=p){const m=1/d;h*=m,u*=m,f=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;else u<=-p?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c):u<=p?(h=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(jc).addScaledVector(Wo,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);const n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),d>=0?(r=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-u.z)*h,l=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,l=(e.min.z-u.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,g=t.z-a.z,A=n.x-a.x,x=n.y-a.y,_=n.z-a.z,E=Math.abs(l),y=Math.abs(c),M=Math.abs(d);let b,v,C,I,R,D,k,T,U,Q,O,$;if(E>=y&&E>=M?(C=l,D=h,U=p,$=A,l>=0?(b=c,v=d,I=u,R=f,k=m,T=g,Q=x,O=_):(b=d,v=c,I=f,R=u,k=g,T=m,Q=_,O=x)):y>=M?(C=c,D=u,U=m,$=x,c>=0?(b=d,v=l,I=f,R=h,k=g,T=p,Q=_,O=A):(b=l,v=d,I=h,R=f,k=p,T=g,Q=A,O=_)):(C=d,D=f,U=g,$=_,d>=0?(b=l,v=c,I=h,R=u,k=p,T=m,Q=A,O=x):(b=c,v=l,I=u,R=h,k=m,T=p,Q=x,O=A)),C===0)return null;const G=b/C,W=v/C,q=1/C,te=I-G*D,xe=R-W*D,K=k-G*U,de=T-W*U,Me=Q-G*$,Te=O-W*$,he=Me*de-Te*K,Oe=te*Te-xe*Me,At=K*xe-de*te;if(s){if(he<0||Oe<0||At<0)return null}else if((he<0||Oe<0||At<0)&&(he>0||Oe>0||At>0))return null;const Fe=he+Oe+At;if(Fe===0)return null;const tt=q*(he*D+Oe*U+At*$);return(Fe>0?tt<0:tt>0)?null:this.at(tt/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze extends Kn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=pA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nf=new Ye,Bs=new vo,Ko=new yi,sf=new L,Jo=new L,Yo=new L,jo=new L,Zc=new L,Zo=new L,rf=new L,$o=new L;class ie extends Tt{constructor(e=new Ht,t=new ze){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=o[l],h=r[l];d!==0&&(Zc.fromBufferAttribute(h,e),a?Zo.addScaledVector(Zc,d):Zo.addScaledVector(Zc.sub(t),d))}t.add(Zo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),Bs.copy(e.ray).recast(e.near),!(Ko.containsPoint(Bs.origin)===!1&&(Bs.intersectSphere(Ko,sf)===null||Bs.origin.distanceToSquared(sf)>(e.far-e.near)**2))&&(nf.copy(r).invert(),Bs.copy(e.ray).applyMatrix4(nf),!(n.boundingBox!==null&&Bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Bs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,m=u.length;p<m;p++){const g=u[p],A=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let E=x,y=_;E<y;E+=3){const M=o.getX(E),b=o.getX(E+1),v=o.getX(E+2);s=el(this,A,e,n,c,d,h,M,b,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),m=Math.min(o.count,f.start+f.count);for(let g=p,A=m;g<A;g+=3){const x=o.getX(g),_=o.getX(g+1),E=o.getX(g+2);s=el(this,a,e,n,c,d,h,x,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,m=u.length;p<m;p++){const g=u[p],A=a[g.materialIndex],x=Math.max(g.start,f.start),_=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let E=x,y=_;E<y;E+=3){const M=E,b=E+1,v=E+2;s=el(this,A,e,n,c,d,h,M,b,v),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),m=Math.min(l.count,f.start+f.count);for(let g=p,A=m;g<A;g+=3){const x=g,_=g+1,E=g+2;s=el(this,a,e,n,c,d,h,x,_,E),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Lx(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ms,o),l===null)return null;$o.copy(o),$o.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo($o);return c<t.near||c>t.far?null:{distance:c,point:$o.clone(),object:i}}function el(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Jo),i.getVertexPosition(l,Yo),i.getVertexPosition(c,jo);const d=Lx(i,e,t,n,Jo,Yo,jo,rf);if(d){const h=new L;qn.getBarycoord(rf,Jo,Yo,jo,h),s&&(d.uv=qn.getInterpolatedAttribute(s,o,l,c,h,new Ce)),r&&(d.uv1=qn.getInterpolatedAttribute(r,o,l,c,h,new Ce)),a&&(d.normal=qn.getInterpolatedAttribute(a,o,l,c,h,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new L,materialIndex:0};qn.getNormal(Jo,Yo,jo,u.normal),d.face=u,d.barycoord=h}return d}const Ma=new Ft,af=new Ft,of=new Ft,Px=new Ft,lf=new Ye,tl=new L,$c=new yi,cf=new Ye,ed=new vo;class Fx extends ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Nu,this.bindMatrix=new Ye,this.bindMatrixInverse=new Ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new vi),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingBox.expandByPoint(tl)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yi),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,tl),this.boundingSphere.expandByPoint(tl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$c.copy(this.boundingSphere),$c.applyMatrix4(s),e.ray.intersectsSphere($c)!==!1&&(cf.copy(s).invert(),ed.copy(e.ray).applyMatrix4(cf),!(this.boundingBox!==null&&ed.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ed)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new Ft,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Nu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lb?this.bindMatrixInverse.copy(this.bindMatrix).invert():ke("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;af.fromBufferAttribute(s.attributes.skinIndex,e),of.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ma.copy(t),t.set(0,0,0,0)):(Ma.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ma.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=of.getComponent(r);if(a!==0){const o=af.getComponent(r);lf.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Px.copy(Ma).applyMatrix4(lf),a)}}return t.isVector4&&(t.w=Ma.w),t.applyMatrix4(this.bindMatrixInverse)}}class kA extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ir extends Yt{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Ot,d=Ot,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const df=new Ye,kx=new Ye;class Kh{constructor(e=[],t=[]){this.uuid=Ei(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){ke("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Ye)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ye;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:kx;df.multiplyMatrices(o,t[r]),df.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new Kh(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new ir(t,e,e,rn,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(ke("Skeleton: No bone found with UUID:",r),a=new kA),this.bones.push(a),this.boneInverses.push(new Ye().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class hs extends wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const yr=new Ye,hf=new Ye,nl=[],uf=new vi,Nx=new Ye,Sa=new ie,wa=new yi;class sn extends ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Nx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),uf.copy(e.boundingBox).applyMatrix4(yr),this.boundingBox.union(uf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,yr),wa.copy(e.boundingSphere).applyMatrix4(yr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,yr),hf.multiplyMatrices(n,yr),Sa.matrixWorld=hf,Sa.raycast(e,nl);for(let a=0,o=nl.length;a<o;a++){const l=nl[a];l.instanceId=r,l.object=this,t.push(l)}nl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ir(new Float32Array(s*this.count),s,this.count,Qi,Kt));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rs=new yi,Ux=new Ce(.5,.5),il=new L;class ia{constructor(e=new Fi,t=new Fi,n=new Fi,s=new Fi,r=new Fi,a=new Fi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],h=r[5],u=r[6],f=r[7],p=r[8],m=r[9],g=r[10],A=r[11],x=r[12],_=r[13],E=r[14],y=r[15];if(s[0].setComponents(c-a,f-d,A-p,y-x).normalize(),s[1].setComponents(c+a,f+d,A+p,y+x).normalize(),s[2].setComponents(c+o,f+h,A+m,y+_).normalize(),s[3].setComponents(c-o,f-h,A-m,y-_).normalize(),n)s[4].setComponents(l,u,g,E).normalize(),s[5].setComponents(c-l,f-u,A-g,y-E).normalize();else if(s[4].setComponents(c-l,f-u,A-g,y-E).normalize(),t===ii)s[5].setComponents(c+l,f+u,A+g,y+E).normalize();else if(t===oo)s[5].setComponents(l,u,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);const t=Ux.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(il.x=s.normal.x>0?e.max.x:e.min.x,il.y=s.normal.y>0?e.max.y:e.min.y,il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ff=new Ye;class Jh{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ia),n[s].setFromProjectionMatrix(ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ia),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Jh().copy(this)}}class Yh extends Kn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ql=new L,Wl=new L,pf=new Ye,Ia=new vo,sl=new yi,td=new L,Af=new L;class uo extends Tt{constructor(e=new Ht,t=new Yh){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ql.fromBufferAttribute(t,s-1),Wl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ql.distanceTo(Wl);e.setAttribute("lineDistance",new bt(n,1))}else ke("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(s),sl.radius+=r,e.ray.intersectsSphere(sl)===!1)return;pf.copy(s).invert(),Ia.copy(e.ray).applyMatrix4(pf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let m=f,g=p-1;m<g;m+=c){const A=d.getX(m),x=d.getX(m+1),_=rl(this,e,Ia,l,A,x,m);_&&t.push(_)}if(this.isLineLoop){const m=d.getX(p-1),g=d.getX(f),A=rl(this,e,Ia,l,m,g,p-1);A&&t.push(A)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=f,g=p-1;m<g;m+=c){const A=rl(this,e,Ia,l,m,m+1,m);A&&t.push(A)}if(this.isLineLoop){const m=rl(this,e,Ia,l,p-1,f,p-1);m&&t.push(m)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function rl(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(ql.fromBufferAttribute(o,s),Wl.fromBufferAttribute(o,r),t.distanceSqToSegment(ql,Wl,td,Af)>n)return;td.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(td);if(!(c<e.near||c>e.far))return{distance:c,point:Af.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const gf=new L,mf=new L;class Qx extends uo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)gf.fromBufferAttribute(t,s),mf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gf.distanceTo(mf);e.setAttribute("lineDistance",new bt(n,1))}else ke("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ox extends uo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class NA extends Kn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bf=new Ye,$d=new vo,al=new yi,ol=new L;class Gx extends Tt{constructor(e=new Ht,t=new NA){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;bf.copy(s).invert(),$d.copy(e.ray).applyMatrix4(bf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,h=n.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=u,m=f;p<m;p++){const g=c.getX(p);ol.fromBufferAttribute(h,g),xf(ol,g,l,s,e,t,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let p=u,m=f;p<m;p++)ol.fromBufferAttribute(h,p),xf(ol,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function xf(i,e,t,n,s,r,a){const o=$d.distanceSqToPoint(i);if(o<t){const l=new L;$d.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class lc extends Yt{constructor(e=[],t,n,s,r,a,o,l,c,d,h,u){super(null,a,o,l,c,d,s,r,h,u),this.isCompressedTexture=!0,this.image={width:t,height:n},this.mipmaps=e,this.flipY=!1,this.generateMipmaps=!1}}class zx extends lc{constructor(e,t,n,s,r,a){super(e,t,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Un,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class UA extends lc{constructor(e,t,n){super(void 0,e[0].width,e[0].height,t,n,er),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=e}}class QA extends Yt{constructor(e=[],t=er,n,s,r,a,o,l,c,d){super(e,t,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class qi extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sr extends Yt{constructor(e,t,n=_i,s,r,a,o=Ot,l=Ot,c,d=bs,h=1){if(d!==bs&&d!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class OA extends sr{constructor(e,t=_i,n=er,s,r,a=Ot,o=Ot,l,c=bs){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,n,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class GA extends Yt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ce extends Ht{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],d=[],h=[];let u=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(h,2));function p(m,g,A,x,_,E,y,M,b,v,C){const I=E/b,R=y/v,D=E/2,k=y/2,T=M/2,U=b+1,Q=v+1;let O=0,$=0;const G=new L;for(let W=0;W<Q;W++){const q=W*R-k;for(let te=0;te<U;te++){const xe=te*I-D;G[m]=xe*x,G[g]=q*_,G[A]=T,c.push(G.x,G.y,G.z),G[m]=0,G[g]=0,G[A]=M>0?1:-1,d.push(G.x,G.y,G.z),h.push(te/b),h.push(1-W/v),O+=1}}for(let W=0;W<v;W++)for(let q=0;q<b;q++){const te=u+q+U*W,xe=u+q+U*(W+1),K=u+(q+1)+U*(W+1),de=u+(q+1)+U*W;l.push(te,xe,de),l.push(xe,K,de),$+=6}o.addGroup(f,$,C),f+=$,u+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ce(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class bi extends Ht{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],d=t/2,h=Math.PI/2*e,u=t,f=2*h+u,p=n*2+r,m=s+1,g=new L,A=new L;for(let x=0;x<=p;x++){let _=0,E=0,y=0,M=0;if(x<=n){const C=x/n,I=C*Math.PI/2;E=-d-e*Math.cos(I),y=e*Math.sin(I),M=-e*Math.cos(I),_=C*h}else if(x<=n+r){const C=(x-n)/r;E=-d+C*t,y=e,M=0,_=h+C*u}else{const C=(x-n-r)/n,I=C*Math.PI/2;E=d+e*Math.sin(I),y=e*Math.cos(I),M=e*Math.sin(I),_=h+u+C*h}const b=Math.max(0,Math.min(1,_/f));let v=0;x===0?v=.5/s:x===p&&(v=-.5/s);for(let C=0;C<=s;C++){const I=C/s,R=I*Math.PI*2,D=Math.sin(R),k=Math.cos(R);A.x=-y*k,A.y=E,A.z=y*D,o.push(A.x,A.y,A.z),g.set(-y*k,M,y*D),g.normalize(),l.push(g.x,g.y,g.z),c.push(I+v,b)}if(x>0){const C=(x-1)*m;for(let I=0;I<s;I++){const R=C+I,D=C+I+1,k=x*m+I,T=x*m+I+1;a.push(R,D,k),a.push(D,T,k)}}}this.setIndex(a),this.setAttribute("position",new bt(o,3)),this.setAttribute("normal",new bt(l,3)),this.setAttribute("uv",new bt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new bi(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class js extends Ht{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,d=new Ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=t;h++,u+=3){const f=n+h/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new bt(a,3)),this.setAttribute("normal",new bt(o,3)),this.setAttribute("uv",new bt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class mt extends Ht{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],h=[],u=[],f=[];let p=0;const m=[],g=n/2;let A=0;x(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new bt(h,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function x(){const E=new L,y=new L;let M=0;const b=(t-e)/n;for(let v=0;v<=r;v++){const C=[],I=v/r,R=I*(t-e)+e;for(let D=0;D<=s;D++){const k=D/s,T=k*l+o,U=Math.sin(T),Q=Math.cos(T);y.x=R*U,y.y=-I*n+g,y.z=R*Q,h.push(y.x,y.y,y.z),E.set(U,b,Q).normalize(),u.push(E.x,E.y,E.z),f.push(k,1-I),C.push(p++)}m.push(C)}for(let v=0;v<s;v++)for(let C=0;C<r;C++){const I=m[C][v],R=m[C+1][v],D=m[C+1][v+1],k=m[C][v+1];(e>0||C!==0)&&(d.push(I,R,k),M+=3),(t>0||C!==r-1)&&(d.push(R,D,k),M+=3)}c.addGroup(A,M,0),A+=M}function _(E){const y=p,M=new Ce,b=new L;let v=0;const C=E===!0?e:t,I=E===!0?1:-1;for(let D=1;D<=s;D++)h.push(0,g*I,0),u.push(0,I,0),f.push(.5,.5),p++;const R=p;for(let D=0;D<=s;D++){const T=D/s*l+o,U=Math.cos(T),Q=Math.sin(T);b.x=C*Q,b.y=g*I,b.z=C*U,h.push(b.x,b.y,b.z),u.push(0,I,0),M.x=U*.5+.5,M.y=Q*.5*I+.5,f.push(M.x,M.y),p++}for(let D=0;D<s;D++){const k=y+D,T=R+D;E===!0?d.push(T,T+1,k):d.push(T+1,T,k),v+=3}c.addGroup(A,v,E===!0?1:2),A+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class yo extends mt{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new yo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class cc extends Ht{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),c(n),d(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const _=new L,E=new L,y=new L;for(let M=0;M<t.length;M+=3)f(t[M+0],_),f(t[M+1],E),f(t[M+2],y),l(_,E,y,x)}function l(x,_,E,y){const M=y+1,b=[];for(let v=0;v<=M;v++){b[v]=[];const C=x.clone().lerp(E,v/M),I=_.clone().lerp(E,v/M),R=M-v;for(let D=0;D<=R;D++)D===0&&v===M?b[v][D]=C:b[v][D]=C.clone().lerp(I,D/R)}for(let v=0;v<M;v++)for(let C=0;C<2*(M-v)-1;C++){const I=Math.floor(C/2);C%2===0?(u(b[v][I+1]),u(b[v+1][I]),u(b[v][I])):(u(b[v][I+1]),u(b[v+1][I+1]),u(b[v+1][I]))}}function c(x){const _=new L;for(let E=0;E<r.length;E+=3)_.x=r[E+0],_.y=r[E+1],_.z=r[E+2],_.normalize().multiplyScalar(x),r[E+0]=_.x,r[E+1]=_.y,r[E+2]=_.z}function d(){const x=new L;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];const E=g(x)/2/Math.PI+.5,y=A(x)/Math.PI+.5;a.push(E,1-y)}p(),h()}function h(){for(let x=0;x<a.length;x+=6){const _=a[x+0],E=a[x+2],y=a[x+4],M=Math.max(_,E,y),b=Math.min(_,E,y);M>.9&&b<.1&&(_<.2&&(a[x+0]+=1),E<.2&&(a[x+2]+=1),y<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,_){const E=x*3;_.x=e[E+0],_.y=e[E+1],_.z=e[E+2]}function p(){const x=new L,_=new L,E=new L,y=new L,M=new Ce,b=new Ce,v=new Ce;for(let C=0,I=0;C<r.length;C+=9,I+=6){x.set(r[C+0],r[C+1],r[C+2]),_.set(r[C+3],r[C+4],r[C+5]),E.set(r[C+6],r[C+7],r[C+8]),M.set(a[I+0],a[I+1]),b.set(a[I+2],a[I+3]),v.set(a[I+4],a[I+5]),y.copy(x).add(_).add(E).divideScalar(3);const R=g(y);m(M,I+0,x,R),m(b,I+2,_,R),m(v,I+4,E,R)}}function m(x,_,E,y){y<0&&x.x===1&&(a[_]=x.x-1),E.x===0&&E.z===0&&(a[_]=y/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function A(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cc(e.vertices,e.indices,e.radius,e.detail)}}class dc extends cc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new dc(e.radius,e.detail)}}class jh extends cc{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new jh(e.radius,e.detail)}}class wt extends Ht{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,h=e/o,u=t/l,f=[],p=[],m=[],g=[];for(let A=0;A<d;A++){const x=A*u-a;for(let _=0;_<c;_++){const E=_*h-r;p.push(E,-x,0),m.push(0,0,1),g.push(_/o),g.push(1-A/l)}}for(let A=0;A<l;A++)for(let x=0;x<o;x++){const _=x+c*A,E=x+c*(A+1),y=x+1+c*(A+1),M=x+1+c*A;f.push(_,E,M),f.push(E,y,M)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wt(e.width,e.height,e.widthSegments,e.heightSegments)}}class rs extends Ht{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],d=[];let h=e;const u=(t-e)/s,f=new L,p=new Ce;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){const A=r+g/n*a;f.x=h*Math.cos(A),f.y=h*Math.sin(A),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,d.push(p.x,p.y)}h+=u}for(let m=0;m<s;m++){const g=m*(n+1);for(let A=0;A<n;A++){const x=A+g,_=x,E=x+n+1,y=x+n+2,M=x+1;o.push(_,E,M),o.push(E,y,M)}}this.setIndex(o),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(c,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vt extends Ht{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const d=[],h=new L,u=new L,f=[],p=[],m=[],g=[];for(let A=0;A<=n;A++){const x=[],_=A/n,E=a+_*o,y=e*Math.cos(E),M=Math.sqrt(e*e-y*y);let b=0;A===0&&a===0?b=.5/t:A===n&&l===Math.PI&&(b=-.5/t);for(let v=0;v<=t;v++){const C=v/t,I=s+C*r;h.x=-M*Math.cos(I),h.y=y,h.z=M*Math.sin(I),p.push(h.x,h.y,h.z),u.copy(h).normalize(),m.push(u.x,u.y,u.z),g.push(C+b,1-_),x.push(c++)}d.push(x)}for(let A=0;A<n;A++)for(let x=0;x<t;x++){const _=d[A][x+1],E=d[A][x],y=d[A+1][x],M=d[A+1][x+1];(A!==0||a>0)&&f.push(_,E,M),(A!==n-1||l<Math.PI)&&f.push(E,y,M)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(m,3)),this.setAttribute("uv",new bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Va extends Ht{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);const l=[],c=[],d=[],h=[],u=new L,f=new L,p=new L;for(let m=0;m<=n;m++){const g=a+m/n*o;for(let A=0;A<=s;A++){const x=A/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),d.push(p.x,p.y,p.z),h.push(A/s),h.push(m/n)}}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const A=(s+1)*m+g-1,x=(s+1)*(m-1)+g-1,_=(s+1)*(m-1)+g,E=(s+1)*m+g;l.push(A,x,E),l.push(x,_,E)}this.setIndex(l),this.setAttribute("position",new bt(c,3)),this.setAttribute("normal",new bt(d,3)),this.setAttribute("uv",new bt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Va(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function sa(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(_f(s))s.isRenderTargetTexture?(ke("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_f(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function vn(i){const e={};for(let t=0;t<i.length;t++){const n=sa(i[t]);for(const s in n)e[s]=n[s]}return e}function _f(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hx(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zA(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Oi={clone:sa,merge:vn};var Vx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class an extends Kn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vx,this.fragmentShader=qx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sa(e.uniforms),this.uniformsGroups=Hx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Le().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new L().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new et().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class HA extends an{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qe extends Kn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ri extends Qe{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ce(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ht(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Wx extends Kn{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zl,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class Xx extends Kn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ub,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Kx extends Kn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function as(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ua(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Jx(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Ef(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function Yx(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ca{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break t}a=t.length;break n}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}a=n,n=0;break n}break e}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class jx extends ca{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kr,endingEnd:kr}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Nr:r=e,o=2*t-n;break;case Gl:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nr:a=e,l=2*n-t;break;case Gl:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,d=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),m=p*p,g=m*p,A=-u*g+2*u*m-u*p,x=(1+u)*g+(-1.5-2*u)*m+(-.5+u)*p+1,_=(-1-f)*g+(1.5+f)*m+.5*p,E=f*g-f*m;for(let y=0;y!==o;++y)r[y]=A*a[d+y]+x*a[c+y]+_*a[l+y]+E*a[h+y];return r}}class VA extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=(n-t)/(s-t),h=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*d;return r}}class Zx extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class $x extends ca{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,d=this.inTangents,h=this.outTangents;if(!d||!h){const p=(n-t)/(s-t),m=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*m+a[l+g]*p;return r}const u=o*2,f=e-1;for(let p=0;p!==o;++p){const m=a[c+p],g=a[l+p],A=f*u+p*2,x=h[A],_=h[A+1],E=e*u+p*2,y=d[E],M=d[E+1],b=t_(n,t,x,y,s);r[p]=qA(b,m,_,M,g)}return r}}function qA(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function e_(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function t_(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=qA(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=e_(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class ai{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=as(t,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:as(e.times,Array),values:as(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ua(e.settings)&&(n.settings={inTangents:as(e.settings.inTangents,Array),outTangents:as(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new VA(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jx(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new $x(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ro:t=this.InterpolantFactoryMethodDiscrete;break;case ao:t=this.InterpolantFactoryMethodLinear;break;case Bc:t=this.InterpolantFactoryMethodSmooth;break;case Uu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ke("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ro;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Bc;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ua(this.settings)&&(vf(this.settings.inTangents,e),vf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ua(this.settings)&&(yf(this.settings.inTangents,e),yf(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(Xe("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(Xe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){Xe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Xe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Xb(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){Xe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bc,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],d=e[o+1];if(c!==d&&(o!==1||c!==e[0]))if(s)l=!0;else{const h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){const m=t[h+p];if(m!==t[u+p]||m!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ua(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function vf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function yf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ai.prototype.ValueTypeName="";ai.prototype.TimeBufferType=Float32Array;ai.prototype.ValueBufferType=Float32Array;ai.prototype.DefaultInterpolation=ao;class da extends ai{constructor(e,t,n){super(e,t,n)}}da.prototype.ValueTypeName="bool";da.prototype.ValueBufferType=Array;da.prototype.DefaultInterpolation=ro;da.prototype.InterpolantFactoryMethodLinear=void 0;da.prototype.InterpolantFactoryMethodSmooth=void 0;class WA extends ai{constructor(e,t,n,s){super(e,t,n,s)}}WA.prototype.ValueTypeName="color";class fo extends ai{constructor(e,t,n,s){super(e,t,n,s)}}fo.prototype.ValueTypeName="number";class n_ extends ca{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let d=c+o;c!==d;c+=4)on.slerpFlat(r,0,a,c-o,a,c,l);return r}}class po extends ai{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new n_(this.times,this.values,this.getValueSize(),e)}}po.prototype.ValueTypeName="quaternion";po.prototype.InterpolantFactoryMethodSmooth=void 0;class ha extends ai{constructor(e,t,n){super(e,t,n)}}ha.prototype.ValueTypeName="string";ha.prototype.ValueBufferType=Array;ha.prototype.DefaultInterpolation=ro;ha.prototype.InterpolantFactoryMethodLinear=void 0;ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Xl extends ai{constructor(e,t,n,s){super(e,t,n,s)}}Xl.prototype.ValueTypeName="vector";class eh{constructor(e="",t=-1,n=[],s=Gh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Ei(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(s_(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ai.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const d=Jx(l);l=Ef(l,1,d),c=Ef(c,1,d),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new fo(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],d=c.name.match(r);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function i_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fo;case"vector":case"vector2":case"vector3":case"vector4":return Xl;case"color":return WA;case"quaternion":return po;case"bool":case"boolean":return da;case"string":return ha}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function s_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=i_(i.type);if(i.times===void 0){const n=[],s=[];Yx(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Ua(i.settings)&&(t.settings={inTangents:as(i.settings.inTangents,Float32Array),outTangents:as(i.settings.outTangents,Float32Array)}),t}const Gi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mf(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class r_{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return c.push(d,h),this},this.removeHandler=function(d){const h=c.indexOf(d);return h!==-1&&c.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=c.length;h<u;h+=2){const f=c[h],p=c[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const a_=new r_;class Ms{constructor(e){this.manager=e!==void 0?e:a_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Ms.DEFAULT_MATERIAL_NAME="__DEFAULT";const Bi={};class o_ extends Error{constructor(e,t){super(e),this.response=t}}class Xr extends Ms{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Gi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Bi[e]!==void 0){Bi[e].push({onLoad:t,onProgress:n,onError:s});return}Bi[e]=[],Bi[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&ke("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const d=Bi[e],h=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,p=f!==0;let m=0;const g=new ReadableStream({start(A){x();function x(){h.read().then(({done:_,value:E})=>{if(_)A.close();else{m+=E.byteLength;const y=new ProgressEvent("progress",{lengthComputable:p,loaded:m,total:f});for(let M=0,b=d.length;M<b;M++){const v=d[M];v.onProgress&&v.onProgress(y)}A.enqueue(E),x()}},_=>{A.error(_)})}}});return new Response(g)}else throw new o_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return c.json();default:if(o==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{Gi.add(`file:${e}`,c);const d=Bi[e];delete Bi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const d=Bi[e];if(d===void 0)throw this.manager.itemError(e),c;delete Bi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Mr=new WeakMap;class l_ extends Ms{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=Mr.get(a);h===void 0&&(h=[],Mr.set(a,h)),h.push({onLoad:t,onError:s})}return a}const o=lo("img");function l(){d(),t&&t(this);const h=Mr.get(this)||[];for(let u=0;u<h.length;u++){const f=h[u];f.onLoad&&f.onLoad(this)}Mr.delete(this),r.manager.itemEnd(e)}function c(h){d(),s&&s(h),Gi.remove(`image:${e}`);const u=Mr.get(this)||[];for(let f=0;f<u.length;f++){const p=u[f];p.onError&&p.onError(h)}Mr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Gi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class c_ extends Ms{constructor(e){super(e)}load(e,t,n,s){const r=this,a=new ir,o=new Xr(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(d){s!==void 0?s(d):Xe(d);return}r._applyTexData(a,c),t&&t(a,c)},n,s),a}createDataTexture(e){const t=new ir;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:Un,e.wrapT=t.wrapT!==void 0?t.wrapT:Un,e.magFilter=t.magFilter!==void 0?t.magFilter:Rt,e.minFilter=t.minFilter!==void 0?t.minFilter:Rt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Qn),t.mipmapCount===1&&(e.minFilter=Rt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class hc extends Ms{constructor(e){super(e)}load(e,t,n,s){const r=new Yt,a=new l_(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Mo extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class d_ extends Mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const nd=new Ye,Sf=new L,wf=new L;class Zh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=je,this.map=null,this.mapPass=null,this.matrix=new Ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ia,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Sf.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sf),wf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){nd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(nd,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===oo||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(nd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const ll=new L,cl=new on,oi=new L;class XA extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ye,this.projectionMatrix=new Ye,this.projectionMatrixInverse=new Ye,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ll,cl,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,oi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ll,cl,oi),oi.x===1&&oi.y===1&&oi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ll,cl,oi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const $i=new L,If=new Ce,Cf=new Ce;class Mn extends XA{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=na*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return na*2*Math.atan(Math.tan(za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,If,Cf),t.subVectors(Cf,If)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class h_ extends Zh{constructor(){super(new Mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=na*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class KA extends Mo{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new h_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class u_ extends Zh{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}}class Zs extends Mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new u_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class uc extends XA{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class f_ extends Zh{constructor(){super(new uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class JA extends Mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new f_}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class p_ extends Mo{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class qa{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const id=new WeakMap;class A_ extends Ms{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&ke("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&ke("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Gi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{id.has(a)===!0?(s&&s(id.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Gi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),id.set(l,c),Gi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Gi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Sr=-90,wr=1;class th extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Sr,wr,e,t);s.layers=this.layers,this.add(s);const r=new Mn(Sr,wr,e,t);r.layers=this.layers,this.add(r);const a=new Mn(Sr,wr,e,t);a.layers=this.layers,this.add(a);const o=new Mn(Sr,wr,e,t);o.layers=this.layers,this.add(o);const l=new Mn(Sr,wr,e,t);l.layers=this.layers,this.add(l);const c=new Mn(Sr,wr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===oo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class g_ extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class m_{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=b_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function b_(){this._document.hidden===!1&&this.reset()}class x_{constructor(e,t,n){this.binding=e,this.valueSize=n;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){const n=this.buffer,s=this.valueSize,r=e*s+s;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)n[r+o]=n[o];a=t}else{a+=t;const o=t/a;this._mixBufferRegion(n,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){const t=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){const t=this.valueSize,n=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=t*this._origIndex;this._mixBufferRegion(n,s,l,1-r,t)}a>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*t,1,t);for(let l=t,c=t+t;l!==c;++l)if(n[l]!==n[l+t]){o.setValue(n,s);break}}saveOriginalState(){const e=this.binding,t=this.buffer,n=this.valueSize,s=n*this._origIndex;e.getValue(t,s);for(let r=n,a=s;r!==a;++r)t[r]=t[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){const e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[n+a]}_slerp(e,t,n,s){on.slerpFlat(e,t,e,t,e,n,s)}_slerpAdditive(e,t,n,s,r){const a=this._workIndex*r;on.multiplyQuaternionsFlat(e,a,e,t,e,n),on.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,n,s,r){const a=1-s;for(let o=0;o!==r;++o){const l=t+o;e[l]=e[l]*a+e[n+o]*s}}_lerpAdditive(e,t,n,s,r){for(let a=0;a!==r;++a){const o=t+a;e[o]=e[o]+e[n+a]*s}}}const $h="\\[\\]\\.:\\/",__=new RegExp("["+$h+"]","g"),eu="[^"+$h+"]",E_="[^"+$h.replace("\\.","")+"]",v_=/((?:WC+[\/:])*)/.source.replace("WC",eu),y_=/(WCOD+)?/.source.replace("WCOD",E_),M_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),S_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),w_=new RegExp("^"+v_+y_+M_+S_+"$"),I_=["material","materials","bones","map"];class C_{constructor(e,t,n){const s=n||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class St{constructor(e,t,n){this.path=t,this.parsedPath=n||St.parseTrackName(t),this.node=St.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new St.Composite(e,t,n):new St(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(__,"")}static parseTrackName(e){const t=w_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);I_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=St.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ke("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===c){c=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;Xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}St.Composite=C_;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class T_{constructor(e,t,n=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=s;const r=t.tracks,a=r.length,o=new Array(a),l={endingStart:kr,endingEnd:kr};for(let c=0;c!==a;++c){const d=r[c].createInterpolant(null);o[c]=d,d.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=Pb,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){const s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){const e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){const s=this._mixer,r=s.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){const e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,s){if(!this.enabled){this._updateWeight(e);return}const r=this._startTime;if(r!==null){const l=(e-r)*n;l<0||n===0?t=0:(this._startTime=null,t=n*l)}t*=this._updateTimeScale(e);const a=this._updateTime(t),o=this._updateWeight(e);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case kb:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulateAdditive(o);break;case Gh:default:for(let d=0,h=l.length;d!==h;++d)l[d].evaluate(a),c[d].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(e)[0];t*=s,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){const t=this._clip.duration,n=this.loop;let s=this.time+e,r=this._loopCount;const a=n===Fb;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(n===xA){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){const o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(l===1){const c=e<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this._loopCount=r,this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,n){const s=this._interpolantSettings;n?(s.endingStart=Nr,s.endingEnd=Nr):(e?s.endingStart=this.zeroSlopeAtStart?Nr:kr:s.endingStart=Gl,t?s.endingEnd=this.zeroSlopeAtEnd?Nr:kr:s.endingEnd=Gl)}_scheduleFading(e,t,n){const s=this._mixer,r=s.time;let a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=t,o[1]=r+e,l[1]=n,this}}const B_=new Float32Array(1);class R_ extends ys{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}_bindAction(e,t){const n=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let d=c[l];d===void 0&&(d={},c[l]=d);for(let h=0;h!==r;++h){const u=s[h],f=u.name;let p=d[f];if(p!==void 0)++p.referenceCount,a[h]=p;else{if(p=a[h],p!==void 0){p._cacheIndex===null&&(++p.referenceCount,this._addInactiveBinding(p,l,f));continue}const m=t&&t._propertyBindings[h].binding.parsedPath;p=new x_(St.create(n,f,m),u.ValueTypeName,u.getValueSize()),++p.referenceCount,this._addInactiveBinding(p,l,f),a[h]=p}o[h].resultBuffer=p.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){const n=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,n)}const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){const t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){const s=this._actions,r=this._actionsByClip;let a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{const o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){const t=this._actions,n=t[t.length-1],s=e._cacheIndex;n._cacheIndex=s,t[s]=n,t.pop(),e._cacheIndex=null;const r=e._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],d=e._byClipCacheIndex;c._byClipCacheIndex=d,l[d]=c,l.pop(),e._byClipCacheIndex=null;const h=o.actionByRoot,u=(e._localRoot||this._root).uuid;delete h[u],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){const t=e._propertyBindings;for(let n=0,s=t.length;n!==s;++n){const r=t[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){const t=this._actions,n=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackAction(e){const t=this._actions,n=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_addInactiveBinding(e,t,n){const s=this._bindingsByRootAndName,r=this._bindings;let a=s[t];a===void 0&&(a={},s[t]=a),a[n]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){const t=this._bindings,n=e.binding,s=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[s],l=t[t.length-1],c=e._cacheIndex;l._cacheIndex=c,t[c]=l,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){const t=this._bindings,n=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_takeBackBinding(e){const t=this._bindings,n=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=n,t[n]=r}_lendControlInterpolant(){const e=this._controlInterpolants,t=this._nActiveControlInterpolants++;let n=e[t];return n===void 0&&(n=new VA(new Float32Array(2),new Float32Array(2),1,B_),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){const t=this._controlInterpolants,n=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=n,t[n]=r}clipAction(e,t,n){const s=t||this._root,r=s.uuid;let a=typeof e=="string"?eh.findByName(s,e):e;const o=a!==null?a.uuid:e,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gh),l!==void 0){const h=l.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const d=new T_(this,a,t,n);return this._bindAction(d,c),this._addInactiveAction(d,o,r),d}existingAction(e,t){const n=t||this._root,s=n.uuid,r=typeof e=="string"?eh.findByName(n,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){const e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;const t=this._actions,n=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let c=0;c!==n;++c)t[c]._update(s,e,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){const t=this._actions,n=e.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const d=c._cacheIndex,h=t[t.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,h._cacheIndex=d,t[d]=h,t.pop(),this._removeInactiveBindingsForAction(c)}delete s[n]}}uncacheRoot(e){const t=e.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[t];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){const n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}const Tf=new Ye;class D_{constructor(e,t,n=0,s=1/0){this.ray=new vo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Wh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Xe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Tf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Tf),this}intersectObject(e,t=!0,n=[]){return nh(e,this,n,t),n.sort(Bf),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)nh(e[s],this,n,t);return n.sort(Bf),n}}function Bf(i,e){return i.distance-e.distance}function nh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)nh(r[a],e,t,!0)}}function Rf(i,e,t,n){const s=L_(n);switch(t){case bA:return i*e;case Qi:return i*e/s.components*s.byteLength;case Uh:return i*e/s.components*s.byteLength;case Xn:return i*e*2/s.components*s.byteLength;case Qh:return i*e*2/s.components*s.byteLength;case $a:return i*e*3/s.components*s.byteLength;case rn:return i*e*4/s.components*s.byteLength;case Oh:return i*e*4/s.components*s.byteLength;case Hr:case Ks:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case El:case Js:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ud:case eo:return Math.max(i,16)*Math.max(e,8)/4;case Dl:case ea:return Math.max(i,8)*Math.max(e,8)/2;case Ll:case to:case Pl:case Fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case no:case io:case kl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qd:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Od:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gd:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Vr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case zd:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Wd:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xd:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Kd:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yd:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ta:case jd:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ul:case Ql:return Math.ceil(i/4)*Math.ceil(e/4)*8;case so:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function L_(i){switch(i){case je:case gA:return{byteLength:1,components:1};case tr:case mA:case Pt:return{byteLength:2,components:1};case kh:case Nh:return{byteLength:2,components:4};case _i:case Fh:case Kt:return{byteLength:4,components:1};case rc:case ac:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ih}}));typeof window<"u"&&(window.__THREE__?ke("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ih);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function YA(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function P_(i){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){const d=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,d);else{h.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<h.length;f++){const p=h[u],m=h[f];m.start<=p.start+p.count+1?p.count=Math.max(p.count,m.start+m.count-p.start):(++u,h[u]=m)}h.length=u+1;for(let f=0,p=h.length;f<p;f++){const m=h[f];i.bufferSubData(c,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k_=`#ifdef USE_ALPHAHASH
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
#endif`,N_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,U_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,O_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G_=`#ifdef USE_AOMAP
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
#endif`,z_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H_=`#ifdef USE_BATCHING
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
#endif`,V_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K_=`#ifdef USE_IRIDESCENCE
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
#endif`,J_=`#ifdef USE_BUMPMAP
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
#endif`,Y_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Z_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,eE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sE=`#define PI 3.141592653589793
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
} // validated`,rE=`vec3 transformedNormal = objectNormal;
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
#endif`,aE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,oE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dE="gl_FragColor = linearToOutputTexel( gl_FragColor );",hE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uE=`#ifdef USE_ENVMAP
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
#endif`,fE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pE=`#ifdef USE_ENVMAP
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
#endif`,AE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gE=`#ifdef USE_ENVMAP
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
#endif`,mE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_E=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,EE=`#ifdef USE_GRADIENTMAP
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
}`,vE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ME=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,SE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wE=`#ifdef USE_ENVMAP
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
#endif`,IE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,CE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,TE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,BE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,RE=`PhysicalMaterial material;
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
#endif`,DE=`uniform sampler2D dfgLUT;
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
}`,LE=`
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
#endif`,PE=`#if defined( RE_IndirectDiffuse )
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
#endif`,FE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,UE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,VE=`#if defined( USE_POINTS_UV )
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
#endif`,qE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,XE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KE=`#if defined( USE_MORPHCOLORS )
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
#endif`,JE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YE=`#ifdef USE_MORPHTARGETS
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
#endif`,jE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$E=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ev=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iv=`#ifdef USE_NORMALMAP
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
#endif`,sv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ov=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Av=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xv=`float getShadowMask() {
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
}`,_v=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ev=`#ifdef USE_SKINNING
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
#endif`,vv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yv=`#ifdef USE_SKINNING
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
#endif`,Mv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nv=`uniform float backgroundBlurriness;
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
}`,Uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ov=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,zv=`#define DISTANCE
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
}`,Hv=`#define DISTANCE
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wv=`uniform float scale;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,Kv=`#include <common>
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
}`,Jv=`uniform vec3 diffuse;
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
}`,Yv=`#define LAMBERT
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
}`,jv=`#define LAMBERT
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
}`,Zv=`#define MATCAP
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
}`,$v=`#define MATCAP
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
}`,ey=`#define NORMAL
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
}`,ty=`#define NORMAL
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
}`,ny=`#define PHONG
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
}`,iy=`#define PHONG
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
}`,sy=`#define STANDARD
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
}`,ry=`#define STANDARD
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
}`,ay=`#define TOON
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
}`,oy=`#define TOON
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
}`,ly=`uniform float size;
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
}`,cy=`uniform vec3 diffuse;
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
}`,dy=`#include <common>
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
}`,hy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,fy=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:F_,alphahash_pars_fragment:k_,alphamap_fragment:N_,alphamap_pars_fragment:U_,alphatest_fragment:Q_,alphatest_pars_fragment:O_,aomap_fragment:G_,aomap_pars_fragment:z_,batching_pars_vertex:H_,batching_vertex:V_,begin_vertex:q_,beginnormal_vertex:W_,bsdfs:X_,iridescence_fragment:K_,bumpmap_pars_fragment:J_,clipping_planes_fragment:Y_,clipping_planes_pars_fragment:j_,clipping_planes_pars_vertex:Z_,clipping_planes_vertex:$_,color_fragment:eE,color_pars_fragment:tE,color_pars_vertex:nE,color_vertex:iE,common:sE,defaultnormal_vertex:rE,displacementmap_pars_vertex:aE,displacementmap_vertex:oE,emissivemap_fragment:lE,emissivemap_pars_fragment:cE,colorspace_fragment:dE,colorspace_pars_fragment:hE,envmap_fragment:uE,envmap_common_pars_fragment:fE,envmap_pars_fragment:pE,envmap_pars_vertex:AE,envmap_physical_pars_fragment:wE,envmap_vertex:gE,fog_vertex:mE,fog_pars_vertex:bE,fog_fragment:xE,fog_pars_fragment:_E,gradientmap_pars_fragment:EE,lightmap_pars_fragment:vE,lights_lambert_fragment:yE,lights_lambert_pars_fragment:ME,lights_pars_begin:SE,lights_toon_fragment:IE,lights_toon_pars_fragment:CE,lights_phong_fragment:TE,lights_phong_pars_fragment:BE,lights_physical_fragment:RE,lights_physical_pars_fragment:DE,lights_fragment_begin:LE,lights_fragment_maps:PE,lights_fragment_end:FE,lightprobes_pars_fragment:kE,logdepthbuf_fragment:NE,logdepthbuf_pars_fragment:UE,logdepthbuf_pars_vertex:QE,logdepthbuf_vertex:OE,map_fragment:GE,map_pars_fragment:zE,map_particle_fragment:HE,map_particle_pars_fragment:VE,metalnessmap_fragment:qE,metalnessmap_pars_fragment:WE,morphinstance_vertex:XE,morphcolor_vertex:KE,morphnormal_vertex:JE,morphtarget_pars_vertex:YE,morphtarget_vertex:jE,normal_fragment_begin:ZE,normal_fragment_maps:$E,normal_pars_fragment:ev,normal_pars_vertex:tv,normal_vertex:nv,normalmap_pars_fragment:iv,clearcoat_normal_fragment_begin:sv,clearcoat_normal_fragment_maps:rv,clearcoat_pars_fragment:av,iridescence_pars_fragment:ov,opaque_fragment:lv,packing:cv,premultiplied_alpha_fragment:dv,project_vertex:hv,dithering_fragment:uv,dithering_pars_fragment:fv,roughnessmap_fragment:pv,roughnessmap_pars_fragment:Av,shadowmap_pars_fragment:gv,shadowmap_pars_vertex:mv,shadowmap_vertex:bv,shadowmask_pars_fragment:xv,skinbase_vertex:_v,skinning_pars_vertex:Ev,skinning_vertex:vv,skinnormal_vertex:yv,specularmap_fragment:Mv,specularmap_pars_fragment:Sv,tonemapping_fragment:wv,tonemapping_pars_fragment:Iv,transmission_fragment:Cv,transmission_pars_fragment:Tv,uv_pars_fragment:Bv,uv_pars_vertex:Rv,uv_vertex:Dv,worldpos_vertex:Lv,background_vert:Pv,background_frag:Fv,backgroundCube_vert:kv,backgroundCube_frag:Nv,cube_vert:Uv,cube_frag:Qv,depth_vert:Ov,depth_frag:Gv,distance_vert:zv,distance_frag:Hv,equirect_vert:Vv,equirect_frag:qv,linedashed_vert:Wv,linedashed_frag:Xv,meshbasic_vert:Kv,meshbasic_frag:Jv,meshlambert_vert:Yv,meshlambert_frag:jv,meshmatcap_vert:Zv,meshmatcap_frag:$v,meshnormal_vert:ey,meshnormal_frag:ty,meshphong_vert:ny,meshphong_frag:iy,meshphysical_vert:sy,meshphysical_frag:ry,meshtoon_vert:ay,meshtoon_frag:oy,points_vert:ly,points_frag:cy,shadow_vert:dy,shadow_frag:hy,sprite_vert:uy,sprite_frag:fy},ve={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},fi={basic:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:vn([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:vn([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:vn([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new Le(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:vn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:vn([ve.points,ve.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:vn([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:vn([ve.common,ve.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:vn([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:vn([ve.sprite,ve.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:vn([ve.common,ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:vn([ve.lights,ve.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};fi.physical={uniforms:vn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};const dl={r:0,b:0,g:0},py=new Ye,jA=new et;jA.set(-1,0,0,0,1,0,0,0,1);function Ay(i,e,t,n,s,r){const a=new Le(0);let o=s===!0?0:1,l,c,d=null,h=0,u=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){const E=x.backgroundBlurriness>0;_=e.get(_,E)}return _}function p(x){let _=!1;const E=f(x);E===null?g(a,o):E&&E.isColor&&(g(E,1),_=!0);const y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){const E=f(_);E&&E.isCubeTexture?(c===void 0&&(c=new ie(new ce(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:sa(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,M,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(py.makeRotationFromEuler(_.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(jA),c.material.toneMapped=ot.getTransfer(E.colorSpace)!==Mt,(d!==E||h!==E.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=E,h=E.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new ie(new wt(2,2),new an({name:"BackgroundMaterial",uniforms:sa(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=ot.getTransfer(E.colorSpace)!==Mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,_){x.getRGB(dl,zA(i)),t.buffers.color.setClear(dl.r,dl.g,dl.b,_,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(a,o)},render:p,addToRenderList:m,dispose:A}}function gy(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,a=!1;function o(R,D,k,T,U){let Q=!1;const O=h(R,T,k,D);r!==O&&(r=O,c(r.object)),Q=f(R,T,k,U),Q&&p(R,T,k,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,E(R,D,k,T),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function d(R){return i.deleteVertexArray(R)}function h(R,D,k,T){const U=T.wireframe===!0;let Q=n[D.id];Q===void 0&&(Q={},n[D.id]=Q);const O=R.isInstancedMesh===!0?R.id:0;let $=Q[O];$===void 0&&($={},Q[O]=$);let G=$[k.id];G===void 0&&(G={},$[k.id]=G);let W=G[U];return W===void 0&&(W=u(l()),G[U]=W),W}function u(R){const D=[],k=[],T=[];for(let U=0;U<t;U++)D[U]=0,k[U]=0,T[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:T,object:R,attributes:{},index:null}}function f(R,D,k,T){const U=r.attributes,Q=D.attributes;let O=0;const $=k.getAttributes();for(const G in $)if($[G].location>=0){const q=U[G];let te=Q[G];if(te===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(te=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(te=R.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;O++}return r.attributesNum!==O||r.index!==T}function p(R,D,k,T){const U={},Q=D.attributes;let O=0;const $=k.getAttributes();for(const G in $)if($[G].location>=0){let q=Q[G];q===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(q=R.instanceColor));const te={};te.attribute=q,q&&q.data&&(te.data=q.data),U[G]=te,O++}r.attributes=U,r.attributesNum=O,r.index=T}function m(){const R=r.newAttributes;for(let D=0,k=R.length;D<k;D++)R[D]=0}function g(R){A(R,0)}function A(R,D){const k=r.newAttributes,T=r.enabledAttributes,U=r.attributeDivisors;k[R]=1,T[R]===0&&(i.enableVertexAttribArray(R),T[R]=1),U[R]!==D&&(i.vertexAttribDivisor(R,D),U[R]=D)}function x(){const R=r.newAttributes,D=r.enabledAttributes;for(let k=0,T=D.length;k<T;k++)D[k]!==R[k]&&(i.disableVertexAttribArray(k),D[k]=0)}function _(R,D,k,T,U,Q,O){O===!0?i.vertexAttribIPointer(R,D,k,U,Q):i.vertexAttribPointer(R,D,k,T,U,Q)}function E(R,D,k,T){m();const U=T.attributes,Q=k.getAttributes(),O=D.defaultAttributeValues;for(const $ in Q){const G=Q[$];if(G.location>=0){let W=U[$];if(W===void 0&&($==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),$==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),W!==void 0){const q=W.normalized,te=W.itemSize,xe=e.get(W);if(xe===void 0)continue;const K=xe.buffer,de=xe.type,Me=xe.bytesPerElement,Te=de===i.INT||de===i.UNSIGNED_INT||W.gpuType===Fh;if(W.isInterleavedBufferAttribute){const he=W.data,Oe=he.isInterleavedBuffer===!0?he.stride:he.itemSize,At=W.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Fe=0;Fe<G.locationSize;Fe++)A(G.location+Fe,he.meshPerAttribute);R.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Fe=0;Fe<G.locationSize;Fe++)g(G.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,K);for(let Fe=0;Fe<G.locationSize;Fe++)_(G.location+Fe,te/G.locationSize,de,q,Oe*Me,(At+te/G.locationSize*Fe)*Me,Te)}else{if(W.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)A(G.location+he,W.meshPerAttribute);R.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let he=0;he<G.locationSize;he++)g(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,K);for(let he=0;he<G.locationSize;he++)_(G.location+he,te/G.locationSize,de,q,te*Me,te/G.locationSize*he*Me,Te)}}else if(O!==void 0){const q=O[$];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}x()}function y(){C();for(const R in n){const D=n[R];for(const k in D){const T=D[k];for(const U in T){const Q=T[U];for(const O in Q)d(Q[O].object),delete Q[O];delete T[U]}}delete n[R]}}function M(R){if(n[R.id]===void 0)return;const D=n[R.id];for(const k in D){const T=D[k];for(const U in T){const Q=T[U];for(const O in Q)d(Q[O].object),delete Q[O];delete T[U]}}delete n[R.id]}function b(R){for(const D in n){const k=n[D];for(const T in k){const U=k[T];if(U[R.id]===void 0)continue;const Q=U[R.id];for(const O in Q)d(Q[O].object),delete Q[O];delete U[R.id]}}}function v(R){for(const D in n){const k=n[D],T=R.isInstancedMesh===!0?R.id:0,U=k[T];if(U!==void 0){for(const Q in U){const O=U[Q];for(const $ in O)d(O[$].object),delete O[$];delete U[Q]}delete k[T],Object.keys(k).length===0&&delete n[D]}}}function C(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfObject:v,releaseStatesOfProgram:b,initAttributes:m,enableAttribute:g,disableUnusedAttributes:x}}function my(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),t.update(c,n,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function by(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==rn&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){const v=b===Pt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==je&&b!==Kt&&!v&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(ke("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&ke("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&ke("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:A,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:E,maxSamples:y,samples:M}}function xy(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Fi,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,f){const p=h.clippingPlanes,m=h.clipIntersection,g=h.clipShadows,A=i.get(h);if(!s||p===null||p.length===0||r&&!g)r?d(null):c();else{const x=r?0:n,_=x*4;let E=A.clippingState||null;l.value=E,E=d(p,u,_,f);for(let y=0;y!==_;++y)E[y]=t[y];A.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,u,f,p){const m=h!==null?h.length:0;let g=null;if(m!==0){if(g=l.value,p!==!0||g===null){const A=f+m*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<A)&&(g=new Float32Array(A));for(let _=0,E=f;_!==m;++_,E+=4)a.copy(h[_]).applyMatrix4(x,o),a.normal.toArray(g,E),g[E+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,g}}class tu extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new QA(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ce(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:sa(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Fn});r.uniforms.tEquirect.value=t;const a=new ie(s,r),o=t.minFilter;return t.minFilter===Qn&&(t.minFilter=Rt),new th(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const Df=256,_y=3,Ey=20,ZA=256,$A=16,vy=3,yy=new L,My=new Le;class Ao{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new th(1,10,null),this._boxMesh=new ie(new ce(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=yy}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);const h=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(My));const g=new th(n,s,d);return g.position.copy(o),g.update(l,e),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=p,e.background=m,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Df,wA(e))}_fromTexture(e,t){e.mapping===er||e.mapping===Za?this._setSize(e.image.length===0?Df:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=Lf(e,!1,!1),n=Math.log2(e)-_y;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Lf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===er||e.mapping===Za?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ff()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Sy(),this._integrationMaterial=wy());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$A);for(let a=0;a<=n;a++){const o=Ao.lodToRoughness(a,n);if(a>n-vy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(ZA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Iy());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function Lf(i,e,t){return new tu(i,{minFilter:Qn,generateMipmaps:e,type:Pt,colorSpace:In,depthBuffer:t})}function So(i,e,t){return new an({name:i,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Sn,blending:Fn,depthTest:!1,depthWrite:!1})}function Sy(){return So("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ZA}u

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
	`)}function wy(){return So("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$A}},`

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
	`)}function Iy(){return So("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function Pf(){return So("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ff(){return So("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Cy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Cc||f===Tc)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const m=new tu(p.height);return m.fromEquirectangularTexture(i,u),e.set(u,m),u.addEventListener("dispose",c),o(m.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===Cc||f===Tc,m=f===er||f===Za;if(p||m){let g=t.get(u);const A=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==A)return n===null&&(n=new Ao(i)),g=p?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{const x=u.image;return p&&x&&x.height>0||m&&x&&l(x)?(n===null&&(n=new Ao(i)),g=p?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",d),g.texture):null}}}return u}function o(u,f){return f===Cc?u.mapping=er:f===Tc&&(u.mapping=Za),u}function l(u){let f=0;const p=6;for(let m=0;m<p;m++)u[m]!==void 0&&f++;return f===p}function c(u){const f=u.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Ty(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&qr("WebGLRenderer: "+n+" extension not supported."),s}}}function By(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,m){return s[m.id]!==void 0||(m.addEventListener("dispose",o),s[m.id]=new WeakRef(m),a.register(m,m.id,m),t.memory.geometries++),m}function d(p){const m=p.attributes;for(const g in m)e.update(m[g],i.ARRAY_BUFFER)}function h(p){const m=p.index,g=p.attributes.position;let A=0;if(g===void 0)return;const x=m!==null?m.array.length:g.array.length/3-1,_=g.count>=65535?DA:RA,E=new _(Math.ceil(x/3)*6,1),y=E.array;if(m!==null){const b=m.array;A=m.version;for(let v=0,C=0;v<x;v+=3){const I=b[v+0],R=b[v+1],D=b[v+2];y[C++]=I,y[C++]=R,y[C++]=R,y[C++]=D,y[C++]=D,y[C++]=I}}else{A=g.version;for(let b=0,v=0;b<x;b+=3){const C=b+0,I=b+1,R=b+2;y[v++]=C,y[v++]=I,y[v++]=I,y[v++]=R,y[v++]=R,y[v++]=C}}E.version=A;const M=r.get(p);M&&e.remove(M),r.set(p,E)}function u(p){const m=r.get(p);if(m){const g=p.index;g!==null&&m.version<g.version&&h(p)}else h(p);return r.get(p)}function f(){for(const p in s){const m=s[p].deref();m!==void 0&&l(m)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function Ry(i,e,t){let n;function s(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*a),t.update(u,n,1)}function c(h,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,h*a,f),t.update(u,n,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Dy(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ly(i,e,t){const n=new WeakMap,s=new Ft;function r(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(o);if(u===void 0||u.count!==h){let C=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",C)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],A=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let _=0;f===!0&&(_=1),p===!0&&(_=2),m===!0&&(_=3);let E=o.attributes.position.count*_,y=1;E>e.maxTextureSize&&(y=Math.ceil(E/e.maxTextureSize),E=e.maxTextureSize);const M=new Float32Array(E*y*4*h),b=new IA(M,E,y,h);b.type=Kt,b.needsUpdate=!0;const v=_*4;for(let I=0;I<h;I++){const R=g[I],D=A[I],k=x[I],T=E*y*4*I;for(let U=0;U<R.count;U++){const Q=U*v;f===!0&&(s.fromBufferAttribute(R,U),M[T+Q+0]=s.x,M[T+Q+1]=s.y,M[T+Q+2]=s.z,M[T+Q+3]=0),p===!0&&(s.fromBufferAttribute(D,U),M[T+Q+4]=s.x,M[T+Q+5]=s.y,M[T+Q+6]=s.z,M[T+Q+7]=0),m===!0&&(s.fromBufferAttribute(k,U),M[T+Q+8]=s.x,M[T+Q+9]=s.y,M[T+Q+10]=s.z,M[T+Q+11]=k.itemSize===4?s.w:1)}}u={count:h,texture:b,size:new Ce(E,y)},n.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let m=0;m<c.length;m++)f+=c[m];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Py(i,e,t,n,s){let r=new WeakMap;function a(c){const d=s.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==d&&(e.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:a,dispose:o}}const Fy={[Ch]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Bh]:"CINEON_TONE_MAPPING",[Eo]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Lh]:"NEUTRAL_TONE_MAPPING",[Rh]:"CUSTOM_TONE_MAPPING"};function ky(i,e,t,n,s,r){const a=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const d=new Ht;d.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new bt([0,2,0,0,2,0],2));const h=new HA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ie(d,h),f=new uc(-1,1,1,-1,0,1);let p=null,m=null,g=!1,A,x=null,_=[],E=!1;this.setSize=function(y,M){a.setSize(y,M),o!==null&&o.setSize(y,M),l!==null&&l.setSize(y,M);for(let b=0;b<_.length;b++){const v=_[b];v.setSize&&v.setSize(y,M)}},this.setEffects=function(y){_=y,E=_.length>0&&_[0].isRenderPass===!0;const M=a.width,b=a.height;_.length>0&&o===null&&(o=new bn(M,b,{type:Pt,depthBuffer:!1,stencilBuffer:!1}),l=new bn(M,b,{type:Pt,depthBuffer:!1,stencilBuffer:!1}));const v=s===!0&&_.some(C=>C.needsDepthTexture===!0);v!==(a.depthTexture!==null)&&(v===!0&&c===null&&(c=new sr(M,b),r===!0&&(c.format=Ui,c.type=nr)),a.dispose(),a.depthTexture=v?c:null,a.resolveDepthBuffer=v,a.storeMultisampledDepthBuffer=v);for(let C=0;C<_.length;C++){const I=_[C];I.setSize&&I.setSize(M,b),v&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(y,M){if(g||y.toneMapping===Hi&&_.length===0)return!1;if(x=M,M!==null){const b=M.width,v=M.height;(a.width!==b||a.height!==v)&&this.setSize(b,v)}return E===!1&&y.setRenderTarget(a),A=y.toneMapping,y.toneMapping=Hi,!0},this.hasRenderPass=function(){return E},this.end=function(y,M){y.toneMapping=A,g=!0;let b=a,v=o;for(let C=0;C<_.length;C++){const I=_[C];I.enabled!==!1&&(I.render(y,v,b,M),I.needsSwap!==!1&&(b=v,v=v===o?l:o))}if(p!==y.outputColorSpace||m!==y.toneMapping){p=y.outputColorSpace,m=y.toneMapping,h.defines={},ot.getTransfer(p)===Mt&&(h.defines.SRGB_TRANSFER="");const C=Fy[m];C&&(h.defines[C]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=b.texture,y.setRenderTarget(x),y.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),h.dispose()}}const eg=new Yt,tg=new sr(1,1),ng=new OA(1),ig=new IA,sg=new CA,rg=new QA,kf=[],Nf=[],Uf=new Float32Array(16),Qf=new Float32Array(9),Of=new Float32Array(4);function ua(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fc(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Ny(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Uy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function Qy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function Oy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function Gy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),Zt(t,n)}}function zy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Qf.set(n),i.uniformMatrix3fv(this.addr,!1,Qf),Zt(t,n)}}function Hy(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if(jt(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),Zt(t,n)}}function Vy(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function qy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function Wy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function Xy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function Ky(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function Yy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function jy(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function pc(i){return i.version===0&&(i.compareFunction=yA,i.needsUpdate=!0),i}function Zy(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(tg):r=eg,t.setTexture2D(e||r,s)}function $y(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sg,s)}function eM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(ng):r=rg,t.setTextureCube(e||r,s)}function tM(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ig,s)}function nM(i){switch(i){case 5126:return Ny;case 35664:return Uy;case 35665:return Qy;case 35666:return Oy;case 35674:return Gy;case 35675:return zy;case 35676:return Hy;case 5124:case 35670:return Vy;case 35667:case 35671:return qy;case 35668:case 35672:return Wy;case 35669:case 35673:return Xy;case 5125:return Ky;case 36294:return Jy;case 36295:return Yy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Zy;case 35679:case 36299:case 36307:return $y;case 35680:case 36300:case 36308:case 36293:return eM;case 36289:case 36303:case 36311:case 36292:return tM}}function iM(i,e){i.uniform1fv(this.addr,e)}function sM(i,e){const t=ua(e,this.size,2);i.uniform2fv(this.addr,t)}function rM(i,e){const t=ua(e,this.size,3);i.uniform3fv(this.addr,t)}function aM(i,e){const t=ua(e,this.size,4);i.uniform4fv(this.addr,t)}function oM(i,e){const t=ua(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function lM(i,e){const t=ua(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function cM(i,e){const t=ua(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function dM(i,e){i.uniform1iv(this.addr,e)}function hM(i,e){i.uniform2iv(this.addr,e)}function uM(i,e){i.uniform3iv(this.addr,e)}function fM(i,e){i.uniform4iv(this.addr,e)}function pM(i,e){i.uniform1uiv(this.addr,e)}function AM(i,e){i.uniform2uiv(this.addr,e)}function gM(i,e){i.uniform3uiv(this.addr,e)}function mM(i,e){i.uniform4uiv(this.addr,e)}function bM(i,e,t){const n=this.cache,s=e.length,r=fc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(tg):a=eg;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function xM(i,e,t){const n=this.cache,s=e.length,r=fc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||sg,r[a])}function _M(i,e,t){const n=this.cache,s=e.length,r=fc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(ng):a=rg;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function EM(i,e,t){const n=this.cache,s=e.length,r=fc(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ig,r[a])}function vM(i){switch(i){case 5126:return iM;case 35664:return sM;case 35665:return rM;case 35666:return aM;case 35674:return oM;case 35675:return lM;case 35676:return cM;case 5124:case 35670:return dM;case 35667:case 35671:return hM;case 35668:case 35672:return uM;case 35669:case 35673:return fM;case 5125:return pM;case 36294:return AM;case 36295:return gM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return _M;case 36289:case 36303:case 36311:case 36292:return EM}}class yM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=nM(t.type)}}class MM{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vM(t.type)}}class SM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function Gf(i,e){i.seq.push(e),i.map[e.id]=e}function wM(i,e,t){const n=i.name,s=n.length;for(sd.lastIndex=0;;){const r=sd.exec(n),a=sd.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Gf(t,c===void 0?new yM(o,i,e):new MM(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new SM(o),Gf(t,h)),t=h}}}class yl{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);wM(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function zf(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const IM=37297;let CM=0;function TM(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Hf=new et;function BM(i){ot._getMatrix(Hf,ot.workingColorSpace,i);const e=`mat3( ${Hf.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Hl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return ke("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vf(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+TM(i.getShaderSource(e),o)}else return r}function RM(i,e){const t=BM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const DM={[Ch]:"Linear",[Th]:"Reinhard",[Bh]:"Cineon",[Eo]:"ACESFilmic",[Dh]:"AgX",[Lh]:"Neutral",[Rh]:"Custom"};function LM(i,e){const t=DM[e];return t===void 0?(ke("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hl=new L;function PM(){ot.getLuminanceCoefficients(hl);const i=hl.x.toFixed(4),e=hl.y.toFixed(4),t=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function FM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function kM(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function NM(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qa(i){return i!==""}function qf(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(UM,QM)}function QM(i,e){const t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}const OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace(OM,GM)}function GM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zM={[xl]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function HM(i){return zM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const VM={[Za]:"ENVMAP_MODE_REFRACTION"};function qM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const WM={[pA]:"ENVMAP_BLENDING_MULTIPLY",[Rb]:"ENVMAP_BLENDING_MIX",[Db]:"ENVMAP_BLENDING_ADD"};function XM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":WM[i.combine]||"ENVMAP_BLENDING_NONE"}function KM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=HM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=qM(t),h=XM(t),u=FM(t),f=kM(r),p=s.createProgram();let m,g,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qa).join(`
`),g.length>0&&(g+=`
`)):(m=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),g=[Kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hi?"#define TONE_MAPPING":"",t.toneMapping!==Hi?rt.tonemapping_pars_fragment:"",t.toneMapping!==Hi?LM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,RM("linearToOutputTexel",t.outputColorSpace),PM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),a=ih(a),a=qf(a,t),a=Wf(a,t),o=ih(o),o=qf(o,t),o=Wf(o,t),a=Xf(a),o=Xf(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===Qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=A+m+a,_=A+g+o,E=zf(s,s.VERTEX_SHADER,x),y=zf(s,s.FRAGMENT_SHADER,_);s.attachShader(p,E),s.attachShader(p,y),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(I){if(i.debug.checkShaderErrors){const R=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(E)||"",k=s.getShaderInfoLog(y)||"",T=R.trim(),U=D.trim(),Q=k.trim();let O=!0,$=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,E,y);else{const G=Vf(s,E,"vertex"),W=Vf(s,y,"fragment");Xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+T+`
`+G+`
`+W)}else T!==""?ke("WebGLProgram: Program Info Log:",T):(U===""||Q==="")&&($=!1);$&&(I.diagnostics={runnable:O,programLog:T,vertexShader:{log:U,prefix:m},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(E),s.deleteShader(y),b=new yl(s,p),v=NM(s,p)}let b;this.getUniforms=function(){return b===void 0&&M(this),b};let v;this.getAttributes=function(){return v===void 0&&M(this),v};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,IM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=CM++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=E,this.fragmentShader=y,this}let JM=0;class YM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new jM(e),t.set(e,n)),n}}class jM{constructor(e){this.id=JM++,this.code=e,this.usedTimes=0}}function ZM(i){return i===Xn||i===io||i===so}function $M(i,e,t,n,s,r){const a=new Wh,o=new YM,l=new Set,c=[],d=new Map,h=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,v,C,I,R,D){const k=I.fog,T=R.geometry,U=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,Q=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,O=e.get(b.envMap||U,Q),$=u[b.type];let G=n.precision;b.precision!==null&&(G=n.getMaxPrecision(b.precision),G!==b.precision&&ke("WebGLProgram.getParameters:",b.precision,"not supported, using",G,"instead."));const W=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,q=W!==void 0?W.length:0;let te=0;T.morphAttributes.position!==void 0&&(te=1),T.morphAttributes.normal!==void 0&&(te=2),T.morphAttributes.color!==void 0&&(te=3);let xe,K,de,Me;if($){const Ee=fi[$];xe=Ee.vertexShader,K=Ee.fragmentShader}else{xe=b.vertexShader,K=b.fragmentShader;const Ee=o.getVertexShaderStage(b),It=o.getFragmentShaderStage(b);o.update(b,Ee,It),de=Ee.id,Me=It.id}const Te=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),Oe=R.isInstancedMesh===!0,At=R.isBatchedMesh===!0,Fe=!!b.map,tt=!!b.matcap,dt=!!O,Ke=dt&&O.isPMREMTexture===!0,Ut=!!b.aoMap,J=!!b.lightMap,_e=!!b.bumpMap&&b.wireframe===!1,Ie=!!b.normalMap,ye=!!b.displacementMap,Je=!!b.emissiveMap,it=!!b.metalnessMap,Se=!!b.roughnessMap,_t=b.anisotropy>0,N=b.clearcoat>0,ut=b.diffuseRoughness>0,at=b.dispersion>0,Bt=b.retroreflectivity>0,pe=b.iridescence>0,kt=b.sheen>0,Ne=b.transmission>0,He=_t&&!!b.anisotropyMap,B=N&&!!b.clearcoatMap,S=N&&!!b.clearcoatNormalMap,z=N&&!!b.clearcoatRoughnessMap,se=ut&&!!b.diffuseRoughnessMap,ne=pe&&!!b.iridescenceMap,oe=pe&&!!b.iridescenceThicknessMap,fe=kt&&!!b.sheenColorMap,Y=kt&&!!b.sheenRoughnessMap,Z=!!b.specularMap,le=!!b.specularColorMap,P=!!b.specularIntensityMap,ee=Ne&&!!b.transmissionMap,j=Ne&&!!b.thicknessMap,ge=!!b.gradientMap,ue=!!b.alphaMap,Ae=b.alphaTest>0,Ue=!!b.alphaHash,st=!!b.extensions;let ae=Hi;b.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(ae=i.toneMapping);const Ge=Ke?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,nt={shaderID:$,shaderType:b.type,shaderName:b.name,vertexShader:xe,fragmentShader:K,defines:b.defines,customVertexShaderID:de,customFragmentShaderID:Me,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:G,batching:At,batchingColor:At&&R._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&R.instanceColor!==null,instancingMorph:Oe&&R.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:Fe,matcap:tt,envMap:dt,envMapMode:dt&&O.mapping,envMapPMREM:Ke,envMapMaxLod:Ke?Ge.length-1:null,envMapSize:Ke?Ge[0].width:null,aoMap:Ut,lightMap:J,bumpMap:_e,normalMap:Ie,displacementMap:ye,emissiveMap:Je,normalMapObjectSpace:Ie&&b.normalMapType===Qb,normalMapTangentSpace:Ie&&b.normalMapType===zl,packedNormalMap:Ie&&b.normalMapType===zl&&ZM(b.normalMap.format),metalnessMap:it,roughnessMap:Se,anisotropy:_t,anisotropyMap:He,clearcoat:N,clearcoatMap:B,clearcoatNormalMap:S,clearcoatRoughnessMap:z,diffuseRoughness:ut,diffuseRoughnessMap:se,dispersion:at,retroreflection:Bt,iridescence:pe,iridescenceMap:ne,iridescenceThicknessMap:oe,sheen:kt,sheenColorMap:fe,sheenRoughnessMap:Y,specularMap:Z,specularColorMap:le,specularIntensityMap:P,transmission:Ne,transmissionMap:ee,thicknessMap:j,gradientMap:ge,opaque:b.transparent===!1&&b.blending===Ga&&b.alphaToCoverage===!1,alphaMap:ue,alphaTest:Ae,alphaHash:Ue,combine:b.combine,mapUv:Fe&&f(b.map.channel),aoMapUv:Ut&&f(b.aoMap.channel),lightMapUv:J&&f(b.lightMap.channel),bumpMapUv:_e&&f(b.bumpMap.channel),normalMapUv:Ie&&f(b.normalMap.channel),displacementMapUv:ye&&f(b.displacementMap.channel),emissiveMapUv:Je&&f(b.emissiveMap.channel),metalnessMapUv:it&&f(b.metalnessMap.channel),roughnessMapUv:Se&&f(b.roughnessMap.channel),anisotropyMapUv:He&&f(b.anisotropyMap.channel),clearcoatMapUv:B&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(b.sheenRoughnessMap.channel),specularMapUv:Z&&f(b.specularMap.channel),specularColorMapUv:le&&f(b.specularColorMap.channel),specularIntensityMapUv:P&&f(b.specularIntensityMap.channel),transmissionMapUv:ee&&f(b.transmissionMap.channel),thicknessMapUv:j&&f(b.thicknessMap.channel),alphaMapUv:ue&&f(b.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(Ie||_t),vertexNormals:!!T.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!T.attributes.uv&&(Fe||ue),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||T.attributes.normal===void 0&&Ie===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:he,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:D.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ae,decodeVideoTexture:Fe&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:Je&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===zt,flipSided:b.side===Sn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:st&&b.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&b.extensions.multiDraw===!0||At)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function m(b){const v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)v.push(C),v.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(g(v,b),A(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function g(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapPMREM),b.push(v.envMapMaxLod),b.push(v.envMapSize),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.diffuseRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.numSunLights),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numSunLightShadows),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.numLightProbeGrids),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function A(b,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function x(b){const v=u[b.type];let C;if(v){const I=fi[v];C=Oi.clone(I.uniforms)}else C=b.uniforms;return C}function _(b,v){let C=d.get(v);return C!==void 0?++C.usedTimes:(C=new KM(i,v,b,s),c.push(C),d.set(v,C)),C}function E(b){if(--b.usedTimes===0){const v=c.indexOf(b);c[v]=c[c.length-1],c.pop(),d.delete(b.cacheKey),b.destroy()}}function y(b){o.remove(b)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:x,acquireProgram:_,releaseProgram:E,releaseShaderCache:y,programs:c,dispose:M}}function eS(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function tS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yf(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,m,g,A){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:m,renderOrder:u.renderOrder,z:g,group:A},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=p,x.materialVariant=a(u),x.groupOrder=m,x.renderOrder=u.renderOrder,x.z=g,x.group=A),e++,x}function l(u,f,p,m,g,A,x){x.reversedDepth===!0&&(g=-g);const _=o(u,f,p,m,g,A);p.transmission>0?n.push(_):p.transparent===!0?s.push(_):t.push(_)}function c(u,f,p,m,g,A){const x=o(u,f,p,m,g,A);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function d(u,f){t.length>1&&t.sort(u||tS),n.length>1&&n.sort(f||Jf),s.length>1&&s.sort(f||Jf)}function h(){for(let u=e,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function nS(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Yf,i.set(n,[a])):s>=r.length?(a=new Yf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function iS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new Le};break;case"SpotLight":t={position:new L,direction:new L,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function sS(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let rS=0;function aS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oS(i){const e=new iS,t=sS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const s=new L,r=new Ye,a=new Ye;function o(c){let d=0,h=0,u=0;for(let D=0;D<9;D++)n.probe[D].set(0,0,0);let f=0,p=0,m=0,g=0,A=0,x=0,_=0,E=0,y=0,M=0,b=0,v=0,C=0,I=0;c.sort(aS);for(let D=0,k=c.length;D<k;D++){const T=c[D],U=T.color,Q=T.intensity,O=T.distance;let $=null;if(T.shadow&&T.shadow.map&&(T.shadow.map.texture.format===Xn?$=T.shadow.map.texture:$=T.shadow.map.depthTexture||T.shadow.map.texture),T.isAmbientLight)d+=U.r*Q,h+=U.g*Q,u+=U.b*Q;else if(T.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(T.sh.coefficients[G],Q);I++}else if(T.isSunLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const W=T.shadow,q=t.get(T);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[p]=q,n.sunShadowMap[p]=$;const te=W.getViewportCount();for(let xe=0;xe<te;xe++)n.sunShadowMatrix[m+xe]=W.getMatrix(xe),n.sunShadowCascade[m+xe]=W._cascadeData[xe];m+=te,p++}n.sun[f]=G,f++}else if(T.isDirectionalLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const W=T.shadow,q=t.get(T);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.directionalShadow[g]=q,n.directionalShadowMap[g]=$,n.directionalShadowMatrix[g]=T.shadow.matrix,y++}n.directional[g]=G,g++}else if(T.isSpotLight){const G=e.get(T);G.position.setFromMatrixPosition(T.matrixWorld),G.color.copy(U).multiplyScalar(Q),G.distance=O,G.coneCos=Math.cos(T.angle),G.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),G.decay=T.decay,n.spot[x]=G;const W=T.shadow;if(T.map&&(n.spotLightMap[v]=T.map,v++,W.updateMatrices(T),T.castShadow&&C++),n.spotLightMatrix[x]=W.matrix,T.castShadow){const q=t.get(T);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,n.spotShadow[x]=q,n.spotShadowMap[x]=$,b++}x++}else if(T.isRectAreaLight){const G=e.get(T);G.color.copy(U).multiplyScalar(Q),G.halfWidth.set(T.width*.5,0,0),G.halfHeight.set(0,T.height*.5,0),n.rectArea[_]=G,_++}else if(T.isPointLight){const G=e.get(T);if(G.color.copy(T.color).multiplyScalar(T.intensity),G.distance=T.distance,G.decay=T.decay,T.castShadow){const W=T.shadow,q=t.get(T);q.shadowIntensity=W.intensity,q.shadowBias=W.bias,q.shadowNormalBias=W.normalBias,q.shadowRadius=W.radius,q.shadowMapSize=W.mapSize,q.shadowCameraNear=W.camera.near,q.shadowCameraFar=W.camera.far,n.pointShadow[A]=q,n.pointShadowMap[A]=$,n.pointShadowMatrix[A]=T.shadow.matrix,M++}n.point[A]=G,A++}else if(T.isHemisphereLight){const G=e.get(T);G.skyColor.copy(T.color).multiplyScalar(Q),G.groundColor.copy(T.groundColor).multiplyScalar(Q),n.hemi[E]=G,E++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ve.LTC_FLOAT_1,n.rectAreaLTC2=ve.LTC_FLOAT_2):(n.rectAreaLTC1=ve.LTC_HALF_1,n.rectAreaLTC2=ve.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==A||R.spotLength!==x||R.rectAreaLength!==_||R.hemiLength!==E||R.numSunShadows!==p||R.numDirectionalShadows!==y||R.numPointShadows!==M||R.numSpotShadows!==b||R.numSpotMaps!==v||R.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=_,n.point.length=A,n.hemi.length=E,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+v-C,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=I,R.sunLength=f,R.directionalLength=g,R.pointLength=A,R.spotLength=x,R.rectAreaLength=_,R.hemiLength=E,R.numSunShadows=p,R.numDirectionalShadows=y,R.numPointShadows=M,R.numSpotShadows=b,R.numSpotMaps=v,R.numLightProbes=I,n.version=rS++)}function l(c,d){let h=0,u=0,f=0,p=0,m=0,g=0;const A=d.matrixWorldInverse;for(let x=0,_=c.length;x<_;x++){const E=c[x];if(E.isSunLight){const y=n.sun[h];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(A),h++}else if(E.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(A),u++}else if(E.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(A),y.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(A),p++}else if(E.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(A),a.identity(),r.copy(E.matrixWorld),r.premultiply(A),a.extractRotation(r),y.halfWidth.set(E.width*.5,0,0),y.halfHeight.set(0,E.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(E.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(E.matrixWorld),y.position.applyMatrix4(A),f++}else if(E.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(E.matrixWorld),y.direction.transformDirection(A),g++}}}return{setup:o,setupView:l,state:n}}function jf(i){const e=new oS(i),t=[],n=[],s=[];function r(h){d.camera=h,t.length=0,n.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){n.push(h)}function l(){e.setup(t),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){e.setupView(t,h)}const d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function lS(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new jf(i),e.set(s,[o])):r>=a.length?(o=new jf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const cS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dS=`uniform sampler2D shadow_pass;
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
}`,hS=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],uS=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Zf=new Ye,Ca=new L,rd=new L;function fS(i,e,t){let n=new ia;const s=new Ce,r=new Ce,a=new Ft,o=new Xx,l=new Kx,c={},d=t.maxTextureSize,h={[ms]:Sn,[Sn]:ms,[zt]:zt},u=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:cS,fragmentShader:dS}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new Ht;p.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new ie(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xl;let A=this.type;this.render=function(M,b,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===lA&&(ke("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xl);const C=i.getRenderTarget(),I=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Fn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=A!==this.type;k&&b.traverse(function(T){T.material&&(Array.isArray(T.material)?T.material.forEach(U=>U.needsUpdate=!0):T.material.needsUpdate=!0)});for(let T=0,U=M.length;T<U;T++){const Q=M[T],O=Q.shadow;if(O===void 0){ke("WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const $=O.getFrameExtents();s.multiply($),r.copy(O.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/$.x),s.x=r.x*$.x,O.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/$.y),s.y=r.y*$.y,O.mapSize.y=r.y));const G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||k===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===ka){if(Q.isPointLight){ke("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new bn(s.x,s.y,{format:Xn,type:Pt,minFilter:Rt,magFilter:Rt,generateMipmaps:!1}),O.map.texture.name=Q.name+".shadowMap",O.map.depthTexture=new sr(s.x,s.y,Kt),O.map.depthTexture.name=Q.name+".shadowMapDepth",O.map.depthTexture.format=bs,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ot,O.map.depthTexture.magFilter=Ot}else Q.isPointLight?(O.map=new tu(s.x),O.map.depthTexture=new OA(s.x,_i)):(O.map=new bn(s.x,s.y),O.map.depthTexture=new sr(s.x,s.y,_i)),O.map.depthTexture.name=Q.name+".shadowMap",O.map.depthTexture.format=bs,this.type===xl?(O.map.depthTexture.compareFunction=G?vA:EA,O.map.depthTexture.minFilter=Rt,O.map.depthTexture.magFilter=Rt):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Ot,O.map.depthTexture.magFilter=Ot);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);const W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();Q.isPointLight!==!0&&O.updateMatrices(Q,v);const q=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:v.layers;for(let te=0;te<W;te++){const xe=O.getCamera(te);if(Q.isPointLight){const K=O.camera,de=O.matrix,Me=Q.distance||K.far;Me!==K.far&&(K.far=Me,K.updateProjectionMatrix()),Ca.setFromMatrixPosition(Q.matrixWorld),K.position.copy(Ca),rd.copy(K.position),rd.add(hS[te]),K.up.copy(uS[te]),K.lookAt(rd),K.updateMatrixWorld(),de.makeTranslation(-Ca.x,-Ca.y,-Ca.z),Zf.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Zf,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,te),i.clear();else{te===0&&(i.setRenderTarget(O.map),i.clear());const K=O.getViewport(te);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),D.viewport(a)}n=O.getFrustum(te),E(b,v,xe,Q,q,this.type)}O.isPointLightShadow!==!0&&this.type===ka&&x(O,v),O.needsUpdate=!1}A=this.type,g.needsUpdate=!1,i.setRenderTarget(C,I,R)};function x(M,b){const v=e.update(m);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new bn(s.x,s.y,{format:Xn,type:Pt}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(b,null,v,u,m,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(b,null,v,f,m,null)}function _(M,b,v,C){let I=null;const R=v.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)I=R;else if(I=v.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){const D=I.uuid,k=b.uuid;let T=c[D];T===void 0&&(T={},c[D]=T);let U=T[k];U===void 0&&(U=I.clone(),T[k]=U,b.addEventListener("dispose",y)),I=U}if(I.visible=b.visible,I.wireframe=b.wireframe,C===ka?I.side=b.shadowSide!==null?b.shadowSide:b.side:I.side=b.shadowSide!==null?b.shadowSide:h[b.side],I.alphaMap=b.alphaMap,I.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,I.map=b.map,I.clipShadows=b.clipShadows,I.clippingPlanes=b.clippingPlanes,I.clipIntersection=b.clipIntersection,I.displacementMap=b.displacementMap,I.displacementScale=b.displacementScale,I.displacementBias=b.displacementBias,I.wireframeLinewidth=b.wireframeLinewidth,I.linewidth=b.linewidth,v.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const D=i.properties.get(I);D.light=v}return I}function E(M,b,v,C,I,R){if(M.visible===!1)return;if(M.layers.test(I)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&R===ka)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,M.matrixWorld);const T=e.update(M),U=M.material;if(Array.isArray(U)){const Q=T.groups;for(let O=0,$=Q.length;O<$;O++){const G=Q[O],W=U[G.materialIndex];if(W&&W.visible){const q=_(M,W,C,R);M.onBeforeShadow(i,M,b,v,T,q,G),i.renderBufferDirect(v,null,T,q,M,G),M.onAfterShadow(i,M,b,v,T,q,G)}}}else if(U.visible){const Q=_(M,U,C,R);M.onBeforeShadow(i,M,b,v,T,Q,null),i.renderBufferDirect(v,null,T,Q,M,null),M.onAfterShadow(i,M,b,v,T,Q,null)}}const k=M.children;for(let T=0,U=k.length;T<U;T++)E(k[T],b,v,C,I,R)}function y(M){M.target.removeEventListener("dispose",y);for(const v in c){const C=c[v],I=M.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function pS(i,e){function t(){let P=!1;const ee=new Ft;let j=null;const ge=new Ft(0,0,0,0);return{setMask:function(ue){j!==ue&&!P&&(i.colorMask(ue,ue,ue,ue),j=ue)},setLocked:function(ue){P=ue},setClear:function(ue,Ae,Ue,st,ae){ae===!0&&(ue*=st,Ae*=st,Ue*=st),ee.set(ue,Ae,Ue,st),ge.equals(ee)===!1&&(i.clearColor(ue,Ae,Ue,st),ge.copy(ee))},reset:function(){P=!1,j=null,ge.set(-1,0,0,0)}}}function n(){let P=!1,ee=!1,j=null,ge=null,ue=null;return{setReversed:function(Ae){if(ee!==Ae){const Ue=e.get("EXT_clip_control");Ae?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),ee=Ae;const st=ue;ue=null,this.setClear(st)}},getReversed:function(){return ee},setTest:function(Ae){Ae?he(i.DEPTH_TEST):Oe(i.DEPTH_TEST)},setMask:function(Ae){j!==Ae&&!P&&(i.depthMask(Ae),j=Ae)},setFunc:function(Ae){if(ee&&(Ae=Yb[Ae]),ge!==Ae){switch(Ae){case Rd:i.depthFunc(i.NEVER);break;case Dd:i.depthFunc(i.ALWAYS);break;case Ld:i.depthFunc(i.LESS);break;case ja:i.depthFunc(i.LEQUAL);break;case Pd:i.depthFunc(i.EQUAL);break;case Fd:i.depthFunc(i.GEQUAL);break;case kd:i.depthFunc(i.GREATER);break;case Nd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ge=Ae}},setLocked:function(Ae){P=Ae},setClear:function(Ae){ue!==Ae&&(ue=Ae,ee&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){P=!1,j=null,ge=null,ue=null,ee=!1}}}function s(){let P=!1,ee=null,j=null,ge=null,ue=null,Ae=null,Ue=null,st=null,ae=null;return{setTest:function(Ge){P||(Ge?he(i.STENCIL_TEST):Oe(i.STENCIL_TEST))},setMask:function(Ge){ee!==Ge&&!P&&(i.stencilMask(Ge),ee=Ge)},setFunc:function(Ge,nt,Ee){(j!==Ge||ge!==nt||ue!==Ee)&&(i.stencilFunc(Ge,nt,Ee),j=Ge,ge=nt,ue=Ee)},setOp:function(Ge,nt,Ee){(Ae!==Ge||Ue!==nt||st!==Ee)&&(i.stencilOp(Ge,nt,Ee),Ae=Ge,Ue=nt,st=Ee)},setLocked:function(Ge){P=Ge},setClear:function(Ge){ae!==Ge&&(i.clearStencil(Ge),ae=Ge)},reset:function(){P=!1,ee=null,j=null,ge=null,ue=null,Ae=null,Ue=null,st=null,ae=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let d={},h={},u={},f=new WeakMap,p=[],m=null,g=!1,A=null,x=null,_=null,E=null,y=null,M=null,b=null,v=new Le(0,0,0),C=0,I=!1,R=null,D=null,k=null,T=null,U=null;const Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,$=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=$>=1):G.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=$>=2);let W=null,q={};const te=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),K=new Ft().fromArray(te),de=new Ft().fromArray(xe);function Me(P,ee,j,ge){const ue=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(P,Ae),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<j;Ue++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,ge,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(ee+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return Ae}const Te={};Te[i.TEXTURE_2D]=Me(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=Me(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=Me(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=Me(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(ja),_e(!1),Ie(Pu),he(i.CULL_FACE),Ut(Fn);function he(P){d[P]!==!0&&(i.enable(P),d[P]=!0)}function Oe(P){d[P]!==!1&&(i.disable(P),d[P]=!1)}function At(P,ee){return u[P]!==ee?(i.bindFramebuffer(P,ee),u[P]=ee,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ee),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function Fe(P,ee){let j=p,ge=!1;if(P){j=f.get(ee),j===void 0&&(j=[],f.set(ee,j));const ue=P.textures;if(j.length!==ue.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,Ue=ue.length;Ae<Ue;Ae++)j[Ae]=i.COLOR_ATTACHMENT0+Ae;j.length=ue.length,ge=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,ge=!0);ge&&i.drawBuffers(j)}function tt(P){return m!==P?(i.useProgram(P),m=P,!0):!1}const dt={[cs]:i.FUNC_ADD,[mb]:i.FUNC_SUBTRACT,[bb]:i.FUNC_REVERSE_SUBTRACT};dt[xb]=i.MIN,dt[_b]=i.MAX;const Ke={[Bd]:i.ZERO,[Eb]:i.ONE,[vb]:i.SRC_COLOR,[dA]:i.SRC_ALPHA,[wb]:i.SRC_ALPHA_SATURATE,[fA]:i.DST_COLOR,[uA]:i.DST_ALPHA,[yb]:i.ONE_MINUS_SRC_COLOR,[hA]:i.ONE_MINUS_SRC_ALPHA,[Sb]:i.ONE_MINUS_DST_COLOR,[Mb]:i.ONE_MINUS_DST_ALPHA,[Ib]:i.CONSTANT_COLOR,[Cb]:i.ONE_MINUS_CONSTANT_COLOR,[Tb]:i.CONSTANT_ALPHA,[Bb]:i.ONE_MINUS_CONSTANT_ALPHA};function Ut(P,ee,j,ge,ue,Ae,Ue,st,ae,Ge){if(P===Fn){g===!0&&(Oe(i.BLEND),g=!1);return}if(g===!1&&(he(i.BLEND),g=!0),P!==cA){if(P!==A||Ge!==I){if((x!==cs||y!==cs)&&(i.blendEquation(i.FUNC_ADD),x=cs,y=cs),Ge)switch(P){case Ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case Fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ku:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Xe("WebGLState: Invalid blending: ",P);break}else switch(P){case Ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fu:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ku:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",P);break}_=null,E=null,M=null,b=null,v.set(0,0,0),C=0,A=P,I=Ge}return}ue=ue||ee,Ae=Ae||j,Ue=Ue||ge,(ee!==x||ue!==y)&&(i.blendEquationSeparate(dt[ee],dt[ue]),x=ee,y=ue),(j!==_||ge!==E||Ae!==M||Ue!==b)&&(i.blendFuncSeparate(Ke[j],Ke[ge],Ke[Ae],Ke[Ue]),_=j,E=ge,M=Ae,b=Ue),(st.equals(v)===!1||ae!==C)&&(i.blendColor(st.r,st.g,st.b,ae),v.copy(st),C=ae),A=P,I=!1}function J(P,ee){P.side===zt?Oe(i.CULL_FACE):he(i.CULL_FACE);let j=P.side===Sn;ee&&(j=!j),_e(j),P.blending===Ga&&P.transparent===!1?Ut(Fn):Ut(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);const ge=P.stencilWrite;o.setTest(ge),ge&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Je(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):Oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _e(P){R!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),R=P)}function Ie(P){P!==Ab?(he(i.CULL_FACE),P!==D&&(P===Pu?i.cullFace(i.BACK):P===gb?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Oe(i.CULL_FACE),D=P}function ye(P){P!==k&&(O&&i.lineWidth(P),k=P)}function Je(P,ee,j){P?(he(i.POLYGON_OFFSET_FILL),(T!==ee||U!==j)&&(T=ee,U=j,a.getReversed()&&(ee=-ee,j=-j),i.polygonOffset(ee,j))):Oe(i.POLYGON_OFFSET_FILL)}function it(P){P?he(i.SCISSOR_TEST):Oe(i.SCISSOR_TEST)}function Se(P){P===void 0&&(P=i.TEXTURE0+Q-1),W!==P&&(i.activeTexture(P),W=P)}function _t(P,ee,j){j===void 0&&(W===null?j=i.TEXTURE0+Q-1:j=W);let ge=q[j];ge===void 0&&(ge={type:void 0,texture:void 0},q[j]=ge),(ge.type!==P||ge.texture!==ee)&&(W!==j&&(i.activeTexture(j),W=j),i.bindTexture(P,ee||Te[P]),ge.type=P,ge.texture=ee)}function N(){const P=q[W];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ut(){try{i.compressedTexImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function at(){try{i.compressedTexImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Bt(){try{i.texSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function pe(){try{i.texSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function He(){try{i.texStorage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function B(){try{i.texStorage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function S(){try{i.texImage2D(...arguments)}catch(P){Xe("WebGLState:",P)}}function z(){try{i.texImage3D(...arguments)}catch(P){Xe("WebGLState:",P)}}function se(P){return h[P]!==void 0?h[P]:i.getParameter(P)}function ne(P,ee){h[P]!==ee&&(i.pixelStorei(P,ee),h[P]=ee)}function oe(P){K.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function fe(P){de.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),de.copy(P))}function Y(P,ee){let j=c.get(ee);j===void 0&&(j=new WeakMap,c.set(ee,j));let ge=j.get(P);ge===void 0&&(ge=i.getUniformBlockIndex(ee,P.name),i.uniformBlockBinding(ee,ge,ge),j.set(P,ge))}function Z(P,ee,j){const ue=c.get(ee).get(P);l[ue]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,j),l[ue]=j)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},h={},W=null,q={},u={},l={},f=new WeakMap,p=[],m=null,g=!1,A=null,x=null,_=null,E=null,y=null,M=null,b=null,v=new Le(0,0,0),C=0,I=!1,R=null,D=null,k=null,T=null,U=null,K.set(0,0,i.canvas.width,i.canvas.height),de.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Oe,bindFramebuffer:At,drawBuffers:Fe,useProgram:tt,setBlending:Ut,setMaterial:J,setFlipSided:_e,setCullFace:Ie,setLineWidth:ye,setPolygonOffset:Je,setScissorTest:it,activeTexture:Se,bindTexture:_t,unbindTexture:N,compressedTexImage2D:ut,compressedTexImage3D:at,texImage2D:S,texImage3D:z,pixelStorei:ne,getParameter:se,updateUBOMapping:Y,uniformBlockBinding:Z,texStorage2D:He,texStorage3D:B,texSubImage2D:Bt,texSubImage3D:pe,compressedTexSubImage2D:kt,compressedTexSubImage3D:Ne,scissor:oe,viewport:fe,reset:le}}function AS(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,d=new WeakMap,h=new Set;let u;const f=new WeakMap,p=new Set,m=new FinalizationRegistry(B=>p.delete(B));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(B,S){return g?new OffscreenCanvas(B,S):lo("canvas")}function x(B,S,z){let se=1;const ne=He(B);if((ne.width>z||ne.height>z)&&(se=z/Math.max(ne.width,ne.height)),se<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){const oe=Math.floor(se*ne.width),fe=Math.floor(se*ne.height);u===void 0&&(u=A(oe,fe));const Y=S?A(oe,fe):u;return Y.width=oe,Y.height=fe,Y.getContext("2d").drawImage(B,0,0,oe,fe),ke("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+oe+"x"+fe+")."),Y}else return"data"in B&&ke("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),B;return B}function _(B){return B.generateMipmaps}function E(B){i.generateMipmap(B)}function y(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(B,S,z,se,ne,oe=!1){if(B!==null){if(i[B]!==void 0)return i[B];ke("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let fe;se&&(fe=e.get("EXT_texture_norm16"),fe||ke("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=S;if(S===i.RED&&(z===i.FLOAT&&(Y=i.R32F),z===i.HALF_FLOAT&&(Y=i.R16F),z===i.UNSIGNED_BYTE&&(Y=i.R8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.R16_EXT),z===i.SHORT&&fe&&(Y=fe.R16_SNORM_EXT)),S===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.R8UI),z===i.UNSIGNED_SHORT&&(Y=i.R16UI),z===i.UNSIGNED_INT&&(Y=i.R32UI),z===i.BYTE&&(Y=i.R8I),z===i.SHORT&&(Y=i.R16I),z===i.INT&&(Y=i.R32I)),S===i.RG&&(z===i.FLOAT&&(Y=i.RG32F),z===i.HALF_FLOAT&&(Y=i.RG16F),z===i.UNSIGNED_BYTE&&(Y=i.RG8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RG16_EXT),z===i.SHORT&&fe&&(Y=fe.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),z===i.UNSIGNED_INT&&(Y=i.RG32UI),z===i.BYTE&&(Y=i.RG8I),z===i.SHORT&&(Y=i.RG16I),z===i.INT&&(Y=i.RG32I)),S===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),z===i.UNSIGNED_INT&&(Y=i.RGB32UI),z===i.BYTE&&(Y=i.RGB8I),z===i.SHORT&&(Y=i.RGB16I),z===i.INT&&(Y=i.RGB32I)),S===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),z===i.BYTE&&(Y=i.RGBA8I),z===i.SHORT&&(Y=i.RGBA16I),z===i.INT&&(Y=i.RGBA32I)),S===i.RGB&&(z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGB16_EXT),z===i.SHORT&&fe&&(Y=fe.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),S===i.RGBA){const Z=oe?Hl:ot.getTransfer(ne);z===i.FLOAT&&(Y=i.RGBA32F),z===i.HALF_FLOAT&&(Y=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Y=Z===Mt?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&fe&&(Y=fe.RGBA16_EXT),z===i.SHORT&&fe&&(Y=fe.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function b(B,S){let z;return B?S===null||S===_i||S===nr?z=i.DEPTH24_STENCIL8:S===Kt?z=i.DEPTH32F_STENCIL8:S===tr&&(z=i.DEPTH24_STENCIL8,ke("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===_i||S===nr?z=i.DEPTH_COMPONENT24:S===Kt?z=i.DEPTH_COMPONENT32F:S===tr&&(z=i.DEPTH_COMPONENT16),z}function v(B,S){return _(B)===!0||B.isFramebufferTexture&&B.minFilter!==Ot&&B.minFilter!==Rt?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function C(B){const S=new WeakRef(B);n.get(B).__ref=S,p.add(S),m.register(B,S,S)}function I(B){const S=n.get(B).__ref;S!==void 0&&(p.delete(S),m.unregister(S))}function R(B){k(B.target)}function D(B){T(B.target)}function k(B){B.removeEventListener("dispose",R),I(B),Q(B),B.isVideoTexture&&d.delete(B),B.isHTMLTexture&&h.delete(B)}function T(B){B.removeEventListener("dispose",D),I(B),$(B)}function U(){for(const B of p){const S=B.deref();S!==void 0&&(S.isRenderTarget===!0?T(S):k(S))}p.clear(),h.clear()}function Q(B){const S=n.get(B);if(S.__webglInit===void 0)return;const z=B.source,se=f.get(z);if(se){const ne=se[S.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&O(B),Object.keys(se).length===0&&f.delete(z)}n.remove(B)}function O(B){const S=n.get(B);i.deleteTexture(S.__webglTexture);const z=B.source,se=f.get(z);delete se[S.__cacheKey],a.memory.textures--}function $(B){const S=n.get(B);S.__depthDisposeCallback&&S.__depthDisposeCallback();const z=B.depthTexture;if(z&&z.renderTarget===B&&k(z),B.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(S.__webglFramebuffer[ne]))for(let oe=0;oe<S.__webglFramebuffer[ne].length;oe++)i.deleteFramebuffer(S.__webglFramebuffer[ne][oe]);else i.deleteFramebuffer(S.__webglFramebuffer[ne]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ne])}else{if(Array.isArray(S.__webglFramebuffer))for(let ne=0;ne<S.__webglFramebuffer.length;ne++)i.deleteFramebuffer(S.__webglFramebuffer[ne]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ne=0;ne<S.__webglColorRenderbuffer.length;ne++)S.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ne]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const se=B.textures;for(let ne=0,oe=se.length;ne<oe;ne++){const fe=n.get(se[ne]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(se[ne])}n.remove(B)}let G=0;function W(){G=0}function q(){return G}function te(B){G=B}function xe(){const B=G;return B>=s.maxTextures&&ke("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,B}function K(B){const S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.mipmapsAutoUpdate),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function de(B,S){const z=n.get(B);if(B.isVideoTexture&&kt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&z.__version!==B.version){const se=B.image;if(se===null)ke("WebGLRenderer: Texture marked for update but no image data found.");else if(se.complete===!1)ke("WebGLRenderer: Texture marked for update but image is incomplete");else{J(z,B,S);return}}else B.isExternalTexture&&(z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+S)}function Me(B,S){const z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&z.__version!==B.version){J(z,B,S);return}else B.isExternalTexture&&(z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+S)}function Te(B,S){const z=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&z.__version!==B.version){J(z,B,S);return}t.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+S)}function he(B,S){const z=n.get(B);if(B.version>0&&z.__version!==B.version){_e(z,B,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+S)}const Oe={[xi]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Rl]:i.MIRRORED_REPEAT},At={[Ot]:i.NEAREST,[Ph]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[Rt]:i.LINEAR,[_l]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},Fe={[Gb]:i.NEVER,[yA]:i.ALWAYS,[zb]:i.LESS,[EA]:i.LEQUAL,[Hb]:i.EQUAL,[vA]:i.GEQUAL,[Vb]:i.GREATER,[qb]:i.NOTEQUAL};function tt(B,S){if(S.type===Kt&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Rt||S.magFilter===_l||S.magFilter===Na||S.magFilter===Qn||S.minFilter===Rt||S.minFilter===_l||S.minFilter===Na||S.minFilter===Qn)&&ke("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,Oe[S.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,Oe[S.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,Oe[S.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,At[S.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,At[S.minFilter]),S.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,Fe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ot||S.minFilter!==Na&&S.minFilter!==Qn||S.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(B,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function dt(B,S){let z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",R),C(S));const se=S.source;let ne=f.get(se);ne===void 0&&(ne={},f.set(se,ne));const oe=K(S);if(oe!==B.__cacheKey){ne[oe]===void 0&&(ne[oe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),ne[oe].usedTimes++;const fe=ne[B.__cacheKey];fe!==void 0&&(ne[B.__cacheKey].usedTimes--,fe.usedTimes===0&&O(S)),B.__cacheKey=oe,B.__webglTexture=ne[oe].texture}return z}function Ke(B,S,z){return Math.floor(Math.floor(B/z)/S)}function Ut(B,S,z,se){const oe=B.updateRanges;if(oe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,z,se,S.data);else{oe.sort((P,ee)=>P.start-ee.start);let fe=0;for(let P=1;P<oe.length;P++){const ee=oe[fe],j=oe[P],ge=ee.start+ee.count,ue=Ke(j.start,S.width,4),Ae=Ke(ee.start,S.width,4);j.start<=ge+1&&ue===Ae&&Ke(j.start+j.count-1,S.width,4)===ue?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++fe,oe[fe]=j)}oe.length=fe+1;const Y=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),le=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let P=0,ee=oe.length;P<ee;P++){const j=oe[P],ge=Math.floor(j.start/4),ue=Math.ceil(j.count/4),Ae=ge%S.width,Ue=Math.floor(ge/S.width),st=ue,ae=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Ae,Ue,st,ae,z,se,S.data)}B.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,le)}}function J(B,S,z){let se=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(se=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(se=i.TEXTURE_3D);const ne=dt(B,S),oe=S.source;t.bindTexture(se,B.__webglTexture,i.TEXTURE0+z);const fe=n.get(oe);if(oe.version!==fe.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){const ae=ot.getPrimaries(ot.workingColorSpace),Ge=S.colorSpace===ti?null:ot.getPrimaries(S.colorSpace),nt=S.colorSpace===ti||ae===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let Z=x(S.image,!1,s.maxTextureSize);Z=Ne(S,Z);const le=r.convert(S.format,S.colorSpace),P=r.convert(S.type);let ee=M(S.internalFormat,le,P,S.normalized,S.colorSpace,S.isVideoTexture);tt(se,S);let j;const ge=S.mipmaps,ue=S.isVideoTexture!==!0,Ae=fe.__version===void 0||ne===!0,Ue=oe.dataReady,st=v(S,Z);if(S.isDepthTexture)ee=b(S.format===Ui,S.type),Ae&&(ue?t.texStorage2D(i.TEXTURE_2D,1,ee,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,ee,Z.width,Z.height,0,le,P,null));else if(S.isDataTexture)if(ge.length>0){ue&&Ae&&t.texStorage2D(i.TEXTURE_2D,st,ee,ge[0].width,ge[0].height);for(let ae=0,Ge=ge.length;ae<Ge;ae++)j=ge[ae],ue?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,le,P,j.data):t.texImage2D(i.TEXTURE_2D,ae,ee,j.width,j.height,0,le,P,j.data);S.generateMipmaps=!1}else ue?(Ae&&t.texStorage2D(i.TEXTURE_2D,st,ee,Z.width,Z.height),Ue&&Ut(S,Z,le,P)):t.texImage2D(i.TEXTURE_2D,0,ee,Z.width,Z.height,0,le,P,Z.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ee,ge[0].width,ge[0].height,Z.depth);for(let ae=0,Ge=ge.length;ae<Ge;ae++)if(j=ge[ae],S.format!==rn)if(le!==null)if(ue){if(Ue)if(S.layerUpdates.size>0){const nt=Rf(j.width,j.height,S.format,S.type);for(const Ee of S.layerUpdates){const It=j.data.subarray(Ee*nt/j.data.BYTES_PER_ELEMENT,(Ee+1)*nt/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,Ee,j.width,j.height,1,le,It)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,Z.depth,le,j.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ae,ee,j.width,j.height,Z.depth,0,j.data,0,0);else ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ae,0,0,0,j.width,j.height,Z.depth,le,P,j.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ae,ee,j.width,j.height,Z.depth,0,le,P,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{ue&&Ae&&t.texStorage2D(i.TEXTURE_2D,st,ee,ge[0].width,ge[0].height);for(let ae=0,Ge=ge.length;ae<Ge;ae++)j=ge[ae],S.format!==rn?le!==null?ue?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,le,j.data):t.compressedTexImage2D(i.TEXTURE_2D,ae,ee,j.width,j.height,0,j.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,j.width,j.height,le,P,j.data):t.texImage2D(i.TEXTURE_2D,ae,ee,j.width,j.height,0,le,P,j.data)}else if(S.isDataArrayTexture)if(ue){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ee,Z.width,Z.height,Z.depth),Ue)if(S.layerUpdates.size>0){const ae=Rf(Z.width,Z.height,S.format,S.type);for(const Ge of S.layerUpdates){const nt=Z.data.subarray(Ge*ae/Z.data.BYTES_PER_ELEMENT,(Ge+1)*ae/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,Z.width,Z.height,1,le,P,nt)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,le,P,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,Z.width,Z.height,Z.depth,0,le,P,Z.data);else if(S.isData3DTexture)ue?(Ae&&t.texStorage3D(i.TEXTURE_3D,st,ee,Z.width,Z.height,Z.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,le,P,Z.data)):t.texImage3D(i.TEXTURE_3D,0,ee,Z.width,Z.height,Z.depth,0,le,P,Z.data);else if(S.isFramebufferTexture){if(Ae)if(ue)t.texStorage2D(i.TEXTURE_2D,st,ee,Z.width,Z.height);else{let ae=Z.width,Ge=Z.height;for(let nt=0;nt<st;nt++)t.texImage2D(i.TEXTURE_2D,nt,ee,ae,Ge,0,le,P,null),ae>>=1,Ge>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){const ae=i.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),Z.parentNode!==ae){ae.appendChild(Z),h.add(S),ae.onpaint=Ge=>{const nt=Ge.changedElements;for(const Ee of h)nt.includes(Ee.image)&&(Ee.needsUpdate=!0)},ae.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Z);else{const nt=i.RGBA,Ee=i.RGBA,It=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,nt,Ee,It,Z)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(ue&&Ae){const ae=He(ge[0]);t.texStorage2D(i.TEXTURE_2D,st,ee,ae.width,ae.height)}for(let ae=0,Ge=ge.length;ae<Ge;ae++)j=ge[ae],ue?Ue&&t.texSubImage2D(i.TEXTURE_2D,ae,0,0,le,P,j):t.texImage2D(i.TEXTURE_2D,ae,ee,le,P,j);S.generateMipmaps=!1}else if(ue){if(Ae){const ae=He(Z);t.texStorage2D(i.TEXTURE_2D,st,ee,ae.width,ae.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,le,P,Z)}else t.texImage2D(i.TEXTURE_2D,0,ee,le,P,Z);_(S)&&S.mipmapsAutoUpdate===!0&&E(se),fe.__version=oe.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function _e(B,S,z){if(S.image.length!==6)return;const se=dt(B,S),ne=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+z);const oe=n.get(ne);if(ne.version!==oe.__version||se===!0){t.activeTexture(i.TEXTURE0+z);const fe=ot.getPrimaries(ot.workingColorSpace),Y=S.colorSpace===ti?null:ot.getPrimaries(S.colorSpace),Z=S.colorSpace===ti||fe===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);const le=S.isCompressedTexture||S.image[0].isCompressedTexture,P=S.image[0]&&S.image[0].isDataTexture,ee=[];for(let Ee=0;Ee<6;Ee++)!le&&!P?ee[Ee]=x(S.image[Ee],!0,s.maxCubemapSize):ee[Ee]=P?S.image[Ee].image:S.image[Ee],ee[Ee]=Ne(S,ee[Ee]);const j=ee[0],ge=r.convert(S.format,S.colorSpace),ue=r.convert(S.type);let Ae=M(S.internalFormat,ge,ue,S.normalized,S.colorSpace);const Ue=S.isVideoTexture!==!0,st=oe.__version===void 0||se===!0,ae=ne.dataReady;let Ge=v(S,j);tt(i.TEXTURE_CUBE_MAP,S);let nt;if(S.isDepthTexture){if(Ae=b(S.format===Ui,S.type),st)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,j.width,j.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,j.width,j.height,0,ge,ue,null)}else if(le){Ue&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ae,j.width,j.height);for(let Ee=0;Ee<6;Ee++){nt=ee[Ee].mipmaps;for(let It=0;It<nt.length;It++){const $t=nt[It];S.format!==rn?ge!==null?Ue?ae&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,0,0,$t.width,$t.height,ge,$t.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,Ae,$t.width,$t.height,0,$t.data):ke("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,0,0,$t.width,$t.height,ge,ue,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It,Ae,$t.width,$t.height,0,ge,ue,$t.data)}}}else{if(nt=S.mipmaps,Ue&&st){nt.length>0&&Ge++;const Ee=He(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,Ae,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(P){Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ee[Ee].width,ee[Ee].height,ge,ue,ee[Ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ee[Ee].width,ee[Ee].height,0,ge,ue,ee[Ee].data);for(let It=0;It<nt.length;It++){const Wi=nt[It].image[Ee].image;Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,0,0,Wi.width,Wi.height,ge,ue,Wi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,Ae,Wi.width,Wi.height,0,ge,ue,Wi.data)}}else{Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,ge,ue,ee[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ae,ge,ue,ee[Ee]);for(let It=0;It<nt.length;It++){const $t=nt[It];Ue?ae&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,0,0,ge,ue,$t.image[Ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,It+1,Ae,ge,ue,$t.image[Ee])}}}_(S)&&S.mipmapsAutoUpdate===!0&&E(i.TEXTURE_CUBE_MAP),oe.__version=ne.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Ie(B,S,z,se,ne,oe){const fe=r.convert(z.format,z.colorSpace),Y=r.convert(z.type),Z=M(z.internalFormat,fe,Y,z.normalized,z.colorSpace),le=n.get(S),P=n.get(z);if(P.__renderTarget=S,!le.__hasExternalTextures){const ee=Math.max(1,S.width>>oe),j=Math.max(1,S.height>>oe);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,oe,Z,ee,j,S.depth,0,fe,Y,null):t.texImage2D(ne,oe,Z,ee,j,0,fe,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,B),pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,se,ne,P.__webglTexture,0,Bt(S)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,se,ne,P.__webglTexture,oe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(B,S,z){if(i.bindRenderbuffer(i.RENDERBUFFER,B),S.depthBuffer){const se=S.depthTexture,ne=se&&se.isDepthTexture?se.type:null,oe=b(S.stencilBuffer,ne),fe=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),oe,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),oe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,oe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,B)}else{const se=S.textures;for(let ne=0;ne<se.length;ne++){const oe=se[ne],fe=r.convert(oe.format,oe.colorSpace),Y=r.convert(oe.type),Z=M(oe.internalFormat,fe,Y,oe.normalized,oe.colorSpace);pe(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Bt(S),Z,S.width,S.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt(S),Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(B,S,z){const se=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(S.depthTexture);ne.__renderTarget=S;const oe=se?S.depthTexture.image[0]:S.depthTexture.image;(!ne.__webglTexture||oe.width!==S.width||oe.height!==S.height)&&(oe.width=S.width,oe.height=S.height,S.depthTexture.needsUpdate=!0),se?he(S.depthTexture,0):de(S.depthTexture,0);const fe=ne.__webglTexture,Y=Bt(S),Z=se?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,le=S.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===bs)pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Z,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Z,fe,0);else if(S.depthTexture.format===Ui)pe(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,Z,fe,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,le,Z,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function it(B){const S=n.get(B),z=B.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==B.depthTexture){const se=B.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),se){const ne=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,se.removeEventListener("dispose",ne)};se.addEventListener("dispose",ne),S.__depthDisposeCallback=ne}S.__boundDepthTexture=se}if(B.depthTexture&&!S.__autoAllocateDepthBuffer)if(z)for(let se=0;se<6;se++)Je(S.__webglFramebuffer[se],B,se);else B.texture.mipmaps.length>0?Je(S.__webglFramebuffer[0],B,0):Je(S.__webglFramebuffer,B,0);else if(z){S.__webglDepthbuffer=[];for(let se=0;se<6;se++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[se]),S.__webglDepthbuffer[se]===void 0)S.__webglDepthbuffer[se]=i.createRenderbuffer(),ye(S.__webglDepthbuffer[se],B,!1);else{const ne=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer[se];i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,oe)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),ye(S.__webglDepthbuffer,B,!1);else{const ne=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(B,S,z){const se=n.get(B);S!==void 0&&Ie(se.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&it(B)}function _t(B){const S=B.texture,z=n.get(B),se=n.get(S);B.addEventListener("dispose",D),C(B);const ne=B.textures,oe=B.isWebGLCubeRenderTarget===!0,fe=ne.length>1;if(fe||(se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture()),se.__version=S.version,a.memory.textures++),oe){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let Z=0;Z<S.mipmaps.length;Z++)z.__webglFramebuffer[Y][Z]=i.createFramebuffer()}else z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(S.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<S.mipmaps.length;Y++)z.__webglFramebuffer[Y]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(fe)for(let Y=0,Z=ne.length;Y<Z;Y++){const le=n.get(ne[Y]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&pe(B)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<ne.length;Y++){const Z=ne[Y];z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);const le=r.convert(Z.format,Z.colorSpace),P=r.convert(Z.type),ee=M(Z.internalFormat,le,P,Z.normalized,Z.colorSpace,B.isXRRenderTarget===!0),j=Bt(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,ee,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(z.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(oe){t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture),tt(i.TEXTURE_CUBE_MAP,S);for(let Y=0;Y<6;Y++)if(S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Ie(z.__webglFramebuffer[Y][Z],B,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Z);else Ie(z.__webglFramebuffer[Y],B,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);_(S)?E(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let Y=0,Z=ne.length;Y<Z;Y++){const le=ne[Y],P=n.get(le);let ee=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ee=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,P.__webglTexture),tt(ee,le),Ie(z.__webglFramebuffer,B,le,i.COLOR_ATTACHMENT0+Y,ee,0),_(le)&&E(ee)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Y=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,se.__webglTexture),tt(Y,S),S.mipmaps.length>0)for(let Z=0;Z<S.mipmaps.length;Z++)Ie(z.__webglFramebuffer[Z],B,S,i.COLOR_ATTACHMENT0,Y,Z);else Ie(z.__webglFramebuffer,B,S,i.COLOR_ATTACHMENT0,Y,0);_(S)?E(Y):S.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&it(B)}function N(B){const S=B.textures;for(let z=0,se=S.length;z<se;z++){const ne=S[z];if(_(ne)&&ne.mipmapsAutoUpdate===!0){const oe=y(B),fe=n.get(ne).__webglTexture;t.bindTexture(oe,fe),E(oe),t.unbindTexture()}}}const ut=[];function at(B){if(B.samples>0){if(pe(B)===!1){const S=B.textures,z=B.width,se=B.height;let ne=i.COLOR_BUFFER_BIT;const oe=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(B),Y=S.length>1;if(Y)for(let le=0;le<S.length;le++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let le=0;le<S.length;le++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const P=n.get(S[le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,P,0)}i.blitFramebuffer(0,0,z,se,0,0,z,se,ne,i.NEAREST),l===!0&&(ut.length=0,ut.push(i.COLOR_ATTACHMENT0+le),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&ut.push(oe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let le=0;le<S.length;le++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,fe.__webglColorRenderbuffer[le]);const P=n.get(S[le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,P,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){const S=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Bt(B){return Math.min(s.maxSamples,B.samples)}function pe(B){const S=n.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kt(B){const S=a.render.frame;d.get(B)!==S&&(d.set(B,S),B.update())}function Ne(B,S){const z=B.colorSpace,se=B.format,ne=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||z!==In&&z!==ti&&(ot.getTransfer(z)===Mt?(se!==rn||ne!==je)&&ke("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",z)),S}function He(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=W,this.getTextureUnits=q,this.setTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=Me,this.setTexture3D=Te,this.setTextureCube=he,this.rebindTextures=Se,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=pe,this.dispose=U}function gS(i,e){function t(n,s=ti){let r;const a=ot.getTransfer(s);if(n===je)return i.UNSIGNED_BYTE;if(n===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ac)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===gA)return i.BYTE;if(n===mA)return i.SHORT;if(n===tr)return i.UNSIGNED_SHORT;if(n===Fh)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===Pt)return i.HALF_FLOAT;if(n===bA)return i.ALPHA;if(n===$a)return i.RGB;if(n===rn)return i.RGBA;if(n===bs)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Qi)return i.RED;if(n===Uh)return i.RED_INTEGER;if(n===Xn)return i.RG;if(n===Qh)return i.RG_INTEGER;if(n===Oh)return i.RGBA_INTEGER;if(n===Hr||n===Ks||n===El||n===Js)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Dl||n===Ud||n===ea||n===eo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Dl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ud)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===to||n===no||n===Pl||n===Fl||n===io||n===kl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===to)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===no)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Pl)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===io)return r.COMPRESSED_RG11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ys||n===Qd||n===Od||n===Gd||n===Vr||n===zd||n===Hd||n===Vd||n===qd||n===Wd||n===Xd||n===Kd||n===Jd||n===Yd)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ys)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Od)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vr)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===zd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Vd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===qd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yd)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===jd||n===Nl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ta)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jd)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Ql||n===so||n===Ol)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===so)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===nr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const mS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bS=`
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

}`;class xS{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new GA(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new an({vertexShader:mS,fragmentShader:bS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ie(new wt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _S extends ys{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,u=null,f=null,p=null;const m=typeof XRWebGLBinding<"u",g=new xS,A={},x=t.getContextAttributes();let _=null,E=null;const y=[],M=[],b=new Ce;let v=null,C=null;const I=new Mn;I.viewport=new Ft;const R=new Mn;R.viewport=new Ft;const D=[I,R],k=new g_;let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=y[K];return de===void 0&&(de=new Nc,y[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=y[K];return de===void 0&&(de=new Nc,y[K]=de),de.getGripSpace()},this.getHand=function(K){let de=y[K];return de===void 0&&(de=new Nc,y[K]=de),de.getHandSpace()};function Q(K){const de=M.indexOf(K.inputSource);if(de===-1)return;const Me=y[de];Me!==void 0&&(Me.update(K.inputSource,K.frame,c||a),Me.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",$);for(let K=0;K<y.length;K++){const de=M[K];de!==null&&(M[K]=null,y[K].disconnect(de))}T=null,U=null,g.reset();for(const K in A)delete A[K];if(e.setRenderTarget(_),f=null,u=null,h=null,s=null,E=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(b.width,b.height,!1),C!==null){const K=C.camera;K.fov=C.fov,K.zoom=C.zoom,K.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&ke("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&ke("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&m&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",O),s.addEventListener("inputsourceschange",$),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(b),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,Te=null,he=null;x.depth&&(he=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=x.stencil?Ui:bs,Te=x.stencil?nr:_i);const Oe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(Oe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new bn(u.textureWidth,u.textureHeight,{format:rn,type:je,depthTexture:new sr(u.textureWidth,u.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const Me={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Me),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new bn(f.framebufferWidth,f.framebufferHeight,{format:rn,type:je,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function $(K){for(let de=0;de<K.removed.length;de++){const Me=K.removed[de],Te=M.indexOf(Me);Te>=0&&(M[Te]=null,y[Te].disconnect(Me))}for(let de=0;de<K.added.length;de++){const Me=K.added[de];let Te=M.indexOf(Me);if(Te===-1){for(let Oe=0;Oe<y.length;Oe++)if(Oe>=M.length){M.push(Me),Te=Oe;break}else if(M[Oe]===null){M[Oe]=Me,Te=Oe;break}if(Te===-1)break}const he=y[Te];he&&he.connect(Me)}}function G(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let de=K.near,Me=K.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),k.near=R.near=I.near=de,k.far=R.far=I.far=Me,(T!==k.near||U!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),T=k.near,U=k.far),k.layers.mask=K.layers.mask|6,I.layers.mask=k.layers.mask&-5,R.layers.mask=k.layers.mask&-3;const Te=K.parent,he=k.cameras;G(k,Te);for(let Oe=0;Oe<he.length;Oe++)G(he[Oe],Te);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),C===null&&K.isPerspectiveCamera&&(C={camera:K,fov:K.fov,zoom:K.zoom}),W(K,k,Te)};function W(K,de,Me){Me===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(Me.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=na*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(K){return A[K]};let q=null;function te(K,de){if(d=de.getViewerPose(c||a),p=de,d!==null){const Me=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Te=!1;Me.length!==k.cameras.length&&(k.cameras.length=0,Te=!0);for(let Fe=0;Fe<Me.length;Fe++){const tt=Me[Fe];let dt=null;if(f!==null)dt=f.getViewport(tt);else{const Ut=h.getViewSubImage(u,tt);dt=Ut.viewport,Fe===0&&(e.setRenderTargetTextures(E,Ut.colorTexture,Ut.depthStencilTexture),e.setRenderTarget(E))}let Ke=D[Fe];Ke===void 0&&(Ke=new Mn,Ke.layers.enable(Fe),Ke.viewport=new Ft,D[Fe]=Ke),Ke.matrix.fromArray(tt.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(tt.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(dt.x,dt.y,dt.width,dt.height),Fe===0&&(k.matrix.copy(Ke.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Te===!0&&k.cameras.push(Ke)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){h=n.getBinding();const Fe=h.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,s.renderState)}if(he&&he.includes("camera-access")&&m){e.state.unbindTexture(),h=n.getBinding();for(let Fe=0;Fe<Me.length;Fe++){const tt=Me[Fe].camera;if(tt){let dt=A[tt];dt||(dt=new GA,A[tt]=dt);const Ke=h.getCameraImage(tt);dt.sourceTexture=Ke}}}}for(let Me=0;Me<y.length;Me++){const Te=M[Me],he=y[Me];Te!==null&&he!==void 0&&he.update(Te,de,c||a)}q&&q(K,de),de.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:de}),p=null}const xe=new YA;xe.setAnimationLoop(te),this.setAnimationLoop=function(K){q=K},this.dispose=function(){}}}const ES=new Ye,ag=new et;ag.set(-1,0,0,0,1,0,0,0,1);function vS(i,e){function t(g,A){g.matrixAutoUpdate===!0&&g.updateMatrix(),A.value.copy(g.matrix)}function n(g,A){A.color.getRGB(g.fogColor.value,zA(i)),A.isFog?(g.fogNear.value=A.near,g.fogFar.value=A.far):A.isFogExp2&&(g.fogDensity.value=A.density)}function s(g,A,x,_,E){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(g,A):A.isMeshLambertMaterial?(r(g,A),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(g,A),h(g,A)):A.isMeshPhongMaterial?(r(g,A),d(g,A),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(g,A),u(g,A),A.isMeshPhysicalMaterial&&f(g,A,E)):A.isMeshMatcapMaterial?(r(g,A),p(g,A)):A.isMeshDepthMaterial?r(g,A):A.isMeshDistanceMaterial?(r(g,A),m(g,A)):A.isMeshNormalMaterial?r(g,A):A.isLineBasicMaterial?(a(g,A),A.isLineDashedMaterial&&o(g,A)):A.isPointsMaterial?l(g,A,x,_):A.isSpriteMaterial?c(g,A):A.isShadowMaterial?(g.color.value.copy(A.color),g.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(g,A){g.opacity.value=A.opacity,A.color&&g.diffuse.value.copy(A.color),A.emissive&&g.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(g.map.value=A.map,t(A.map,g.mapTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,t(A.alphaMap,g.alphaMapTransform)),A.bumpMap&&(g.bumpMap.value=A.bumpMap,t(A.bumpMap,g.bumpMapTransform),g.bumpScale.value=A.bumpScale,A.side===Sn&&(g.bumpScale.value*=-1)),A.normalMap&&(g.normalMap.value=A.normalMap,t(A.normalMap,g.normalMapTransform),g.normalScale.value.copy(A.normalScale),A.side===Sn&&g.normalScale.value.negate()),A.displacementMap&&(g.displacementMap.value=A.displacementMap,t(A.displacementMap,g.displacementMapTransform),g.displacementScale.value=A.displacementScale,g.displacementBias.value=A.displacementBias),A.emissiveMap&&(g.emissiveMap.value=A.emissiveMap,t(A.emissiveMap,g.emissiveMapTransform)),A.specularMap&&(g.specularMap.value=A.specularMap,t(A.specularMap,g.specularMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest);const x=e.get(A),_=x.envMap,E=x.envMapRotation;_&&(g.envMap.value=_,g.envMapRotation.value.setFromMatrix4(ES.makeRotationFromEuler(E)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ag),g.reflectivity.value=A.reflectivity,g.ior.value=A.ior,g.refractionRatio.value=A.refractionRatio),A.lightMap&&(g.lightMap.value=A.lightMap,g.lightMapIntensity.value=A.lightMapIntensity,t(A.lightMap,g.lightMapTransform)),A.aoMap&&(g.aoMap.value=A.aoMap,g.aoMapIntensity.value=A.aoMapIntensity,t(A.aoMap,g.aoMapTransform))}function a(g,A){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,A.map&&(g.map.value=A.map,t(A.map,g.mapTransform))}function o(g,A){g.dashSize.value=A.dashSize,g.totalSize.value=A.dashSize+A.gapSize,g.scale.value=A.scale}function l(g,A,x,_){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,g.size.value=A.size*x,g.scale.value=_*.5,A.map&&(g.map.value=A.map,t(A.map,g.uvTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,t(A.alphaMap,g.alphaMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest)}function c(g,A){g.diffuse.value.copy(A.color),g.opacity.value=A.opacity,g.rotation.value=A.rotation,A.map&&(g.map.value=A.map,t(A.map,g.mapTransform)),A.alphaMap&&(g.alphaMap.value=A.alphaMap,t(A.alphaMap,g.alphaMapTransform)),A.alphaTest>0&&(g.alphaTest.value=A.alphaTest)}function d(g,A){g.specular.value.copy(A.specular),g.shininess.value=Math.max(A.shininess,1e-4)}function h(g,A){A.gradientMap&&(g.gradientMap.value=A.gradientMap)}function u(g,A){g.metalness.value=A.metalness,A.metalnessMap&&(g.metalnessMap.value=A.metalnessMap,t(A.metalnessMap,g.metalnessMapTransform)),g.roughness.value=A.roughness,A.roughnessMap&&(g.roughnessMap.value=A.roughnessMap,t(A.roughnessMap,g.roughnessMapTransform)),A.envMap&&(g.envMapIntensity.value=A.envMapIntensity)}function f(g,A,x){g.ior.value=A.ior,A.diffuseRoughness>0&&(g.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=A.diffuseRoughnessMap,t(A.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),A.sheen>0&&(g.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),g.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(g.sheenColorMap.value=A.sheenColorMap,t(A.sheenColorMap,g.sheenColorMapTransform)),A.sheenRoughnessMap&&(g.sheenRoughnessMap.value=A.sheenRoughnessMap,t(A.sheenRoughnessMap,g.sheenRoughnessMapTransform))),A.clearcoat>0&&(g.clearcoat.value=A.clearcoat,g.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(g.clearcoatMap.value=A.clearcoatMap,t(A.clearcoatMap,g.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,t(A.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(g.clearcoatNormalMap.value=A.clearcoatNormalMap,t(A.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Sn&&g.clearcoatNormalScale.value.negate())),A.dispersion>0&&(g.dispersion.value=A.dispersion),A.retroreflectivity>0&&(g.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(g.iridescence.value=A.iridescence,g.iridescenceIOR.value=A.iridescenceIOR,g.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(g.iridescenceMap.value=A.iridescenceMap,t(A.iridescenceMap,g.iridescenceMapTransform)),A.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=A.iridescenceThicknessMap,t(A.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),A.transmission>0&&(g.transmission.value=A.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),A.transmissionMap&&(g.transmissionMap.value=A.transmissionMap,t(A.transmissionMap,g.transmissionMapTransform)),g.thickness.value=A.thickness,A.thicknessMap&&(g.thicknessMap.value=A.thicknessMap,t(A.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=A.attenuationDistance,g.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(g.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(g.anisotropyMap.value=A.anisotropyMap,t(A.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=A.specularIntensity,g.specularColor.value.copy(A.specularColor),A.specularColorMap&&(g.specularColorMap.value=A.specularColorMap,t(A.specularColorMap,g.specularColorMapTransform)),A.specularIntensityMap&&(g.specularIntensityMap.value=A.specularIntensityMap,t(A.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,A){A.matcap&&(g.matcap.value=A.matcap)}function m(g,A){const x=e.get(A).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yS(i,e,t,n){let s={},r={};function a(x,_){const E=_.program;n.uniformBlockBinding(x,E,s[x.id])}function o(x,_){let E=s[x.id];E===void 0&&(p(x),E=l(x),s[x.id]=E,x.addEventListener("dispose",g));const y=_.program;n.updateUBOMapping(x,y);const M=e.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){const _=i.createBuffer(),E=x.__size,y=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,y),i.bindBuffer(i.UNIFORM_BUFFER,null),_}function c(x){const _=s[x.id],E=x.uniforms,y=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,b=E.length;M<b;M++){const v=E[M];if(Array.isArray(v))for(let C=0,I=v.length;C<I;C++)d(v[C],M,C,y);else d(v,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,E,y){if(u(x,_,E,y)===!0){const M=x.__offset,b=x.value;if(Array.isArray(b)){let v=0;for(let C=0;C<b.length;C++){const I=b[C],R=m(I,!0);h(I,x.__data,v),v+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(b,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function h(x,_,E){typeof x=="number"||typeof x=="boolean"?_[E]=x:x.isMatrix3?(_[E]=x.elements[0],_[E+1]=x.elements[1],_[E+2]=x.elements[2],_[E+3]=0,_[E+4]=x.elements[3],_[E+5]=x.elements[4],_[E+6]=x.elements[5],_[E+7]=0,_[E+8]=x.elements[6],_[E+9]=x.elements[7],_[E+10]=x.elements[8],_[E+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-E),E):x.toArray(_,E)}function u(x,_,E,y){const M=x.value,b=_+"_"+E;if(Array.isArray(M)){y[b]===void 0&&(y[b]=[]);const v=y[b];let C=!1;for(let I=0;I<M.length;I++)f(M[I],v,I)===!0&&(C=!0);return C}return f(M,y,b)}function f(x,_,E){if(_[E]===void 0)return typeof x=="number"||typeof x=="boolean"?_[E]=x:ArrayBuffer.isView(x)?_[E]=x.slice():_[E]=x.clone(),!0;{const y=_[E];if(typeof x=="number"||typeof x=="boolean"){if(y!==x)return _[E]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(y.equals(x)===!1)return y.copy(x),!0}}return!1}function p(x){const _=x.uniforms;let E=0;const y=16;for(let b=0,v=_.length;b<v;b++){const C=Array.isArray(_[b])?_[b]:[_[b]];for(let I=0,R=C.length;I<R;I++){const D=C[I],k=Array.isArray(D.value)?D.value:[D.value],T=Array.isArray(_[b])||Array.isArray(D.value);let U=E;for(let O=0,$=k.length;O<$;O++){const G=k[O],W=m(G,T),q=E%y,te=q%W.boundary,xe=q+te;E+=te,xe!==0&&y-xe<W.storage&&(E+=y-xe),O===0&&(U=E),E+=W.storage}const Q=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new Q((E-U)/Float32Array.BYTES_PER_ELEMENT),D.__offset=U}}const M=E%y;return M>0&&(E+=y-M),x.__size=E,x.__cache={},this}function m(x,_){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=16,E.storage=48):x.isMatrix4?(E.boundary=16,E.storage=64):x.isTexture?ke("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(E.boundary=16,E.storage=x.byteLength):ke("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function g(x){const _=x.target;_.removeEventListener("dispose",g),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function A(){for(const x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:A}}const MS=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let li=null;function SS(){return li===null&&(li=new ir(MS,16,16,Xn,Pt),li.name="DFG_LUT",li.minFilter=Rt,li.magFilter=Rt,li.wrapS=Un,li.wrapT=Un,li.generateMipmaps=!1,li.needsUpdate=!0),li}class og{constructor(e={}){const{canvas:t=Kb(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=je}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const m=f,g=new Set([Oh,Qh,Uh]),A=new Set([je,_i,tr,nr,kh,Nh]),x=new Uint32Array(4),_=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let y=null,M=null;const b=[],v=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let R=!1,D=null,k=null,T=null,U=null;this._outputColorSpace=yt;let Q=0,O=0,$=null,G=-1,W=null;const q=new Ft,te=new Ft;let xe=null;const K=new Le(0);let de=0,Me=t.width,Te=t.height,he=1,Oe=null,At=null;const Fe=new Ft(0,0,Me,Te),tt=new Ft(0,0,Me,Te);let dt=!1;const Ke=new ia,Ut=new Jh;let J=!1,_e=!1;const Ie=new Ye,ye=new L,Je=new Ft,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function _t(){return $===null?he:1}let N=n;function ut(w,F){return t.getContext(w,F)}let at,Bt,pe,kt,Ne,He,B,S,z,se,ne,oe,fe,Y,Z,le,P,ee,j,ge,ue,Ae,Ue;try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ih}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",nt,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),N===null){const F="webgl2";if(N=ut(F,w),N===null)throw ut(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(w){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),Xe("WebGLRenderer: "+w.message),w}function st(){at=new Ty(N),at.init(),ue=new gS(N,at),Bt=new by(N,at,e,ue),pe=new pS(N,at),Bt.reversedDepthBuffer&&u&&pe.buffers.depth.setReversed(!0),k=N.createFramebuffer(),T=N.createFramebuffer(),U=N.createFramebuffer(),kt=new Dy(N),Ne=new eS,He=new AS(N,at,pe,Ne,Bt,ue,kt),B=new Cy(I),S=new P_(N),Ae=new gy(N,S),z=new By(N,S,kt,Ae),se=new Py(N,z,S,Ae,kt),ee=new Ly(N,Bt,He),Z=new xy(Ne),ne=new $M(I,B,at,Bt,Ae,Z),oe=new vS(I,Ne),fe=new nS,Y=new lS(at),P=new Ay(I,B,pe,se,p,l),le=new fS(I,se,Bt),Ue=new yS(N,kt,Bt,pe),j=new my(N,at,kt),ge=new Ry(N,at,kt),kt.programs=ne.programs,I.capabilities=Bt,I.extensions=at,I.properties=Ne,I.renderLists=fe,I.shadowMap=le,I.state=pe,I.info=kt}m!==je&&(C=new ky(m,t.width,t.height,o,s,r));const ae=new _S(I,N);this.xr=ae,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const w=at.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=at.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(w){w!==void 0&&(he=w,this.setSize(Me,Te,!1))},this.getSize=function(w){return w.set(Me,Te)},this.setSize=function(w,F,X=!0){if(ae.isPresenting){ke("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,Te=F,t.width=Math.floor(w*he),t.height=Math.floor(F*he),X===!0&&(t.style.width=w+"px",t.style.height=F+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Me*he,Te*he).floor()},this.setDrawingBufferSize=function(w,F,X){Me=w,Te=F,he=X,t.width=Math.floor(w*X),t.height=Math.floor(F*X),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(m===je){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){ke("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(q)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,F,X,H){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,F,X,H),pe.viewport(q.copy(Fe).multiplyScalar(_t()).round())},this.getScissor=function(w){return w.copy(tt)},this.setScissor=function(w,F,X,H){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,F,X,H),pe.scissor(te.copy(tt).multiplyScalar(_t()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(w){pe.setScissorTest(dt=w)},this.setOpaqueSort=function(w){Oe=w},this.setTransparentSort=function(w){At=w},this.getClearColor=function(w){return w.copy(P.getClearColor())},this.setClearColor=function(){P.setClearColor(...arguments)},this.getClearAlpha=function(){return P.getClearAlpha()},this.setClearAlpha=function(){P.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,X=!0){let H=0;if(w){let V=!1;if($!==null){const be=$.texture.format;V=g.has(be)}if(V){const be=$.texture.type,Be=A.has(be),me=P.getClearColor(),we=P.getClearAlpha(),Pe=me.r,Ze=me.g,ft=me.b;Be?(x[0]=Pe,x[1]=Ze,x[2]=ft,x[3]=we,N.clearBufferuiv(N.COLOR,0,x)):(_[0]=Pe,_[1]=Ze,_[2]=ft,_[3]=we,N.clearBufferiv(N.COLOR,0,_))}else H|=N.COLOR_BUFFER_BIT}F&&(H|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(H|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&N.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),D=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",nt,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P.dispose(),fe.dispose(),Y.dispose(),He.dispose(),Ne.dispose(),B.dispose(),se.dispose(),z.dispose(),Ae.dispose(),Ue.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",au),ae.removeEventListener("sessionend",ou),Ss.stop()};function Ge(w){w.preventDefault(),Vl("WebGLRenderer: Context Lost."),R=!0}function nt(){Vl("WebGLRenderer: Context Restored."),R=!1;const w=kt.autoReset,F=le.enabled,X=le.autoUpdate,H=le.needsUpdate,V=le.type;st(),kt.autoReset=w,le.enabled=F,le.autoUpdate=X,le.needsUpdate=H,le.type=V}function Ee(w){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function It(w){const F=w.target;F.removeEventListener("dispose",It),$t(F)}function $t(w){Wi(w),Ne.remove(w)}function Wi(w){const F=Ne.get(w).programs;F!==void 0&&(F.forEach(function(X){ne.releaseProgram(X)}),w.isShaderMaterial&&ne.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,X,H,V,be){F===null&&(F=it);const Be=V.isMesh&&V.matrixWorld.determinantAffine()<0,me=Mm(w,F,X,H,V);pe.setMaterial(H,Be);let we=X.index,Pe=1;if(H.wireframe===!0){if(we=z.getWireframeAttribute(X),we===void 0)return;Pe=2}const Ze=X.drawRange,ft=X.attributes.position;let Re=Ze.start*Pe,pt=(Ze.start+Ze.count)*Pe;be!==null&&(Re=Math.max(Re,be.start*Pe),pt=Math.min(pt,(be.start+be.count)*Pe)),we!==null?(Re=Math.max(Re,0),pt=Math.min(pt,we.count)):ft!=null&&(Re=Math.max(Re,0),pt=Math.min(pt,ft.count));const Wt=pt-Re;if(Wt<0||Wt===1/0)return;Ae.setup(V,H,me,X,we);let Lt,Dt=j;if(we!==null&&(Lt=S.get(we),Dt=ge,Dt.setIndex(Lt)),V.isMesh)H.wireframe===!0?(pe.setLineWidth(H.wireframeLinewidth*_t()),Dt.setMode(N.LINES)):Dt.setMode(N.TRIANGLES);else if(V.isLine){let un=H.linewidth;un===void 0&&(un=1),pe.setLineWidth(un*_t()),V.isLineSegments?Dt.setMode(N.LINES):V.isLineLoop?Dt.setMode(N.LINE_LOOP):Dt.setMode(N.LINE_STRIP)}else V.isPoints?Dt.setMode(N.POINTS):V.isSprite&&Dt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(at.get("WEBGL_multi_draw"))Dt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const un=V._multiDrawStarts,De=V._multiDrawCounts,xn=V._multiDrawCount,Et=we?S.get(we).bytesPerElement:1,ws=Ne.get(H).currentProgram.getUniforms();for(let fn=0;fn<xn;fn++)ws.setValue(N,"_gl_DrawID",fn),Dt.render(un[fn]/Et,De[fn])}else if(V.isInstancedMesh)Dt.renderInstances(Re,Wt,V.count);else if(X.isInstancedBufferGeometry){const un=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,De=Math.min(X.instanceCount,un);Dt.renderInstances(Re,Wt,De)}else Dt.render(Re,Wt)};function ru(w,F,X,H){D!==null&&w.isNodeMaterial&&D.setObject(H,w),J===!0&&Z.setState(w,X,!1),w.transparent===!0&&w.side===zt&&w.forceSinglePass===!1?(w.side=Sn,w.needsUpdate=!0,fa(w,F,H),w.side=ms,w.needsUpdate=!0,fa(w,F,H),w.side=zt):fa(w,F,H)}this.compile=function(w,F,X=null){X===null&&(X=w),D!==null&&D.renderStart(w,F,X),M=Y.get(X),M.init(F),v.push(M),X.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),w!==X&&w.traverseVisible(function(V){V.isLight&&V.layers.test(F.layers)&&(M.pushLight(V),V.castShadow&&M.pushShadow(V))}),M.setupLights(),D!==null&&D.updateLights(M.state.lightsArray),_e=this.localClippingEnabled,J=Z.init(this.clippingPlanes,_e),J===!0&&Z.setGlobalState(this.clippingPlanes,F),D!==null&&le.render(M.state.shadowsArray,X,F);const H=new Set;return w.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const be=V.material;if(be)if(Array.isArray(be))for(let Be=0;Be<be.length;Be++){const me=be[Be];ru(me,X,F,V),H.add(me)}else ru(be,X,F,V),H.add(be)}),M=v.pop(),D!==null&&D.renderEnd(),H},this.compileAsync=function(w,F,X=null){const H=this.compile(w,F,X);return new Promise(V=>{function be(){if(H.forEach(function(Be){const we=Ne.get(Be).currentProgram;(we===void 0||we.isReady())&&H.delete(Be)}),H.size===0){V(w);return}setTimeout(be,10)}at.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let mc=null;function vm(w){mc&&mc(w)}function au(){Ss.stop()}function ou(){Ss.start()}const Ss=new YA;Ss.setAnimationLoop(vm),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(w){mc=w,ae.setAnimationLoop(w),w===null?Ss.stop():Ss.start()},ae.addEventListener("sessionstart",au),ae.addEventListener("sessionend",ou),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;D!==null&&D.renderStart(w,F);const X=ae.enabled===!0&&ae.isPresenting===!0,H=C!==null&&($===null||X)&&C.begin(I,$);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(F),F=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(I,w,F,$),M=Y.get(w,v.length),M.init(F),M.state.textureUnits=He.getTextureUnits(),v.push(M),Ie.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ut.setFromArrayCamera(F):Ke.setFromProjectionMatrix(Ie,ii,F.reversedDepth),_e=this.localClippingEnabled,J=Z.init(this.clippingPlanes,_e),y=fe.get(w,b.length),y.init(),b.push(y),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Be=I.xr.getDepthSensingMesh();Be!==null&&bc(Be,F,-1/0,I.sortObjects)}bc(w,F,0,I.sortObjects),y.finish(),D!==null&&D.updateLights(M.state.lightsArray),I.sortObjects===!0&&y.sort(Oe,At),Se=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Se&&P.addToRenderList(y,w),this.info.autoReset===!0&&this.info.reset(),J===!0&&Z.beginShadows();const V=M.state.shadowsArray;if(le.render(V,w,F),J===!0&&Z.endShadows(),(H&&C.hasRenderPass())===!1){const Be=y.opaque,me=y.transmissive;if(M.setupLights(),F.isArrayCamera){const we=F.cameras;if(me.length>0)for(let Pe=0,Ze=we.length;Pe<Ze;Pe++){const ft=we[Pe];cu(Be,me,w,ft)}Se&&P.render(w);for(let Pe=0,Ze=we.length;Pe<Ze;Pe++){const ft=we[Pe];lu(y,w,ft,ft.viewport)}}else me.length>0&&cu(Be,me,w,F),Se&&P.render(w),lu(y,w,F)}$!==null&&O===0&&(He.updateMultisampleRenderTarget($),He.updateRenderTargetMipmap($)),H&&C.end(I),w.isScene===!0&&w.onAfterRender(I,w,F),Ae.resetDefaultState(),G=-1,W=null,v.pop(),v.length>0?(M=v[v.length-1],He.setTextureUnits(M.state.textureUnits),J===!0&&Z.setGlobalState(I.clippingPlanes,M.state.camera)):M=null,b.pop(),b.length>0?y=b[b.length-1]:y=null,D!==null&&D.renderEnd()};function bc(w,F,X,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){const Be=F.isArrayCamera?Ut:Ke;if(!w.frustumCulled||w.intersectsFrustum(Be)){H&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);const me=se.update(w),we=w.material;we.visible&&y.push(w,me,we,X,Je.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){const Be=F.isArrayCamera?Ut:Ke;if(!w.frustumCulled||w.intersectsFrustum(Be)){const me=se.update(w),we=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),Je.copy(me.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(we)){const Pe=me.groups;for(let Ze=0,ft=Pe.length;Ze<ft;Ze++){const Re=Pe[Ze],pt=we[Re.materialIndex];pt&&pt.visible&&y.push(w,me,pt,X,Je.z,Re,F)}}else we.visible&&y.push(w,me,we,X,Je.z,null,F)}}}const be=w.children;for(let Be=0,me=be.length;Be<me;Be++)bc(be[Be],F,X,H)}function lu(w,F,X,H){const{opaque:V,transmissive:be,transparent:Be}=w;M.setupLightsView(X),J===!0&&Z.setGlobalState(I.clippingPlanes,X),H&&pe.viewport(q.copy(H)),V.length>0&&wo(V,F,X),be.length>0&&wo(be,F,X),Be.length>0&&wo(Be,F,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function cu(w,F,X,H){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[H.id]===void 0){const Re=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[H.id]=new bn(1,1,{generateMipmaps:!0,type:Re?Pt:je,minFilter:Qn,samples:Math.max(4,Bt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}const be=M.state.transmissionRenderTarget[H.id],Be=H.viewport||q;be.setSize(Be.z*I.transmissionResolutionScale,Be.w*I.transmissionResolutionScale);const me=I.getRenderTarget(),we=I.getActiveCubeFace(),Pe=I.getActiveMipmapLevel();I.setRenderTarget(be),I.getClearColor(K),de=I.getClearAlpha(),de<1&&I.setClearColor(16777215,.5),I.clear(),Se&&P.render(X);const Ze=I.toneMapping;I.toneMapping=Hi;const ft=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),M.setupLightsView(H),J===!0&&Z.setGlobalState(I.clippingPlanes,H),wo(w,X,H),He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be),at.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let pt=0,Wt=F.length;pt<Wt;pt++){const Lt=F[pt],{object:Dt,geometry:un,material:De,group:xn}=Lt;if(De.side===zt&&Dt.layers.test(H.layers)){const Et=De.side;De.side=Sn,De.needsUpdate=!0,du(Dt,X,H,un,De,xn),De.side=Et,De.needsUpdate=!0,Re=!0}}Re===!0&&(He.updateMultisampleRenderTarget(be),He.updateRenderTargetMipmap(be))}I.setRenderTarget(me,we,Pe),I.setClearColor(K,de),ft!==void 0&&(H.viewport=ft),I.toneMapping=Ze}function wo(w,F,X){const H=F.isScene===!0?F.overrideMaterial:null;for(let V=0,be=w.length;V<be;V++){const Be=w[V],{object:me,geometry:we,group:Pe}=Be;let Ze=Be.material;Ze.allowOverride===!0&&H!==null&&(Ze=H),me.layers.test(X.layers)&&du(me,F,X,we,Ze,Pe)}}function du(w,F,X,H,V,be){D!==null&&V.isNodeMaterial&&D.setObject(w,V),w.onBeforeRender(I,F,X,H,V,be),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),V.onBeforeRender(I,F,X,H,w,be),V.transparent===!0&&V.side===zt&&V.forceSinglePass===!1?(V.side=Sn,V.needsUpdate=!0,I.renderBufferDirect(X,F,H,V,w,be),V.side=ms,V.needsUpdate=!0,I.renderBufferDirect(X,F,H,V,w,be),V.side=zt):I.renderBufferDirect(X,F,H,V,w,be),w.onAfterRender(I,F,X,H,V,be)}function hu(w){let F=0;for(const X of w)X.texture!==null&&F++;return F}function fa(w,F,X){F.isScene!==!0&&(F=it);const H=Ne.get(w),V=M.state.lights,be=M.state.shadowsArray,Be=V.state.version,me=ne.getParameters(w,V.state,be,F,X,M.state.lightProbeGridArray),we=ne.getProgramCacheKey(me);let Pe=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;const Ze=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=B.get(w.envMap||H.environment,Ze),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pe===void 0&&(w.addEventListener("dispose",It),Pe=new Map,H.programs=Pe,H.programVariants=new Map);let ft=Pe.get(we);if(ft!==void 0){if(H.currentProgram===ft&&H.lightsStateVersion===Be)return fu(w,me),ft}else me.uniforms=ne.getUniforms(w),D!==null&&w.isNodeMaterial&&D.build(w,X,me),w.onBeforeCompile(me,I),ft=ne.acquireProgram(me,we),Pe.set(we,ft),H.uniforms=me.uniforms;const Re=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Re.clippingPlanes=Z.uniform),fu(w,me),H.needsLights=wm(w),H.lightsStateVersion=Be,H.needsLights&&(Re.ambientLightColor.value=V.state.ambient,Re.lightProbe.value=V.state.probe,Re.sunLights.value=V.state.sun,Re.sunLightShadows.value=V.state.sunShadow,Re.directionalLights.value=V.state.directional,Re.directionalLightShadows.value=V.state.directionalShadow,Re.spotLights.value=V.state.spot,Re.spotLightShadows.value=V.state.spotShadow,Re.rectAreaLights.value=V.state.rectArea,Re.ltc_1.value=V.state.rectAreaLTC1,Re.ltc_2.value=V.state.rectAreaLTC2,Re.pointLights.value=V.state.point,Re.pointLightShadows.value=V.state.pointShadow,Re.hemisphereLights.value=V.state.hemi,Re.sunShadowMatrix.value=V.state.sunShadowMatrix,Re.sunShadowCascade.value=V.state.sunShadowCascade,Re.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Re.spotLightMatrix.value=V.state.spotLightMatrix,Re.spotLightMap.value=V.state.spotLightMap,Re.pointShadowMatrix.value=V.state.pointShadowMatrix),H.numLightProbeGrids=hu(M.state.lightProbeGridArray),H.currentProgram=ft,H.uniformsList=null,ft}function ym(w,F,X,H,V){const be=Ne.get(w),Be=be.currentProgram.id+","+H+","+V;let me=be.programVariants.get(Be);return me===void 0?(me=fa(w,F,X),be.programVariants.set(Be,me)):(be.currentProgram=me,be.uniformsList=null,be.outputColorSpace=H,be.toneMapping=V),me}function uu(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=yl.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function fu(w,F){const X=Ne.get(w);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Mm(w,F,X,H,V){F.isScene!==!0&&(F=it),He.resetTextureUnits();const be=F.fog,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,me=$===null?I.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ot.workingColorSpace,we=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Pe=B.get(H.envMap||Be,we),Ze=H.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ft=!!X.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Re=!!X.morphAttributes.position,pt=!!X.morphAttributes.normal,Wt=!!X.morphAttributes.color;let Lt=Hi;H.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Lt=I.toneMapping);const Dt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,un=Dt!==void 0?Dt.length:0,De=Ne.get(H),xn=M.state.lights;if(J===!0&&(_e===!0||w!==W)){const Qt=w===W&&H.id===G;Z.setState(H,w,Qt)}let Et=!1,ws=!1;H.version===De.__version?De.needsLights&&De.lightsStateVersion!==xn.state.version||V.isBatchedMesh&&De.batching===!1||!V.isBatchedMesh&&De.batching===!0||V.isBatchedMesh&&De.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&De.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&De.instancing===!1||!V.isInstancedMesh&&De.instancing===!0||V.isSkinnedMesh&&De.skinning===!1||!V.isSkinnedMesh&&De.skinning===!0||V.isInstancedMesh&&De.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&De.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&De.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&De.instancingMorph===!1&&V.morphTexture!==null||De.envMap!==Pe||H.fog===!0&&De.fog!==be||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==Z.numPlanes||De.numIntersection!==Z.numIntersection)||De.vertexAlphas!==Ze||De.vertexTangents!==ft||De.morphTargets!==Re||De.morphNormals!==pt||De.morphColors!==Wt||De.morphTargetsCount!==un||De.numLightProbeGrids!==hu(M.state.lightProbeGridArray)?Et=!0:(De.outputColorSpace!==me||De.toneMapping!==Lt)&&(ws=!0):(Et=!0,De.__version=H.version);let fn=De.currentProgram;(Et===!0||ws===!0)&&(fn=ws===!0?ym(H,F,V,me,Lt):fa(H,F,V),D&&H.isNodeMaterial&&D.onUpdateProgram(H,fn,De));let Io=!1,Xi=!1,Is=!1;const xt=fn.getUniforms(),ln=De.uniforms;if(pe.useProgram(fn.program)&&(Io=!0,Xi=!0,Is=!0),H.id!==G&&(G=H.id,Xi=!0),Io||W!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),xt.setValue(N,"projectionMatrix",w.projectionMatrix),xt.setValue(N,"viewMatrix",w.matrixWorldInverse);const en=xt.map.cameraPosition;en!==void 0&&en.setValue(N,ye.setFromMatrixPosition(w.matrixWorld)),Bt.logarithmicDepthBuffer&&xt.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&xt.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),W!==w&&(W=w,Xi=!0,Is=!0)}if(De.needsLights&&(xn.state.sunShadowMap.length>0&&xt.setValue(N,"sunShadowMap",xn.state.sunShadowMap,He),xn.state.directionalShadowMap.length>0&&xt.setValue(N,"directionalShadowMap",xn.state.directionalShadowMap,He),xn.state.spotShadowMap.length>0&&xt.setValue(N,"spotShadowMap",xn.state.spotShadowMap,He),xn.state.pointShadowMap.length>0&&xt.setValue(N,"pointShadowMap",xn.state.pointShadowMap,He)),V.isSkinnedMesh){xt.setOptional(N,V,"bindMatrix"),xt.setOptional(N,V,"bindMatrixInverse");const Qt=V.skeleton;Qt&&(Qt.boneTexture===null&&Qt.computeBoneTexture(),xt.setValue(N,"boneTexture",Qt.boneTexture,He))}V.isBatchedMesh&&(xt.setOptional(N,V,"batchingTexture"),xt.setValue(N,"batchingTexture",V._matricesTexture,He),xt.setOptional(N,V,"batchingIdTexture"),xt.setValue(N,"batchingIdTexture",V._indirectTexture,He),xt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&xt.setValue(N,"batchingColorTexture",V._colorsTexture,He));const Yn=X.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0)&&ee.update(V,X,fn),(Xi||De.receiveShadow!==V.receiveShadow)&&(De.receiveShadow=V.receiveShadow,xt.setValue(N,"receiveShadow",V.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(ln.envMapIntensity.value=F.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=SS()),Xi){if(xt.setValue(N,"toneMappingExposure",I.toneMappingExposure),De.needsLights&&Sm(ln,Is),be&&H.fog===!0&&oe.refreshFogUniforms(ln,be),oe.refreshMaterialUniforms(ln,H,he,Te,M.state.transmissionRenderTarget[w.id]),De.needsLights&&De.numLightProbeGrids>0){const Qt=E;let en=0;for(const Mi of M.state.lightProbeGridArray)Mi.texture!==null&&(Qt.textures[en]=Mi.texture,Qt.min[en]=Mi.boundingBox.min,Qt.max[en]=Mi.boundingBox.max,Qt.resolution[en]=Mi.resolution,en++);for(const Mi in Qt)Qt[Mi].length=en;ln.probesSH.value=Qt.textures,ln.probesMin.value=Qt.min,ln.probesMax.value=Qt.max,ln.probesResolution.value=Qt.resolution}yl.upload(N,uu(De),ln,He)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(yl.upload(N,uu(De),ln,He),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&xt.setValue(N,"center",V.center),xt.setValue(N,"modelViewMatrix",V.modelViewMatrix),xt.setValue(N,"normalMatrix",V.normalMatrix),xt.setValue(N,"modelMatrix",V.matrixWorld),H.uniformsGroups!==void 0){const Qt=H.uniformsGroups;for(let en=0,Mi=Qt.length;en<Mi;en++){const Au=Qt[en];Ue.update(Au,fn),Ue.bind(Au,fn)}}return fn}function Sm(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function wm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(w,F,X){const H=Ne.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Ne.get(w.texture).__webglTexture=F,Ne.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:X,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){const X=Ne.get(w);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,X=0){$=w,Q=F,O=X;let H=null,V=!1,be=!1;if(w){const me=Ne.get(w);if(me.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,me.__webglFramebuffer),q.copy(w.viewport),te.copy(w.scissor),xe=w.scissorTest,pe.viewport(q),pe.scissor(te),pe.setScissorTest(xe),G=-1;return}else if(me.__webglFramebuffer===void 0)He.setupRenderTarget(w);else if(me.__hasExternalTextures)He.rebindTextures(w,Ne.get(w.texture).__webglTexture,Ne.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ze=w.depthTexture;if(me.__boundDepthTexture!==Ze){if(Ze!==null&&Ne.has(Ze)&&(w.width!==Ze.image.width||w.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");He.setupDepthRenderbuffer(w)}}const we=w.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(be=!0);const Pe=Ne.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?H=Pe[F][X]:H=Pe[F],V=!0):w.samples>0&&He.useMultisampledRTT(w)===!1?H=Ne.get(w).__webglMultisampledFramebuffer:Array.isArray(Pe)?H=Pe[X]:H=Pe,q.copy(w.viewport),te.copy(w.scissor),xe=w.scissorTest}else q.copy(Fe).multiplyScalar(he).floor(),te.copy(tt).multiplyScalar(he).floor(),xe=dt;if(X!==0&&(H=k),pe.bindFramebuffer(N.FRAMEBUFFER,H)&&pe.drawBuffers(w,H),pe.viewport(q),pe.scissor(te),pe.setScissorTest(xe),V){const me=Ne.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,X)}else if(be){const me=F;for(let we=0;we<w.textures.length;we++){const Pe=Ne.get(w.textures[we]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+we,Pe.__webglTexture,X,me)}}else if(w!==null&&X!==0){const me=Ne.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,me.__webglTexture,X)}G=-1};function pu(w){const F=Ne.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Bt.textureFormatReadable(w.format),F.__typeReadable=Bt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,X,H,V,be,Be,me=0){if(!(w&&w.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(we=we[Be],Array.isArray(we)&&(we=we[0])),we){pe.bindFramebuffer(N.FRAMEBUFFER,we);try{const Pe=w.textures[me],Ze=Pe.format,ft=Pe.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);const Re=pu(Pe);if(Re.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&X>=0&&X<=w.height-V&&N.readPixels(F,X,H,V,ue.convert(Ze),ue.convert(ft),be)}finally{const Pe=$!==null?Ne.get($).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(w,F,X,H,V,be,Be,me=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ne.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Be!==void 0&&(we=we[Be],Array.isArray(we)&&(we=we[0])),we)if(F>=0&&F<=w.width-H&&X>=0&&X<=w.height-V){pe.bindFramebuffer(N.FRAMEBUFFER,we);const Pe=w.textures[me],Ze=Pe.format,ft=Pe.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+me);const Re=pu(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,be.byteLength,N.STREAM_READ),N.readPixels(F,X,H,V,ue.convert(Ze),ue.convert(ft),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null);const Wt=$!==null?Ne.get($).__webglFramebuffer:null;pe.bindFramebuffer(N.FRAMEBUFFER,Wt);const Lt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Jb(N,Lt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,be),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(Lt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,X=0){const H=Math.pow(2,-X),V=Math.floor(w.image.width*H),be=Math.floor(w.image.height*H),Be=F!==null?F.x:0,me=F!==null?F.y:0;He.setTexture2D(w,0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Be,me,V,be),pe.unbindTexture()},this.copyTextureToTexture=function(w,F,X=null,H=null,V=0,be=0){let Be,me,we,Pe,Ze,ft,Re,pt,Wt;const Lt=w.isCompressedTexture?w.mipmaps[be]:w.image;if(X!==null)Be=X.max.x-X.min.x,me=X.max.y-X.min.y,we=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,Ze=X.min.y,ft=X.isBox3?X.min.z:0;else{const xt=Math.pow(2,-V);Be=Math.floor(Lt.width*xt),me=Math.floor(Lt.height*xt),w.isDataArrayTexture?we=Lt.depth:w.isData3DTexture?we=Math.floor(Lt.depth*xt):we=1,Pe=0,Ze=0,ft=0}H!==null?(Re=H.x,pt=H.y,Wt=H.z):(Re=0,pt=0,Wt=0);const Dt=ue.convert(F.format),un=ue.convert(F.type);let De;F.isData3DTexture?(He.setTexture3D(F,0),De=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(He.setTexture2DArray(F,0),De=N.TEXTURE_2D_ARRAY):(He.setTexture2D(F,0),De=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const xn=pe.getParameter(N.UNPACK_ROW_LENGTH),Et=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),ws=pe.getParameter(N.UNPACK_SKIP_PIXELS),fn=pe.getParameter(N.UNPACK_SKIP_ROWS),Io=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,Lt.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Lt.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Pe),pe.pixelStorei(N.UNPACK_SKIP_ROWS,Ze),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,ft);const Xi=w.isDataArrayTexture||w.isData3DTexture,Is=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){const xt=Ne.get(w),ln=Ne.get(F),Yn=Ne.get(xt.__renderTarget),Qt=Ne.get(ln.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,Yn.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let en=0;en<we;en++)Xi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(w).__webglTexture,V,ft+en),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ne.get(F).__webglTexture,be,Wt+en)),N.blitFramebuffer(Pe,Ze,Pe+Be,Ze+me,Re,pt,Re+Be,pt+me,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||w.isRenderTargetTexture||Ne.has(w)){const xt=Ne.get(w),ln=Ne.get(F);pe.bindFramebuffer(N.READ_FRAMEBUFFER,T),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,U);for(let Yn=0;Yn<we;Yn++)Xi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,V,ft+Yn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,xt.__webglTexture,V),Is?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ln.__webglTexture,be,Wt+Yn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ln.__webglTexture,be),V!==0?N.blitFramebuffer(Pe,Ze,Pe+Be,Ze+me,Re,pt,Re+Be,pt+me,N.COLOR_BUFFER_BIT,N.NEAREST):Is?N.copyTexSubImage3D(De,be,Re,pt,Wt+Yn,Pe,Ze,Be,me):N.copyTexSubImage2D(De,be,Re,pt,Pe,Ze,Be,me);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Is?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(De,be,Re,pt,Wt,Be,me,we,Dt,un,Lt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(De,be,Re,pt,Wt,Be,me,we,Dt,Lt.data):N.texSubImage3D(De,be,Re,pt,Wt,Be,me,we,Dt,un,Lt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,be,Re,pt,Be,me,Dt,un,Lt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,be,Re,pt,Lt.width,Lt.height,Dt,Lt.data):N.texSubImage2D(N.TEXTURE_2D,be,Re,pt,Be,me,Dt,un,Lt);pe.pixelStorei(N.UNPACK_ROW_LENGTH,xn),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Et),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,ws),pe.pixelStorei(N.UNPACK_SKIP_ROWS,fn),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,Io),be===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&N.generateMipmap(De),pe.unbindTexture()},this.initRenderTarget=function(w){Ne.get(w).__webglFramebuffer===void 0&&He.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?He.setTextureCube(w,0):w.isData3DTexture?He.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?He.setTexture2DArray(w,0):He.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){Q=0,O=0,$=null,pe.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}const wS={infantry:"/test/assets/tf93-quillbacks.webp",aateam:"/test/assets/tf93-quillbacks.webp",antiarmor:"/test/assets/tf93-quillbacks.webp",abrams:"/test/assets/tf93-ironclaw.webp",heli:"/test/assets/tf93-skyclaw.webp",tiltrotor:"/test/assets/tf93-skyclaw.webp",gunship:"/test/assets/tf93-skyclaw.webp",howitzer:"/test/assets/tf93-barrage.webp",engineer:"/test/assets/tf93-diggers.webp",depot:"/test/assets/tf93-packbear.webp",fuel:"/test/assets/tf93-packbear.webp",lab:"/test/assets/tf93-packbear.webp",recon:"/test/assets/tf93-ghostquill.webp",drone:"/test/assets/tf93-ghostquill.webp",sniper:"/test/assets/tf93-ghostquill.webp"},IS={infantry:"/test/assets/sg71-ironwall.webp",aateam:"/test/assets/sg71-ironwall.webp",antiarmor:"/test/assets/sg71-ironwall.webp",abrams:"/test/assets/sg71-thunderfist.webp",heli:"/test/assets/sg71-redhawk.webp",tiltrotor:"/test/assets/sg71-redhawk.webp",gunship:"/test/assets/sg71-redhawk.webp",howitzer:"/test/assets/sg71-mountainfire.webp",engineer:"/test/assets/sg71-stonebridge.webp",depot:"/test/assets/sg71-silkroad.webp",fuel:"/test/assets/sg71-silkroad.webp",lab:"/test/assets/sg71-silkroad.webp",recon:"/test/assets/sg71-silentwind.webp",drone:"/test/assets/sg71-silentwind.webp",sniper:"/test/assets/sg71-silentwind.webp"};function lg(i){return IS[i]??"/test/assets/sg71-main.webp"}function CS(i,e){return(()=>{try{const n=localStorage.getItem("af-faction")==="china";return e===0?n:!n}catch{return e===1}})()?lg(i):wS[i]??"/test/assets/tf93-patch.webp"}const Ir=160;class TS{root=new $e;chips=new Map;bars;counts=new Map;dummy=new Tt;textures=new Map;used=new Map;countUsed=new Map;placed=[];hpGood=new Le(8244842);hpLow=new Le(13919562);constructor(){const e=new wt(2.1,.28),t=new ze({color:16777215,depthWrite:!1,depthTest:!1});this.bars=new sn(e,t,Ir),this.bars.instanceMatrix.setUsage(vl),this.bars.frustumCulled=!1,this.root.add(this.bars)}sync(e,t,n,s,r,a=1,o=0){this.used.clear(),this.countUsed.clear(),this.placed.length=0;let l=0;const c=t>.04;if(this.root.visible=c,!c){for(const d of this.chips.values())d.count=0;this.bars.count=0;for(const d of this.counts.values())d.count=0;return}for(const d of e){if(!d.alive||!n(d))continue;const h=CS(d.kind,d.team),u=this.meshFor(h),f=this.used.get(h)??0;if(f>=Ir)continue;this.used.set(h,f+1);let p=0,m=0;for(let b=0;b<this.placed.length;b++){const v=this.placed[b];Math.hypot(v.x-d.x,v.z-d.z)<2.4&&(p+=.85,m+=b%2===0?.55:-.55)}this.placed.push({x:d.x,z:d.z});const g=s.position.distanceTo(this.dummy.position.set((d.x+p)*a,(d.y+1.8)*a+o,(d.z+m)*a)),A=s,x=2*g*Math.tan(gt.degToRad(A.fov)/2)/Math.max(1,r),_=Math.max(d.kind==="hq"?4.2:2.8,36*x/Math.max(.02,a));this.dummy.position.set(d.x+p,d.y+_*.55,d.z+m),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(_),this.dummy.updateMatrix(),u.setMatrixAt(f,this.dummy.matrix);const E=u.material;E.opacity=t;const y=Math.max(0,Math.min(1,d.hp/Math.max(1,d.hpMax)));this.dummy.position.set(d.x+p,d.y+_*1.15,d.z+m),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.set(Math.max(.08,y)*_*.7,_*.16,1),this.dummy.updateMatrix(),this.bars.setMatrixAt(l,this.dummy.matrix),this.bars.setColorAt(l,y>.45?this.hpGood:this.hpLow),l+=1;const M=d.members?d.members.filter(b=>b>0).length:1;if((d.rank??0)>0){const b=this.countMesh(10+(d.rank??0)),v=this.countUsed.get(10+(d.rank??0))??0;v<Ir&&(this.countUsed.set(10+(d.rank??0),v+1),this.dummy.position.set(d.x+p-_*.38,d.y+_*.95,d.z+m),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(_*.34),this.dummy.updateMatrix(),b.setMatrixAt(v,this.dummy.matrix))}if(M>0){const b=this.countMesh(Math.min(9,M)),v=this.countUsed.get(M)??0;v<Ir&&(this.countUsed.set(M,v+1),this.dummy.position.set(d.x+p+_*.38,d.y+_*.2,d.z+m),this.dummy.quaternion.copy(s.quaternion),this.dummy.scale.setScalar(_*.38),this.dummy.updateMatrix(),b.setMatrixAt(v,this.dummy.matrix))}}for(const[d,h]of this.chips)h.count=this.used.get(d)??0,h.instanceMatrix.needsUpdate=!0;this.bars.count=l,this.bars.instanceMatrix.needsUpdate=!0,this.bars.instanceColor&&(this.bars.instanceColor.needsUpdate=!0);for(const[d,h]of this.counts)h.count=this.countUsed.get(d)??0,h.instanceMatrix.needsUpdate=!0}countMesh(e){let t=this.counts.get(e);if(t)return t;const n=new qi(BS(e));return n.colorSpace=yt,t=new sn(new wt(1,1),new ze({map:n,transparent:!0,depthWrite:!1}),Ir),t.instanceMatrix.setUsage(vl),t.frustumCulled=!1,t.count=0,this.counts.set(e,t),this.root.add(t),t}meshFor(e){let t=this.chips.get(e);if(t)return t;const n=this.texture(e),s=new ze({map:n,transparent:!0,depthWrite:!1,side:zt});return t=new sn(new wt(1,1),s,Ir),t.instanceMatrix.setUsage(vl),t.frustumCulled=!1,t.count=0,this.chips.set(e,t),this.root.add(t),t}texture(e){const t=this.textures.get(e);if(t)return t;const n=new hc().load(e);return n.colorSpace=yt,this.textures.set(e,n),n}}function BS(i){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");return t.clearRect(0,0,64,64),t.fillStyle="rgba(12,14,16,.72)",t.beginPath(),t.arc(32,32,28,0,Math.PI*2),t.fill(),t.fillStyle="#f4efe4",t.font="700 36px sans-serif",t.textAlign="center",t.textBaseline="middle",i>9?(t.fillStyle="#e0c27a",t.font="700 28px sans-serif",t.fillText(`★${i-10}`,32,34)):t.fillText(String(i),32,34),e}const RS={infantry:"/test/assets/tf93-quillbacks.webp",abrams:"/test/assets/tf93-ironclaw.webp",heli:"/test/assets/tf93-skyclaw.webp",tiltrotor:"/test/assets/tf93-skyclaw.webp",gunship:"/test/assets/tf93-skyclaw.webp",howitzer:"/test/assets/tf93-barrage.webp",engineer:"/test/assets/tf93-diggers.webp",depot:"/test/assets/tf93-packbear.webp",fuel:"/test/assets/tf93-packbear.webp",lab:"/test/assets/tf93-packbear.webp",recon:"/test/assets/tf93-ghostquill.webp",drone:"/test/assets/tf93-ghostquill.webp",sniper:"/test/assets/tf93-ghostquill.webp"};function Cr(i){const t=Cl()==="china"?lg(i):RS[i];return t?`<img class="unit-patch" src="${t}" alt="">`:""}class DS{root;mini;supplies;fuel;army;points;toast;artyBtn;overlay;pauseMenu;fpsPad;reticle;handlers;fpsHeld={f:0,t:0,fire:!1};constructor(e,t){this.handlers=t,this.root=document.createElement("div"),this.root.className="rts-hud",this.root.innerHTML=`
      <div class="rts-top">
        <div class="rts-strip">
          <span data-k="sup"><i class="hud-ico" aria-hidden="true">▣</i><b>0</b></span>
          <span data-k="fuel"><i class="hud-ico" aria-hidden="true">●</i><b>0</b></span>
          <span data-k="army"><i class="hud-ico" aria-hidden="true">▲</i><b>0/60</b></span>
          <span data-k="pts"><i class="hud-ico" aria-hidden="true">⚑</i><b>0/3</b></span>
          <span class="rts-side" data-k="side"><img class="unit-patch" src="/test/assets/tf93-patch.webp" alt="">TF93</span>
        </div>
        <button type="button" class="rts-pause" data-act="pause" aria-label="Pause">❚❚</button>
      </div>
      <canvas class="rts-mini" width="256" height="256"></canvas>
      <div class="rts-squads">
        <button type="button" data-squad="0">1</button>
        <button type="button" data-squad="1">2</button>
        <button type="button" data-squad="2">3</button>
      </div>
      <div class="rts-units"></div>
      <div class="rts-bar">
        <button type="button" data-act="allArmy"><i class="hud-ico" aria-hidden="true">▦</i><span>All Army</span></button>
        <button type="button" data-act="deselect"><i class="hud-ico" aria-hidden="true">○</i><span>Deselect</span></button>
        <button type="button" data-act="artillery"><i class="hud-ico" aria-hidden="true">✸</i><span>Artillery</span></button>
      </div>
      <aside class="rts-reyes" hidden>
        <strong>Captain Reyes</strong>
        <p data-reyes-line></p>
        <small data-reyes-hint></small>
      </aside>
      <section class="rts-build" hidden>
        <div class="rts-build-head">
          <h2>Build</h2>
          <button type="button" class="rts-build-x" data-act="closeBuild" aria-label="Close build menu">×</button>
        </div>
        <div class="rts-build-list"></div>
        <button type="button" data-act="cancelBuild" hidden>Cancel and refund</button>
      </section>
      <div class="rts-powers">
        <button type="button" data-power="bunker"><span class="pow-ico" aria-hidden="true">▣</span><span>Bunker</span></button>
        <button type="button" data-power="smoke"><span class="pow-ico" aria-hidden="true">◌</span><span>Smoke</span></button>
        <button type="button" data-power="repair"><span class="pow-ico" aria-hidden="true">✚</span><span>Repair</span></button>
        <button type="button" data-power="resupply"><span class="pow-ico" aria-hidden="true">▤</span><span>Supply</span></button>
      </div>
      <p class="rts-toast" hidden></p>
      <p class="rts-tip" hidden></p>
      <p class="rts-bark" hidden></p>
      <div class="rts-fps" hidden>
        <div class="rts-reticle"></div>
        <button type="button" class="rts-back" data-act="table">Back to Table</button>
        <div class="rts-thumbs">
          <button type="button" data-fps="fl">Turn L</button>
          <button type="button" data-fps="f">Move</button>
          <button type="button" data-fps="fr">Turn R</button>
          <button type="button" data-fps="fire">Fire</button>
        </div>
      </div>
      <section class="rts-pause-menu" hidden>
        <h2>Paused</h2>
        <button type="button" data-act="resume">Resume</button>
        <button type="button" data-act="settings">Settings</button>
        <button type="button" data-act="quit">Quit to Menu</button>
        <div class="rts-quit-confirm" hidden>
          <p>Quit to the menu?</p>
          <button type="button" data-act="quitYes">Quit</button>
          <button type="button" data-act="quitNo">Cancel</button>
        </div>
      </section>
      <section class="rts-end" hidden>
        <h2></h2>
        <img class="ops-emblem end-patch" src="/test/assets/sg71-main.webp" alt="Strike Group 71">
        <p class="rts-stats" data-stats></p>
        <button type="button" data-act="again">Rematch</button>
        <button type="button" data-act="quitYes">Quit to Menu</button>
        <button type="button" data-act="memorial" hidden>Memorial</button>
      </section>`,e.appendChild(this.root),this.supplies=this.root.querySelector("[data-k=sup]"),this.fuel=this.root.querySelector("[data-k=fuel]"),this.army=this.root.querySelector("[data-k=army]"),this.points=this.root.querySelector("[data-k=pts]"),this.toast=this.root.querySelector(".rts-toast"),this.artyBtn=this.root.querySelector("[data-act=artillery]"),this.overlay=this.root.querySelector(".rts-end"),this.pauseMenu=this.root.querySelector(".rts-pause-menu"),this.fpsPad=this.root.querySelector(".rts-fps"),this.reticle=this.root.querySelector(".rts-reticle"),this.mini=this.root.querySelector(".rts-mini"),this.bind(),this.bindTips()}hqTier=0;bindTips(){const e=this.root.querySelector(".rts-tip");let t=0;const n=(r,a,o)=>{const l=ub(r,this.hqTier);l&&(e.hidden=!1,e.textContent=l,e.style.left=`${Math.min(window.innerWidth-240,Math.max(8,a))}px`,e.style.top=`${Math.max(8,o-48)}px`)},s=()=>{e.hidden=!0};this.root.addEventListener("pointerover",r=>{if(r.pointerType!=="mouse")return;const a=r.target.closest("button");a&&n(a,r.clientX,r.clientY)}),this.root.addEventListener("pointerout",r=>{r.pointerType==="mouse"&&s()}),this.root.addEventListener("pointerdown",r=>{if(r.pointerType==="mouse")return;const a=r.target.closest("button");a&&(t=window.setTimeout(()=>n(a,r.clientX,r.clientY),450))}),this.root.addEventListener("pointerup",()=>window.clearTimeout(t)),this.root.addEventListener("pointercancel",()=>{window.clearTimeout(t),s()})}bind(){this.root.querySelectorAll("[data-act]").forEach(a=>{a.addEventListener("click",o=>{o.stopPropagation();const l=a.dataset.act;l==="pause"&&this.handlers.pause(),l==="allArmy"&&this.handlers.allArmy(),l==="deselect"&&this.handlers.deselect(),l==="upgrade"&&this.handlers.upgrade(),l==="cancelBuild"&&this.handlers.cancelBuild(),l==="closeBuild"&&this.handlers.closeBuild(),(l==="depot"||l==="fuel"||l==="barracks"||l==="motor"||l==="airfield"||l==="intel"||l==="lab")&&this.handlers.build(l),l==="artillery"&&this.handlers.artillery(),l==="resume"&&this.handlers.resume(),l==="settings"&&this.handlers.settings(),l==="quit"&&(this.root.querySelector(".rts-quit-confirm").hidden=!1),l==="quitNo"&&(this.root.querySelector(".rts-quit-confirm").hidden=!0),l==="quitYes"&&this.handlers.quit(),l==="memorial"&&this.handlers.memorial(),l==="again"&&this.handlers.playAgain(),l==="table"&&this.handlers.backToTable()})}),this.root.querySelectorAll("[data-squad]").forEach(a=>{let o=0,l=!1;a.addEventListener("pointerdown",c=>{c.stopPropagation(),l=!1,o=window.setTimeout(()=>{l=!0,this.handlers.saveSquad(Number(a.dataset.squad))},450)}),a.addEventListener("pointerup",c=>{c.stopPropagation(),window.clearTimeout(o),l||this.handlers.recallSquad(Number(a.dataset.squad))})}),this.root.querySelector(".rts-units")?.addEventListener("click",a=>{const o=a.target.closest("button");if(!o?.dataset.unit)return;a.stopPropagation();const l=a.target.closest("[data-reinforce]");if(l?.dataset.reinforce){a.stopPropagation(),this.handlers.reinforce(l.dataset.reinforce);return}this.handlers.selectKind(o.dataset.unit)});const e=this.root.querySelector(".rts-build");let t=0;e?.addEventListener("pointerdown",a=>{t=a.clientY}),e?.addEventListener("pointerup",a=>{a.clientY-t>56&&this.handlers.closeBuild()});const n=a=>{const o=a.target.closest("button");if(!o)return;a.stopPropagation();const l=o.dataset.act;l==="upgrade"&&this.handlers.upgrade(),l==="cancelBuild"&&this.handlers.cancelBuild(),l==="closeBuild"&&this.handlers.closeBuild(),(l==="depot"||l==="fuel"||l==="barracks"||l==="motor"||l==="airfield"||l==="intel"||l==="lab")&&this.handlers.build(l),l==="recruit"&&this.handlers.recruit(),l==="produce"&&o.dataset.kind&&this.handlers.produce(o.dataset.kind),l==="turret"&&this.handlers.turret(),(l==="gun"||l==="grenade"||l==="at"||l==="aa")&&this.handlers.turretUpgrade(l),l==="research"&&o.dataset.kind&&this.handlers.research(o.dataset.kind)};let s=!1;e?.addEventListener("click",a=>{if(s){s=!1,a.stopPropagation();return}n(a)}),e?.addEventListener("pointerup",a=>{a.pointerType!=="mouse"&&(a.clientY-t>56||(s=!0,n(a)))}),this.root.querySelectorAll("[data-power]").forEach(a=>{a.addEventListener("click",o=>{o.stopPropagation(),this.handlers.power(a.dataset.power)})}),this.mini.addEventListener("pointerdown",a=>{a.stopPropagation();const o=this.mini.getBoundingClientRect(),l=(a.clientX-o.left)/o.width,c=1-(a.clientY-o.top)/o.height;this.handlers.minimap(l,c)});const r=(a,o,l)=>{a.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),o()}),a.addEventListener("pointerup",l),a.addEventListener("pointerleave",l),a.addEventListener("pointercancel",l)};r(this.root.querySelector("[data-fps=f]"),()=>this.fpsHeld.f=1,()=>this.fpsHeld.f=0),r(this.root.querySelector("[data-fps=fl]"),()=>this.fpsHeld.t=1,()=>this.fpsHeld.t=0),r(this.root.querySelector("[data-fps=fr]"),()=>this.fpsHeld.t=-1,()=>this.fpsHeld.t=0),r(this.root.querySelector("[data-fps=fire]"),()=>this.fpsHeld.fire=!0,()=>this.fpsHeld.fire=!1)}paint(e){this.hqTier=e.hqTier[0];const t=window.innerWidth<700;this.supplies.querySelector("b").textContent=String(Math.floor(e.supplies[0])),this.fuel.querySelector("b").textContent=String(Math.floor(e.fuel[0])),this.army.querySelector("b").textContent=`${sc(e,0)}/${e.armyCap}`,this.paintBuild(e),this.points.querySelector("b").textContent=`${R0(e)}/3`,this.supplies.title="Supply",this.fuel.title="Fuel",this.army.title="Army",this.points.title="Flags";const n=this.root.querySelector("[data-k=side]"),s=n.querySelector("img");s.src=yu(Cl()),n.lastChild.textContent=Km(Cl());const r=this.artyBtn.querySelector("span");r&&(r.textContent=e.artilleryCd>0?`${Math.ceil(e.artilleryCd)}s`:e.artilleryArmed?"Tap target":"Artillery"),this.toast.hidden=!e.toast||e.fps,this.toast.textContent=e.fps?"":e.toast,this.pauseMenu.hidden=!e.paused||this.root.classList.contains("settings-open"),this.root.classList.toggle("paused",e.paused),this.root.classList.toggle("ended",e.winner!==null),this.root.classList.toggle("ended",e.winner!==null),this.fpsPad.hidden=!e.fps,this.root.classList.toggle("in-fps",e.fps);const a=e.units.find(o=>o.id===e.fpsUnitId);if(this.reticle.classList.toggle("tank",a?.kind==="abrams"),e.winner!==null){this.overlay.hidden=!1;const o=bh(On(1));this.overlay.querySelector("h2").textContent=e.winner===0?`Victory over ${o}`:`Defeat — ${o}`;const l=this.overlay.querySelector(".end-patch");l&&(l.src=yu(On(1)));const c=Math.floor(e.time/60),d=Math.floor(e.time%60).toString().padStart(2,"0");this.overlay.querySelector("[data-stats]").textContent=`Time ${c}:${d}  ·  Built ${e.tally.built[0]}  ·  Lost ${e.tally.lost[0]}  ·  Destroyed ${e.tally.killed[0]}  ·  Supply ${Math.floor(e.tally.supply[0])}  ·  Fuel ${Math.floor(e.tally.fuel[0])}  ·  Powers ${e.tally.powers[0]}`;const h=this.overlay.querySelector("[data-act=memorial]");h.hidden=e.winner!==1}else this.overlay.hidden=!0;this.root.querySelectorAll("[data-power]").forEach(o=>{const l=o.dataset.power,c=Bl[l],d=e.hqTier[0]<c.tier||!e.units.some(p=>p.alive&&p.team===0&&p.kind==="intel"),h=Math.ceil(e.powerCd[0][l]??0);o.disabled=d,o.classList.toggle("locked",d),o.classList.toggle("armed",e.armedPower===l);const u=o.querySelector(".pow-ico")?.outerHTML??"",f=l==="bunker"?"Bunker":l==="smoke"?"Smoke":l==="repair"?"Repair":"Resupply";o.innerHTML=`${u} ${d?`${f} T${c.tier}`:h>0?`${f} ${h}s`:f}`}),this.drawMini(e),this.paintUnits(e)}showBark(e){const t=this.root.querySelector(".rts-bark");t.hidden=!1,t.textContent=e,window.clearTimeout(t.hideAt),t.hideAt=window.setTimeout(()=>{t.hidden=!0},2200)}showReyes(e,t,n,s){const r=this.root.querySelector(".rts-reyes");r.hidden=!e,r.querySelector("[data-reyes-line]").textContent=e,r.querySelector("[data-reyes-hint]").textContent=t,this.root.querySelectorAll(".tut-hot").forEach(a=>a.classList.remove("tut-hot")),s&&n&&this.root.querySelector(n)?.classList.add("tut-hot")}paintUnits(e){const t=this.root.querySelector(".rts-units"),n=[...new Set(e.units.filter(o=>o.alive&&o.team===0&&o.kind!=="hq"&&o.kind!=="depot"&&o.kind!=="fuel"&&o.kind!=="barracks"&&o.kind!=="motor"&&o.kind!=="airfield"&&o.kind!=="intel"&&o.kind!=="lab"&&o.kind!=="turret"&&o.kind!=="bunker").map(o=>o.kind))],s=e.units.filter(o=>o.alive&&o.team===0&&o.kind==="infantry"),r=s.map(o=>(o.members??[]).map(l=>l>0?"1":"0").join("")+(o.reinforceLeft??0).toFixed(0)).join("|"),a=`${n.join(",")}|${r}`;t.dataset.key!==a&&(t.dataset.key=a,t.innerHTML=n.map(o=>{const l=o==="infantry"?s[0]:void 0,c=l?.classes?.map((u,f)=>{const p=l.ranks?.[f]??0,m=l.leader===f?" lead":"",g=`${p===3?"Sgt":p===2?"Cpl":p===1?"LCpl":"Pvt"} ${u}`;return`<i class="cls${(l.members?.[f]??0)>0?"":" dead"}${m}" title="${g}">${u[0].toUpperCase()}</i>`}).join("")??"",d=s.some(u=>u.members?.some(f=>f<=0)),h=o==="infantry"&&d?'<button type="button" class="reinforce" data-reinforce="infantry">Reinforce</button>':"";return`<div class="unit-card"><button type="button" data-unit="${o}">${Cr(o)}<span>${is(o,0)}</span>${c?`<span class="class-row">${c}</span>`:""}</button>${h}</div>`}).join(""))}paintBuild(e){const t=this.root.querySelector(".rts-build"),n=e.buildPad!==null||e.selectedTurret!==null;if(t.hidden=!n||e.fps,this.root.classList.toggle("build-open",n&&!e.fps),!n)return;const s=e.jobs.find(_=>_.team===0&&_.pad===e.buildPad),r=e.buildPad===null?null:ki(e,0).find(_=>_.id===e.buildPad)??null,a=r?e.units.find(_=>_.alive&&_.team===0&&_.kind==="barracks"&&Math.hypot(_.x-r.x,_.z-r.z)<2.4):void 0,o=t.querySelector(".rts-build-list"),l=e.rallyBuilding!==null&&e.units.find(_=>_.id===e.rallyBuilding)?.kind==="hq",c=[e.buildPad,e.selectedTurret,e.rallyBuilding,e.hqTier[0],s?.kind??"",e.queues.map(_=>`${_.barracksId}:${_.kind}`).join(","),l?1:0,a?.id??0].join("|");if(t.dataset.sig===c)return;if(t.dataset.sig=c,e.selectedTurret!==null){o.innerHTML=`<button type="button" data-act="gun">Upgrade gun</button>
        <button type="button" data-act="grenade">Grenade add-on  300 Fuel</button>
        <button type="button" data-act="at">Anti-Tank add-on  300 Fuel</button>
        <button type="button" data-act="aa">Anti-Air add-on  300 Fuel</button>`;return}const d=l?void 0:r?e.units.find(_=>_.alive&&_.team===0&&(_.kind==="motor"||_.kind==="airfield")&&Math.hypot(_.x-r.x,_.z-r.z)<2.4):void 0;if(d){const _=e.queues.find(y=>y.barracksId===d.id),E=Td.filter(y=>y.from===d.kind);o.innerHTML=E.map(y=>{const M=e.hqTier[0]<y.tier;return`<button type="button" data-act="produce" data-kind="${y.kind}" ${M||_?"disabled":""}>${Cr(y.kind)}${M?`${is(y.kind,0)}  locked until HQ T${y.tier}`:`${is(y.kind,0)}  ${y.supply} Supply  ${y.time}s`}</button>`}).join("")+ad(e,d.kind)+(_?`<p>Building ${Math.ceil(_.left)}s</p>`:"<p>Tap the ground to set the rally point</p>");return}if(e.rallyBuilding!==null&&e.units.find(_=>_.id===e.rallyBuilding)?.kind==="lab"){o.innerHTML=ad(e,"lab");return}if(a&&!l){const _=e.queues.find(M=>M.barracksId===a.id),E=!!_,y=Td.filter(M=>M.from==="barracks").map(M=>{const b=e.hqTier[0]<M.tier;return`<button type="button" data-act="produce" data-kind="${M.kind}" ${b||E?"disabled":""}>${Cr(M.kind)}${b?`${is(M.kind,0)}  locked until HQ T${M.tier}`:`${is(M.kind,0)}  ${M.supply} Supply  ${M.time}s`}</button>`}).join("");o.innerHTML=`<button type="button" data-act="recruit" ${_?"disabled":""}>${Cr("infantry")}${is("infantry",0)}  150 Supply  20s</button>`+y+ad(e,"barracks")+(_?`<p>Recruiting ${Math.ceil(_.left)}s</p>`:"<p>Rally is in front of the Barracks</p>");return}const h=e.jobs.find(_=>_.team===0&&_.kind==="upgrade"),u=200+(e.units.filter(_=>_.alive&&_.team===0&&_.kind==="fuel").length+e.jobs.filter(_=>_.team===0&&_.kind==="fuel").length)*300,f=[["depot","Supply Depot  150 Supply  20s",!1],["fuel",`Fuel Depot  ${u} Supply  25s`,!1],["barracks","Barracks  150 Supply  25s",!1],["motor",e.hqTier[0]>=1?"Motor Pool  175 Supply  30s":"Motor Pool  locked until HQ T1",e.hqTier[0]<1],["airfield",e.hqTier[0]>=1?"Airfield  200 Supply  35s":"Airfield  locked until HQ T1",e.hqTier[0]<1],["intel",e.hqTier[0]>=1?"Intel Center  250 Supply  100 Fuel  35s":"Intel Center  locked until HQ T1",e.hqTier[0]<1],["lab",e.hqTier[0]>=1?"R&D and Logistics Lab  300 Supply  150 Fuel  40s":"R&D and Logistics Lab  locked until HQ T1",e.hqTier[0]<1]],p=e.hqTier[0]===0?"Upgrade HQ T1  400 Fuel  45s":e.hqTier[0]===1?"Upgrade HQ T2  1000 Fuel  75s":e.hqTier[0]===2?"Upgrade HQ T3  1500 Fuel  100s":"HQ T3",m=e.hqTier[0]>=1?'<button type="button" data-act="turret">Turret  300 Supply</button>':'<button type="button" disabled>Turret  locked until HQ T1</button>',g=l?e.units.find(_=>_.id===e.rallyBuilding&&_.alive):void 0,A=g?e.queues.find(_=>_.barracksId===g.id):void 0,x=g?`<button type="button" data-act="produce" data-kind="recon" ${A?"disabled":""}>${Cr("recon")}${is("recon",0)}  100 Supply  15s</button>${A?`<p>Building ${Math.ceil(A.left)}s</p>`:""}`:"";o.innerHTML=x+f.map(([_,E,y])=>{const M=y?E:s?"Pad is busy":e.supplies[0]<(_==="fuel"?u:_==="depot"||_==="barracks"?150:_==="motor"?175:_==="airfield"?200:_==="intel"?250:300)?"Not enough Supply":_==="intel"&&e.fuel[0]<100||_==="lab"&&e.fuel[0]<150?"Not enough Fuel":"";return`<button type="button" data-act="${_}" data-why="${M}" ${M?'aria-disabled="true"':""}>${Cr(_)}${E}</button>`}).join("")+`<button type="button" data-act="upgrade" ${h||e.hqTier[0]>=3?"disabled":""}>${h?`HQ upgrade ${Math.ceil(h.left)}s`:p}</button>`+m+(s?`<p>Building ${Math.ceil(s.left)}s</p>`:""),t.querySelector("[data-act=cancelBuild]").hidden=!s}drawMini(e){const t=this.mini.getContext("2d"),n=this.mini.width,s=this.mini.height;t.fillStyle="#2c3824",t.fillRect(0,0,n,s);const r=n/ni,a=s/ei;for(let c=0;c<ei;c++)for(let d=0;d<ni;d++){const h=-46+(d+.5)*2,u=-54+(c+.5)*2,f=zr(e,h,u);f!==2&&(t.fillStyle=f===1?"rgba(8,10,8,.42)":"rgba(4,6,5,.88)",t.fillRect(d*r,(ei-1-c)*a,r+.5,a+.5))}t.fillStyle="#6a6244",t.fillRect(n*.47,8,n*.06,s-16);const o=c=>(c+Ve.halfX)/(Ve.halfX*2)*n,l=c=>(1-(c+Ve.halfZ)/(Ve.halfZ*2))*s;for(const c of e.flags)t.fillStyle=c.owner===0?"#4d8ad4":c.owner===1?"#c45a48":"#d8c48a",c.id===1?(t.fillRect(o(c.x)-3,l(c.z)-8,6,14),t.fillRect(o(c.x)-7,l(c.z)-8,14,3)):(t.beginPath(),t.arc(o(c.x),l(c.z),6,0,Math.PI*2),t.fill());for(const c of e.expansions){const d=As[c.id];zr(e,d.x,d.z)!==0&&(t.fillStyle=c.owner===0?"#65c5df":c.owner===1?"#c45a48":"#dda95e",t.fillRect(o(d.x)-5,l(d.z)-5,10,10))}for(const c of e.units){if(!c.alive||c.team===1&&zr(e,c.x,c.z)!==2)continue;t.fillStyle=Jm(c.team);const d=c.kind==="hq"?5:3;t.fillRect(o(c.x)-d/2,l(c.z)-d/2,d,d)}}destroy(){this.root.remove()}}function ad(i,e){const t=i.researchJobs.find(n=>n.team===0);return j0(e).map(n=>{const s=Tl[n],r=i.hqTier[0]<s.tier,a=t?.id===n;return`<button type="button" data-act="research" data-kind="${n}" ${r||t?"disabled":""}>${r?`${s.name}  locked until HQ T${s.tier}`:a?`${s.name}  ${Math.ceil(t.left)}s`:`${s.name}  ${s.supply} Supply  ${s.fuel} Fuel  ${s.time}s`}</button>`}).join("")}class LS extends c_{constructor(e){super(e),this.type=Pt}parse(e){const a=function(v,C){switch(v){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},h=function(v,C,I){C=C||1024;let D=v.pos,k=-1,T=0,U="",Q=String.fromCharCode.apply(null,new Uint16Array(v.subarray(D,D+128)));for(;0>(k=Q.indexOf(`
`))&&T<C&&D<v.byteLength;)U+=Q,T+=Q.length,D+=128,Q=String.fromCharCode.apply(null,new Uint16Array(v.subarray(D,D+128)));return-1<k?(v.pos+=T+k+1,U+Q.slice(0,k)):!1},u=function(v){const C=/^#\?(\S+)/,I=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,R=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*FORMAT=(\S+)\s*$/,k=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,T={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let U,Q;for((v.pos>=v.byteLength||!(U=h(v)))&&a(1,"no header found"),(Q=U.match(C))||a(3,"bad initial token"),T.valid|=1,T.programtype=Q[1],T.string+=U+`
`;U=h(v),U!==!1;){if(T.string+=U+`
`,U.charAt(0)==="#"){T.comments+=U+`
`;continue}if((Q=U.match(I))&&(T.gamma=parseFloat(Q[1])),(Q=U.match(R))&&(T.exposure=parseFloat(Q[1])),(Q=U.match(D))&&(T.valid|=2,T.format=Q[1]),(Q=U.match(k))&&(T.valid|=4,T.height=parseInt(Q[1],10),T.width=parseInt(Q[2],10)),T.valid&2&&T.valid&4)break}return T.valid&2||a(3,"missing format specifier"),T.valid&4||a(3,"missing image size specifier"),T},f=function(v,C,I){const R=C;if(R<8||R>32767||v[0]!==2||v[1]!==2||v[2]&128)return new Uint8Array(v);R!==(v[2]<<8|v[3])&&a(3,"wrong scanline width");const D=new Uint8Array(4*C*I);D.length||a(4,"unable to allocate buffer space");let k=0,T=0;const U=4*R,Q=new Uint8Array(4),O=new Uint8Array(U);let $=I;for(;$>0&&T<v.byteLength;){T+4>v.byteLength&&a(1),Q[0]=v[T++],Q[1]=v[T++],Q[2]=v[T++],Q[3]=v[T++],(Q[0]!=2||Q[1]!=2||(Q[2]<<8|Q[3])!=R)&&a(3,"bad rgbe scanline format");let G=0,W;for(;G<U&&T<v.byteLength;){W=v[T++];const te=W>128;if(te&&(W-=128),(W===0||G+W>U)&&a(3,"bad scanline data"),te){const xe=v[T++];for(let K=0;K<W;K++)O[G++]=xe}else O.set(v.subarray(T,T+W),G),G+=W,T+=W}const q=R;for(let te=0;te<q;te++){let xe=0;D[k]=O[te+xe],xe+=R,D[k+1]=O[te+xe],xe+=R,D[k+2]=O[te+xe],xe+=R,D[k+3]=O[te+xe],k+=4}$--}return D},p=function(v,C,I,R){const D=v[C+3],k=Math.pow(2,D-128)/255;I[R+0]=v[C+0]*k,I[R+1]=v[C+1]*k,I[R+2]=v[C+2]*k,I[R+3]=1},m=function(v,C,I,R){const D=v[C+3],k=Math.pow(2,D-128)/255;I[R+0]=Go.toHalfFloat(Math.min(v[C+0]*k,65504)),I[R+1]=Go.toHalfFloat(Math.min(v[C+1]*k,65504)),I[R+2]=Go.toHalfFloat(Math.min(v[C+2]*k,65504)),I[R+3]=Go.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const A=u(g),x=A.width,_=A.height,E=f(g.subarray(g.pos),x,_);let y,M,b;switch(this.type){case Kt:b=E.length/4;const v=new Float32Array(b*4);for(let I=0;I<b;I++)p(E,I*4,v,I*4);y=v,M=Kt;break;case Pt:b=E.length/4;const C=new Uint16Array(b*4);for(let I=0;I<b;I++)m(E,I*4,C,I*4);y=C,M=Pt;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:_,data:y,header:A.string,gamma:A.gamma,exposure:A.exposure,type:M,colorSpace:In,minFilter:Rt,magFilter:Rt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class PS extends LS{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}}const Ta=2.7,Ba=1.35;function FS(i,e,t){const n=Math.sin(t),s=Math.cos(t),r=Math.cos(t),a=-Math.sin(t),o=Pr(i+n*Ta,e+s*Ta),l=Pr(i-n*Ta,e-s*Ta),c=Pr(i-r*Ba,e-a*Ba),d=Pr(i+r*Ba,e+a*Ba);return{y:(o+l+c+d)*.25+.02,pitch:Math.atan2(l-o,Ta*2),roll:Math.atan2(d-c,Ba*2)}}function $f(i,e,t,n=7){const s=1-Math.exp(-n*Math.max(0,t));return i+(e-i)*s}function ep(i,e){if(e===Nb)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Zd||e===_A){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===Zd)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function cg(i){const e=new Map,t=new Map,n=i.clone();return dg(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dg(i.children[n],e.children[n],t)}class hg extends Ms{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new OS(t)}),this.register(function(t){return new GS(t)}),this.register(function(t){return new zS(t)}),this.register(function(t){return new jS(t)}),this.register(function(t){return new ZS(t)}),this.register(function(t){return new $S(t)}),this.register(function(t){return new VS(t)}),this.register(function(t){return new qS(t)}),this.register(function(t){return new WS(t)}),this.register(function(t){return new XS(t)}),this.register(function(t){return new QS(t)}),this.register(function(t){return new KS(t)}),this.register(function(t){return new HS(t)}),this.register(function(t){return new YS(t)}),this.register(function(t){return new JS(t)}),this.register(function(t){return new NS(t)}),this.register(function(t){return new tp(t,ct.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new tp(t,ct.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new ew(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=qa.extractUrlBase(e);a=qa.resolveURL(c,this.path)}else a=qa.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Xr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(d){t(d),r.manager.itemEnd(e)},o)}catch(d){o(d)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===ug){try{a[ct.KHR_BINARY_GLTF]=new tw(e)}catch(h){s&&s(h);return}r=JSON.parse(a[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new pw(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let d=0;d<this.pluginCallbacks.length;d++){const h=this.pluginCallbacks[d](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let d=0;d<r.extensionsUsed.length;++d){const h=r.extensionsUsed[d],u=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:a[h]=new US;break;case ct.KHR_DRACO_MESH_COMPRESSION:a[h]=new nw(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:a[h]=new iw;break;case ct.KHR_MESH_QUANTIZATION:a[h]=new sw;break;default:u.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function kS(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Gt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class NS{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const d=new Le(16777215);l.color!==void 0&&d.setRGB(l.color[0],l.color[1],l.color[2],In);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new JA(d),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Zs(d),c.distance=h;break;case"spot":c=new KA(d),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),di(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class US{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return ze}extendParams(e,t,n){const s=[];e.color=new Le(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],In),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,yt))}return Promise.all(s)}}class QS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class OS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ce(r,r)}return Promise.all(s)}}class GS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class zS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class HS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class VS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Le(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],In)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class qS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class WS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Le().setRGB(r[0],r[1],r[2],In),Promise.all(s)}}class XS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class KS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Le().setRGB(r[0],r[1],r[2],In),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,yt)),Promise.all(s)}}class JS{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class YS{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Gt(this.parser,e,this.name)!==null?ri:null}extendMaterialParams(e,t){const n=Gt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class jS{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class ZS{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class $S{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class tp{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,d=s.count,h=s.byteStride,u=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(d,h,u,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(d*h);return a.decodeGltfBuffer(new Uint8Array(f),d,h,u,s.mode,s.filter),f})})}else return null}}class ew{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==zn.TRIANGLES&&c.mode!==zn.TRIANGLE_STRIP&&c.mode!==zn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(d=>(l[c]=d,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const d=c.pop(),h=d.isGroup?d.children:[d],u=c[0].count,f=[];for(const p of h){const m=new Ye,g=new L,A=new on,x=new L(1,1,1),_=new sn(p.geometry,p.material,u);for(let y=0;y<u;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&A.fromBufferAttribute(l.ROTATION,y),l.SCALE&&x.fromBufferAttribute(l.SCALE,y),_.setMatrixAt(y,m.compose(g,A,x));let E=null;for(const y in l)if(y==="_COLOR_0"){const M=l[y];_.instanceColor=new hs(M.array,M.itemSize,M.normalized)}else if(y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"){if(E===null){const b=_.geometry;E=new Ht,E.name=b.name;for(const v in b.attributes)E.setAttribute(v,b.attributes[v]);for(const v in b.morphAttributes)E.morphAttributes[v]=b.morphAttributes[v];b.index!==null&&E.setIndex(b.index),E.morphTargetsRelative=b.morphTargetsRelative;for(const v of b.groups)E.addGroup(v.start,v.count,v.materialIndex);b.boundingBox!==null&&(E.boundingBox=b.boundingBox.clone()),b.boundingSphere!==null&&(E.boundingSphere=b.boundingSphere.clone()),E.drawRange.start=b.drawRange.start,E.drawRange.count=b.drawRange.count,E.userData=Object.assign({},b.userData),_.geometry=E}const M=l[y];E.setAttribute(y,new hs(M.array,M.itemSize,M.normalized))}Tt.prototype.copy.call(_,p),this.parser.assignFinalMaterial(_),f.push(_)}return d.isGroup?(d.clear(),d.add(...f),d):f[0]}))}}const ug="glTF",Ra=12,np={JSON:1313821514,BIN:5130562};class tw{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ra),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-Ra,r=new DataView(e,Ra);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===np.JSON){const c=new Uint8Array(e,Ra+a,o);this.content=n.decode(c)}else if(l===np.BIN){const c=Ra+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class nw{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const d in a){const h=sh[d]||d.toLowerCase();o[h]=a[d]}for(const d in e.attributes){const h=sh[d]||d.toLowerCase();if(a[d]!==void 0){const u=n.accessors[e.attributes[d]],f=Kr[u.componentType];c[h]=f.name,l[h]=u.normalized===!0}}return t.getDependency("bufferView",r).then(function(d){return new Promise(function(h,u){s.decodeDracoFile(d,function(f){for(const p in f.attributes){const m=f.attributes[p],g=l[p];g!==void 0&&(m.normalized=g)}h(f)},o,c,In,u)})})}}class iw{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class sw{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}}class fg extends ca{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,d=s-t,h=(n-t)/d,u=h*h,f=u*h,p=e*c,m=p-c,g=-2*f+3*u,A=f-u,x=1-g,_=A-u+h;for(let E=0;E!==o;E++){const y=a[m+E+o],M=a[m+E+l]*d,b=a[p+E+o],v=a[p+E]*d;r[E]=x*y+_*M+g*b+A*v}return r}}const rw=new on;class aw extends fg{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return rw.fromArray(r).normalize().toArray(r),r}}const zn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Kr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},ip={9728:Ot,9729:Rt,9984:Ph,9985:_l,9986:Na,9987:Qn},sp={33071:Un,33648:Rl,10497:xi},od={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},sh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},es={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},ow={CUBICSPLINE:void 0,LINEAR:ao,STEP:ro},ld={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Qe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ms})),i.DefaultMaterial}function Ds(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function di(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function cw(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,d=e.length;c<d;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,d=e.length;c<d;c++){const h=e[c];if(n){const u=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;a.push(u)}if(s){const u=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;o.push(u)}if(r){const u=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(u)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const d=c[0],h=c[1],u=c[2];return n&&(i.morphAttributes.position=d),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=u),i.morphTargetsRelative=!0,i})}function dw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hw(i){let e;const t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+cd(t.attributes):e=i.indices+":"+cd(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+cd(i.targets[n]);return e}function cd(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function rh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const fw=new Ye;class pw{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new kS,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new hc(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new A_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Xr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ds(r,o,s),di(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,d]of a.children.entries())r(d,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(qa.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=od[s.type],o=Kr[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new wn(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=od[s.type],c=Kr[s.componentType],d=c.BYTES_PER_ELEMENT,h=d*l,u=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let m,g;if(f&&f!==h){const A=Math.floor(u/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+A+":"+s.count;let _=t.cache.get(x);_||(m=new c(o,A*f,s.count*f/d),_=new LA(m,f/d),t.cache.add(x,_)),g=new ho(_,l,u%f/d,p)}else o===null?m=new c(s.count*l):m=new c(o,u,s.count*l),g=new wn(m,l,p);if(s.sparse!==void 0){const A=od.SCALAR,x=Kr[s.sparse.indices.componentType],_=s.sparse.indices.byteOffset||0,E=s.sparse.values.byteOffset||0,y=new x(a[1],_,s.sparse.count*A),M=new c(a[2],E,s.sparse.count*l);o!==null&&(g=new wn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let b=0,v=y.length;b<v;b++){const C=y[b];if(g.setX(C,M[b*l]),l>=2&&g.setY(C,M[b*l+1]),l>=3&&g.setZ(C,M[b*l+2]),l>=4&&g.setW(C,M[b*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=p}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(d){d.flipY=!1,d.name=a.name||o.name||"",d.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(d.name=o.uri);const u=(r.samplers||{})[a.sampler]||{};return d.magFilter=ip[u.magFilter]||Rt,d.minFilter=ip[u.minFilter]||Qn,d.wrapS=sp[u.wrapS]||xi,d.wrapT=sp[u.wrapT]||xi,d.generateMipmaps=!d.isCompressedTexture&&d.minFilter!==Ot&&d.minFilter!==Rt,s.associations.set(d,{textures:e}),d}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,d;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)d=n.getDependency("bufferView",a.bufferView).then(function(u){return new Promise(function(f,p){t.parse(u,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(u){c=!0;const f=new Blob([u],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");d=Promise.resolve(l).then(function(u){return new Promise(function(f,p){let m=f;t.isImageBitmapLoader===!0&&(m=function(g){const A=new Yt(g);A.needsUpdate=!0,f(A)}),t.load(qa.resolveURL(u,r.path),m,void 0,p)})})}const h=d.then(function(u){return c===!0&&o.revokeObjectURL(l),di(u,a),u.userData.mimeType=a.mimeType||uw(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new NA,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new Yh,Kn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Qe}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){const h=s[ct.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),c.push(h.extendParams(o,r,t))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Le(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const u=h.baseColorFactor;o.color.setRGB(u[0],u[1],u[2],In),o.opacity=u[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",h.baseColorTexture,yt)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(u){return u.getMaterialType&&u.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(u){return u.extendMaterialParams&&u.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=zt);const d=r.alphaMode||ld.OPAQUE;if(d===ld.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,d===ld.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==ze&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ce(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==ze&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==ze){const h=r.emissiveFactor;o.emissive=new Le().setRGB(h[0],h[1],h[2],In)}return r.emissiveTexture!==void 0&&a!==ze&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,yt)),Promise.all(c).then(function(){const h=new a(o);return r.name&&(h.name=r.name),di(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ds(s,h,r),h})}createUniqueName(e){const t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return rp(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],d=hw(c),h=s[d];if(h)a.push(h.promise);else{let u;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?u=r(c):u=rp(new Ht,c,t),c.mode===zn.TRIANGLE_STRIP?u=u.then(f=>ep(f,_A)):c.mode===zn.TRIANGLE_FAN&&(u=u.then(f=>ep(f,Zd))),s[d]={primitive:c,promise:u},a.push(u)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const d=a[l].material===void 0?lw(this.cache):this.getDependency("material",a[l].material);o.push(d)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),d=l[l.length-1],h=[];for(let f=0,p=d.length;f<p;f++){const m=d[f],g=a[f];let A;const x=c[f];if(g.mode===zn.TRIANGLES||g.mode===zn.TRIANGLE_STRIP||g.mode===zn.TRIANGLE_FAN||g.mode===void 0){const _=r.isSkinnedMesh===!0,E=m.hasAttribute("skinIndex")&&m.hasAttribute("skinWeight");_&&E===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),A=_&&E?new Fx(m,x):new ie(m,x),A.isSkinnedMesh===!0&&A.normalizeSkinWeights()}else if(g.mode===zn.LINES)A=new Qx(m,x);else if(g.mode===zn.LINE_STRIP)A=new uo(m,x);else if(g.mode===zn.LINE_LOOP)A=new Ox(m,x);else if(g.mode===zn.POINTS)A=new Gx(m,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(A.geometry.morphAttributes).length>0&&dw(A,r),A.name=t.createUniqueName(r.name||"mesh_"+e),di(A,r),g.extensions&&Ds(s,A,g),t.assignFinalMaterial(A),h.push(A)}for(let f=0,p=h.length;f<p;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ds(s,h[0],r),h[0];const u=new $e;r.extensions&&Ds(s,u,r),t.associations.set(u,{meshes:e});for(let f=0,p=h.length;f<p;f++)u.add(h[f]);return u})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Mn(gt.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new uc(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),di(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,d=a.length;c<d;c++){const h=a[c];if(h){o.push(h);const u=new Ye;r!==null&&u.fromArray(r.array,c*16),l.push(u)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Kh(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],d=[];for(let h=0,u=s.channels.length;h<u;h++){const f=s.channels[h],p=s.samplers[f.sampler],m=f.target,g=m.node,A=s.parameters!==void 0?s.parameters[p.input]:p.input,x=s.parameters!==void 0?s.parameters[p.output]:p.output;m.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",A)),l.push(this.getDependency("accessor",x)),c.push(p),d.push(m))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(d)]).then(function(h){const u=h[0],f=h[1],p=h[2],m=h[3],g=h[4],A=[];for(let _=0,E=u.length;_<E;_++){const y=u[_],M=f[_],b=p[_],v=m[_],C=g[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const I=n._createAnimationTracks(y,M,b,v,C);if(I)for(let R=0;R<I.length;R++)A.push(I[R])}const x=new eh(r,void 0,A);return di(x,s),x})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,d=o.length;c<d;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const d=c[0],h=c[1],u=c[2];u!==null&&d.traverse(function(f){f.isSkinnedMesh&&f.bind(u,fw)});for(let f=0,p=h.length;f<p;f++)d.add(h[f]);if(d.userData.pivot!==void 0&&h.length>0){const f=d.userData.pivot,p=h[0];d.pivot=new L().fromArray(f),d.position.x-=f[0],d.position.y-=f[1],d.position.z-=f[2],p.position.set(0,0,0),delete d.userData.pivot}return d})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let d;if(r.isBone===!0?d=new kA:c.length>1?d=new $e:c.length===1?d=c[0]:d=new Tt,d!==c[0])for(let h=0,u=c.length;h<u;h++)d.add(c[h]);if(r.name&&(d.userData.name=r.name,d.name=a),di(d,r),r.extensions&&Ds(n,d,r),r.matrix!==void 0){const h=new Ye;h.fromArray(r.matrix),d.applyMatrix4(h)}else r.translation!==void 0&&d.position.fromArray(r.translation),r.rotation!==void 0&&d.quaternion.fromArray(r.rotation),r.scale!==void 0&&d.scale.fromArray(r.scale);if(!s.associations.has(d))s.associations.set(d,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const h=s.associations.get(d);s.associations.set(d,{...h})}return s.associations.get(d).nodes=e,d}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),di(r,n),n.extensions&&Ds(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let d=0,h=l.length;d<h;d++){const u=l[d];u.parent!==null?r.add(cg(u)):r.add(u)}const c=d=>{const h=new Map;for(const[u,f]of s.associations)(u instanceof Kn||u instanceof Yt)&&h.set(u,f);return d.traverse(u=>{const f=s.associations.get(u);f!=null&&h.set(u,f)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}es[r.path]===es.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let d;switch(es[r.path]){case es.weights:d=fo;break;case es.rotation:d=po;break;case es.translation:case es.scale:d=Xl;break;default:switch(n.itemSize){case 1:d=fo;break;case 2:case 3:default:d=Xl;break}break}const h=s.interpolation!==void 0?ow[s.interpolation]:ao,u=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const m=new d(l[f]+"."+es[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=rh(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof po?aw:fg;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Aw(i,e,t){const n=e.attributes,s=new vi;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),o.normalized){const d=rh(Kr[o.componentType]);s.min.multiplyScalar(d),s.max.multiplyScalar(d)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new L,l=new L;for(let c=0,d=r.length;c<d;c++){const h=r[c];if(h.POSITION!==void 0){const u=t.json.accessors[h.POSITION],f=u.min,p=u.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),u.normalized){const m=rh(Kr[u.componentType]);l.multiplyScalar(m)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new yi;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function rp(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=sh[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return ot.workingColorSpace!==In&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),di(i,e),Aw(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?cw(i,e.targets,t):i})}class gw{constructor(e=4){this.pool=e,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0,this.workerCreator=null}_initWorker(e){if(!this.workers[e]){const t=this.workerCreator();t.addEventListener("message",this._onMessage.bind(this,e)),this.workers[e]=t}}_getIdleWorker(){for(let e=0;e<this.pool;e++)if(!(this.workerStatus&1<<e))return e;return-1}_onMessage(e,t){const n=this.workersResolve[e];if(n&&n(t),this.queue.length){const{resolve:s,msg:r,transfer:a}=this.queue.shift();this.workersResolve[e]=s,this.workers[e].postMessage(r,a)}else this.workerStatus^=1<<e}setWorkerCreator(e){this.workerCreator=e}setWorkerLimit(e){this.pool=e}postMessage(e,t){return new Promise(n=>{const s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(e,t)):this.queue.push({resolve:n,msg:e,transfer:t})})}dispose(){this.workers.forEach(e=>e.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const mw=0,ap=2,bw=1,op=2,xw=0,_w=1,Ew=10,vw=0,pg=9,Ag=15,gg=16,mg=22,bg=37,xg=43,_g=76,Eg=83,nu=91,vg=97,yg=100,Mg=103,Sg=109,wg=122,Ig=123,Cg=131,Tg=132,Bg=133,Rg=134,Dg=137,Lg=138,Pg=139,Fg=140,kg=141,Ng=142,Ug=145,Qg=146,Og=148,Gg=152,zg=153,Hg=154,Vg=155,qg=156,Wg=157,Xg=158,Kg=165,Jg=166,Yg=1000054e3,jg=1000054001,Zg=1000054004,$g=1000054005,iu=1000066e3,em=1000066004;class Da{constructor(e,t,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(e.buffer,e.byteOffset+t,n),this._littleEndian=s,this._offset=0}_nextUint8(){const e=this._dataView.getUint8(this._offset);return this._offset+=1,e}_nextUint16(){const e=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,e}_nextUint32(){const e=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint64(){const e=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,e}_nextInt32(){const e=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,e}_nextUint8Array(e){const t=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,e);return this._offset+=e,t}_skip(e){return this._offset+=e,this}_scan(e,t=0){const n=this._offset;let s=0;for(;this._dataView.getUint8(this._offset)!==t&&s<e;)s++,this._offset++;return s<e&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}}const En=[171,75,84,88,32,50,48,187,13,10,26,10];function lp(i){return new TextDecoder().decode(i)}function yw(i){const e=new Uint8Array(i.buffer,i.byteOffset,En.length);if(e[0]!==En[0]||e[1]!==En[1]||e[2]!==En[2]||e[3]!==En[3]||e[4]!==En[4]||e[5]!==En[5]||e[6]!==En[6]||e[7]!==En[7]||e[8]!==En[8]||e[9]!==En[9]||e[10]!==En[10]||e[11]!==En[11])throw new Error("Missing KTX 2.0 identifier.");const t={vkFormat:0,typeSize:1,pixelWidth:0,pixelHeight:0,pixelDepth:0,layerCount:0,faceCount:1,levelCount:0,supercompressionScheme:0,levels:[],dataFormatDescriptor:[{vendorId:0,descriptorType:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],keyValue:{},globalData:null},n=17*Uint32Array.BYTES_PER_ELEMENT,s=new Da(i,En.length,n,!0);t.vkFormat=s._nextUint32(),t.typeSize=s._nextUint32(),t.pixelWidth=s._nextUint32(),t.pixelHeight=s._nextUint32(),t.pixelDepth=s._nextUint32(),t.layerCount=s._nextUint32(),t.faceCount=s._nextUint32(),t.levelCount=s._nextUint32(),t.supercompressionScheme=s._nextUint32();const r=s._nextUint32(),a=s._nextUint32(),o=s._nextUint32(),l=s._nextUint32(),c=s._nextUint64(),d=s._nextUint64(),h=3*Math.max(t.levelCount,1)*8,u=new Da(i,En.length+n,h,!0);for(let q=0,te=Math.max(t.levelCount,1);q<te;q++)t.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});const f=new Da(i,r,a,!0);f._skip(4);const p=f._nextUint16(),m=f._nextUint16(),g=f._nextUint16(),A=f._nextUint16(),x={vendorId:p,descriptorType:m,versionNumber:g,colorModel:f._nextUint8(),colorPrimaries:f._nextUint8(),transferFunction:f._nextUint8(),flags:f._nextUint8(),texelBlockDimension:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],bytesPlane:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],samples:[]},_=(A/4-6)/4;for(let q=0;q<_;q++){const te={bitOffset:f._nextUint16(),bitLength:f._nextUint8(),channelType:f._nextUint8(),samplePosition:[f._nextUint8(),f._nextUint8(),f._nextUint8(),f._nextUint8()],sampleLower:Number.NEGATIVE_INFINITY,sampleUpper:Number.POSITIVE_INFINITY};64&te.channelType?(te.sampleLower=f._nextInt32(),te.sampleUpper=f._nextInt32()):(te.sampleLower=f._nextUint32(),te.sampleUpper=f._nextUint32()),x.samples[q]=te}t.dataFormatDescriptor.length=0,t.dataFormatDescriptor.push(x);const E=new Da(i,o,l,!0);for(;E._offset<l;){const q=E._nextUint32(),te=E._scan(q),xe=lp(te);if(t.keyValue[xe]=E._nextUint8Array(q-te.byteLength-1),xe.match(/^ktx/i)){const K=lp(t.keyValue[xe]);t.keyValue[xe]=K.substring(0,K.lastIndexOf("\0"))}E._skip(q%4?4-q%4:0)}if(d<=0)return t;const y=new Da(i,c,d,!0),M=y._nextUint16(),b=y._nextUint16(),v=y._nextUint32(),C=y._nextUint32(),I=y._nextUint32(),R=y._nextUint32(),D=[];for(let q=0,te=Math.max(t.levelCount,1);q<te;q++)D.push({imageFlags:y._nextUint32(),rgbSliceByteOffset:y._nextUint32(),rgbSliceByteLength:y._nextUint32(),alphaSliceByteOffset:y._nextUint32(),alphaSliceByteLength:y._nextUint32()});const k=c+y._offset,T=k+v,U=T+C,Q=U+I,O=new Uint8Array(i.buffer,i.byteOffset+k,v),$=new Uint8Array(i.buffer,i.byteOffset+T,C),G=new Uint8Array(i.buffer,i.byteOffset+U,I),W=new Uint8Array(i.buffer,i.byteOffset+Q,R);return t.globalData={endpointCount:M,selectorCount:b,imageDescs:D,endpointsData:O,selectorsData:$,tablesData:G,extendedData:W},t}let dd,Di,ah;const hd={env:{emscripten_notify_memory_growth:function(i){ah=new Uint8Array(Di.exports.memory.buffer)}}};class Mw{init(){return dd||(dd=typeof fetch<"u"?fetch("data:application/wasm;base64,"+cp).then(e=>e.arrayBuffer()).then(e=>WebAssembly.instantiate(e,hd)).then(this._init):WebAssembly.instantiate(Buffer.from(cp,"base64"),hd).then(this._init),dd)}_init(e){Di=e.instance,hd.env.emscripten_notify_memory_growth(0)}decode(e,t=0){if(!Di)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=e.byteLength,s=Di.exports.malloc(n);ah.set(e,s),t=t||Number(Di.exports.ZSTD_findDecompressedSize(s,n));const r=Di.exports.malloc(t),a=Di.exports.ZSTD_decompress(r,t,s,n),o=ah.slice(r,r+a);return Di.exports.free(s),Di.exports.free(r),o}}const cp="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",Sw="display-p3",ww="display-p3-linear";({...ot.spaces[yt]});const Iw=new URL("/test/assets/basis_transcoder-VXdx5NbI.wasm",import.meta.url).toString(),Cw=new URL("/test/assets/basis_transcoder-o4Hde_L7.js",import.meta.url).toString(),ud=new WeakMap;let fd=0,pd;class kn extends Ms{constructor(e){super(e),this.isKTX2Loader=!0,this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new gw,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(e){return this.transcoderPath=e,this}setWorkerLimit(e){return this.workerPool.setWorkerLimit(e),this}async detectSupportAsync(e){return console.warn('KTX2Loader: "detectSupportAsync()" has been deprecated. Use "detectSupport()" and "await renderer.init();" when creating the renderer.'),await e.init(),this.detectSupport(e)}detectSupport(e){return e.isWebGPURenderer===!0?this.workerConfig={astcSupported:e.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:e.hasFeature("texture-compression-etc1"),etc2Supported:e.hasFeature("texture-compression-etc2"),dxtSupported:e.hasFeature("texture-compression-s3tc"),bptcSupported:e.hasFeature("texture-compression-bc"),pvrtcSupported:e.hasFeature("texture-compression-pvrtc")}:(this.workerConfig={astcSupported:e.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:e.extensions.has("WEBGL_compressed_texture_astc")&&e.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:e.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:e.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:e.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:e.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:e.extensions.has("WEBGL_compressed_texture_pvrtc")||e.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},typeof navigator<"u"&&typeof navigator.platform<"u"&&typeof navigator.userAgent<"u"&&navigator.platform.indexOf("Linux")>=0&&navigator.userAgent.indexOf("Android")<0&&this.workerConfig.astcSupported&&this.workerConfig.etc2Supported&&this.workerConfig.bptcSupported&&this.workerConfig.dxtSupported&&(this.workerConfig.astcSupported=!1,this.workerConfig.etc1Supported=!1,this.workerConfig.etc2Supported=!1)),this}init(){if(!this.transcoderPending){const e=new Xr(this.manager);e.setPriority(this.priority),e.setCache(this.cache),e.setWithCredentials(this.withCredentials);const t=new Xr(this.manager);t.setPriority(this.priority),t.setCache(this.cache),t.setWithCredentials(this.withCredentials),t.setResponseType("arraybuffer");let n,s;this.transcoderPath===""?(n=e.loadAsync(Cw),s=t.loadAsync(Iw)):(e.setPath(this.transcoderPath),n=e.loadAsync("basis_transcoder.js"),t.setPath(this.transcoderPath),s=t.loadAsync("basis_transcoder.wasm")),this.transcoderPending=Promise.all([n,s]).then(([r,a])=>{const o=kn.BasisWorker.toString(),l=["/* constants */","let _EngineFormat = "+JSON.stringify(kn.EngineFormat),"let _EngineType = "+JSON.stringify(kn.EngineType),"let _TranscoderFormat = "+JSON.stringify(kn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(kn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",o.substring(o.indexOf("{")+1,o.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([l])),this.transcoderBinary=a,this.workerPool.setWorkerCreator(()=>{const c=new Worker(this.workerSourceURL),d=this.transcoderBinary.slice(0);return c.postMessage({type:"init",config:this.workerConfig,transcoderBinary:d},[d]),c})}),fd>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),fd++}return this.transcoderPending}load(e,t,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new Xr(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setCrossOrigin(this.crossOrigin),r.setWithCredentials(this.withCredentials),r.setRequestHeader(this.requestHeader),r.setResponseType("arraybuffer"),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(ud.has(e))return ud.get(e).promise.then(t).catch(n);this._createTexture(e).then(s=>t?t(s):null).catch(n)}_createTextureFrom(e,t){const{type:n,error:s,data:{faces:r,width:a,height:o,format:l,type:c,dfdFlags:d}}=e;if(n==="error")return Promise.reject(s);let h;if(t.faceCount===6)h=new UA(r,l,c);else{const u=r[0].mipmaps;h=t.layerCount>1?new zx(u,a,o,t.layerCount,l,c):new lc(u,a,o,l,c)}return h.minFilter=r[0].mipmaps.length===1?Rt:Qn,h.magFilter=Rt,h.generateMipmaps=!1,h.needsUpdate=!0,h.colorSpace=tm(t),h.premultiplyAlpha=!!(d&bw),h}async _createTexture(e,t={}){const n=yw(new Uint8Array(e)),s=n.vkFormat===iu&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===vw||s&&!this.workerConfig.astcHDRSupported))return Rw(n);const a=t,o=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:e,taskConfig:a},[e])).then(l=>this._createTextureFrom(l.data,n));return ud.set(e,{promise:o}),o}dispose(){this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),fd--}}kn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};kn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};kn.EngineFormat={RGBAFormat:rn,RGBA_ASTC_4x4_Format:Ys,RGB_BPTC_UNSIGNED_Format:Nl,RGBA_BPTC_Format:ta,RGBA_ETC2_EAC_Format:no,RGBA_PVRTC_4BPPV1_Format:ea,RGBA_S3TC_DXT5_Format:Js,RGB_ETC1_Format:Ll,RGB_ETC2_Format:to,RGB_PVRTC_4BPPV1_Format:Dl,RGBA_S3TC_DXT1_Format:Ks};kn.EngineType={UnsignedByteType:je,HalfFloatType:Pt,FloatType:Kt};kn.BasisWorker=function(){let i,e,t;const n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,a=_BasisFormat;self.addEventListener("message",function(p){const m=p.data;switch(m.type){case"init":i=m.config,o(m.transcoderBinary);break;case"transcode":e.then(()=>{try{const{faces:g,buffers:A,width:x,height:_,hasAlpha:E,format:y,type:M,dfdFlags:b}=l(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:x,height:_,hasAlpha:E,format:y,type:M,dfdFlags:b}},A)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function o(p){e=new Promise(m=>{t={wasmBinary:p,onRuntimeInitialized:m},BASIS(t)}).then(()=>{t.initializeBasis(),t.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function l(p){const m=new t.KTX2File(new Uint8Array(p));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let A;if(m.isUASTC())A=a.UASTC;else if(m.isETC1S())A=a.ETC1S;else if(m.isHDR())A=a.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const x=m.getWidth(),_=m.getHeight(),E=m.getLayers()||1,y=m.getLevels(),M=m.getFaces(),b=m.getHasAlpha(),v=m.getDFDFlags(),{transcoderFormat:C,engineFormat:I,engineType:R}=h(A,x,_,b);if(!x||!_||!y)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");const D=[],k=[];for(let T=0;T<M;T++){const U=[];for(let Q=0;Q<y;Q++){const O=[];let $,G;for(let q=0;q<E;q++){const te=m.getImageLevelInfo(Q,q,T);T===0&&Q===0&&q===0&&(te.origWidth%4!==0||te.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),y>1?($=te.origWidth,G=te.origHeight):($=te.width,G=te.height);let xe=new Uint8Array(m.getImageTranscodedSizeInBytes(Q,q,0,C));const K=m.transcodeImage(xe,Q,q,T,C,0,-1,-1);if(R===s.HalfFloatType&&(xe=new Uint16Array(xe.buffer,xe.byteOffset,xe.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!K)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");O.push(xe)}const W=f(O);U.push({data:W,width:$,height:G}),k.push(W.buffer)}D.push({mipmaps:U,width:x,height:_,format:I,type:R})}return g(),{faces:D,buffers:k,width:x,height:_,hasAlpha:b,dfdFlags:v,format:I,type:R}}const c=[{if:"astcSupported",basisFormat:[a.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[a.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[a.ETC1S,a.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[a.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],d={[a.ETC1S]:c.filter(p=>p.basisFormat.includes(a.ETC1S)).sort((p,m)=>p.priorityETC1S-m.priorityETC1S),[a.UASTC]:c.filter(p=>p.basisFormat.includes(a.UASTC)).sort((p,m)=>p.priorityUASTC-m.priorityUASTC),[a.UASTC_HDR]:c.filter(p=>p.basisFormat.includes(a.UASTC_HDR)).sort((p,m)=>p.priorityHDR-m.priorityHDR)};function h(p,m,g,A){const x=d[p];for(let _=0;_<x.length;_++){const E=x[_];if(E.if&&!i[E.if]||!E.basisFormat.includes(p)||A&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(u(m)&&u(g)))continue;const y=E.transcoderFormat[A?1:0],M=E.engineFormat[A?1:0],b=E.engineType[0];return{transcoderFormat:y,engineFormat:M,engineType:b}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(p){return p<=2?!0:(p&p-1)===0&&p!==0}function f(p){if(p.length===1)return p[0];let m=0;for(let x=0;x<p.length;x++){const _=p[x];m+=_.byteLength}const g=new Uint8Array(m);let A=0;for(let x=0;x<p.length;x++){const _=p[x];g.set(_,A),A+=_.byteLength}return g}};const Tw=new Set([rn,$a,Xn,Qi]),Bw=new Set([nu]),Ad={[Sg]:rn,[Mg]:Xn,[yg]:Qi,[vg]:rn,[Eg]:Xn,[_g]:Qi,[nu]:rn,[xg]:rn,[bg]:rn,[mg]:Xn,[gg]:Xn,[Ag]:Qi,[pg]:Qi,[Ig]:$a,[wg]:$a,[Gg]:no,[Og]:to,[zg]:Pl,[Hg]:Fl,[Vg]:io,[qg]:kl,[iu]:Ys,[Xg]:Ys,[Wg]:Ys,[em]:Vr,[Jg]:Vr,[Kg]:Vr,[Rg]:Ks,[Bg]:Ks,[Tg]:Hr,[Cg]:Hr,[Lg]:Js,[Dg]:Js,[Fg]:Ql,[Pg]:Ul,[Ng]:Ol,[kg]:so,[Qg]:ta,[Ug]:ta,[$g]:ea,[jg]:ea,[Zg]:eo,[Yg]:eo},Ls={[Sg]:Kt,[Mg]:Kt,[yg]:Kt,[vg]:Pt,[Eg]:Pt,[_g]:Pt,[nu]:tr,[xg]:je,[bg]:je,[mg]:je,[gg]:je,[Ag]:je,[pg]:je,[Ig]:rc,[wg]:ac,[Gg]:je,[Og]:je,[zg]:je,[Hg]:je,[Vg]:je,[qg]:je,[iu]:Pt,[Xg]:je,[Wg]:je,[em]:Pt,[Jg]:je,[Kg]:je,[Rg]:je,[Bg]:je,[Tg]:je,[Cg]:je,[Lg]:je,[Dg]:je,[Fg]:je,[Pg]:je,[Ng]:je,[kg]:je,[Qg]:je,[Ug]:je,[$g]:je,[jg]:je,[Zg]:je,[Yg]:je};async function Rw(i){const{vkFormat:e}=i;if(Ad[e]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat: "+e);Ls[e]===void 0&&console.warn('THREE.KTX2Loader: Missing ".type" for vkFormat: '+e);let t;i.supercompressionScheme===ap&&(pd||(pd=new Promise(async a=>{const o=new Mw;await o.init(),a(o)})),t=await pd);const n=[];for(let a=0;a<i.levels.length;a++){const o=Math.max(1,i.pixelWidth>>a),l=Math.max(1,i.pixelHeight>>a),c=i.pixelDepth?Math.max(1,i.pixelDepth>>a):0,d=i.levels[a];let h;if(i.supercompressionScheme===mw)h=d.levelData;else if(i.supercompressionScheme===ap)h=t.decode(d.levelData,d.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let u;Ls[e]===Kt?u=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ls[e]===Pt||Ls[e]===tr?u=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):Ls[e]===rc||Ls[e]===ac?u=new Uint32Array(h.buffer,h.byteOffset,h.byteLength/Uint32Array.BYTES_PER_ELEMENT):u=h,n.push({data:u,width:o,height:l,depth:c})}const s=i.levelCount===0||n.length>1;let r;if(Tw.has(Ad[e]))r=i.pixelDepth===0?new ir(n[0].data,i.pixelWidth,i.pixelHeight):new CA(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth),r.mipmaps=n,r.minFilter=s?Ph:Ot,r.magFilter=Ot,r.generateMipmaps=i.levelCount===0,r.normalized=Bw.has(e);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");if(i.faceCount===6){const a=[];for(let o=0;o<6;o++){const l=[];for(const c of n){const d=c.data.length/6;l.push({data:c.data.subarray(o*d,(o+1)*d),width:c.width,height:c.height})}a.push({mipmaps:l,width:i.pixelWidth,height:i.pixelHeight})}r=new UA(a)}else r=new lc(n,i.pixelWidth,i.pixelHeight);r.minFilter=s?Qn:Rt,r.magFilter=Rt}return r.type=Ls[e],r.format=Ad[e],r.colorSpace=tm(i),r.needsUpdate=!0,r}function tm(i){const e=i.dataFormatDescriptor[0];return e.colorPrimaries===_w?e.transferFunction===op?yt:In:e.colorPrimaries===Ew?e.transferFunction===op?Sw:ww:(e.colorPrimaries===xw||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${e.colorPrimaries}"`),ti)}var Dw=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(A){r=A.instance,r.exports.__wasm_call_ctors()});function o(A){for(var x=new Uint8Array(A.length),_=0;_<A.length;++_){var E=A.charCodeAt(_);x[_]=E>96?E-97:E>64?E-39:E+4}for(var y=0,_=0;_<A.length;++_)x[y++]=x[_]<60?n[x[_]]:(x[_]-60)*64+x[++_];return x.buffer.slice(0,y)}function l(A,x,_,E,y,M,b){var v=A.exports.sbrk,C=E+3&-4,I=v(C*y),R=v(M.length),D=new Uint8Array(A.exports.memory.buffer);D.set(M,R);var k=x(I,E,y,R,M.length);if(k==0&&b&&b(I,C,y),_.set(D.subarray(I,I+E*y)),v(I-v(0)),k!=0)throw new Error("Malformed buffer data: "+k)}var c={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},d={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},h=[],u=0;function f(A){var x={object:new Worker(A),pending:0,requests:{}};return x.object.onmessage=function(_){var E=_.data;x.pending-=E.count,x.requests[E.id][E.action](E.value),delete x.requests[E.id]},x}function p(A){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+l.toString()+g.toString(),_=new Blob([x],{type:"text/javascript"}),E=URL.createObjectURL(_),y=h.length;y<A;++y)h[y]=f(E);for(var y=A;y<h.length;++y)h[y].object.postMessage({});h.length=A,URL.revokeObjectURL(E)}function m(A,x,_,E,y){for(var M=h[0],b=1;b<h.length;++b)h[b].pending<M.pending&&(M=h[b]);return new Promise(function(v,C){var I=new Uint8Array(_),R=++u;M.pending+=A,M.requests[R]={resolve:v,reject:C},M.object.postMessage({id:R,count:A,size:x,source:I,mode:E,filter:y},[I.buffer])})}function g(A){var x=A.data;self.ready.then(function(_){if(!x.id)return self.close();try{var E=new Uint8Array(x.count*x.size);l(_,_.exports[x.mode],E,x.count,x.size,x.source,_.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:E},[E.buffer])}catch(y){self.postMessage({id:x.id,count:x.count,action:"reject",value:y})}})}return{ready:a,supported:!0,useWorkers:function(A){p(A)},decodeVertexBuffer:function(A,x,_,E,y){l(r,r.exports.meshopt_decodeVertexBuffer,A,x,_,E,r.exports[c[y]])},decodeIndexBuffer:function(A,x,_,E){l(r,r.exports.meshopt_decodeIndexBuffer,A,x,_,E)},decodeIndexSequence:function(A,x,_,E){l(r,r.exports.meshopt_decodeIndexSequence,A,x,_,E)},decodeGltfBuffer:function(A,x,_,E,y,M){l(r,r.exports[d[y]],A,x,_,E,r.exports[c[M]])},decodeGltfBufferAsync:function(A,x,_,E,y){return h.length>0?m(A,x,_,d[E],c[y]):a.then(function(){var M=new Uint8Array(A*x);return l(r,r.exports[d[E]],M,A,x,_,r.exports[c[y]]),M})}}})();async function Lw(i){const e=new kn().setTranscoderPath("/test/basis/").detectSupport(i),t=new hg().setMeshoptDecoder(Dw).setKTX2Loader(e),[n,s,r,a]=await Promise.all([t.loadAsync("/test/models/soldier.glb"),t.loadAsync("/test/models/soldier-rifle-anims.glb"),t.loadAsync("/test/models/abrams.glb"),t.loadAsync("/test/models/rifle.glb")]);return e.dispose(),{soldier:n.scene,anims:s.animations,tank:r.scene,rifle:a.scene}}const Pw={fuel:{label:"Fuel Depot",color:6968368,w:2.4,h:1.6,d:2.2},barracks:{label:"Barracks",color:5134908,w:3.2,h:1.8,d:2.6},motor:{label:"Motor Pool",color:4870728,w:3.6,h:1.7,d:3},airfield:{label:"Airfield",color:4082258,w:4.2,h:1.2,d:3.4},recon:{label:"Scout Vehicle",color:6054468,w:1.8,h:1.1,d:2.6},guntruck:{label:"Gun Truck",color:5593148,w:1.7,h:1.3,d:2.8},aadv:{label:"Air Defense",color:5003336,w:1.8,h:1.5,d:2.7},howitzer:{label:"Howitzer",color:4869688,w:1.9,h:1.4,d:3.2},drone:{label:"Scout Drone",color:6975584,w:1.1,h:.3,d:1.1},heli:{label:"Attack Heli",color:4871496,w:1.2,h:.8,d:2.4},tiltrotor:{label:"Tiltrotor",color:5265480,w:2.2,h:.9,d:2.6},gunship:{label:"Gunship",color:4081728,w:1.6,h:1,d:3},aateam:{label:"Air Defense Team",color:5134908,w:1.2,h:1.6,d:1.2},sniper:{label:"Sniper Team",color:4082232,w:1.2,h:1.6,d:1.2},antiarmor:{label:"Anti-Armor Team",color:5917240,w:1.2,h:1.6,d:1.2},turret:{label:"Turret",color:3817528,w:1.4,h:1.5,d:1.4},intel:{label:"Intel Center",color:3820120,w:2.8,h:1.8,d:2.4},lab:{label:"R&D and Logistics Lab",color:4866136,w:3,h:1.7,d:2.6},bunker:{label:"Forward Bunker",color:4867640,w:2.6,h:1.4,d:2.2}};function Fw(i,e){const t=Pw[i];if(!t)return null;const n=new $e,s=i==="drone"||i==="heli"||i==="tiltrotor"||i==="gunship",r=On(e)==="china",a=r?s?4017970:3819056:9074760,o=new Qe({color:a,roughness:.88});r&&o.color.set(s?4872760:3819056);const l=new ie(new ce(t.w,t.h,t.d),o);l.position.y=t.h*.5,l.castShadow=!0,n.add(l);const c=new ie(new vt(.1,6,4),new ze({transparent:!0,opacity:0}));c.visible=!1,n.add(c);const d=document.createElement("canvas");d.width=128,d.height=128;const h=d.getContext("2d");h.fillStyle=e===0?"#1f4f86":"#7a2a22",h.beginPath(),h.arc(64,64,54,0,Math.PI*2),h.fill(),h.fillStyle="#f4efe4",h.font="700 22px sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText(t.label.slice(0,2).toUpperCase(),64,66);const u=new FA(new Xh({map:new qi(d),transparent:!0,depthWrite:!1}));return u.scale.set(4.2,4.2,1),u.position.y=3.4,n.add(u),{root:n,limbs:[],flash:c,token:u,bodyMats:[o]}}function Ac(i){return On(i)==="china"}const dp=new Map;function Cn(i,e=.72,t=.08,n=""){const s=`${i}-${e}-${t}-${n}`,r=dp.get(s);if(r)return r;const a=new Qe({color:i,roughness:e,metalness:t});return dp.set(s,a),a}function re(i,e,t=0,n=0,s=0){const r=new ie(i,e);return r.position.set(t,n,s),r.castShadow=!0,r.receiveShadow=!0,r}function _s(i,e){const t=document.createElement("canvas");t.width=128,t.height=128;const n=t.getContext("2d");n.clearRect(0,0,128,128),n.fillStyle=e===0?"#1f4f86":"#6d7680",n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.fill(),n.strokeStyle=e===0?"#d7e7ff":"#c43a32",n.lineWidth=6,n.stroke(),n.fillStyle="#f4efe4",n.font="700 28px sans-serif",n.textAlign="center",n.textBaseline="middle";const s=i==="abrams"?"M1":i==="recon"?"RV":i==="hq"?"HQ":i==="depot"?"SD":"IN";n.fillText(s,64,66);const r=new qi(t);r.colorSpace=yt;const a=new FA(new Xh({map:r,transparent:!0,depthWrite:!1}));return a.scale.set(i==="hq"?7.5:i==="abrams"?5.4:4.2,i==="hq"?7.5:i==="abrams"?5.4:4.2,1),a.position.y=i==="hq"?6:3.4,a.renderOrder=4,a}function Es(){const i=new ie(new vt(.18,8,6),new ze({color:16769696,transparent:!0,opacity:0}));return i.visible=!1,i}function ts(i,e,t,n,s,r,a){const o=new $e;o.position.set(s,r,a);const l=re(new bi(t,Math.max(.04,n-t*2),5,10),e,0,-n/2,0);return o.add(l),i.add(o),o}function vs(i,e,t,n=!1){const s=document.createElement("canvas");s.width=128,s.height=128;const r=s.getContext("2d");if(r.fillStyle=i,r.fillRect(0,0,128,128),n){const o=[i,e,t,"#1c2418","#3d4a2c"];for(let l=0;l<128;l+=8)for(let c=0;c<128;c+=8)r.fillStyle=o[(c*3+l*5)%o.length],r.fillRect(c,l,8,8)}else for(let o=0;o<28;o++)r.fillStyle=o%2?e:t,r.fillRect(Math.random()*110,Math.random()*110,12+Math.random()*18,8+Math.random()*14);const a=new qi(s);return a.colorSpace=yt,a.wrapS=a.wrapT=xi,a.repeat.set(2,2),a}function gn(i,e,t,n){return new Qe({color:i,roughness:e,metalness:t,map:n??null})}function kw(i){const e=new $e,t=Ac(i),n=t?vs("#3d4a2c","#24301c","#6a6240",!0):vs("#8a7848","#5c5834","#6e6840"),s=gn(t?4016684:9074760,.9,.03,n),r=gn(t?4871472:7235648,.88,.03,n),a=gn(i===0?3949362:4081744,.62,.16),o=gn(i===0?4870200:4871260,.42,.28),l=gn(11569512,.55,.02),c=gn(2761240,.78,.08),d=gn(1842716,.32,.68),h=gn(2763816,.55,.2),u=gn(t?12859954:13939818,.45,.22),f=re(new bi(.15,.1,6,12),s,0,.92,0);f.rotation.z=Math.PI/2;const p=re(new bi(.17,.26,6,12),r,0,1.24,0),m=re(new vt(.2,14,10),a,0,1.24,.05);m.scale.set(1.05,.95,.62);const g=re(new vt(.18,12,10),a,0,1.24,-.08);g.scale.set(1,.9,.45);const A=re(new Va(.09,.025,8,16),a,0,1.46,.01);A.rotation.x=Math.PI/2;for(const Ke of[-.11,0,.11])e.add(re(new ce(.09,.13,.06),a,Ke,1.12,.17));const x=re(new mt(.05,.065,.1,12),l,0,1.5,0),_=re(new vt(.112,16,14),l,0,1.64,.015),E=re(new vt(.08,12,10),l,0,1.58,.05);E.scale.set(1,.7,.9);const y=re(new vt(.148,18,14,0,Math.PI*2,0,Math.PI*.62),o,0,1.69,0),M=re(new vt(.15,16,10,0,Math.PI*2,Math.PI*.42,Math.PI*.22),o,0,1.66,0),b=re(new Va(.148,.016,8,20),o,0,1.615,.01);b.rotation.x=Math.PI/2;const v=re(new ce(.055,.04,.07),h,0,1.78,.08),C=re(new ce(.03,.03,.08),h,0,1.76,.13),I=re(new mt(.028,.028,.07,10),d,0,1.74,.17);I.rotation.x=Math.PI/2;const R=re(new Va(.12,.012,6,14,Math.PI),a,0,1.6,0);R.rotation.x=Math.PI/2,e.add(f,p,m,g,A,x,_,E,y,M,b,v,C,I,R),e.add(re(new ce(.07,.09,.03),u,.15,1.33,.15));const D=ts(e,s,.065,.42,-.09,.9,0),k=ts(e,s,.065,.42,.09,.9,0),T=ts(D,s,.055,.4,0,-.42,0),U=ts(k,s,.055,.4,0,-.42,0),Q=re(new bi(.05,.12,4,8),c,0,-.42,.05);Q.rotation.x=Math.PI/2;const O=Q.clone();T.add(Q),U.add(O);const $=ts(e,r,.048,.32,-.23,1.4,0),G=ts(e,r,.048,.32,.23,1.4,0),W=ts($,r,.042,.3,0,-.32,0),q=ts(G,r,.042,.3,0,-.32,0);W.add(re(new vt(.042,10,8),l,0,-.3,.02)),q.add(re(new vt(.042,10,8),l,0,-.3,.02));const te=new $e;te.position.set(.04,1.16,.14),te.rotation.set(-.12,.18,.08);const xe=re(new ce(.042,.065,.34),d,.1,.02,.14),K=re(new ce(.03,.02,.28),h,.1,.06,.16),de=re(new ce(.032,.07,.2),h,.1,0,-.12);de.scale.set(1,1,1);const Me=re(new ce(.036,.09,.03),d,.1,-.005,-.23),Te=re(new mt(.011,.013,.4,10),d,.1,.03,.5);Te.rotation.x=Math.PI/2;const he=re(new mt(.022,.022,.2,10),h,.1,.025,.34);he.rotation.x=Math.PI/2;const Oe=re(new ce(.026,.15,.055),h,.1,-.09,.08);Oe.rotation.x=.12;const At=re(new ce(.022,.045,.07),d,.1,.085,.16),Fe=re(new ce(.028,.09,.04),h,.1,-.05,-.02);Fe.rotation.x=.25,te.add(xe,K,de,Me,Te,he,Oe,At,Fe),e.add(te);const tt=Es();tt.position.set(.14,1.2,.78),e.add(tt);const dt=_s("infantry",i);return e.add(dt),e.userData.rifle=te,e.userData.head=y,{root:e,limbs:[D,k,T,U,$,G,W,q],flash:tt,token:dt,bodyMats:[s,r,a,o]}}function hp(i,e,t,n){const s=new $e;s.position.x=i*1.22,s.add(re(new ce(.42,.18,5.7),t,0,.58,0)),s.add(re(new ce(.42,.16,5.5),t,0,.16,0)),s.add(re(new mt(.3,.3,.4,14),t,0,.36,2.55)),s.add(re(new mt(.28,.28,.4,14),t,0,.36,-2.55)),s.children[2].rotation.z=Math.PI/2,s.children[3].rotation.z=Math.PI/2;for(let o=0;o<7;o++){const l=re(new mt(.27,.27,.2,16),e,0,.32,-2.15+o*.72);l.rotation.z=Math.PI/2;const c=re(new mt(.1,.1,.22,10),n,0,.32,-2.15+o*.72);c.rotation.z=Math.PI/2,s.add(l,c)}for(let o=0;o<16;o++)s.add(re(new ce(.44,.05,.28),t,0,.68,-2.5+o*.33)),s.add(re(new ce(.44,.05,.28),t,0,.06,-2.5+o*.33));const r=re(new ce(.07,.62,5.45),e,i*.24,.58,.05),a=re(new ce(.1,.08,5.45),e,i*.24,.9,.05);return s.add(r,a),s}function Nw(i){const e=new $e,t=Ac(i),n=t?vs("#3a4630","#222c1c","#5c5640",!0):vs("#8a7848","#5c5834","#6e6840"),s=gn(t?3819056:9140810,.58,.28,n),r=gn(t?2371612:4867634,.66,.22,n),a=gn(1447446,.92,.04),o=gn(2895404,.28,.78),l=gn(t?12859954:13939818,.45,.28),c=re(new ce(2.28,.5,5.15),s,0,.68,-.15),d=re(new ce(2.05,.22,4.8),r,0,.4,-.1),h=re(new ce(2.18,.16,2.15),s,0,.98,1.85);h.rotation.x=-.62;const u=re(new ce(2.1,.22,.85),r,0,.58,2.52);u.rotation.x=.42;const f=re(new mt(.18,.18,2.1,10),s,0,.52,2.72);f.rotation.z=Math.PI/2;const p=re(new ce(2.16,.62,.42),r,0,.82,-2.72),m=re(new ce(2.1,.08,2.2),s,0,.96,-1.15),g=re(new ce(.5,.05,.7),l,0,1.02,-.35),A=re(new vt(.08,8,6),o,-.85,.78,2.55),x=re(new vt(.08,8,6),o,.85,.78,2.55);e.add(c,d,h,u,f,p,m,g,A,x),e.add(hp(-1,r,a,o),hp(1,r,a,o));const _=new $e;_.position.set(0,1.02,-.25);const E=re(new ce(1.55,.38,2.15),s,0,.24,.02),y=re(new ce(1.35,.08,1.7),s,0,.46,-.05),M=re(new ce(.55,.34,1.7),s,-.88,.22,.38);M.rotation.y=.38,M.rotation.z=.08;const b=re(new ce(.55,.34,1.7),s,.88,.22,.38);b.rotation.y=-.38,b.rotation.z=-.08;const v=re(new ce(1.58,.4,1.15),r,0,.26,-1.42),C=new $e;C.position.set(0,.5,-1.45),C.add(re(new ce(1.52,.04,.95),o,0,0,0));for(let de=0;de<6;de++)C.add(re(new ce(.04,.22,.04),o,-.7+de*.28,.1,.42));C.add(re(new ce(1.52,.04,.04),o,0,.2,.42));const I=re(new mt(.27,.31,.18,16),r,.38,.56,-.18),R=re(new mt(.23,.23,.05,14),s,.38,.67,-.18),D=re(new mt(.2,.22,.1,12),r,-.4,.52,-.22),k=re(new mt(.026,.026,.95,10),o,.38,.72,.38);k.rotation.x=Math.PI/2;const T=re(new mt(.018,.018,.48,8),o,.24,.2,1.18);T.rotation.x=Math.PI/2;const U=re(new ce(.18,.12,.28),r,-.78,.28,.85),Q=re(new ce(.18,.12,.28),r,.78,.28,.85);_.add(E,y,M,b,v,C,I,R,D,k,T,U,Q);const O=new $e;O.position.set(0,.22,1.12);const $=re(new mt(.058,.078,4.35,14),o,0,0,2.15);$.rotation.x=Math.PI/2;const G=re(new mt(.09,.1,.7,12),r,0,0,.55);G.rotation.x=Math.PI/2;const W=re(new mt(.13,.13,.46,14),r,0,0,1.95);W.rotation.x=Math.PI/2;const q=re(new mt(.07,.07,.12,12),o,0,0,4.28);q.rotation.x=Math.PI/2;const te=re(new vt(.32,12,10),s,0,0,.06);te.scale.set(1.15,.7,.7),O.add($,G,W,q,te),_.add(O),e.add(_);const xe=Es();xe.position.set(0,1.24,4.85),e.add(xe);const K=_s("abrams",i);return e.add(K),{root:e,turret:_,gun:O,limbs:[],flash:xe,token:K,bodyMats:[s,r]}}function Uw(i){const e=new $e,t=Ac(i),n=t?vs("#3a4630","#222c1c","#5c5640",!0):vs("#8a7848","#5c5834","#6e6840"),s=gn(t?3819056:9140810,.64,.2,n),r=Cn(2237471,.7,.3,"hdark"),a=Cn(7310230,.2,.4,"glass"),o=Cn(1315860,.92,.04,"tire"),l=gn(t?12859954:13939818,.5,.2);if(t){e.add(re(new ce(1.85,.42,3.6),s,0,.62,0)),e.add(re(new ce(1.55,.38,1.2),s,0,1.02,-.15)),e.add(re(new ce(1.35,.28,.08),a,0,1.05,.48)),e.add(re(new ce(.42,.08,.5),l,0,1.24,-.35));for(const p of[-1.35,-.45,.45,1.35])for(const m of[-.95,.95]){const g=re(new mt(.28,.28,.22,12),o,m,.28,p);g.rotation.z=Math.PI/2,e.add(g)}const u=Es();u.position.set(0,1.1,1.5),e.add(u);const f=_s("recon",i);return e.add(f),{root:e,limbs:[],flash:u,token:f,bodyMats:[s]}}e.add(re(new ce(1.7,.55,3.3),s,0,.7,0)),e.add(re(new ce(1.55,.5,1.3),s,0,1.15,.15)),e.add(re(new ce(1.4,.38,.08),a,0,1.18,.82)),e.add(re(new ce(1.6,.28,.9),s,0,.95,1.2)),e.add(re(new ce(.4,.08,.5),l,0,1.42,-.2));const c=re(new mt(.035,.035,.9,8),r,0,1.55,.35);c.rotation.x=Math.PI/2,e.add(c);for(const[u,f]of[[-.85,1.05],[.85,1.05],[-.85,-1.05],[.85,-1.05]]){const p=re(new mt(.38,.38,.28,12),o,u,.38,f);p.rotation.z=Math.PI/2,e.add(p)}const d=Es();d.position.set(0,1.55,.9),e.add(d);const h=_s("recon",i);return e.add(h),{root:e,limbs:[],flash:d,token:h,bodyMats:[s]}}function Qw(i){const e=new $e,t=i===0?Cn(6973264,.8,.08,"hq"):Cn(7173760,.8,.08,"ehq"),n=Cn(9075282,.9,.02,"bag"),s=Cn(3816504,.4,.6,"ant"),r=Cn(5917234,.85,.04,"crate"),a=i===0?Cn(2969466,.5,.2,"hqid"):Cn(12859954,.5,.2,"ehqid");e.add(re(new ce(5.2,2.2,4.2),t,0,1.2,0)),e.add(re(new ce(5.6,.28,4.6),t,0,2.4,0)),e.add(re(new ce(1.2,1.4,.2),a,0,1,2.15));for(let d=0;d<10;d++){const h=d/10*Math.PI*2;e.add(re(new ce(.7,.32,.38),n,Math.cos(h)*3.1,.28,Math.sin(h)*2.6))}const o=re(new mt(.05,.07,3.4,8),s,1.6,4,-1.2);e.add(o),e.add(re(new ce(.8,.08,.08),s,1.6,5.5,-1.2)),e.add(re(new ce(.7,.5,.7),r,-2.2,.35,1.8)),e.add(re(new ce(.7,.5,.7),r,-1.4,.35,2));const l=Es();l.position.set(0,1.6,2.3),e.add(l);const c=_s("hq",i);return e.add(c),{root:e,limbs:[],flash:l,token:c,bodyMats:[t]}}function up(i){const e=new $e,t=i===0?Cn(6120008,.88,.04,"dep"):Cn(7173760,.88,.04,"edep"),n=Cn(6968374,.86,.04,"dcrate"),s=Cn(9075282,.9,.02,"dbag");e.add(re(new ce(2.6,1.3,2.2),t,0,.75,0)),e.add(re(new ce(2.9,.16,2.5),t,0,1.45,0)),e.add(re(new ce(.7,.55,.7),n,1.5,.35,.6)),e.add(re(new ce(.7,.55,.7),n,1.5,.9,.6)),e.add(re(new ce(.6,.28,.34),s,-1.4,.22,1));const r=Es();e.add(r);const a=_s("depot",i);return e.add(a),{root:e,limbs:[],flash:r,token:a,bodyMats:[t]}}function Ow(i){i.root.traverse(e=>{!(e instanceof ie)||e===i.flash||(Array.isArray(e.material)?e.material=e.material.map(t=>t.clone()):e.material=e.material.clone())})}function fp(i,e){const t=i==="infantry"?kw(e):i==="abrams"?Nw(e):i==="recon"?Uw(e):i==="hq"?Qw(e):i==="depot"?up(e):Fw(i,e)??up(e);return Ow(t),t.placeholder=i==="infantry"||i==="abrams",t}function nm(i){i.traverse(e=>{e instanceof ie&&(e.castShadow=!0,e.receiveShadow=!0,Array.isArray(e.material)?e.material=e.material.map(t=>t.clone()):e.material=e.material.clone())})}function im(i,e){const t=Ac(e),n=t?vs("#3d4a2c","#24301c","#6a6240",!0):vs("#8a7848","#5c5834","#6e6840");i.traverse(s=>{if(!(s instanceof ie))return;const r=Array.isArray(s.material)?s.material:[s.material];for(const a of r)a instanceof Qe&&(a.color.getHex()<2236962||(a.map=n,a.color.set(t?9081968:14207136),a.needsUpdate=!0))})}function sm(i){i.updateMatrixWorld(!0);const e=new vi().setFromObject(i);Number.isFinite(e.min.y)&&(i.position.y-=e.min.y)}function Gw(i,e){const t=i.getObjectByName("Bip01_R_Hand");if(!t)return null;const n=e.clone(!0);return n.traverse(s=>{s instanceof ie&&(s.castShadow=!0,s.receiveShadow=!0)}),t.add(n),{rifle:n,hand:t}}const zw=new L(0,-.012,.012),Qs=new L,ul=new L,Ur=new L,os=new L,pp=new L,Ap=new Ye,Kl=new on,Jl=new on,zi=new on,Ml=new L,gp=new L,Yl=new L,dn=new L,hn=new L,si=new L,mp=new L,us=new L,Tn=new L,Pi=new L,fs=new L,jl=new L,Jr=new on,Zl=new on,rr=new on,yn=new L,pi=new L,gd=new L,rm=new L,Hw=new L(0,1,0);function oh(i,e,t){e.lengthSq()<1e-8||t.lengthSq()<1e-8||!i.parent||(fs.copy(e).normalize(),jl.copy(t).normalize(),rr.setFromUnitVectors(fs,jl),i.getWorldQuaternion(Jr),Jr.premultiply(rr),i.parent.getWorldQuaternion(Zl).invert(),i.quaternion.copy(Zl.multiply(Jr)),i.updateMatrixWorld(!0))}function am(i,e,t,n,s){i.updateMatrixWorld(!0),i.getWorldPosition(dn),e.getWorldPosition(hn),t.getWorldPosition(si);const r=Math.max(.05,dn.distanceTo(hn)),a=Math.max(.05,hn.distanceTo(si));Tn.copy(n).sub(dn);let o=Tn.length();if(o<1e-4)return;o=Math.min(r+a-.01,Math.max(Math.abs(r-a)+.01,o)),Tn.multiplyScalar(1/Tn.length()),Pi.copy(s).sub(dn),Pi.addScaledVector(Tn,-Pi.dot(Tn)),Pi.lengthSq()<1e-6&&Pi.set(0,1,0),Pi.normalize();const l=gt.clamp((r*r+o*o-a*a)/(2*r*o),-1,1),c=Math.sqrt(Math.max(0,1-l*l));mp.copy(dn).addScaledVector(Tn,l*r).addScaledVector(Pi,c*r),oh(i,hn.clone().sub(dn),mp.clone().sub(dn)),e.getWorldPosition(hn),t.getWorldPosition(si),oh(e,si.clone().sub(hn),n.clone().sub(hn))}function Vw(i,e,t){return e>0||(i.fireT??0)>0||t}function qw(i,e){const t=i.hand,n=i.rifle;!t||!n||(os.crossVectors(new L(0,1,0),e),os.lengthSq()<1e-5&&os.set(1,0,0),os.normalize(),pp.crossVectors(e,os).normalize(),Ap.makeBasis(os,pp,e),Kl.setFromRotationMatrix(Ap),t.getWorldQuaternion(Jl),n.quaternion.copy(Jl.invert().multiply(Kl)))}function Ww(i){const e=i.hand,t=i.rifle;!e||!t||(Ml.copy(rm),e.worldToLocal(Ml),gp.copy(zw).applyQuaternion(t.quaternion),t.position.copy(Ml).sub(gp),t.updateMatrixWorld(!0))}function Xw(i,e,t){Tn.copy(e).sub(i);const n=Tn.length();n<=t||n<1e-5||e.copy(i).addScaledVector(Tn,t/n)}function Kw(i,e){const t=i.body;if(!t)return;const n=t.getObjectByName("Bip01_R_UpperArm"),s=t.getObjectByName("Bip01_R_Forearm"),r=t.getObjectByName("Bip01_R_Hand");if(!n||!s||!r)return;n.getWorldPosition(dn),s.getWorldPosition(hn),r.getWorldPosition(si);const a=dn.distanceTo(hn)+hn.distanceTo(si)-.03;Xw(dn,e,Math.min(a,.48)),i.root.getWorldQuaternion(zi);const o=new L(-1,0,0).applyQuaternion(zi);us.copy(e).addScaledVector(o,.55),us.y-=.4,us.addScaledVector(Ur,-.06);for(let l=0;l<4;l++)am(n,s,r,e,us);$l(n,s,r,28,168)}function Jw(i,e,t){const n=i.body,s=i.hand,r=i.rifle;if(!n||!s||!r)return;n.updateMatrixWorld(!0),i.root.getWorldQuaternion(zi),Ur.set(0,0,1).applyQuaternion(zi);const a=Vw(i,e,t);ul.copy(Ur),ul.y=a?-.04:-.16,ul.normalize();const o=n.getObjectByName("Bip01_Spine2"),l=n.getObjectByName("Bip01_R_UpperArm");if(o&&l){o.getWorldPosition(gd),l.getWorldPosition(dn);const f=new L(-1,0,0).applyQuaternion(zi);yn.copy(gd),yn.addScaledVector(f,a?.16:.25),yn.addScaledVector(Ur,a?.2:.32),yn.y=a?dn.y+.03:gd.y-.04,Kw(i,yn)}const c=n.getObjectByName("Bip01_R_Finger2");if(n.updateMatrixWorld(!0),s.getWorldPosition(Qs),c&&Qs.lerp(c.getWorldPosition(Ml),.42),rm.copy(Qs),qw(i,ul),Ww(i),!a&&r.parent){r.updateMatrixWorld(!0);const f=new L(1,0,0).applyQuaternion(zi),p=r.getWorldPosition(Qs).addScaledVector(Ur,.1).addScaledVector(f,.055);r.position.copy(r.parent.worldToLocal(p)),r.updateMatrixWorld(!0)}const d=e>0?gt.clamp(e/.14,0,1):0,h=(i.fireT??0)>0?gt.clamp(((i.fireT??0)-.18)/.24,0,1):0,u=Math.max(d,h);if(u>0){r.updateMatrixWorld(!0);const f=r.getWorldQuaternion(Kl).clone();Yl.set(0,0,-1).applyQuaternion(f);const p=r.getWorldPosition(Qs).addScaledVector(Yl,.07*u);os.set(1,0,0).applyQuaternion(f).normalize(),f.premultiply(rr.setFromAxisAngle(os,-.28*u)),s.getWorldQuaternion(Jl),r.quaternion.copy(Jl.invert().multiply(f)),r.position.copy(s.worldToLocal(p))}r.updateMatrixWorld(!0)}function Yw(i){const e=i.body,t=i.rifle;if(!e||!t)return;const n=t.getObjectByName("grip_offhand"),s=e.getObjectByName("Bip01_L_UpperArm"),r=e.getObjectByName("Bip01_L_Forearm"),a=e.getObjectByName("Bip01_L_Hand");if(!n||!s||!r||!a)return;n.getWorldPosition(yn);const o=s.getWorldPosition(dn),l=r.getWorldPosition(hn),c=o.distanceTo(l)+l.distanceTo(a.getWorldPosition(si))-.03;if(o.distanceTo(yn)>c){Yl.set(0,0,-1).applyQuaternion(t.getWorldQuaternion(Kl));for(let h=0;h<8&&o.distanceTo(yn)>c;h++)yn.addScaledVector(Yl,.02)}if(a.getWorldPosition(Qs),Qs.distanceTo(yn)<.02)return;i.root.getWorldQuaternion(zi);const d=new L(1,0,0).applyQuaternion(zi);us.copy(yn).addScaledVector(d,.32),us.y-=.24,us.addScaledVector(Ur.set(0,0,1).applyQuaternion(zi),.06);for(let h=0;h<6;h++)am(s,r,a,yn,us);$l(s,r,a,28,168)}function jw(i,e,t){return i.getWorldPosition(dn),e.getWorldPosition(hn),t.getWorldPosition(si),fs.copy(dn).sub(hn).normalize(),jl.copy(si).sub(hn).normalize(),gt.radToDeg(fs.angleTo(jl))}function $l(i,e,t,n,s){const r=jw(i,e,t);if(r>=n&&r<=s)return;const a=gt.clamp(r,n,s);if(i.getWorldPosition(dn),e.getWorldPosition(hn),t.getWorldPosition(si),Tn.copy(si).sub(hn),Pi.copy(dn).sub(hn),fs.crossVectors(Pi,Tn),fs.lengthSq()<1e-8)return;fs.normalize();const o=gt.degToRad(r),l=gt.degToRad(a);oh(e,Tn,Tn.clone().applyAxisAngle(fs,l-o))}function Tr(i,e,t){const n=i.body?.getObjectByName(e),s=i.restLocal?.get(e);if(!n||!s)return;rr.copy(s).invert().multiply(n.quaternion);const r=2*Math.acos(gt.clamp(Math.abs(rr.w),0,1));r<=t||r<1e-4||n.quaternion.copy(s).slerp(n.quaternion,t/r)}function bp(i){const e=i.body;if(e){for(const t of["L","R"]){const n=e.getObjectByName(`Bip01_${t}_UpperArm`),s=e.getObjectByName(`Bip01_${t}_Forearm`),r=e.getObjectByName(`Bip01_${t}_Hand`),a=e.getObjectByName(`Bip01_${t}_Thigh`),o=e.getObjectByName(`Bip01_${t}_Calf`),l=e.getObjectByName(`Bip01_${t}_Foot`);n&&s&&r&&$l(n,s,r,24,172),a&&o&&l&&$l(a,o,l,32,178),Tr(i,`Bip01_${t}_Hand`,1.15),Tr(i,`Bip01_${t}_UpperArm`,2.4)}Tr(i,"Bip01_Spine",.7),Tr(i,"Bip01_Spine1",.72),Tr(i,"Bip01_Spine2",.62),Tr(i,"Bip01_Neck",.7),e.updateMatrixWorld(!0)}}function xp(i,e){i.parent&&(i.getWorldQuaternion(Jr),rr.setFromAxisAngle(Hw,e),Jr.premultiply(rr),i.parent.getWorldQuaternion(Zl).invert(),i.quaternion.copy(Zl.multiply(Jr)),i.updateMatrixWorld(!0))}function Zw(i,e){const t=i.body;if(!t)return;const n=e?-.36:-.5,s=t.getObjectByName("Bip01_Spine1"),r=t.getObjectByName("Bip01_Spine2");s&&xp(s,n),r&&xp(r,n*.45),t.updateMatrixWorld(!0)}function $w(i,e,t,n){const s=i.body;if(!s)return;i.phase=(i.phase??0)+e*(n?2.2:1.5);const r=Math.sin(i.phase)*(n?.008:.016),a=gt.clamp(t,-.45,.45)*.35,o=s.getObjectByName("Bip01_Spine1"),l=s.getObjectByName("Bip01_Spine2");o&&(o.rotation.x+=r,o.rotation.y+=a),l&&(l.rotation.y+=a*.6),s.updateMatrixWorld(!0)}function md(i){const e=i.body,t=i.pelvis;if(!e||!t?.parent)return;const n=e.getObjectByName("Bip01_L_Toe0")??e.getObjectByName("Bip01_L_Foot"),s=e.getObjectByName("Bip01_R_Toe0")??e.getObjectByName("Bip01_R_Foot");if(!n||!s)return;e.updateMatrixWorld(!0);const r=Math.min(n.getWorldPosition(pi).y,s.getWorldPosition(pi).y),o=(i.toeRestY??.006)-r;Math.abs(o)<5e-4||(t.getWorldPosition(pi),pi.y+=o,t.parent.worldToLocal(pi),t.position.copy(pi),e.updateMatrixWorld(!0))}function eI(i,e,t,n,s){return(i.fireT??0)>0||s>0?"fire":n&&e?"aimwalk":n?"aim":e&&t>=3.1?"run":e?"walk":"idle"}function _p(i,e){const t=new $e,n=cg(i.soldier);nm(n),im(n,e),sm(n);const s=Gw(n,i.rifle);t.add(n);const r=Es();r.position.set(.18,1.28,.72),t.add(r);const a=_s("infantry",e);t.add(a);const o=new R_(n),l={idle:"idle_rifle",walk:"walk_rifle",run:"run_rifle",aim:"aim_rifle",aimwalk:"aimwalk_rifle",fire:"fire_rifle"},c={};for(const[x,_]of Object.entries(l)){const E=i.anims.find(M=>M.name===_);if(!E)throw new Error(`Soldier animation missing: ${_}`);const y=o.clipAction(E);x==="fire"&&(y.setLoop(xA,1),y.clampWhenFinished=!0),c[x]=y}c.idle?.play();const d=n.getObjectByName("Bip01_Pelvis"),h=n.getObjectByName("Bip01_L_Foot"),u=n.getObjectByName("Bip01_R_Foot"),f=n.getObjectByName("Bip01_L_Toe0"),p=n.getObjectByName("Bip01_R_Toe0");n.updateMatrixWorld(!0);const m=h&&u?Math.min(h.getWorldPosition(pi).y,u.getWorldPosition(pi).y):.1,g=f&&p?Math.min(f.getWorldPosition(pi).y,p.getWorldPosition(pi).y):.006,A=new Map;return n.traverse(x=>{x.isBone&&A.set(x.name,x.quaternion.clone())}),{root:t,limbs:[],flash:r,token:a,bodyMats:[],mixer:o,actions:c,active:"idle",placeholder:!1,rifle:s?.rifle,hand:s?.hand,body:n,pelvis:d??void 0,pelvisRest:d?d.position.clone():void 0,footRestY:m,toeRestY:g,restLocal:A,fireT:0}}function tI(i,e){const t=_p(i,e),n=[t],s=[[-.85,.35],[.85,.35],[0,-.75]];for(const[r,a]of s){const o=_p(i,e);o.root.position.set(r,0,a),t.root.add(o.root),n.push(o)}return t.root.userData.members=n,t}function nI(i,e,t,n,s,r,a,o,l,c){const d=i.root.userData.members??[i];for(const h of d)om(h,"infantry",e,t,n,s,r,a,o,l,c)}function iI(i,e){const t=new $e,n=i.tank.clone(!0);nm(n),im(n,e),sm(n),t.add(n);const s=n.getObjectByName("turret")??void 0,r=n.getObjectByName("gun")??void 0,a=Es();a.position.set(0,1.7,4.6),t.add(a);const o=_s("abrams",e);return t.add(o),{root:t,turret:s,gun:r,limbs:[],flash:a,token:o,bodyMats:[],placeholder:!1}}function om(i,e,t,n,s,r,a=.016,o=!1,l=0,c=!1,d=0){i.token.material.opacity=0,i.token.visible=!1;const h=1-r*.92;i.root.traverse(f=>{if(f instanceof ie&&f!==i.flash){const p=Array.isArray(f.material)?f.material:[f.material];for(const m of p)"opacity"in m&&(m.transparent=r>.05||s,m.opacity=s?.55*h:h)}});const u=i.flash instanceof ie?i.flash.material:null;if(u&&(u.opacity=n>0?.95:0,i.flash.visible=n>0,i.flash.scale.setScalar(e==="abrams"?2.4:1.2)),i.mixer&&i.actions){n>.12&&(i.fireT??0)<=0&&(i.fireT=.42),i.fireT=Math.max(0,(i.fireT??0)-a);const f=eI(i,o,d,c,n);if(i.active!==f){const g=i.actions[f],A=i.active?i.actions[i.active]:void 0;g&&(g.reset().fadeIn(.1).play(),A?.fadeOut(.1)),i.active=f}const p=f==="run"?i.actions.run:f==="walk"||f==="aimwalk"?i.actions[f]:void 0;if(p){const x=(f==="run"?1.55:1.15)/(f==="run"?.792:1.292);p.timeScale=gt.clamp(Math.max(d,1.2)/x,.75,3.4)}i.mixer.update(a),i.pelvis&&i.pelvisRest&&(i.pelvis.position.x=i.pelvisRest.x,i.pelvis.position.z=i.pelvisRest.z),md(i),i.aimYaw=l,bp(i),$w(i,a,l,o),md(i),bp(i),md(i),Zw(i,c),Jw(i,n,c),Yw(i);const m=i.rifle?.getObjectByName("muzzle");m&&(i.root.updateMatrixWorld(!0),m.getWorldPosition(yn),i.root.worldToLocal(yn),i.flash.position.copy(yn),i.flash.scale.setScalar(.28))}if(e==="infantry"&&i.limbs.length>=8){const f=Math.sin(t)*.55;i.limbs[0].rotation.x=f,i.limbs[1].rotation.x=-f,i.limbs[2].rotation.x=Math.max(0,-f)*.6,i.limbs[3].rotation.x=Math.max(0,f)*.6,i.limbs[4].rotation.x=-f*.45,i.limbs[5].rotation.x=f*.45-(n>0?.95:.35),i.limbs[4].rotation.x=-f*.45-(n>0?.55:.1);const p=i.root.userData.rifle;p&&(p.rotation.x=n>0?-.28:-.12)}s&&(i.root.rotation.z=.18,i.root.position.y-=.05)}const lm={rifle:"/test/audio/sfx/rifle.ogg",mg:"/test/audio/sfx/mg.ogg",cannon:"/test/audio/sfx/cannon.ogg",explosion:"/test/audio/sfx/explosion.ogg",heli:"/test/audio/sfx/heli.ogg",click:"/test/audio/sfx/click.ogg",build:"/test/audio/sfx/build.ogg",research:"/test/audio/sfx/research.ogg"},Ep=new Map;let Hn=null,lh=0,ch=0,dh=0,hh=0;function cm(){const i=Nt();return Math.max(0,Math.min(1,i.sfx*i.master))}function Qr(i,e=1){const t=cm()*e;if(t<=0)return;let n=Ep.get(i);n||(n=new Audio(lm[i]),Ep.set(i,n));const s=n.cloneNode(!0);s.volume=t,s.play().catch(()=>{})}function dm(i){i.addEventListener("click",e=>{e.target.closest("button")&&Qr("click",.7)},!0)}function sI(i){i.shotsFired>lh&&Qr(i.lastShotKind,.55),lh=i.shotsFired;const e=i.fx.filter(n=>n.kind==="boom"||n.kind==="artillery").length;e>hh&&Qr("explosion",.7),hh=e,i.jobs.length<ch&&Qr("build",.8),ch=i.jobs.length,i.researchJobs.length<dh&&Qr("research",.8),dh=i.researchJobs.length,i.units.some(n=>n.alive&&(n.kind==="heli"||n.kind==="gunship"||n.kind==="tiltrotor"))?(Hn||(Hn=new Audio(lm.heli),Hn.loop=!0),Hn.volume=cm()*.35,Hn.paused&&Hn.play().catch(()=>{})):Hn&&!Hn.paused&&Hn.pause()}function rI(){lh=0,ch=0,dh=0,hh=0,Hn&&(Hn.pause(),Hn=null)}const vp=[{quote:"We will accept nothing less than full Victory!",person:"Dwight D. Eisenhower",role:"Supreme Allied Commander",era:"WWII",year:1944,source:"Order of the Day, June 6, 1944 (National Archives)"},{quote:"If any blame or fault attaches to the attempt it is mine alone.",person:"Dwight D. Eisenhower",role:"Supreme Allied Commander",era:"WWII",year:1944,source:"Unsent D-Day note (Eisenhower Library)"},{quote:"Plans are worthless, but planning is everything.",person:"Dwight D. Eisenhower",role:"President, former General",era:"Cold War",year:1957,source:"Remarks to the National Defense Executive Reserve Conference, Nov 14, 1957"},{quote:"Never tell people how to do things. Tell them what to do and they will surprise you with their ingenuity.",person:"George S. Patton",role:"General",era:"WWII",year:1947,source:"War As I Knew It (1947)"},{quote:"Old soldiers never die; they just fade away.",person:"Douglas MacArthur",role:"General of the Army",era:"Korean War",year:1951,source:"Farewell Address to Congress, Apr 19, 1951"},{quote:"In war there is no substitute for victory.",person:"Douglas MacArthur",role:"General of the Army",era:"Korean War",year:1951,source:"Farewell Address to Congress, Apr 19, 1951"},{quote:"Duty, Honor, Country: Those three hallowed words reverently dictate what you ought to be, what you can be, what you will be.",person:"Douglas MacArthur",role:"General of the Army",era:"Post-WWII",year:1962,source:"Thayer Award address, West Point, May 12, 1962"},{quote:"I shall return.",person:"Douglas MacArthur",role:"General",era:"WWII",year:1942,source:"Statement on arrival in Australia, Mar 20, 1942"},{quote:"Ours is a world of nuclear giants and ethical infants.",person:"Omar Bradley",role:"General of the Army",era:"Cold War",year:1948,source:"Armistice Day address, Boston, Nov 10, 1948"},{quote:"Among the Americans who served on Iwo Island, uncommon valor was a common virtue.",person:"Chester W. Nimitz",role:"Fleet Admiral",era:"WWII",year:1945,source:"Pacific Fleet communique, March 1945"},{quote:"Nuts!",person:"Anthony McAuliffe",role:"Brigadier General, 101st Airborne",era:"WWII",year:1944,source:"Reply to German surrender demand, Bastogne, Dec 22, 1944"},{quote:"First we're going to cut it off, and then we're going to kill it.",person:"Colin Powell",role:"Chairman of the Joint Chiefs",era:"Gulf War",year:1991,source:"Pentagon briefing, Jan 23, 1991"},{quote:"Be polite, be professional, but have a plan to kill everybody you meet.",person:"James Mattis",role:"Major General",era:"Iraq War",year:2003,source:"Fiasco, Thomas E. Ricks (2006)"},{quote:"It takes a network to defeat a network.",person:"Stanley McChrystal",role:"General",era:"Iraq and Afghanistan",year:2011,source:"It Takes a Network, Foreign Policy, 2011"},{quote:"If you want to change the world, start off by making your bed.",person:"William H. McRaven",role:"Admiral",era:"Modern",year:2014,source:"University of Texas commencement address, May 17, 2014"},{quote:"If you can't do the little things right, you will never do the big things right.",person:"William H. McRaven",role:"Admiral",era:"Modern",year:2014,source:"University of Texas commencement address, May 17, 2014"},{quote:"You can't change the world alone. You will need some help.",person:"William H. McRaven",role:"Admiral",era:"Modern",year:2014,source:"University of Texas commencement address, May 17, 2014"},{quote:"If you want to change the world, don't ever, ever ring the bell.",person:"William H. McRaven",role:"Admiral",era:"Modern",year:2014,source:"University of Texas commencement address, May 17, 2014"},{quote:"I fell in love with my country when I was a prisoner in someone else's.",person:"John McCain",role:"Captain, Vietnam POW",era:"Vietnam",year:2008,source:"Convention acceptance speech, Sep 4, 2008"},{quote:"We go to liberate, not to conquer.",person:"Tim Collins",role:"Lieutenant Colonel, Royal Irish Regiment",era:"Iraq War",year:2003,source:"Eve-of-battle speech, Mar 19, 2003"},{quote:"If you are ferocious in battle remember to be magnanimous in victory.",person:"Tim Collins",role:"Lieutenant Colonel, Royal Irish Regiment",era:"Iraq War",year:2003,source:"Eve-of-battle speech, Mar 19, 2003"}];function aI(){return(Array.isArray(vp)?vp:[]).filter(e=>e.quote&&e.person&&e.role&&e.source)}function hm(){const i=aI();return i.length?i[Math.floor(Math.random()*i.length)]??null:null}function um(i){return i.quote}function fm(i){return`- ${i.person}, ${i.role}`}const su={us:{wall:1317148,floor:1712164,table:3160126,light:16757575,accent:"#65c5df",gold:"#c5a36a",title:"TASK FORCE 93  ·  BRIDGEHEAD",emblem:"/test/assets/tf93-patch.webp"},china:{wall:789776,floor:1052948,table:1447964,light:16722474,accent:"#A3262A",gold:"#D9A441",title:"STRIKE GROUP 71  ·  BRIDGEHEAD",emblem:"/test/assets/sg71-main.webp"}},Ps={w:5.4,h:.28,d:3.4,y:.92,glassY:1.08,glassW:5,glassD:3};function ra(i,e=512,t=320){const n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);const s=new qi(n);return s.colorSpace=yt,s}function qt(i,e,t){return t&&(e.transparent=!0,e.opacity=0),i.push(e),e}function Vt(i,e,t,n,s,r,a){const o=new ie(new ce(i,e,t),n);return o.position.set(s,r,a),o}function Hs(i,e,t,n,s,r){const a=new ie(new wt(i,e),t);return a.position.set(n,s,r),a}function oI(i){return ra(e=>{e.fillStyle="#0b1c24",e.fillRect(0,0,512,512),e.fillStyle="#1d3a32",e.fillRect(36,36,440,400),e.strokeStyle="#65c5df",e.lineWidth=3,e.strokeRect(36,36,440,400),e.fillStyle="#2f6f96",e.fillRect(40,48,28,376),e.fillRect(68,236,280,22),e.fillStyle="#c4b48a",e.fillRect(236,48,28,376),e.fillStyle="#d8c48a",e.fillRect(148,228,36,38),e.fillRect(236,228,36,38),e.fillStyle="#72c98b",e.beginPath(),e.arc(150,180,22,0,Math.PI*2),e.arc(256,250,22,0,Math.PI*2),e.arc(360,180,22,0,Math.PI*2),e.fill(),e.fillStyle="#f2eddf",e.font="700 34px Segoe UI, sans-serif",e.textAlign="center",e.fillText(i.toUpperCase(),256,478)},512,512)}function lI(){return ra((i,e,t)=>{i.fillStyle="#12080a",i.fillRect(0,0,e,t),i.fillStyle="#2a2422",i.beginPath(),i.moveTo(20,250),i.lineTo(90,80),i.lineTo(180,140),i.lineTo(250,50),i.lineTo(340,120),i.lineTo(420,70),i.lineTo(500,180),i.lineTo(500,300),i.lineTo(20,300),i.fill(),i.strokeStyle="#6a3030",i.lineWidth=2,i.stroke(),i.strokeStyle="#ff3a3a",i.lineWidth=3;for(const[n,s,r]of[[160,150,34],[300,120,26],[380,190,30]])i.beginPath(),i.arc(n,s,r,0,Math.PI*2),i.stroke(),i.beginPath(),i.arc(n,s,6,0,Math.PI*2),i.fillStyle="#ff3a3a",i.fill();i.strokeStyle="#d9a441",i.strokeRect(8,8,e-16,t-16),i.fillStyle="#ffb0b0",i.font="700 18px Segoe UI, sans-serif",i.fillText("BRIDGEHEAD",18,28)})}function cI(){return ra((i,e,t)=>{i.fillStyle="#14080a",i.fillRect(0,0,e,t),i.fillStyle="#8d1c22",i.beginPath(),i.moveTo(70,70),i.lineTo(210,40),i.lineTo(300,80),i.lineTo(280,160),i.lineTo(320,230),i.lineTo(220,280),i.lineTo(90,240),i.lineTo(50,150),i.closePath(),i.fill(),i.strokeStyle="#ff5a5a",i.lineWidth=3,i.stroke(),i.fillStyle="#1a1010";const n=[()=>{i.fillRect(360,40,70,28),i.fillRect(378,28,34,14),i.fillRect(418,48,28,8)},()=>{i.beginPath(),i.ellipse(400,120,42,12,0,0,Math.PI*2),i.fill(),i.fillRect(392,108,16,24)},()=>{i.fillRect(368,168,64,10),i.fillRect(392,158,16,30),i.beginPath(),i.arc(400,168,18,0,Math.PI*2),i.fill()},()=>{i.fillRect(392,230,16,36),i.beginPath(),i.arc(400,222,10,0,Math.PI*2),i.fill()}];for(const s of n)s();i.strokeStyle="#d9a441",i.strokeRect(8,8,e-16,t-16),i.fillStyle="#ffb0b0",i.font="700 18px Segoe UI, sans-serif",i.fillText("SG71 THEATER",18,28)})}function dI(){return ra(i=>{i.fillStyle="#1a1214",i.fillRect(0,0,512,512),i.fillStyle="#3a3030",i.beginPath(),i.moveTo(40,400),i.lineTo(120,80),i.lineTo(260,160),i.lineTo(360,60),i.lineTo(480,220),i.lineTo(460,460),i.lineTo(60,470),i.fill(),i.fillStyle="#8d1c22",i.globalAlpha=.55,i.fillRect(40,80,180,300),i.globalAlpha=1,i.strokeStyle="#d9a441",i.lineWidth=3,i.beginPath(),i.moveTo(80,360),i.lineTo(200,220),i.lineTo(340,260),i.stroke(),i.fillStyle="#ff4a4a";for(const[e,t]of[[160,180],[280,240],[360,160]])i.beginPath(),i.arc(e,t,10,0,Math.PI*2),i.fill()},512,512)}function pm(i,e,t,n,s){const r=new $e,a=new ie(new bi(.12,.42,4,8),i);a.position.y=.42;const o=new ie(new bi(.16,.38,4,8),i);o.position.y=.98;const l=new ie(new vt(.13,10,8),e);return l.position.y=1.38,r.add(a,o,l),r.position.set(t,0,n),r.rotation.y=s,r}function Am(i,e,t,n){const s=new $e;return s.add(Vt(.52,.1,.5,i,0,.52,0)),s.add(Vt(.52,.62,.08,i,0,.86,-.24)),s.add(Vt(.08,.42,.08,i,-.2,.26,.16)),s.add(Vt(.08,.42,.08,i,.2,.26,.16)),s.position.set(e,0,t),s.rotation.y=n,s}function hI(i,e,t,n){const s=qt(e,new Qe({color:1052948,roughness:.55,metalness:.45}),n),r=qt(e,new Qe({color:14263361,roughness:.35,metalness:.7}),n),a=qt(e,new ze({color:16722474}),n),o=qt(e,new Qe({color:1315862,roughness:.72,metalness:.08}),n),l=qt(e,new ze({color:16726586}),n),c=qt(e,new Qe({color:4016684,roughness:.86}),n),d=qt(e,new Qe({color:11569512,roughness:.55}),n);i.add(Vt(5.9,.08,3.9,r,0,.76,0)),i.add(Vt(5.7,.05,.08,l,0,.8,1.86)),i.add(Vt(5.7,.05,.08,l,0,.8,-1.86)),i.add(Vt(.08,.05,3.7,l,2.86,.8,0)),i.add(Vt(.08,.05,3.7,l,-2.86,.8,0)),i.add(Vt(6.1,.7,.18,s,0,.42,1.78)),i.add(Vt(6.1,.7,.18,s,0,.42,-1.78));for(const[A,x,_]of[[-1.8,2.35,Math.PI],[0,2.35,Math.PI],[1.8,2.35,Math.PI],[-1.8,-2.35,0],[0,-2.35,0],[1.8,-2.35,0],[-3.35,.7,Math.PI/2],[-3.35,-.7,Math.PI/2],[3.35,.7,-Math.PI/2],[3.35,-.7,-Math.PI/2]])i.add(Am(o,A,x,_)),i.add(pm(c,d,A,x,_));i.add(Vt(.08,5.4,.08,a,-7.6,2.8,-6.7)),i.add(Vt(.08,5.4,.08,a,7.6,2.8,-6.7)),i.add(Vt(14.8,.06,.06,a,0,5.55,-6.7)),i.add(Vt(14.8,.05,.05,r,0,5.35,-6.7)),i.add(Vt(.08,4.6,.08,r,-2.15,3.3,-6.72)),i.add(Vt(.08,4.6,.08,r,2.15,3.3,-6.72)),i.add(Vt(4.4,.08,.08,r,0,5.55,-6.72)),i.add(Vt(4.4,.08,.08,r,0,1.05,-6.72));const h=new hc().load("/test/assets/sg71-main.webp");h.colorSpace=yt;const u=qt(e,new ze({map:h,transparent:!0}),n);i.add(Hs(3.3,3.3,u,0,3.35,-6.78));const f=qt(e,new ze({map:lI()}),n),p=qt(e,new ze({map:cI()}),n);i.add(Hs(3.5,2.15,f,-5.15,3.15,-6.8)),i.add(Hs(3.5,2.15,p,5.15,3.15,-6.8)),i.add(Vt(3.7,.06,.06,r,-5.15,4.28,-6.76)),i.add(Vt(3.7,.06,.06,r,5.15,4.28,-6.76));const m=new Zs(16722474,n?0:5.5,12);m.userData.base=5.5,m.position.set(0,2.4,-4.2);const g=new Zs(14263361,n?0:2.2,10);g.userData.base=2.2,g.position.set(0,5.2,.4),t.push(m,g),i.add(m,g)}function uI(i,e,t){const n=su.us,s=qt(e,new Qe({color:9074760,roughness:.86}),t),r=qt(e,new Qe({color:11569512,roughness:.55}),t),a=qt(e,new Qe({color:2761756,roughness:.72}),t);for(const[d,h,u]of[[-1.8,2.35,Math.PI],[0,2.35,Math.PI],[1.8,2.35,Math.PI],[-1.8,-2.35,0],[1.8,-2.35,0],[-3.35,0,Math.PI/2],[3.35,0,-Math.PI/2]])i.add(Am(a,d,h,u)),i.add(pm(s,r,d,h,u));const o=ra(d=>{d.fillStyle="#090d10",d.fillRect(0,0,1024,256),d.strokeStyle=n.accent,d.lineWidth=8,d.strokeRect(12,12,1e3,232),d.fillStyle="#f2eddf",d.font="700 72px Segoe UI, sans-serif",d.textAlign="center",d.fillText("ALWAYS FAITHFUL",512,120),d.fillStyle=n.gold,d.font="600 28px Segoe UI, sans-serif",d.fillText(n.title,512,180)},1024,256),l=ra(d=>{d.fillStyle="#07140c",d.fillRect(0,0,256,256),d.strokeStyle="#72c98b",d.lineWidth=3,d.beginPath(),d.arc(128,128,90,0,Math.PI*2),d.stroke(),d.beginPath(),d.moveTo(128,128),d.lineTo(200,70),d.stroke()},256,256),c=new hc().load(n.emblem);c.colorSpace=yt,i.add(Hs(6.4,1.6,qt(e,new ze({map:o}),t),0,3.4,-6.85)),i.add(Hs(1.5,1.5,qt(e,new ze({map:c,transparent:!0}),t),0,4.7,-6.82)),i.add(Hs(1.8,1.8,qt(e,new ze({map:l}),t),-5.6,2.8,-6.85)),i.add(Hs(1.8,1.8,qt(e,new ze({map:l}),t),5.6,2.8,-6.85))}function gm(i,e,t="Bridgehead"){const n=su[i],s=e==="match",r=new $e,a=[],o=[],l=qt(a,new Qe({color:n.wall,roughness:.92,side:Sn}),s),c=qt(a,new Qe({color:n.floor,roughness:.85}),s),d=qt(a,new Qe({color:n.table,roughness:.45,metalness:.35}),s),h=new ie(new ce(16,7,14),l);h.position.y=2.4;const u=new ie(new wt(16,14),c);u.rotation.x=-Math.PI/2;const f=new ie(new ce(Ps.w,Ps.h,Ps.d),d);if(f.position.y=Ps.y,r.add(h,u,f),e==="menu"){const m=i==="china"?dI():oI(t),g=new ie(new wt(Ps.glassW,Ps.glassD),qt(a,new Qe({map:m,emissive:i==="china"?4853780:1722968,emissiveIntensity:.35,roughness:.35}),s));g.rotation.x=-Math.PI/2,g.position.y=Ps.glassY,r.add(g)}i==="china"?hI(r,a,o,s):uI(r,a,s);const p=new Zs(n.light,s?0:6,12);return p.userData.base=6,p.position.set(0,e==="match"?2.2:1.6,.4),o.push(p),r.add(p),{root:r,mats:a,lights:o}}function fI(i,e){for(const t of i.mats)t.transparent=!0,t.opacity=e;for(const t of i.lights)t.intensity=(t.userData.base??0)*e}const mm="af-last-map",pI="af-faction";function uh(){try{return localStorage.getItem(pI)==="china"?"china":"us"}catch{return"us"}}function AI(){const i=document.createElement("canvas");i.width=256,i.height=256;const e=i.getContext("2d");return e.fillStyle="#3a3f44",e.beginPath(),e.arc(128,128,118,0,Math.PI*2),e.fill(),e.strokeStyle="#A3262A",e.lineWidth=14,e.stroke(),e.strokeStyle="#D9A441",e.lineWidth=4,e.beginPath(),e.arc(128,128,96,0,Math.PI*2),e.stroke(),e.fillStyle="#D9A441",e.font="700 42px Segoe UI, sans-serif",e.textAlign="center",e.fillText("SG71",128,142),i.toDataURL("image/png")}function yp(){try{return localStorage.getItem(mm)||"Bridgehead"}catch{return"Bridgehead"}}function bm(i){try{localStorage.setItem(mm,i)}catch{}}let Wn=null;function Mp(){Wn||(Wn=new Audio("/test/audio/tf93_main_theme.mp3"),Wn.loop=!0),Wn.volume=Math.max(0,Math.min(1,Nt().music*Nt().master)),Wn.play().catch(()=>{})}function gI(){Wn&&(Wn.volume=Math.max(0,Math.min(1,Nt().music*Nt().master)))}function fh(i=900){if(!Wn)return;const e=Wn.volume,t=performance.now(),n=s=>{if(!Wn)return;const r=Math.min(1,(s-t)/i);Wn.volume=e*(1-r),r<1?requestAnimationFrame(n):Wn.pause()};requestAnimationFrame(n)}function mI(i="#72c98b"){const e=hm();if(!e)return null;const t=document.createElement("canvas");t.width=1024,t.height=256;const n=t.getContext("2d");n.fillStyle="#090d10",n.fillRect(0,0,1024,256),n.strokeStyle=i,n.lineWidth=6,n.strokeRect(10,10,1004,236),n.fillStyle="#f2eddf",n.font="600 28px Segoe UI, sans-serif",n.textAlign="center";const s=um(e);n.fillText(s.length>64?`${s.slice(0,62)}…`:s,512,110),n.fillStyle="#b49a70",n.font="500 22px Segoe UI, sans-serif",n.fillText(fm(e),512,160);const r=new qi(t);return r.colorSpace=yt,r}function bI(i,e){const t=uh(),n=su[t],s=n.emblem||AI(),r=document.createElement("section");r.className="ops-room",r.dataset.faction=t,r.style.setProperty("--ops-accent",n.accent),r.style.setProperty("--ops-gold",n.gold),r.innerHTML=`
    <div class="ops-menu">
      <img class="ops-emblem" src="${s}" alt="${uh()==="china"?"Strike Group 71":"Task Force 93"}">
      <button type="button" data-ops="skirmish">SKIRMISH</button>
      <button type="button" data-ops="tutorial">TUTORIAL</button>
      <button type="button" data-ops="settings">SETTINGS</button>
    </div>
    <p class="ops-last">Last map: ${yp()}</p>`,i.appendChild(r),dm(r);const a=document.createElement("canvas");a.className="ops-canvas",r.prepend(a);const o=new og({canvas:a,antialias:!0});o.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6)),o.toneMapping=Eo,o.toneMappingExposure=.92;const l=new BA,c=t==="china";l.background=new Le(c?525318:593168),l.fog=new co(c?525318:593168,8,22);const d=new Mn(42,1,.1,40),h=gm(t,"menu",yp());l.add(h.root);const u=mI(c?n.accent:"#72c98b");if(u&&!c){const b=new ie(new wt(4.6,1.15),new ze({map:u}));b.position.set(0,2.15,-6.85),l.add(b)}l.add(new p_(c?2757654:3160126,c?.28:.35));const f=new Zs(c?n.light:6669791,8,10);if(f.position.set(0,1.6,0),l.add(f),!c){const b=new Zs(7522699,3.2,8);b.position.set(-5.2,2.8,-5.4),l.add(b)}const p=new KA(n.light,c?4.2:6,16,.7,.4);p.position.set(0,6.2,1.5),p.target.position.set(0,.9,0),l.add(p,p.target);const m=new Zs(n.light,c?1.6:2.4,10);m.position.set(3.5,5.4,2),l.add(m);const g=()=>{const b=r.clientWidth||window.innerWidth,v=r.clientHeight||window.innerHeight;o.setSize(b,v,!1),d.aspect=b/Math.max(1,v),d.updateProjectionMatrix()};g(),window.addEventListener("resize",g);let A=!0,x=0,_=!1;const E=performance.now(),y=b=>{if(!A)return;const v=(b-E)/1e3;_&&(x=Math.min(1,x+.018));const C=_?0:v*.12,I=gt.lerp(7.4,2.4,x),R=gt.lerp(3.6,1.7,x);d.position.set(Math.sin(C)*I,R,Math.cos(C)*I),d.lookAt(0,1.05,0),o.render(l,d),requestAnimationFrame(y)};requestAnimationFrame(y);const M=()=>Mp();return r.addEventListener("pointerdown",M,{once:!0}),Mp(),r.querySelector("[data-ops=skirmish]").addEventListener("click",()=>{_||(_=!0,bm("Bridgehead"),window.setTimeout(()=>e.skirmish(),1100))}),r.querySelector("[data-ops=tutorial]").addEventListener("click",()=>e.tutorial()),r.querySelector("[data-ops=settings]").addEventListener("click",()=>e.settings()),{root:r,fadeTheme:()=>fh(),destroy:()=>{A=!1,window.removeEventListener("resize",g),o.dispose(),r.remove()}}}function Ri(i,e=.86,t=.04){return new Qe({color:i,roughness:e,metalness:t})}function La(i,e,t,n,s,r,a){const o=new ie(new ce(i,e,t),n);return o.position.set(s,r,a),o.castShadow=!0,o.receiveShadow=!0,o}function xI(i,e){const t=new ie(new wt(120,36),e);t.rotation.x=-Math.PI/2,t.position.set(0,.18,-68),i.add(t);const n=new ie(new wt(110,3.2),new ze({color:14151410,transparent:!0,opacity:.55,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(0,.28,-53.2),i.add(n);const s=new ie(new wt(96,10,24,4),Ri(12758650,.95));s.rotation.x=-Math.PI/2,s.position.set(0,.22,-49.2),i.add(s);const r=Ri(5068360,.7,.2);for(const[x,_,E]of[[-10,-51.5,.2],[2,-52.2,-.1],[12,-56,.05],[-16,-57,-.15]]){const y=new $e;y.add(La(2.2,.45,5.4,r,0,.3,0)),y.add(La(1.6,.5,1.4,Ri(3817528,.6,.25),0,.7,-1.4)),y.position.set(x,_<-54?.05:qe(x,Math.max(_,-52.4)),_),y.rotation.y=E,i.add(y)}const a=Ri(7169884,.92),o=new sn(new dc(1,0),a,80),l=new Tt;let c=0;for(let x=0;x<80;x++){const E=(x%2===0?-1:1)<0?-40.5+x%5*.4:34+x%6*1.4,y=-46+x*2.3%92;go(E,y)||(l.position.set(E,qe(E,y)+.4,y),l.scale.setScalar(.7+x%4*.25),l.rotation.set(.2,x,.1),l.updateMatrix(),o.setMatrixAt(c++,l.matrix))}o.count=c,o.castShadow=!0,i.add(o);const d=Ri(9077104,.9),h=Ri(5916216,.88),u=new sn(new ce(2.1,1.6,1.9),d,36),f=new sn(new yo(1.6,.8,4),h,36);let p=0;for(let x=0;x<6;x++)for(let _=0;_<6;_++){const E=-8+_*3.1,y=-6+x*3;Math.hypot(E,y-2)<3.2||(l.position.set(E,qe(E,y)+.8,y),l.rotation.set(0,(_+x)%2?.08:-.05,0),l.scale.setScalar(1),l.updateMatrix(),u.setMatrixAt(p,l.matrix),l.position.y=qe(E,y)+1.9,l.rotation.y+=Math.PI/4,l.updateMatrix(),f.setMatrixAt(p,l.matrix),p+=1)}u.count=p,f.count=p,u.castShadow=!0,i.add(u,f);const m=new $e;m.add(La(.35,7.2,.35,Ri(6975596,.5,.4),0,3.6,0));const g=new ie(new vt(.28,10,8),new Qe({color:16726578,emissive:16720408,emissiveIntensity:1.4}));g.position.y=7.3,m.add(g),m.position.set(0,qe(0,2),2),i.add(m);const A=Ri(8025448,.9);for(const[x,_,E]of[[0,-42,!1],[0,42,!0]]){const y=Ri(E?11809580:2969466,.7);for(const[M,b,v,C]of[[0,7.2,14,.4],[0,-7.2,14,.4],[7.2,0,.4,14],[-7.2,0,.4,14]])i.add(La(v,1.5,C,A,x+M,qe(x+M,_+b)+.75,_+b));i.add(La(1.4,.7,.08,y,x+2.2,qe(x,_)+3.4,_))}}const $s={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class ar{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _I=new uc(-1,1,1,-1,0,1);class EI extends Ht{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}}const vI=new EI;class gc{constructor(e){this._mesh=new ie(vI,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_I)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class xm extends ar{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof an?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Oi.clone(e.uniforms),this.material=new an({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new gc(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Sp extends ar{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class yI extends ar{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class MI{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new Ce);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Pt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xm($s),this.copyPass.material.blending=Fn,this.timer=new m_}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Sp!==void 0&&(a instanceof Sp?n=!0:a instanceof yI&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ce);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class SI extends ar{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Le}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const wI={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Le(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class aa extends ar{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ce(e.x,e.y):new Ce(256,256),this.clearColor=new Le(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,a,{type:Pt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){const h=new bn(r,a,{type:Pt,depthBuffer:!1});h.texture.name="UnrealBloomPass.h"+d,h.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(h);const u=new bn(r,a,{type:Pt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+d,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=wI;this.highPassUniforms=Oi.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new an({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ce(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1),new L(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Oi.clone($s.uniforms),this.blendMaterial=new an({uniforms:this.copyUniforms,vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,premultipliedAlpha:!0,blending:hi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Le,this._oldClearAlpha=1,this._basic=new ze,this._fsQuad=new gc(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ce(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=aa.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=aa.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new an({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ce(.5,.5)},direction:{value:new Ce(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new an({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}aa.BlurDirectionX=new Ce(1,0);aa.BlurDirectionY=new Ce(0,1);const II={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ce(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};class CI extends xm{constructor(){super(II)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}}const fl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class TI extends ar{constructor(){super(),this.isOutputPass=!0,this.uniforms=Oi.clone(fl.uniforms),this.material=new HA({name:fl.name,uniforms:this.uniforms,vertexShader:fl.vertexShader,fragmentShader:fl.fragmentShader}),this._fsQuad=new gc(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ot.getTransfer(this._outputColorSpace)===Mt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ch?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Th?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bh?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Dh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Lh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Rh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class BI{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),d=(3-Math.sqrt(3))/6,h=(l+c)*d,u=l-h,f=c-h,p=e-u,m=t-f;let g,A;p>m?(g=1,A=0):(g=0,A=1);const x=p-g+d,_=m-A+d,E=p-1+2*d,y=m-1+2*d,M=l&255,b=c&255,v=this.perm[M+this.perm[b]]%12,C=this.perm[M+g+this.perm[b+A]]%12,I=this.perm[M+1+this.perm[b+1]]%12;let R=.5-p*p-m*m;R<0?n=0:(R*=R,n=R*R*this._dot(this.grad3[v],p,m));let D=.5-x*x-_*_;D<0?s=0:(D*=D,s=D*D*this._dot(this.grad3[C],x,_));let k=.5-E*E-y*y;return k<0?r=0:(k*=k,r=k*k*this._dot(this.grad3[I],E,y)),70*(n+s+r)}noise3d(e,t,n){let s,r,a,o;const c=(e+t+n)*.3333333333333333,d=Math.floor(e+c),h=Math.floor(t+c),u=Math.floor(n+c),f=1/6,p=(d+h+u)*f,m=d-p,g=h-p,A=u-p,x=e-m,_=t-g,E=n-A;let y,M,b,v,C,I;x>=_?_>=E?(y=1,M=0,b=0,v=1,C=1,I=0):x>=E?(y=1,M=0,b=0,v=1,C=0,I=1):(y=0,M=0,b=1,v=1,C=0,I=1):_<E?(y=0,M=0,b=1,v=0,C=1,I=1):x<E?(y=0,M=1,b=0,v=0,C=1,I=1):(y=0,M=1,b=0,v=1,C=1,I=0);const R=x-y+f,D=_-M+f,k=E-b+f,T=x-v+2*f,U=_-C+2*f,Q=E-I+2*f,O=x-1+3*f,$=_-1+3*f,G=E-1+3*f,W=d&255,q=h&255,te=u&255,xe=this.perm[W+this.perm[q+this.perm[te]]]%12,K=this.perm[W+y+this.perm[q+M+this.perm[te+b]]]%12,de=this.perm[W+v+this.perm[q+C+this.perm[te+I]]]%12,Me=this.perm[W+1+this.perm[q+1+this.perm[te+1]]]%12;let Te=.6-x*x-_*_-E*E;Te<0?s=0:(Te*=Te,s=Te*Te*this._dot3(this.grad3[xe],x,_,E));let he=.6-R*R-D*D-k*k;he<0?r=0:(he*=he,r=he*he*this._dot3(this.grad3[K],R,D,k));let Oe=.6-T*T-U*U-Q*Q;Oe<0?a=0:(Oe*=Oe,a=Oe*Oe*this._dot3(this.grad3[de],T,U,Q));let At=.6-O*O-$*$-G*G;return At<0?o=0:(At*=At,o=At*At*this._dot3(this.grad3[Me],O,$,G)),32*(s+r+a+o)}noise4d(e,t,n,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let d,h,u,f,p;const m=(e+t+n+s)*l,g=Math.floor(e+m),A=Math.floor(t+m),x=Math.floor(n+m),_=Math.floor(s+m),E=(g+A+x+_)*c,y=g-E,M=A-E,b=x-E,v=_-E,C=e-y,I=t-M,R=n-b,D=s-v,k=C>I?32:0,T=C>R?16:0,U=I>R?8:0,Q=C>D?4:0,O=I>D?2:0,$=R>D?1:0,G=k+T+U+Q+O+$,W=a[G][0]>=3?1:0,q=a[G][1]>=3?1:0,te=a[G][2]>=3?1:0,xe=a[G][3]>=3?1:0,K=a[G][0]>=2?1:0,de=a[G][1]>=2?1:0,Me=a[G][2]>=2?1:0,Te=a[G][3]>=2?1:0,he=a[G][0]>=1?1:0,Oe=a[G][1]>=1?1:0,At=a[G][2]>=1?1:0,Fe=a[G][3]>=1?1:0,tt=C-W+c,dt=I-q+c,Ke=R-te+c,Ut=D-xe+c,J=C-K+2*c,_e=I-de+2*c,Ie=R-Me+2*c,ye=D-Te+2*c,Je=C-he+3*c,it=I-Oe+3*c,Se=R-At+3*c,_t=D-Fe+3*c,N=C-1+4*c,ut=I-1+4*c,at=R-1+4*c,Bt=D-1+4*c,pe=g&255,kt=A&255,Ne=x&255,He=_&255,B=o[pe+o[kt+o[Ne+o[He]]]]%32,S=o[pe+W+o[kt+q+o[Ne+te+o[He+xe]]]]%32,z=o[pe+K+o[kt+de+o[Ne+Me+o[He+Te]]]]%32,se=o[pe+he+o[kt+Oe+o[Ne+At+o[He+Fe]]]]%32,ne=o[pe+1+o[kt+1+o[Ne+1+o[He+1]]]]%32;let oe=.6-C*C-I*I-R*R-D*D;oe<0?d=0:(oe*=oe,d=oe*oe*this._dot4(r[B],C,I,R,D));let fe=.6-tt*tt-dt*dt-Ke*Ke-Ut*Ut;fe<0?h=0:(fe*=fe,h=fe*fe*this._dot4(r[S],tt,dt,Ke,Ut));let Y=.6-J*J-_e*_e-Ie*Ie-ye*ye;Y<0?u=0:(Y*=Y,u=Y*Y*this._dot4(r[z],J,_e,Ie,ye));let Z=.6-Je*Je-it*it-Se*Se-_t*_t;Z<0?f=0:(Z*=Z,f=Z*Z*this._dot4(r[se],Je,it,Se,_t));let le=.6-N*N-ut*ut-at*at-Bt*Bt;return le<0?p=0:(le*=le,p=le*le*this._dot4(r[ne],N,ut,at,Bt)),27*(d+h+u+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,s){return e[0]*t+e[1]*n+e[2]*s}_dot4(e,t,n,s,r){return e[0]*t+e[1]*n+e[2]*s+e[3]*r}}const pl={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Ce},cameraProjectionMatrix:{value:new Ye},cameraInverseProjectionMatrix:{value:new Ye},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},Al={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},gl={uniforms:{tDiffuse:{value:null},resolution:{value:new Ce}},vertexShader:`varying vec2 vUv;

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

		}`};class ds extends ar{constructor(e,t,n=512,s=512,r=32){super(),this.width=n,this.height=s,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(r),this._generateRandomKernelRotations();const a=new sr;a.format=Ui,a.type=nr,this.normalRenderTarget=new bn(this.width,this.height,{minFilter:Ot,magFilter:Ot,type:Pt,depthTexture:a}),this.ssaoRenderTarget=new bn(this.width,this.height,{type:Pt,depthBuffer:!1}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new an({defines:Object.assign({},pl.defines),uniforms:Oi.clone(pl.uniforms),vertexShader:pl.vertexShader,fragmentShader:pl.fragmentShader,blending:Fn}),this.ssaoMaterial.defines.KERNEL_SIZE=r,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Wx,this.normalMaterial.blending=Fn,this.blurMaterial=new an({defines:Object.assign({},gl.defines),uniforms:Oi.clone(gl.uniforms),vertexShader:gl.vertexShader,fragmentShader:gl.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new an({defines:Object.assign({},Al.defines),uniforms:Oi.clone(Al.uniforms),vertexShader:Al.vertexShader,fragmentShader:Al.fragmentShader,blending:Fn}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new an({uniforms:Oi.clone($s.uniforms),vertexShader:$s.vertexShader,fragmentShader:$s.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:fA,blendDst:Bd,blendEquation:cs,blendSrcAlpha:uA,blendDstAlpha:Bd,blendEquationAlpha:cs}),this._fsQuad=new gc(null),this._originalClearColor=new Le}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(e,t,n){switch(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case ds.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case ds.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case ds.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case ds.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Fn,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case ds.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=cA,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}_renderPass(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_generateSampleKernel(e){const t=this.kernel;for(let n=0;n<e;n++){const s=new L;s.x=Math.random()*2-1,s.y=Math.random()*2-1,s.z=Math.random(),s.normalize();let r=n/e;r=gt.lerp(.1,1,r*r),s.multiplyScalar(r),t.push(s)}}_generateRandomKernelRotations(){const n=new BI,s=16,r=new Float32Array(s);for(let a=0;a<s;a++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;r[a]=n.noise3d(o,l,c)}this.noiseTexture=new ir(r,4,4,Qi,Kt),this.noiseTexture.wrapS=xi,this.noiseTexture.wrapT=xi,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,t.push(n))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}}ds.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};class RI{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n}composer=null;bloom=null;ssao=null;fxaa=null;resize(e,t){this.composer?.setSize(e,t),this.fxaa?.setSize(e,t)}setQuality(e){if(this.composer?.dispose(),this.composer=null,this.bloom=null,this.ssao=null,this.fxaa=null,e==="low")return;const t=new MI(this.renderer);t.addPass(new SI(this.scene,this.camera)),e==="high"&&(this.ssao=new ds(this.scene,this.camera,1,1),this.ssao.kernelRadius=8,this.ssao.minDistance=.002,this.ssao.maxDistance=.12,t.addPass(this.ssao)),this.bloom=new aa(new Ce(1,1),e==="high"?.22:.12,.4,.82),t.addPass(this.bloom),t.addPass(new TI),this.fxaa=new CI,t.addPass(this.fxaa),this.composer=t;const n=this.renderer.getSize(new Ce);this.resize(n.x,n.y)}render(){this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}}function DI(i,e,t){return i.loadAsync(e).then(n=>(n.wrapS=n.wrapT=xi,n.colorSpace=t?yt:ti,n.anisotropy=8,n.needsUpdate=!0,n))}async function LI(i){const e=new kn().setTranscoderPath("/test/basis/").detectSupport(i),t=(x,_)=>DI(e,`/test/textures/pbr/ktx2/${x}_2k.ktx2`,_),[n,s,r,a,o,l,c,d,h,u,f,p,m,g,A]=await Promise.all([t("leafy_grass_diff",!0),t("leafy_grass_nor_gl",!1),t("leafy_grass_rough",!1),t("forest_floor_diff",!0),t("dirt_diff",!0),t("dirt_nor_gl",!1),t("gravel_road_diff",!0),t("gravel_road_nor_gl",!1),t("coast_sand_01_diff",!0),t("coast_sand_01_nor_gl",!1),t("damp_beach_sand_diff",!0),t("brown_mud_diff",!0),t("cliff_side_diff",!0),t("cliff_side_nor_gl",!1),t("cliff_side_rough",!1)]);return e.dispose(),{grass:n,grassN:s,grassR:r,forest:a,dirt:o,dirtN:l,road:c,roadN:d,sand:h,sandN:u,wet:f,mud:p,rock:m,rockN:g,rockR:A}}function PI(i,e){let t=0;for(const[n,s]of Li)t=Math.max(t,Math.max(0,1-Math.hypot(i-n,e-s)/7));return t}function FI(i){const e=new wt(Ve.halfX*2,Ve.halfZ*2,ls,Os);e.rotateX(-Math.PI/2);const t=e.attributes.position,n=new Float32Array(t.count*3),s=new Float32Array(t.count*3);for(let a=0;a<t.count;a++){const o=t.getX(a),l=t.getZ(a);t.setY(a,qe(o,l));const c=mo(o,l),d=kp(o,l),h=Math.max(0,Math.min(1,(-l-45.5)/6.5)),u=tc(o,l)?.85:Math.max(0,1-Math.abs(l)/7)*(o<18&&o>-42?.35:0),f=Math.max(kI(o),mh(o,l)>.55?.7:0,qe(o,l)>2.8?.45:0);n[a*3]=Math.min(1,d*.45+c),n[a*3+1]=Math.min(1,h),n[a*3+2]=Math.min(1,f),s[a*3]=PI(o,l),s[a*3+1]=Math.min(1,u+(c>.2&&c<.55?.25:0)),s[a*3+2]=c}e.setAttribute("color",new wn(n,3)),e.setAttribute("splat2",new wn(s,3)),e.computeVertexNormals();const r=new ie(e,NI(i));return r.receiveShadow=!0,r.name="terrain",r}function kI(i){return Math.max(0,Math.min(1,(i-28)/10))}function NI(i){const e=new Qe({map:i.grass,normalMap:i.grassN,roughnessMap:i.grassR,roughness:1,metalness:.02});return e.onBeforeCompile=t=>{t.uniforms.forestMap={value:i.forest},t.uniforms.dirtMap={value:i.dirt},t.uniforms.dirtN={value:i.dirtN},t.uniforms.roadMap={value:i.road},t.uniforms.sandMap={value:i.sand},t.uniforms.wetMap={value:i.wet},t.uniforms.mudMap={value:i.mud},t.uniforms.rockMap={value:i.rock},t.uniforms.rockN={value:i.rockN},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 color;
attribute vec3 splat2;
varying vec3 vSplat;
varying vec3 vSplat2;
varying vec3 vWorldPos;
varying vec3 vWorldN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSplat = color;
vSplat2 = splat2;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWorldN = normalize(mat3(modelMatrix) * objectNormal);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSplat;
varying vec3 vSplat2;
varying vec3 vWorldPos;
varying vec3 vWorldN;
uniform sampler2D forestMap;
uniform sampler2D dirtMap;
uniform sampler2D dirtN;
uniform sampler2D roadMap;
uniform sampler2D sandMap;
uniform sampler2D wetMap;
uniform sampler2D mudMap;
uniform sampler2D rockMap;
uniform sampler2D rockN;
float hash21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec4 samp(sampler2D tex, vec2 uv){
  vec4 macro = texture2D(tex, uv * 0.37);
  vec4 detail = texture2D(tex, uv * 2.85);
  return mix(macro, detail, 0.58);
}
vec4 triplanar(sampler2D tex, vec3 p, vec3 n){
  vec3 b = pow(abs(n), vec3(4.0));
  b /= max(0.001, b.x + b.y + b.z);
  return samp(tex, p.zy * 0.18) * b.x + samp(tex, p.xz * 0.18) * b.y + samp(tex, p.xy * 0.18) * b.z;
}`).replace("#include <map_fragment>",`
        vec2 uv = vWorldPos.xz * 0.085;
        float n = hash21(floor(vWorldPos.xz * 0.35));
        float dirtW = clamp(vSplat.r + (n - 0.5) * 0.16, 0.0, 1.0);
        float sandW = clamp(vSplat.g + (hash21(vWorldPos.xz * 0.2) - 0.5) * 0.12, 0.0, 1.0);
        float rockW = clamp(vSplat.b, 0.0, 1.0);
        float forestW = clamp(vSplat2.r, 0.0, 1.0);
        float mudW = clamp(vSplat2.g, 0.0, 1.0);
        float roadW = clamp(vSplat2.b, 0.0, 1.0);
        vec4 grassSample = samp(map, uv);
        grassSample.rgb = mix(grassSample.rgb, grassSample.rgb * vec3(0.72, 1.18, 0.55), 0.65);
        grassSample.rgb *= 1.15;
        vec4 forestSample = samp(forestMap, uv * 1.05);
        vec4 dirtSample = samp(dirtMap, uv * 1.15);
        vec4 roadSample = samp(roadMap, uv * 1.35);
        vec4 sandSample = samp(sandMap, uv * 1.1);
        vec4 wetSample = samp(wetMap, uv * 1.2);
        vec4 mudSample = samp(mudMap, uv * 1.25);
        vec4 rockSample = rockW > 0.35 ? triplanar(rockMap, vWorldPos, normalize(vWorldN)) : samp(rockMap, uv * 1.05);
        vec4 splat = mix(grassSample, forestSample, forestW * 0.85);
        splat = mix(splat, dirtSample, dirtW * (1.0 - roadW));
        splat = mix(splat, roadSample, roadW);
        splat = mix(splat, mudSample, mudW * 0.7);
        splat = mix(splat, sandSample, sandW);
        splat = mix(splat, wetSample, sandW * 0.45 + mudW * 0.25);
        splat = mix(splat, rockSample, rockW);
        diffuseColor *= splat;
        `).replace("#include <normal_fragment_maps>",`
        vec3 mapN = texture2D(normalMap, vWorldPos.xz * 0.085 * 2.85).xyz * 2.0 - 1.0;
        mapN.xy *= 0.85;
        normal = normalize(normal + mapN * 0.35);
        `)},e.customProgramCacheKey=()=>"bridgehead-splat-pbr",e}function UI(i,e){const t=new Qe({map:e.road,normalMap:e.roadN,roughness:.9,color:12035210}),n=new ie(new wt(4.4,96,8,64),t);n.rotation.x=-Math.PI/2;const s=n.geometry.attributes.position;for(let l=0;l<s.count;l++)s.setY(l,qe(s.getX(l),s.getZ(l))+.04);n.geometry.computeVertexNormals(),n.receiveShadow=!0,i.add(n);const r=new Qe({map:e.mud,color:6968128,roughness:.96,transparent:!0,opacity:.92});for(const l of Fp){const c=new ie(new js(l.r*.92,20),r);c.rotation.x=-Math.PI/2,c.position.set(l.x,qe(l.x,l.z)+.05,l.z),i.add(c)}const a=new Qe({color:3820626,roughness:.18,metalness:.35,transparent:!0,opacity:.55});for(const[l,c,d]of[[-8,4.6,1.4],[6,-4.8,1.1],[-18,-3.8,1.6],[4,22,.9]]){const h=new ie(new js(d,16),a);h.rotation.x=-Math.PI/2,h.position.set(l,qe(l,c)+.04,c),i.add(h)}const o=new Qe({map:e.mud,color:5916212,roughness:.95,transparent:!0,opacity:.7});for(const l of[-28,-12,10,26]){const c=new ie(new wt(.55,7.5),o);c.rotation.x=-Math.PI/2,c.position.set(1.1,qe(1.1,l)+.045,l),i.add(c)}}function QI(){const i=document.createElement("canvas");i.width=128,i.height=256;const e=i.getContext("2d");e.clearRect(0,0,128,256);for(let n=0;n<18;n++){const s=10+n*6.2;e.strokeStyle=n%3===0?"#6f8a3a":n%2?"#4f6d2c":"#87a04a",e.lineWidth=2.2,e.beginPath(),e.moveTo(s,250),e.quadraticCurveTo(s+(n%2?8:-7),140,s+n%3-1,18+n%5*8),e.stroke()}const t=new qi(i);return t.colorSpace=yt,t}function ml(i,e){return!(Math.abs(i)>Ve.halfX-1.5||Math.abs(e)>Ve.halfZ-1.5||tc(i,e)||mo(i,e)>.42||kp(i,e)>.62||e<-48)}class OI{root=new $e;grass;grassMat;bushes=[];logs=[];trees=[];dummy=new Tt;grassCount=0;bushCount=0;time=0;quality="medium";constructor(){const e=new wt(.95,1.25);e.translate(0,.42,0);const t=new wt(.95,1.25);t.translate(0,.42,0),t.rotateY(Math.PI/2);const n=GI(e,t);this.grassMat=new Qe({map:QI(),alphaTest:.35,side:zt,roughness:.9,metalness:0}),this.grassMat.onBeforeCompile=s=>{s.uniforms.uTime={value:0},this.grassMat.userData.shader=s,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float sway = sin(uTime * 1.7 + instanceMatrix[3].x * 0.35 + instanceMatrix[3].z * 0.27) * 0.12;
          transformed.x += sway * uv.y;
          transformed.z += sway * 0.45 * uv.y;`)},this.grass=new sn(n,this.grassMat,7e3),this.grass.frustumCulled=!1,this.grass.receiveShadow=!0,this.root.add(this.grass),this.root.name="foliage"}async loadModels(){const e=new hg,[t,n,s,r]=await Promise.all([e.loadAsync("/test/models/nature/kenney/plant_bushDetailed.glb").catch(()=>null),e.loadAsync("/test/models/nature/rock_07/rock_07_1k.gltf").catch(()=>null),e.loadAsync("/test/models/nature/kenney/tree_pineTallA_detailed.glb").catch(()=>e.loadAsync("/test/models/nature/kenney/tree_pineDefaultA.glb")).catch(()=>null),e.loadAsync("/test/models/nature/kenney/log.glb").catch(()=>null)]);t&&this.plantBushes(t.scene),n&&this.plantRocks(n.scene),s?this.plantTrees(s.scene):this.plantFallbackTrees(),r&&this.plantLogs(r.scene),this.setQuality(this.quality)}plantGrass(){let e=0;const t=this.grass.instanceMatrix.count;for(let n=-52;n<Ve.halfZ-2&&e<t;n+=.78)for(let s=-44;s<Ve.halfX-2&&e<t;s+=.78){const r=s+(Math.sin(s*12.1+n*4.7)+1)*.22,a=n+(Math.cos(s*3.3+n*9.1)+1)*.22;if(!ml(r,a)||Li.some(([l,c])=>Math.hypot(r-l,a-c)<1.6))continue;this.dummy.position.set(r,qe(r,a),a),this.dummy.rotation.set(0,Dn(r,a)*Math.PI*2,0);const o=.75+Dn(a,r)*.55;this.dummy.scale.set(o,.7+Dn(r+2,a)*.7,o),this.dummy.updateMatrix(),this.grass.setMatrixAt(e++,this.dummy.matrix)}this.grassCount=e,this.grass.count=e,this.grass.instanceMatrix.needsUpdate=!0}plantBushes(e){const t=wp(e);if(!t)return;const n=new sn(t.geometry,t.material,280);n.castShadow=!0;let s=0;const r=[];for(let a=-46;a<=46;a+=3.4)r.push([-3.4,a],[3.4,a],[-24.6,a],[-19.4,a],[19.4,a],[24.6,a]);for(const[a,o]of Li)r.push([a+2.2,o+1.4],[a-1.8,o-2.1]);for(const[a,o]of r){if(s>=280||!ml(a,o))continue;this.dummy.position.set(a,qe(a,o),o),this.dummy.rotation.set(0,Dn(a,o)*6.2,0);const l=2.1+Dn(o,a)*.8;this.dummy.scale.setScalar(l),this.dummy.updateMatrix(),n.setMatrixAt(s++,this.dummy.matrix)}n.count=s,n.computeBoundingSphere(),n.frustumCulled=!1,this.bushCount=s,this.bushes.push(n),this.root.add(n)}plantRocks(e){const t=wp(e);if(!t)return;const n=new sn(t.geometry,t.material,90);n.castShadow=!0,n.receiveShadow=!0;let s=0;for(let r=0;r<90;r++){const a=-40+Dn(r,2)*80,o=-48+Dn(r,7)*96;!ml(a,o)&&a<30||(this.dummy.position.set(a,qe(a,o)-.05,o),this.dummy.rotation.set(Dn(r,1),Dn(r,3)*6,Dn(r,4)),this.dummy.scale.setScalar(.45+Dn(r,9)*.8),this.dummy.updateMatrix(),n.setMatrixAt(s++,this.dummy.matrix))}n.count=s,n.computeBoundingSphere(),n.frustumCulled=!1,this.root.add(n)}plantTrees(e){const t=[];if(e.updateMatrixWorld(!0),e.traverse(r=>{const a=r;if(!a.isMesh)return;const o=/leaf|pine|need|green|bush/i.test(a.name)||t.length>0;a.material=new Qe({color:o?3103788:5913640,roughness:.86,metalness:0}),t.push(a)}),!t.length){this.plantFallbackTrees();return}const n=[];for(const[r,a]of Li)n.push([r,a],[r+1.8,a+1.3],[r-1.6,a+1.7],[r+.6,a-2]);const s=[];n.forEach(([r,a],o)=>{tc(r,a)||mo(r,a)>.5||(this.dummy.position.set(r,qe(r,a),a),this.dummy.rotation.set(0,Dn(r,a)*Math.PI*2,0),this.dummy.scale.setScalar(2.6+o%5*.16),this.dummy.updateMatrix(),s.push(this.dummy.matrix.clone()))});for(const r of t){const a=new sn(r.geometry,r.material,s.length);a.castShadow=!0,a.receiveShadow=!0,s.forEach((o,l)=>a.setMatrixAt(l,o)),a.count=s.length,a.userData.full=s.length,a.computeBoundingSphere(),a.frustumCulled=!1,this.trees.push(a),this.root.add(a)}}plantFallbackTrees(){const e=new Qe({color:4864040,roughness:.9}),t=new Qe({color:3099176,roughness:.82});for(const[n,s]of Li){const r=new $e,a=new ie(new mt(.16,.24,2.1,6),e);a.position.y=1.05;const o=new ie(new yo(1.45,3.6,7),t);o.position.y=3.1,r.add(a,o),r.position.set(n,qe(n,s),s),this.trees.push(r),this.root.add(r)}}plantLogs(e){for(let t=0;t<16;t++){const[n,s]=Li[t%Li.length],r=n+2.4,a=s-1.5;if(!ml(r,a))continue;const o=e.clone(!0);o.position.set(r,qe(r,a)+.12,a),o.rotation.set(0,Dn(r,a)*3,Math.PI/2),o.scale.setScalar(1.4),this.logs.push(o),this.root.add(o)}}setQuality(e){this.quality=e;const t=e==="low"?.42:e==="medium"?.72:1,n=e==="low"?.55:e==="medium"?.8:1,s=e==="low"?.5:e==="medium"?.78:1;this.grass.count=Math.max(1,Math.round(this.grassCount*t));for(const a of this.bushes)a.count=Math.max(1,Math.round(this.bushCount*n));for(const a of this.trees){const o=a;o.isInstancedMesh?o.count=Math.max(1,Math.round((o.userData.full||Li.length)*s)):a.visible=!0}const r=e==="low"?.72:1;this.grassMat.userData.height=r}tick(e,t,n){this.time+=e;const s=this.grassMat.userData.shader;s&&(s.uniforms.uTime.value=this.time);const r=this.quality==="low"?.42:this.quality==="medium"?.72:1,a=t<.38?1:t<.62?.55:.22;this.grass.count=Math.max(Math.round(this.grassCount*.35),Math.round(this.grassCount*r*a)),this.grass.visible=this.grassCount>0}}function Dn(i,e){const t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function wp(i){let e=null;return i.traverse(t=>{if(e)return;const n=t;n.isMesh&&(e=n)}),e}function GI(i,e){const t=new Ht,n=bd(i.getAttribute("position"),e.getAttribute("position")),s=bd(i.getAttribute("normal"),e.getAttribute("normal")),r=bd(i.getAttribute("uv"),e.getAttribute("uv"));t.setAttribute("position",n),t.setAttribute("normal",s),t.setAttribute("uv",r);const a=i.index?Array.from(i.index.array):[],o=e.index?Array.from(e.index.array).map(l=>l+i.getAttribute("position").count):[];return t.setIndex(a.concat(o)),t}function bd(i,e){const t=new Float32Array(i.array.length+e.array.length);return t.set(i.array,0),t.set(e.array,i.array.length),new wn(t,i.itemSize)}function zI(i){const e=document.createElement("canvas");e.width=64,e.height=64;const t=e.getContext("2d");t.fillStyle="#e0c27a",t.font="700 36px sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(`★${i}`,32,34);const n=new qi(e);return n.colorSpace=yt,n}class HI{canvas;renderer;scene=new BA;world=new $e;camera=new Mn(50,1,.12,280);lookX=0;lookZ=-28;zoom=.18;fpsBlend=0;ready=!1;modelsReady=!1;models=null;units=new Map;flags=[];fxRoot=new $e;hpRoot=new $e;markRoot=new $e;zoneRoot=new $e;fogMesh=null;waterMat=null;waterTime=0;fxCap=48;soldierBodies=null;soldierHeads=null;vehicleHulls=null;tracerMesh=null;fxMesh=null;dummy=new Tt;frustum=new ia;projScreen=new Ye;teamBlue=new Le(13939818);teamRed=new Le(12859954);ringMesh=null;markMesh=null;fogCanvas=document.createElement("canvas");fogTex=null;wreckRoot=new $e;scorchRoot=new $e;wrecks=new Set;wreckSmoke=[];shake=0;tokens=new TS;roomRoot=new $e;roomSet=null;post=null;foliage=new OI;recoil=0;flashT=0;lastShots=0;muzzleVm;ray=new D_;ground=new Fi(new L(0,1,0),0);sun;rifleVm=new $e;tankVm=new $e;constructor(e){this.canvas=document.createElement("canvas"),this.canvas.className="table",e.appendChild(this.canvas),this.renderer=new og({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.toneMapping=Eo,this.renderer.toneMappingExposure=1.12,this.renderer.outputColorSpace=yt,this.renderer.shadowMap.enabled=Nt().quality!=="low",this.renderer.shadowMap.type=lA,this.scene.background=new Le(12886650),this.scene.fog=new co(13217930,58,160),this.sun=new JA(16761994,2.35),this.sun.position.set(36,28,-22),this.sun.castShadow=Nt().quality!=="low",this.sun.shadow.mapSize.set(1024,1024),this.applyQuality(),this.sun.shadow.camera.near=4,this.sun.shadow.camera.far=140,this.sun.shadow.camera.left=-60,this.sun.shadow.camera.right=60,this.sun.shadow.camera.top=60,this.sun.shadow.camera.bottom=-60,this.sun.shadow.bias=-25e-5,this.scene.add(this.sun),this.scene.add(new d_(16769732,6969920,.95)),this.post=new RI(this.renderer,this.scene,this.camera),this.scene.add(this.world,this.roomRoot),this.world.add(this.fxRoot,this.hpRoot,this.tokens.root,this.markRoot,this.zoneRoot,this.wreckRoot,this.scorchRoot),this.buildFactionMarks(),this.buildTableRoom(),this.buildViewmodels(),this.camera.add(this.rifleVm,this.tankVm),this.scene.add(this.camera);const t=new ie(new wt(Ve.halfX*2,Ve.halfZ*2),new Qe({color:7174725,roughness:.95}));t.rotation.x=-Math.PI/2,t.position.y=.2,t.name="placeholder",this.world.add(t),this.buildFog(),this.buildBattleKit(),this.resize(),this.placeCamera({fps:!1,fpsUnitId:null,units:[],flags:[],selected:[],fx:[]},.016),this.post?.render()}buildViewmodels(){const e=new Qe({color:1776923,roughness:.35,metalness:.6}),t=new Qe({color:11569512,roughness:.6}),n=new Qe({color:6052408,roughness:.85}),s=new ie(new ce(.045,.06,.42),e);s.position.set(.18,-.18,-.38);const r=new ie(new mt(.012,.012,.46,10),e);r.rotation.x=Math.PI/2,r.position.set(.18,-.16,-.78);const a=new ie(new ce(.04,.07,.16),e);a.position.set(.18,-.2,-.16);const o=new ie(new bi(.035,.22,4,8),n);o.rotation.x=Math.PI/2,o.position.set(.22,-.26,-.22);const l=new ie(new vt(.04,8,6),t);l.position.set(.18,-.22,-.32);const c=new ze({color:16774866,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:hi});this.muzzleVm=new ie(new vt(.016,8,6),c),this.muzzleVm.position.set(.18,-.16,-1.08),this.muzzleVm.frustumCulled=!1,this.muzzleVm.renderOrder=12;const d=c.clone();d.color.setHex(16761162);const h=new ie(new wt(.045,.01),d),u=new ie(new wt(.01,.045),d),f=new ie(new wt(.032,.008),d);f.rotation.z=Math.PI/4,h.name="flashStar",u.name="flashStar",f.name="flashStar";for(const A of[h,u,f])A.frustumCulled=!1,A.renderOrder=13;this.muzzleVm.add(h,u,f),this.rifleVm.add(s,r,a,o,l,this.muzzleVm);const p=new ie(new mt(.045,.06,1.8,12),e);p.rotation.x=Math.PI/2,p.position.set(0,-.22,-1.15);const m=new ie(new ce(.22,.16,.28),e);m.position.set(0,-.2,-.28),this.tankVm.add(p,m);const g=new ie(new vt(.05,8,6),new ze({color:16773552,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1,blending:hi}));g.position.set(0,-.22,-2.1),g.frustumCulled=!1,g.renderOrder=12,g.name="tankFlash",this.tankVm.add(g),this.rifleVm.visible=!1,this.tankVm.visible=!1}async prepare(e){let t=0;const n=()=>{t+=1,e?.(Math.min(.92,t/9))},s=Lw(this.renderer).then(h=>{this.models=h,this.modelsReady=!0,n()}),r=h=>h.then(u=>(n(),u)),[a,o]=await Promise.all([r(LI(this.renderer)),r(new Promise((h,u)=>{new PS().load("/test/hdri/kloofendal_1k.hdr",h,void 0,u)}))]),l=new Ao(this.renderer),c=l.fromEquirectangular(o).texture;this.scene.environment=c,o.dispose(),l.dispose(),this.world.add(FI(a)),UI(this.world,a),this.foliage.plantGrass(),this.world.add(this.foliage.root),await this.foliage.loadModels(),this.buildWater(),this.waterMat&&xI(this.world,this.waterMat),this.scatterCover(a.rock,a.rockN),this.buildFlags(),this.buildExpansions(),this.buildPads();const d=this.scene.getObjectByName("placeholder");d&&this.world.remove(d),this.ready=!0,await s,e?.(1)}seatTank(e,t,n,s,r){const a=FS(t,n,s);e.pitch=e.pitch===void 0?a.pitch:$f(e.pitch,a.pitch,r),e.roll=e.roll===void 0?a.roll:$f(e.roll,a.roll,r),e.hullY=e.hullY===void 0?a.y:e.hullY+(a.y-e.hullY)*(1-Math.exp(-7*Math.max(0,r))),e.root.rotation.order="YXZ",e.root.rotation.y=s,e.root.rotation.x=e.pitch,e.root.rotation.z=e.roll,e.root.position.y=e.hullY}scatterCover(e,t){const n=new Qe({map:e,normalMap:t,roughness:.86}),s=new Qe({color:9075282,roughness:.92}),r=[[-30,-18,1.4],[31,-16,1.2],[-28,16,1.5],[29,18,1.3],[-12,-12,.9],[14,10,1.1],[-8,20,1],[10,-20,1.2],[-34,4,1.6],[35,-2,1.4]];for(const[o,l,c]of r){const d=new ie(new dc(c,0),n);d.position.set(o,qe(o,l)+c*.35,l),d.rotation.set(.3,o,.2),d.castShadow=!0,d.receiveShadow=!0,this.world.add(d)}this.applyQuality();const a=new Qe({color:9274484,roughness:.9});this.buildDozer();for(const[o,l]of[[-4,6],[5,4],[-3,-2],[6,-3],[0,8]]){const c=new ie(new ce(2.4,1.8,2.2),a);c.position.set(o,qe(o,l)+.9,l),this.world.add(c)}for(const[o,l]of[[-6,-30],[6,-30],[-6,30],[6,30]])for(let c=0;c<5;c++){const d=new ie(new ce(.7,.28,.36),s);d.position.set(o+(c-2)*.55,qe(o,l)+.2,l),d.castShadow=!0,this.world.add(d)}}buildWater(){this.waterMat=new an({uniforms:{uTime:{value:0}},transparent:!0,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform float uTime; varying vec2 vUv;
        void main(){
          float wave = sin(vUv.x * 36.0 + uTime * 1.7) * 0.5 + sin(vUv.y * 22.0 - uTime * 1.15) * 0.5;
          vec3 deep = vec3(0.03, 0.12, 0.22);
          vec3 lite = vec3(0.12, 0.32, 0.42);
          float foam = smoothstep(0.55, 0.95, wave);
          gl_FragColor = vec4(mix(mix(deep, lite, 0.42 + wave * 0.2), vec3(0.78, 0.88, 0.9), foam * 0.35), 0.94);
        }`});const e=new ie(new wt(8,104),this.waterMat);e.rotation.x=-Math.PI/2,e.position.set(-43,.34,0);const t=new ie(new wt(58,6.6),this.waterMat);t.rotation.x=-Math.PI/2,t.position.set(-13,.34,0);const n=new Qe({color:7168584,roughness:.95});for(const o of[-3.7,3.7]){const l=new ie(new ce(58,.28,.7),n);l.position.set(-13,.38,o),this.world.add(l)}const s=new ie(new ce(.7,.28,104),n);s.position.set(-38.6,.36,0),this.world.add(e,t,s);const r=new Qe({color:9273712,roughness:.78}),a=new Qe({color:6051404,roughness:.7});for(const o of[-22,0]){const l=new $e,c=new ie(new ce(7.4,.42,8.6),r);c.position.y=.72;const d=new ie(new ce(7.4,.55,.18),a);d.position.set(0,1.05,-4.15);const h=d.clone();h.position.z=4.15;const u=new ie(new ce(.55,.9,.55),a);u.position.set(-2.4,.35,0);const f=u.clone();f.position.x=2.4,l.add(c,d,h,u,f),l.position.set(o,qe(o,0)-.15,0),this.world.add(l)}}expansions=[];buildExpansions(){for(const e of As){const t=new $e,n=new ie(new mt(2.4,2.6,.28,16),new Qe({color:9077872,roughness:.86}));n.position.y=.16,n.name="pad";const s=new ie(new rs(5.6,6.2,28),new ze({color:14526814,transparent:!0,opacity:.7,side:zt}));s.rotation.x=-Math.PI/2,s.position.y=.1,s.name="ring",t.add(n,s),t.position.set(e.x,qe(e.x,e.z),e.z),this.world.add(t),this.expansions.push(t)}}buildFlags(){for(let e=0;e<3;e++){const t=new $e,n=new ie(new mt(.07,.08,4.2,8),new Qe({color:14538436,roughness:.5}));n.position.y=2.1,n.castShadow=!0;const s=e===1?new ie(new ce(1.1,.18,1.1),new Qe({color:9278616,roughness:.45,metalness:.35})):new ie(new wt(1.6,.9),new Qe({color:13157040,side:zt}));if(s.position.set(e===1?0:.85,e===1?4.3:3.5,0),s.name="cloth",e===1){const a=new ie(new mt(.12,.16,5.2,8),new Qe({color:7172975,roughness:.5,metalness:.4}));a.position.y=2.6,t.add(a)}const r=new ie(new rs(Ve.flagRadius-.18,Ve.flagRadius,40),new ze({color:14206090,transparent:!0,opacity:.55,side:zt}));r.rotation.x=-Math.PI/2,r.position.y=.08,r.name="ring",t.add(n,s,r),this.flags.push(t),this.world.add(t)}}padMesh=[];padFill=[];rallyMarks=new Map;buildPads(){const e=new Qe({color:6971976,roughness:.9,transparent:!0,opacity:.55}),t=new Qe({color:14206090,roughness:.7});for(const n of Gm){const s=new ie(new mt(2.4,2.4,.08,16),e.clone());s.position.set(n.x,qe(n.x,n.z)+.05,n.z),s.receiveShadow=!0;const r=new ie(new ce(2.2,.12,.28),t);r.position.set(n.x,qe(n.x,n.z)+.18,n.z+2.1),r.visible=!1,this.world.add(s,r),this.padMesh.push(s),this.padFill.push(r)}}syncPads(e){const t=e.bases.filter(s=>s.team===0).flatMap((s,r)=>{const a=s.tier<=0?3:s.tier===1?5:7;return Array.from({length:a},(o,l)=>({id:r*10+l,base:s,i:l}))});for(let s=0;s<this.padMesh.length;s++)this.padMesh[s].visible=!1;t.forEach((s,r)=>{const a=this.padMesh[r];if(!a)return;const o=[[-10,8],[0,10],[10,8],[-14,2],[14,2],[-8,-5],[8,-5]],[l,c]=o[s.i];a.visible=!0,a.position.set(s.base.x+l,qe(s.base.x+l,s.base.z+c)+.05,s.base.z+c);const d=e.jobs.find(u=>u.team===0&&u.pad===s.id),h=this.padFill[r];h.visible=!!d,h.position.set(a.position.x,a.position.y+.13,a.position.z+2.1),d&&(h.scale.x=Math.max(.05,1-d.left/d.total))});const n=new Set;for(const s of e.units){if(!s.alive||s.team!==0||s.rallyX===void 0||s.rallyZ===void 0||s.kind!=="hq"&&s.kind!=="barracks"&&s.kind!=="motor"&&s.kind!=="airfield")continue;n.add(s.id);let r=this.rallyMarks.get(s.id);if(!r){r=new $e;const a=new ie(new mt(.04,.04,1.4,5),new Qe({color:15722194}));a.position.y=.7;const o=new ie(new ce(.55,.32,.04),new Qe({color:3108016}));o.position.set(.28,1.15,0),r.add(a,o),this.world.add(r),this.rallyMarks.set(s.id,r)}r.position.set(s.rallyX,qe(s.rallyX,s.rallyZ),s.rallyZ),r.visible=e.rallyBuilding===s.id||e.buildPad!==null}for(const[s,r]of this.rallyMarks)n.has(s)||(this.world.remove(r),this.rallyMarks.delete(s))}resize(){const e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t,!1),this.post?.resize(e,t)}buildFog(){this.fogCanvas.width=ni,this.fogCanvas.height=ei,this.fogTex=new qi(this.fogCanvas),this.fogTex.magFilter=Rt,this.fogTex.minFilter=Rt;const e=new wt(Ve.halfX*2,Ve.halfZ*2,ni,ei);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let n=0;n<t.count;n++)t.setY(n,qe(t.getX(n),t.getZ(n))+.22);t.needsUpdate=!0,this.fogMesh=new ie(e,new ze({map:this.fogTex,transparent:!0,depthWrite:!1,side:zt})),this.fogMesh.renderOrder=4,this.fogMesh.name="fog",this.world.add(this.fogMesh)}paintFog(e){const t=this.fogCanvas.getContext("2d");t.clearRect(0,0,ni,ei);for(let n=0;n<ei;n++)for(let s=0;s<ni;s++){const r=-46+(s+.5)*2,a=-54+(n+.5)*2,o=zr(e,r,a);o!==2&&(t.fillStyle=o===1?"rgba(28,32,28,0.18)":"rgba(16,18,16,0.48)",t.fillRect(s,ei-1-n,1,1))}this.fogTex&&(this.fogTex.needsUpdate=!0),this.fogMesh&&(this.fogMesh.visible=!e.fps)}clampLook(){this.lookX=Math.max(-40,Math.min(Ve.halfX-6,this.lookX)),this.lookZ=Math.max(-48,Math.min(Ve.halfZ-6,this.lookZ)),this.zoom=Math.max(0,Math.min(1,this.zoom))}screenToGround(e,t){const n=this.canvas.getBoundingClientRect(),s=new Ce((e-n.left)/n.width*2-1,-((t-n.top)/n.height)*2+1);this.ray.setFromCamera(s,this.camera);const r=new L;if(this.ground.constant=-this.world.position.y,!this.ray.ray.intersectPlane(this.ground,r))return null;const a=this.world.scale.x||1;return r.x/=a,r.z/=a,r.y=qe(r.x,r.z),{x:r.x,z:r.z}}worldToScreen(e,t,n){const s=this.canvas.getBoundingClientRect(),r=this.world.scale.x||1,a=new L(e*r,t*r+this.world.position.y,n*r).project(this.camera);return{x:(a.x*.5+.5)*s.width+s.left,y:(-a.y*.5+.5)*s.height+s.top}}pickUnit(e,t,n){const s=this.canvas.getBoundingClientRect(),r=new Ce((t-s.left)/s.width*2-1,-((n-s.top)/s.height)*2+1);this.ray.setFromCamera(r,this.camera);let a=null,o=3.4;for(const l of e.units){if(!l.alive||l.team===1&&!Us(e,l.x,l.z))continue;const c=this.world.scale.x||1,d=new L(l.x*c,(l.y+1)*c+this.world.position.y,l.z*c).project(this.camera),h=(d.x*.5+.5)*s.width+s.left,u=(-d.y*.5+.5)*s.height+s.top,f=Math.hypot(h-t,u-n),p=l.kind==="hq"?64:l.kind==="abrams"?40:34;f<p&&f<o*12&&(o=f/12,a=l.id)}return a}applyQuality(){const e=Nt().quality,t=e==="low"?1.5:e==="medium"?2:3;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,t)),this.renderer.shadowMap.enabled=e!=="low",this.sun.castShadow=e!=="low",this.post?.setQuality(e),this.sun.shadow.mapSize.set(e==="high"?2048:1024,e==="high"?2048:1024),this.fxCap=e==="low"?16:e==="medium"?32:64,this.foliage.setQuality(e),this.camera&&this.resize()}buildDozer(){const e=new $e,t=new Qe({color:9071154,roughness:.92,metalness:.18}),n=new Qe({color:7235420,roughness:.78,metalness:.42}),s=new Qe({color:2894374,roughness:.95}),r=new ie(new ce(.55,.7,3.4),s);r.position.set(-1.15,.4,0);const a=r.clone();a.position.x=1.15;const o=new ie(new ce(1.7,.7,2.6),t);o.position.set(0,.7,-.1);const l=new ie(new ce(2.15,1.35,2.3),n);l.position.set(0,1.45,-.15);const c=new Qe({color:1315344,roughness:1});for(const h of[-.45,.45]){const u=new ie(new ce(.28,.08,.06),c);u.position.set(h,1.55,1.02),e.add(u)}const d=new ie(new ce(2.8,.85,.18),t);d.position.set(0,.55,1.85),e.add(r,a,o,l,d),e.position.set(9.2,qe(9.2,6.4),6.4),e.rotation.y=.4,e.scale.setScalar(1.45),this.world.add(e)}buildBattleKit(){const e=new Qe({color:16777215,roughness:.72}),t=new Qe({color:14205604,roughness:.7}),n=new Qe({color:16777215,roughness:.55,metalness:.15});this.soldierBodies=new sn(new bi(.28,.72,2,5),e,256),this.soldierHeads=new sn(new vt(.2,6,5),t,256),this.vehicleHulls=new sn(new ce(1.6,.7,2.4),n,128),this.tracerMesh=new sn(new ce(.04,.04,1),new ze({color:16773552}),96),this.fxMesh=new sn(new vt(.22,6,5),new ze({color:16769184,transparent:!0,opacity:.85,depthWrite:!1}),128);for(const s of[this.soldierBodies,this.soldierHeads,this.vehicleHulls,this.tracerMesh,this.fxMesh])s.count=0,s.frustumCulled=!0,s.instanceMatrix.setUsage(vl),this.world.add(s);this.soldierBodies.instanceColor=new hs(new Float32Array(256*3),3),this.vehicleHulls.instanceColor=new hs(new Float32Array(384),3)}inView(e,t,n){return this.frustum.containsPoint(this.dummy.position.set(e,t,n))}writeInstance(e,t,n,s,r,a,o,l,c){this.dummy.position.set(n,s,r),this.dummy.rotation.set(0,a,0),this.dummy.scale.set(o,l,c),this.dummy.updateMatrix(),e.setMatrixAt(t,this.dummy.matrix)}buildFactionMarks(){const e=new rs(.72,.98,22);e.rotateX(-Math.PI/2),this.ringMesh=new sn(e,new ze({color:16777215,transparent:!0,opacity:.92,depthWrite:!1,side:zt}),180),this.ringMesh.instanceColor=new hs(new Float32Array(540),3),this.ringMesh.frustumCulled=!1,this.ringMesh.renderOrder=3;const t=new jh(.22,0);this.markMesh=new sn(t,new ze({color:16777215,depthTest:!1}),180),this.markMesh.instanceColor=new hs(new Float32Array(540),3),this.markMesh.frustumCulled=!1,this.markMesh.renderOrder=9,this.world.add(this.ringMesh,this.markMesh)}syncFactionMarks(e){if(!this.ringMesh||!this.markMesh)return;let t=0;const n=(this.zoom>.55?2.6:this.zoom>.34?1.45:1)/Math.max(.08,this.world.scale.x||1);for(const s of e.units){if(!s.alive||t>=180||s.team===1&&!Us(e,s.x,s.z))continue;const r=e.selected.includes(s.id),a=new Le(vc(s.team));r&&a.offsetHSL(0,.05,.12);const o=(s.kind==="hq"?2.4:s.kind==="abrams"?1.7:1.15)*(r?1.18:1)*n;this.dummy.position.set(s.x,qe(s.x,s.z)+.08,s.z),this.dummy.rotation.set(0,0,0),this.dummy.scale.setScalar(o),this.dummy.updateMatrix(),this.ringMesh.setMatrixAt(t,this.dummy.matrix),this.ringMesh.setColorAt(t,a),this.dummy.position.set(s.x,s.y+(s.kind==="hq"?3.6:2.35)*n,s.z),this.dummy.scale.setScalar((r?1.45:1.15)*n),this.dummy.updateMatrix(),this.markMesh.setMatrixAt(t,this.dummy.matrix),this.markMesh.setColorAt(t,a),t+=1}this.ringMesh.count=t,this.markMesh.count=t,this.ringMesh.instanceMatrix.needsUpdate=!0,this.markMesh.instanceMatrix.needsUpdate=!0,this.ringMesh.instanceColor&&(this.ringMesh.instanceColor.needsUpdate=!0),this.markMesh.instanceColor&&(this.markMesh.instanceColor.needsUpdate=!0)}syncBattleKit(e){if(!this.soldierBodies||!this.soldierHeads||!this.vehicleHulls||!this.tracerMesh||!this.fxMesh)return;this.camera.updateMatrixWorld(),this.projScreen.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.projScreen);const t=Nt().quality;let n=0;for(const c of e.units)c.alive&&(c.kind==="infantry"||c.kind==="abrams"||c.kind==="guntruck"||c.kind==="heli")&&(n+=1);const s=t==="medium"||t==="high"&&n>24;let r=0,a=0;if(s)for(const c of e.units){if(!c.alive||c.team===1&&!Us(e,c.x,c.z)||!this.inView(c.x,c.y+1,c.z)||this.camera.position.distanceTo(this.dummy.position.set(c.x,c.y,c.z))>38)continue;const h=c.kind==="infantry"||c.kind==="aateam"||c.kind==="sniper"||c.kind==="antiarmor";h&&r<250?(this.writeInstance(this.soldierBodies,r,c.x,c.y+.7,c.z,c.facing,1,1,1),this.writeInstance(this.soldierHeads,r,c.x,c.y+1.35,c.z,c.facing,1,1,1),this.soldierBodies.setColorAt(r,vc(c.team)===12859954?this.teamRed:this.teamBlue),r+=1):!h&&c.kind!=="hq"&&a<120&&(this.writeInstance(this.vehicleHulls,a,c.x,c.y+.45,c.z,c.facing,1,1,1),this.vehicleHulls.setColorAt(a,vc(c.team)===12859954?this.teamRed:this.teamBlue),a+=1)}this.soldierBodies.count=r,this.soldierHeads.count=r,this.vehicleHulls.count=a;for(const c of[this.soldierBodies,this.soldierHeads,this.vehicleHulls])c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingSphere();let o=0,l=0;for(const c of e.fx)if(c.kind==="tracer"&&o<96){const d=c.tx-c.x,h=c.ty-c.y,u=c.tz-c.z,f=Math.max(.4,Math.hypot(d,h,u));this.dummy.position.set((c.x+c.tx)*.5,(c.y+c.ty)*.5,(c.z+c.tz)*.5),this.dummy.scale.set(1,1,f),this.dummy.lookAt(c.tx,c.ty,c.tz),this.dummy.updateMatrix(),this.tracerMesh.setMatrixAt(o,this.dummy.matrix),o+=1}else if(l<128){const d=c.kind==="boom"||c.kind==="artillery"?2.2:1;this.writeInstance(this.fxMesh,l,c.x,c.y,c.z,0,d,d,d),l+=1}this.tracerMesh.count=o,this.fxMesh.count=l,this.tracerMesh.instanceMatrix.needsUpdate=!0,this.fxMesh.instanceMatrix.needsUpdate=!0,this.tracerMesh.computeBoundingSphere(),this.fxMesh.computeBoundingSphere(),this.fxRoot.visible=!1}sync(e,t){this.waterTime+=t,this.waterMat&&(this.waterMat.uniforms.uTime.value=this.waterTime),this.foliage.tick(t,this.zoom,this.camera);for(const d of this.wreckSmoke){const h=d.userData.age+t;d.userData.age=h,d.position.x+=t*.35,d.position.y+=t*.22,d.position.z+=t*.12;const u=d.material;u.opacity=Math.max(0,.38-h*.03),d.visible=u.opacity>.02}this.paintFog(e),this.syncFactionMarks(e),this.syncBattleKit(e);const n=Nt().quality;let s=0;for(const d of e.units)d.alive&&d.kind!=="hq"&&(s+=1);const r=this.zoom<.46&&this.fpsBlend<.2,a=n==="low"||!r||s>48,o=new Set,l=Nt().quality==="low",c=(l?1:gt.smoothstep(this.zoom,.34,.52))*(1-this.fpsBlend);e.shotsFired>this.lastShots&&(this.recoil=1,this.flashT=.09),this.lastShots=e.shotsFired,this.recoil=Math.max(0,this.recoil-t*3.1),this.flashT=Math.max(0,this.flashT-t);for(const d of e.units){o.add(d.id);let h=this.units.get(d.id);(!h||h.placeholder&&this.models&&(d.kind==="infantry"||d.kind==="abrams"))&&(h&&this.world.remove(h.root),h=l?fp(d.kind,d.team):this.models&&(d.kind==="infantry"||d.kind==="aateam"||d.kind==="sniper"||d.kind==="antiarmor")?tI(this.models,d.team):this.models&&d.kind==="abrams"?iI(this.models,d.team):fp(d.kind,d.team),this.units.set(d.id,h),this.world.add(h.root));const u=e.fps&&e.fpsUnitId===d.id,f=d.team===1&&!Us(e,d.x,d.z);!d.alive&&d.destroyed&&!this.wrecks.has(d.id)&&!Jn(d.kind)&&this.addWreck(d);const p=this.camera.position.distanceTo(h.root.position)>38;h.root.visible=(d.alive||d.destroyed&&Jn(d.kind))&&!u&&!f&&!a&&!p&&this.inView(d.x,d.y+1,d.z),h.root.position.set(d.x,d.y,d.z),h.root.rotation.y=d.facing,h.root.rotation.x=0,h.root.rotation.z=0,(d.kind==="abrams"||d.kind==="recon"||d.kind==="guntruck"||d.kind==="aadv"||d.kind==="howitzer")&&this.seatTank(h,d.x,d.z,d.facing,t),h.turret&&(h.turret.rotation.y=d.turret-d.facing);const m=Math.hypot(d.x-(h.prevX??d.x),d.z-(h.prevZ??d.z));h.prevX=d.x,h.prevZ=d.z;const g=(d.kind==="infantry"||d.kind==="aateam"||d.kind==="sniper"||d.kind==="antiarmor")&&(d.order==="move"||m>.01),A=g?Math.max(m/Math.max(t,.001),d.order==="move"?1.4:0):0;let x=0;if(d.kind==="infantry"&&d.order==="attack"&&d.targetId!==null){const b=e.units.find(v=>v.id===d.targetId);if(b){for(x=Math.atan2(b.x-d.x,b.z-d.z)-d.facing;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2}}const _=d.kind==="infantry"&&d.order==="attack"&&d.targetId!==null;!a&&!p&&(d.kind==="infantry"&&h.root.userData.members?nI(h,d.walk,d.flash,!d.alive,this.ready?c:1,t,g,x,_,A):om(h,d.kind,d.walk,d.flash,!d.alive,this.ready?c:1,t,g,x,_,A));const E=h.root.userData.members,y=h.root.getObjectByName("leaderMark");if(y&&h.root.remove(y),!a&&E&&d.members&&this.zoom<.46&&d.leader!==void 0){const b=E[d.leader];if(b&&(d.members[d.leader]??0)>0){const v=new ie(new yo(.12,.22,3),new ze({color:14729850}));v.name="leaderMark",v.rotation.x=Math.PI,v.position.set(b.root.position.x,2.15,b.root.position.z),h.root.add(v)}}!a&&E&&d.members&&E.forEach((b,v)=>{const C=(d.members?.[v]??1)<=0;b.root.rotation.z=C?1.35:0;const I=d.x+b.root.position.x,R=d.z+b.root.position.z;if(b.root.position.y=C?.15:Pr(I,R)-d.y,C){b.root.userData.fade=(b.root.userData.fade??0)+t;const D=Math.max(0,1-b.root.userData.fade/3);b.root.traverse(k=>{if(k instanceof ie){const T=Array.isArray(k.material)?k.material:[k.material];for(const U of T)U.transparent=!0,U.opacity=D}}),b.root.visible=D>.02}else b.root.visible=!0});const M=e.selected.includes(d.id);h.root.scale.setScalar(M?1.04:1)}this.tokens.sync(e.units,Math.max(c,a&&this.zoom<.34?.85:c),d=>!(d.team===1&&!Us(e,d.x,d.z)),this.camera,this.canvas.clientHeight,this.world.scale.x||1,this.world.position.y),this.syncTableRoom(),a&&this.scene.traverse(d=>{d.userData?.members&&(d.visible=!1)});for(const[d,h]of this.units)o.has(d)||(this.world.remove(h.root),this.units.delete(d));e.flags.forEach((d,h)=>{const u=this.flags[h];if(!u)return;u.position.set(d.x,qe(d.x,d.z),d.z);const f=u.getObjectByName("cloth"),p=u.getObjectByName("ring"),m=d.owner===0?3108016:d.owner===1?10697260:13157040;f.material.color.setHex(m);const g=p.material,A=Math.abs(d.capture);g.color.setHex(d.capturing===0?5081812:d.capturing===1?12868168:14206090),g.opacity=.28+A*.5,p.scale.setScalar(.85+A*.15),p.visible=!e.fps}),e.expansions.forEach((d,h)=>{const u=this.expansions[h];if(!u)return;u.getObjectByName("ring").material.color.setHex(d.owner===0?6669791:d.owner===1?12868168:14526814),u.visible=zr(e,As[d.id].x,As[d.id].z)!==0}),this.syncPads(e),this.drawZones(e),this.drawMarks(e),this.drawHp(e),this.placeCamera(e,t),this.poseViewmodel(e),this.fxRoot.visible&&this.drawFx(e),this.post?.render()}buildTableRoom(){this.roomSet=gm(uh(),"match"),this.roomRoot.add(this.roomSet.root),this.roomRoot.visible=!1}tableFit(){return gt.smoothstep(this.zoom,.74,.98)}syncTableRoom(){const e=this.tableFit(),t=gt.lerp(1,4.6/(Ve.halfZ*2),e);this.world.scale.setScalar(t),this.world.position.y=gt.lerp(0,1.08,e),this.roomRoot.visible=e>.02,this.roomSet&&fI(this.roomSet,e),this.scene.fog instanceof co&&(this.scene.fog.near=gt.lerp(48,18,e),this.scene.fog.far=gt.lerp(150,36,e)),e>.5&&(this.scene.background=new Le(593168))}drawZones(e){for(;this.zoneRoot.children.length;){const t=this.zoneRoot.children[0];if(this.zoneRoot.remove(t),t instanceof ie){t.geometry.dispose();const n=t.material;Array.isArray(n)?n.forEach(s=>s.dispose()):n.dispose()}}if(!e.fps)for(const t of e.zones){const n=t.kind==="smoke"?12105904:t.kind==="repair"?6987992:8239722,s=new ie(new js(t.radius,28),new ze({color:n,transparent:!0,opacity:t.kind==="smoke"?.38:.22,side:zt,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t.x,qe(t.x,t.z)+.1,t.z),this.zoneRoot.add(s)}}drawMarks(e){for(;this.markRoot.children.length;)this.markRoot.remove(this.markRoot.children[0]);if(!e.fps){if(e.tutorialMark){const t=e.tutorialMark,n=new ie(new rs(1.6,2.7,32),new ze({color:16769162,transparent:!0,opacity:.95,side:zt,depthWrite:!1}));n.rotation.x=-Math.PI/2,n.position.set(t.x,qe(t.x,t.z)+.16,t.z),this.markRoot.add(n);const s=new ie(new js(1.15,24),new ze({color:16774084,transparent:!0,opacity:.55,side:zt,depthWrite:!1}));s.rotation.x=-Math.PI/2,s.position.set(t.x,qe(t.x,t.z)+.14,t.z),this.markRoot.add(s)}for(const t of e.selected){const n=e.units.find(r=>r.id===t);if(!n||!n.alive)continue;const s=new ie(new rs(.7,.92,24),new ze({color:9355519,transparent:!0,opacity:.85,side:zt,depthWrite:!1}));if(s.rotation.x=-Math.PI/2,s.position.set(n.x,n.y+.08,n.z),this.markRoot.add(s),n.order==="move"||n.order==="attack"){const r=new Ht().setFromPoints([new L(n.x,n.y+.12,n.z),new L(n.tx,qe(n.tx,n.tz)+.12,n.tz)]);this.markRoot.add(new uo(r,new Yh({color:8304383})))}}}}poseViewmodel(e){const t=this.recoil;this.rifleVm.position.set(t*.02,t*.09,t*.24),this.rifleVm.rotation.x=t*.46,this.rifleVm.rotation.z=t*-.1,this.tankVm.position.set(0,t*.04,t*.22);const n=e.fps&&this.flashT>0,s=this.muzzleVm.material;s.opacity=n?1:0,this.muzzleVm.visible=n,this.muzzleVm.scale.setScalar(n?.7+this.flashT*1.4:.2),this.muzzleVm.traverse(a=>{a instanceof ie&&a!==this.muzzleVm&&(a.material.opacity=n?.95:0)});const r=this.tankVm.getObjectByName("tankFlash");r&&(r.material.opacity=n?.95:0,r.visible=n,r.scale.setScalar(n?1.15:.2))}drawHp(e){for(;this.hpRoot.children.length;)this.hpRoot.remove(this.hpRoot.children[0]);if(!(this.fpsBlend>.6))for(const t of e.units){if(!t.alive||t.hp>=t.hpMax&&!(t.rank??0)||this.zoom>.72||t.team===1&&!Us(e,t.x,t.z))continue;const n=t.kind==="hq"?3.4:1.6,s=new ie(new wt(n,.16),new ze({color:1708558,depthTest:!1})),r=new ie(new wt(n*(t.hp/t.hpMax),.12),new ze({color:t.team===0?7323498:13656144,depthTest:!1}));if(s.position.set(t.x,t.y+(t.kind==="hq"?3.4:2.3),t.z),r.position.copy(s.position),r.position.y+=.01,s.quaternion.copy(this.camera.quaternion),r.quaternion.copy(this.camera.quaternion),s.renderOrder=6,r.renderOrder=7,this.hpRoot.add(s,r),(t.rank??0)>0){const a=new ie(new wt(.42,.42),new ze({map:zI(t.rank??0),transparent:!0,depthTest:!1})),o=1+Math.max(0,t.rankPop??0)*.8;a.scale.setScalar(o),a.position.set(t.x,s.position.y+.42,t.z),a.quaternion.copy(this.camera.quaternion),a.renderOrder=8,this.hpRoot.add(a)}}}drawFx(e){for(;this.fxRoot.children.length;){const t=this.fxRoot.children[0];if(this.fxRoot.remove(t),t instanceof ie||t instanceof uo){t.geometry.dispose();const n=t.material;Array.isArray(n)?n.forEach(s=>s.dispose()):n.dispose()}}for(const t of e.fx.slice(-this.fxCap))if(t.kind==="tracer"){if(e.fps&&t.team!==0)continue;const n=new L(t.x,t.y,t.z);if(e.fps){const l=new L(0,0,-1).applyQuaternion(this.camera.quaternion);n.copy(this.camera.position).addScaledVector(l,1.05).add(new L(.12,-.08,0).applyQuaternion(this.camera.quaternion))}const s=new L(t.tx,t.ty,t.tz),r=s.clone().sub(n),a=Math.max(.4,r.length()),o=new ie(new mt(e.fps?.007:.012,e.fps?.003:.006,a,5),new ze({color:t.team===0?16774064:16756874,transparent:!0,opacity:Math.min(1,t.life*7),depthWrite:!1,depthTest:!e.fps,blending:hi}));o.position.copy(n).add(s).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new L(0,1,0),r.normalize()),o.renderOrder=e.fps?11:0,this.fxRoot.add(o)}else if(t.kind==="muzzle"){if(e.fps)continue;const n=new ie(new vt(.16,8,6),new ze({color:16774338,transparent:!0,opacity:Math.min(1,t.life*7)}));n.position.set(t.x,t.y,t.z),this.fxRoot.add(n)}else if(t.kind==="impact"){if(e.fps&&e.fpsUnitId!==null){const r=e.units.find(a=>a.id===e.fpsUnitId);if(r&&Math.hypot(t.tx-r.x,t.tz-r.z)<1.6)continue}const n=new ie(new vt(.1+(.28-t.life)*.28,8,6),new ze({color:15258794,transparent:!0,opacity:Math.min(.8,t.life*3),depthWrite:!1}));n.position.set(t.tx,t.ty+.2,t.tz),this.fxRoot.add(n);const s=new ie(new vt(.05,8,6),new ze({color:16774340,transparent:!0,opacity:Math.min(1,t.life*5),depthWrite:!1,blending:hi}));s.position.set(t.tx,t.ty+.28,t.tz),this.fxRoot.add(s);for(let r=0;r<8;r++){const a=new ie(new vt(.028,6,4),new ze({color:16769162,transparent:!0,opacity:Math.min(1,t.life*5),depthWrite:!1,blending:hi})),o=r/8*Math.PI*2,l=.16+(.28-t.life)*1.8;a.position.set(t.tx+Math.cos(o)*l,t.ty+.4+(.28-t.life)*1.1,t.tz+Math.sin(o)*l),this.fxRoot.add(a)}}else if(t.kind==="artillery"||t.kind==="boom")this.drawBlast(t.tx,t.ty,t.tz,t.life,t.kind==="artillery"?1.8:1.35),t.life>1.05&&(this.shake=Math.max(this.shake,t.kind==="artillery"?.28:.16));else if(t.kind==="smoke"){const n=3.5-t.life,s=Math.max(0,Math.min(1,t.life/3.5)),r=new ie(new vt(.45+n*.35,8,6),new ze({color:6973024,transparent:!0,opacity:.38*s}));r.position.set(t.tx+n*.55,t.ty+.8+n*.85,t.tz+n*.22),this.fxRoot.add(r)}}drawBlast(e,t,n,s,r){const a=Math.max(0,r-s),o=Math.max(0,1-a/.28);if(o>0){const c=new ie(new vt(.42+a*.8,14,10),new ze({color:16774348,transparent:!0,opacity:o*.95,depthWrite:!1,blending:hi}));c.position.set(e,t+.85,n),this.fxRoot.add(c)}for(let c=0;c<10;c++){const d=c/10*Math.PI*2+a*.8,h=a*(1.8+c%3*.35),u=new ie(new vt(.16+c%3*.04,10,8),new ze({color:c%2?16738846:16761418,transparent:!0,opacity:Math.max(0,.9-a*.55),depthWrite:!1,blending:hi}));u.position.set(e+Math.cos(d)*(.25+a*.85),t+.35+h,n+Math.sin(d)*(.25+a*.85)),this.fxRoot.add(u)}for(let c=0;c<7;c++){const d=c/7*Math.PI*2+.5,h=new ie(new vt(.28+a*.42,12,10),new ze({color:3814444,transparent:!0,opacity:Math.max(0,.34-a*.12),depthWrite:!1}));h.position.set(e+Math.cos(d)*(.2+a*.55),t+.7+a*1.55+c%3*.18,n+Math.sin(d)*(.2+a*.55)),this.fxRoot.add(h)}const l=new ie(new rs(.35+a*2.6,.55+a*2.9,36),new ze({color:15783840,transparent:!0,opacity:Math.max(0,.72-a*.38),side:zt,depthWrite:!1}));l.rotation.x=-Math.PI/2,l.position.set(e,t+.06,n),this.fxRoot.add(l);for(let c=0;c<8;c++){const d=new ie(new ce(.12,.08,.16),new ze({color:3814444,transparent:!0,opacity:Math.max(0,.8-a*.5)})),h=c/8*Math.PI*2;d.position.set(e+Math.cos(h)*(.4+a*1.6),t+.3+a*1.1,n+Math.sin(h)*(.4+a*1.6)),this.fxRoot.add(d)}}addWreck(e){this.wrecks.add(e.id);const t=Nn(e.kind)==="building"||e.kind==="hq"||e.kind==="turret"||e.kind==="bunker",n=new ie(t?new ce(2.2,.45,2):new ce(1.6,.55,2.2),new Qe({color:t?3814444:1709586,roughness:.95}));n.position.set(e.x,qe(e.x,e.z)+.28,e.z),n.rotation.y=e.facing,this.wreckRoot.add(n);const s=new ie(new vt(t?1.1:.7,8,6),new ze({color:4867646,transparent:!0,opacity:.38,depthWrite:!1}));s.position.set(e.x,qe(e.x,e.z)+1.1,e.z),s.userData.age=0,this.wreckSmoke.push(s),this.wreckRoot.add(s);const r=new ie(new js(t?2.4:1.5,18),new ze({color:1708556,transparent:!0,opacity:.55,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.set(e.x,qe(e.x,e.z)+.06,e.z),this.scorchRoot.add(r)}placeCamera(e,t){const n=e.fps&&e.fpsUnitId!==null?1:0;if(this.fpsBlend+=(n-this.fpsBlend)*Math.min(1,t*10),n&&this.fpsBlend>.92&&(this.fpsBlend=1),!n&&this.fpsBlend<.08&&(this.fpsBlend=0),this.fpsBlend>.02&&e.fpsUnitId!==null){const m=e.units.find(g=>g.id===e.fpsUnitId);if(m&&m.alive&&(this.placeFps(m),this.fpsBlend>.45)){this.rifleVm.visible=m.kind==="infantry",this.tankVm.visible=m.kind==="abrams";return}}this.rifleVm.visible=!1,this.tankVm.visible=!1,this.camera.near=.12,this.clampLook();const s=this.zoom,r=s<.45?gt.lerp(6.4,26,s/.45):s<.76?gt.lerp(26,78,(s-.45)/.31):gt.lerp(78,168,(s-.76)/.24),a=this.tableFit(),o=s<.45?gt.lerp(7.4,16,s/.45):gt.lerp(16,2,Math.min(1,(s-.45)/.4)),l=gt.lerp(1.6,.2,Math.min(1,s/.7));this.camera.fov=gt.lerp(50,38,s),this.camera.far=520,this.camera.updateProjectionMatrix();let c=this.lookX,d=this.lookZ-o;s<.8&&(c=Math.max(-44,Math.min(Ve.halfX-2,c)),d=Math.max(-52,Math.min(Ve.halfZ-2,d)));const h=Math.max(qe(c,d)+2.4,qe(this.lookX,this.lookZ)+r),u=c,f=h,p=d;this.camera.position.set(gt.lerp(u,.1,a),gt.lerp(f,4.6,a),gt.lerp(p,7.4,a)),this.camera.lookAt(gt.lerp(this.lookX,0,a),gt.lerp(qe(this.lookX,this.lookZ)+l,1.05,a),gt.lerp(this.lookZ+gt.lerp(3.2,0,Math.min(1,s/.7)),0,a)),Nt().cameraShake&&this.shake>.01?(this.camera.position.x+=(Math.random()-.5)*this.shake,this.camera.position.y+=(Math.random()-.5)*this.shake*.4,this.shake*=.86):this.shake=0}placeFps(e){const t=e.kind==="abrams"?2.22:1.62,n=e.kind==="abrams"?e.turret:e.facing,s=Math.sin(n),r=Math.cos(n);this.camera.fov=e.kind==="abrams"?34:62,this.camera.near=.05,this.camera.up.set(0,1,0),this.camera.quaternion.identity(),this.camera.updateProjectionMatrix();const a=e.kind==="abrams"?3.4:.32;this.camera.position.set(e.x+s*a,e.y+t,e.z+r*a),this.camera.lookAt(e.x+s*(a+18),e.y+t-.08,e.z+r*(a+18))}dispose(){this.renderer.dispose(),this.canvas.remove()}}const Pa=.7;function VI(){ec();const i=window.AudioContext||window.webkitAudioContext,e=new i;e.resume();const t=e.createGain(),n=Nt();t.gain.value=Math.max(0,Math.min(1,n.music*n.master)),t.connect(e.destination);let s=!1,r=0,a=null;const o=(l,c,d)=>{if(s)return;const h=e.createBufferSource();h.buffer=l;const u=e.createGain(),f=Math.max(Pa+.05,l.duration);d?(u.gain.setValueAtTime(0,c),u.gain.linearRampToValueAtTime(1,c+Pa)):u.gain.setValueAtTime(1,c);const p=c+f-Pa;u.gain.setValueAtTime(1,p),u.gain.linearRampToValueAtTime(0,p+Pa),h.connect(u),u.connect(t),h.start(c),h.stop(p+Pa+.02),a=h;const m=Math.max(0,(p-e.currentTime)*1e3);r=window.setTimeout(()=>o(l,p,!0),m)};return fetch("/test/audio/tf93_loading.mp3").then(l=>l.arrayBuffer()).then(l=>e.decodeAudioData(l.slice(0))).then(l=>{s||o(l,e.currentTime,!1)}).catch(()=>{}),()=>{if(s)return;s=!0,window.clearTimeout(r);const l=e.currentTime;t.gain.cancelScheduledValues(l),t.gain.setValueAtTime(t.gain.value,l),t.gain.linearRampToValueAtTime(0,l+.25),window.setTimeout(()=>{try{a?.stop()}catch{}e.close()},280)}}const oa=[{id:"camera",title:"CAMERA",line:"Welcome to Bridgehead. Get eyes on that road.",hint:"Drag with one finger to look around. Hold, then drag to box-select.",highlight:""},{id:"zoom",title:"ZOOM",line:"Pull back for the big picture.",hint:"Pinch to zoom out to the war-room table.",highlight:""},{id:"select",title:"SELECT ONE",line:"First squad is waiting on you.",hint:"Tap a Rifle squad.",highlight:""},{id:"kind",title:"SELECT TYPE",line:"Good. Now bring the whole bunch.",hint:"Double-tap to select all Rifles.",highlight:""},{id:"bar",title:"UNIT BAR",line:"Can't see them? The bar can.",hint:"Tap the Anti-Armor Team in the unit bar.",highlight:"[data-unit=antiarmor]"},{id:"save",title:"SAVE SQUAD",line:"That's your first team. Keep them close.",hint:"Select your units. Long-press squad slot 1.",highlight:"[data-squad='0']"},{id:"move",title:"MOVE",line:"Task Force 93, move up.",hint:"Tap slot 1, then tap the marker.",highlight:"[data-squad='0']"},{id:"attack",title:"ATTACK",line:"Contact ahead. Clear them out.",hint:"Tap a Strike Group 71 unit to attack.",highlight:""},{id:"depot",title:"SUPPLY DEPOT",line:"No supplies, no fight.",hint:"Tap an HQ pad. Build a Supply Depot.",highlight:"[data-act=depot]"},{id:"barracks",title:"BARRACKS",line:"We're going to need more boots.",hint:"Build a Barracks on another pad.",highlight:"[data-act=barracks]"},{id:"train",title:"TRAIN",line:"Fresh squad coming up.",hint:"Tap the Barracks. Train Rifles.",highlight:"[data-act=recruit]"},{id:"capture",title:"CAPTURE",line:"Take that lane and it pays us back.",hint:"Move onto the flag and hold it.",highlight:""},{id:"upgrade",title:"UPGRADE",line:"Command post is stepping up.",hint:"Tap HQ. Upgrade to Tier 1.",highlight:"[data-act=upgrade]"},{id:"turret",title:"TURRET",line:"Lock the front door before we leave.",hint:"Place a turret on a corner turret spot.",highlight:"[data-act=turret]"},{id:"fuel",title:"FUEL DEPOT",line:"Fuel pays for vehicles, aircraft and research.",hint:"Build a Fuel Depot.",highlight:"[data-act=fuel]"},{id:"air",title:"COUNTER AIR",line:"Helo inbound. Rifles, eyes up!",hint:"Infantry beats air. Attack the helo.",highlight:""},{id:"vehicles",title:"COUNTER VEHICLES",line:"Armor on the road. Keep the squad Engineer alive.",hint:"Engineers and Anti-Armor crack vehicles. A dead Engineer leaves the squad weak.",highlight:"[data-unit=antiarmor]"},{id:"infantry",title:"COUNTER INFANTRY",line:"Troops in the open. Roll on them.",hint:"Vehicles beat infantry. Send the Gun Truck.",highlight:"[data-unit=guntruck]"},{id:"power",title:"COMMANDER POWER",line:"Tap Forward Bunker Drop, then tap near your squads.",hint:"Use Forward Bunker Drop.",highlight:"[data-power=bunker]"},{id:"win",title:"WIN",line:"Everything you've got. Finish it!",hint:"Destroy the Strike Group 71 HQ.",highlight:""}];function qI(i,e,t){return{index:0,idle:0,sawPan:!1,sawZoom:!1,saved:!1,recalled:!1,moved:!1,startZoom:i,startLook:e,rifleCount:t}}function Fs(i,e){e==="pan"&&(i.sawPan=!0),e==="zoom"&&(i.sawZoom=!0),e==="save"&&(i.saved=!0),e==="recall"&&(i.recalled=!0),e==="move"&&(i.moved=!0),i.idle=0}function WI(i,e,t,n){const s=oa[i.index];if(!s)return!1;const r=e.units.filter(a=>e.selected.includes(a.id));return s.id==="camera"?i.sawPan||Math.abs(n-i.startLook)>2:s.id==="zoom"?i.sawZoom||Math.abs(t-i.startZoom)>.04:s.id==="select"?r.some(a=>a.kind==="infantry"):s.id==="kind"?r.filter(a=>a.kind==="infantry").length>=2:s.id==="bar"?r.some(a=>a.kind==="antiarmor"):s.id==="save"?i.saved:s.id==="move"?i.recalled&&i.moved:s.id==="attack"?e.tutorialFoe!==null&&!e.units.find(a=>a.id===e.tutorialFoe)?.alive||e.shotsFired>0:s.id==="depot"?lt(e,0).some(a=>a.kind==="depot")||e.jobs.some(a=>a.team===0&&a.kind==="depot"):s.id==="barracks"?lt(e,0).some(a=>a.kind==="barracks")||e.jobs.some(a=>a.team===0&&a.kind==="barracks"):s.id==="train"?e.queues.some(a=>a.team===0&&a.kind==="infantry")||lt(e,0).filter(a=>a.kind==="infantry").length>i.rifleCount:s.id==="capture"?e.flags.some(a=>a.owner===0):s.id==="upgrade"?e.hqTier[0]>=1:s.id==="turret"?lt(e,0).some(a=>a.kind==="turret"):s.id==="fuel"?lt(e,0).some(a=>a.kind==="fuel")||e.jobs.some(a=>a.team===0&&a.kind==="fuel"):s.id==="air"?e.tutorialFoe!==null&&!e.units.find(a=>a.id===e.tutorialFoe)?.alive:s.id==="vehicles"?e.tutorialFoe!==null&&!e.units.find(a=>a.id===e.tutorialFoe)?.alive:s.id==="infantry"?e.tutorialFoe!==null&&!e.units.find(a=>a.id===e.tutorialFoe)?.alive:s.id==="power"?e.bunkers.length>0:s.id==="win"?e.winner===0:!1}function Ip(i,e){const t=oa[i.index];if(t){if(t.id==="move"&&(e.tutorialMark={x:-22,z:-14}),t.id==="attack"){e.tutorialHold=!0,e.tutorialMark=null;const n=lt(e,1).find(s=>s.kind==="infantry"&&s.z<10)??ci(e,1,"infantry",0,-8);e.tutorialFoe=n.id}if(t.id==="air"){for(e.tutorialHold=!0;lt(e,0).filter(s=>s.kind==="infantry").length<2;)ci(e,0,"infantry",-2,-32);const n=ci(e,1,"heli",0,-12);n.hp=420,n.hpMax=420,e.tutorialFoe=n.id}if(t.id==="vehicles"){lt(e,0).some(s=>s.kind==="heli")||ci(e,0,"heli",-4,-30),lt(e,0).some(s=>s.kind==="antiarmor")||ci(e,0,"antiarmor",4,-30);const n=ci(e,1,"abrams",0,-6);n.hp=700,n.hpMax=700,e.tutorialFoe=n.id}if(t.id==="infantry"){lt(e,0).some(s=>s.kind==="guntruck")||ci(e,0,"guntruck",4,-30);const n=ci(e,1,"infantry",2,-4);e.tutorialFoe=n.id}t.id==="power"&&(e.hqTier[0]=Math.max(e.hqTier[0],1),lt(e,0).some(n=>n.kind==="intel")||ci(e,0,"intel",-12,-40),e.supplies[0]=Math.max(e.supplies[0],400),e.fuel[0]=Math.max(e.fuel[0],200)),t.id==="win"&&(e.tutorialHold=!1),(t.id==="upgrade"||t.id==="turret"||t.id==="fuel")&&(e.supplies[0]=Math.max(e.supplies[0],800),e.fuel[0]=Math.max(e.fuel[0],600))}}function XI(i,e,t,n,s){if(i.idle+=s,i.index===0&&Ip(i,e),oa[i.index]?.id==="air")for(;lt(e,0).filter(r=>r.kind==="infantry").length<2;)ci(e,0,"infantry",-2,-32);for(;i.index<oa.length&&WI(i,e,t,n);)i.index+=1,i.idle=0,Ip(i,e)}function Cp(i){return oa[Math.min(i.index,oa.length-1)]??null}const KI={infantry:{selected:["Rifles ready, boss.","Squad standing by.","Boots laced and waiting."],move:["Moving out, stay tight.","Copy, we're humping it.","On our way now."],attack:["Light them up!","Pushing on their position.","Rifles hot, go loud!"],underFire:["We're taking heavy fire!","Get your heads down!"]},aateam:{selected:["Eyes on the sky.","Air watch is set.","Nothing flies past us."],move:["Shifting our sky watch.","Copy, moving the tube.","New spot, same sky."],attack:["Tracking that bird now.","Missile away, stand clear!","Knock it down, now!"],underFire:["They're on our position!","Cover the launcher team!"]},sniper:{selected:["Scope is clean.","Quiet pair, listening.","We see you, boss."],move:["Slipping over there now.","Moving low and slow.","Finding a better perch."],attack:["Target is in glass.","Sending one downrange.","Hold still for me."],underFire:["They found our hide!","Rounds close, displacing now!"]},antiarmor:{selected:["Tank hunters standing by.","Tube loaded and ready.","Who needs a can opener?"],move:["Hauling the heavy stuff.","Moving to ambush spot.","Copy, lugging it forward."],attack:["Armor in our sights.","Backblast clear, firing now!","Crack that shell open!"],underFire:["They've got us spotted!","Need cover, right now!"]},guntruck:{selected:["Gun truck idling, boss.","Gunner is up top.","Wheels ready to roll."],move:["Punching the gas now.","Rolling to your mark.","Hang on back there!"],attack:["Gunner, let it rip!","Hosing them down now.","Driving right at them!"],underFire:["We're catching rounds here!","They're shredding our ride!"]},aadv:{selected:["Radar is warmed up.","Sky guard on station.","Scanning all the clouds."],move:["Relocating the umbrella now.","Rolling under clear skies.","Copy, moving our radar."],attack:["Locked on that flyer.","Filling the sky now.","Swat that thing down!"],underFire:["Hull hits, still tracking!","We need ground support!"]},abrams:{selected:["Big gun, ready crew.","Steel beast is awake.","Tank crew listening up."],move:["Tracks are rolling now.","Heavy metal coming through.","Advancing to that grid."],attack:["Main gun, on target!","Round out the tube!","Flatten that position now!"],underFire:["Armor's holding, barely!","Something just rang us!"]},howitzer:{selected:["Gun battery standing by.","Give us a grid.","Long arm is ready."],move:["Packing up the gun.","Displacing to new position.","Copy, hauling the cannon."],attack:["Fire mission, coming up!","Shells on the way.","Dropping it on them!"],underFire:["Counterfire incoming, take cover!","Protect the big gun!"]},drone:{selected:["Drone link is solid.","Camera feed is live.","Little bird standing by."],move:["Buzzing over there now.","Waypoint set, flying out.","Taking a quick look."],attack:["Marking them for you.","Painting the target now.","Diving in for closeup."],underFire:["Feed is breaking up!","They're shooting at me!"]},heli:{selected:["Gunship on station, boss.","Rotors turning, weapons green.","Hunter is up high."],move:["Banking toward your mark.","Flying low and fast.","New heading, copy that."],attack:["Rockets hot, rolling in!","Guns on the deck!","Raining on their parade!"],underFire:["Taking hits, breaking hard!","Warning lights all over!"]},tiltrotor:{selected:["Ramp's down, climb aboard.","Transport spun up, waiting.","Your ride is here."],move:["Wheels up, heading out.","Tilting forward, hold tight.","Delivery en route now."],attack:["Door gun is working.","Covering from the ramp.","Giving them a burst."],underFire:["Evasive moves, hang on!","We're a big target!"]},recon:{selected:["Scouts are all ears.","Ready to snoop around.","Point us somewhere interesting."],move:["Racing ahead to look.","Taking the back road.","Quick and quiet, moving."],attack:["Poking them hard now.","Small guns, big attitude.","Engaging what we found."],underFire:["Time to get scarce!","They've zeroed our buggy!"]},gunship:{selected:["Big bird on station.","Heavy guns standing by.","The sky fortress listens."],move:["Slow and steady, moving.","Swinging this beast around.","New orbit, coming up."],attack:["Opening every gun port!","Raining steel down there!","Big guns, big problems!"],underFire:["She's taking heavy hits!","Get those shooters off!"]}};let ph=0,Sl="";function bl(i,e,t=performance.now()){if(t-ph<3500)return null;const n=KI[i]?.[e];if(!n?.length)return null;let s=n[Math.floor(Math.random()*n.length)]??n[0];return s===Sl&&n.length>1&&(s=n.find(r=>r!==Sl)??s),ph=t,Sl=s,s}function JI(){ph=0,Sl=""}const YI="Live a life that honors us, the fallen heroes. Remember us.",jI="Jocko Willink, The Fallen Soldier";function Ah(i,e){const t=document.createElement("section");return t.className="memorial",t.innerHTML=`
    <h2>Memorial</h2>
    <blockquote>
      <p>${YI}</p>
      <cite>${jI}</cite>
    </blockquote>
    <p class="memorial-note">This screen honors only real fallen service members. Names, dates, and quotes stay blank until each one is verified and sourced.</p>
    <button type="button" data-close="1">Close</button>`,t.querySelector("[data-close]").addEventListener("click",()=>{t.remove(),e()}),i.appendChild(t),t}async function ZI(i,e,t="normal",n=!1,s,r){i.style.background="#8aa0b4";const a=new HI(i);let o=B0(t,n);a.lookX=0,a.lookZ=-40,a.zoom=.16,Rm("beach"),a.sync(o,.016);const l=["/test/assets/load-bridge.webp","/test/loading/slot-1.png","/test/loading/slot-2.png","/test/loading/slot-3.png","/test/loading/slot-4.png"],c=document.createElement("section");c.className="match-load",c.style.backgroundImage=`url("${l[Math.floor(Math.random()*l.length)]}")`,c.innerHTML=`<div class="match-load-panel">
      <p class="match-load-kicker">Bridgehead</p>
      <h2>Loading match</h2>
      <div class="match-load-bar"><span></span></div>
      <p class="match-load-quote" hidden></p>
      <p class="match-load-byline" hidden></p>
    </div>`;const d=hm();if(d){const J=c.querySelector(".match-load-quote");J.hidden=!1,J.textContent=um(d);const _e=c.querySelector(".match-load-byline");_e.hidden=!1,_e.textContent=fm(d)}i.appendChild(c);const h=VI(),u=c.querySelector(".match-load-bar span"),f=a.prepare(J=>{u.style.width=`${Math.round(J*100)}%`}).then(()=>{h(),c.remove()}),p=[[],[],[]],m=n?qI(a.zoom,a.lookZ,o.units.filter(J=>J.team===0&&J.kind==="infantry").length):null;if(n){const J=document.createElement("div");J.className="tut-mark",J.hidden=!0,i.appendChild(J)}const g=new Set;rI(),JI(),dm(i);const A=()=>{o.buildPad=null,o.rallyBuilding=null,o.selectedTurret=null},x=new DS(i,{pause:()=>{o.paused=!o.paused},build:J=>{if(o.buildPad===null)return;const _e=ns(o,0,o.buildPad,J);nn(o,_e??"Construction started"),_e||A()},upgrade:()=>{const J=Sd(o,0);nn(o,J??"HQ upgrade started"),J||A()},cancelBuild:()=>{o.buildPad!==null&&nn(o,S0(o,0,o.buildPad)??"Construction canceled")},closeBuild:()=>A(),power:J=>nn(o,nb(o,0,J)??"Tap the ground"),research:J=>nn(o,Z0(o,0,J)??"Research started"),turret:()=>{const J=oA(o,0);nn(o,J??"Turret online"),J||A()},turretUpgrade:J=>{o.selectedTurret!==null&&nn(o,ab(o,0,o.selectedTurret,J)??"Turret upgraded")},produce:J=>{const _e=o.buildPad===null?null:ki(o,0).find(Je=>Je.id===o.buildPad),Ie=o.units.find(Je=>Je.id===o.rallyBuilding&&Je.alive)??(_e?o.units.find(Je=>Je.alive&&Je.team===0&&(Je.kind==="barracks"||Je.kind==="motor"||Je.kind==="airfield"||Je.kind==="hq")&&Math.hypot(Je.x-_e.x,Je.z-_e.z)<3.2):void 0),ye=Ie?Dr(o,0,Ie.id,J):"Select a production building";nn(o,ye??`${J} queued`),ye||A()},recruit:()=>{const J=o.buildPad===null?null:ki(o,0).find(ye=>ye.id===o.buildPad),_e=J?o.units.find(ye=>ye.alive&&ye.team===0&&ye.kind==="barracks"&&Math.hypot(ye.x-J.x,ye.z-J.z)<2.4):void 0,Ie=_e?Cd(o,0,_e.id):"Select a Barracks";nn(o,Ie??"Rifle Squad queued"),Ie||A()},allArmy:()=>Mc(o),deselect:()=>L0(o),reinforce:J=>{const _e=o.units.find(Ie=>Ie.alive&&Ie.team===0&&Ie.kind===J&&Ie.members?.some(ye=>ye<=0));nn(o,_e?z0(o,0,_e.id)??"Reinforcing":"No missing soldier")},selectKind:J=>{D0(o,J),m&&Fs(m,"bar");const _e=bl(J,"selected");_e&&Nt().barks&&x.showBark(_e)},saveSquad:J=>{p[J]=[...o.selected],m&&Fs(m,"save")},recallSquad:J=>{Iu(o,p[J]??[]),m&&Fs(m,"recall")},artillery:()=>{const J=Cu(o);J&&nn(o,J)},minimap:(J,_e)=>{a.lookX=J*Ve.halfX*2-Ve.halfX,a.lookZ=_e*Ve.halfZ*2-Ve.halfZ,a.clampLook()},playAgain:()=>(r??e)(),resume:()=>{o.paused=!1},settings:()=>{o.paused=!0,s?.(),a.applyQuality()},quit:()=>e(),memorial:()=>Ah(i,()=>{}),backToTable:()=>gs(o),fpsMove:()=>{}}),_=new Map;let E=0,y=0,M=!1,b=!1,v=0,C=0,I=0,R=null,D=!1,k=!1,T=!1,U=0,Q=0,O=0,$=0,G=0,W=0;const q=document.createElement("div");q.className="box-pulse",q.hidden=!0,i.appendChild(q);const te=document.createElement("div");te.className="rts-box",te.hidden=!0,i.appendChild(te);const xe=(J,_e)=>{const Ie=Math.min(v,J),ye=Math.min(C,_e);te.hidden=!1,te.style.left=`${Ie}px`,te.style.top=`${ye}px`,te.style.width=`${Math.abs(J-v)}px`,te.style.height=`${Math.abs(_e-C)}px`},K=J=>{if(!J.target.closest(".rts-hud button, .rts-mini, .rts-pause-menu, .rts-end, .rts-fps, .rts-build")){try{a.canvas.setPointerCapture(J.pointerId)}catch{}if(_.set(J.pointerId,{x:J.clientX,y:J.clientY}),v=J.clientX,C=J.clientY,G=J.clientX,W=J.clientY,M=!1,b=!1,k=J.pointerType==="touch"||J.pointerType==="pen",T=!1,Q=0,O=0,window.clearTimeout(U),q.hidden=!0,k&&_.size===1&&(U=window.setTimeout(()=>{T=!0,q.hidden=!1,q.style.left=`${v}px`,q.style.top=`${C}px`,window.setTimeout(()=>{q.hidden=!0},420);try{navigator.vibrate?.(12)}catch{}},350)),_.size===2){window.clearTimeout(U),T=!1;const _e=[..._.values()];E=Math.hypot(_e[0].x-_e[1].x,_e[0].y-_e[1].y),y=a.zoom,b=!1,M=!0,D=!0,te.hidden=!0}}},de=J=>{if(!_.has(J.pointerId)||o.fps)return;if(_.set(J.pointerId,{x:J.clientX,y:J.clientY}),_.size===2){const Ie=[..._.values()],ye=Math.hypot(Ie[0].x-Ie[1].x,Ie[0].y-Ie[1].y);E>8&&(a.zoom=Math.max(0,Math.min(1,y-(ye-E)/220))),a.clampLook(),m&&Math.abs(ye-E)>12&&Fs(m,"zoom");return}const _e=Math.hypot(J.clientX-G,J.clientY-W);if(k&&!T&&_e>10){window.clearTimeout(U),M=!0;const Ie=.04+a.zoom*.08,ye=J.clientX-v,Je=J.clientY-C;a.lookX-=ye*Ie,a.lookZ+=Je*Ie,a.clampLook();const it=performance.now(),Se=Math.max(8,it-$);Q=-ye*Ie/(Se/16),O=Je*Ie/(Se/16),$=it,v=J.clientX,C=J.clientY,m&&Fs(m,"pan");return}_e>10&&(!k||T)&&(M=!0,b=!0,xe(J.clientX,J.clientY))},Me=J=>{if(_.has(J.pointerId)&&(_.delete(J.pointerId),window.clearTimeout(U),te.hidden=!0,!(o.fps||o.paused||o.winner!==null))){if(D){_.size===0&&(D=!1,M=!1,b=!1);return}if(b&&_.size===0){const _e=Math.min(v,J.clientX),Ie=Math.max(v,J.clientX),ye=Math.min(C,J.clientY),Je=Math.max(C,J.clientY),it=o.units.filter(Se=>{if(!Se.alive||Se.team!==0)return!1;const _t=a.worldToScreen(Se.x,Se.y+1,Se.z);return _t.x>=_e&&_t.x<=Ie&&_t.y>=ye&&_t.y<=Je}).map(Se=>Se.id);Iu(o,it),b=!1,M=!1;return}if(M&&!b&&_.size===0){M=!1;return}if(!M&&_.size===0){const _e=a.pickUnit(o,J.clientX,J.clientY),Ie=a.screenToGround(J.clientX,J.clientY),ye=_e!==null?o.units.find(it=>it.id===_e):void 0,Je=performance.now();if(ye&&ye.team===0&&Je-I<340&&R!==null){const it=o.units.find(Se=>Se.id===R);if(it&&it.kind===ye.kind){const Se=a.canvas.clientWidth,_t=a.canvas.clientHeight;o.selected=o.units.filter(ut=>{if(!ut.alive||ut.team!==0||ut.kind!==ye.kind)return!1;const at=a.worldToScreen(ut.x,ut.y+1,ut.z);return at.x>=0&&at.x<=Se&&at.y>=0&&at.y<=_t}).map(ut=>ut.id);const N=bl(ye.kind,"selected");N&&Nt().barks&&x.showBark(N),I=0,R=null;return}}if(I=Je,R=ye?.id??null,ye&&ye.team===1&&o.selected.length===0&&nn(o,`${bh(On(1))} · ${is(ye.kind,1)}`),o.armedPower&&Ie){nn(o,rA(o,0,Ie.x,Ie.z)??"Power used");return}if(ye&&ye.team===0&&ye.kind==="turret"){o.selectedTurret=ye.id,o.buildPad=0;return}if(ye&&ye.team===0&&ye.kind==="hq"){const it=ki(o,0).find(Se=>Eh(o,0,Se.id));o.buildPad=it?.id??0,o.rallyBuilding=ye.id;return}if(ye&&ye.team===0&&(ye.kind==="barracks"||ye.kind==="motor"||ye.kind==="airfield"||ye.kind==="intel"||ye.kind==="lab")){const it=ki(o,0).find(Se=>Math.hypot(Se.x-ye.x,Se.z-ye.z)<2.4);o.buildPad=it?.id??o.buildPad,o.rallyBuilding=ye.id;return}if(Ie){if(o.buildPad!==null||o.selectedTurret!==null||o.rallyBuilding!==null){A();return}const it=o.expansions.find(ut=>{const at=As[ut.id];return Math.hypot(at.x-Ie.x,at.z-Ie.z)<4.2});if(it&&it.owner===0&&!it.built){nn(o,$p(o,0,it.id)??"Supply post building");return}const Se=ki(o,0).find(ut=>Math.hypot(ut.x-Ie.x,ut.z-Ie.z)<3.1);if(Se){o.buildPad=Se.id,o.rallyBuilding=null;return}const _t=o.selected[0]??null;Ic(o,Ie.x,Ie.z,_e),m&&Fs(m,ye&&ye.team===1?"attack":"move");const N=o.units.find(ut=>ut.id===(o.selected[0]??_t)&&ut.team===0);if(N){const ut=ye&&ye.team===1?"attack":ye&&ye.team===0?"selected":o.selected.length?"move":null,at=ut?bl(N.kind,ut):null;at&&Nt().barks&&x.showBark(at)}}}}},Te=J=>{J.preventDefault(),!o.fps&&(Q=0,O=0,a.zoom=Math.max(0,Math.min(1,a.zoom+Math.sign(J.deltaY)*.06)),m&&Fs(m,"zoom"))},he=(J,_e)=>{_e?g.add(J.key.toLowerCase()):g.delete(J.key.toLowerCase()),_e&&J.key.toLowerCase()==="f"&&(o.fps?gs(o):Tu(o))};a.canvas.addEventListener("pointerdown",K),a.canvas.addEventListener("pointermove",de),a.canvas.addEventListener("pointerup",Me),a.canvas.addEventListener("pointercancel",Me),a.canvas.addEventListener("wheel",Te,{passive:!1}),window.addEventListener("keydown",J=>he(J,!0)),window.addEventListener("keyup",J=>he(J,!1)),window.addEventListener("resize",()=>a.resize()),(()=>{window.__AF={match:o,view:a,selectAll:()=>Mc(o),move:(J,_e)=>{Mc(o),eA(o,J,_e)},depot:()=>{o.buildPad=0},train:J=>{nn(o,k0(o,J)??`${J} ready`)},artillery:(J,_e)=>{o.artilleryCd=0,Cu(o),Ic(o,J,_e,null)},fps:()=>{if(!tA(o)){const J=o.units.find(_e=>_e.alive&&_e.team===0&&(_e.kind==="infantry"||_e.kind==="abrams"));J&&wd(o,J.id)}Tu(o)},table:()=>gs(o),zoom:J=>{a.zoom=J},look:(J,_e)=>{a.lookX=J,a.lookZ=_e,a.clampLook()},tap:(J,_e)=>Ic(o,J,_e,null)}})();let At=performance.now(),Fe=!0,tt=0,dt=At;const Ke=document.createElement("div");Ke.className="fps-readout",Ke.hidden=!0,i.appendChild(Ke);const Ut=J=>{if(!Fe)return;const _e=J-At,Ie=Math.min(.05,_e/1e3);if(At=J,tt+=1,J-dt>=500){const Se=Nt().fpsDebug;Ke.hidden=!Se,Se&&(Ke.textContent=`${Math.round(tt*1e3/(J-dt))} fps  ${_e.toFixed(1)} ms`),tt=0,dt=J}if(o.fps){let Se=x.fpsHeld.f,_t=x.fpsHeld.t;(g.has("w")||g.has("arrowup"))&&(Se+=1),(g.has("s")||g.has("arrowdown"))&&(Se-=1),(g.has("a")||g.has("arrowleft"))&&(_t+=1),(g.has("d")||g.has("arrowright"))&&(_t-=1);const N=x.fpsHeld.fire||g.has(" ")||g.has("space");U0(o,Math.max(-1,Math.min(1,Se)),Math.max(-1,Math.min(1,_t)),N,Ie)}Math.hypot(Q,O)>.01&&_.size===0&&(a.lookX+=Q,a.lookZ+=O,a.clampLook(),Q*=.86,O*=.86),cb(o,Ie);const ye=o.units.find(Se=>Se.alive&&Se.team===0&&Se.hp<Se.hpMax*.92&&o.selected.includes(Se.id));if(ye){const Se=bl(ye.kind,"underFire");Se&&Nt().barks&&x.showBark(Se)}const Je=o.units.find(Se=>Se.alive&&Se.team===0&&Se.leaderBark);if(Je&&(Je.leaderBark=!1,Nt().barks&&x.showBark("Sarge is down, I've got command.")),o.rankChime&&(Qr("research",.55),o.rankChime=!1,Nt().barks&&x.showBark("Squad ranked up")),sI(o),Bm(a.zoom,1),x.paint(o),o.winner===1&&Nt().memorial&&!i.querySelector(".memorial")&&!i.querySelector(".memorial-shown")){const Se=document.createElement("i");Se.className="memorial-shown",Se.hidden=!0,i.appendChild(Se),Ah(i,()=>{})}if(m){XI(m,o,a.zoom,a.lookZ,Ie);const Se=Cp(m);Se&&x.showReyes(Se.line,Se.hint,Se.highlight,m.idle>=10)}a.sync(o,Ie);const it=i.querySelector(".tut-mark");if(it){const Se=o.tutorialMark,_t=!!Se&&!!m&&Cp(m)?.id==="move";if(it.hidden=!_t,_t&&Se){const N=a.worldToScreen(Se.x,1.2,Se.z);it.style.left=`${N.x}px`,it.style.top=`${N.y}px`}}requestAnimationFrame(Ut)};return requestAnimationFrame(Ut),await f,{get match(){return o},view:a,destroy:()=>{Fe=!1,x.destroy(),a.dispose(),delete window.__AF}}}function $I(i){i.querySelectorAll("canvas[data-flag]").forEach(e=>{const t=e.getContext("2d"),n=e.dataset.flag==="china";let s=0;const r=()=>{if(e.isConnected){s+=.08,t.clearRect(0,0,e.width,e.height);for(let a=0;a<56;a++)for(let o=0;o<e.width;o++){const l=Math.sin(o*.12+s)*4;n?t.fillStyle="#de2910":t.fillStyle=Math.floor(a/4)%2===0?"#b22234":"#f4f0e6",t.fillRect(o,8+a+l,1,1)}if(n){t.fillStyle="#ffde00",t.beginPath(),t.arc(24,26,7,0,Math.PI*2),t.fill();for(const[a,o]of[[40,16],[46,24],[44,34],[36,38]])t.beginPath(),t.arc(a,o,2.2,0,Math.PI*2),t.fill()}else{t.fillStyle="#3c3b6e",t.fillRect(0,8,50,28),t.fillStyle="#f4f0e6";for(let a=0;a<4;a++)for(let o=0;o<5;o++)t.fillRect(6+o*9,12+a*6,2,2)}requestAnimationFrame(r)}};r()})}let Br=null,ks=null;async function eC(i,e){if(Cm(),e==="play"||e==="battle"||e==="zoom"||e==="table"||e==="vfx"){await Yr(i);return}_m(i)}function _m(i){Br?.destroy(),i.innerHTML="",Br=bI(i,{skirmish:()=>{fh(),Br?.destroy(),Br=null,Yr(i)},tutorial:()=>{fh(),Br?.destroy(),Br=null,Yr(i,"easy",!0)},settings:()=>Em(i)})}function Em(i,e){const t=Nt(),n=document.createElement("section");n.className="ops-settings",n.innerHTML=`<h2>Settings</h2>
    <label>Music <input type="range" min="0" max="1" step="0.05" data-set="music" value="${t.music}"></label>
    <label>Sound effects <input type="range" min="0" max="1" step="0.05" data-set="sfx" value="${t.sfx}"></label>
    <label>Graphics quality
      <select data-quality="1">
        <option value="low" ${t.quality==="low"?"selected":""}>Low</option>
        <option value="medium" ${t.quality==="medium"?"selected":""}>Medium</option>
        <option value="high" ${t.quality==="high"?"selected":""}>High</option>
      </select>
    </label>
    <label>Unit bark text <input type="checkbox" data-barks="1" ${t.barks?"checked":""}></label>
    <label>FPS readout <input type="checkbox" data-fpsdebug="1" ${t.fpsDebug?"checked":""}></label>
    <label>Memorial after defeat <input type="checkbox" data-set="memorial" ${t.memorial?"checked":""}></label>
    <button type="button" data-memorial="1">Memorial</button>
    <button type="button" data-close="1">Close</button>`,n.querySelectorAll("input[data-set]").forEach(s=>{s.addEventListener("input",()=>{const r=s.dataset.set;t[r]=Number(s.value),pa(t),Bp(),gI()})}),n.querySelector("[data-quality]").addEventListener("change",s=>{const r=s.target.value;(r==="low"||r==="medium"||r==="high")&&(t.quality=r,t.qualityAuto=!1,pa(t))}),n.querySelector("[data-fpsdebug]").addEventListener("change",s=>{t.fpsDebug=s.target.checked,pa(t)}),n.querySelector("[data-barks]").addEventListener("change",s=>{t.barks=s.target.checked,pa(t)}),n.querySelector("[data-set=memorial]").addEventListener("change",s=>{t.memorial=s.target.checked,pa(t)}),n.querySelector("[data-memorial]").addEventListener("click",()=>Ah(i,()=>{})),n.querySelector("[data-close]").addEventListener("click",()=>{n.remove(),i.querySelector(".ops-room")?.classList.remove("settings-open"),i.querySelector(".rts-hud")?.classList.remove("settings-open"),e?.()}),i.querySelector(".ops-room")?.classList.add("settings-open"),i.querySelector(".rts-hud")?.classList.add("settings-open"),i.appendChild(n)}async function Yr(i,e,t=!1,n=!1){if(!t&&!n){i.innerHTML=`<section class="faction-lobby" style="pointer-events:auto">
      <h2>Choose your force</h2>
      <button type="button" data-faction="us"><img src="/test/assets/tf93-patch.webp" alt=""><canvas class="flag-wave" data-flag="us" width="120" height="72"></canvas><span>Task Force 93</span></button>
      <button type="button" data-faction="china"><img src="/test/assets/sg71-main.webp" alt=""><canvas class="flag-wave" data-flag="china" width="120" height="72"></canvas><span>Strike Group 71</span></button>
    </section>`,$I(i),i.querySelectorAll("[data-faction]").forEach(s=>{s.addEventListener("click",()=>{Xm(s.dataset.faction==="china"?"china":"us"),Yr(i,void 0,!1,!0)})});return}if(!e){const s=bh(On(1));i.innerHTML=`<section class="rts-build ops-diff" style="pointer-events:auto"><h2>${s} difficulty</h2>
      <button type="button" data-diff="easy">Easy</button>
      <button type="button" data-diff="normal">Normal</button>
      <button type="button" data-diff="hard">Hard</button>
      <button type="button" data-diff="bonus">Bonus +25% income</button></section>`,i.querySelectorAll("[data-diff]").forEach(r=>{r.addEventListener("click",()=>void Yr(i,r.dataset.diff,!1,!0))});return}ks?.destroy(),i.innerHTML="",bm("Bridgehead"),ks=await ZI(i,()=>{ks?.destroy(),ks=null,_m(i)},e,t,()=>Em(i,()=>ks?.view.applyQuality()),()=>{ks?.destroy(),ks=null,Yr(i,e,t)})}const xd=document.getElementById("app");if(xd){const i=new URLSearchParams(location.search).get("shot");(async()=>{(!i||i==="boot")&&await Qm(xd),await eC(xd,i==="boot"?"menu":i)})()}
