(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const va={gameTitle:"ALWAYS FAITHFUL",tgsicArt:"branding/tgsic-bear.png"};function ko(n){return"/".endsWith("/")?"/"+n:"//"+n}const Tu="always-faithful-settings",Ja=()=>({music:.7,voice:.85,sfx:.6,subtitles:!0,graphics:"medium",graphicsAuto:!0,leftHanded:!1,cameraSpeed:1,uiScale:1,colorblind:!1,advisor:"normal",advisorId:"intel",llmEnabled:!1,llmBase:"https://api.openai.com/v1",llmModel:"gpt-4o-mini",llmKey:"",ttsEnabled:!1,ttsBase:"https://api.openai.com/v1",ttsModel:"gpt-4o-mini-tts",ttsKey:"",memorial:!0,master:1,ambient:.7,ruleset:"historical",panSens:1,zoomSens:1,twistSens:1,stickSens:1,invertPan:!1,invertZoom:!1,invertTwist:!1,cameraShake:!0,requests:{naval:"ask",smoke:"ask",medic:"ask",ammo:"ask",reinforcements:"ask",fallback:"ask",assault:"ask"}});function vn(){try{const n=localStorage.getItem(Tu);if(!n)return Ja();const e=JSON.parse(n),t=Ja();return{...t,...e,requests:{...t.requests,...e.requests??{}}}}catch{return Ja()}}function Pi(n){localStorage.setItem(Tu,JSON.stringify(n))}const Au={garand:{id:"garand",round:.7,burst:1,rest:0,clip:8},bar:{id:"bar",round:60/550,burst:5,rest:.65},m1919:{id:"m1919",round:60/500,burst:8,rest:.4},thompson:{id:"thompson",round:60/700,burst:4,rest:.4},carbine:{id:"carbine",round:60/45,burst:1,rest:0},bazooka:{id:"bazooka",round:8,burst:1,rest:0},mg42:{id:"mg42",round:60/1200,burst:12,rest:.5},mp40:{id:"mp40",round:60/500,burst:5,rest:.45},kar98:{id:"kar98",round:60/15,burst:1,rest:0,bolt:!0},g43:{id:"g43",round:2,burst:1,rest:0},flak88:{id:"flak88",round:8,burst:1,rest:0,cannon:"88"},gun75:{id:"gun75",round:5.5,burst:1,rest:0,cannon:"75"},gun50:{id:"gun50",round:4,burst:1,rest:0,cannon:"50"},mortar81:{id:"mortar81",round:6,burst:1,rest:0,mortar:!0},mortar60:{id:"mortar60",round:5,burst:1,rest:0,mortar:!0},nebel:{id:"nebel",round:.28,burst:5,rest:16,scream:!0},naval:{id:"naval",round:7,burst:1,rest:0,cannon:"naval"},sherman75:{id:"sherman75",round:6,burst:1,rest:0,cannon:"75"}},sf={garand:"garand",ranger:"bar",engineer:"carbine",m1919:"m1919","m2-mortar":"mortar60","m4-carbine":"carbine",m4a1:"sherman75","dd-sherman":"sherman75",m4a3:"sherman75","stug-g":"gun75",mg42:"mg42",kar98:"kar98",mortar81:"mortar81",flak88:"flak88",pak75:"gun75",pak50:"gun50",nebel:"nebel",m16a4:"garand",saw:"m1919"};function zc(n){const e=sf[n];return e?Au[e]??null:null}function rf(n){return n.round+n.rest/Math.max(1,n.burst)}let xe=null,ci=null,Fn=null,We=null,Qn=null,Ln=null,Fi=null,In=null,hn=null,Er=null,mi=null,Gc=!1,Ru=1,Oo={x:16,y:8},ja=!1;const Ol=[];let ha=0,Hc=0,Vc=0;function af(){return window.AudioContext||window.webkitAudioContext}function of(){const n=()=>{pn()};window.addEventListener("pointerdown",n,{capture:!0}),window.addEventListener("touchend",n,{capture:!0}),window.addEventListener("keydown",n,{capture:!0})}function pn(){const n=af();if(n){if(!xe){xe=new n,ci=xe.createGain(),Fn=xe.createGain(),We=xe.createGain(),Qn=xe.createGain(),Ln=xe.createGain(),Er=xe.createAnalyser(),Er.fftSize=1024,Fi=xe.createGain(),In=xe.createGain(),hn=xe.createGain(),Fn.connect(ci),We.connect(Fi),Fi.connect(ci),Qn.connect(ci),Ln.connect(ci),In.connect(Fn),hn.connect(Ln),ci.connect(Er),Er.connect(xe.destination);const e=xe.createBuffer(1,xe.sampleRate*2,xe.sampleRate),t=e.getChannelData(0);for(let i=0;i<t.length;i++)t[i]=Math.random()*2-1;mi=e}xe.state==="suspended"&&xe.resume(),Cu(),xe.state,xe.state==="running"&&Pu()}}function Cu(){if(!xe||!ci||!Fn||!We||!Qn||!Ln)return;const n=vn(),e=Ii(n.master,0,1);ci.gain.value=e,Fn.gain.value=Ii(n.music,0,1),We.gain.value=Ii(n.sfx,0,1),Qn.gain.value=Ii(n.voice,0,1),Ln.gain.value=Ii(n.ambient,0,1)}let ms="none",$s=0,xa=null;function Pu(){!xe||xe.state!=="running"||(ms==="beach"&&!Gc&&(Gc=!0,vf()),(ms==="beach"||ms==="room")&&uf(),ms==="room"&&(fs=0,Vs=1,Ys=0,Bo=!1,Fi&&(Fi.gain.value=0),In&&(In.gain.value=1),hn&&(hn.gain.value=0)))}let fs=1,Vs=0,Ys=0,Bo=!1;function lf(n,e,t=!1){const i=e*.78,s=Math.max(22,e*.28);return t?{battle:0,room:1,staff:0}:n>=i?{battle:.05,room:1,staff:1}:n>=s?{battle:.48,room:.2,staff:.2}:{battle:1,room:0,staff:0}}function cf(n,e){const t=lf(n,e,ms==="room");let i=t.battle,s=t.room,r=t.staff;Bo?(fs+=(i-fs)*.08,Vs+=(s-Vs)*.08,Ys+=(r-Ys)*.08):(fs=i,Vs=s,Ys=r,Bo=!0),Fi&&(Fi.gain.value=fs),In&&(In.gain.value=Vs),hn&&(hn.gain.value=fs)}function hf(){return Ys}function _a(n){ms=n,pn(),Pu()}function Wc(){return!!xe&&xe.state==="running"}function uf(){if(!xe||!Fn||!mi||xa)return;const n=xe.createBufferSource();n.buffer=mi,n.loop=!0;const e=xe.createBiquadFilter();e.type="highpass",e.frequency.value=900;const t=xe.createGain();t.gain.value=.035,n.connect(e),e.connect(t),t.connect(In??Fn),n.start(),xa=n;const i=()=>{if(!In||In.gain.value<.04){$s=window.setTimeout(i,1200);return}const s=In??Fn;Tt(s,1400,.04,.02,"square"),Math.random()<.22&&It(s,.03,.05,700,2800),Math.random()<.16&&Tt(s,90,.05,.12,"sine"),Math.random()<.1&&Tt(s,42,.06,.4,"sine"),$s=window.setTimeout(i,1e3)};i()}function df(){pn(),!(!xe||!We||xe.state!=="running")&&(Tt(We,196,.11,.42,"sawtooth"),Tt(We,294,.07,.32,"triangle"),It(We,.14,.07,180,2200))}function Zs(){pn(),!(!xe||!We||xe.state!=="running")&&Tt(We,740,.045,.035,"square")}function ff(n,e,t){Oo={x:n,y:e},Ru=Ii(1.35-t/68,.28,1.25)}function Ii(n,e,t){return Math.max(e,Math.min(t,n))}function pf(n,e){const i=1/(1+Math.hypot(n-Oo.x,e-Oo.y)*.09);return Ii(i*Ru,.05,1.3)}function Bl(n,e,t,i,s){if(!xe)return null;const r=xe.createGain(),a=xe.currentTime;return r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(Math.max(.001,e),a+t),r.gain.setValueAtTime(Math.max(.001,e*.7),a+t+i),r.gain.exponentialRampToValueAtTime(1e-4,a+t+i+s),r.connect(n),r}function It(n,e,t,i,s){if(!xe||!mi)return;const r=xe.createBufferSource();r.buffer=mi;const a=xe.createBiquadFilter();a.type="highpass",a.frequency.value=i;const o=xe.createBiquadFilter();o.type="lowpass",o.frequency.value=s;const l=Bl(n,e,.005,t*.25,t);l&&(r.connect(a),a.connect(o),o.connect(l),r.start(),r.stop(xe.currentTime+t+.05))}function Tt(n,e,t,i,s="sine"){if(!xe)return;const r=xe.createOscillator();r.type=s,r.frequency.setValueAtTime(e,xe.currentTime);const a=Bl(n,t,.008,i*.2,i);a&&(r.connect(a),r.start(),r.stop(xe.currentTime+i+.02))}function qc(n,e,t,i,s){if(!xe)return;const r=xe.createOscillator();r.type="sawtooth",r.frequency.setValueAtTime(e,xe.currentTime),r.frequency.exponentialRampToValueAtTime(Math.max(40,t),xe.currentTime+s);const a=xe.createBiquadFilter();a.type="bandpass",a.frequency.value=900,a.Q.value=4;const o=Bl(n,i,.02,s*.5,s*.4);o&&(r.connect(a),a.connect(o),r.start(),r.stop(xe.currentTime+s+.05))}function mf(n){if(pn(),!(!xe||!We||xe.state!=="running"))for(const e of n){const t=Au[e.weapon],i=pf(e.x,e.y);gf(t,i,e),e.weapon}}function gf(n,e,t){if(!We)return;const i=n?.id??t.weapon;if(t.ping&&Tt(We,3100,.18*e,.28,"sine"),t.bolt&&(window.setTimeout(()=>It(We,.12*e,.05,180,900),280),window.setTimeout(()=>It(We,.1*e,.04,220,1100),460)),i==="mg42"){It(We,.22*e,.028,900,5200);return}if(i==="m1919"||i==="bar"){It(We,.26*e,.055,350,2800),Tt(We,140,.08*e,.05,"triangle");return}if(i==="thompson"||i==="mp40"){It(We,.2*e,.04,500,3400);return}if(i==="garand"||i==="g43"||i==="carbine"){It(We,.32*e,.07,280,2400),Tt(We,i==="carbine"?180:130,.1*e,.06,"triangle");return}if(i==="kar98"){It(We,.38*e,.09,250,2200),Tt(We,110,.14*e,.08,"sine");return}if(i==="flak88"||t.weapon==="flak88"){It(We,.55*e,.04,1200,7e3),Tt(We,90,.28*e,.22,"sine");return}if(i==="naval"){Tt(We,48,.4*e,.7,"sine"),It(We,.35*e,.45,40,280);return}if(n?.cannon==="75"||i==="gun75"||i==="sherman75"){Tt(We,70,.34*e,.35,"sine"),It(We,.3*e,.18,80,600);return}if(n?.cannon==="50"){Tt(We,95,.26*e,.2,"triangle"),It(We,.28*e,.1,200,1400);return}if(t.mortar||n?.mortar){Tt(We,80,.3*e,.18,"sine"),window.setTimeout(()=>qc(We,420,1700,.12*e,1.1),180),window.setTimeout(()=>{Tt(We,60,.36*e,.4,"sine"),It(We,.28*e,.25,60,400)},1400);return}if(t.scream||n?.scream){qc(We,220,1900,.16*e,1.15),window.setTimeout(()=>{Tt(We,55,.3*e,.35,"sine"),It(We,.22*e,.2,70,500)},1200);return}if(i==="bazooka"){It(We,.4*e,.12,100,800),Tt(We,70,.2*e,.2,"sine");return}It(We,.25*e,.06,300,2500)}function vf(){if(!xe||!Ln||!Fn||!mi)return;const n=xe.createBufferSource();n.buffer=mi,n.loop=!0;const e=xe.createBiquadFilter();e.type="lowpass",e.frequency.value=520;const t=xe.createGain();t.gain.value=.18,n.connect(e),e.connect(t),t.connect(hn??Ln),n.start();const i=xe.createBufferSource();i.buffer=mi,i.loop=!0;const s=xe.createBiquadFilter();s.type="bandpass",s.frequency.value=340,s.Q.value=.6;const r=xe.createGain();r.gain.value=.05,i.connect(s),s.connect(r),r.connect(hn??Ln),i.start();const a=xe.createOscillator();a.type="sine",a.frequency.value=55;const o=xe.createGain();o.gain.value=.015,a.connect(o),o.connect(Fn),a.start();const l=()=>{if(!xe||!Ln)return;ha=window.setTimeout(l,400);const c=xe.currentTime,h=hn??Ln;hn&&hn.gain.value<.08||c>Hc&&(Hc=c+7+Math.random()*9,Tt(h,1500+Math.random()*600,.05,.35,"sine"),Tt(h,1800+Math.random()*400,.03,.22,"sine")),hn&&hn.gain.value<.08||c>Vc&&(Vc=c+5+Math.random()*6,Tt(h,52,.06,.45,"sine"),It(h,.04,.2,40,240))};l()}function Xc(n,e,t=1,i=!0){pn();const s=window.speechSynthesis;if(!s){e?.();return}i&&s.cancel();const r=new SpeechSynthesisUtterance(n);r.lang="en-US",r.rate=.94,r.pitch=.84,r.volume=Math.max(0,Math.min(1,t));const a=s.getVoices().find(o=>/en(-|_)US/i.test(o.lang)&&/male|david|alex/i.test(o.name))??s.getVoices().find(o=>/en/i.test(o.lang));a&&(r.voice=a),r.onend=()=>e?.(),r.onerror=()=>e?.(),s.speak(r)}function Tr(n){pn(),Ol.push(n),Lu()}async function Lu(){if(ja)return;const n=Ol.shift();if(!n||!xe||!Qn)return;ja=!0,$c();const e=n.clip?await xf(n.clip):null;e&&xe.state==="running"?await _f(e):(yf(n),await Yc(Math.min(4200,900+n.text.length*45))),$c(),await Yc(180),ja=!1,Lu()}const Cs=new Map;async function xf(n){if(!xe)return null;if(Cs.has(n))return Cs.get(n)??null;try{const e=await fetch(`/audio/v/us_steady/calm/${n}.m4a`);if(!e.ok)return Cs.set(n,null),null;const t=await e.arrayBuffer(),i=await xe.decodeAudioData(t.slice(0));return Cs.set(n,i),i}catch{return Cs.set(n,null),null}}function _f(n){return new Promise(e=>{if(!xe||!Qn){e();return}const t=xe.createBufferSource();t.buffer=n;const i=xe.createBiquadFilter();i.type="bandpass",i.frequency.value=1400,i.Q.value=.7;const s=xe.createBiquadFilter();s.type="highpass",s.frequency.value=280;const r=xe.createGain();r.gain.value=.9,t.connect(s),s.connect(i),i.connect(r),r.connect(Qn),t.onended=()=>e(),t.start()})}function $c(){Qn&&It(Qn,.2,.03,800,3200)}function yf(n){const e=window.speechSynthesis;if(!(!e||!n.say&&!n.text))try{const t=new SpeechSynthesisUtterance(n.say||n.text);t.lang="en-US",t.pitch=n.pitch,t.rate=n.rate;const i=e.getVoices(),s=i.find(r=>/en[-_]US/i.test(r.lang))??i.find(r=>r.lang.toLowerCase().startsWith("en"));s&&(t.voice=s),e.speak(t)}catch{}}function Yc(n){return new Promise(e=>window.setTimeout(e,n))}function Mf(){try{window.speechSynthesis?.pause()}catch{}xe&&xe.state==="running"&&xe.suspend()}function wf(){xe&&xe.state==="suspended"&&xe.resume();try{window.speechSynthesis?.resume()}catch{}}function bf(){ha&&window.clearTimeout(ha),ha=0,$s&&window.clearTimeout($s),$s=0,Ol.length=0;try{window.speechSynthesis?.cancel()}catch{}try{xa?.stop()}catch{}xa=null,xe&&xe.state==="running"&&xe.suspend()}const Sf="af-boot-seen";function Nu(){try{localStorage.setItem(Sf,"1")}catch{}}const nn={bear:.7,ortega:3.6,patch:8,droneDone:14};function Ef(n,e){return n<nn.bear?"loading":n<nn.ortega?"bear":n<nn.patch?"ortega":n<nn.droneDone||!e?"patch":"title"}function Tf(n){const e=window.AudioContext||window.webkitAudioContext,t=new e;t.resume();const i=t.createGain();i.gain.value=.85,i.connect(t.destination);const s=t.createGain(),r=t.createGain();s.gain.value=.28,r.gain.value=1e-4;const a=t.createAnalyser(),o=t.createAnalyser();a.fftSize=1024,o.fftSize=1024;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.value=1500,l.Q.value=.65,s.connect(l),l.connect(a),a.connect(i),r.connect(o),o.connect(i);const c=t.sampleRate*2,h=t.createBuffer(1,c,t.sampleRate),u=h.getChannelData(0);for(let T=0;T<c;T++)u[T]=Math.random()*2-1;const d=(T,P,D,L=400,G=2800)=>{const q=t.createBufferSource();q.buffer=h;const H=t.createBiquadFilter();H.type="highpass",H.frequency.value=L;const se=t.createBiquadFilter();se.type="lowpass",se.frequency.value=G;const X=t.createGain();X.gain.setValueAtTime(1e-4,T),X.gain.exponentialRampToValueAtTime(Math.max(.01,D),T+.008),X.gain.exponentialRampToValueAtTime(1e-4,T+P),q.connect(H),H.connect(se),se.connect(X),X.connect(s),q.start(T),q.stop(T+P+.02)},f=(T,P,D)=>{const L=t.createOscillator();L.type="sawtooth",L.frequency.setValueAtTime(P,T);const G=t.createBiquadFilter();G.type="bandpass",G.frequency.value=900,G.Q.value=4;const q=t.createGain();q.gain.setValueAtTime(1e-4,T),q.gain.exponentialRampToValueAtTime(.07,T+.02),q.gain.exponentialRampToValueAtTime(1e-4,T+D),L.connect(G),G.connect(q),q.connect(s),L.start(T),L.stop(T+D+.02)},m=t.currentTime,y=Math.max(0,nn.patch-n),g=Math.max(.35,nn.droneDone-n);if(y>.05){const T=Math.min(8,Math.ceil(y));for(let P=0;P<T;P++){const D=m+.12+P*.85;d(D,.035,.45,900,3200),d(D+.08,.22,.06,500,2400),f(D+.12,110+P%4*18,.18),f(D+.32,140+P%3*22,.14)}s.gain.setValueAtTime(.3,m),s.gain.setValueAtTime(.3,m+y),s.gain.linearRampToValueAtTime(1e-4,m+g)}else s.gain.setValueAtTime(1e-4,m);const p=(T,P,D)=>{const L=t.createOscillator();L.type=P,L.frequency.value=T;const G=t.createGain();return G.gain.value=D,L.connect(G),G.connect(r),L.start(),L},_=[p(38,"sine",.5),p(57,"sine",.18),p(91,"triangle",.05)],w=t.createOscillator();w.type="sine",w.frequency.value=220;const M=t.createGain();M.gain.value=1e-4;const R=t.createBiquadFilter();R.type="bandpass",R.frequency.value=240,R.Q.value=8,w.connect(R),R.connect(M),M.connect(r),w.start();const A=window.setInterval(()=>{const T=t.currentTime;M.gain.cancelScheduledValues(T),M.gain.setValueAtTime(1e-4,T),M.gain.exponentialRampToValueAtTime(.04,T+.05),M.gain.exponentialRampToValueAtTime(1e-4,T+2.4)},3400),v=Math.max(0,nn.patch-n);if(n<nn.patch)r.gain.setValueAtTime(1e-4,m),r.gain.setValueAtTime(1e-4,m+v),r.gain.exponentialRampToValueAtTime(.22,m+g);else{const T=nn.droneDone-nn.patch,P=Math.min(1,(n-nn.patch)/T),D=1e-4*Math.pow(2200,P);r.gain.setValueAtTime(D,m),r.gain.exponentialRampToValueAtTime(.22,m+g)}const C=["Blue five, grid four two, one six. Say again.","Net, two six. You are broken. Wait.","Contact east of the draw. Out.","Six six, acknowledge. Over."].flatMap((T,P)=>{const D=.5+P*1.7;return D<n||D>=nn.patch?[]:[window.setTimeout(()=>{try{const L=new SpeechSynthesisUtterance(T);L.lang="en-US",L.rate=.86+P%3*.08,L.pitch=.7+P%4*.12,L.volume=.35,window.speechSynthesis?.speak(L)}catch{}},(D-n)*1e3)]}),S=T=>{const P=new Uint8Array(T.fftSize);T.getByteTimeDomainData(P);let D=0;for(const L of P)D=Math.max(D,Math.abs(L-128));return D/128};return{radio:()=>S(a),bed:()=>S(o),confirm:()=>{const T=t.currentTime,P=t.createOscillator();P.type="sine",P.frequency.value=520;const D=t.createGain();D.gain.setValueAtTime(1e-4,T),D.gain.exponentialRampToValueAtTime(.05,T+.02),D.gain.exponentialRampToValueAtTime(1e-4,T+.18),P.connect(D),D.connect(i),P.start(T),P.stop(T+.2)},toStart:()=>{const T=t.currentTime;s.gain.cancelScheduledValues(T),s.gain.setValueAtTime(1e-4,T),r.gain.cancelScheduledValues(T),r.gain.setValueAtTime(Math.max(1e-4,r.gain.value),T),r.gain.exponentialRampToValueAtTime(.16,T+.4);for(const P of C)window.clearTimeout(P);try{window.speechSynthesis?.cancel()}catch{}},stop:()=>{window.clearInterval(A);for(const P of C)window.clearTimeout(P);try{window.speechSynthesis?.cancel()}catch{}const T=t.currentTime;i.gain.cancelScheduledValues(T),i.gain.setValueAtTime(Math.max(1e-4,i.gain.value),T),i.gain.linearRampToValueAtTime(1e-4,T+.35);for(const P of _)P.stop(T+.4);w.stop(T+.4),window.setTimeout(()=>t.close().catch(()=>{}),500)}}}function Af(n,e,t){n.fillStyle="#6e1c22",n.fillRect(e*.28,t*.12,e*.44,t*.5),n.fillStyle="#1a1814",n.beginPath(),n.ellipse(e/2,t*.36,e*.08,t*.12,0,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(e*.44,t*.26,e*.035,0,Math.PI*2),n.arc(e*.56,t*.26,e*.035,0,Math.PI*2),n.fill()}function Rf(n,e,t){n.fillStyle="#070605",n.fillRect(0,0,e,t);const i=Math.max(28,Math.floor(e*.072));n.fillStyle="#d7cbb6",n.textAlign="center",n.textBaseline="middle",n.font=`700 ${i}px Impact, "Arial Narrow", sans-serif`;const s=t*.38,r=va.gameTitle.split(" "),a=i*.18,o=r.map(u=>n.measureText(u).width),l=o.reduce((u,d)=>u+d,0)+a;let c=(e-l)/2;for(let u=0;u<r.length;u++)n.textAlign="left",n.fillText(r[u],c,s),c+=o[u]+a;n.globalCompositeOperation="destination-out";const h=Math.max(3,i*.045);for(const u of[-.22,0,.22])n.fillRect(0,s+u*i-h/2,e,h);n.globalCompositeOperation="source-over"}function Cf(n,e){const t=n.canvas.width,i=n.canvas.height;n.clearRect(0,0,t,i),n.fillStyle="#14110e",n.fillRect(0,0,t,i);const s=t/2,r=i/2-10;n.save(),n.translate(s,r),n.strokeStyle="#8c7344",n.lineWidth=10,n.beginPath(),n.ellipse(0,0,210,130,0,0,Math.PI*2),n.stroke(),n.strokeStyle="rgba(215,199,162,0.35)",n.setLineDash([3,5]),n.lineWidth=2,n.beginPath(),n.ellipse(0,0,196,116,0,0,Math.PI*2),n.stroke(),n.setLineDash([]);const a=-160+Math.min(1,e/.45)*120,o=e>.55?Math.min(.3,e-.55)*80:0;n.fillStyle="#6b2424",n.beginPath(),n.ellipse(a-o,10,42,28,-.2,0,Math.PI*2),n.fill(),n.beginPath(),n.arc(a+30-o,-4,16,0,Math.PI*2),n.fill();const l=e>.48?Math.min(1,(e-.48)/.2):0;n.strokeStyle="#c2b48a",n.lineWidth=2;for(let c=0;c<9;c++){const h=-.8+c*.18;n.beginPath(),n.moveTo(70,8),n.lineTo(70+Math.cos(h)*(18+l*36),8+Math.sin(h)*(10+l*28)),n.stroke()}n.fillStyle="#d8c49a",n.beginPath(),n.ellipse(78,16,28,16,.2,0,Math.PI*2),n.fill(),e>.62&&(n.fillStyle="#1a120e",n.beginPath(),n.arc(a+40-o,-6,4+(e>.7?3:0),0,Math.PI*2),n.fill()),n.restore()}function Pf(n){const e=document.createElement("div");e.className="boot",e.dataset.phase="loading",e.innerHTML='<canvas class="boot-stage"></canvas><p class="boot-loading">Loading</p><button type="button" class="boot-start" hidden>START</button>',n.appendChild(e);const t=e.querySelector("canvas"),i=e.querySelector(".boot-start"),s=e.querySelector(".boot-loading"),r=t.getContext("2d");(()=>{t.width=Math.min(1100,Math.floor(window.innerWidth*devicePixelRatio)),t.height=Math.min(700,Math.floor(window.innerHeight*devicePixelRatio))})();const o=new Image;o.src=ko(va.tgsicArt);const l=[ko(va.tgsicArt),"/textures/wood_diff.jpg","/textures/cc0/coast_sand_01_diff.jpg","/textures/cc0/grass_ground_diff.jpg"];let c=l.length,h=!1;const u=()=>{c-=1,c<=0&&(h=!0)};for(const w of l){const M=new Image;M.onload=M.onerror=u,M.src=w}const d={phase:"loading",radio:0,bed:0,confirm:!1};window.__boot=d;let f=null;const m=performance.now();let y=!1;const g=w=>{e.dataset.phase=w,d.phase=w},p=()=>{if(f)return;const w=(performance.now()-m)/1e3;try{f=Tf(w)}catch{f=null}};e.addEventListener("pointerdown",w=>{w.target.closest(".boot-start")||p()});const _=(w,M,R,A)=>{R<=0||(r.globalAlpha=R,r.fillStyle=A,r.textAlign="center",r.font=`${Math.floor(t.width*.038)}px Palatino, Georgia, serif`,r.fillText(w,t.width/2,M),r.globalAlpha=1)};return new Promise(w=>{const M=()=>{pn(),f?.confirm(),d.confirm=!0,f?.stop(),e.remove(),w()};i.addEventListener("click",()=>M());const R=A=>{if(!e.isConnected)return;f&&(d.radio=Math.max(d.radio,f.radio()),d.bed=Math.max(d.bed,f.bed()));const v=(A-m)/1e3,x=Ef(v,h);if(g(x),r.setTransform(1,0,0,1,0,0),r.fillStyle="#000",r.fillRect(0,0,t.width,t.height),x==="title")y||(y=!0,Nu(),f?.toStart(),i.hidden=!1,s.hidden=!0,e.classList.add("title")),Rf(r,t.width,t.height);else if(x==="patch")Cf(r,Math.min(1,(v-nn.patch)/4));else if(x==="bear"||x==="ortega"){const C=Math.min(1,(v-nn.bear)/1.2);r.globalAlpha=C;const S=t.width*.42,T=S*.62,P=(t.width-S)/2,D=t.height*.16;if(o.complete&&o.naturalWidth>8?r.drawImage(o,P,D,S,T):Af(r,t.width,t.height),r.globalAlpha=1,_("Brought to you by TGSIC",t.height*.68,C,"#e6d7c3"),x==="ortega"){const L=Math.min(1,(v-nn.ortega)/2.2);_("Ortega & Co",t.height*.78,L,"#c5c9ce")}}requestAnimationFrame(R)};requestAnimationFrame(R)})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="187",Lf=0,Zc=1,Nf=2,Ks=1,If=2,Ws=3,Oi=0,on=1,Nt=2,un=0,Js=1,ya=2,Kc=3,Jc=4,Iu=5,ui=100,Df=101,Uf=102,Ff=103,kf=104,zo=200,Of=201,Bf=202,zf=203,Du=204,Uu=205,Fu=206,Gf=207,ku=208,Hf=209,Vf=210,Wf=211,qf=212,Xf=213,$f=214,Go=0,Ho=1,Vo=2,sr=3,Wo=4,qo=5,Xo=6,$o=7,Ou=0,Yf=1,Zf=2,Jn=0,Gl=1,Hl=2,Vl=3,yr=4,Wl=5,ql=6,Xl=7,Bu=300,_s=301,rr=302,Qa=303,eo=304,gi=1e3,En=1001,Yo=1002,Dt=1003,Kf=1004,Ar=1005,Ut=1006,to=1007,Yn=1008,fn=1009,zu=1010,Gu=1011,ar=1012,$l=1013,On=1014,an=1015,Ft=1016,Yl=1017,Zl=1018,Bi=1020,Hu=35902,Vu=35899,Wu=1021,qu=1022,Dn=1023,vi=1026,Zn=1027,Fa=1028,Kl=1029,zi=1030,Jl=1031,jl=1033,ua=33776,da=33777,fa=33778,pa=33779,Zo=35840,Ko=35841,Jo=35842,jo=35843,Qo=36196,el=37492,tl=37496,nl=37488,il=37489,Ma=37490,sl=37491,rl=37808,al=37809,ol=37810,ll=37811,cl=37812,hl=37813,ul=37814,dl=37815,fl=37816,pl=37817,ml=37818,gl=37819,vl=37820,xl=37821,_l=36492,yl=36494,Ml=36495,wl=36283,bl=36284,wa=36285,Sl=36286,Jf=3200,ba=0,jf=1,Nn="",wt="srgb",or="srgb-linear",Sa="linear",ut="srgb",no=7680,Qf=519,ep=512,tp=513,np=514,Xu=515,ip=516,sp=517,$u=518,Yu=519,Zu=35044,jc="300 es",Tn=2e3,lr=2001;function rp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function cr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ap(){const n=cr("canvas");return n.style.display="block",n}const Qc={};function Ea(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ku(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Fe(...n){n=Ku(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Ku(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ma(...n){const e=n.join(" ");e in Qc||(Qc[e]=!0,Fe(...n))}function op(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const lp={[Go]:Go,[Vo]:Xo,[Wo]:Wo,[sr]:qo,[Ho]:Ho,[Xo]:Vo,[$o]:$o,[qo]:sr};class Wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const js=Math.PI/180,hr=180/Math.PI;function yi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function Ql(n,e){return(n%e+e)%e}function cp(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function hp(n,e,t){return n!==e?(t-n)/(e-n):0}function Qs(n,e,t){return(1-t)*n+t*e}function up(n,e,t,i){return Qs(n,e,1-Math.exp(-t*i))}function dp(n,e=1){return e-Math.abs(Ql(n,e*2)-e)}function fp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function pp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mp(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gp(n,e){return n+Math.random()*(e-n)}function vp(n){return n*(.5-Math.random())}function xp(n){n!==void 0&&(eh=n);let e=eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _p(n){return n*js}function yp(n){return n*hr}function Mp(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function wp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ju(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function bp(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),f=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*h,o*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ka(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ec(n,e){if(e.constructor===Float32Array)return n;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function tc(n,e){if(e.constructor===Float32Array)return n;const t=ka(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const St={DEG2RAD:js,RAD2DEG:hr,generateUUID:yi,clamp:Je,euclideanModulo:Ql,mapLinear:cp,inverseLerp:hp,lerp:Qs,damp:up,pingpong:dp,smoothstep:fp,smootherstep:pp,randInt:mp,randFloat:gp,randFloatSpread:vp,seededRandom:xp,degToRad:_p,radToDeg:yp,isPowerOfTwo:Mp,ceilPowerOfTwo:wp,floorPowerOfTwo:Ju,setQuaternionFromProperEuler:bp,normalize:tc,denormalize:ec};class Te{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Es{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==m){let g=l*d+c*f+h*m+u*y;g<0&&(d=-d,f=-f,m=-m,y=-y,g=-g);let p=1-o;if(g<.9995){const _=Math.acos(g),w=Math.sin(_);p=Math.sin(p*_)/w,o=Math.sin(o*_)/w,l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+y*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+m*o,u=u*p+y*o;const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*f-c*d,e[t+1]=l*m+h*d+c*u-o*f,e[t+2]=c*m+h*f+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u+d*f*m;break;case"YZX":this._x=d*h*u+c*f*m,this._y=c*f*u+d*h*m,this._z=c*h*m-d*f*u,this._w=c*h*u-d*f*m;break;case"XZY":this._x=d*h*u-c*f*m,this._y=c*f*u-d*h*m,this._z=c*h*m+d*f*u,this._w=c*h*u+d*f*m;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return io.copy(this).projectOnVector(e),this.sub(io)}reflect(e){return this.sub(io.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new W,th=new Es;class He{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],y=s[0],g=s[3],p=s[6],_=s[1],w=s[4],M=s[7],R=s[2],A=s[5],v=s[8];return r[0]=a*y+o*_+l*R,r[3]=a*g+o*w+l*A,r[6]=a*p+o*M+l*v,r[1]=c*y+h*_+u*R,r[4]=c*g+h*w+u*A,r[7]=c*p+h*M+u*v,r[2]=d*y+f*_+m*R,r[5]=d*g+f*w+m*A,r[8]=d*p+f*M+m*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,m=t*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/m;return e[0]=u*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=d*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(i*l-c*t)*y,e[8]=(a*t-i*r)*y,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(so.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(so.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(so.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const so=new He,nh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ih=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){const n={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ut&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ut&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Nn?Sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[or]:{primaries:e,whitePoint:i,transfer:Sa,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wt},outputColorSpaceConfig:{drawingBufferColorSpace:wt}},[wt]:{primaries:e,whitePoint:i,transfer:ut,toXYZ:nh,fromXYZ:ih,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wt}}}),n}const tt=Sp();function jn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Zi;class Ep{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Zi===void 0&&(Zi=cr("canvas")),Zi.width=e.width,Zi.height=e.height;const s=Zi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Zi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=cr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(jn(t[i]/255)*255):t[i]=jn(t[i]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tp=0;class nc{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=yi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ro(s[a].image)):r.push(ro(s[a]))}else r=ro(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function ro(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ep.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let Ap=0;const ao=new W;class Xt extends Wi{constructor(e=Xt.DEFAULT_IMAGE,t=Xt.DEFAULT_MAPPING,i=En,s=En,r=Ut,a=Yn,o=Dn,l=fn,c=Xt.DEFAULT_ANISOTROPY,h=Nn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=yi(),this.name="",this.source=new nc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case En:e.x=e.x<0?0:1;break;case Yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case En:e.y=e.y<0?0:1;break;case Yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Xt.DEFAULT_IMAGE=null;Xt.DEFAULT_MAPPING=Bu;Xt.DEFAULT_ANISOTROPY=1;class At{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],m=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,M=(f+1)/2,R=(p+1)/2,A=(h+d)/4,v=(u+y)/4,x=(m+g)/4;return w>M&&w>R?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=A/i,r=v/i):M>R?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=A/s,r=x/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=v/r,s=x/r),this.set(i,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Rp extends Wi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new At(0,0,e,t),this.scissorTest=!1,this.viewport=new At(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Xt({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new nc(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jt extends Rp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ju extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Cp extends Xt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Dt,this.minFilter=Dt,this.wrapR=En,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class at{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,y,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,m,y,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Ki.setFromMatrixColumn(e,0).length(),r=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+m*c,t[5]=d-y*c,t[9]=-o*l,t[2]=y-d*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d+y*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-m,t[6]=y+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,m=c*h,y=c*u;t[0]=d-y*o,t[4]=-a*u,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*h,t[9]=y-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,m=o*h,y=o*u;t[0]=l*h,t[4]=m*c-f,t[8]=d*c+y,t[1]=l*u,t[5]=y*c+d,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=y-d*u,t[8]=m*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+m,t[10]=d-y*u}else if(e.order==="XZY"){const d=a*l,f=a*c,m=o*l,y=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+y,t[5]=a*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=o*h,t[10]=y*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pp,e,Lp)}lookAt(e,t,i){const s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),si.crossVectors(i,ln),si.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),si.crossVectors(i,ln)),si.normalize(),Rr.crossVectors(ln,si),s[0]=si.x,s[4]=Rr.x,s[8]=ln.x,s[1]=si.y,s[5]=Rr.y,s[9]=ln.y,s[2]=si.z,s[6]=Rr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],y=i[6],g=i[10],p=i[14],_=i[3],w=i[7],M=i[11],R=i[15],A=s[0],v=s[4],x=s[8],C=s[12],S=s[1],T=s[5],P=s[9],D=s[13],L=s[2],G=s[6],q=s[10],H=s[14],se=s[3],X=s[7],F=s[11],$=s[15];return r[0]=a*A+o*S+l*L+c*se,r[4]=a*v+o*T+l*G+c*X,r[8]=a*x+o*P+l*q+c*F,r[12]=a*C+o*D+l*H+c*$,r[1]=h*A+u*S+d*L+f*se,r[5]=h*v+u*T+d*G+f*X,r[9]=h*x+u*P+d*q+f*F,r[13]=h*C+u*D+d*H+f*$,r[2]=m*A+y*S+g*L+p*se,r[6]=m*v+y*T+g*G+p*X,r[10]=m*x+y*P+g*q+p*F,r[14]=m*C+y*D+g*H+p*$,r[3]=_*A+w*S+M*L+R*se,r[7]=_*v+w*T+M*G+R*X,r[11]=_*x+w*P+M*q+R*F,r[15]=_*C+w*D+M*H+R*$,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],y=e[7],g=e[11],p=e[15],_=l*f-c*d,w=o*f-c*u,M=o*d-l*u,R=a*f-c*h,A=a*d-l*h,v=a*u-o*h;return t*(y*_-g*w+p*M)-i*(m*_-g*R+p*A)+s*(m*w-y*R+p*v)-r*(m*M-y*A+g*v)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],y=e[13],g=e[14],p=e[15],_=t*o-i*a,w=t*l-s*a,M=t*c-r*a,R=i*l-s*o,A=i*c-r*o,v=s*c-r*l,x=h*y-u*m,C=h*g-d*m,S=h*p-f*m,T=u*g-d*y,P=u*p-f*y,D=d*p-f*g,L=_*D-w*P+M*T+R*S-A*C+v*x;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const G=1/L;return e[0]=(o*D-l*P+c*T)*G,e[1]=(s*P-i*D-r*T)*G,e[2]=(y*v-g*A+p*R)*G,e[3]=(d*A-u*v-f*R)*G,e[4]=(l*S-a*D-c*C)*G,e[5]=(t*D-s*S+r*C)*G,e[6]=(g*M-m*v-p*w)*G,e[7]=(h*v-d*M+f*w)*G,e[8]=(a*P-o*S+c*x)*G,e[9]=(i*S-t*P-r*x)*G,e[10]=(m*A-y*M+p*_)*G,e[11]=(u*M-h*A-f*_)*G,e[12]=(o*C-a*T-l*x)*G,e[13]=(t*T-i*C+s*x)*G,e[14]=(y*w-m*R-g*_)*G,e[15]=(h*R-u*w+d*_)*G,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,m=r*u,y=a*h,g=a*u,p=o*u,_=l*c,w=l*h,M=l*u,R=i.x,A=i.y,v=i.z;return s[0]=(1-(y+p))*R,s[1]=(f+M)*R,s[2]=(m-w)*R,s[3]=0,s[4]=(f-M)*A,s[5]=(1-(d+p))*A,s[6]=(g+_)*A,s[7]=0,s[8]=(m+w)*v,s[9]=(g-_)*v,s[10]=(1-(d+y))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ki.set(s[0],s[1],s[2]).length();const o=Ki.set(s[4],s[5],s[6]).length(),l=Ki.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);const c=1/a,h=1/o,u=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,t.setFromRotationMatrix(Mn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Tn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),d=(t+e)/(t-e),f=(i+s)/(i-s);let m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Tn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===lr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Tn,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),d=-(t+e)/(t-e),f=-(i+s)/(i-s);let m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Tn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===lr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ki=new W,Mn=new at,Pp=new W(0,0,0),Lp=new W(1,1,1),si=new W,Rr=new W,ln=new W,sh=new at,rh=new Es;class xi{constructor(e=0,t=0,i=0,s=xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rh.setFromEuler(this),this.setFromQuaternion(rh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xi.DEFAULT_ORDER="XYZ";class ic{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Np=0;const ah=new W,Ji=new Es,zn=new at,Cr=new W,Ps=new W,Ip=new W,Dp=new Es,oh=new W(1,0,0),lh=new W(0,1,0),ch=new W(0,0,1),hh={type:"added"},Up={type:"removed"},ji={type:"childadded",child:null},oo={type:"childremoved",child:null};class Rt extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rt.DEFAULT_UP.clone();const e=new W,t=new xi,i=new Es,s=new W(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new He}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Rt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(oh,e)}rotateY(e){return this.rotateOnAxis(lh,e)}rotateZ(e){return this.rotateOnAxis(ch,e)}translateOnAxis(e,t){return ah.copy(e).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oh,e)}translateY(e){return this.translateOnAxis(lh,e)}translateZ(e){return this.translateOnAxis(ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Cr.copy(e):Cr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ps,Cr,this.up):zn.lookAt(Cr,Ps,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(zn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hh),ji.child=e,this.dispatchEvent(ji),ji.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Up),oo.child=e,this.dispatchEvent(oo),oo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hh),ji.child=e,this.dispatchEvent(ji),ji.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,Ip),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Dp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Rt.DEFAULT_UP=new W(0,1,0);Rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class pt extends Rt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Fp={type:"move"};class lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const g=t.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Qu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function co(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Be{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=tt.workingColorSpace){if(e=Ql(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=co(a,r,e+1/3),this.g=co(a,r,e),this.b=co(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=wt){function i(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wt){const i=Qu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wt){return tt.workingToColorSpace(Kt.copy(this),e),Math.round(Je(Kt.r*255,0,255))*65536+Math.round(Je(Kt.g*255,0,255))*256+Math.round(Je(Kt.b*255,0,255))}getHexString(e=wt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Kt.copy(this),t);const i=Kt.r,s=Kt.g,r=Kt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=wt){tt.workingToColorSpace(Kt.copy(this),e);const t=Kt.r,i=Kt.g,s=Kt.b;return e!==wt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(Pr);const i=Qs(ri.h,Pr.h,t),s=Qs(ri.s,Pr.s,t),r=Qs(ri.l,Pr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Be;Be.NAMES=Qu;class sc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Be(e),this.density=t}clone(){return new sc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class rc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=i}clone(){return new rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ed extends Rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const wn=new W,Gn=new W,ho=new W,Hn=new W,Qi=new W,es=new W,uh=new W,uo=new W,fo=new W,po=new W,mo=new At,go=new At,vo=new At;class xn{constructor(e=new W,t=new W,i=new W){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),wn.subVectors(e,t),s.cross(wn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){wn.subVectors(s,t),Gn.subVectors(i,t),ho.subVectors(e,t);const a=wn.dot(wn),o=wn.dot(Gn),l=wn.dot(ho),c=Gn.dot(Gn),h=Gn.dot(ho),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hn)===null?!1:Hn.x>=0&&Hn.y>=0&&Hn.x+Hn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Hn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hn.x),l.addScaledVector(a,Hn.y),l.addScaledVector(o,Hn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return mo.setScalar(0),go.setScalar(0),vo.setScalar(0),mo.fromBufferAttribute(e,t),go.fromBufferAttribute(e,i),vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mo,r.x),a.addScaledVector(go,r.y),a.addScaledVector(vo,r.z),a}static isFrontFacing(e,t,i,s){return wn.subVectors(i,t),Gn.subVectors(e,t),wn.cross(Gn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wn.subVectors(this.c,this.b),Gn.subVectors(this.a,this.b),wn.cross(Gn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return xn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Qi.subVectors(s,i),es.subVectors(r,i),uo.subVectors(e,i);const l=Qi.dot(uo),c=es.dot(uo);if(l<=0&&c<=0)return t.copy(i);fo.subVectors(e,s);const h=Qi.dot(fo),u=es.dot(fo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(i).addScaledVector(Qi,a);po.subVectors(e,r);const f=Qi.dot(po),m=es.dot(po);if(m>=0&&f<=m)return t.copy(r);const y=f*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(es,o);const g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return uh.subVectors(r,s),o=(u-h)/(u-h+(f-m)),t.copy(s).addScaledVector(uh,o);const p=1/(g+y+d);return a=y*p,o=d*p,t.copy(i).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qi{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,bn):bn.fromBufferAttribute(r,a),bn.applyMatrix4(e.matrixWorld),this.expandByPoint(bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Lr.copy(i.boundingBox)),Lr.applyMatrix4(e.matrixWorld),this.union(Lr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bn),bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ls),Nr.subVectors(this.max,Ls),ts.subVectors(e.a,Ls),ns.subVectors(e.b,Ls),is.subVectors(e.c,Ls),ai.subVectors(ns,ts),oi.subVectors(is,ns),Ti.subVectors(ts,is);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ti.z,Ti.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ti.z,0,-Ti.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ti.y,Ti.x,0];return!xo(t,ts,ns,is,Nr)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,ts,ns,is,Nr))?!1:(Ir.crossVectors(ai,oi),t=[Ir.x,Ir.y,Ir.z],xo(t,ts,ns,is,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vn=[new W,new W,new W,new W,new W,new W,new W,new W],bn=new W,Lr=new qi,ts=new W,ns=new W,is=new W,ai=new W,oi=new W,Ti=new W,Ls=new W,Nr=new W,Ir=new W,Ai=new W;function xo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ai.fromArray(n,r);const o=s.x*Math.abs(Ai.x)+s.y*Math.abs(Ai.y)+s.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),h=i.dot(Ai);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const $n=kp();function kp(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Op(n){Math.abs(n)>65504&&Fe("DataUtils.toHalfFloat(): Value out of range."),n=Je(n,-65504,65504),$n.floatView[0]=n;const e=$n.uint32View[0],t=e>>23&511;return $n.baseTable[t]+((e&8388607)>>$n.shiftTable[t])}function Bp(n){const e=n>>10;return $n.uint32View[0]=$n.mantissaTable[$n.offsetTable[e]+(n&1023)]+$n.exponentTable[e],$n.floatView[0]}class Dr{static toHalfFloat(e){return Op(e)}static fromHalfFloat(e){return Bp(e)}}const Pt=new W,Ur=new Te;let zp=0;class sn extends Wi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zu,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?ka(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ec(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):tc(e,this.array)}}class td extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class nd extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class rt extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Gp=new qi,Ns=new W,_o=new W;class Ts{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Gp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ns.subVectors(e,this.center);const t=Ns.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ns,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_o.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ns.copy(e.center).add(_o)),this.expandByPoint(Ns.copy(e.center).sub(_o))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Hp=0;const mn=new at,yo=new Rt,ss=new W,cn=new qi,Is=new qi,Gt=new W;class Et extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=yi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rp(e)?nd:td)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new rt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){const i=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Is.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(cn.min,Is.min),cn.expandByPoint(Gt),Gt.addVectors(cn.max,Is.max),cn.expandByPoint(Gt)):(cn.expandByPoint(Is.min),cn.expandByPoint(Is.max))}cn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(ss.fromBufferAttribute(e,c),Gt.add(ss)),s=Math.max(s,i.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new sn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)o[C]=new W,l[C]=new W;const h=new W,u=new W,d=new W,f=new Te,m=new Te,y=new Te,g=new W,p=new W;function _(C,S,T){c[C]=c[S]=c[T]=1,h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,S),d.fromBufferAttribute(i,T),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,S),y.fromBufferAttribute(r,T),u.sub(h),d.sub(h),m.sub(f),y.sub(f);const P=1/(m.x*y.y-y.x*m.y);isFinite(P)&&(g.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(P),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(P),o[C].add(g),o[S].add(g),o[T].add(g),l[C].add(p),l[S].add(p),l[T].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,S=w.length;C<S;++C){const T=w[C],P=T.start,D=T.count;for(let L=P,G=P+D;L<G;L+=3)_(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const M=new W,R=new W,A=new W,v=new W;function x(C){A.fromBufferAttribute(s,C),v.copy(A);const S=o[C];M.copy(S),M.sub(A.multiplyScalar(A.dot(S))).normalize(),R.crossVectors(v,S);const P=R.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,P)}for(let C=0,S=i.count;C<S;++C)c[C]&&x(C);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,m=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)d[m++]=c[f++]}return new sn(d,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Et,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zu,this.updateRanges=[],this.version=0,this.uuid=yi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=dh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function dh(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=yi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}const en=new W;class Ta{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ka(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ta(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ec(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):tc(e,this.data.array)}}const Mo=new W,Wp=new W,qp=new He;class hi{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Mo.subVectors(i,t).cross(Wp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Mo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||qp.getNormalMatrix(e),s=this.coplanarPoint(Mo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Xp=0;class Mi extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=yi(),this.name="",this.type="Material",this.blending=Js,this.side=Oi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Du,this.blendDst=Uu,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Be().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new hi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Te().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class fi extends Mi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let rs;const Ds=new W,as=new W,os=new W,ls=new Te,Us=new Te,id=new at,Fr=new W,Fs=new W,kr=new W,fh=new Te,wo=new Te,ph=new Te;class Di extends Rt{constructor(e=new fi){if(super(),this.isSprite=!0,this.type="Sprite",rs===void 0){rs=new Et;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Vp(t,5);rs.setIndex([0,1,2,0,2,3]),rs.setAttribute("position",new Ta(i,3,0,!1)),rs.setAttribute("uv",new Ta(i,2,3,!1))}this.geometry=rs,this.material=e,this.center=new Te(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&it('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),as.setFromMatrixScale(this.matrixWorld),id.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&as.multiplyScalar(-os.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Or(Fr.set(-.5,-.5,0),os,a,as,s,r),Or(Fs.set(.5,-.5,0),os,a,as,s,r),Or(kr.set(.5,.5,0),os,a,as,s,r),fh.set(0,0),wo.set(1,0),ph.set(1,1);let o=e.ray.intersectTriangle(Fr,Fs,kr,!1,Ds);if(o===null&&(Or(Fs.set(-.5,.5,0),os,a,as,s,r),wo.set(0,1),o=e.ray.intersectTriangle(Fr,kr,Fs,!1,Ds),o===null))return;const l=e.ray.origin.distanceTo(Ds);l<e.near||l>e.far||t.push({distance:l,point:Ds.clone(),uv:xn.getInterpolation(Ds,Fr,Fs,kr,fh,wo,ph,new Te),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t}}function Or(n,e,t,i,s,r){ls.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Us.x=r*ls.x-s*ls.y,Us.y=s*ls.x+r*ls.y):Us.copy(ls),n.copy(e),n.x+=Us.x,n.y+=Us.y,n.applyMatrix4(id)}const Wn=new W,bo=new W,Br=new W,zr=new W;class ac{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bo.copy(e).add(t).multiplyScalar(.5),Br.copy(t).sub(e).normalize(),zr.copy(this.origin).sub(bo);const r=e.distanceTo(t)*.5,a=-this.direction.dot(Br),o=zr.dot(this.direction),l=-zr.dot(Br),c=zr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bo).addScaledVector(Br,d),f}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);const i=Wn.dot(this.direction),s=Wn.dot(Wn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,m=t.x-a.x,y=t.y-a.y,g=t.z-a.z,p=i.x-a.x,_=i.y-a.y,w=i.z-a.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h);let v,x,C,S,T,P,D,L,G,q,H,se;if(M>=R&&M>=A?(C=l,P=u,G=m,se=p,l>=0?(v=c,x=h,S=d,T=f,D=y,L=g,q=_,H=w):(v=h,x=c,S=f,T=d,D=g,L=y,q=w,H=_)):R>=A?(C=c,P=d,G=y,se=_,c>=0?(v=h,x=l,S=f,T=u,D=g,L=m,q=w,H=p):(v=l,x=h,S=u,T=f,D=m,L=g,q=p,H=w)):(C=h,P=f,G=g,se=w,h>=0?(v=l,x=c,S=u,T=d,D=m,L=y,q=p,H=_):(v=c,x=l,S=d,T=u,D=y,L=m,q=_,H=p)),C===0)return null;const X=v/C,F=x/C,$=1/C,ne=S-X*P,le=T-F*P,J=D-X*G,he=L-F*G,de=q-X*se,we=H-F*se,fe=de*he-we*J,Le=ne*we-le*de,nt=J*le-he*ne;if(s){if(fe<0||Le<0||nt<0)return null}else if((fe<0||Le<0||nt<0)&&(fe>0||Le>0||nt>0))return null;const Pe=fe+Le+nt;if(Pe===0)return null;const Ye=$*(fe*P+Le*G+nt*se);return(Pe>0?Ye<0:Ye>0)?null:this.at(Ye/Pe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class mt extends Mi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Ou,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const mh=new at,Ri=new ac,Gr=new Ts,gh=new W,Hr=new W,Vr=new W,Wr=new W,So=new W,qr=new W,vh=new W,Xr=new W;class oe extends Rt{constructor(e=new Et,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(So.fromBufferAttribute(u,e),a?qr.addScaledVector(So,h):qr.addScaledVector(So.sub(t),h))}t.add(qr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gr.copy(i.boundingSphere),Gr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Gr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Gr,gh)===null||Ri.origin.distanceToSquared(gh)>(e.far-e.near)**2))&&(mh.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(mh),!(i.boundingBox!==null&&Ri.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){const g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,R=w;M<R;M+=3){const A=o.getX(M),v=o.getX(M+1),x=o.getX(M+2);s=$r(this,p,e,i,c,h,u,A,v,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){const _=o.getX(g),w=o.getX(g+1),M=o.getX(g+2);s=$r(this,a,e,i,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=d.length;m<y;m++){const g=d[m],p=a[g.materialIndex],_=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let M=_,R=w;M<R;M+=3){const A=M,v=M+1,x=M+2;s=$r(this,p,e,i,c,h,u,A,v,x),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=m,p=y;g<p;g+=3){const _=g,w=g+1,M=g+2;s=$r(this,a,e,i,c,h,u,_,w,M),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function $p(n,e,t,i,s,r,a,o){let l;if(e.side===on?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Oi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Xr);return c<t.near||c>t.far?null:{distance:c,point:Xr.clone(),object:n}}function $r(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,Hr),n.getVertexPosition(l,Vr),n.getVertexPosition(c,Wr);const h=$p(n,e,t,i,Hr,Vr,Wr,vh);if(h){const u=new W;xn.getBarycoord(vh,Hr,Vr,Wr,u),s&&(h.uv=xn.getInterpolatedAttribute(s,o,l,c,u,new Te)),r&&(h.uv1=xn.getInterpolatedAttribute(r,o,l,c,u,new Te)),a&&(h.normal=xn.getInterpolatedAttribute(a,o,l,c,u,new W),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new W,materialIndex:0};xn.getNormal(Hr,Vr,Wr,d.normal),h.face=d,h.barycoord=u}return h}class ur extends Xt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Dt,h=Dt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xh extends sn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const cs=new at,_h=new at,Yr=[],yh=new qi,Yp=new at,ks=new oe,Os=new Ts;class Li extends oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),yh.copy(e.boundingBox).applyMatrix4(cs),this.boundingBox.union(yh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,cs),Os.copy(e.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(Os)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Os.copy(this.boundingSphere),Os.applyMatrix4(i),e.ray.intersectsSphere(Os)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,cs),_h.multiplyMatrices(i,cs),ks.matrixWorld=_h,ks.raycast(e,Yr);for(let a=0,o=Yr.length;a<o;a++){const l=Yr[a];l.instanceId=r,l.object=this,t.push(l)}Yr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,Fa,an));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ci=new Ts,Zp=new Te(.5,.5),Zr=new W;class dr{constructor(e=new hi,t=new hi,i=new hi,s=new hi,r=new hi,a=new hi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],m=r[8],y=r[9],g=r[10],p=r[11],_=r[12],w=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,p-m,R-_).normalize(),s[1].setComponents(c+a,f+h,p+m,R+_).normalize(),s[2].setComponents(c+o,f+u,p+y,R+w).normalize(),s[3].setComponents(c-o,f-u,p-y,R-w).normalize(),i)s[4].setComponents(l,d,g,M).normalize(),s[5].setComponents(c-l,f-d,p-g,R-M).normalize();else if(s[4].setComponents(c-l,f-d,p-g,R-M).normalize(),t===Tn)s[5].setComponents(c+l,f+d,p+g,R+M).normalize();else if(t===lr)s[5].setComponents(l,d,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){Ci.center.set(0,0,0);const t=Zp.distanceTo(e.center);return Ci.radius=.7071067811865476+t,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Zr.x=s.normal.x>0?e.max.x:e.min.x,Zr.y=s.normal.y>0?e.max.y:e.min.y,Zr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Mh=new at;class oc{constructor(){this.coordinateSystem=Tn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];Mh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new dr),i[s].setFromProjectionMatrix(Mh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new dr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new oc().copy(this)}}class Aa extends Mi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const wh=new at,El=new ac,Kr=new Ts,Jr=new W;class Tl extends Rt{constructor(e=new Et,t=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),Kr.radius+=r,e.ray.intersectsSphere(Kr)===!1)return;wh.copy(s).invert(),El.copy(e.ray).applyMatrix4(wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=d,y=f;m<y;m++){const g=c.getX(m);Jr.fromBufferAttribute(u,g),bh(Jr,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let m=d,y=f;m<y;m++)Jr.fromBufferAttribute(u,m),bh(Jr,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function bh(n,e,t,i,s,r,a){const o=El.distanceSqToPoint(n);if(o<t){const l=new W;El.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class sd extends Xt{constructor(e=[],t=_s,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Xi extends Xt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Gi extends Xt{constructor(e,t,i=On,s,r,a,o=Dt,l=Dt,c,h=vi,u=1){if(h!==vi&&h!==Zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class rd extends Gi{constructor(e,t=On,i=_s,s,r,a=Dt,o=Dt,l,c=vi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ad extends Xt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class De extends Et{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2));function m(y,g,p,_,w,M,R,A,v,x,C){const S=M/v,T=R/x,P=M/2,D=R/2,L=A/2,G=v+1,q=x+1;let H=0,se=0;const X=new W;for(let F=0;F<q;F++){const $=F*T-D;for(let ne=0;ne<G;ne++){const le=ne*S-P;X[y]=le*_,X[g]=$*w,X[p]=L,c.push(X.x,X.y,X.z),X[y]=0,X[g]=0,X[p]=A>0?1:-1,h.push(X.x,X.y,X.z),u.push(ne/v),u.push(1-F/x),H+=1}}for(let F=0;F<x;F++)for(let $=0;$<v;$++){const ne=d+$+G*F,le=d+$+G*(F+1),J=d+($+1)+G*(F+1),he=d+($+1)+G*F;l.push(ne,le,he),l.push(le,J,he),se+=6}o.addGroup(f,se,C),f+=se,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new De(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fr extends Et{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,m=i*2+r,y=s+1,g=new W,p=new W;for(let _=0;_<=m;_++){let w=0,M=0,R=0,A=0;if(_<=i){const C=_/i,S=C*Math.PI/2;M=-h-e*Math.cos(S),R=e*Math.sin(S),A=-e*Math.cos(S),w=C*u}else if(_<=i+r){const C=(_-i)/r;M=-h+C*t,R=e,A=0,w=u+C*d}else{const C=(_-i-r)/i,S=C*Math.PI/2;M=h+e*Math.sin(S),R=e*Math.cos(S),A=e*Math.sin(S),w=u+d+C*u}const v=Math.max(0,Math.min(1,w/f));let x=0;_===0?x=.5/s:_===m&&(x=-.5/s);for(let C=0;C<=s;C++){const S=C/s,T=S*Math.PI*2,P=Math.sin(T),D=Math.cos(T);p.x=-R*D,p.y=M,p.z=R*P,o.push(p.x,p.y,p.z),g.set(-R*D,A,R*P),g.normalize(),l.push(g.x,g.y,g.z),c.push(S+x,v)}if(_>0){const C=(_-1)*y;for(let S=0;S<s;S++){const T=C+S,P=C+S+1,D=_*y+S,L=_*y+S+1;a.push(T,P,D),a.push(P,L,D)}}}this.setIndex(a),this.setAttribute("position",new rt(o,3)),this.setAttribute("normal",new rt(l,3)),this.setAttribute("uv",new rt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fr(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class $i extends Et{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new W,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new rt(a,3)),this.setAttribute("normal",new rt(o,3)),this.setAttribute("uv",new rt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $i(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Lt extends Et{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const y=[],g=i/2;let p=0;_(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new rt(u,3)),this.setAttribute("normal",new rt(d,3)),this.setAttribute("uv",new rt(f,2));function _(){const M=new W,R=new W;let A=0;const v=(t-e)/i;for(let x=0;x<=r;x++){const C=[],S=x/r,T=S*(t-e)+e;for(let P=0;P<=s;P++){const D=P/s,L=D*l+o,G=Math.sin(L),q=Math.cos(L);R.x=T*G,R.y=-S*i+g,R.z=T*q,u.push(R.x,R.y,R.z),M.set(G,v,q).normalize(),d.push(M.x,M.y,M.z),f.push(D,1-S),C.push(m++)}y.push(C)}for(let x=0;x<s;x++)for(let C=0;C<r;C++){const S=y[C][x],T=y[C+1][x],P=y[C+1][x+1],D=y[C][x+1];(e>0||C!==0)&&(h.push(S,T,D),A+=3),(t>0||C!==r-1)&&(h.push(T,P,D),A+=3)}c.addGroup(p,A,0),p+=A}function w(M){const R=m,A=new Te,v=new W;let x=0;const C=M===!0?e:t,S=M===!0?1:-1;for(let P=1;P<=s;P++)u.push(0,g*S,0),d.push(0,S,0),f.push(.5,.5),m++;const T=m;for(let P=0;P<=s;P++){const L=P/s*l+o,G=Math.cos(L),q=Math.sin(L);v.x=C*q,v.y=g*S,v.z=C*G,u.push(v.x,v.y,v.z),d.push(0,S,0),A.x=G*.5+.5,A.y=q*.5*S+.5,f.push(A.x,A.y),m++}for(let P=0;P<s;P++){const D=R+P,L=T+P;M===!0?h.push(L,L+1,D):h.push(L+1,L,D),x+=3}c.addGroup(p,x,M===!0?1:2),p+=x}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Oa extends Lt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Oa(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class lc extends Et{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new rt(r,3)),this.setAttribute("normal",new rt(r.slice(),3)),this.setAttribute("uv",new rt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){const w=new W,M=new W,R=new W;for(let A=0;A<t.length;A+=3)f(t[A+0],w),f(t[A+1],M),f(t[A+2],R),l(w,M,R,_)}function l(_,w,M,R){const A=R+1,v=[];for(let x=0;x<=A;x++){v[x]=[];const C=_.clone().lerp(M,x/A),S=w.clone().lerp(M,x/A),T=A-x;for(let P=0;P<=T;P++)P===0&&x===A?v[x][P]=C:v[x][P]=C.clone().lerp(S,P/T)}for(let x=0;x<A;x++)for(let C=0;C<2*(A-x)-1;C++){const S=Math.floor(C/2);C%2===0?(d(v[x][S+1]),d(v[x+1][S]),d(v[x][S])):(d(v[x][S+1]),d(v[x+1][S+1]),d(v[x+1][S]))}}function c(_){const w=new W;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(_),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const _=new W;for(let w=0;w<r.length;w+=3){_.x=r[w+0],_.y=r[w+1],_.z=r[w+2];const M=g(_)/2/Math.PI+.5,R=p(_)/Math.PI+.5;a.push(M,1-R)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){const w=a[_+0],M=a[_+2],R=a[_+4],A=Math.max(w,M,R),v=Math.min(w,M,R);A>.9&&v<.1&&(w<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),R<.2&&(a[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,w){const M=_*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function m(){const _=new W,w=new W,M=new W,R=new W,A=new Te,v=new Te,x=new Te;for(let C=0,S=0;C<r.length;C+=9,S+=6){_.set(r[C+0],r[C+1],r[C+2]),w.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),A.set(a[S+0],a[S+1]),v.set(a[S+2],a[S+3]),x.set(a[S+4],a[S+5]),R.copy(_).add(w).add(M).divideScalar(3);const T=g(R);y(A,S+0,_,T),y(v,S+2,w,T),y(x,S+4,M,T)}}function y(_,w,M,R){R<0&&_.x===1&&(a[w]=_.x-1),M.x===0&&M.z===0&&(a[w]=R/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lc(e.vertices,e.indices,e.radius,e.detail)}}class cc extends lc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new cc(e.radius,e.detail)}}class _n extends Et{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],m=[],y=[],g=[];for(let p=0;p<h;p++){const _=p*d-a;for(let w=0;w<c;w++){const M=w*u-r;m.push(M,-_,0),y.push(0,0,1),g.push(w/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const w=_+c*p,M=_+c*(p+1),R=_+1+c*(p+1),A=_+1+c*p;f.push(w,M,A),f.push(M,R,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _n(e.width,e.height,e.widthSegments,e.heightSegments)}}class pr extends Et{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new W,m=new Te;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){const p=r+g/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),m.x=(f.x/t+1)/2,m.y=(f.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let y=0;y<s;y++){const g=y*(i+1);for(let p=0;p<i;p++){const _=p+g,w=_,M=_+i+1,R=_+i+2,A=_+1;o.push(w,M,A),o.push(M,R,A)}}this.setIndex(o),this.setAttribute("position",new rt(l,3)),this.setAttribute("normal",new rt(c,3)),this.setAttribute("uv",new rt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class qt extends Et{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new W,d=new W,f=[],m=[],y=[],g=[];for(let p=0;p<=i;p++){const _=[],w=p/i,M=a+w*o,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R);let v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let x=0;x<=t;x++){const C=x/t,S=s+C*r;u.x=-A*Math.cos(S),u.y=R,u.z=A*Math.sin(S),m.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),g.push(C+v,1-w),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){const w=h[p][_+1],M=h[p][_],R=h[p+1][_],A=h[p+1][_+1];(p!==0||a>0)&&f.push(w,M,A),(p!==i-1||l<Math.PI)&&f.push(M,R,A)}this.setIndex(f),this.setAttribute("position",new rt(m,3)),this.setAttribute("normal",new rt(y,3)),this.setAttribute("uv",new rt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ba extends Et{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const l=[],c=[],h=[],u=[],d=new W,f=new W,m=new W;for(let y=0;y<=i;y++){const g=a+y/i*o;for(let p=0;p<=s;p++){const _=p/s*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(f,d).normalize(),h.push(m.x,m.y,m.z),u.push(p/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){const p=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,w=(s+1)*(y-1)+g,M=(s+1)*y+g;l.push(p,_,M),l.push(_,w,M)}this.setIndex(l),this.setAttribute("position",new rt(c,3)),this.setAttribute("normal",new rt(h,3)),this.setAttribute("uv",new rt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function ys(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Sh(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Sh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function tn(n){const e={};for(let t=0;t<n.length;t++){const i=ys(n[t]);for(const s in i)e[s]=i[s]}return e}function Sh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Kp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function od(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const Kn={clone:ys,merge:tn};var Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ht extends Mi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ys(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Be().setHex(s.value);break;case"v2":this.uniforms[i].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new at().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ld extends Ht{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qe extends Mi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Qp extends Mi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ba,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class em extends Mi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class tm extends Mi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const er={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(Eh(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!Eh(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Eh(n){try{const e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class cd{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const nm=new cd;class Mr{constructor(e){this.manager=e!==void 0?e:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Mr.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class im extends Error{constructor(e,t){super(e),this.response=t}}class sm extends Mr{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=er.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:i,onError:s});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=qn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let y=0;const g=new ReadableStream({start(p){_();function _(){u.read().then(({done:w,value:M})=>{if(w)p.close();else{y+=M.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:y,total:f});for(let A=0,v=h.length;A<v;A++){const x=h[A];x.onProgress&&x.onProgress(R)}p.enqueue(M),_()}},w=>{p.error(w)})}}});return new Response(g)}else throw new im(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(m=>f.decode(m))}}}).then(c=>{er.add(`file:${e}`,c);const h=qn[e];delete qn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=qn[e];if(h===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const hs=new WeakMap;class rm extends Mr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=er.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=hs.get(a);u===void 0&&(u=[],hs.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=cr("img");function l(){h(),t&&t(this);const u=hs.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}hs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),er.remove(`image:${e}`);const d=hs.get(this)||[];for(let f=0;f<d.length;f++){const m=d[f];m.onError&&m.onError(u)}hs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),er.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class am extends Mr{constructor(e){super(e)}load(e,t,i,s){const r=this,a=new ur,o=new sm(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(l){let c;try{c=r.parse(l)}catch(h){s!==void 0?s(h):it(h);return}r._applyTexData(a,c),t&&t(a,c)},i,s),a}createDataTexture(e){const t=new ur;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:En,e.wrapT=t.wrapT!==void 0?t.wrapT:En,e.magFilter=t.magFilter!==void 0?t.magFilter:Ut,e.minFilter=t.minFilter!==void 0?t.minFilter:Ut,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=Yn),t.mipmapCount===1&&(e.minFilter=Ut),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}}class hd extends Mr{constructor(e){super(e)}load(e,t,i,s){const r=new Xt,a=new rm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class hc extends Rt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ud extends hc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Eo=new at,Th=new W,Ah=new W;class dd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Th.setFromMatrixPosition(e.matrixWorld),t.position.copy(Th),Ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ah),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Eo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Eo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===lr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Eo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jr=new W,Qr=new Es,An=new W;class fd extends Rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Tn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(jr,Qr,An),An.x===1&&An.y===1&&An.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jr,Qr,An.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const li=new W,Rh=new Te,Ch=new Te;class dn extends fd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){li.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(li.x,li.y).multiplyScalar(-e/li.z),li.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(li.x,li.y).multiplyScalar(-e/li.z)}getViewSize(e,t){return this.getViewBounds(e,Rh,Ch),t.subVectors(Ch,Rh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(js*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class om extends dd{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}}class uc extends hc{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new om}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class dc extends fd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class lm extends dd{constructor(){super(new dc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cm extends hc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rt.DEFAULT_UP),this.updateMatrix(),this.target=new Rt,this.shadow=new lm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const us=-90,ds=1;class Al extends Rt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(us,ds,e,t);s.layers=this.layers,this.add(s);const r=new dn(us,ds,e,t);r.layers=this.layers,this.add(r);const a=new dn(us,ds,e,t);a.layers=this.layers,this.add(a);const o=new dn(us,ds,e,t);o.layers=this.layers,this.add(o);const l=new dn(us,ds,e,t);l.layers=this.layers,this.add(l);const c=new dn(us,ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class hm extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class um{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=dm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function dm(){this._document.hidden===!1&&this.reset()}const Ph=new at;class To{constructor(e,t,i=0,s=1/0){this.ray=new ac(e,t),this.near=i,this.far=s,this.camera=null,this.layers=new ic,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):it("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ph.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ph),this}intersectObject(e,t=!0,i=[]){return Rl(e,this,i,t),i.sort(Lh),i}intersectObjects(e,t=!0,i=[]){for(let s=0,r=e.length;s<r;s++)Rl(e[s],this,i,t);return i.sort(Lh),i}}function Lh(n,e){return n.distance-e.distance}function Rl(n,e,t,i){let s=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Rl(r[a],e,t,!0)}}class fm{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Fe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nh(n,e,t,i){const s=pm(i);switch(t){case Wu:return n*e;case Fa:return n*e/s.components*s.byteLength;case Kl:return n*e/s.components*s.byteLength;case zi:return n*e*2/s.components*s.byteLength;case Jl:return n*e*2/s.components*s.byteLength;case qu:return n*e*3/s.components*s.byteLength;case Dn:return n*e*4/s.components*s.byteLength;case jl:return n*e*4/s.components*s.byteLength;case ua:case da:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fa:case pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ko:case jo:return Math.max(n,16)*Math.max(e,8)/4;case Zo:case Jo:return Math.max(n,8)*Math.max(e,8)/2;case Qo:case el:case nl:case il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:case Ma:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case al:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ol:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case cl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case hl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ul:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case pl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ml:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case gl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case vl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case xl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case _l:case yl:case Ml:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wl:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case wa:case Sl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function pm(n){switch(n){case fn:case zu:return{byteLength:1,components:1};case ar:case Gu:case Ft:return{byteLength:2,components:1};case Yl:case Zl:return{byteLength:2,components:4};case On:case $l:case an:return{byteLength:4,components:1};case Hu:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function pd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function mm(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],y=u[f];y.start<=m.start+m.count+1?m.count=Math.max(m.count,y.start+y.count-m.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const y=u[f];n.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,Em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bm=`#define PI 3.141592653589793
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
} // validated`,zm=`vec3 transformedNormal = objectNormal;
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
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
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
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,a0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,x0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E0=`#if defined( USE_POINTS_UV )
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
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,A0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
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
#endif`,N0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,B0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ng=`#ifdef USE_SKINNING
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
#endif`,ig=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sg=`#ifdef USE_SKINNING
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
#endif`,rg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform float backgroundBlurriness;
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`#include <common>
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
}`,wg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Lg=`#define LAMBERT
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
}`,Ng=`#define LAMBERT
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
}`,Ig=`#define MATCAP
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
}`,Dg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,kg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Bg=`#define STANDARD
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
}`,zg=`#define STANDARD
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
}`,Gg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Xg=`uniform vec3 color;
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
}`,$g=`uniform float rotation;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:gm,alphahash_pars_fragment:vm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:wm,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:Em,begin_vertex:Tm,beginnormal_vertex:Am,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Lm,clipping_planes_pars_fragment:Nm,clipping_planes_pars_vertex:Im,clipping_planes_vertex:Dm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:km,color_vertex:Om,common:Bm,defaultnormal_vertex:zm,displacementmap_pars_vertex:Gm,displacementmap_vertex:Hm,emissivemap_fragment:Vm,emissivemap_pars_fragment:Wm,colorspace_fragment:qm,colorspace_pars_fragment:Xm,envmap_fragment:$m,envmap_common_pars_fragment:Ym,envmap_pars_fragment:Zm,envmap_pars_vertex:Km,envmap_physical_pars_fragment:o0,envmap_vertex:Jm,fog_vertex:jm,fog_pars_vertex:Qm,fog_fragment:e0,fog_pars_fragment:t0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:r0,lights_pars_begin:a0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:v0,logdepthbuf_fragment:x0,logdepthbuf_pars_fragment:_0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:M0,map_fragment:w0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:E0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:A0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:L0,morphtarget_vertex:N0,normal_fragment_begin:I0,normal_fragment_maps:D0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:k0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:B0,clearcoat_normal_fragment_maps:z0,clearcoat_pars_fragment:G0,iridescence_pars_fragment:H0,opaque_fragment:V0,packing:W0,premultiplied_alpha_fragment:q0,project_vertex:X0,dithering_fragment:$0,dithering_pars_fragment:Y0,roughnessmap_fragment:Z0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:J0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:eg,skinbase_vertex:tg,skinning_pars_vertex:ng,skinning_vertex:ig,skinnormal_vertex:sg,specularmap_fragment:rg,specularmap_pars_fragment:ag,tonemapping_fragment:og,tonemapping_pars_fragment:lg,transmission_fragment:cg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:vg,backgroundCube_frag:xg,cube_vert:_g,cube_frag:yg,depth_vert:Mg,depth_frag:wg,distance_vert:bg,distance_frag:Sg,equirect_vert:Eg,equirect_frag:Tg,linedashed_vert:Ag,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Lg,meshlambert_frag:Ng,meshmatcap_vert:Ig,meshmatcap_frag:Dg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:kg,meshphong_frag:Og,meshphysical_vert:Bg,meshphysical_frag:zg,meshtoon_vert:Gg,meshtoon_frag:Hg,points_vert:Vg,points_frag:Wg,shadow_vert:qg,shadow_frag:Xg,sprite_vert:$g,sprite_frag:Yg},ye={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Pn={basic:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Be(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:tn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:tn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:tn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Be(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:tn([ye.points,ye.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:tn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:tn([ye.common,ye.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:tn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:tn([ye.sprite,ye.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:tn([ye.common,ye.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:tn([ye.lights,ye.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Pn.physical={uniforms:tn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const ea={r:0,b:0,g:0},Zg=new at,md=new He;md.set(-1,0,0,0,1,0,0,0,1);function Kg(n,e,t,i,s,r){const a=new Be(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(_){let w=_.isScene===!0?_.background:null;if(w&&w.isTexture){const M=_.backgroundBlurriness>0;w=e.get(w,M)}return w}function m(_){let w=!1;const M=f(_);M===null?g(a,o):M&&M.isColor&&(g(M,1),w=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(_,w){const M=f(w);M&&M.isCubeTexture?(c===void 0&&(c=new oe(new De(1,1,1),new Ht({name:"BackgroundCubeMaterial",uniforms:ys(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(w.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(md),c.material.toneMapped=tt.getTransfer(M.colorSpace)!==ut,(h!==M||u!==M.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new oe(new _n(2,2),new Ht({name:"BackgroundMaterial",uniforms:ys(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Oi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=tt.getTransfer(M.colorSpace)!==ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,d=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,w){_.getRGB(ea,od(n)),t.buffers.color.setClear(ea.r,ea.g,ea.b,w,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,w=1){a.set(_),o=w,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:m,addToRenderList:y,dispose:p}}function Jg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(T,P,D,L,G){let q=!1;const H=u(T,L,D,P);r!==H&&(r=H,c(r.object)),q=f(T,L,D,G),q&&m(T,L,D,G),G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(T,P,D,L),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function h(T){return n.deleteVertexArray(T)}function u(T,P,D,L){const G=L.wireframe===!0;let q=i[P.id];q===void 0&&(q={},i[P.id]=q);const H=T.isInstancedMesh===!0?T.id:0;let se=q[H];se===void 0&&(se={},q[H]=se);let X=se[D.id];X===void 0&&(X={},se[D.id]=X);let F=X[G];return F===void 0&&(F=d(l()),X[G]=F),F}function d(T){const P=[],D=[],L=[];for(let G=0;G<t;G++)P[G]=0,D[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:L,object:T,attributes:{},index:null}}function f(T,P,D,L){const G=r.attributes,q=P.attributes;let H=0;const se=D.getAttributes();for(const X in se)if(se[X].location>=0){const $=G[X];let ne=q[X];if(ne===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),$===void 0||$.attribute!==ne||ne&&$.data!==ne.data)return!0;H++}return r.attributesNum!==H||r.index!==L}function m(T,P,D,L){const G={},q=P.attributes;let H=0;const se=D.getAttributes();for(const X in se)if(se[X].location>=0){let $=q[X];$===void 0&&(X==="instanceMatrix"&&T.instanceMatrix&&($=T.instanceMatrix),X==="instanceColor"&&T.instanceColor&&($=T.instanceColor));const ne={};ne.attribute=$,$&&$.data&&(ne.data=$.data),G[X]=ne,H++}r.attributes=G,r.attributesNum=H,r.index=L}function y(){const T=r.newAttributes;for(let P=0,D=T.length;P<D;P++)T[P]=0}function g(T){p(T,0)}function p(T,P){const D=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;D[T]=1,L[T]===0&&(n.enableVertexAttribArray(T),L[T]=1),G[T]!==P&&(n.vertexAttribDivisor(T,P),G[T]=P)}function _(){const T=r.newAttributes,P=r.enabledAttributes;for(let D=0,L=P.length;D<L;D++)P[D]!==T[D]&&(n.disableVertexAttribArray(D),P[D]=0)}function w(T,P,D,L,G,q,H){H===!0?n.vertexAttribIPointer(T,P,D,G,q):n.vertexAttribPointer(T,P,D,L,G,q)}function M(T,P,D,L){y();const G=L.attributes,q=D.getAttributes(),H=P.defaultAttributeValues;for(const se in q){const X=q[se];if(X.location>=0){let F=G[se];if(F===void 0&&(se==="instanceMatrix"&&T.instanceMatrix&&(F=T.instanceMatrix),se==="instanceColor"&&T.instanceColor&&(F=T.instanceColor)),F!==void 0){const $=F.normalized,ne=F.itemSize,le=e.get(F);if(le===void 0)continue;const J=le.buffer,he=le.type,de=le.bytesPerElement,we=he===n.INT||he===n.UNSIGNED_INT||F.gpuType===$l;if(F.isInterleavedBufferAttribute){const fe=F.data,Le=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,nt=F.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<X.locationSize;Pe++)p(X.location+Pe,fe.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<X.locationSize;Pe++)g(X.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let Pe=0;Pe<X.locationSize;Pe++)w(X.location+Pe,ne/X.locationSize,he,$,Le*de,(nt+ne/X.locationSize*Pe)*de,we)}else{if(F.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)p(X.location+fe,F.meshPerAttribute);T.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let fe=0;fe<X.locationSize;fe++)g(X.location+fe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let fe=0;fe<X.locationSize;fe++)w(X.location+fe,ne/X.locationSize,he,$,ne*de,ne/X.locationSize*fe*de,we)}}else if(H!==void 0){const $=H[se];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(X.location,$);break;case 3:n.vertexAttrib3fv(X.location,$);break;case 4:n.vertexAttrib4fv(X.location,$);break;default:n.vertexAttrib1fv(X.location,$)}}}}_()}function R(){C();for(const T in i){const P=i[T];for(const D in P){const L=P[D];for(const G in L){const q=L[G];for(const H in q)h(q[H].object),delete q[H];delete L[G]}}delete i[T]}}function A(T){if(i[T.id]===void 0)return;const P=i[T.id];for(const D in P){const L=P[D];for(const G in L){const q=L[G];for(const H in q)h(q[H].object),delete q[H];delete L[G]}}delete i[T.id]}function v(T){for(const P in i){const D=i[P];for(const L in D){const G=D[L];if(G[T.id]===void 0)continue;const q=G[T.id];for(const H in q)h(q[H].object),delete q[H];delete G[T.id]}}}function x(T){for(const P in i){const D=i[P],L=T.isInstancedMesh===!0?T.id:0,G=D[L];if(G!==void 0){for(const q in G){const H=G[q];for(const se in H)h(H[se].object),delete H[se];delete G[q]}delete D[L],Object.keys(D).length===0&&delete i[P]}}}function C(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:x,releaseStatesOfProgram:v,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function jg(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qg(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Dn&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const x=v===Ft&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==fn&&v!==an&&!x&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:w,maxFragmentUniforms:M,maxSamples:R,samples:A}}function ev(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new hi,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const _=r?0:i,w=_*4;let M=p.clippingState||null;l.value=M,M=h(m,d,w,f);for(let R=0;R!==w;++R)M[R]=t[R];p.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,m){const y=u!==null?u.length:0;let g=null;if(y!==0){if(g=l.value,m!==!0||g===null){const p=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let w=0,M=f;w!==y;++w,M+=4)a.copy(u[w]).applyMatrix4(_,o),a.normal.toArray(g,M),g[M+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class fc extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new sd(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new Ht({name:"CubemapFromEquirect",uniforms:ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:on,blending:un});r.uniforms.tEquirect.value=t;const a=new oe(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Ut),new Al(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Ih=256,tv=3,nv=20,gd=256,vd=16,iv=3,sv=new W,rv=new Be;class mr{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Al(1,10,null),this._boxMesh=new oe(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=sv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(rv));const g=new Al(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=m,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Uh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ih,Ju(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===rr?this._setSize(e.image.length===0?Ih:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=Dh(e,!1,!1),i=Math.log2(e)-tv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Dh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===_s||e.mapping===rr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Uh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=av(),this._integrationMaterial=ov());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/vd);for(let a=0;a<=i;a++){const o=mr.lodToRoughness(a,i);if(a>i-iv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(gd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function Dh(n,e,t){return new fc(n,{minFilter:Yn,generateMipmaps:e,type:Ft,colorSpace:or,depthBuffer:t})}function wr(n,e,t){return new Ht({name:n,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:on,blending:un,depthTest:!1,depthWrite:!1})}function av(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gd}u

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
	`)}function ov(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vd}},`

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
	`)}function lv(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nv}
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
	`)}function Uh(){return wr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fh(){return wr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Qa||f===eo)if(e.has(d)){const m=e.get(d).texture;return o(m,d.mapping)}else{const m=d.image;if(m&&m.height>0){const y=new fc(m.height);return y.fromEquirectangularTexture(n,d),e.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,m=f===Qa||f===eo,y=f===_s||f===rr;if(m||y){let g=t.get(d);const p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return i===null&&(i=new mr(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{const _=d.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new mr(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Qa?d.mapping=_s:f===eo&&(d.mapping=rr),d}function l(d){let f=0;const m=6;for(let y=0;y<m;y++)d[y]!==void 0&&f++;return f===m}function c(d){const f=d.target;f.removeEventListener("dispose",c);const m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&ma("WebGLRenderer: "+i+" extension not supported."),s}}}function uv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(const g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);const y=r.get(m);y&&(e.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(m){const y=m.attributes;for(const g in y)e.update(y[g],n.ARRAY_BUFFER)}function u(m){const y=m.index,g=m.attributes.position;let p=0;if(g===void 0)return;const _=y!==null?y.array.length:g.array.length/3-1,w=g.count>=65535?nd:td,M=new w(Math.ceil(_/3)*6,1),R=M.array;if(y!==null){const v=y.array;p=y.version;for(let x=0,C=0;x<_;x+=3){const S=v[x+0],T=v[x+1],P=v[x+2];R[C++]=S,R[C++]=T,R[C++]=T,R[C++]=P,R[C++]=P,R[C++]=S}}else{p=g.version;for(let v=0,x=0;v<_;v+=3){const C=v+0,S=v+1,T=v+2;R[x++]=C,R[x++]=S,R[x++]=S,R[x++]=T,R[x++]=T,R[x++]=C}}M.version=p;const A=r.get(m);A&&e.remove(A),r.set(m,M)}function d(m){const y=r.get(m);if(y){const g=m.index;g!==null&&y.version<g.version&&u(m)}else u(m);return r.get(m)}function f(){for(const m in s){const y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function dv(n,e,t){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),t.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),t.update(d,i,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let g=0;g<f;g++)y+=d[g];t.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function fv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function pv(n,e,t){const i=new WeakMap,s=new At;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var f=S;d!==void 0&&d.texture.dispose();const m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;m===!0&&(M=1),y===!0&&(M=2),g===!0&&(M=3);let R=o.attributes.position.count*M,A=1;R>e.maxTextureSize&&(A=Math.ceil(R/e.maxTextureSize),R=e.maxTextureSize);const v=new Float32Array(R*A*4*u),x=new ju(v,R,A,u);x.type=an,x.needsUpdate=!0;const C=M*4;for(let T=0;T<u;T++){const P=p[T],D=_[T],L=w[T],G=R*A*4*T;for(let q=0;q<P.count;q++){const H=q*C;m===!0&&(s.fromBufferAttribute(P,q),v[G+H+0]=s.x,v[G+H+1]=s.y,v[G+H+2]=s.z,v[G+H+3]=0),y===!0&&(s.fromBufferAttribute(D,q),v[G+H+4]=s.x,v[G+H+5]=s.y,v[G+H+6]=s.z,v[G+H+7]=0),g===!0&&(s.fromBufferAttribute(L,q),v[G+H+8]=s.x,v[G+H+9]=s.y,v[G+H+10]=s.z,v[G+H+11]=L.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new Te(R,A)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function mv(n,e,t,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const gv={[Gl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Vl]:"CINEON_TONE_MAPPING",[yr]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function vv(n,e,t,i,s,r){const a=new jt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new Et;h.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new rt([0,2,0,0,2,0],2));const u=new ld({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new oe(h,u),f=new dc(-1,1,1,-1,0,1);let m=null,y=null,g=!1,p,_=null,w=[],M=!1;this.setSize=function(R,A){a.setSize(R,A),o!==null&&o.setSize(R,A),l!==null&&l.setSize(R,A);for(let v=0;v<w.length;v++){const x=w[v];x.setSize&&x.setSize(R,A)}},this.setEffects=function(R){w=R,M=w.length>0&&w[0].isRenderPass===!0;const A=a.width,v=a.height;w.length>0&&o===null&&(o=new jt(A,v,{type:Ft,depthBuffer:!1,stencilBuffer:!1}),l=new jt(A,v,{type:Ft,depthBuffer:!1,stencilBuffer:!1}));const x=s===!0&&w.some(C=>C.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new Gi(A,v),r===!0&&(c.format=Zn,c.type=Bi)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let C=0;C<w.length;C++){const S=w[C];S.setSize&&S.setSize(A,v),x&&S.needsDepthTexture===!0&&S.setDepthTexture&&S.setDepthTexture(c)}},this.begin=function(R,A){if(g||R.toneMapping===Jn&&w.length===0)return!1;if(_=A,A!==null){const v=A.width,x=A.height;(a.width!==v||a.height!==x)&&this.setSize(v,x)}return M===!1&&R.setRenderTarget(a),p=R.toneMapping,R.toneMapping=Jn,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=p,g=!0;let v=a,x=o;for(let C=0;C<w.length;C++){const S=w[C];S.enabled!==!1&&(S.render(R,x,v,A),S.needsSwap!==!1&&(v=x,x=x===o?l:o))}if(m!==R.outputColorSpace||y!==R.toneMapping){m=R.outputColorSpace,y=R.toneMapping,u.defines={},tt.getTransfer(m)===ut&&(u.defines.SRGB_TRANSFER="");const C=gv[y];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(_),R.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const xd=new Xt,_d=new Gi(1,1),yd=new rd(1),Md=new ju,wd=new Cp,bd=new sd,kh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),Gh=new Float32Array(4);function As(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=kh[s];if(r===void 0&&(r=new Float32Array(s),kh[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function kt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ot(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function za(n,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function _v(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2fv(this.addr,e),Ot(t,e)}}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kt(t,e))return;n.uniform3fv(this.addr,e),Ot(t,e)}}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4fv(this.addr,e),Ot(t,e)}}function wv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Gh.set(i),n.uniformMatrix2fv(this.addr,!1,Gh),Ot(t,i)}}function bv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;zh.set(i),n.uniformMatrix3fv(this.addr,!1,zh),Ot(t,i)}}function Sv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(kt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(kt(t,i))return;Bh.set(i),n.uniformMatrix4fv(this.addr,!1,Bh),Ot(t,i)}}function Ev(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2iv(this.addr,e),Ot(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3iv(this.addr,e),Ot(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4iv(this.addr,e),Ot(t,e)}}function Cv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kt(t,e))return;n.uniform2uiv(this.addr,e),Ot(t,e)}}function Lv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kt(t,e))return;n.uniform3uiv(this.addr,e),Ot(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kt(t,e))return;n.uniform4uiv(this.addr,e),Ot(t,e)}}function Ga(n){return n.version===0&&(n.compareFunction=Yu,n.needsUpdate=!0),n}function Iv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ga(_d):r=xd,t.setTexture2D(e||r,s)}function Dv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||wd,s)}function Uv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ga(yd):r=bd,t.setTextureCube(e||r,s)}function Fv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Md,s)}function kv(n){switch(n){case 5126:return xv;case 35664:return _v;case 35665:return yv;case 35666:return Mv;case 35674:return wv;case 35675:return bv;case 35676:return Sv;case 5124:case 35670:return Ev;case 35667:case 35671:return Tv;case 35668:case 35672:return Av;case 35669:case 35673:return Rv;case 5125:return Cv;case 36294:return Pv;case 36295:return Lv;case 36296:return Nv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Uv;case 36289:case 36303:case 36311:case 36292:return Fv}}function Ov(n,e){n.uniform1fv(this.addr,e)}function Bv(n,e){const t=As(e,this.size,2);n.uniform2fv(this.addr,t)}function zv(n,e){const t=As(e,this.size,3);n.uniform3fv(this.addr,t)}function Gv(n,e){const t=As(e,this.size,4);n.uniform4fv(this.addr,t)}function Hv(n,e){const t=As(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vv(n,e){const t=As(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wv(n,e){const t=As(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qv(n,e){n.uniform1iv(this.addr,e)}function Xv(n,e){n.uniform2iv(this.addr,e)}function $v(n,e){n.uniform3iv(this.addr,e)}function Yv(n,e){n.uniform4iv(this.addr,e)}function Zv(n,e){n.uniform1uiv(this.addr,e)}function Kv(n,e){n.uniform2uiv(this.addr,e)}function Jv(n,e){n.uniform3uiv(this.addr,e)}function jv(n,e){n.uniform4uiv(this.addr,e)}function Qv(n,e,t){const i=this.cache,s=e.length,r=za(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Ga(_d):a=xd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ex(n,e,t){const i=this.cache,s=e.length,r=za(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wd,r[a])}function tx(n,e,t){const i=this.cache,s=e.length,r=za(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Ga(yd):a=bd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function nx(n,e,t){const i=this.cache,s=e.length,r=za(t,s);kt(i,r)||(n.uniform1iv(this.addr,r),Ot(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Md,r[a])}function ix(n){switch(n){case 5126:return Ov;case 35664:return Bv;case 35665:return zv;case 35666:return Gv;case 35674:return Hv;case 35675:return Vv;case 35676:return Wv;case 5124:case 35670:return qv;case 35667:case 35671:return Xv;case 35668:case 35672:return $v;case 35669:case 35673:return Yv;case 5125:return Zv;case 36294:return Kv;case 36295:return Jv;case 36296:return jv;case 35678:case 36198:case 36298:case 36306:case 35682:return Qv;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}class sx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=kv(t.type)}}class rx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}}class ax{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Ao=/(\w+)(\])?(\[|\.)?/g;function Hh(n,e){n.seq.push(e),n.map[e.id]=e}function ox(n,e,t){const i=n.name,s=i.length;for(Ao.lastIndex=0;;){const r=Ao.exec(i),a=Ao.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hh(t,c===void 0?new sx(o,n,e):new rx(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new ax(o),Hh(t,u)),t=u}}}class ga{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);ox(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Vh(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const lx=37297;let cx=0;function hx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Wh=new He;function ux(n){tt._getMatrix(Wh,tt.workingColorSpace,n);const e=`mat3( ${Wh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Sa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function qh(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+hx(n.getShaderSource(e),o)}else return r}function dx(n,e){const t=ux(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fx={[Gl]:"Linear",[Hl]:"Reinhard",[Vl]:"Cineon",[yr]:"ACESFilmic",[ql]:"AgX",[Xl]:"Neutral",[Wl]:"Custom"};function px(n,e){const t=fx[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ta=new W;function mx(){tt.getLuminanceCoefficients(ta);const n=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function vx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function xx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function qs(n){return n!==""}function Xh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $h(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const _x=/^[ \t]*#include +<([\w\d./]+)>/gm;function Cl(n){return n.replace(_x,yx)}function yx(n,e){const t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Cl(t)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(n){return n.replace(Mx,wx)}function wx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}const bx={[Ks]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function Sx(n){return bx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Ex={[rr]:"ENVMAP_MODE_REFRACTION"};function Tx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ex[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Ax={[Ou]:"ENVMAP_BLENDING_MULTIPLY",[Yf]:"ENVMAP_BLENDING_MIX",[Zf]:"ENVMAP_BLENDING_ADD"};function Rx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ax[n.combine]||"ENVMAP_BLENDING_NONE"}function Cx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Sx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tx(t),u=Rx(t),d=gx(t),f=vx(r),m=s.createProgram();let y,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qs).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qs).join(`
`),g.length>0&&(g+=`
`)):(y=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),g=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Jn?"#define TONE_MAPPING":"",t.toneMapping!==Jn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Jn?px("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,dx("linearToOutputTexel",t.outputColorSpace),mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),a=Cl(a),a=Xh(a,t),a=$h(a,t),o=Cl(o),o=Xh(o,t),o=$h(o,t),a=Yh(a),o=Yh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",t.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+y+a,w=p+g+o,M=Vh(s,s.VERTEX_SHADER,_),R=Vh(s,s.FRAGMENT_SHADER,w);s.attachShader(m,M),s.attachShader(m,R),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function A(S){if(n.debug.checkShaderErrors){const T=s.getProgramInfoLog(m)||"",P=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(R)||"",L=T.trim(),G=P.trim(),q=D.trim();let H=!0,se=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,M,R);else{const X=qh(s,M,"vertex"),F=qh(s,R,"fragment");it("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+X+`
`+F)}else L!==""?Fe("WebGLProgram: Program Info Log:",L):(G===""||q==="")&&(se=!1);se&&(S.diagnostics={runnable:H,programLog:L,vertexShader:{log:G,prefix:y},fragmentShader:{log:q,prefix:g}})}s.deleteShader(M),s.deleteShader(R),v=new ga(s,m),x=xx(s,m)}let v;this.getUniforms=function(){return v===void 0&&A(this),v};let x;this.getAttributes=function(){return x===void 0&&A(this),x};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,lx)),C},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=R,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Nx(e),t.set(e,i)),i}}class Nx{constructor(e){this.id=Px++,this.code=e,this.usedTimes=0}}function Ix(n){return n===zi||n===Ma||n===wa}function Dx(n,e,t,i,s,r){const a=new ic,o=new Lx,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,x,C,S,T,P){const D=S.fog,L=T.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?S.environment:null,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,H=e.get(v.envMap||G,q),se=d[v.type];let X=i.precision;v.precision!==null&&(X=i.getMaxPrecision(v.precision),X!==v.precision&&Fe("WebGLProgram.getParameters:",v.precision,"not supported, using",X,"instead."));const F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=F!==void 0?F.length:0;let ne=0;L.morphAttributes.position!==void 0&&(ne=1),L.morphAttributes.normal!==void 0&&(ne=2),L.morphAttributes.color!==void 0&&(ne=3);let le,J,he,de;if(se){const _e=Pn[se];le=_e.vertexShader,J=_e.fragmentShader}else{le=v.vertexShader,J=v.fragmentShader;const _e=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,_e,ft),he=_e.id,de=ft.id}const we=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Le=T.isInstancedMesh===!0,nt=T.isBatchedMesh===!0,Pe=!!v.map,Ye=!!v.matcap,Ze=!!H,ze=Ze&&H.isPMREMTexture===!0,gt=!!v.aoMap,_t=!!v.lightMap,Oe=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,ot=!!v.displacementMap,ke=!!v.emissiveMap,je=!!v.metalnessMap,lt=!!v.roughnessMap,Mt=v.anisotropy>0,z=v.clearcoat>0,vt=v.diffuseRoughness>0,Ke=v.dispersion>0,ct=v.retroreflectivity>0,pe=v.iridescence>0,dt=v.sheen>0,Ae=v.transmission>0,Ne=Mt&&!!v.anisotropyMap,N=z&&!!v.clearcoatMap,b=z&&!!v.clearcoatNormalMap,I=z&&!!v.clearcoatRoughnessMap,O=vt&&!!v.diffuseRoughnessMap,k=pe&&!!v.iridescenceMap,j=pe&&!!v.iridescenceThicknessMap,ie=dt&&!!v.sheenColorMap,Y=dt&&!!v.sheenRoughnessMap,V=!!v.specularMap,ae=!!v.specularColorMap,U=!!v.specularIntensityMap,te=Ae&&!!v.transmissionMap,ee=Ae&&!!v.thicknessMap,me=!!v.gradientMap,re=!!v.alphaMap,ue=v.alphaTest>0,Re=!!v.alphaHash,Xe=!!v.extensions;let ce=Jn;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ce=n.toneMapping);const Ie=ze?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ve={shaderID:se,shaderType:v.type,shaderName:v.name,vertexShader:le,fragmentShader:J,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:de,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:X,batching:nt,batchingColor:nt&&T._colorsTexture!==null,instancing:Le,instancingColor:Le&&T.instanceColor!==null,instancingMorph:Le&&T.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:Ye,envMap:Ze,envMapMode:Ze&&H.mapping,envMapPMREM:ze,envMapMaxLod:ze?Ie.length-1:null,envMapSize:ze?Ie[0].width:null,aoMap:gt,lightMap:_t,bumpMap:Oe,normalMap:Ue,displacementMap:ot,emissiveMap:ke,normalMapObjectSpace:Ue&&v.normalMapType===jf,normalMapTangentSpace:Ue&&v.normalMapType===ba,packedNormalMap:Ue&&v.normalMapType===ba&&Ix(v.normalMap.format),metalnessMap:je,roughnessMap:lt,anisotropy:Mt,anisotropyMap:Ne,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:b,clearcoatRoughnessMap:I,diffuseRoughness:vt,diffuseRoughnessMap:O,dispersion:Ke,retroreflection:ct,iridescence:pe,iridescenceMap:k,iridescenceThicknessMap:j,sheen:dt,sheenColorMap:ie,sheenRoughnessMap:Y,specularMap:V,specularColorMap:ae,specularIntensityMap:U,transmission:Ae,transmissionMap:te,thicknessMap:ee,gradientMap:me,opaque:v.transparent===!1&&v.blending===Js&&v.alphaToCoverage===!1,alphaMap:re,alphaTest:ue,alphaHash:Re,combine:v.combine,mapUv:Pe&&f(v.map.channel),aoMapUv:gt&&f(v.aoMap.channel),lightMapUv:_t&&f(v.lightMap.channel),bumpMapUv:Oe&&f(v.bumpMap.channel),normalMapUv:Ue&&f(v.normalMap.channel),displacementMapUv:ot&&f(v.displacementMap.channel),emissiveMapUv:ke&&f(v.emissiveMap.channel),metalnessMapUv:je&&f(v.metalnessMap.channel),roughnessMapUv:lt&&f(v.roughnessMap.channel),anisotropyMapUv:Ne&&f(v.anisotropyMap.channel),clearcoatMapUv:N&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:O&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:k&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:j&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(v.sheenRoughnessMap.channel),specularMapUv:V&&f(v.specularMap.channel),specularColorMapUv:ae&&f(v.specularColorMap.channel),specularIntensityMapUv:U&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:ee&&f(v.thicknessMap.channel),alphaMapUv:re&&f(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ue||Mt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!L.attributes.uv&&(Pe||re),fog:!!D,useFog:v.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:fe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ne,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:P.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:ce,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&tt.getTransfer(v.map.colorSpace)===ut,decodeVideoTextureEmissive:ke&&v.emissiveMap.isVideoTexture===!0&&tt.getTransfer(v.emissiveMap.colorSpace)===ut,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===on,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ve.vertexUv1s=l.has(1),Ve.vertexUv2s=l.has(2),Ve.vertexUv3s=l.has(3),l.clear(),Ve}function y(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)x.push(C),x.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(g(x,v),p(x,v),x.push(n.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function g(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapPMREM),v.push(x.envMapMaxLod),v.push(x.envMapSize),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.diffuseRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.numSunLights),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numSunLightShadows),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.numLightProbeGrids),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function p(v,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){const x=d[v.type];let C;if(x){const S=Pn[x];C=Kn.clone(S.uniforms)}else C=v.uniforms;return C}function w(v,x){let C=h.get(x);return C!==void 0?++C.usedTimes:(C=new Cx(n,x,v,s),c.push(C),h.set(x,C)),C}function M(v){if(--v.usedTimes===0){const x=c.indexOf(v);c[x]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function A(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:w,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function Ux(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Fx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Kh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jh(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,m,y,g,p){let _=n[e];return _===void 0?(_={id:d.id,object:d,geometry:f,material:m,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:p},n[e]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=m,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function l(d,f,m,y,g,p,_){_.reversedDepth===!0&&(g=-g);const w=o(d,f,m,y,g,p);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function c(d,f,m,y,g,p){const _=o(d,f,m,y,g,p);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,f){t.length>1&&t.sort(d||Fx),i.length>1&&i.sort(f||Kh),s.length>1&&s.sort(f||Kh)}function u(){for(let d=e,f=n.length;d<f;d++){const m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function kx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Jh,n.set(i,[a])):s>=r.length?(a=new Jh,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ox(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Be};break;case"SpotLight":t={position:new W,direction:new W,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new W,halfWidth:new W,halfHeight:new W};break}return n[e.id]=t,t}}}function Bx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zx=0;function Gx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hx(n){const e=new Ox,t=Bx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new W);const s=new W,r=new at,a=new at;function o(c){let h=0,u=0,d=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let f=0,m=0,y=0,g=0,p=0,_=0,w=0,M=0,R=0,A=0,v=0,x=0,C=0,S=0;c.sort(Gx);for(let P=0,D=c.length;P<D;P++){const L=c[P],G=L.color,q=L.intensity,H=L.distance;let se=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===zi?se=L.shadow.map.texture:se=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=G.r*q,u+=G.g*q,d+=G.b*q;else if(L.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(L.sh.coefficients[X],q);S++}else if(L.isSunLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,$=t.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),i.sunShadow[m]=$,i.sunShadowMap[m]=se;const ne=F.getViewportCount();for(let le=0;le<ne;le++)i.sunShadowMatrix[y+le]=F.getMatrix(le),i.sunShadowCascade[y+le]=F._cascadeData[le];y+=ne,m++}i.sun[f]=X,f++}else if(L.isDirectionalLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const F=L.shadow,$=t.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=se,i.directionalShadowMatrix[g]=L.shadow.matrix,R++}i.directional[g]=X,g++}else if(L.isSpotLight){const X=e.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(G).multiplyScalar(q),X.distance=H,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,i.spot[_]=X;const F=L.shadow;if(L.map&&(i.spotLightMap[x]=L.map,x++,F.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[_]=F.matrix,L.castShadow){const $=t.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=se,v++}_++}else if(L.isRectAreaLight){const X=e.get(L);X.color.copy(G).multiplyScalar(q),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=X,w++}else if(L.isPointLight){const X=e.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const F=L.shadow,$=t.get(L);$.shadowIntensity=F.intensity,$.shadowBias=F.bias,$.shadowNormalBias=F.normalBias,$.shadowRadius=F.radius,$.shadowMapSize=F.mapSize,$.shadowCameraNear=F.camera.near,$.shadowCameraFar=F.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=se,i.pointShadowMatrix[p]=L.shadow.matrix,A++}i.point[p]=X,p++}else if(L.isHemisphereLight){const X=e.get(L);X.skyColor.copy(L.color).multiplyScalar(q),X.groundColor.copy(L.groundColor).multiplyScalar(q),i.hemi[M]=X,M++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const T=i.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==p||T.spotLength!==_||T.rectAreaLength!==w||T.hemiLength!==M||T.numSunShadows!==m||T.numDirectionalShadows!==R||T.numPointShadows!==A||T.numSpotShadows!==v||T.numSpotMaps!==x||T.numLightProbes!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=w,i.point.length=p,i.hemi.length=M,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+x-C,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=S,T.sunLength=f,T.directionalLength=g,T.pointLength=p,T.spotLength=_,T.rectAreaLength=w,T.hemiLength=M,T.numSunShadows=m,T.numDirectionalShadows=R,T.numPointShadows=A,T.numSpotShadows=v,T.numSpotMaps=x,T.numLightProbes=S,i.version=zx++)}function l(c,h){let u=0,d=0,f=0,m=0,y=0,g=0;const p=h.matrixWorldInverse;for(let _=0,w=c.length;_<w;_++){const M=c[_];if(M.isSunLight){const R=i.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),u++}else if(M.isDirectionalLight){const R=i.directional[d];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),d++}else if(M.isSpotLight){const R=i.spot[m];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),m++}else if(M.isRectAreaLight){const R=i.rectArea[y];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){const R=i.point[f];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(p),f++}else if(M.isHemisphereLight){const R=i.hemi[g];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function jh(n){const e=new Hx(n),t=[],i=[],s=[];function r(u){h.camera=u,t.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){i.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new jh(n),e.set(s,[o])):r>=a.length?(o=new jh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Wx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qx=`uniform sampler2D shadow_pass;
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
}`,Xx=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],$x=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Qh=new at,Bs=new W,Ro=new W;function Yx(n,e,t){let i=new dr;const s=new Te,r=new Te,a=new At,o=new em,l=new tm,c={},h=t.maxTextureSize,u={[Oi]:on,[on]:Oi,[Nt]:Nt},d=new Ht({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Wx,fragmentShader:qx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Et;m.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new oe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ks;let p=this.type;this.render=function(A,v,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;this.type===If&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ks);const C=n.getRenderTarget(),S=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(un),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=p!==this.type;D&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=A.length;L<G;L++){const q=A[L],H=q.shadow;if(H===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const se=H.getFrameExtents();s.multiply(se),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/se.x),s.x=r.x*se.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/se.y),s.y=r.y*se.y,H.mapSize.y=r.y));const X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ws){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jt(s.x,s.y,{format:zi,type:Ft,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),H.map.texture.name=q.name+".shadowMap",H.map.depthTexture=new Gi(s.x,s.y,an),H.map.depthTexture.name=q.name+".shadowMapDepth",H.map.depthTexture.format=vi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt}else q.isPointLight?(H.map=new fc(s.x),H.map.depthTexture=new rd(s.x,On)):(H.map=new jt(s.x,s.y),H.map.depthTexture=new Gi(s.x,s.y,On)),H.map.depthTexture.name=q.name+".shadowMap",H.map.depthTexture.format=vi,this.type===Ks?(H.map.depthTexture.compareFunction=X?$u:Xu,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Dt,H.map.depthTexture.magFilter=Dt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);const F=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();q.isPointLight!==!0&&H.updateMatrices(q,x);const $=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:x.layers;for(let ne=0;ne<F;ne++){const le=H.getCamera(ne);if(q.isPointLight){const J=H.camera,he=H.matrix,de=q.distance||J.far;de!==J.far&&(J.far=de,J.updateProjectionMatrix()),Bs.setFromMatrixPosition(q.matrixWorld),J.position.copy(Bs),Ro.copy(J.position),Ro.add(Xx[ne]),J.up.copy($x[ne]),J.lookAt(Ro),J.updateMatrixWorld(),he.makeTranslation(-Bs.x,-Bs.y,-Bs.z),Qh.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Qh,J.coordinateSystem,J.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,ne),n.clear();else{ne===0&&(n.setRenderTarget(H.map),n.clear());const J=H.getViewport(ne);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),P.viewport(a)}i=H.getFrustum(ne),M(v,x,le,q,$,this.type)}H.isPointLightShadow!==!0&&this.type===Ws&&_(H,x),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,S,T)};function _(A,v){const x=e.update(y);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null?A.mapPass=new jt(s.x,s.y,{format:zi,type:Ft}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),d.uniforms.shadow_pass.value=A.map.depthTexture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(v,null,x,d,y,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(v,null,x,f,y,null)}function w(A,v,x,C){let S=null;const T=x.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(T!==void 0)S=T;else if(S=x.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const P=S.uuid,D=v.uuid;let L=c[P];L===void 0&&(L={},c[P]=L);let G=L[D];G===void 0&&(G=S.clone(),L[D]=G,v.addEventListener("dispose",R)),S=G}if(S.visible=v.visible,S.wireframe=v.wireframe,C===Ws?S.side=v.shadowSide!==null?v.shadowSide:v.side:S.side=v.shadowSide!==null?v.shadowSide:u[v.side],S.alphaMap=v.alphaMap,S.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,S.map=v.map,S.clipShadows=v.clipShadows,S.clippingPlanes=v.clippingPlanes,S.clipIntersection=v.clipIntersection,S.displacementMap=v.displacementMap,S.displacementScale=v.displacementScale,S.displacementBias=v.displacementBias,S.wireframeLinewidth=v.wireframeLinewidth,S.linewidth=v.linewidth,x.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=n.properties.get(S);P.light=x}return S}function M(A,v,x,C,S,T){if(A.visible===!1)return;if(A.layers.test(S)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&T===Ws)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,A.matrixWorld);const L=e.update(A),G=A.material;if(Array.isArray(G)){const q=L.groups;for(let H=0,se=q.length;H<se;H++){const X=q[H],F=G[X.materialIndex];if(F&&F.visible){const $=w(A,F,C,T);A.onBeforeShadow(n,A,v,x,L,$,X),n.renderBufferDirect(x,null,L,$,A,X),A.onAfterShadow(n,A,v,x,L,$,X)}}}else if(G.visible){const q=w(A,G,C,T);A.onBeforeShadow(n,A,v,x,L,q,null),n.renderBufferDirect(x,null,L,q,A,null),A.onAfterShadow(n,A,v,x,L,q,null)}}const D=A.children;for(let L=0,G=D.length;L<G;L++)M(D[L],v,x,C,S,T)}function R(A){A.target.removeEventListener("dispose",R);for(const x in c){const C=c[x],S=A.target.uuid;S in C&&(C[S].dispose(),delete C[S])}}}function Zx(n,e){function t(){let U=!1;const te=new At;let ee=null;const me=new At(0,0,0,0);return{setMask:function(re){ee!==re&&!U&&(n.colorMask(re,re,re,re),ee=re)},setLocked:function(re){U=re},setClear:function(re,ue,Re,Xe,ce){ce===!0&&(re*=Xe,ue*=Xe,Re*=Xe),te.set(re,ue,Re,Xe),me.equals(te)===!1&&(n.clearColor(re,ue,Re,Xe),me.copy(te))},reset:function(){U=!1,ee=null,me.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,ee=null,me=null,re=null;return{setReversed:function(ue){if(te!==ue){const Re=e.get("EXT_clip_control");ue?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),te=ue;const Xe=re;re=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(ue){ue?fe(n.DEPTH_TEST):Le(n.DEPTH_TEST)},setMask:function(ue){ee!==ue&&!U&&(n.depthMask(ue),ee=ue)},setFunc:function(ue){if(te&&(ue=lp[ue]),me!==ue){switch(ue){case Go:n.depthFunc(n.NEVER);break;case Ho:n.depthFunc(n.ALWAYS);break;case Vo:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Wo:n.depthFunc(n.EQUAL);break;case qo:n.depthFunc(n.GEQUAL);break;case Xo:n.depthFunc(n.GREATER);break;case $o:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=ue}},setLocked:function(ue){U=ue},setClear:function(ue){re!==ue&&(re=ue,te&&(ue=1-ue),n.clearDepth(ue))},reset:function(){U=!1,ee=null,me=null,re=null,te=!1}}}function s(){let U=!1,te=null,ee=null,me=null,re=null,ue=null,Re=null,Xe=null,ce=null;return{setTest:function(Ie){U||(Ie?fe(n.STENCIL_TEST):Le(n.STENCIL_TEST))},setMask:function(Ie){te!==Ie&&!U&&(n.stencilMask(Ie),te=Ie)},setFunc:function(Ie,Ve,_e){(ee!==Ie||me!==Ve||re!==_e)&&(n.stencilFunc(Ie,Ve,_e),ee=Ie,me=Ve,re=_e)},setOp:function(Ie,Ve,_e){(ue!==Ie||Re!==Ve||Xe!==_e)&&(n.stencilOp(Ie,Ve,_e),ue=Ie,Re=Ve,Xe=_e)},setLocked:function(Ie){U=Ie},setClear:function(Ie){ce!==Ie&&(n.clearStencil(Ie),ce=Ie)},reset:function(){U=!1,te=null,ee=null,me=null,re=null,ue=null,Re=null,Xe=null,ce=null}}}const r=new t,a=new i,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,m=[],y=null,g=!1,p=null,_=null,w=null,M=null,R=null,A=null,v=null,x=new Be(0,0,0),C=0,S=!1,T=null,P=null,D=null,L=null,G=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,se=0;const X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=se>=2);let F=null,$={};const ne=n.getParameter(n.SCISSOR_BOX),le=n.getParameter(n.VIEWPORT),J=new At().fromArray(ne),he=new At().fromArray(le);function de(U,te,ee,me){const re=new Uint8Array(4),ue=n.createTexture();n.bindTexture(U,ue),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<ee;Re++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(te+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ue}const we={};we[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),fe(n.DEPTH_TEST),a.setFunc(sr),Oe(!1),Ue(Zc),fe(n.CULL_FACE),gt(un);function fe(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Le(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function nt(U,te){return d[U]!==te?(n.bindFramebuffer(U,te),d[U]=te,U===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=te),U===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=te),!0):!1}function Pe(U,te){let ee=m,me=!1;if(U){ee=f.get(te),ee===void 0&&(ee=[],f.set(te,ee));const re=U.textures;if(ee.length!==re.length||ee[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Re=re.length;ue<Re;ue++)ee[ue]=n.COLOR_ATTACHMENT0+ue;ee.length=re.length,me=!0}}else ee[0]!==n.BACK&&(ee[0]=n.BACK,me=!0);me&&n.drawBuffers(ee)}function Ye(U){return y!==U?(n.useProgram(U),y=U,!0):!1}const Ze={[ui]:n.FUNC_ADD,[Df]:n.FUNC_SUBTRACT,[Uf]:n.FUNC_REVERSE_SUBTRACT};Ze[Ff]=n.MIN,Ze[kf]=n.MAX;const ze={[zo]:n.ZERO,[Of]:n.ONE,[Bf]:n.SRC_COLOR,[Du]:n.SRC_ALPHA,[Vf]:n.SRC_ALPHA_SATURATE,[ku]:n.DST_COLOR,[Fu]:n.DST_ALPHA,[zf]:n.ONE_MINUS_SRC_COLOR,[Uu]:n.ONE_MINUS_SRC_ALPHA,[Hf]:n.ONE_MINUS_DST_COLOR,[Gf]:n.ONE_MINUS_DST_ALPHA,[Wf]:n.CONSTANT_COLOR,[qf]:n.ONE_MINUS_CONSTANT_COLOR,[Xf]:n.CONSTANT_ALPHA,[$f]:n.ONE_MINUS_CONSTANT_ALPHA};function gt(U,te,ee,me,re,ue,Re,Xe,ce,Ie){if(U===un){g===!0&&(Le(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),U!==Iu){if(U!==p||Ie!==S){if((_!==ui||R!==ui)&&(n.blendEquation(n.FUNC_ADD),_=ui,R=ui),Ie)switch(U){case Js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",U);break}else switch(U){case Js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ya:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Kc:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",U);break}w=null,M=null,A=null,v=null,x.set(0,0,0),C=0,p=U,S=Ie}return}re=re||te,ue=ue||ee,Re=Re||me,(te!==_||re!==R)&&(n.blendEquationSeparate(Ze[te],Ze[re]),_=te,R=re),(ee!==w||me!==M||ue!==A||Re!==v)&&(n.blendFuncSeparate(ze[ee],ze[me],ze[ue],ze[Re]),w=ee,M=me,A=ue,v=Re),(Xe.equals(x)===!1||ce!==C)&&(n.blendColor(Xe.r,Xe.g,Xe.b,ce),x.copy(Xe),C=ce),p=U,S=!1}function _t(U,te){U.side===Nt?Le(n.CULL_FACE):fe(n.CULL_FACE);let ee=U.side===on;te&&(ee=!ee),Oe(ee),U.blending===Js&&U.transparent===!1?gt(un):gt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const me=U.stencilWrite;o.setTest(me),me&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Le(n.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(U){T!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),T=U)}function Ue(U){U!==Lf?(fe(n.CULL_FACE),U!==P&&(U===Zc?n.cullFace(n.BACK):U===Nf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Le(n.CULL_FACE),P=U}function ot(U){U!==D&&(H&&n.lineWidth(U),D=U)}function ke(U,te,ee){U?(fe(n.POLYGON_OFFSET_FILL),(L!==te||G!==ee)&&(L=te,G=ee,a.getReversed()&&(te=-te,ee=-ee),n.polygonOffset(te,ee))):Le(n.POLYGON_OFFSET_FILL)}function je(U){U?fe(n.SCISSOR_TEST):Le(n.SCISSOR_TEST)}function lt(U){U===void 0&&(U=n.TEXTURE0+q-1),F!==U&&(n.activeTexture(U),F=U)}function Mt(U,te,ee){ee===void 0&&(F===null?ee=n.TEXTURE0+q-1:ee=F);let me=$[ee];me===void 0&&(me={type:void 0,texture:void 0},$[ee]=me),(me.type!==U||me.texture!==te)&&(F!==ee&&(n.activeTexture(ee),F=ee),n.bindTexture(U,te||we[U]),me.type=U,me.texture=te)}function z(){const U=$[F];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function Ke(){try{n.compressedTexImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function ct(){try{n.texSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function pe(){try{n.texSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function dt(){try{n.compressedTexSubImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function Ae(){try{n.compressedTexSubImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function Ne(){try{n.texStorage2D(...arguments)}catch(U){it("WebGLState:",U)}}function N(){try{n.texStorage3D(...arguments)}catch(U){it("WebGLState:",U)}}function b(){try{n.texImage2D(...arguments)}catch(U){it("WebGLState:",U)}}function I(){try{n.texImage3D(...arguments)}catch(U){it("WebGLState:",U)}}function O(U){return u[U]!==void 0?u[U]:n.getParameter(U)}function k(U,te){u[U]!==te&&(n.pixelStorei(U,te),u[U]=te)}function j(U){J.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),J.copy(U))}function ie(U){he.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),he.copy(U))}function Y(U,te){let ee=c.get(te);ee===void 0&&(ee=new WeakMap,c.set(te,ee));let me=ee.get(U);me===void 0&&(me=n.getUniformBlockIndex(te,U.name),n.uniformBlockBinding(te,me,me),ee.set(U,me))}function V(U,te,ee){const re=c.get(te).get(U);l[re]!==ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,re,ee),l[re]=ee)}function ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},F=null,$={},d={},l={},f=new WeakMap,m=[],y=null,g=!1,p=null,_=null,w=null,M=null,R=null,A=null,v=null,x=new Be(0,0,0),C=0,S=!1,T=null,P=null,D=null,L=null,G=null,J.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:fe,disable:Le,bindFramebuffer:nt,drawBuffers:Pe,useProgram:Ye,setBlending:gt,setMaterial:_t,setFlipSided:Oe,setCullFace:Ue,setLineWidth:ot,setPolygonOffset:ke,setScissorTest:je,activeTexture:lt,bindTexture:Mt,unbindTexture:z,compressedTexImage2D:vt,compressedTexImage3D:Ke,texImage2D:b,texImage3D:I,pixelStorei:k,getParameter:O,updateUBOMapping:Y,uniformBlockBinding:V,texStorage2D:Ne,texStorage3D:N,texSubImage2D:ct,texSubImage3D:pe,compressedTexSubImage2D:dt,compressedTexSubImage3D:Ae,scissor:j,viewport:ie,reset:ae}}function Kx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set;let d;const f=new WeakMap,m=new Set,y=new FinalizationRegistry(N=>m.delete(N));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,b){return g?new OffscreenCanvas(N,b):cr("canvas")}function _(N,b,I){let O=1;const k=Ne(N);if((k.width>I||k.height>I)&&(O=I/Math.max(k.width,k.height)),O<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const j=Math.floor(O*k.width),ie=Math.floor(O*k.height);d===void 0&&(d=p(j,ie));const Y=b?p(j,ie):d;return Y.width=j,Y.height=ie,Y.getContext("2d").drawImage(N,0,0,j,ie),Fe("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+j+"x"+ie+")."),Y}else return"data"in N&&Fe("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),N;return N}function w(N){return N.generateMipmaps}function M(N){n.generateMipmap(N)}function R(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(N,b,I,O,k,j=!1){if(N!==null){if(n[N]!==void 0)return n[N];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ie;O&&(ie=e.get("EXT_texture_norm16"),ie||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=b;if(b===n.RED&&(I===n.FLOAT&&(Y=n.R32F),I===n.HALF_FLOAT&&(Y=n.R16F),I===n.UNSIGNED_BYTE&&(Y=n.R8),I===n.UNSIGNED_SHORT&&ie&&(Y=ie.R16_EXT),I===n.SHORT&&ie&&(Y=ie.R16_SNORM_EXT)),b===n.RED_INTEGER&&(I===n.UNSIGNED_BYTE&&(Y=n.R8UI),I===n.UNSIGNED_SHORT&&(Y=n.R16UI),I===n.UNSIGNED_INT&&(Y=n.R32UI),I===n.BYTE&&(Y=n.R8I),I===n.SHORT&&(Y=n.R16I),I===n.INT&&(Y=n.R32I)),b===n.RG&&(I===n.FLOAT&&(Y=n.RG32F),I===n.HALF_FLOAT&&(Y=n.RG16F),I===n.UNSIGNED_BYTE&&(Y=n.RG8),I===n.UNSIGNED_SHORT&&ie&&(Y=ie.RG16_EXT),I===n.SHORT&&ie&&(Y=ie.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(I===n.UNSIGNED_BYTE&&(Y=n.RG8UI),I===n.UNSIGNED_SHORT&&(Y=n.RG16UI),I===n.UNSIGNED_INT&&(Y=n.RG32UI),I===n.BYTE&&(Y=n.RG8I),I===n.SHORT&&(Y=n.RG16I),I===n.INT&&(Y=n.RG32I)),b===n.RGB_INTEGER&&(I===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),I===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),I===n.UNSIGNED_INT&&(Y=n.RGB32UI),I===n.BYTE&&(Y=n.RGB8I),I===n.SHORT&&(Y=n.RGB16I),I===n.INT&&(Y=n.RGB32I)),b===n.RGBA_INTEGER&&(I===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),I===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),I===n.UNSIGNED_INT&&(Y=n.RGBA32UI),I===n.BYTE&&(Y=n.RGBA8I),I===n.SHORT&&(Y=n.RGBA16I),I===n.INT&&(Y=n.RGBA32I)),b===n.RGB&&(I===n.UNSIGNED_SHORT&&ie&&(Y=ie.RGB16_EXT),I===n.SHORT&&ie&&(Y=ie.RGB16_SNORM_EXT),I===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),I===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),b===n.RGBA){const V=j?Sa:tt.getTransfer(k);I===n.FLOAT&&(Y=n.RGBA32F),I===n.HALF_FLOAT&&(Y=n.RGBA16F),I===n.UNSIGNED_BYTE&&(Y=V===ut?n.SRGB8_ALPHA8:n.RGBA8),I===n.UNSIGNED_SHORT&&ie&&(Y=ie.RGBA16_EXT),I===n.SHORT&&ie&&(Y=ie.RGBA16_SNORM_EXT),I===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),I===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(N,b){let I;return N?b===null||b===On||b===Bi?I=n.DEPTH24_STENCIL8:b===an?I=n.DEPTH32F_STENCIL8:b===ar&&(I=n.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===On||b===Bi?I=n.DEPTH_COMPONENT24:b===an?I=n.DEPTH_COMPONENT32F:b===ar&&(I=n.DEPTH_COMPONENT16),I}function x(N,b){return w(N)===!0||N.isFramebufferTexture&&N.minFilter!==Dt&&N.minFilter!==Ut?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function C(N){const b=new WeakRef(N);i.get(N).__ref=b,m.add(b),y.register(N,b,b)}function S(N){const b=i.get(N).__ref;b!==void 0&&(m.delete(b),y.unregister(b))}function T(N){D(N.target)}function P(N){L(N.target)}function D(N){N.removeEventListener("dispose",T),S(N),q(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function L(N){N.removeEventListener("dispose",P),S(N),se(N)}function G(){for(const N of m){const b=N.deref();b!==void 0&&(b.isRenderTarget===!0?L(b):D(b))}m.clear(),u.clear()}function q(N){const b=i.get(N);if(b.__webglInit===void 0)return;const I=N.source,O=f.get(I);if(O){const k=O[b.__cacheKey];k.usedTimes--,k.usedTimes===0&&H(N),Object.keys(O).length===0&&f.delete(I)}i.remove(N)}function H(N){const b=i.get(N);n.deleteTexture(b.__webglTexture);const I=N.source,O=f.get(I);delete O[b.__cacheKey],a.memory.textures--}function se(N){const b=i.get(N);b.__depthDisposeCallback&&b.__depthDisposeCallback();const I=N.depthTexture;if(I&&I.renderTarget===N&&D(I),N.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(b.__webglFramebuffer[k]))for(let j=0;j<b.__webglFramebuffer[k].length;j++)n.deleteFramebuffer(b.__webglFramebuffer[k][j]);else n.deleteFramebuffer(b.__webglFramebuffer[k]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[k])}else{if(Array.isArray(b.__webglFramebuffer))for(let k=0;k<b.__webglFramebuffer.length;k++)n.deleteFramebuffer(b.__webglFramebuffer[k]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let k=0;k<b.__webglColorRenderbuffer.length;k++)b.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[k]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const O=N.textures;for(let k=0,j=O.length;k<j;k++){const ie=i.get(O[k]);ie.__webglTexture&&(n.deleteTexture(ie.__webglTexture),a.memory.textures--),i.remove(O[k])}i.remove(N)}let X=0;function F(){X=0}function $(){return X}function ne(N){X=N}function le(){const N=X;return N>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,N}function J(N){const b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.mipmapsAutoUpdate),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function he(N,b){const I=i.get(N);if(N.isVideoTexture&&dt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&I.__version!==N.version){const O=N.image;if(O===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(I,N,b);return}}else N.isExternalTexture&&(I.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,I.__webglTexture,n.TEXTURE0+b)}function de(N,b){const I=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&I.__version!==N.version){_t(I,N,b);return}else N.isExternalTexture&&(I.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,I.__webglTexture,n.TEXTURE0+b)}function we(N,b){const I=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&I.__version!==N.version){_t(I,N,b);return}t.bindTexture(n.TEXTURE_3D,I.__webglTexture,n.TEXTURE0+b)}function fe(N,b){const I=i.get(N);if(N.version>0&&I.__version!==N.version){Oe(I,N,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+b)}const Le={[gi]:n.REPEAT,[En]:n.CLAMP_TO_EDGE,[Yo]:n.MIRRORED_REPEAT},nt={[Dt]:n.NEAREST,[Kf]:n.NEAREST_MIPMAP_NEAREST,[Ar]:n.NEAREST_MIPMAP_LINEAR,[Ut]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},Pe={[ep]:n.NEVER,[Yu]:n.ALWAYS,[tp]:n.LESS,[Xu]:n.LEQUAL,[np]:n.EQUAL,[$u]:n.GEQUAL,[ip]:n.GREATER,[sp]:n.NOTEQUAL};function Ye(N,b){if(b.type===an&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Ut||b.magFilter===to||b.magFilter===Ar||b.magFilter===Yn||b.minFilter===Ut||b.minFilter===to||b.minFilter===Ar||b.minFilter===Yn)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,Le[b.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,Le[b.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,Le[b.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,nt[b.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,nt[b.minFilter]),b.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,Pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Dt||b.minFilter!==Ar&&b.minFilter!==Yn||b.type===an&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const I=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Ze(N,b){let I=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",T),C(b));const O=b.source;let k=f.get(O);k===void 0&&(k={},f.set(O,k));const j=J(b);if(j!==N.__cacheKey){k[j]===void 0&&(k[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,I=!0),k[j].usedTimes++;const ie=k[N.__cacheKey];ie!==void 0&&(k[N.__cacheKey].usedTimes--,ie.usedTimes===0&&H(b)),N.__cacheKey=j,N.__webglTexture=k[j].texture}return I}function ze(N,b,I){return Math.floor(Math.floor(N/I)/b)}function gt(N,b,I,O){const j=N.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,I,O,b.data);else{j.sort((U,te)=>U.start-te.start);let ie=0;for(let U=1;U<j.length;U++){const te=j[ie],ee=j[U],me=te.start+te.count,re=ze(ee.start,b.width,4),ue=ze(te.start,b.width,4);ee.start<=me+1&&re===ue&&ze(ee.start+ee.count-1,b.width,4)===re?te.count=Math.max(te.count,ee.start+ee.count-te.start):(++ie,j[ie]=ee)}j.length=ie+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),ae=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let U=0,te=j.length;U<te;U++){const ee=j[U],me=Math.floor(ee.start/4),re=Math.ceil(ee.count/4),ue=me%b.width,Re=Math.floor(me/b.width),Xe=re,ce=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(n.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(n.TEXTURE_2D,0,ue,Re,Xe,ce,I,O,b.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,ae)}}function _t(N,b,I){let O=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(O=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(O=n.TEXTURE_3D);const k=Ze(N,b),j=b.source;t.bindTexture(O,N.__webglTexture,n.TEXTURE0+I);const ie=i.get(j);if(j.version!==ie.__version||k===!0){if(t.activeTexture(n.TEXTURE0+I),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ce=tt.getPrimaries(tt.workingColorSpace),Ie=b.colorSpace===Nn?null:tt.getPrimaries(b.colorSpace),Ve=b.colorSpace===Nn||ce===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let V=_(b.image,!1,s.maxTextureSize);V=Ae(b,V);const ae=r.convert(b.format,b.colorSpace),U=r.convert(b.type);let te=A(b.internalFormat,ae,U,b.normalized,b.colorSpace,b.isVideoTexture);Ye(O,b);let ee;const me=b.mipmaps,re=b.isVideoTexture!==!0,ue=ie.__version===void 0||k===!0,Re=j.dataReady,Xe=x(b,V);if(b.isDepthTexture)te=v(b.format===Zn,b.type),ue&&(re?t.texStorage2D(n.TEXTURE_2D,1,te,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,ae,U,null));else if(b.isDataTexture)if(me.length>0){re&&ue&&t.texStorage2D(n.TEXTURE_2D,Xe,te,me[0].width,me[0].height);for(let ce=0,Ie=me.length;ce<Ie;ce++)ee=me[ce],re?Re&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ae,U,ee.data):t.texImage2D(n.TEXTURE_2D,ce,te,ee.width,ee.height,0,ae,U,ee.data);b.generateMipmaps=!1}else re?(ue&&t.texStorage2D(n.TEXTURE_2D,Xe,te,V.width,V.height),Re&&gt(b,V,ae,U)):t.texImage2D(n.TEXTURE_2D,0,te,V.width,V.height,0,ae,U,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){re&&ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,me[0].width,me[0].height,V.depth);for(let ce=0,Ie=me.length;ce<Ie;ce++)if(ee=me[ce],b.format!==Dn)if(ae!==null)if(re){if(Re)if(b.layerUpdates.size>0){const Ve=Nh(ee.width,ee.height,b.format,b.type);for(const _e of b.layerUpdates){const ft=ee.data.subarray(_e*Ve/ee.data.BYTES_PER_ELEMENT,(_e+1)*Ve/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,_e,ee.width,ee.height,1,ae,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,V.depth,ae,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,te,ee.width,ee.height,V.depth,0,ee.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?Re&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ee.width,ee.height,V.depth,ae,U,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,te,ee.width,ee.height,V.depth,0,ae,U,ee.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{re&&ue&&t.texStorage2D(n.TEXTURE_2D,Xe,te,me[0].width,me[0].height);for(let ce=0,Ie=me.length;ce<Ie;ce++)ee=me[ce],b.format!==Dn?ae!==null?re?Re&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ae,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,te,ee.width,ee.height,0,ee.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?Re&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ee.width,ee.height,ae,U,ee.data):t.texImage2D(n.TEXTURE_2D,ce,te,ee.width,ee.height,0,ae,U,ee.data)}else if(b.isDataArrayTexture)if(re){if(ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,te,V.width,V.height,V.depth),Re)if(b.layerUpdates.size>0){const ce=Nh(V.width,V.height,b.format,b.type);for(const Ie of b.layerUpdates){const Ve=V.data.subarray(Ie*ce/V.data.BYTES_PER_ELEMENT,(Ie+1)*ce/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ie,V.width,V.height,1,ae,U,Ve)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,ae,U,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,te,V.width,V.height,V.depth,0,ae,U,V.data);else if(b.isData3DTexture)re?(ue&&t.texStorage3D(n.TEXTURE_3D,Xe,te,V.width,V.height,V.depth),Re&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,ae,U,V.data)):t.texImage3D(n.TEXTURE_3D,0,te,V.width,V.height,V.depth,0,ae,U,V.data);else if(b.isFramebufferTexture){if(ue)if(re)t.texStorage2D(n.TEXTURE_2D,Xe,te,V.width,V.height);else{let ce=V.width,Ie=V.height;for(let Ve=0;Ve<Xe;Ve++)t.texImage2D(n.TEXTURE_2D,Ve,te,ce,Ie,0,ae,U,null),ce>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const ce=n.canvas;if(ce.hasAttribute("layoutsubtree")||ce.setAttribute("layoutsubtree","true"),V.parentNode!==ce){ce.appendChild(V),u.add(b),ce.onpaint=Ie=>{const Ve=Ie.changedElements;for(const _e of u)Ve.includes(_e.image)&&(_e.needsUpdate=!0)},ce.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const Ve=n.RGBA,_e=n.RGBA,ft=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Ve,_e,ft,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(me.length>0){if(re&&ue){const ce=Ne(me[0]);t.texStorage2D(n.TEXTURE_2D,Xe,te,ce.width,ce.height)}for(let ce=0,Ie=me.length;ce<Ie;ce++)ee=me[ce],re?Re&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ae,U,ee):t.texImage2D(n.TEXTURE_2D,ce,te,ae,U,ee);b.generateMipmaps=!1}else if(re){if(ue){const ce=Ne(V);t.texStorage2D(n.TEXTURE_2D,Xe,te,ce.width,ce.height)}Re&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae,U,V)}else t.texImage2D(n.TEXTURE_2D,0,te,ae,U,V);w(b)&&b.mipmapsAutoUpdate===!0&&M(O),ie.__version=j.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Oe(N,b,I){if(b.image.length!==6)return;const O=Ze(N,b),k=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+I);const j=i.get(k);if(k.version!==j.__version||O===!0){t.activeTexture(n.TEXTURE0+I);const ie=tt.getPrimaries(tt.workingColorSpace),Y=b.colorSpace===Nn?null:tt.getPrimaries(b.colorSpace),V=b.colorSpace===Nn||ie===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const ae=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!ae&&!U?te[_e]=_(b.image[_e],!0,s.maxCubemapSize):te[_e]=U?b.image[_e].image:b.image[_e],te[_e]=Ae(b,te[_e]);const ee=te[0],me=r.convert(b.format,b.colorSpace),re=r.convert(b.type);let ue=A(b.internalFormat,me,re,b.normalized,b.colorSpace);const Re=b.isVideoTexture!==!0,Xe=j.__version===void 0||O===!0,ce=k.dataReady;let Ie=x(b,ee);Ye(n.TEXTURE_CUBE_MAP,b);let Ve;if(b.isDepthTexture){if(ue=v(b.format===Zn,b.type),Xe)if(Re)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ue,ee.width,ee.height);else for(let _e=0;_e<6;_e++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,ee.width,ee.height,0,me,re,null)}else if(ae){Re&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ue,ee.width,ee.height);for(let _e=0;_e<6;_e++){Ve=te[_e].mipmaps;for(let ft=0;ft<Ve.length;ft++){const Bt=Ve[ft];b.format!==Dn?me!==null?Re?ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Bt.width,Bt.height,me,Bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,ue,Bt.width,Bt.height,0,Bt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,0,0,Bt.width,Bt.height,me,re,Bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft,ue,Bt.width,Bt.height,0,me,re,Bt.data)}}}else{if(Ve=b.mipmaps,Re&&Xe){Ve.length>0&&Ie++;const _e=Ne(te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ie,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(U){Re?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,me,re,te[_e].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,te[_e].width,te[_e].height,0,me,re,te[_e].data);for(let ft=0;ft<Ve.length;ft++){const ni=Ve[ft].image[_e].image;Re?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,ni.width,ni.height,me,re,ni.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,ue,ni.width,ni.height,0,me,re,ni.data)}}else{Re?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,me,re,te[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,me,re,te[_e]);for(let ft=0;ft<Ve.length;ft++){const Bt=Ve[ft];Re?ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,0,0,me,re,Bt.image[_e]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ft+1,ue,me,re,Bt.image[_e])}}}w(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),j.__version=k.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function Ue(N,b,I,O,k,j){const ie=r.convert(I.format,I.colorSpace),Y=r.convert(I.type),V=A(I.internalFormat,ie,Y,I.normalized,I.colorSpace),ae=i.get(b),U=i.get(I);if(U.__renderTarget=b,!ae.__hasExternalTextures){const te=Math.max(1,b.width>>j),ee=Math.max(1,b.height>>j);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,j,V,te,ee,b.depth,0,ie,Y,null):t.texImage2D(k,j,V,te,ee,0,ie,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,O,k,U.__webglTexture,0,ct(b)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,O,k,U.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(N,b,I){if(n.bindRenderbuffer(n.RENDERBUFFER,N),b.depthBuffer){const O=b.depthTexture,k=O&&O.isDepthTexture?O.type:null,j=v(b.stencilBuffer,k),ie=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(b),j,b.width,b.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(b),j,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,j,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,N)}else{const O=b.textures;for(let k=0;k<O.length;k++){const j=O[k],ie=r.convert(j.format,j.colorSpace),Y=r.convert(j.type),V=A(j.internalFormat,ie,Y,j.normalized,j.colorSpace);pe(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ct(b),V,b.width,b.height):I?n.renderbufferStorageMultisample(n.RENDERBUFFER,ct(b),V,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,V,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(N,b,I){const O=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const k=i.get(b.depthTexture);k.__renderTarget=b;const j=O?b.depthTexture.image[0]:b.depthTexture.image;(!k.__webglTexture||j.width!==b.width||j.height!==b.height)&&(j.width=b.width,j.height=b.height,b.depthTexture.needsUpdate=!0),O?fe(b.depthTexture,0):he(b.depthTexture,0);const ie=k.__webglTexture,Y=ct(b),V=O?n.TEXTURE_CUBE_MAP_POSITIVE_X+I:n.TEXTURE_2D,ae=b.depthTexture.format===Zn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===vi)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,V,ie,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ae,V,ie,0);else if(b.depthTexture.format===Zn)pe(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ae,V,ie,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,ae,V,ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(N){const b=i.get(N),I=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){const O=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),O){const k=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,O.removeEventListener("dispose",k)};O.addEventListener("dispose",k),b.__depthDisposeCallback=k}b.__boundDepthTexture=O}if(N.depthTexture&&!b.__autoAllocateDepthBuffer)if(I)for(let O=0;O<6;O++)ke(b.__webglFramebuffer[O],N,O);else N.texture.mipmaps.length>0?ke(b.__webglFramebuffer[0],N,0):ke(b.__webglFramebuffer,N,0);else if(I){b.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[O]),b.__webglDepthbuffer[O]===void 0)b.__webglDepthbuffer[O]=n.createRenderbuffer(),ot(b.__webglDepthbuffer[O],N,!1);else{const k=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer[O];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,j)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ot(b.__webglDepthbuffer,N,!1);else{const k=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,j)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function lt(N,b,I){const O=i.get(N);b!==void 0&&Ue(O.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),I!==void 0&&je(N)}function Mt(N){const b=N.texture,I=i.get(N),O=i.get(b);N.addEventListener("dispose",P),C(N);const k=N.textures,j=N.isWebGLCubeRenderTarget===!0,ie=k.length>1;if(ie||(O.__webglTexture===void 0&&(O.__webglTexture=n.createTexture()),O.__version=b.version,a.memory.textures++),j){I.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0){I.__webglFramebuffer[Y]=[];for(let V=0;V<b.mipmaps.length;V++)I.__webglFramebuffer[Y][V]=n.createFramebuffer()}else I.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(b.mipmaps.length>0){I.__webglFramebuffer=[];for(let Y=0;Y<b.mipmaps.length;Y++)I.__webglFramebuffer[Y]=n.createFramebuffer()}else I.__webglFramebuffer=n.createFramebuffer();if(ie)for(let Y=0,V=k.length;Y<V;Y++){const ae=i.get(k[Y]);ae.__webglTexture===void 0&&(ae.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&pe(N)===!1){I.__webglMultisampledFramebuffer=n.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let Y=0;Y<k.length;Y++){const V=k[Y];I.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,I.__webglColorRenderbuffer[Y]);const ae=r.convert(V.format,V.colorSpace),U=r.convert(V.type),te=A(V.internalFormat,ae,U,V.normalized,V.colorSpace,N.isXRRenderTarget===!0),ee=ct(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,te,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,I.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(I.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(I.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,b);for(let Y=0;Y<6;Y++)if(b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)Ue(I.__webglFramebuffer[Y][V],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,V);else Ue(I.__webglFramebuffer[Y],N,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);w(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ie){for(let Y=0,V=k.length;Y<V;Y++){const ae=k[Y],U=i.get(ae);let te=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(te=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(te,U.__webglTexture),Ye(te,ae),Ue(I.__webglFramebuffer,N,ae,n.COLOR_ATTACHMENT0+Y,te,0),w(ae)&&M(te)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,O.__webglTexture),Ye(Y,b),b.mipmaps.length>0)for(let V=0;V<b.mipmaps.length;V++)Ue(I.__webglFramebuffer[V],N,b,n.COLOR_ATTACHMENT0,Y,V);else Ue(I.__webglFramebuffer,N,b,n.COLOR_ATTACHMENT0,Y,0);w(b)?M(Y):b.mipmaps.length>0&&n.texParameteri(Y,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&je(N)}function z(N){const b=N.textures;for(let I=0,O=b.length;I<O;I++){const k=b[I];if(w(k)&&k.mipmapsAutoUpdate===!0){const j=R(N),ie=i.get(k).__webglTexture;t.bindTexture(j,ie),M(j),t.unbindTexture()}}}const vt=[];function Ke(N){if(N.samples>0){if(pe(N)===!1){const b=N.textures,I=N.width,O=N.height;let k=n.COLOR_BUFFER_BIT;const j=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ie=i.get(N),Y=b.length>1;if(Y)for(let ae=0;ae<b.length;ae++)t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ie.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglFramebuffer);for(let ae=0;ae<b.length;ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);const U=i.get(b[ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,U,0)}n.blitFramebuffer(0,0,I,O,0,0,I,O,k,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+ae),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&vt.push(j),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ae=0;ae<b.length;ae++){t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,ie.__webglColorRenderbuffer[ae]);const U=i.get(b[ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.TEXTURE_2D,U,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ie.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){const b=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ct(N){return Math.min(s.maxSamples,N.samples)}function pe(N){const b=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function dt(N){const b=a.render.frame;h.get(N)!==b&&(h.set(N,b),N.update())}function Ae(N,b){const I=N.colorSpace,O=N.format,k=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||I!==or&&I!==Nn&&(tt.getTransfer(I)===ut?(O!==Dn||k!==fn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",I)),b}function Ne(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=F,this.getTextureUnits=$,this.setTextureUnits=ne,this.setTexture2D=he,this.setTexture2DArray=de,this.setTexture3D=we,this.setTextureCube=fe,this.rebindTextures=lt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=pe,this.dispose=G}function Jx(n,e){function t(i,s=Nn){let r;const a=tt.getTransfer(s);if(i===fn)return n.UNSIGNED_BYTE;if(i===Yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zu)return n.BYTE;if(i===Gu)return n.SHORT;if(i===ar)return n.UNSIGNED_SHORT;if(i===$l)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===an)return n.FLOAT;if(i===Ft)return n.HALF_FLOAT;if(i===Wu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Dn)return n.RGBA;if(i===vi)return n.DEPTH_COMPONENT;if(i===Zn)return n.DEPTH_STENCIL;if(i===Fa)return n.RED;if(i===Kl)return n.RED_INTEGER;if(i===zi)return n.RG;if(i===Jl)return n.RG_INTEGER;if(i===jl)return n.RGBA_INTEGER;if(i===ua||i===da||i===fa||i===pa)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zo||i===Ko||i===Jo||i===jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qo||i===el||i===tl||i===nl||i===il||i===Ma||i===sl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qo||i===el)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nl)return r.COMPRESSED_R11_EAC;if(i===il)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===sl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===rl||i===al||i===ol||i===ll||i===cl||i===hl||i===ul||i===dl||i===fl||i===pl||i===ml||i===gl||i===vl||i===xl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===rl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===cl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ul)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ml)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_l||i===yl||i===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===_l)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wl||i===bl||i===wa||i===Sl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const jx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qx=`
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

}`;class e_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ad(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ht({vertexShader:jx,fragmentShader:Qx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oe(new _n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t_ extends Wi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,m=null;const y=typeof XRWebGLBinding<"u",g=new e_,p={},_=t.getContextAttributes();let w=null,M=null;const R=[],A=[],v=new Te;let x=null,C=null;const S=new dn;S.viewport=new At;const T=new dn;T.viewport=new At;const P=[S,T],D=new hm;let L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=R[J];return he===void 0&&(he=new lo,R[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=R[J];return he===void 0&&(he=new lo,R[J]=he),he.getGripSpace()},this.getHand=function(J){let he=R[J];return he===void 0&&(he=new lo,R[J]=he),he.getHandSpace()};function q(J){const he=A.indexOf(J.inputSource);if(he===-1)return;const de=R[he];de!==void 0&&(de.update(J.inputSource,J.frame,c||a),de.dispatchEvent({type:J.type,data:J.inputSource}))}function H(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",se);for(let J=0;J<R.length;J++){const he=A[J];he!==null&&(A[J]=null,R[J].disconnect(he))}L=null,G=null,g.reset();for(const J in p)delete p[J];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,M=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(v.width,v.height,!1),C!==null){const J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",H),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(v),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,we=null,fe=null;_.depth&&(fe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?Zn:vi,we=_.stencil?Bi:On);const Le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new jt(d.textureWidth,d.textureHeight,{format:Dn,type:fn,depthTexture:new Gi(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new jt(f.framebufferWidth,f.framebufferHeight,{format:Dn,type:fn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function se(J){for(let he=0;he<J.removed.length;he++){const de=J.removed[he],we=A.indexOf(de);we>=0&&(A[we]=null,R[we].disconnect(de))}for(let he=0;he<J.added.length;he++){const de=J.added[he];let we=A.indexOf(de);if(we===-1){for(let Le=0;Le<R.length;Le++)if(Le>=A.length){A.push(de),we=Le;break}else if(A[Le]===null){A[Le]=de,we=Le;break}if(we===-1)break}const fe=R[we];fe&&fe.connect(de)}}function X(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let he=J.near,de=J.far;g.texture!==null&&(g.depthNear>0&&(he=g.depthNear),g.depthFar>0&&(de=g.depthFar)),D.near=T.near=S.near=he,D.far=T.far=S.far=de,(L!==D.near||G!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),L=D.near,G=D.far),D.layers.mask=J.layers.mask|6,S.layers.mask=D.layers.mask&-5,T.layers.mask=D.layers.mask&-3;const we=J.parent,fe=D.cameras;X(D,we);for(let Le=0;Le<fe.length;Le++)X(fe[Le],we);D.projectionMatrix.copy(S.projectionMatrix),D.projectionMatrixInverse.copy(S.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),F(J,D,we)};function F(J,he,de){de===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(de.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=hr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(J){return p[J]};let $=null;function ne(J,he){if(h=he.getViewerPose(c||a),m=he,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let we=!1;de.length!==D.cameras.length&&(D.cameras.length=0,we=!0);for(let Pe=0;Pe<de.length;Pe++){const Ye=de[Pe];let Ze=null;if(f!==null)Ze=f.getViewport(Ye);else{const gt=u.getViewSubImage(d,Ye);Ze=gt.viewport,Pe===0&&(e.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),e.setRenderTarget(M))}let ze=P[Pe];ze===void 0&&(ze=new dn,ze.layers.enable(Pe),ze.viewport=new At,P[Pe]=ze),ze.matrix.fromArray(Ye.transform.matrix),ze.matrix.decompose(ze.position,ze.quaternion,ze.scale),ze.projectionMatrix.fromArray(Ye.projectionMatrix),ze.projectionMatrixInverse.copy(ze.projectionMatrix).invert(),ze.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Pe===0&&(D.matrix.copy(ze.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),we===!0&&D.cameras.push(ze)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();const Pe=u.getDepthInformation(de[0]);Pe&&Pe.isValid&&Pe.texture&&g.init(Pe,s.renderState)}if(fe&&fe.includes("camera-access")&&y){e.state.unbindTexture(),u=i.getBinding();for(let Pe=0;Pe<de.length;Pe++){const Ye=de[Pe].camera;if(Ye){let Ze=p[Ye];Ze||(Ze=new ad,p[Ye]=Ze);const ze=u.getCameraImage(Ye);Ze.sourceTexture=ze}}}}for(let de=0;de<R.length;de++){const we=A[de],fe=R[de];we!==null&&fe!==void 0&&fe.update(we,he,c||a)}$&&$(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),m=null}const le=new pd;le.setAnimationLoop(ne),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}}const n_=new at,Sd=new He;Sd.set(-1,0,0,0,1,0,0,0,1);function i_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,od(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,w,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,M)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,w):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===on&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===on&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),w=_.envMap,M=_.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(n_.makeRotationFromEuler(M)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sd),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,w){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=w*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function s_(n,e,t,i){let s={},r={};function a(_,w){const M=w.program;i.uniformBlockBinding(_,M,s[_.id])}function o(_,w){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",g));const R=w.program;i.updateUBOMapping(_,R);const A=e.render.frame;r[_.id]!==A&&(c(_),r[_.id]=A)}function l(_){const w=n.createBuffer(),M=_.__size,R=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,M,R),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(_){const w=s[_.id],M=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let A=0,v=M.length;A<v;A++){const x=M[A];if(Array.isArray(x))for(let C=0,S=x.length;C<S;C++)h(x[C],A,C,R);else h(x,A,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,w,M,R){if(d(_,w,M,R)===!0){const A=_.__offset,v=_.value;if(Array.isArray(v)){let x=0;for(let C=0;C<v.length;C++){const S=v[C],T=y(S,!0);u(S,_.__data,x),x+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,_.__data)}}function u(_,w,M){typeof _=="number"||typeof _=="boolean"?w[M]=_:_.isMatrix3?(w[M]=_.elements[0],w[M+1]=_.elements[1],w[M+2]=_.elements[2],w[M+3]=0,w[M+4]=_.elements[3],w[M+5]=_.elements[4],w[M+6]=_.elements[5],w[M+7]=0,w[M+8]=_.elements[6],w[M+9]=_.elements[7],w[M+10]=_.elements[8],w[M+11]=0):ArrayBuffer.isView(_)?w.set(_.subarray(0,w.length-M),M):_.toArray(w,M)}function d(_,w,M,R){const A=_.value,v=w+"_"+M;if(Array.isArray(A)){R[v]===void 0&&(R[v]=[]);const x=R[v];let C=!1;for(let S=0;S<A.length;S++)f(A[S],x,S)===!0&&(C=!0);return C}return f(A,R,v)}function f(_,w,M){if(w[M]===void 0)return typeof _=="number"||typeof _=="boolean"?w[M]=_:ArrayBuffer.isView(_)?w[M]=_.slice():w[M]=_.clone(),!0;{const R=w[M];if(typeof _=="number"||typeof _=="boolean"){if(R!==_)return w[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(R.equals(_)===!1)return R.copy(_),!0}}return!1}function m(_){const w=_.uniforms;let M=0;const R=16;for(let v=0,x=w.length;v<x;v++){const C=Array.isArray(w[v])?w[v]:[w[v]];for(let S=0,T=C.length;S<T;S++){const P=C[S],D=Array.isArray(P.value)?P.value:[P.value],L=Array.isArray(w[v])||Array.isArray(P.value);let G=M;for(let H=0,se=D.length;H<se;H++){const X=D[H],F=y(X,L),$=M%R,ne=$%F.boundary,le=$+ne;M+=ne,le!==0&&R-le<F.storage&&(M+=R-le),H===0&&(G=M),M+=F.storage}const q=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new q((M-G)/Float32Array.BYTES_PER_ELEMENT),P.__offset=G}}const A=M%R;return A>0&&(M+=R-A),_.__size=M,_.__cache={},this}function y(_,w){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),w===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){const w=_.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}const r_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Rn=null;function a_(){return Rn===null&&(Rn=new ur(r_,16,16,zi,Ft),Rn.name="DFG_LUT",Rn.minFilter=Ut,Rn.magFilter=Ut,Rn.wrapS=En,Rn.wrapT=En,Rn.generateMipmaps=!1,Rn.needsUpdate=!0),Rn}class Ed{constructor(e={}){const{canvas:t=ap(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=fn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const y=f,g=new Set([jl,Jl,Kl]),p=new Set([fn,On,ar,Bi,Yl,Zl]),_=new Uint32Array(4),w=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let R=null,A=null;const v=[],x=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const S=this;let T=!1,P=null,D=null,L=null,G=null;this._outputColorSpace=wt;let q=0,H=0,se=null,X=-1,F=null;const $=new At,ne=new At;let le=null;const J=new Be(0);let he=0,de=t.width,we=t.height,fe=1,Le=null,nt=null;const Pe=new At(0,0,de,we),Ye=new At(0,0,de,we);let Ze=!1;const ze=new dr,gt=new oc;let _t=!1,Oe=!1;const Ue=new at,ot=new W,ke=new At,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function Mt(){return se===null?fe:1}let z=i;function vt(E,B){return t.getContext(E,B)}let Ke,ct,pe,dt,Ae,Ne,N,b,I,O,k,j,ie,Y,V,ae,U,te,ee,me,re,ue,Re;try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${zl}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ve,!1),t.addEventListener("webglcontextcreationerror",_e,!1),z===null){const B="webgl2";if(z=vt(B,E),z===null)throw vt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(E){throw t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),it("WebGLRenderer: "+E.message),E}function Xe(){Ke=new hv(z),Ke.init(),re=new Jx(z,Ke),ct=new Qg(z,Ke,e,re),pe=new Zx(z,Ke),ct.reversedDepthBuffer&&d&&pe.buffers.depth.setReversed(!0),D=z.createFramebuffer(),L=z.createFramebuffer(),G=z.createFramebuffer(),dt=new fv(z),Ae=new Ux,Ne=new Kx(z,Ke,pe,Ae,ct,re,dt),N=new cv(S),b=new mm(z),ue=new Jg(z,b),I=new uv(z,b,dt,ue),O=new mv(z,I,b,ue,dt),te=new pv(z,ct,Ne),V=new ev(Ae),k=new Dx(S,N,Ke,ct,ue,V),j=new i_(S,Ae),ie=new kx,Y=new Vx(Ke),U=new Kg(S,N,pe,O,m,l),ae=new Yx(S,O,ct),Re=new s_(z,dt,ct,pe),ee=new jg(z,Ke,dt),me=new dv(z,Ke,dt),dt.programs=k.programs,S.capabilities=ct,S.extensions=Ke,S.properties=Ae,S.renderLists=ie,S.shadowMap=ae,S.state=pe,S.info=dt}y!==fn&&(C=new vv(y,t.width,t.height,o,s,r));const ce=new t_(S,z);this.xr=ce,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const E=Ke.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Ke.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(E){E!==void 0&&(fe=E,this.setSize(de,we,!1))},this.getSize=function(E){return E.set(de,we)},this.setSize=function(E,B,Q=!0){if(ce.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}de=E,we=B,t.width=Math.floor(E*fe),t.height=Math.floor(B*fe),Q===!0&&(t.style.width=E+"px",t.style.height=B+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(de*fe,we*fe).floor()},this.setDrawingBufferSize=function(E,B,Q){de=E,we=B,fe=Q,t.width=Math.floor(E*Q),t.height=Math.floor(B*Q),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(y===fn){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy($)},this.getViewport=function(E){return E.copy(Pe)},this.setViewport=function(E,B,Q,Z){E.isVector4?Pe.set(E.x,E.y,E.z,E.w):Pe.set(E,B,Q,Z),pe.viewport($.copy(Pe).multiplyScalar(Mt()).round())},this.getScissor=function(E){return E.copy(Ye)},this.setScissor=function(E,B,Q,Z){E.isVector4?Ye.set(E.x,E.y,E.z,E.w):Ye.set(E,B,Q,Z),pe.scissor(ne.copy(Ye).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(E){pe.setScissorTest(Ze=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){nt=E},this.getClearColor=function(E){return E.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,Q=!0){let Z=0;if(E){let K=!1;if(se!==null){const ve=se.texture.format;K=g.has(ve)}if(K){const ve=se.texture.type,be=p.has(ve),ge=U.getClearColor(),Me=U.getClearAlpha(),Ce=ge.r,Ge=ge.g,Qe=ge.b;be?(_[0]=Ce,_[1]=Ge,_[2]=Qe,_[3]=Me,z.clearBufferuiv(z.COLOR,0,_)):(w[0]=Ce,w[1]=Ge,w[2]=Qe,w[3]=Me,z.clearBufferiv(z.COLOR,0,w))}else Z|=z.COLOR_BUFFER_BIT}B&&(Z|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(Z|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&z.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),P=E},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ve,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),U.dispose(),ie.dispose(),Y.dispose(),Ne.dispose(),Ae.dispose(),N.dispose(),O.dispose(),I.dispose(),ue.dispose(),Re.dispose(),k.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Pc),ce.removeEventListener("sessionend",Lc),bi.stop()};function Ie(E){E.preventDefault(),Ea("WebGLRenderer: Context Lost."),T=!0}function Ve(){Ea("WebGLRenderer: Context Restored."),T=!1;const E=dt.autoReset,B=ae.enabled,Q=ae.autoUpdate,Z=ae.needsUpdate,K=ae.type;Xe(),dt.autoReset=E,ae.enabled=B,ae.autoUpdate=Q,ae.needsUpdate=Z,ae.type=K}function _e(E){it("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ft(E){const B=E.target;B.removeEventListener("dispose",ft),Bt(B)}function Bt(E){ni(E),Ae.remove(E)}function ni(E){const B=Ae.get(E).programs;B!==void 0&&(B.forEach(function(Q){k.releaseProgram(Q)}),E.isShaderMaterial&&k.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,Q,Z,K,ve){B===null&&(B=je);const be=K.isMesh&&K.matrixWorld.determinantAffine()<0,ge=ef(E,B,Q,Z,K);pe.setMaterial(Z,be);let Me=Q.index,Ce=1;if(Z.wireframe===!0){if(Me=I.getWireframeAttribute(Q),Me===void 0)return;Ce=2}const Ge=Q.drawRange,Qe=Q.attributes.position;let Se=Ge.start*Ce,et=(Ge.start+Ge.count)*Ce;ve!==null&&(Se=Math.max(Se,ve.start*Ce),et=Math.min(et,(ve.start+ve.count)*Ce)),Me!==null?(Se=Math.max(Se,0),et=Math.min(et,Me.count)):Qe!=null&&(Se=Math.max(Se,0),et=Math.min(et,Qe.count));const Ct=et-Se;if(Ct<0||Ct===1/0)return;ue.setup(K,Z,ge,Q,Me);let yt,xt=ee;if(Me!==null&&(yt=b.get(Me),xt=me,xt.setIndex(yt)),K.isMesh)Z.wireframe===!0?(pe.setLineWidth(Z.wireframeLinewidth*Mt()),xt.setMode(z.LINES)):xt.setMode(z.TRIANGLES);else if(K.isLine){let $t=Z.linewidth;$t===void 0&&($t=1),pe.setLineWidth($t*Mt()),K.isLineSegments?xt.setMode(z.LINES):K.isLineLoop?xt.setMode(z.LINE_LOOP):xt.setMode(z.LINE_STRIP)}else K.isPoints?xt.setMode(z.POINTS):K.isSprite&&xt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))xt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const $t=K._multiDrawStarts,Ee=K._multiDrawCounts,Qt=K._multiDrawCount,ht=Me?b.get(Me).bytesPerElement:1,Si=Ae.get(Z).currentProgram.getUniforms();for(let Yt=0;Yt<Qt;Yt++)Si.setValue(z,"_gl_DrawID",Yt),xt.render($t[Yt]/ht,Ee[Yt])}else if(K.isInstancedMesh)xt.renderInstances(Se,Ct,K.count);else if(Q.isInstancedBufferGeometry){const $t=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ee=Math.min(Q.instanceCount,$t);xt.renderInstances(Se,Ct,Ee)}else xt.render(Se,Ct)};function Cc(E,B,Q,Z){P!==null&&E.isNodeMaterial&&P.setObject(Z,E),_t===!0&&V.setState(E,Q,!1),E.transparent===!0&&E.side===Nt&&E.forceSinglePass===!1?(E.side=on,E.needsUpdate=!0,Rs(E,B,Z),E.side=Oi,E.needsUpdate=!0,Rs(E,B,Z),E.side=Nt):Rs(E,B,Z)}this.compile=function(E,B,Q=null){Q===null&&(Q=E),P!==null&&P.renderStart(E,B,Q),A=Y.get(Q),A.init(B),x.push(A),Q.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),E!==Q&&E.traverseVisible(function(K){K.isLight&&K.layers.test(B.layers)&&(A.pushLight(K),K.castShadow&&A.pushShadow(K))}),A.setupLights(),P!==null&&P.updateLights(A.state.lightsArray),Oe=this.localClippingEnabled,_t=V.init(this.clippingPlanes,Oe),_t===!0&&V.setGlobalState(this.clippingPlanes,B),P!==null&&ae.render(A.state.shadowsArray,Q,B);const Z=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const ve=K.material;if(ve)if(Array.isArray(ve))for(let be=0;be<ve.length;be++){const ge=ve[be];Cc(ge,Q,B,K),Z.add(ge)}else Cc(ve,Q,B,K),Z.add(ve)}),A=x.pop(),P!==null&&P.renderEnd(),Z},this.compileAsync=function(E,B,Q=null){const Z=this.compile(E,B,Q);return new Promise(K=>{function ve(){if(Z.forEach(function(be){const Me=Ae.get(be).currentProgram;(Me===void 0||Me.isReady())&&Z.delete(be)}),Z.size===0){K(E);return}setTimeout(ve,10)}Ke.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Za=null;function jd(E){Za&&Za(E)}function Pc(){bi.stop()}function Lc(){bi.start()}const bi=new pd;bi.setAnimationLoop(jd),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(E){Za=E,ce.setAnimationLoop(E),E===null?bi.stop():bi.start()},ce.addEventListener("sessionstart",Pc),ce.addEventListener("sessionend",Lc),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(E,B);const Q=ce.enabled===!0&&ce.isPresenting===!0,Z=C!==null&&(se===null||Q)&&C.begin(S,se);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(B),B=ce.getCamera()),E.isScene===!0&&E.onBeforeRender(S,E,B,se),A=Y.get(E,x.length),A.init(B),A.state.textureUnits=Ne.getTextureUnits(),x.push(A),Ue.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):ze.setFromProjectionMatrix(Ue,Tn,B.reversedDepth),Oe=this.localClippingEnabled,_t=V.init(this.clippingPlanes,Oe),R=ie.get(E,v.length),R.init(),v.push(R),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){const be=S.xr.getDepthSensingMesh();be!==null&&Ka(be,B,-1/0,S.sortObjects)}Ka(E,B,0,S.sortObjects),R.finish(),P!==null&&P.updateLights(A.state.lightsArray),S.sortObjects===!0&&R.sort(Le,nt),lt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,lt&&U.addToRenderList(R,E),this.info.autoReset===!0&&this.info.reset(),_t===!0&&V.beginShadows();const K=A.state.shadowsArray;if(ae.render(K,E,B),_t===!0&&V.endShadows(),(Z&&C.hasRenderPass())===!1){const be=R.opaque,ge=R.transmissive;if(A.setupLights(),B.isArrayCamera){const Me=B.cameras;if(ge.length>0)for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){const Qe=Me[Ce];Ic(be,ge,E,Qe)}lt&&U.render(E);for(let Ce=0,Ge=Me.length;Ce<Ge;Ce++){const Qe=Me[Ce];Nc(R,E,Qe,Qe.viewport)}}else ge.length>0&&Ic(be,ge,E,B),lt&&U.render(E),Nc(R,E,B)}se!==null&&H===0&&(Ne.updateMultisampleRenderTarget(se),Ne.updateRenderTargetMipmap(se)),Z&&C.end(S),E.isScene===!0&&E.onAfterRender(S,E,B),ue.resetDefaultState(),X=-1,F=null,x.pop(),x.length>0?(A=x[x.length-1],Ne.setTextureUnits(A.state.textureUnits),_t===!0&&V.setGlobalState(S.clippingPlanes,A.state.camera)):A=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,P!==null&&P.renderEnd()};function Ka(E,B,Q,Z){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)Q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)A.pushLight(E),E.castShadow&&A.pushShadow(E);else if(E.isSprite){const be=B.isArrayCamera?gt:ze;if(!E.frustumCulled||E.intersectsFrustum(be)){Z&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);const ge=O.update(E),Me=E.material;Me.visible&&R.push(E,ge,Me,Q,ke.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){const be=B.isArrayCamera?gt:ze;if(!E.frustumCulled||E.intersectsFrustum(be)){const ge=O.update(E),Me=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(Me)){const Ce=ge.groups;for(let Ge=0,Qe=Ce.length;Ge<Qe;Ge++){const Se=Ce[Ge],et=Me[Se.materialIndex];et&&et.visible&&R.push(E,ge,et,Q,ke.z,Se,B)}}else Me.visible&&R.push(E,ge,Me,Q,ke.z,null,B)}}}const ve=E.children;for(let be=0,ge=ve.length;be<ge;be++)Ka(ve[be],B,Q,Z)}function Nc(E,B,Q,Z){const{opaque:K,transmissive:ve,transparent:be}=E;A.setupLightsView(Q),_t===!0&&V.setGlobalState(S.clippingPlanes,Q),Z&&pe.viewport($.copy(Z)),K.length>0&&br(K,B,Q),ve.length>0&&br(ve,B,Q),be.length>0&&br(be,B,Q),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Ic(E,B,Q,Z){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[Z.id]===void 0){const Se=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[Z.id]=new jt(1,1,{generateMipmaps:!0,type:Se?Ft:fn,minFilter:Yn,samples:Math.max(4,ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}const ve=A.state.transmissionRenderTarget[Z.id],be=Z.viewport||$;ve.setSize(be.z*S.transmissionResolutionScale,be.w*S.transmissionResolutionScale);const ge=S.getRenderTarget(),Me=S.getActiveCubeFace(),Ce=S.getActiveMipmapLevel();S.setRenderTarget(ve),S.getClearColor(J),he=S.getClearAlpha(),he<1&&S.setClearColor(16777215,.5),S.clear(),lt&&U.render(Q);const Ge=S.toneMapping;S.toneMapping=Jn;const Qe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),A.setupLightsView(Z),_t===!0&&V.setGlobalState(S.clippingPlanes,Z),br(E,Q,Z),Ne.updateMultisampleRenderTarget(ve),Ne.updateRenderTargetMipmap(ve),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let Se=!1;for(let et=0,Ct=B.length;et<Ct;et++){const yt=B[et],{object:xt,geometry:$t,material:Ee,group:Qt}=yt;if(Ee.side===Nt&&xt.layers.test(Z.layers)){const ht=Ee.side;Ee.side=on,Ee.needsUpdate=!0,Dc(xt,Q,Z,$t,Ee,Qt),Ee.side=ht,Ee.needsUpdate=!0,Se=!0}}Se===!0&&(Ne.updateMultisampleRenderTarget(ve),Ne.updateRenderTargetMipmap(ve))}S.setRenderTarget(ge,Me,Ce),S.setClearColor(J,he),Qe!==void 0&&(Z.viewport=Qe),S.toneMapping=Ge}function br(E,B,Q){const Z=B.isScene===!0?B.overrideMaterial:null;for(let K=0,ve=E.length;K<ve;K++){const be=E[K],{object:ge,geometry:Me,group:Ce}=be;let Ge=be.material;Ge.allowOverride===!0&&Z!==null&&(Ge=Z),ge.layers.test(Q.layers)&&Dc(ge,B,Q,Me,Ge,Ce)}}function Dc(E,B,Q,Z,K,ve){P!==null&&K.isNodeMaterial&&P.setObject(E,K),E.onBeforeRender(S,B,Q,Z,K,ve),E.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(S,B,Q,Z,E,ve),K.transparent===!0&&K.side===Nt&&K.forceSinglePass===!1?(K.side=on,K.needsUpdate=!0,S.renderBufferDirect(Q,B,Z,K,E,ve),K.side=Oi,K.needsUpdate=!0,S.renderBufferDirect(Q,B,Z,K,E,ve),K.side=Nt):S.renderBufferDirect(Q,B,Z,K,E,ve),E.onAfterRender(S,B,Q,Z,K,ve)}function Uc(E){let B=0;for(const Q of E)Q.texture!==null&&B++;return B}function Rs(E,B,Q){B.isScene!==!0&&(B=je);const Z=Ae.get(E),K=A.state.lights,ve=A.state.shadowsArray,be=K.state.version,ge=k.getParameters(E,K.state,ve,B,Q,A.state.lightProbeGridArray),Me=k.getProgramCacheKey(ge);let Ce=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;const Ge=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=N.get(E.envMap||Z.environment,Ge),Z.envMapRotation=Z.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ce===void 0&&(E.addEventListener("dispose",ft),Ce=new Map,Z.programs=Ce,Z.programVariants=new Map);let Qe=Ce.get(Me);if(Qe!==void 0){if(Z.currentProgram===Qe&&Z.lightsStateVersion===be)return kc(E,ge),Qe}else ge.uniforms=k.getUniforms(E),P!==null&&E.isNodeMaterial&&P.build(E,Q,ge),E.onBeforeCompile(ge,S),Qe=k.acquireProgram(ge,Me),Ce.set(Me,Qe),Z.uniforms=ge.uniforms;const Se=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Se.clippingPlanes=V.uniform),kc(E,ge),Z.needsLights=nf(E),Z.lightsStateVersion=be,Z.needsLights&&(Se.ambientLightColor.value=K.state.ambient,Se.lightProbe.value=K.state.probe,Se.sunLights.value=K.state.sun,Se.sunLightShadows.value=K.state.sunShadow,Se.directionalLights.value=K.state.directional,Se.directionalLightShadows.value=K.state.directionalShadow,Se.spotLights.value=K.state.spot,Se.spotLightShadows.value=K.state.spotShadow,Se.rectAreaLights.value=K.state.rectArea,Se.ltc_1.value=K.state.rectAreaLTC1,Se.ltc_2.value=K.state.rectAreaLTC2,Se.pointLights.value=K.state.point,Se.pointLightShadows.value=K.state.pointShadow,Se.hemisphereLights.value=K.state.hemi,Se.sunShadowMatrix.value=K.state.sunShadowMatrix,Se.sunShadowCascade.value=K.state.sunShadowCascade,Se.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Se.spotLightMatrix.value=K.state.spotLightMatrix,Se.spotLightMap.value=K.state.spotLightMap,Se.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=Uc(A.state.lightProbeGridArray),Z.currentProgram=Qe,Z.uniformsList=null,Qe}function Qd(E,B,Q,Z,K){const ve=Ae.get(E),be=ve.currentProgram.id+","+Z+","+K;let ge=ve.programVariants.get(be);return ge===void 0?(ge=Rs(E,B,Q),ve.programVariants.set(be,ge)):(ve.currentProgram=ge,ve.uniformsList=null,ve.outputColorSpace=Z,ve.toneMapping=K),ge}function Fc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=ga.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function kc(E,B){const Q=Ae.get(E);Q.outputColorSpace=B.outputColorSpace,Q.batching=B.batching,Q.batchingColor=B.batchingColor,Q.instancing=B.instancing,Q.instancingColor=B.instancingColor,Q.instancingMorph=B.instancingMorph,Q.skinning=B.skinning,Q.morphTargets=B.morphTargets,Q.morphNormals=B.morphNormals,Q.morphColors=B.morphColors,Q.morphTargetsCount=B.morphTargetsCount,Q.numClippingPlanes=B.numClippingPlanes,Q.numIntersection=B.numClipIntersection,Q.vertexAlphas=B.vertexAlphas,Q.vertexTangents=B.vertexTangents,Q.toneMapping=B.toneMapping}function ef(E,B,Q,Z,K){B.isScene!==!0&&(B=je),Ne.resetTextureUnits();const ve=B.fog,be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,ge=se===null?S.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:tt.workingColorSpace,Me=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Ce=N.get(Z.envMap||be,Me),Ge=Z.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,Qe=!!Q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Se=!!Q.morphAttributes.position,et=!!Q.morphAttributes.normal,Ct=!!Q.morphAttributes.color;let yt=Jn;Z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(yt=S.toneMapping);const xt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,$t=xt!==void 0?xt.length:0,Ee=Ae.get(Z),Qt=A.state.lights;if(_t===!0&&(Oe===!0||E!==F)){const bt=E===F&&Z.id===X;V.setState(Z,E,bt)}let ht=!1,Si=!1;Z.version===Ee.__version?Ee.needsLights&&Ee.lightsStateVersion!==Qt.state.version||K.isBatchedMesh&&Ee.batching===!1||!K.isBatchedMesh&&Ee.batching===!0||K.isBatchedMesh&&Ee.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ee.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ee.instancing===!1||!K.isInstancedMesh&&Ee.instancing===!0||K.isSkinnedMesh&&Ee.skinning===!1||!K.isSkinnedMesh&&Ee.skinning===!0||K.isInstancedMesh&&Ee.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ee.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ee.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ee.instancingMorph===!1&&K.morphTexture!==null||Ee.envMap!==Ce||Z.fog===!0&&Ee.fog!==ve||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==V.numPlanes||Ee.numIntersection!==V.numIntersection)||Ee.vertexAlphas!==Ge||Ee.vertexTangents!==Qe||Ee.morphTargets!==Se||Ee.morphNormals!==et||Ee.morphColors!==Ct||Ee.morphTargetsCount!==$t||Ee.numLightProbeGrids!==Uc(A.state.lightProbeGridArray)?ht=!0:(Ee.outputColorSpace!==ge||Ee.toneMapping!==yt)&&(Si=!0):(ht=!0,Ee.__version=Z.version);let Yt=Ee.currentProgram;(ht===!0||Si===!0)&&(Yt=Si===!0?Qd(Z,B,K,ge,yt):Rs(Z,B,K),P&&Z.isNodeMaterial&&P.onUpdateProgram(Z,Yt,Ee));let Sr=!1,ii=!1,Ei=!1;const st=Yt.getUniforms(),Vt=Ee.uniforms;if(pe.useProgram(Yt.program)&&(Sr=!0,ii=!0,Ei=!0),Z.id!==X&&(X=Z.id,ii=!0),Sr||F!==E){pe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),st.setValue(z,"projectionMatrix",E.projectionMatrix),st.setValue(z,"viewMatrix",E.matrixWorldInverse);const zt=st.map.cameraPosition;zt!==void 0&&zt.setValue(z,ot.setFromMatrixPosition(E.matrixWorld)),ct.logarithmicDepthBuffer&&st.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&st.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),F!==E&&(F=E,ii=!0,Ei=!0)}if(Ee.needsLights&&(Qt.state.sunShadowMap.length>0&&st.setValue(z,"sunShadowMap",Qt.state.sunShadowMap,Ne),Qt.state.directionalShadowMap.length>0&&st.setValue(z,"directionalShadowMap",Qt.state.directionalShadowMap,Ne),Qt.state.spotShadowMap.length>0&&st.setValue(z,"spotShadowMap",Qt.state.spotShadowMap,Ne),Qt.state.pointShadowMap.length>0&&st.setValue(z,"pointShadowMap",Qt.state.pointShadowMap,Ne)),K.isSkinnedMesh){st.setOptional(z,K,"bindMatrix"),st.setOptional(z,K,"bindMatrixInverse");const bt=K.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),st.setValue(z,"boneTexture",bt.boneTexture,Ne))}K.isBatchedMesh&&(st.setOptional(z,K,"batchingTexture"),st.setValue(z,"batchingTexture",K._matricesTexture,Ne),st.setOptional(z,K,"batchingIdTexture"),st.setValue(z,"batchingIdTexture",K._indirectTexture,Ne),st.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&st.setValue(z,"batchingColorTexture",K._colorsTexture,Ne));const yn=Q.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&te.update(K,Q,Yt),(ii||Ee.receiveShadow!==K.receiveShadow)&&(Ee.receiveShadow=K.receiveShadow,st.setValue(z,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(Vt.envMapIntensity.value=B.environmentIntensity),Vt.dfgLUT!==void 0&&(Vt.dfgLUT.value=a_()),ii){if(st.setValue(z,"toneMappingExposure",S.toneMappingExposure),Ee.needsLights&&tf(Vt,Ei),ve&&Z.fog===!0&&j.refreshFogUniforms(Vt,ve),j.refreshMaterialUniforms(Vt,Z,fe,we,A.state.transmissionRenderTarget[E.id]),Ee.needsLights&&Ee.numLightProbeGrids>0){const bt=M;let zt=0;for(const Bn of A.state.lightProbeGridArray)Bn.texture!==null&&(bt.textures[zt]=Bn.texture,bt.min[zt]=Bn.boundingBox.min,bt.max[zt]=Bn.boundingBox.max,bt.resolution[zt]=Bn.resolution,zt++);for(const Bn in bt)bt[Bn].length=zt;Vt.probesSH.value=bt.textures,Vt.probesMin.value=bt.min,Vt.probesMax.value=bt.max,Vt.probesResolution.value=bt.resolution}ga.upload(z,Fc(Ee),Vt,Ne)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ga.upload(z,Fc(Ee),Vt,Ne),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&st.setValue(z,"center",K.center),st.setValue(z,"modelViewMatrix",K.modelViewMatrix),st.setValue(z,"normalMatrix",K.normalMatrix),st.setValue(z,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){const bt=Z.uniformsGroups;for(let zt=0,Bn=bt.length;zt<Bn;zt++){const Bc=bt[zt];Re.update(Bc,Yt),Re.bind(Bc,Yt)}}return Yt}function tf(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function nf(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(E,B,Q){const Z=Ae.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ae.get(E.texture).__webglTexture=B,Ae.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){const Q=Ae.get(E);Q.__webglFramebuffer=B,Q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,Q=0){se=E,q=B,H=Q;let Z=null,K=!1,ve=!1;if(E){const ge=Ae.get(E);if(ge.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(z.FRAMEBUFFER,ge.__webglFramebuffer),$.copy(E.viewport),ne.copy(E.scissor),le=E.scissorTest,pe.viewport($),pe.scissor(ne),pe.setScissorTest(le),X=-1;return}else if(ge.__webglFramebuffer===void 0)Ne.setupRenderTarget(E);else if(ge.__hasExternalTextures)Ne.rebindTextures(E,Ae.get(E.texture).__webglTexture,Ae.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ge=E.depthTexture;if(ge.__boundDepthTexture!==Ge){if(Ge!==null&&Ae.has(Ge)&&(E.width!==Ge.image.width||E.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(E)}}const Me=E.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ve=!0);const Ce=Ae.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ce[B])?Z=Ce[B][Q]:Z=Ce[B],K=!0):E.samples>0&&Ne.useMultisampledRTT(E)===!1?Z=Ae.get(E).__webglMultisampledFramebuffer:Array.isArray(Ce)?Z=Ce[Q]:Z=Ce,$.copy(E.viewport),ne.copy(E.scissor),le=E.scissorTest}else $.copy(Pe).multiplyScalar(fe).floor(),ne.copy(Ye).multiplyScalar(fe).floor(),le=Ze;if(Q!==0&&(Z=D),pe.bindFramebuffer(z.FRAMEBUFFER,Z)&&pe.drawBuffers(E,Z),pe.viewport($),pe.scissor(ne),pe.setScissorTest(le),K){const ge=Ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,ge.__webglTexture,Q)}else if(ve){const ge=B;for(let Me=0;Me<E.textures.length;Me++){const Ce=Ae.get(E.textures[Me]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Me,Ce.__webglTexture,Q,ge)}}else if(E!==null&&Q!==0){const ge=Ae.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ge.__webglTexture,Q)}X=-1};function Oc(E){const B=Ae.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=ct.textureFormatReadable(E.format),B.__typeReadable=ct.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,Q,Z,K,ve,be,ge=0){if(!(E&&E.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me){pe.bindFramebuffer(z.FRAMEBUFFER,Me);try{const Ce=E.textures[ge],Ge=Ce.format,Qe=Ce.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ge);const Se=Oc(Ce);if(Se.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Se.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Z&&Q>=0&&Q<=E.height-K&&z.readPixels(B,Q,Z,K,re.convert(Ge),re.convert(Qe),ve)}finally{const Ce=se!==null?Ae.get(se).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(E,B,Q,Z,K,ve,be,ge=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ae.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me)if(B>=0&&B<=E.width-Z&&Q>=0&&Q<=E.height-K){pe.bindFramebuffer(z.FRAMEBUFFER,Me);const Ce=E.textures[ge],Ge=Ce.format,Qe=Ce.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+ge);const Se=Oc(Ce);if(Se.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Se.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.bufferData(z.PIXEL_PACK_BUFFER,ve.byteLength,z.STREAM_READ),z.readPixels(B,Q,Z,K,re.convert(Ge),re.convert(Qe),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Ct=se!==null?Ae.get(se).__webglFramebuffer:null;pe.bindFramebuffer(z.FRAMEBUFFER,Ct);const yt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await op(z,yt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,et),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,ve),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(et),z.deleteSync(yt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,Q=0){const Z=Math.pow(2,-Q),K=Math.floor(E.image.width*Z),ve=Math.floor(E.image.height*Z),be=B!==null?B.x:0,ge=B!==null?B.y:0;Ne.setTexture2D(E,0),z.copyTexSubImage2D(z.TEXTURE_2D,Q,0,0,be,ge,K,ve),pe.unbindTexture()},this.copyTextureToTexture=function(E,B,Q=null,Z=null,K=0,ve=0){let be,ge,Me,Ce,Ge,Qe,Se,et,Ct;const yt=E.isCompressedTexture?E.mipmaps[ve]:E.image;if(Q!==null)be=Q.max.x-Q.min.x,ge=Q.max.y-Q.min.y,Me=Q.isBox3?Q.max.z-Q.min.z:1,Ce=Q.min.x,Ge=Q.min.y,Qe=Q.isBox3?Q.min.z:0;else{const st=Math.pow(2,-K);be=Math.floor(yt.width*st),ge=Math.floor(yt.height*st),E.isDataArrayTexture?Me=yt.depth:E.isData3DTexture?Me=Math.floor(yt.depth*st):Me=1,Ce=0,Ge=0,Qe=0}Z!==null?(Se=Z.x,et=Z.y,Ct=Z.z):(Se=0,et=0,Ct=0);const xt=re.convert(B.format),$t=re.convert(B.type);let Ee;B.isData3DTexture?(Ne.setTexture3D(B,0),Ee=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Ne.setTexture2DArray(B,0),Ee=z.TEXTURE_2D_ARRAY):(Ne.setTexture2D(B,0),Ee=z.TEXTURE_2D),pe.activeTexture(z.TEXTURE0),pe.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),pe.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pe.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);const Qt=pe.getParameter(z.UNPACK_ROW_LENGTH),ht=pe.getParameter(z.UNPACK_IMAGE_HEIGHT),Si=pe.getParameter(z.UNPACK_SKIP_PIXELS),Yt=pe.getParameter(z.UNPACK_SKIP_ROWS),Sr=pe.getParameter(z.UNPACK_SKIP_IMAGES);pe.pixelStorei(z.UNPACK_ROW_LENGTH,yt.width),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt.height),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Ce),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Ge),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe);const ii=E.isDataArrayTexture||E.isData3DTexture,Ei=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){const st=Ae.get(E),Vt=Ae.get(B),yn=Ae.get(st.__renderTarget),bt=Ae.get(Vt.__renderTarget);pe.bindFramebuffer(z.READ_FRAMEBUFFER,yn.__webglFramebuffer),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let zt=0;zt<Me;zt++)ii&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.get(E).__webglTexture,K,Qe+zt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.get(B).__webglTexture,ve,Ct+zt)),z.blitFramebuffer(Ce,Ge,Ce+be,Ge+ge,Se,et,Se+be,et+ge,z.DEPTH_BUFFER_BIT,z.NEAREST);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||Ae.has(E)){const st=Ae.get(E),Vt=Ae.get(B);pe.bindFramebuffer(z.READ_FRAMEBUFFER,L),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,G);for(let yn=0;yn<Me;yn++)ii?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.__webglTexture,K,Qe+yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,K),Ei?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Vt.__webglTexture,ve,Ct+yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Vt.__webglTexture,ve),K!==0?z.blitFramebuffer(Ce,Ge,Ce+be,Ge+ge,Se,et,Se+be,et+ge,z.COLOR_BUFFER_BIT,z.NEAREST):Ei?z.copyTexSubImage3D(Ee,ve,Se,et,Ct+yn,Ce,Ge,be,ge):z.copyTexSubImage2D(Ee,ve,Se,et,Ce,Ge,be,ge);pe.bindFramebuffer(z.READ_FRAMEBUFFER,null),pe.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ei?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Ee,ve,Se,et,Ct,be,ge,Me,xt,$t,yt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ee,ve,Se,et,Ct,be,ge,Me,xt,yt.data):z.texSubImage3D(Ee,ve,Se,et,Ct,be,ge,Me,xt,$t,yt):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,ve,Se,et,be,ge,xt,$t,yt.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,ve,Se,et,yt.width,yt.height,xt,yt.data):z.texSubImage2D(z.TEXTURE_2D,ve,Se,et,be,ge,xt,$t,yt);pe.pixelStorei(z.UNPACK_ROW_LENGTH,Qt),pe.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ht),pe.pixelStorei(z.UNPACK_SKIP_PIXELS,Si),pe.pixelStorei(z.UNPACK_SKIP_ROWS,Yt),pe.pixelStorei(z.UNPACK_SKIP_IMAGES,Sr),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ee),pe.unbindTexture()},this.initRenderTarget=function(E){Ae.get(E).__webglFramebuffer===void 0&&Ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Ne.setTextureCube(E,0):E.isData3DTexture?Ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Ne.setTexture2DArray(E,0):Ne.setTexture2D(E,0),pe.unbindTexture()},this.resetState=function(){q=0,H=0,se=null,pe.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}const ki={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Yi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const o_=new dc(-1,1,1,-1,0,1);class l_ extends Et{constructor(){super(),this.setAttribute("position",new rt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new rt([0,2,0,0,2,0],2))}}const c_=new l_;class Ha{constructor(e){this._mesh=new oe(c_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,o_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Td extends Yi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ht?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Kn.clone(e.uniforms),this.material=new Ht({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ha(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class eu extends Yi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class h_ extends Yi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class u_{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Te);this._width=i.width,this._height=i.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Ft}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Td(ki),this.copyPass.material.blending=un,this.timer=new um}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}eu!==void 0&&(a instanceof eu?i=!0:a instanceof h_&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class d_ extends Yi{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Be}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const f_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Be(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Ms extends Yi{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new Be(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,a,{type:Ft,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new jt(r,a,{type:Ft,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new jt(r,a,{type:Ft,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}const o=f_;this.highPassUniforms=Kn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ht({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Kn.clone(ki.uniforms),this.blendMaterial=new Ht({uniforms:this.copyUniforms,vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,premultipliedAlpha:!0,blending:ya,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Be,this._oldClearAlpha=1,this._basic=new mt,this._fsQuad=new Ha(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Ms.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Ht({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ht({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}}Ms.BlurDirectionX=new Te(1,0);Ms.BlurDirectionY=new Te(0,1);const na={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class p_ extends Yi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Kn.clone(na.uniforms),this.material=new ld({name:na.name,uniforms:this.uniforms,vertexShader:na.vertexShader,fragmentShader:na.fragmentShader}),this._fsQuad=new Ha(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},tt.getTransfer(this._outputColorSpace)===ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Hl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===yr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Xl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Wl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class m_{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,l=Math.floor(e+o),c=Math.floor(t+o),h=(3-Math.sqrt(3))/6,u=(l+c)*h,d=l-u,f=c-u,m=e-d,y=t-f;let g,p;m>y?(g=1,p=0):(g=0,p=1);const _=m-g+h,w=y-p+h,M=m-1+2*h,R=y-1+2*h,A=l&255,v=c&255,x=this.perm[A+this.perm[v]]%12,C=this.perm[A+g+this.perm[v+p]]%12,S=this.perm[A+1+this.perm[v+1]]%12;let T=.5-m*m-y*y;T<0?i=0:(T*=T,i=T*T*this._dot(this.grad3[x],m,y));let P=.5-_*_-w*w;P<0?s=0:(P*=P,s=P*P*this._dot(this.grad3[C],_,w));let D=.5-M*M-R*R;return D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[S],M,R)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o;const c=(e+t+i)*.3333333333333333,h=Math.floor(e+c),u=Math.floor(t+c),d=Math.floor(i+c),f=1/6,m=(h+u+d)*f,y=h-m,g=u-m,p=d-m,_=e-y,w=t-g,M=i-p;let R,A,v,x,C,S;_>=w?w>=M?(R=1,A=0,v=0,x=1,C=1,S=0):_>=M?(R=1,A=0,v=0,x=1,C=0,S=1):(R=0,A=0,v=1,x=1,C=0,S=1):w<M?(R=0,A=0,v=1,x=0,C=1,S=1):_<M?(R=0,A=1,v=0,x=0,C=1,S=1):(R=0,A=1,v=0,x=1,C=1,S=0);const T=_-R+f,P=w-A+f,D=M-v+f,L=_-x+2*f,G=w-C+2*f,q=M-S+2*f,H=_-1+3*f,se=w-1+3*f,X=M-1+3*f,F=h&255,$=u&255,ne=d&255,le=this.perm[F+this.perm[$+this.perm[ne]]]%12,J=this.perm[F+R+this.perm[$+A+this.perm[ne+v]]]%12,he=this.perm[F+x+this.perm[$+C+this.perm[ne+S]]]%12,de=this.perm[F+1+this.perm[$+1+this.perm[ne+1]]]%12;let we=.6-_*_-w*w-M*M;we<0?s=0:(we*=we,s=we*we*this._dot3(this.grad3[le],_,w,M));let fe=.6-T*T-P*P-D*D;fe<0?r=0:(fe*=fe,r=fe*fe*this._dot3(this.grad3[J],T,P,D));let Le=.6-L*L-G*G-q*q;Le<0?a=0:(Le*=Le,a=Le*Le*this._dot3(this.grad3[he],L,G,q));let nt=.6-H*H-se*se-X*X;return nt<0?o=0:(nt*=nt,o=nt*nt*this._dot3(this.grad3[de],H,se,X)),32*(s+r+a+o)}noise4d(e,t,i,s){const r=this.grad4,a=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let h,u,d,f,m;const y=(e+t+i+s)*l,g=Math.floor(e+y),p=Math.floor(t+y),_=Math.floor(i+y),w=Math.floor(s+y),M=(g+p+_+w)*c,R=g-M,A=p-M,v=_-M,x=w-M,C=e-R,S=t-A,T=i-v,P=s-x,D=C>S?32:0,L=C>T?16:0,G=S>T?8:0,q=C>P?4:0,H=S>P?2:0,se=T>P?1:0,X=D+L+G+q+H+se,F=a[X][0]>=3?1:0,$=a[X][1]>=3?1:0,ne=a[X][2]>=3?1:0,le=a[X][3]>=3?1:0,J=a[X][0]>=2?1:0,he=a[X][1]>=2?1:0,de=a[X][2]>=2?1:0,we=a[X][3]>=2?1:0,fe=a[X][0]>=1?1:0,Le=a[X][1]>=1?1:0,nt=a[X][2]>=1?1:0,Pe=a[X][3]>=1?1:0,Ye=C-F+c,Ze=S-$+c,ze=T-ne+c,gt=P-le+c,_t=C-J+2*c,Oe=S-he+2*c,Ue=T-de+2*c,ot=P-we+2*c,ke=C-fe+3*c,je=S-Le+3*c,lt=T-nt+3*c,Mt=P-Pe+3*c,z=C-1+4*c,vt=S-1+4*c,Ke=T-1+4*c,ct=P-1+4*c,pe=g&255,dt=p&255,Ae=_&255,Ne=w&255,N=o[pe+o[dt+o[Ae+o[Ne]]]]%32,b=o[pe+F+o[dt+$+o[Ae+ne+o[Ne+le]]]]%32,I=o[pe+J+o[dt+he+o[Ae+de+o[Ne+we]]]]%32,O=o[pe+fe+o[dt+Le+o[Ae+nt+o[Ne+Pe]]]]%32,k=o[pe+1+o[dt+1+o[Ae+1+o[Ne+1]]]]%32;let j=.6-C*C-S*S-T*T-P*P;j<0?h=0:(j*=j,h=j*j*this._dot4(r[N],C,S,T,P));let ie=.6-Ye*Ye-Ze*Ze-ze*ze-gt*gt;ie<0?u=0:(ie*=ie,u=ie*ie*this._dot4(r[b],Ye,Ze,ze,gt));let Y=.6-_t*_t-Oe*Oe-Ue*Ue-ot*ot;Y<0?d=0:(Y*=Y,d=Y*Y*this._dot4(r[I],_t,Oe,Ue,ot));let V=.6-ke*ke-je*je-lt*lt-Mt*Mt;V<0?f=0:(V*=V,f=V*V*this._dot4(r[O],ke,je,lt,Mt));let ae=.6-z*z-vt*vt-Ke*Ke-ct*ct;return ae<0?m=0:(ae*=ae,m=ae*ae*this._dot4(r[k],z,vt,Ke,ct)),27*(h+u+d+f+m)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}}const ia={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new Te},cameraProjectionMatrix:{value:new at},cameraInverseProjectionMatrix:{value:new at},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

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

		}`},sa={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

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

		}`},ra={uniforms:{tDiffuse:{value:null},resolution:{value:new Te}},vertexShader:`varying vec2 vUv;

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

		}`};class di extends Yi{constructor(e,t,i=512,s=512,r=32){super(),this.width=i,this.height=s,this.clear=!0,this.needsSwap=!1,this.camera=t,this.scene=e,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=[],this._generateSampleKernel(r),this._generateRandomKernelRotations();const a=new Gi;a.format=Zn,a.type=Bi,this.normalRenderTarget=new jt(this.width,this.height,{minFilter:Dt,magFilter:Dt,type:Ft,depthTexture:a}),this.ssaoRenderTarget=new jt(this.width,this.height,{type:Ft,depthBuffer:!1}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Ht({defines:Object.assign({},ia.defines),uniforms:Kn.clone(ia.uniforms),vertexShader:ia.vertexShader,fragmentShader:ia.fragmentShader,blending:un}),this.ssaoMaterial.defines.KERNEL_SIZE=r,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Qp,this.normalMaterial.blending=un,this.blurMaterial=new Ht({defines:Object.assign({},ra.defines),uniforms:Kn.clone(ra.uniforms),vertexShader:ra.vertexShader,fragmentShader:ra.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Ht({defines:Object.assign({},sa.defines),uniforms:Kn.clone(sa.uniforms),vertexShader:sa.vertexShader,fragmentShader:sa.fragmentShader,blending:un}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ht({uniforms:Kn.clone(ki.uniforms),vertexShader:ki.vertexShader,fragmentShader:ki.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ku,blendDst:zo,blendEquation:ui,blendSrcAlpha:Fu,blendDstAlpha:zo,blendEquationAlpha:ui}),this._fsQuad=new Ha(null),this._originalClearColor=new Be}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}render(e,t,i){switch(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this._renderPass(e,this.ssaoMaterial,this.ssaoRenderTarget),this._renderPass(e,this.blurMaterial,this.blurRenderTarget),this.output){case di.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case di.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case di.OUTPUT.Depth:this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:i);break;case di.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=un,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;case di.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Iu,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:i);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}setSize(e,t){this.width=e,this.height=t,this.ssaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.blurRenderTarget.setSize(e,t),this.ssaoMaterial.uniforms.resolution.value.set(e,t),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(e,t)}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_generateSampleKernel(e){const t=this.kernel;for(let i=0;i<e;i++){const s=new W;s.x=Math.random()*2-1,s.y=Math.random()*2-1,s.z=Math.random(),s.normalize();let r=i/e;r=St.lerp(.1,1,r*r),s.multiplyScalar(r),t.push(s)}}_generateRandomKernelRotations(){const i=new m_,s=16,r=new Float32Array(s);for(let a=0;a<s;a++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;r[a]=i.noise3d(o,l,c)}this.noiseTexture=new ur(r,4,4,Fa,an),this.noiseTexture.wrapS=gi,this.noiseTexture.wrapT=gi,this.noiseTexture.needsUpdate=!0}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}}di.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};class g_ extends am{constructor(e){super(e),this.type=Ft}parse(e){const a=function(x,C){switch(x){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(C||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(C||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(C||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(C||""))}},u=function(x,C,S){C=C||1024;let P=x.pos,D=-1,L=0,G="",q=String.fromCharCode.apply(null,new Uint16Array(x.subarray(P,P+128)));for(;0>(D=q.indexOf(`
`))&&L<C&&P<x.byteLength;)G+=q,L+=q.length,P+=128,q=String.fromCharCode.apply(null,new Uint16Array(x.subarray(P,P+128)));return-1<D?(x.pos+=L+D+1,G+q.slice(0,D)):!1},d=function(x){const C=/^#\?(\S+)/,S=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,T=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0};let G,q;for((x.pos>=x.byteLength||!(G=u(x)))&&a(1,"no header found"),(q=G.match(C))||a(3,"bad initial token"),L.valid|=1,L.programtype=q[1],L.string+=G+`
`;G=u(x),G!==!1;){if(L.string+=G+`
`,G.charAt(0)==="#"){L.comments+=G+`
`;continue}if((q=G.match(S))&&(L.gamma=parseFloat(q[1])),(q=G.match(T))&&(L.exposure=parseFloat(q[1])),(q=G.match(P))&&(L.valid|=2,L.format=q[1]),(q=G.match(D))&&(L.valid|=4,L.height=parseInt(q[1],10),L.width=parseInt(q[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(x,C,S){const T=C;if(T<8||T>32767||x[0]!==2||x[1]!==2||x[2]&128)return new Uint8Array(x);T!==(x[2]<<8|x[3])&&a(3,"wrong scanline width");const P=new Uint8Array(4*C*S);P.length||a(4,"unable to allocate buffer space");let D=0,L=0;const G=4*T,q=new Uint8Array(4),H=new Uint8Array(G);let se=S;for(;se>0&&L<x.byteLength;){L+4>x.byteLength&&a(1),q[0]=x[L++],q[1]=x[L++],q[2]=x[L++],q[3]=x[L++],(q[0]!=2||q[1]!=2||(q[2]<<8|q[3])!=T)&&a(3,"bad rgbe scanline format");let X=0,F;for(;X<G&&L<x.byteLength;){F=x[L++];const ne=F>128;if(ne&&(F-=128),(F===0||X+F>G)&&a(3,"bad scanline data"),ne){const le=x[L++];for(let J=0;J<F;J++)H[X++]=le}else H.set(x.subarray(L,L+F),X),X+=F,L+=F}const $=T;for(let ne=0;ne<$;ne++){let le=0;P[D]=H[ne+le],le+=T,P[D+1]=H[ne+le],le+=T,P[D+2]=H[ne+le],le+=T,P[D+3]=H[ne+le],D+=4}se--}return P},m=function(x,C,S,T){const P=x[C+3],D=Math.pow(2,P-128)/255;S[T+0]=x[C+0]*D,S[T+1]=x[C+1]*D,S[T+2]=x[C+2]*D,S[T+3]=1},y=function(x,C,S,T){const P=x[C+3],D=Math.pow(2,P-128)/255;S[T+0]=Dr.toHalfFloat(Math.min(x[C+0]*D,65504)),S[T+1]=Dr.toHalfFloat(Math.min(x[C+1]*D,65504)),S[T+2]=Dr.toHalfFloat(Math.min(x[C+2]*D,65504)),S[T+3]=Dr.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;const p=d(g),_=p.width,w=p.height,M=f(g.subarray(g.pos),_,w);let R,A,v;switch(this.type){case an:v=M.length/4;const x=new Float32Array(v*4);for(let S=0;S<v;S++)m(M,S*4,x,S*4);R=x,A=an;break;case Ft:v=M.length/4;const C=new Uint16Array(v*4);for(let S=0;S<v;S++)y(M,S*4,C,S*4);R=C,A=Ft;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:_,height:w,data:R,header:p.string,gamma:p.gamma,exposure:p.exposure,type:A,colorSpace:or,minFilter:Ut,magFilter:Ut,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}}class v_ extends g_{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}}const x_={w:52,h:36,label:"Small",note:"A short fight. Fewer objectives than the standard table."},__={w:78,h:52,label:"Standard",note:"The default. A R.U.S.E. or Halo Wars 2 table: several objectives across one front. Omaha is this size."},y_={w:114,h:76,label:"Large",note:"A wider front than the standard table. Same kind of fight, more ground."},M_={small:x_,standard:__,large:y_},w_=M_,b_=["small","standard","large"],pc="standard";function S_(n){return n==="small"||n==="standard"||n==="large"}function Ra(n=pc){return w_[n]}const E_={west:-.92,east:-.82},T_=[{id:"charlie",name:"Charlie",west:-.92,east:-.903},{id:"dog-green",name:"Dog Green",west:-.903,east:-.8935},{id:"dog-white",name:"Dog White",west:-.8935,east:-.884},{id:"dog-red",name:"Dog Red",west:-.884,east:-.8745},{id:"easy-green",name:"Easy Green",west:-.8745,east:-.869},{id:"easy-red",name:"Easy Red",west:-.869,east:-.8435},{id:"fox-green",name:"Fox Green",west:-.8435,east:-.8365},{id:"fox-red",name:"Fox Red",west:-.8365,east:-.82}],mc=[{id:"D-1",name:"Vierville",lon:-.903},{id:"D-3",name:"Les Moulins",lon:-.8745},{id:"E-1",name:"St-Laurent",lon:-.8634},{id:"E-3",name:"Colleville",lon:-.8435},{id:"F-1",name:"Cabourg",lon:-.8365}];function Ca(n,e){const{west:t,east:i}=E_;return(n-t)/(i-t)*(e-1)}const Pl=2,Xs=3,tr=0,Ad=4,Ll=1,xs=7;function Rd(n){return n.id==="omaha"?A_():n.ground==="beach"||n.id==="hoc"||n.id==="utah"?R_(n.id):n.ground==="city"||n.era==="gwot"&&n.id!=="torabora"&&n.id!=="redwings"?C_(n):P_(n)}function A_(){const{w:n,h:e}=Ra("standard"),t=new Uint8Array(n*e),i=new Float32Array(n*e),s=mc.map(a=>Math.round(Ca(a.lon,n))),r=(a,o,l,c)=>{if(a<0||o<0||a>=n||o>=e)return;const h=o*n+a;t[h]=l,i[h]=c};for(let a=0;a<e;a++)for(let o=0;o<n;o++){const l=s.some(f=>Math.abs(o-f)<=1),c=o<6&&a>=26,h=.36+Math.max(0,a-24)*.18;let u=tr,d=4.55;if(a<12)u=Pl,d=-1.35;else if(a<15)u=Pl,d=-.38;else if(a<22)u=Xs,d=.05+(a-15)*.025;else if(a<24)u=Xs,d=.32+(a-22)*.08;else if(a<28)l?(u=xs,d=h):a===24?(u=Xs,d=.55):o%17<4?(u=Ll,d=.38+(a-25)*.05):(u=Xs,d=.36+(a-25)*.05);else if(a<40)c?(u=tr,d=5.2):l?(u=xs,d=h):(u=tr,d=Math.min(4.4,h+1.15));else{const f=Math.abs(o-16)<3&&a>46||Math.abs(o-42)<3&&a>46||Math.abs(o-54)<3&&a>46,m=s.some(y=>Math.abs(o-y)<=3);u=f?Ad:l&&a<48?xs:Ll,d=4.55+(o*5+a)%4*.03,l&&a<48?d=Math.min(d,h):m&&a<48&&(d=Math.min(d,h+.16))}r(o,a,u,d)}return{w:n,h:e,tiles:t,heights:i,note:"Low Y is the Channel, north. Inland is south: tidal flat, shingle, seawall, bluffs in the 100–170 foot band, then bocage. Draws are D-1, D-3, E-1, E-3, and F-1. Not a surveyed DEM."}}function R_(n){const i=new Uint8Array(864),s=new Float32Array(864);for(let a=0;a<24;a++)for(let o=0;o<36;o++){const l=a*36+o;if(a<4)i[l]=Pl,s[l]=-.6;else if(a<8)i[l]=Xs,s[l]=(a-4)*.02;else if(a<14){i[l]=tr;const c=(a-8)/6;s[l]=c*1.6}else i[l]=Ll,s[l]=1.7+(o*3+a)%5*.04;a>=8&&(o===8||o===18||o===28)&&a<18&&(i[l]=xs,s[l]*=.85)}return{w:36,h:24,tiles:i,heights:s,note:n==="omaha"?"Schematic of Omaha: tidal flat, shingle, then a bluff. The War Department book describes bluffs of 100–170 feet. This is not a Copernicus or SRTM grid.":"Schematic beach and exit. Not a surveyed DEM."}}function C_(n){const i=new Uint8Array(768),s=new Float32Array(768);for(let r=0;r<24;r++)for(let a=0;a<32;a++){const o=r*32+a,l=a%6===0||r%5===0;i[o]=l?xs:Ad,s[o]=.05+(a+r)%3*.02}return{w:32,h:24,tiles:i,heights:s,note:`${n.place} is a street grid for the fight, not a surveyed city plan. Coordinates on the briefing are a centroid.`}}function P_(n){const i=new Uint8Array(616),s=new Float32Array(616);for(let r=0;r<22;r++)for(let a=0;a<28;a++){const o=r*28+a,l=Math.abs(a-28/2);i[o]=l<3?xs:tr,s[o]=l*.18}return{w:28,h:22,tiles:i,heights:s,note:`${n.title}: a valley schematic. The real spur was not re-surveyed for this build.`}}const L_=[{id:"garand",name:"M1 rifle squad",kind:"rifle",era:"ww2",side:"usa",hp:120,dps:9,range:7,speed:2.1,armor:0,sight:9,fuel:0,mag:"8-round en bloc",standIn:!0,standInNote:"Four original figures, not a scanned squad.",statNote:"Range stands in for 500 yards. Aimed rate 16–24 rpm from the technical manual citation, scaled into squad damage.",source:"garand-tm",uncertain:!1},{id:"m4a1",name:"M4A1 Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:420,dps:16,range:9,speed:2.3,armor:26,sight:8,fuel:50,pen:66,mag:"75mm rounds in the hull, not a detachable magazine. Stowage count not copied from a TM here.",standIn:!0,standInNote:"Original mesh: rounded cast upper hull, small turret, short 75mm. Not a licensed model.",statNote:"Penetration uses 66 mm at 500 m at 30° for M61. A 0° table gives about 81 mm at 500 yards. Game pen uses the 30° figure.",source:"m3-75",uncertain:!0},{id:"m4a3",name:"M4A3 Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:440,dps:16,range:9,speed:2.4,armor:28,sight:8,fuel:48,pen:66,mag:"75mm M3, welded hull, Ford GAA. Engine difference is not simulated beyond a small speed step.",standIn:!0,standInNote:"Original mesh: sharper welded hull and a sloped glacis, distinct from the M4A1 cast shape.",statNote:"Same 75mm M3 figures as the M4A1. Uncertain: production sub-variants (wet stowage, DV) are not split.",source:"m3-75",uncertain:!0},{id:"stug-g",name:"StuG III Ausf. G",kind:"vehicle",era:"ww2",side:"germany",hp:380,dps:18,range:10,speed:1.9,armor:30,sight:8,fuel:42,pen:90,mag:"Long 75mm in a casemate. Penetration is a placeholder band, not a Wa Prüf table copied here.",standIn:!0,standInNote:"Original mesh: low casemate, no turret, gun stepped to one side. Ausf. G only in outline.",statNote:"Flagged. Do not treat the penetration number as a primary-source figure.",source:"m3-75",uncertain:!0},{id:"lcvp",name:"LCVP (Higgins boat)",kind:"truck",era:"ww2",side:"usa",hp:160,dps:2,range:3,speed:2.6,armor:2,sight:7,fuel:30,standIn:!0,standInNote:"Original hull with a bow ramp. Dimensions are only roughly the real boat.",statNote:"A transport. No weapon table.",source:"omaha-afa",uncertain:!1},{id:"dd-sherman",name:"DD Sherman",kind:"vehicle",era:"ww2",side:"usa",hp:300,dps:14,range:8,speed:1.6,armor:20,sight:7,fuel:40,pen:66,standIn:!0,standInNote:"M4A1 shape with a tall canvas screen. The screen is a block, not a sewn skirt.",statNote:"In rough water at Omaha the screen fails and the tank is lost. That outcome is the historical one; the fraction lost is flagged.",source:"omaha-afa",uncertain:!0},{id:"m1919",name:"M1919 MG team",kind:"mg",era:"ww2",side:"usa",hp:90,dps:14,range:9,speed:1.7,armor:1,sight:9,fuel:0,standIn:!0,standInNote:"Original gunner figures. Not a scanned Browning.",statNote:"A game team for the beach fight. Cyclic rate is not copied from a technical manual.",source:"omaha-afa",uncertain:!0},{id:"m2-mortar",name:"60mm mortar team",kind:"mg",era:"ww2",side:"usa",hp:80,dps:11,range:12,speed:1.55,armor:0,sight:10,fuel:0,standIn:!0,standInNote:"Original crew with a short tube. Not a licensed mortar.",statNote:"Indirect fire is shortened to a range band. Charge tables are not copied here.",source:"omaha-afa",uncertain:!0},{id:"engineer",name:"Engineer team",kind:"rifle",era:"ww2",side:"usa",hp:100,dps:6,range:5,speed:2,armor:0,sight:8,fuel:0,standIn:!0,standInNote:"Original figures with satchels. Not a photographed company.",statNote:"They clear wire and beach obstacles. Blast tables are not copied here.",source:"omaha-afa",uncertain:!0},{id:"ranger",name:"Ranger squad",kind:"sof",era:"ww2",side:"usa",hp:130,dps:12,range:8,speed:2.25,armor:1,sight:10,fuel:0,standIn:!0,standInNote:"Original squad figures. Not portraits of the 2nd or 5th Ranger Battalion.",statNote:"A tougher rifle team for the draws. Not a man-for-man roster.",source:"ranger-assoc",uncertain:!0},{id:"mg42",name:"MG 42 team",kind:"mg",era:"ww2",side:"germany",hp:110,dps:16,range:13,speed:0,armor:2,sight:14,fuel:0,standIn:!0,standInNote:"Original gunner figures on a bipod. Not a scanned MG 42.",statNote:"Cyclic rate in the audio and shot clock is about 1,200 rounds per minute, in short bursts. The published cyclic band is roughly 1,100–1,200.",source:"omaha-afa",uncertain:!0},{id:"kar98",name:"Kar98k squad",kind:"rifle",era:"ww2",side:"germany",hp:100,dps:8,range:11,speed:1.5,armor:0,sight:11,fuel:0,standIn:!0,standInNote:"Original rifle figures. Not a scanned Mauser.",statNote:"Bolt-action cadence is about 15 aimed rounds per minute, with a bolt cycle between shots.",source:"omaha-afa",uncertain:!0},{id:"mortar81",name:"81mm mortar",kind:"mg",era:"ww2",side:"germany",hp:80,dps:10,range:16,speed:0,armor:0,sight:12,fuel:0,standIn:!0,standInNote:"Original tube and crew. Not a licensed mortar.",statNote:"The report is a thump, a whistle, then the impact. Rate is a deliberate bomb every few seconds, not a machine gun.",source:"omaha-afa",uncertain:!0},{id:"flak88",name:"88mm gun",kind:"at",era:"ww2",side:"germany",hp:220,dps:5,range:18,speed:0,armor:8,sight:16,fuel:0,pen:120,standIn:!0,standInNote:"Original shield and long barrel. Not a scanned FlaK 36.",statNote:"Slow, high-velocity crack. About one aimed round every eight seconds.",source:"omaha-afa",uncertain:!0},{id:"pak75",name:"75mm gun",kind:"at",era:"ww2",side:"germany",hp:160,dps:4,range:16,speed:0,armor:5,sight:14,fuel:0,pen:70,standIn:!0,standInNote:"Original shield and barrel for a 75mm in a casemate or pit. Not a scanned gun.",statNote:"One aimed crack every few seconds. The embrasure, not the barrel, sets the arc.",source:"omaha-afa",uncertain:!0},{id:"pak50",name:"50mm gun",kind:"at",era:"ww2",side:"germany",hp:120,dps:3.2,range:13,speed:0,armor:4,sight:12,fuel:0,pen:40,standIn:!0,standInNote:"Original short barrel for a 50mm pedestal or KwK. Not a scanned gun.",statNote:"Faster than the 88, and stopped by the concrete opening it sits in.",source:"omaha-afa",uncertain:!0},{id:"nebel",name:"Nebelwerfer",kind:"at",era:"ww2",side:"germany",hp:90,dps:7,range:17,speed:0,armor:0,sight:12,fuel:0,standIn:!0,standInNote:"Original rocket rack. Not a scanned launcher.",statNote:"A ripple of screaming rockets, then a long reload. The howl is synthesized, not taken from a film.",source:"omaha-afa",uncertain:!0},{id:"m4-carbine",name:"M4 carbine team",kind:"rifle",era:"gwot",from:1994,to:2014,side:"usa",hp:110,dps:11,range:6.5,speed:2.3,armor:2,sight:9,fuel:0,mag:"30-round magazine typical. Exact issue mix of 20- and 30-round is not asserted.",standIn:!0,standInNote:"Original figures with a short carbine silhouette.",statNote:"5.56. Effective range shortened in-game versus the M16A4. Muzzle velocity not copied from a TM this session.",source:"macfarland",uncertain:!0},{id:"m16a4",name:"M16A4 team",kind:"rifle",era:"gwot",from:1998,to:2014,side:"usa",hp:120,dps:10,range:8,speed:2.15,armor:2,sight:10,fuel:0,mag:"30-round magazine. ACOG common for Marines by Fallujah; not asserted for every 2003 soldier.",standIn:!0,standInNote:"Original figures, longer rifle than the M4.",statNote:"Range edge over the carbine is a game distinction, not a measured table.",source:"anbar-mcup",uncertain:!0},{id:"mk12",name:"Mk 12 SPR",kind:"sof",era:"gwot",from:2002,to:2014,side:"usa",hp:90,dps:12,range:12,speed:2.2,armor:1,sight:14,fuel:0,mag:"5.56 designated marksman rifle. Magazine and exact optic package flagged.",standIn:!0,standInNote:"A longer M4-like figure. Not a parts-correct Mk 12.",statNote:"Used as the SOF marksman. Uncertain ballistic card.",source:"lee-memorial",uncertain:!0},{id:"m14ebr",name:"M14 EBR",kind:"sof",era:"gwot",from:2004,to:2014,side:"usa",hp:95,dps:13,range:13,speed:2.1,armor:1,sight:14,fuel:0,mag:"7.62 magazine rifle. Capacity not asserted.",standIn:!0,standInNote:"Original figure with a longer stock. Not a Sage-chassis replica.",statNote:"Flagged stats.",source:"lee-memorial",uncertain:!0},{id:"saw",name:"M249 SAW",kind:"mg",era:"gwot",from:2001,to:2014,side:"usa",hp:100,dps:16,range:8,speed:2,armor:1,sight:9,fuel:0,mag:"Belt. Cyclic rate not copied from a TM here.",standIn:!0,standInNote:"Original gunner figure.",statNote:"Suppression is the point of the piece. Rate of fire is flagged.",source:"macfarland",uncertain:!0},{id:"m1114",name:"M1114 HMMWV",kind:"truck",era:"gwot",from:2003,to:2011,side:"usa",hp:220,dps:8,range:7,speed:3.1,armor:8,sight:8,fuel:36,standIn:!0,standInNote:"Boxy up-armored humvee. Not an AM General model.",statNote:"Armor is only a game step above a soft truck. Real protection levels are not from a test report here.",source:"onpoint",uncertain:!0},{id:"mrap",name:"MRAP",kind:"truck",era:"gwot",from:2007,to:2014,side:"usa",hp:280,dps:7,range:6,speed:2.6,armor:14,sight:8,fuel:40,standIn:!0,standInNote:"Tall V-hull truck. Not a specific Cougar or M-ATV model.",statNote:"Not used before 2007 in this build. Route-clearance role is the gameplay.",source:"macfarland",uncertain:!0},{id:"stryker",name:"Stryker",kind:"vehicle",era:"gwot",from:2003,to:2014,side:"usa",hp:340,dps:12,range:8,speed:3.2,armor:16,sight:9,fuel:44,standIn:!0,standInNote:"Eight-wheeled hull. Not used for the 3rd Infantry Division thunder run.",statNote:"Which brigades had them in 2003–04 is not re-listed here. Excluded from Thunder Run and Nasiriyah.",source:"onpoint",uncertain:!0},{id:"m1a1",name:"M1A1 Abrams",kind:"vehicle",era:"gwot",from:2001,to:2014,side:"usa",hp:640,dps:22,range:10,speed:2.5,armor:48,sight:9,fuel:70,pen:140,standIn:!0,standInNote:"Original Abrams silhouette, 120mm. Not a General Dynamics model. 2003 thunder run uses this, not an A2.",statNote:"Penetration is a game band, flagged, not a classified or TM figure.",source:"onpoint",uncertain:!0},{id:"m1a2",name:"M1A2 Abrams",kind:"vehicle",era:"gwot",from:2005,to:2014,side:"usa",hp:680,dps:23,range:11,speed:2.45,armor:52,sight:11,fuel:72,pen:140,standIn:!0,standInNote:"Same family mesh with a slightly different turret. Not a confirmed Ramadi variant.",statNote:"Which armor battalions in Ramadi had A2s was not re-checked. The 2006 battle allows either; the note says so.",source:"macfarland",uncertain:!0},{id:"bradley",name:"M2 Bradley",kind:"vehicle",era:"gwot",from:2001,to:2014,side:"usa",hp:460,dps:16,range:9,speed:2.8,armor:24,sight:9,fuel:50,standIn:!0,standInNote:"Original IFV: hull, turret, small gun. Not a BAE model.",statNote:"25mm and TOW are one weapon profile. TOW range is not a real meter figure.",source:"onpoint",uncertain:!0},{id:"apache",name:"AH-64 Apache",kind:"air",era:"gwot",from:2001,to:2014,side:"usa",hp:240,dps:20,range:12,speed:5.2,armor:8,sight:14,fuel:46,standIn:!0,standInNote:"Original helicopter. Rotor is a disc.",statNote:"Ceiling and weather limits are game rules. Ordnance load is not a real pylons table.",source:"onpoint",uncertain:!0},{id:"ac130",name:"AC-130",kind:"air",era:"gwot",from:2001,to:2014,side:"usa",hp:280,dps:26,range:16,speed:3.4,armor:6,sight:16,fuel:60,standIn:!0,standInNote:"A transport silhouette. Not a gunship model. Night and clear ceiling only.",statNote:"Used as a leader power, not a unit you park on the street.",source:"macfarland",uncertain:!0},{id:"predator",name:"MQ-1 Predator",kind:"drone",era:"gwot",from:2001,to:2010,side:"usa",hp:60,dps:6,range:14,speed:3.2,armor:0,sight:18,fuel:20,standIn:!0,standInNote:"Original pusher-prop drone.",statNote:"A sensor first. Weapon use is limited and flagged.",source:"macfarland",uncertain:!0},{id:"reaper",name:"MQ-9 Reaper",kind:"drone",era:"gwot",from:2007,to:2014,side:"usa",hp:80,dps:12,range:16,speed:3.6,armor:0,sight:20,fuel:28,standIn:!0,standInNote:"Larger drone than the Predator. Not a General Atomics model.",statNote:"Not available in 2001–2006 scenarios.",source:"macfarland",uncertain:!0},{id:"insurgent",name:"Local fighters",kind:"rifle",era:"gwot",from:2001,to:2014,side:"insurgent",hp:80,dps:8,range:6,speed:2.2,armor:0,sight:8,fuel:0,standIn:!0,standInNote:"Ununiformed figures. No real person’s likeness.",statNote:"Abstract. IEDs are a route hazard, not a depicted device.",source:"macfarland",uncertain:!0}];function _i(n){return L_.find(e=>e.id===n)}const N_=[{id:"omaha",size:"standard",era:"ww2",year:1944,month:6,day:6,title:"Omaha",place:"Omaha Beach, Colleville-sur-Mer",lat:49.37,lon:-.87,theater:"Normandy",player:"usa",enemy:"germany",briefing:"V Corps lands on a tidal flat under bluffs 100 to 170 feet high. H-Hour is 0630, on a rising tide, so the obstacles are still exposed and the engineers can open lanes. The planned exits are the draws. The strongpoints sit on those draws.",objective:"Get a rifle company onto the bluff crest. Do not spend the force in the draw.",advice:[{id:"hhour",at:2,speaker:"Staff, from the written plan",text:"H-Hour is 0630. Low tide on the operational clock is 0525, and the first high water is 1100. Send the engineers at the obstacles while they are bare. Do not wait for a later tide.",source:"omaha-afa"},{id:"bluff",at:18,speaker:"Inspired by the 29th Division’s assistant commander",text:"The draw is where their guns are pointed. Get people off the shingle and up the face of the bluff. A fictional officer is saying this. The historical man walked that sea wall and pushed troops inland.",source:"omaha-afa"},{id:"rangers",at:28,speaker:"History note, not a character",text:"The 5th Ranger Battalion is on Dog White with Company C of the 116th. Use them to lead through the wire, then re-form on the crest. The motto people quote is attributed, and the longer wording is not stable across accounts.",source:"ranger-assoc",quote:"Rangers, lead the way",quoteFlag:"Attributed by ranger associations. Not the sentence in the War Department chapter opened for this build. A company history adds words before it."},{id:"dd",at:8,speaker:"Naval liaison",text:"Duplex-drive tanks launched far out in this sea are being lost. Do not hold the infantry for armor that is still in the water. Tanks that land from the boat ramp can still help.",source:"omaha-afa",quoteFlag:"The loss of DD tanks launched at sea is the standard account. The exact fraction was not re-counted from a table in this session."}],really:["Bombardment before H-Hour did not knock out the bluff strongpoints. The War Department book describes the plan to neutralize them and the defenses still firing.","Troops were pinned on the shingle. The penetration on the western beach included Company C, 116th Infantry, and the 5th Ranger Battalion, urged off the sea wall by General Cota’s command group.","Pointe du Hoc was a separate 2nd Ranger mission against guns that had been moved inland. That fight is its own operation in this game.","An independent astronomer puts high water at 1012, not 1100. The match uses 0525 and 1100 from the official narrative and shows the disagreement here."],sources:["omaha-afa","olson-2019","ranger-assoc","open-meteo"],uncertain:["Exact fraction of DD tanks lost.","Verbatim Cota sentence.","ERA5 visibility, which came back null."],roster:["garand","lcvp","dd-sherman","m4a1"],banned:["mrap","reaper","m1a1"],towns:[{name:"Vierville",kind:"village",title:"Mayor"},{name:"Colleville farm",kind:"farm",title:"Farmer"}],facts:[{text:"Omaha H-Hour was 0630. The official narrative puts low tide at 0525.",source:"War Department, Omaha Beachhead"},{text:"The bluffs behind Omaha are described as 100 to 170 feet.",source:"War Department, Omaha Beachhead"}],gear:"M1 rifles, Higgins boats, M4A1 and duplex-drive Shermans. No later vehicles."},{id:"utah",era:"ww2",year:1944,month:6,day:6,title:"Utah",place:"Utah Beach",lat:49.41,lon:-1.18,theater:"Normandy",player:"usa",enemy:"germany",briefing:"The 4th Infantry Division is about a mile south of the planned beach. The airborne divisions were to seize the causeway exits inland. Flooded fields sit behind the beach.",objective:"Take the exit in front of you and link with the airborne at a causeway.",advice:[{id:"here",at:4,speaker:"Inspired by the 4th Division’s deputy",text:"You are on the wrong beach and the next wave is coming in behind you. Do not walk the division back to the diagram. Start inland from this exit.",source:"roosevelt-secondary",quote:"We’ll start the war from here",quoteFlag:"Secondary accounts disagree on “from here” versus “from right here.” The decision to fight from the actual landing is the sourced event."},{id:"cause",at:20,speaker:"Airborne liaison",text:"The night drop was scattered. The job that still matters is the causeway exits, so the beach does not sit behind flooded ground with no road.",source:"omaha-afa",quoteFlag:"Scattered drops and causeway exits are standard in the Utah narrative. This build did not re-open Utah Beach to Cherbourg page by page."}],really:["The landing was offset south. Brig. Gen. Theodore Roosevelt Jr. was with the early wave and chose to push inland from the beach they had, rather than reorient the whole force onto the planned sand.","The 82nd and 101st were to hold the exits. The drop was scattered and many small groups still fought for those exits."],sources:["roosevelt-secondary","open-meteo"],uncertain:["Exact quote.","This build did not re-read CMH Pub. 100-12 cover to cover."],roster:["garand","lcvp","m4a1"],banned:["mrap","reaper"],towns:[{name:"Ste-Marie-du-Mont",kind:"village",title:"Mayor"}],facts:[{text:"Utah’s landing came in south of the planned beach. The decision was to start the inland fight from there.",source:"Secondary accounts of Roosevelt Jr.; wording flagged"}],gear:"1944 US infantry and M4A1s. Flooded ground is part of the map."},{id:"hoc",era:"ww2",year:1944,month:6,day:6,title:"Pointe du Hoc",place:"Pointe du Hoc",lat:49.395,lon:-.99,theater:"Normandy",player:"usa",enemy:"germany",briefing:"2nd Ranger Battalion scales the cliff to take the coastal battery. The plan assumes the guns are on the point.",objective:"Climb, clear the point, then find the guns if the pits are empty.",advice:[{id:"guns",at:6,speaker:"Ranger captain, fictional",text:"If the pits are empty, the guns were moved. Search inland. Do not spend the company on empty concrete.",source:"omaha-afa",quoteFlag:"That the guns had been moved inland is the accepted outcome. The company’s exact search path was not re-traced from a primary diary here."}],really:["The 2nd Rangers took the point and found the guns displaced inland, then put them out of use."],sources:["omaha-afa","ranger-assoc"],uncertain:["Minute-by-minute chronology of the cliff climb."],roster:["garand"],banned:["m1a1","mrap"],towns:[],facts:[{text:"Pointe du Hoc was the 2nd Ranger Battalion’s D-Day mission. The guns were not in the pits.",source:"Ranger association note and the Omaha narrative’s ranger section"}],gear:"Ranger companies, rifles, no armor in the first climb."},{id:"ramadi",era:"gwot",year:2006,month:6,day:14,title:"Ramadi",place:"Ramadi, Al Anbar",lat:33.425,lon:43.3,theater:"Iraq",player:"usa",enemy:"insurgent",briefing:"Ready First is told to take Ramadi back and not make it another Fallujah. The method is combat outposts: clear, hold, build. 1-37 Armor is Task Force Bandit. A SEAL task unit is in the city. The people have leaders, and Al-Qaeda has been coercing them.",objective:"Plant two outposts and raise the neighborhood’s opinion of you above the armed group’s. Do not raze the blocks you mean to hold.",advice:[{id:"not-fallujah",at:3,speaker:"Brigade staff, fictional, from the published plan",text:"Do not storm the city in one blow. Take a block, leave a post, and stay. The published guidance was to take Ramadi without making another Fallujah.",source:"macfarland"},{id:"own",at:16,speaker:"Fictional task-unit commander",text:"If the squad fails, you own it. Do not pass the failure down to them and do not invent a story for the report. This is an original line in that spirit, not a quotation from a living officer.",source:"macfarland",quoteFlag:"Tone only, after leadership writing by officers who served in this campaign. No sentence is copied from Extreme Ownership."},{id:"sheikh",at:30,speaker:"Civil affairs, fictional",text:"Ask the elder what he needs, then do it where he can see it. If you shell his street, he will not become your ally just because the other side is worse. He may fight the worse side and still buy rifles from you.",source:"macfarland-coin"}],really:["1st BCT, 1st Armored Division, under Col. Sean MacFarland, relieved 2nd Brigade, 28th Infantry Division, in June 2006 and pushed outposts into the city.","The Army article names Task Force Bandit as 1-37 Armor and describes a rotating main effort to ring the city with outposts.","A SEAL detachment worked with the brigade. A family organization’s note says Task Unit Bruiser and 1-37 opened COP Falcon. That note is not an official history.","Sunni sheikhs in Anbar turned against Al-Qaeda in this period. Sheikh Abdul Sattar Abu Risha is the name most often given. He is not a character in this mission. The elder on the map is fictional.","Marc Lee, Michael Monsoor, and Chris Kyle are not characters. Monsoor’s Medal of Honor was for Ramadi later in 2006. This mission does not reenact their deaths."],sources:["macfarland","macfarland-coin","lee-memorial"],uncertain:["Which COP was built on which day. Secondary maps name Iron, Spear, and Falcon. The Army article confirms the method and 1-37’s role.","Jocko Willink is a living person and is not depicted. The task-unit commander on the radio is fictional.","M1A1 versus M1A2 in this brigade was not re-checked."],roster:["m4-carbine","saw","mk12","m1114","m1a1","bradley"],banned:["mrap","reaper","multicam"],towns:[{name:"South Ramadi",kind:"town",title:"Tribal sheikh"},{name:"Canal farm",kind:"farm",title:"Farmer"}],facts:[{text:"Ready First’s published method in Ramadi was clear, hold, build from combat outposts, not a second Fallujah.",source:"MacFarland, Military Review"},{text:"1-37 Armor is named as Task Force Bandit in that account.",source:"MacFarland, Military Review"}],gear:"2006: M4s, SAW, Mk 12, M1114, Abrams, Bradley. No MRAP program fleet. No Reaper. Army ACU is the uniform note. SEALs’ kit varied and is not drawn as a specific living man’s gear."},{id:"fallujah",era:"gwot",year:2004,month:11,day:8,title:"Al-Fajr",place:"Fallujah",lat:33.35,lon:43.78,theater:"Iraq",player:"usa",enemy:"insurgent",briefing:"Operation Phantom Fury was renamed al-Fajr. RCT-1 and RCT-7 clear a city the armed groups have held since the spring. The Marine command wrote that they were thinking about the day after the assault before they crossed the line of departure.",objective:"Clear the western blocks, then hold them. A ruined city with no post does not count as a win.",advice:[{id:"phase4",at:5,speaker:"Division staff, fictional",text:"The assault is not the end of the order. Leave a post and a way to feed it, or the people who fled come back to an empty city and the fighters return with them.",source:"anbar-mcup"}],really:["Al-Fajr / Phantom Fury began in November 2004 under I MEF. RCT-1 and RCT-7 were the Marine regimental combat teams. Army battalions fought inside the city as well.","The MCU volume quotes Lt. Gen. Sattler that they were oriented on the aftermath before the attack."],sources:["anbar-mcup"],uncertain:["Company-level order of battle was not copied from a task organization annex."],roster:["m16a4","saw","m1114","m1a1"],banned:["mrap","reaper","ucp"],towns:[{name:"Jolan edge",kind:"town",title:"Neighborhood elder"}],facts:[{text:"The November 2004 assault was Phantom Fury, renamed al-Fajr. RCT-1 and RCT-7 led the Marine side.",source:"Marine Corps University Press, Al-Anbar Awakening, Vol. I"}],gear:"Late 2004 Marines: M16A4, desert MARPAT as the usual uniform note. No MRAPs."},{id:"thunder",era:"gwot",year:2003,month:4,day:7,title:"Thunder Run",place:"Highway 8 into Baghdad",lat:33.3,lon:44.38,theater:"Iraq",player:"usa",enemy:"iraq",briefing:"2nd Brigade, 3rd Infantry Division, attacks into the city on 7 April. TF 1-64 Armor leads. TF 4-64 Armor follows to the palace objectives. TF 3-15 Infantry holds the highway junctions. A stopped column gets swarmed.",objective:"Reach the center and stay. The supply column has to arrive or you cannot remain.",advice:[{id:"move",at:4,speaker:"Brigade staff, from the published scheme",text:"Do not halt on the highway. Lead vehicles pass targets to the trail. The junctions have to stay open behind you or the stay in the city is a bluff.",source:"onpoint"},{id:"stay",at:40,speaker:"Inspired by the brigade commander",text:"If fuel and ammunition arrive, stay the night. Leaving after one pass teaches them the city is still theirs.",source:"perkins"}],really:["On Point describes the 7 April mission: seize Objective DIANE, with TF 1-64 Armor leading and TF 4-64 Armor on the palace objectives.","Perkins told FRONTLINE he stayed when resupply arrived."],sources:["onpoint","perkins","westpoint-oif"],uncertain:["This scenario uses M1A1s. It does not claim an A2."],roster:["m1a1","bradley","m1114","m4-carbine"],banned:["mrap","stryker","reaper","m1a2","multicam"],towns:[{name:"Outer district",kind:"town",title:"Foreman"}],facts:[{text:"The 7 April 2003 run was 2nd Brigade, 3rd Infantry Division, up Highway 8. The published point was to keep moving.",source:"On Point, chapter 6"}],gear:"April 2003: DCU, M1A1, Bradley, M1114. No MRAP, no Stryker in this brigade, no Reaper, no UCP."},{id:"nasiriyah",era:"gwot",year:2003,month:3,day:23,title:"Nasiriyah",place:"An Nasiriyah bridges",lat:31.04,lon:46.26,theater:"Iraq",player:"usa",enemy:"iraq",briefing:"Task Force Tarawa has the bridges. 3rd Infantry Division handed off the Highway 1 bridge. The city punishes a column that stops in the street.",objective:"Hold both bridgeheads. Do not park the trains in the avenue.",advice:[{id:"bridges",at:3,speaker:"Staff",text:"The bridges are the objective, because the force behind you has to cross. Fight for the banks, not for every block on the first day.",source:"westpoint-oif"}],really:["The West Point campaign text says Task Force Tarawa attacked into An Nasiriyah and seized additional bridges after taking over the Highway 1 bridge on 23 March 2003.","The 507th Maintenance Company ambush is part of the public story of that day. This build did not re-read the Army’s official account of that ambush, and it is not played as a spectacle."],sources:["westpoint-oif"],uncertain:["507th narrative details."],roster:["m16a4","m1114","m1a1"],banned:["mrap","reaper","stryker","m1a2"],towns:[{name:"East bank",kind:"town",title:"Mayor"}],facts:[{text:"Task Force Tarawa’s Nasiriyah fight on 23 March 2003 was about the bridges.",source:"USMA, Operation Iraqi Freedom text"}],gear:"March 2003 Marine and Army mix. No MRAP."},{id:"redwings",era:"gwot",year:2005,month:6,day:28,title:"Red Wings",place:"Kunar valleys",lat:34.95,lon:70.8,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"A small reconnaissance team is on a ridge. If it is seen, the mission becomes recovery. A helicopter in a narrow valley is exposed. This is not a retelling of any named living person.",objective:"Hide, watch, and if compromised get the team out without flying the recovery aircraft into the valley floor.",advice:[{id:"compromise",at:8,speaker:"Fictional SOF lead",text:"If the goatherds have seen you, assume the ridge is no longer a hide. Call early. Do not orbit a helicopter in the cleft.",source:"redwings-public",quoteFlag:"The June 2005 outcome — a compromised reconnaissance and a lost recovery helicopter — is public. The Murphy Medal of Honor citation was not re-opened this session. No one who lived through it is a character."}],really:["Operation Red Wings, late June 2005, in Kunar, ended with a destroyed reconnaissance element and a recovery helicopter shot down. Nineteen Americans were killed. The game does not depict those deaths.","Coordinates of the specific spur are approximate."],sources:["macfarland"],uncertain:["Exact grid.","Callsign of the helicopter.","Medal of Honor citation text not re-read here."],roster:["m4-carbine","mk12","m14ebr"],banned:["mrap","m1a2","stryker","reaper"],towns:[{name:"Valley hamlet",kind:"village",title:"Elder"}],facts:[{text:"Red Wings was a June 2005 reconnaissance in Kunar that became a recovery after the team was compromised.",source:"Public Navy and press record; citation text not re-opened here"}],gear:"2005 SOF: M4, Mk 12, M14 EBR. No MRAP. Uniform is deliberately generic, not a living person’s kit."},{id:"marjah",era:"gwot",year:2010,month:2,day:13,title:"Moshtarak",place:"Marjah, Helmand",lat:31.52,lon:64.12,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"Operation Moshtarak, early 2010. Marines and Afghan forces go into Marjah. The clear is the easy sentence in the order. The hold, and whether the local leaders trust you, is the campaign.",objective:"Clear the bazaar blocks and keep the elder from turning the militia on you.",advice:[{id:"hold",at:6,speaker:"Regimental staff, fictional",text:"Do not measure the day by how fast the blocks fall. Leave a post, a route the convoys can survive, and a leader you have not lied to.",source:"macfarland",quoteFlag:"“Government in a box” was a public phrase from Gen. Stanley McChrystal in press at the time. It is not copied here as an order."}],really:["Moshtarak’s first phase, early 2010, was a Marine-led push into Marjah. Exact battalion task organization was not copied from a regimental order in this session."],sources:["macfarland"],uncertain:["Battalion list.","Map coordinates are a town centroid, not a surveyed line of departure."],roster:["m16a4","saw","mrap","m1114"],banned:[],towns:[{name:"Marjah bazaar",kind:"town",title:"Elder"}],facts:[{text:"Moshtarak Phase I, early 2010, was the Marine-led operation to retake Marjah.",source:"Public ISAF record; battalion list flagged"}],gear:"2010: desert MARPAT for Marines, M16A4, MRAPs exist. Multicam is not the Marine uniform."},{id:"sangin",era:"gwot",year:2010,month:10,day:1,title:"Sangin",place:"Sangin, Helmand",lat:32.07,lon:64.83,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"Sangin was a British fight before 3rd Battalion, 5th Marines took the district in 2010. The roads are the danger. This scenario is the later Marine period and says so.",objective:"Keep the route open with engineers and do not empty the villages to do it.",advice:[{id:"route",at:5,speaker:"Company commander, fictional",text:"The convoy is the target. Dismount, clear the road, and do not punish the farm beside it for a device you have not seen.",source:"macfarland",quoteFlag:"3/5’s 2010 Sangin tour and the earlier British tours are public. The handover date and the British unit list were not re-checked against a regimental war diary here."}],really:["British units fought in Sangin for years. 3/5 Marines fought there in 2010 and took heavy losses. The game does not depict those losses as scenes."],sources:["macfarland"],uncertain:["Handover date.","Which British commando battalion was in the district in a given month."],roster:["m16a4","saw","mrap"],banned:["reaper"],towns:[{name:"Sangin lane",kind:"village",title:"Elder"}],facts:[{text:"Sangin was held by British forces and later by 3/5 Marines in 2010. The route was the fight.",source:"Public USMC and British accounts; diary not re-read here"}],gear:"2010 Marines, MRAPs, route clearance. British MTP is noted as a 2010-era uniform and not drawn as a specific regiment’s issue."},{id:"torabora",era:"gwot",year:2001,month:12,day:12,title:"Tora Bora",place:"Spin Ghar",lat:34.12,lon:70.13,theater:"Afghanistan",player:"usa",enemy:"insurgent",briefing:"December 2001. A small CIA and SOF element with Afghan allies and aircraft is in the mountains. Air on the caves does not close a pass.",objective:"Watch the eastern exits. Bombardment without a post on the pass is a failed order.",advice:[{id:"pass",at:4,speaker:"Fictional agency officer",text:"Put someone on the pass. Aircraft cannot sit on a goat trail at night. If the exit is empty, the people in the caves leave.",source:"open-meteo",quoteFlag:"The failure to seal the routes toward Pakistan is the standard judgment. This build did not re-read the CIA history or the Senate study. No living officer is depicted."}],really:["Tora Bora was fought in December 2001 with CIA, Special Forces, Afghan allies, and air power. The al-Qaeda leadership escaped the cordon. Numbers and which hour anyone was in which cave are uncertain."],sources:["open-meteo"],uncertain:["Cave grids.","Which allied commander held which spur.","No primary study was re-read this session."],roster:["m4-carbine","predator","apache"],banned:["mrap","stryker","m1a1","reaper","ucp","m1114"],towns:[{name:"Valley camp",kind:"village",title:"Elder"}],facts:[{text:"Tora Bora, December 2001, was a CIA and SOF fight with Afghan allies and air. The passes were not sealed.",source:"Standard public histories; primary study not re-read this session"}],gear:"2001: BDUs, M4s, Predator, Apache. No MRAP, no UCP, no Stryker, no Abrams in this valley fight."}];function gr(n){return N_.find(e=>e.id===n)}function I_(n){return n.roster.map(e=>_i(e)).filter(e=>!!e)}function D_(n,e){const t=[{text:"Surfaces and gaps: put strength against weakness, and do not grind the front they prepared.",source:"MCDP 1, Warfighting"},{text:"A squad in contact that cannot see should not sprint. Bound, or break contact.",source:"MCRP 3-10A.4, Marine Rifle Squad"},{text:"Weather data on the card is from Open-Meteo. The license is CC BY 4.0.",source:"open-meteo.com/en/license"}],i=n?.facts??[];return e==="gwot"&&i.push({text:"In Ramadi the published method was an outpost you stay in, not a city cleared and left.",source:"MacFarland, Military Review"}),[...i,...t]}const U_=2,tu=7,nu=new Map;function ei(n){const e=nu.get(n.id);if(e)return e;const t=Rd(n);return nu.set(n.id,t),t}function Wt(n,e,t){const i=Jt(Math.floor(e),0,n.w-1),s=Jt(Math.floor(t),0,n.h-1),r=Math.min(n.w-1,i+1),a=Math.min(n.h-1,s+1),o=r===i?0:Jt(e-i,0,1),l=a===s?0:Jt(t-s,0,1),c=n.heights[s*n.w+i]??0,h=n.heights[s*n.w+r]??0,u=n.heights[a*n.w+i]??0,d=n.heights[a*n.w+r]??0;return(c*(1-o)+h*o)*(1-l)+(u*(1-o)+d*o)*l}function Va(n,e,t,i=.45){return{x:Jt(e,i,n.w-i),y:Jt(t,i,n.h-i)}}function iu(n,e,t){const i=Jt(Math.round(e),0,n.w-1),s=Jt(Math.round(t),0,n.h-1);return n.tiles[s*n.w+i]??0}function Co(n,e,t){const i=Jt(Math.round(e),0,n.w-1),s=Jt(Math.round(t),0,n.h-1);return n.heights[s*n.w+i]??0}function vr(n,e,t,i,s,r,a=[]){if(i<0||s<0||i>=n.w||s>=n.h)return!1;if(r==="air")return!0;const o=iu(n,i,s);if(o===U_&&r!=="amphib"||r==="defender"&&Co(n,i,s)<.7||F_(a,i,s,r))return!1;const l=Co(n,i,s)-Co(n,e,t);return(iu(n,e,t)===tu||o===tu)&&l<.9?!0:!(l>.22||e!==i&&t!==s&&(!vr(n,e,t,i,t,r,a)||!vr(n,e,t,e,s,r,a)))}function F_(n,e,t,i){if(i==="engineer"||i==="vehicle"||i==="amphib"||i==="air")return!1;for(const s of n)if(s.alive&&Math.hypot(s.x-e,s.y-t)<=s.r)return!0;return!1}function k_(n,e,t,i,s,r,a=[]){const o=Math.hypot(i-e,s-t),l=Math.max(1,Math.ceil(o/.45));let c=Math.round(e),h=Math.round(t);for(let u=1;u<=l;u++){const d=u/l,f=e+(i-e)*d,m=t+(s-t)*d,y=Math.round(f),g=Math.round(m);if(!(y===c&&g===h)){if(!vr(n,c,h,y,g,r,a))return!1;c=y,h=g}}return!0}function Cd(n,e,t,i,s){const r=Math.hypot(i-e,s-t),a=Math.max(2,Math.ceil(r*2)),o=Wt(n,e,t)+1.25,l=Wt(n,i,s)+.85;for(let c=1;c<a;c++){const h=c/a,u=e+(i-e)*h,d=t+(s-t)*h,f=Wt(n,u,d),m=o+(l-o)*h;if(f>m+.2)return!1}return!0}function Pd(n,e,t,i,s,r,a=[]){const o={x:Jt(Math.round(e),0,n.w-1),y:Jt(Math.round(t),0,n.h-1)},l=O_(n,i,s,r,a)??{x:Jt(Math.round(i),0,n.w-1),y:Jt(Math.round(s),0,n.h-1)};if(o.x===l.x&&o.y===l.y)return[];const c=n.w,h=(_,w)=>w*c+_,u=[h(o.x,o.y)],d=new Map,f=new Map([[h(o.x,o.y),0]]),m=new Map([[h(o.x,o.y),Math.hypot(l.x-o.x,l.y-o.y)]]),y=new Set,g=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];let p=0;for(;u.length&&p++<12e3;){u.sort((R,A)=>(m.get(R)??1e9)-(m.get(A)??1e9));const _=u.shift();if(y.has(_))continue;if(_===h(l.x,l.y))return B_(d,_,c,e,t);y.add(_);const w=_%c,M=(_-w)/c;for(const[R,A]of g){const v=w+R,x=M+A;if(!vr(n,w,M,v,x,r,a))continue;const C=h(v,x);if(y.has(C))continue;const S=R!==0&&A!==0?1.414:1,T=(f.get(_)??1e9)+S;T>=(f.get(C)??1e9)||(d.set(C,_),f.set(C,T),m.set(C,T+Math.hypot(l.x-v,l.y-x)),u.push(C))}}return[]}function O_(n,e,t,i,s){const r=Jt(Math.round(e),0,n.w-1),a=Jt(Math.round(t),0,n.h-1);if(su(n,r,a,i,s))return{x:r,y:a};for(let o=1;o<=8;o++)for(let l=-o;l<=o;l++)for(let c=-o;c<=o;c++){if(Math.max(Math.abs(c),Math.abs(l))!==o)continue;const h=r+c,u=a+l;if(su(n,h,u,i,s))return{x:h,y:u}}return null}function su(n,e,t,i,s){return e<0||t<0||e>=n.w||t>=n.h?!1:vr(n,e,t,e,t,i,s)}function B_(n,e,t,i,s){const r=[];let a=e;const o=new Set;for(;a!=null&&!o.has(a);){o.add(a);const l=a%t,c=(a-l)/t;r.push({x:l,y:c}),a=n.get(a)}return r.reverse(),r.length&&Math.hypot(r[0].x-i,r[0].y-s)<.6&&r.shift(),r}function Jt(n,e,t){return Math.max(e,Math.min(t,n))}function nr(n,e){let t=e-n;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function aa(n,e,t,i){const s=nr(n,e),r=Math.max(0,t)*i;return Math.abs(s)<=r?e:n+Math.sign(s)*r}function z_(){const n=navigator.hardwareConcurrency||4,e=navigator.deviceMemory??4,t=window.matchMedia?.("(pointer: coarse)").matches??!1;return t&&(n<=4||e<=3)?"low":t?"medium":n>=8&&e>=8?"ultra":n>=6?"high":"medium"}function G_(n,e){return e?z_():n==="battery"||n==="low"?"low":n==="high"?"high":n==="ultra"?"ultra":"medium"}function H_(n){const e=Math.min(window.devicePixelRatio||1,n==="ultra"?2:n==="high"?1.5:n==="medium"?1.25:1);return n==="low"?{tier:n,pixelRatio:1,shadows:512,bloom:!1,ssao:!1,vignette:!1,particles:80,env:!0}:n==="medium"?{tier:n,pixelRatio:e,shadows:1024,bloom:!1,ssao:!1,vignette:!0,particles:160,env:!0}:n==="high"?{tier:n,pixelRatio:e,shadows:1024,bloom:!0,ssao:!1,vignette:!0,particles:260,env:!0}:{tier:n,pixelRatio:e,shadows:2048,bloom:!0,ssao:!0,vignette:!0,particles:400,env:!0}}function V_(n,e){return n.wrapS=n.wrapT=gi,n.colorSpace=e?wt:Nn,n.needsUpdate=!0,n}function W_(n){for(const e of Object.keys(n))V_(n[e],e.endsWith("D"))}function q_(n){const e=new qe({color:16777215,roughness:1,metalness:0});return e.onBeforeCompile=t=>{t.uniforms.uSandD={value:n.sandD},t.uniforms.uSandN={value:n.sandN},t.uniforms.uSandR={value:n.sandR},t.uniforms.uSandA={value:n.sandA},t.uniforms.uShD={value:n.shingleD},t.uniforms.uShN={value:n.shingleN},t.uniforms.uShR={value:n.shingleR},t.uniforms.uShA={value:n.shingleA},t.uniforms.uGrD={value:n.grassD},t.uniforms.uGrN={value:n.grassN},t.uniforms.uGrR={value:n.grassR},t.uniforms.uGrA={value:n.grassA},t.uniforms.uRkD={value:n.rockD},t.uniforms.uRkN={value:n.rockN},t.uniforms.uRkR={value:n.rockR},t.uniforms.uRkA={value:n.rockA},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},e.customProgramCacheKey=()=>"af-splat-v2",e}const Pa=[{id:"advisor",title:"Assistant",blurb:"Ask him for a sitrep, the next exit, or the German guns."},{id:"first",title:"1st Division",blurb:"The 16th Infantry is on the eastern half, Easy and Fox. This is the post, not a portrait of the commanding general."},{id:"twenty",title:"29th Division",blurb:"The 116th Infantry is on Dog Green. This is the post, not a portrait of the commanding general."},{id:"s2",title:"S-2",blurb:"Intelligence. The nests, and which way the guns fire."},{id:"s3",title:"S-3",blurb:"Operations. Which draw to try next."},{id:"naval",title:"Naval liaison",blurb:"Destroyers and naval gunfire on the strongpoints."},{id:"radio",title:"Radio operator",blurb:"The net. Unit calls still come through when you are down in the fight."}];function X_(n){return Pa.find(e=>e.id===n)??null}function $_(n){const e=[];n.units.some(r=>r.alive&&(r.piece==="mg42"||r.piece==="pak75")&&r.x>46&&r.x<58)&&e.push({id:"s2",who:"S-2",text:"WN 62 is still firing on Easy Red."}),n.time>18&&n.time<140&&e.push({id:"naval",who:"Naval",text:"The destroyers are closing in to fire."}),n.units.some(r=>r.alive&&r.owner===n.human&&r.x<26&&r.y<26&&n.time-r.underFireAt<10)&&e.push({id:"twenty",who:"29th",text:"The 116th is pinned at Dog Green."});const s=n.objectives.find(r=>!r.done);return s&&e.push({id:"s3",who:"S-3",text:s.text}),e.length?e[Math.floor(Math.random()*e.length)]??null:null}function Ld(n,e,t=3.4){const i=new pt,s=new qe({color:4861980,roughness:.82}),r=new qe({color:11569733,metalness:.72,roughness:.32}),a=new qe({color:14996400,roughness:.95}),o=new qe({color:2763824,metalness:.45,roughness:.55}),l=new qe({color:4015668,roughness:.9}),c=new qe({color:9075288,roughness:.95}),h=new qe({color:1709586,roughness:.92}),u=n*2+t*2,d=e*2+t*2,f=7,m=new oe(new De(u,.2,d),h);m.position.y=-1.3,i.add(m);const y=(Oe,Ue,ot,ke,je,lt)=>{const Mt=new oe(new De(Oe,Ue,ot),h);Mt.position.set(ke,je,lt),i.add(Mt)};y(u,f,.4,0,f/2-1.2,-d/2),y(u,f,.4,0,f/2-1.2,d/2),y(.4,f,d,-u/2,f/2-1.2,0),y(.4,f,d,u/2,f/2-1.2,0);const g=(Oe,Ue,ot,ke)=>{const je=new oe(new De(Oe,.08,Ue),r);je.position.set(ot,.06,ke),i.add(je)};g(n*2+.4,.12,0,-e),g(n*2+.4,.12,0,e),g(.12,e*2,-n,0),g(.12,e*2,n,0);const p=new oe(new _n(1.1,.8),a);p.rotation.x=-Math.PI/2,p.position.set(n-.7,.02,e-.55),p.rotation.z=.2,i.add(p);const _=p.clone();_.position.set(-n+.75,.02,-e+.6),_.rotation.z=-.4,i.add(_);const w=new oe(new Lt(.16,.14,.28,8),o);w.position.set(n-.45,.16,-e+.5),i.add(w);const M=new pt,R=new oe(new De(.55,.16,.34),o),A=new oe(new De(.42,.08,.1),r);A.position.y=.14,M.add(R,A),M.position.set(-n+.55,.1,e-.5),i.add(M);const v=new pt;v.add(new oe(new De(.7,.38,.4),o));const x=new oe(new qt(.07,8,6),new mt({color:8257434}));x.position.set(.18,.08,.18),v.add(x),v.position.set(n-.9,.22,e-.85),i.add(v);const C=new pt,S=new oe(new Lt(.06,.06,.28,6),o);S.rotation.z=Math.PI/2;const T=S.clone();T.position.z=.16,C.add(S,T),C.position.set(-n+1.05,.16,-e+.45),i.add(C);const P=new oe(new De(.28,.06,.1),o);P.position.set(-n+.4,.05,e-.35),P.rotation.y=.6,i.add(P);const D=new oe(new qt(.22,8,6,0,Math.PI*2,0,Math.PI/2),l);D.position.set(-n+.55,.12,e-.85),i.add(D);const L=new oe(new Lt(.14,.12,.06,8),o);L.position.set(n-.35,.05,e-.28),i.add(L);const G=J_(),q=(Oe,Ue,ot,ke)=>{const je=new oe(new _n(2.2,1.4),new qe({map:G,roughness:.95}));je.position.set(Oe,Ue,ot),je.rotation.y=ke,i.add(je)};q(0,2.4,-d/2+.3,0),q(-u/2+.3,2.2,0,Math.PI/2);const H=new oe(new De(1.6,2.2,.7),s);H.position.set(u/2-1.4,.2,-d/2+1.6),i.add(H);const se=H.clone();se.position.z=-d/2+3.4,i.add(se);const X=new pt;X.add(new oe(new Lt(.45,.45,.08,12),r));const F=new oe(new $i(.36,16),a);F.position.y=.05,F.rotation.x=-Math.PI/2,X.add(F);const $=new oe(new De(.04,.02,.28),o);$.position.set(0,.08,.08),$.name="minute";const ne=new oe(new De(.05,.02,.18),o);ne.position.set(0,.09,.04),ne.name="hour",X.add($,ne),X.position.set(u/2-.5,3.2,0),X.rotation.z=Math.PI/2,i.add(X);const le=K_(c);le.position.set(0,.4,d/2-.6),i.add(le);const J=new oe(new _n(3.2,1.6),new mt({color:1845296}));J.position.set(0,2.6,d/2-.25),i.add(J);const he=[],de=[];for(const Oe of[-n*.6,n*.55]){const Ue=new pt,ot=new oe(new Oa(.45,.4,8,1,!0),new qe({color:2235414,side:Nt,metalness:.3,roughness:.6}));ot.position.y=-.2;const ke=new oe(new qt(.08,8,6),new mt({color:16765600})),je=new oe(new Lt(.015,.015,1.2,4),o);je.position.y=.5,Ue.add(ot,ke,je),Ue.position.set(Oe,4.6,0);const lt=new uc(16758122,6,16,2);lt.castShadow=!1,Ue.add(lt),he.push(Ue),de.push(lt),i.add(Ue)}const we=new qe({color:12887412,roughness:.8}),fe=new qe({color:4016690,roughness:.86}),Le=new qe({color:4866104,roughness:.9}),nt=-n-.85,Pe=new Map;Pa.forEach((Oe,Ue)=>{const ot=Oe.id==="advisor",ke=Y_(ot?fe:Le,we,ot),je=-e*.75+Ue*(e*1.5/Math.max(1,Pa.length-1));ke.position.set(nt,0,je),ke.rotation.y=-Math.PI/2,ke.name=Oe.id;const lt=new oe(new De(1.1,2.6,.9),new mt({transparent:!0,opacity:0,depthWrite:!1}));lt.position.y=1.2,ke.add(lt),Pe.set(Oe.id,ke),i.add(ke)});const Ye=Pe.get("advisor"),Ze=new pt,ze=new mt({color:13157048,transparent:!0,opacity:.28,depthWrite:!1}),gt=[];for(let Oe=0;Oe<5;Oe++){const Ue=new oe(new qt(.08,6,5),ze);Ue.position.set(0,Oe*.12,0),gt.push(Ue),Ze.add(Ue)}return Ze.position.copy(L.position),Ze.position.y+=.1,i.add(Ze),{root:i,advisor:Ye,staffLocalX:nt,update:(Oe,Ue=!1,ot)=>{he.forEach((z,vt)=>{z.rotation.z=Math.sin(Oe*.6+vt)*.04,de[vt].intensity=5.5+Math.sin(Oe*9+vt*2)*.35});const ke=x.material;ke.color.setScalar(0),ke.color.setHex(Math.sin(Oe*6)*.5+.5>.2?9306010:1718818);const je=X.getObjectByName("minute"),lt=X.getObjectByName("hour");je&&(je.rotation.y=Oe*.4),lt&&(lt.rotation.y=Oe*.03),gt.forEach((z,vt)=>{const Ke=(Oe*.25+vt*.2)%1*.7;z.position.y=Ke,z.scale.setScalar(.6+Ke)});const Mt=Math.floor(Oe/4.5)%4;Z_(Ye,Oe,Mt,Ue,ot,i),Pe.forEach((z,vt)=>{if(vt==="advisor")return;z.rotation.y=-Math.PI/2+Math.sin(Oe*.35+z.position.z)*.12;const Ke=z.getObjectByName("clipboard");Ke&&(Ke.rotation.x=-.4+Math.sin(Oe*.7)*.06)})}}}function Y_(n,e,t){const i=new pt,s=new oe(new fr(.22,.7,2,6),n);s.position.y=1.05,s.castShadow=!1;const r=new oe(new qt(.16,8,6),e);r.position.y=1.62,r.name="head";const a=new oe(new De(.1,.04,.06),e);a.position.set(0,1.5,.1),a.name="jaw";const o=new oe(new Lt(.15,.16,.06,8),n);if(o.position.y=1.78,i.add(s,r,a,o),t){const l=new oe(new Lt(.015,.015,.9,4),n);l.position.set(.28,1.05,.2),l.rotation.z=.5,l.name="pointer";const c=new oe(new De(.22,.3,.02),new qe({color:14996400}));c.position.set(-.28,1.05,.16),c.name="clipboard",c.visible=!1;const h=new oe(new De(.16,.05,.06),new qe({color:2763824}));h.position.set(.18,1.45,.12),h.name="phone",h.visible=!1,i.add(l,c,h)}else{const l=new oe(new De(.2,.26,.02),new qe({color:14996400}));l.position.set(.2,1.1,.18),l.rotation.x=-.5,l.name="clipboard",i.add(l)}return i.traverse(l=>{const c=l;c.isMesh&&(c.userData.advisor=t)}),i}function Z_(n,e,t,i,s,r){const a=n.getObjectByName("jaw"),o=n.getObjectByName("pointer"),l=n.getObjectByName("clipboard"),c=n.getObjectByName("phone");if(i&&s){const h=r.worldToLocal(s.clone()),u=h.x-n.position.x,d=h.z-n.position.z;n.rotation.y=Math.atan2(u,d),n.rotation.x=Math.sin(e*2.2)*.04,a&&(a.rotation.x=Math.abs(Math.sin(e*14))*.5),o&&(o.visible=!0),l&&(l.visible=!1),c&&(c.visible=!1);return}n.rotation.x=t===0?.28:.05,n.rotation.y=t===1?.4:.1,a&&(a.rotation.x=0),o&&(o.visible=t===1||t===0),l&&(l.visible=t===2),c&&(c.visible=t===3),o&&t===1&&(o.rotation.z=.4+Math.sin(e*2)*.2)}function K_(n){const e=new qt(.18,6,5),t=new Li(e,n,18),i=new Rt;for(let s=0;s<18;s++)i.position.set(s%9*.32-1.3,Math.floor(s/9)*.28,0),i.scale.set(1.3,.7,1),i.updateMatrix(),t.setMatrixAt(s,i.matrix);return t}function J_(){const n=document.createElement("canvas");n.width=256,n.height=160;const e=n.getContext("2d");e.fillStyle="#d7c49a",e.fillRect(0,0,256,160),e.strokeStyle="rgba(80,60,30,0.35)",e.strokeRect(8,8,240,144),e.beginPath(),e.moveTo(20,120),e.bezierCurveTo(80,40,140,130,230,50),e.stroke(),e.fillStyle="#5c4630",e.font="16px Palatino, Georgia, serif",e.fillText("SECTOR",16,28);const t=new Xi(n);return t.colorSpace=wt,t}function j_(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=o;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in u.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ru(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let y=0;y<a[h].length;++y)f.push(a[h][y][d]);const m=ru(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function ru(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new sn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let m=0;m<t;m++){const y=h.getComponent(d,m);o.setComponent(d+u,m,y)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const au=Math.PI/2,ou=-Math.PI/2,lu=Math.PI,cu=56/2*(Math.PI/180),oa=60/2*(Math.PI/180);function Cn(n,e,t,i){return Math.atan2(t-n,i-e)}const Wa=[{wn:"WN 72",name:"WN 72 88mm",x:13.2,y:23.4,piece:"flak88",arcs:[{center:au,half:cu}],reach:34,form:"casemate",wing:!0,mark:!0},{wn:"WN 72",name:"WN 72 50mm",x:11.6,y:24.6,piece:"pak50",arcs:[{center:au,half:.45},{center:ou,half:.45}],reach:14,form:"casemate",wing:!0,mark:!0},{wn:"WN 71",name:"WN 71 mortar",x:19,y:38,piece:"mortar81",arcs:[{center:Cn(19,38,16,20),half:.95}],reach:16,form:"pit",wing:!1,mark:!1},{wn:"WN 71",name:"WN 71 MG",x:18.2,y:36.5,piece:"mg42",arcs:[{center:Cn(18.2,36.5,16,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 70",name:"WN 70 75mm",x:23,y:39,piece:"pak75",arcs:[{center:Cn(23,39,24,18),half:oa}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 68",name:"WN 68 50mm",x:26,y:31,piece:"pak50",arcs:[{center:Cn(26,31,28,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 66",name:"WN 66 MG",x:31,y:30,piece:"mg42",arcs:[{center:Cn(31,30,28,20),half:.9}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 65",name:"WN 65 75mm",x:39,y:31,piece:"pak75",arcs:[{center:Cn(39,31,42,20),half:oa}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 64",name:"WN 64 mortar",x:45,y:38,piece:"mortar81",arcs:[{center:Cn(45,38,42,18),half:.95}],reach:16,form:"pit",wing:!1,mark:!1},{wn:"WN 62",name:"WN 62 75mm",x:50,y:36,piece:"pak75",arcs:[{center:Cn(50,36,46,18),half:oa}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"WN 62",name:"WN 62 MG",x:51.4,y:34.5,piece:"mg42",arcs:[{center:Cn(51.4,34.5,46,18),half:.95}],reach:14,form:"pit",wing:!1,mark:!1},{wn:"WN 61",name:"WN 61 88mm",x:57,y:23.4,piece:"flak88",arcs:[{center:ou,half:cu}],reach:34,form:"casemate",wing:!0,mark:!0},{wn:"WN 60",name:"WN 60 75mm",x:67,y:39,piece:"pak75",arcs:[{center:Cn(67,39,64,18),half:oa}],reach:18,form:"casemate",wing:!1,mark:!0},{wn:"Pointe du Hoc",name:"Pointe du Hoc",x:2.4,y:28,piece:null,arcs:[{center:lu,half:.6}],reach:0,form:"casemate",wing:!1,mark:!1},{wn:"Pointe du Hoc",name:"Pointe du Hoc",x:4.2,y:30,piece:null,arcs:[{center:lu,half:.6}],reach:0,form:"casemate",wing:!1,mark:!1}];function Q_(n,e,t,i,s){const r=Math.atan2(i-e,s-t);return n.some(a=>Math.abs(nr(r,a.center))<=a.half+.03)}function ey(n,e){if(n.some(s=>Math.abs(nr(e,s.center))<=s.half))return e;let t=n[0]?.center??e,i=1/0;for(const s of n){const r=nr(s.center,e),a=s.center+Math.max(-s.half,Math.min(s.half,r)),o=Math.abs(nr(e,a));o<i&&(i=o,t=a)}return t}const ty=n=>mc.map(e=>Ca(e.lon,n));function ny(n,e){const t=new pt,i=new pt,s=new pt;s.name="detail";const r=[];t.add(i,s);const a=(F,$,ne,le)=>{r.push({x:ne,z:le,hide:()=>{w.position.set(0,-40,0),w.scale.set(.001,.001,.001),w.rotation.set(0,0,0),w.updateMatrix(),F.setMatrixAt($,w.matrix),F.instanceMatrix.needsUpdate=!0},scar:()=>{}})},o=e!=="low",l=new qe({color:3814448,roughness:.7,metalness:.45}),c=new qe({color:9143936,roughness:.88}),h=new qe({color:6966834,roughness:.86}),u=new qe({color:4870472,roughness:.62,metalness:.25}),d=new mt({color:2763306,transparent:!0,opacity:.45,depthWrite:!1}),f=(F,$)=>{const ne=Math.max(0,Math.min(n.w-1,Math.round(F))),le=Math.max(0,Math.min(n.h-1,Math.round($)));return n.heights[le*n.w+ne]??0},m=ty(n.w),y=F=>m.some($=>Math.abs(F-$)<2.2),g=sy(),p=o?36:18,_=new Li(g,l,p),w=new Rt;let M=0;for(let F=0;F<p;F++){const $=8+F*5%62;if(y($))continue;const ne=17+F%3;w.position.set($,f($,ne)+.25,ne),w.rotation.y=F,w.updateMatrix(),_.setMatrixAt(M,w.matrix),a(_,M,$,ne),M+=1}_.count=M,s.add(_);const R=new Li(new De(1.4,.7,.12),l,o?14:7);let A=0;for(let F=0;F<R.count;F++){const $=10+F*4.5;y($)||(w.position.set($,f($,19)+.35,19),w.rotation.set(0,.2,0),w.scale.set(1,1,1),w.updateMatrix(),R.setMatrixAt(A,w.matrix),a(R,A,$,19),A+=1)}R.count=A,s.add(R);const v=new Li(new De(.9,.12,.28),h,o?12:6);let x=0;for(let F=0;F<v.count;F++){const $=12+F*5;y($)||(w.position.set($,f($,20.5)+.2,20.5),w.rotation.set(-.7,.4,0),w.updateMatrix(),v.setMatrixAt(x,w.matrix),a(v,x,$,20.5),x+=1)}v.count=x,s.add(v),Po(t,u,18,10),Po(t,u,42,9.2),Po(t,u,64,10.4);for(const F of[22,36,50,68])ry(t,u,F,14.2,f);const C=new Set;for(const F of Wa){const $=f(F.x,F.y);if(F.form==="casemate"){const ne=new oe(new De(1.9,.75,1.2),c);ne.position.set(F.x,$+.38,F.y),ne.rotation.y=(F.arcs[0]?.center??0)-Math.PI/2,t.add(ne);const le=new oe(new De(.16,.16,.55),l);if(le.position.set(.95,.05,0),ne.add(le),F.wing){const J=new oe(new De(2.3,.95,.16),c);J.position.set(F.x,$+.5,F.y-.85),t.add(J)}F.mark&&iy(ne)}else{const ne=new oe(new Lt(.38,.46,.28,8),c);ne.position.set(F.x,$+.12,F.y),s.add(ne)}C.has(F.wn)||(C.add(F.wn),Xn(i,F.wn,F.x,$+1.7,F.y))}for(const F of T_){const $=Ca((F.west+F.east)/2,n.w);Xn(i,F.name.toUpperCase(),$,.8,18)}for(const F of mc){const $=Ca(F.lon,n.w);Xn(i,`${F.id} ${F.name.toUpperCase()}`,$,f($,30)+1.2,30)}Xn(i,"VIERVILLE",m[0],f(m[0],47)+1.4,47),Xn(i,"ST. LAURENT",m[2],f(m[2],47)+1.4,47),Xn(i,"COLLEVILLE",m[3],f(m[3],47)+1.4,47),Xn(i,"POINTE DU HOC",3,5.6,28);for(const F of[m[0],m[2],m[3]])for(let $=0;$<4;$++){const ne=new oe(new De(.9,.7+$%2*.3,.8),h),le=F-1.2+$*.8,J=46+$%2*.6;ne.position.set(le,f(F,46)+.4,J),t.add(ne),r.push({x:le,z:J,hide:()=>{ne.visible=!1},scar:he=>{ne.scale.setScalar(he==="heavy"?.65:.85),ne.rotation.z=he==="heavy"?.15:.04}})}const S=new qe({color:4016690,roughness:.9}),T=new Li(new De(2.2,.55,.28),S,o?24:10);let P=0;for(let F=0;F<3;F++)for(let $=0;$<10&&P<T.count;$++){const ne=8+$*6+F%2*2,le=43+F*1.6;Math.abs(ne-16)<3||Math.abs(ne-42)<3||Math.abs(ne-54)<3||(w.position.set(ne,f(ne,le)+.28,le),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),T.setMatrixAt(P++,w.matrix))}T.count=Math.max(1,P),s.add(T);const D=new qe({color:2893858,roughness:1}),L=new Li(new De(1.6,.18,.45),D,16);for(let F=0;F<16;F++){const $=10+F*4;w.position.set($,f($,40)+.08,40),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),L.setMatrixAt(F,w.matrix)}s.add(L);for(const[F,$]of[[16,38],[54,38],[42,38],[28,38]]){const ne=new oe(new Lt(.35,.4,.25,8),c);ne.position.set(F+1.2,f(F,$)+.12,$+.8),s.add(ne)}const G=new qe({color:6972768,roughness:.5,metalness:.4});for(const F of m){const $=new oe(new De(1.6,.35,.08),G);$.position.set(F,f(F,23.2)+.25,23.2),s.add($)}const q=new qe({color:10130572,roughness:.84}),H=new Li(new De(1.7,.38,.22),q,40);let se=0;for(let F=2;F<76&&se<H.count;F+=2)y(F)||(w.position.set(F,f(F,24)+.2,24),w.rotation.set(0,0,0),w.scale.set(1,1,1),w.updateMatrix(),H.setMatrixAt(se++,w.matrix));H.count=Math.max(1,se),H.instanceMatrix.needsUpdate=!0,t.add(H);const X=[];if(o){for(const F of[24,58]){const $=new oe(new De(1.3,.4,.7),l);$.position.set(F,f(F,18)+.25,18),$.rotation.y=.5,$.rotation.z=.15,t.add($);const ne=new oe(new qt(.22,6,5),new mt({color:16738842}));ne.position.set(F,f(F,18)+.55,18),t.add(ne),X.push(ne);for(let le=0;le<3;le++){const J=new oe(new qt(.18,6,5),d);J.position.set(F,f(F,18)+.8+le*.25,18),J.userData.base=J.position.y,X.push(J),t.add(J)}}for(let F=0;F<10;F++){const $=12+F*6,ne=new oe(new $i(.55,8),new mt({color:3814444,transparent:!0,opacity:.65,depthWrite:!1}));ne.rotation.x=-Math.PI/2,ne.position.set($,f($,21)+.05,21),s.add(ne)}}return Xn(t,"MINES",22,.9,26),Xn(t,"MINES",48,.9,26),{root:t,labels:i,bits:r,update:(F,$)=>{s.visible=$<64;const ne=1+Math.min(1,Math.max(0,($-22)/48))*1.8;X.forEach((le,J)=>{const he=le.userData.base||le.position.y,de=le.userData.base?1:.85+Math.sin(F*8+J)*.15;le.userData.base&&(le.position.y=he+Math.sin(F*1.4+J)*.08),le.scale.setScalar(de*ne)})}}}function iy(n){const e=new mt({color:16052714}),t=new mt({color:1710618}),i=new oe(new De(.62,.04,.16),e),s=new oe(new De(.16,.05,.62),e),r=new oe(new De(.72,.02,.26),t),a=new oe(new De(.26,.03,.72),t);i.position.y=.42,s.position.y=.42,r.position.y=.39,a.position.y=.39,n.add(r,a,i,s)}function sy(){const n=new De(.85,.05,.05),e=n.clone();e.rotateZ(Math.PI/3);const t=n.clone();return t.rotateZ(-Math.PI/3),j_([n,e,t])??n}function Po(n,e,t,i){const s=new oe(new De(4.6,.7,1.15),e);s.position.set(t,-.15,i);const r=new oe(new De(.35,.5,.3),e);r.position.set(t-.4,.25,i),n.add(s,r)}function ry(n,e,t,i,s){const r=new oe(new De(2.1,.4,.7),e);r.position.set(t,s(t,i)+.2,i),n.add(r)}function Xn(n,e,t,i,s){const r=document.createElement("canvas");r.width=512,r.height=96;const a=r.getContext("2d");a.clearRect(0,0,512,96),a.fillStyle="rgba(20,16,12,0.55)",a.fillRect(8,18,496,60),a.fillStyle="#f0e6d0",a.font="600 36px Palatino, Georgia, serif",a.textAlign="center",a.fillText(e,256,60);const o=new Xi(r);o.colorSpace=wt;const l=new Di(new fi({map:o,transparent:!0,depthWrite:!1}));l.position.set(t,i,s),l.scale.set(e.length>10?7:4.5,1.15,1),n.add(l)}function Lo(n){return n.tier==="low"?{puffs:3,lights:1,tracers:8,debris:4}:n.tier==="medium"?{puffs:5,lights:2,tracers:16,debris:8}:n.tier==="high"?{puffs:6,lights:3,tracers:24,debris:10}:{puffs:7,lights:4,tracers:36,debris:14}}let zs=null;function ir(){if(zs)return zs;const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d"),t=e.createRadialGradient(32,32,4,32,32,32);return t.addColorStop(0,"rgba(255,255,255,0.85)"),t.addColorStop(.45,"rgba(255,255,255,0.28)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),zs=new Xi(n),zs.colorSpace=wt,zs}function ay(n,e){return n==="mg42"?10354538:n==="m1919"||n==="bar"?16730666:n==="flak88"||n==="gun75"||n==="gun50"||n==="sherman75"?16769704:e==="de"?14087592:16762218}function oy(n,e){const t=new pt,i=n.role==="marker"?Math.max(3,e-1):e,s=new fi({map:ir(),color:n.color,transparent:!0,depthWrite:!1,opacity:.55});for(let r=0;r<i;r++){const a=new Di(s.clone());a.userData.ox=(r-i/2)*.35,a.userData.oz=r*3%5*.18,a.userData.phase=r*1.3,t.add(a)}return t.userData.role=n.role,t}function ly(n,e,t){const i=Math.max(0,e.life/e.max),s=e.role==="marker";n.children.forEach((r,a)=>{const o=r,l=(1-i)*(s?1.4:2.8)+a*.22,c=(1-i)*(s?.4:1.1);o.position.set(o.userData.ox+c,l+Math.sin(t+o.userData.phase)*.12,o.userData.oz);const h=(s?.8:1.3)*e.r*(.65+a*.12);o.scale.setScalar(Math.max(.3,h));const u=o.material;u.opacity=i*(s?.72:.4),u.color.set(e.color)})}const cy={red:12863290,violet:8212136,yellow:13809738,green:4099910,white:16052708};function hy(n){return cy[n]??16052708}function uy(n,e,t){const i=new pt,s=hy(e),r=new oe(new qt(.12,8,6),new mt({color:s}));if(r.name="flame",i.add(r),n==="para"||n==="star"){const a=new oe(new $i(.45,10),new mt({color:14603974,side:Nt}));a.position.y=.7,a.rotation.x=.4,a.name="chute",i.add(a)}if(t){const a=new uc(s,6,14,1.4);a.castShadow=!1,a.name="flareLight",i.add(a)}return i.userData.method=n,i}function dy(n,e,t,i){const s=n.userData.method,r=s==="para"||s==="star"?(1-e/t)*4.2:0;n.position.y-=0,n.userData.fall=r;const a=n.getObjectByName("flame");a&&a.scale.setScalar(.85+Math.sin(i*14)*.2);const o=n.getObjectByName("flareLight");o&&(o.intensity=e/t*(6+Math.sin(i*10)*1.2))}function fy(n,e){const t=new pt,i=new fi({map:ir(),color:12037792,transparent:!0,depthWrite:!1,opacity:.5});for(let a=0;a<Math.min(4,e);a++){const o=new Di(i.clone());o.name="column",o.userData.i=a,t.add(o)}const s=new oe(new qt(.22,8,6),new mt({color:16738842}));s.name="fire",t.add(s);const r=Math.min(e,8);for(let a=0;a<r;a++){const o=new oe(new De(.18+a%3*.08,.1,.14),new qe({color:n.kind==="bunker"?9077884:3814448,roughness:.9}));o.position.set((a-r/2)*.22,.08,a%2*.2),o.rotation.y=a,o.name="debris",t.add(o)}return t}function py(n,e,t){const i=1-e.life/e.max,s=n.getObjectByName("fire");s&&(s.visible=i<.72,s.scale.setScalar(.7+Math.sin(t*12)*.25),s.position.y=.35),n.children.forEach(r=>{if(r.name==="column"){const a=r.userData.i;r.position.set(Math.sin(a)*.2,.6+i*3.2+a*.45,0),r.scale.setScalar(.8+i*1.6+a*.2),r.material.opacity=Math.max(0,e.life/e.max)*.45}r.name==="debris"&&(r.position.y=.08+Math.max(0,.6-i*2)*((r.position.x+1)%.4),r.rotation.x=i*2)})}function my(n){const e=new pt,t=n==="killed"?16052708:n==="request"?14857815:n==="smoke"?14144198:n==="destroyed"?16742970:n==="objective"?9270084:12863290,i=new oe(new cc(.28,0),new mt({color:t,transparent:!0,depthWrite:!1}));i.position.y=.9,i.name="gem";const s=new oe(new pr(.35,.48,4),new mt({color:t,side:Nt,transparent:!0,depthWrite:!1}));return s.rotation.x=-Math.PI/2,s.rotation.z=Math.PI/4,e.add(i,s),e}const gy={small:{wood:7,masonry:2,concrete:.35,steel:2,wire:5,hedge:6,sand:1,mine:0},he:{wood:34,masonry:26,concrete:9,steel:14,wire:36,hedge:28,sand:6,mine:80},ap:{wood:12,masonry:10,concrete:16,steel:46,wire:8,hedge:6,sand:3,mine:16},naval:{wood:90,masonry:80,concrete:62,steel:70,wire:80,hedge:55,sand:18,mine:80},demo:{wood:64,masonry:48,concrete:36,steel:22,wire:100,hedge:42,sand:8,mine:80},mine:{wood:38,masonry:28,concrete:10,steel:26,wire:24,hedge:18,sand:5,mine:0}},Nd={small:.55,he:2.4,ap:.7,naval:3.4,demo:1.8,mine:2.6};let ws=1;function hu(n){return n==="naval"?"naval":n==="mortar81"||n==="mortar60"||n==="nebel"?"he":n==="flak88"||n==="gun75"||n==="gun50"||n==="sherman75"?"ap":n==="demo"?"demo":n==="mine"?"mine":"small"}function Nl(n){const e=n.hp/n.hpMax;return e<=0?"rubble":e<.34?"heavy":e<.67?"damaged":"intact"}function rn(n,e,t,i,s,r,a,o,l="none"){n.push({id:ws++,name:e,x:t,y:i,r:s,hp:r,hpMax:r,material:a,blocks:o,cover:a==="concrete"?.62:a==="masonry"||a==="hedge"?.74:.86,rubbleCover:.9,boom:l})}const Gs=[16,28,42,54,64];function vy(){const n=[];for(let e=0;e<36;e++){const t=8+e*5%62;Gs.some(i=>Math.abs(t-i)<2.2)||rn(n,"Czech hedgehog",t,17+e%3,.5,42,"steel",!0)}for(let e=0;e<14;e++){const t=10+e*4.5;Gs.some(i=>Math.abs(t-i)<2.2)||rn(n,"Belgian gate",t,19,.7,55,"steel",!0)}for(let e=0;e<12;e++){const t=12+e*5;Gs.some(i=>Math.abs(t-i)<2.2)||rn(n,"Teller stake",t,20.5,.45,20,"mine",!1,"mine")}for(const e of Gs)rn(n,"Wire",e,23.2,1.2,48,"wire",!0);for(let e=6;e<74;e+=8)Gs.some(t=>Math.abs(e-t)<2.4)||rn(n,"Seawall",e,24,.8,280,"masonry",!1);for(const[e,t]of[["Vierville house",15],["Vierville house",17],["Les Moulins",27],["Les Moulins",29],["Saint-Laurent house",41],["Saint-Laurent house",43],["Colleville house",53],["Colleville house",55]])rn(n,e,t,46,.9,170,"masonry",!0);for(let e=0;e<3;e++)for(let t=0;t<8;t++){const i=10+t*8;Math.abs(i-16)<3||Math.abs(i-42)<3||Math.abs(i-54)<3||rn(n,"Hedgerow",i,43+e*1.6,.8,64,"hedge",!0)}for(const e of Wa)e.piece&&(e.form==="casemate"?rn(n,e.wn,e.x,e.y,1.1,460,"concrete",!1):rn(n,e.wn,e.x,e.y,.6,90,"concrete",!1));return rn(n,"LCT",18,10,1.6,240,"steel",!1,"blast"),rn(n,"LCT",42,9.2,1.6,240,"steel",!1,"blast"),rn(n,"LCT",64,10.4,1.6,240,"steel",!1,"blast"),rn(n,"Mine belt",22,26,1.3,12,"mine",!1,"mine"),rn(n,"Mine belt",48,26,1.3,12,"mine",!1,"mine"),n}function gc(n){n.obstacles=n.props.filter(e=>e.blocks&&e.hp>0).map(e=>({id:e.id,x:e.x,y:e.y,r:e.r,hp:e.hp,alive:!0,kind:"wire"}))}function Id(n,e,t){e.hp=0,e.blocks=!1,gc(n),vc(n,e.x,e.y,"mine",t,e.id)}function vc(n,e,t,i,s,r){const a=Nd[i];n.booms.push({id:ws++,x:e,y:t,life:2.4,max:2.4,kind:s}),(i==="he"||i==="naval"||i==="mine"||i==="demo")&&(n.craters.push({id:ws++,x:e,y:t,r:i==="naval"?2.4:1.5,depth:.1}),ps(n,e,t,i==="naval"?2.2:1.4,.45,.2,"Crater lip"));for(const o of n.units){if(!o.alive)continue;const l=Math.hypot(o.x-e,o.y-t);if(l>a)continue;const c=1-l/a;(o.kind==="rifle"||o.kind==="mg"||o.kind==="sof"||o.kind==="engineer")&&(o.knockUntil=n.time+1.4),o.hp-=(i==="naval"?28:16)*c}for(const o of n.props)o.id===r||o.hp<=0||Math.hypot(o.x-e,o.y-t)>a+o.r||xc(n,o,i,s)}function xc(n,e,t,i){const s=Nl(e);if(e.hp=Math.max(0,e.hp-gy[t][e.material]),e.material==="mine"&&t!=="small"&&e.hp<=0){Id(n,e,"sand");return}if(e.hp<=0){e.blocks=!1,gc(n),_y(n,e),e.boom==="blast"?vc(n,e.x,e.y,"he","water",e.id):n.booms.push({id:ws++,x:e.x,y:e.y,life:1.6,max:1.6,kind:e.material==="concrete"?"concrete":i});const r=n.units.find(a=>a.alive&&a.fixed&&Math.hypot(a.x-e.x,a.y-e.y)<1.3);r&&(r.hp=0)}else Nl(e)!==s&&n.booms.push({id:ws++,x:e.x,y:e.y,life:.8,max:.8,kind:i})}function Dd(n,e,t,i,s,r,a){const o=Nd[r];for(const l of n.props)l.hp<=0||yc(l.x,l.y,e,t,i,s)>l.r+o*.45||xc(n,l,r,a);(r==="he"||r==="naval")&&vc(n,i,s,r,a,-1)}function xy(n,e){for(const t of n.props){if(t.hp<=0||t.material!=="mine")continue;n.units.some(s=>s.alive&&Math.hypot(s.x-t.x,s.y-t.y)<t.r+.3)&&Id(n,t,"sand")}for(const t of n.units){if(!t.alive||t.piece!=="engineer")continue;const i=n.props.find(s=>s.hp>0&&(s.blocks||s.material==="concrete"||s.material==="wire")&&Math.hypot(s.x-t.x,s.y-t.y)<s.r+.45);i&&xc(n,i,"demo","concrete")}for(const t of n.booms)t.life-=e;n.booms=n.booms.filter(t=>t.life>0)}function ps(n,e,t,i,s,r,a){n.remains.push({id:ws++,x:e,y:t,r:i,cover:s,conceal:r,name:a})}function _y(n,e){if(e.material==="hedge"){ps(n,e.x,e.y,e.r+.4,0,.62,"Felled hedgerow");return}if(e.material==="wire"||e.name.startsWith("Teller")){ps(n,e.x,e.y,e.r,0,.28,"Scattered debris");return}if(e.material!=="mine"){if(e.boom==="blast"||e.material==="steel"){ps(n,e.x,e.y,e.r+.5,.7,.25,e.boom==="blast"?"Wreck hull":"Broken obstacle"),ps(n,e.x,e.y,e.r+1.1,0,.7,"Wreck smoke");return}(e.name==="Seawall"||e.material==="masonry"||e.material==="concrete"||e.material==="wood")&&ps(n,e.x,e.y,e.r+.3,e.material==="concrete"?.72:.58,.5,e.name==="Seawall"?"Collapsed wall":"Rubble")}}function _c(n,e,t){let i=0,s=0,r="";for(const a of n.remains)Math.hypot(a.x-e,a.y-t)>a.r||(a.cover>i&&(i=a.cover,r=a.name),a.conceal>s&&(s=a.conceal));return{cover:i,conceal:s,name:r}}function yy(n,e,t,i,s,r){let a=0;for(const o of n.remains)o.cover<=0||yc(o.x,o.y,e,t,i,s)>o.r||(a=Math.max(a,o.cover));return a<=0?1:r==="small"||r==="demo"?0:(r==="ap"||r==="he")&&a>=.65?.35:1-a*.55}function My(n,e,t,i,s){for(const r of n.remains)if(!(r.conceal<.35)&&yc(r.x,r.y,e,t,i,s)<=r.r*.85)return!0;return!1}function wy(n,e,t,i){let s=null,r=i;for(const a of n.remains){if(a.cover<.35&&a.conceal<.4)continue;const o=Math.hypot(a.x-e,a.y-t);o<r&&(r=o,s=a)}return s}function by(n,e){let i=1-_c(n,e.x,e.y).cover*.55;for(const s of n.props)s.hp<=0||Math.hypot(s.x-e.x,s.y-e.y)>s.r+.8||(i*=s.cover);return i}function yc(n,e,t,i,s,r){const a=s-t,o=r-i,l=a*a+o*o||1,c=Math.max(0,Math.min(1,((n-t)*a+(e-i)*o)/l));return Math.hypot(n-(t+a*c),e-(i+o*c))}function uu(n,e,t,i,s,r){const o=[0,.08,0];for(let u=0;u<=10;u++){const d=t-i+2*i*u/10;o.push(Math.sin(d)*s,.08,Math.cos(d)*s)}const l=new Et;l.setAttribute("position",new rt(o,3));const c=[];for(let u=1;u<=10;u++)c.push(0,u,u+1);l.setIndex(c),l.computeVertexNormals();const h=new oe(l,new mt({color:r?14856538:9270084,transparent:!0,opacity:r?.38:.22,depthWrite:!1,side:Nt}));return h.position.set(n,0,e),h.renderOrder=2,h}class Ud{canvas;renderer;scene=new ed;camera=new dn(42,1,.1,400);dist=28;zoomMin=8;zoomMax=70;yaw=.4;focus=new W(16,0,12);rawFocus=new W(16,0,12);fingerDown=!1;sun=new cm(16773590,2.2);amb=new ud(10400968,3814444,.7);tex=new Map;units=new Map;rain=null;grid=null;terrain=null;clock=0;alive=!0;glide=null;field=new Map;flareGeo=new Lt(.05,.05,2.4,6);quality;composer=null;waterMat=null;sparks=null;sparkLife=new Float32Array(0);envLoaded=!1;hq=null;omaha=null;arcGroup=new pt;arcKey="";tracers=[];flashes=[];flareLights=0;shake=0;advisorTalk=!1;glance=0;glanceTo=0;coastX=0;coastZ=0;coastTrail=[];moveMark=null;moveMarkUntil=0;seenCraters=new Set;scarred=new Set;booms=new Map;gridOverlay;constructor(e){this.canvas=document.createElement("canvas"),this.canvas.className="table",e.appendChild(this.canvas),this.gridOverlay=document.createElement("canvas"),this.gridOverlay.className="grid-overlay",e.appendChild(this.gridOverlay),this.renderer=new Ed({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1)),this.renderer.toneMapping=yr,this.renderer.toneMappingExposure=1.05,this.renderer.outputColorSpace=wt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ks,this.scene.add(this.amb),this.sun.castShadow=!0,this.sun.shadow.bias=-4e-4,this.scene.add(this.sun),this.scene.fog=new sc(10134440,.012);const t=vn();this.quality=H_(G_(t.graphics,t.graphicsAuto)),this.applyQuality(),this.resize()}resize(){const e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setPixelRatio(this.quality.pixelRatio),this.renderer.setSize(e,t,!1),this.camera.aspect=e/Math.max(1,t),this.camera.updateProjectionMatrix(),this.composer?.setSize(e,t)}applyQuality(){const e=this.quality;this.renderer.setPixelRatio(e.pixelRatio),this.sun.shadow.mapSize.set(e.shadows,e.shadows),this.sun.shadow.radius=e.tier==="low"?1:2.5;const t=this.sun.shadow.camera,i=28;if(t.left=-i,t.right=i,t.top=i,t.bottom=-i,t.near=.5,t.far=90,t.updateProjectionMatrix(),this.composer=null,!e.bloom&&!e.ssao&&!e.vignette)return;const s=new u_(this.renderer);if(s.addPass(new d_(this.scene,this.camera)),e.ssao){const r=new di(this.scene,this.camera,512,512);r.kernelRadius=6,s.addPass(r)}e.bloom&&s.addPass(new Ms(new Te(256,256),.22,.35,.86)),e.vignette&&s.addPass(new Td({uniforms:{tDiffuse:{value:null}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:"uniform sampler2D tDiffuse; varying vec2 vUv; void main(){ vec4 c=texture2D(tDiffuse,vUv); float d=distance(vUv,vec2(0.5)); c.rgb*=smoothstep(0.92,0.28,d); gl_FragColor=c; }"})),s.addPass(new p_),this.composer=s}loadEnv(){this.envLoaded||!this.quality.env||(this.envLoaded=!0,new v_().load("/hdri/kloofendal_1k.hdr",e=>{const t=new mr(this.renderer);this.scene.environment=t.fromEquirectangular(e).texture,e.dispose(),t.dispose()},void 0,()=>{this.envLoaded=!1}))}async prepare(e,t){const i=new cd;i.onProgress=(r,a,o)=>{t(o?a/o:1)};const s=new hd(i);await Promise.all(e.map(r=>new Promise(a=>{s.load(r,o=>{const l=/(_diff|wood_diff|grass_diff|forest_diff|rock_diff|mud_diff|road_diff|concrete_diff|bark_diff)\.jpg/.test(r);o.colorSpace=l?wt:Nn,o.wrapS=o.wrapT=gi,this.tex.set(r,o),a()},void 0,()=>a())}))),t(1)}mount(e){this.clearField(),this.grid=Rd(e.op),this.terrain=this.makeTerrain(this.grid),this.scene.add(this.terrain),this.addWater(this.grid),this.addDressing(this.grid),this.loadEnv();const t=this.tex.get("/textures/wood_diff.jpg"),i=new oe(new De(this.grid.w+8,.6,this.grid.h+8),new qe({map:t??null,color:t?16777215:5914672,roughness:.8}));i.position.set(this.grid.w/2,-.8,this.grid.h/2),i.receiveShadow=!0,this.scene.add(i);const s=Ld(4.2,2.8,3.8);s.root.scale.setScalar((this.grid.w+8)/2/4.2),s.root.position.set(this.grid.w/2,-.5,this.grid.h/2),s.root.visible=!1,this.hq=s,this.scene.add(s.root),e.op.id==="omaha"&&(this.omaha=ny(this.grid,this.quality.tier),this.scene.add(this.omaha.root)),this.scene.add(this.arcGroup),this.focus.set(this.grid.w/2,0,this.grid.h/2),this.rawFocus.copy(this.focus),this.applySky(e.sky)}makeTerrain(e){const t=new _n(e.w,e.h,e.w,e.h);t.rotateX(-Math.PI/2);const i=t.attributes.position,s=new Float32Array(i.count*4);for(let l=0;l<i.count;l++){const c=Math.min(e.w-1,Math.max(0,Math.round(i.getX(l)+e.w/2))),u=Math.min(e.h-1,Math.max(0,Math.round(i.getZ(l)+e.h/2)))*e.w+c,d=e.heights[u]??0;i.setY(l,d);const f=e.tiles[u]??0;let m=0,y=0,g=0,p=0;f===2?m=1:f===4?(g=.3,p=.7):f===7?(m=.2,p=.45,g=.35):f===1&&d<.5?(g=.55,m=.45):(f===3||d<.55)&&d>=.28&&d<.6?y=1:f===3||d<.4?m=1:d<4.35?p=1:g=1;const _=m+y+g+p||1;s[l*4]=m/_,s[l*4+1]=y/_,s[l*4+2]=g/_,s[l*4+3]=p/_}t.setAttribute("splat",new sn(s,4)),t.computeVertexNormals();const r=this.splatMaps(),a=r?q_(r):new qe({color:6976336,roughness:.92}),o=new oe(t,a);return o.position.set(e.w/2,0,e.h/2),o.receiveShadow=!0,o.castShadow=!0,o}splatMaps(){const e=w=>this.tex.get(`/textures/cc0/${w}.jpg`)??null,t=e("coast_sand_01_diff"),i=e("coast_sand_01_nor"),s=e("coast_sand_01_rough"),r=e("coast_sand_01_ao"),a=e("pebble_ground_01_diff"),o=e("pebble_ground_01_nor"),l=e("pebble_ground_01_rough"),c=e("pebble_ground_01_ao"),h=e("grass_ground_diff"),u=e("grass_ground_nor"),d=e("grass_ground_rough"),f=e("grass_ground_ao"),m=e("rock_boulder_dry_diff"),y=e("rock_boulder_dry_nor"),g=e("rock_boulder_dry_rough"),p=e("rock_boulder_dry_ao");if(!t||!i||!s||!r||!a||!o||!l||!c||!h||!u||!d||!f||!m||!y||!g||!p)return null;const _={sandD:t,sandN:i,sandR:s,sandA:r,shingleD:a,shingleN:o,shingleR:l,shingleA:c,grassD:h,grassN:u,grassR:d,grassA:f,rockD:m,rockN:y,rockR:g,rockA:p};return W_(_),_}addWater(e){const t=e.h>30?15.5:4.2,i=new _n(e.w,t,32,10);i.rotateX(-Math.PI/2),this.waterMat=new Ht({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:"varying vec2 vUv; varying vec3 vPos; void main(){ vUv=uv; vPos=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",fragmentShader:`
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
        }`});const s=new oe(i,this.waterMat);s.position.set(e.w/2,e.h>30?-.5:-.35,t/2),s.name="water",this.scene.add(s)}addDressing(e){if(e.h>30)return;const t=this.tex.get("/textures/cc0/rock_boulder_dry_diff.jpg"),i=new qe({map:t??null,color:t?16777215:6971990,roughness:.9}),s=[[8,13.4],[18,14],[22,14.4],[28,14]];for(const[r,a]of s){const o=new oe(new Ba(.85,.22,6,10),i);o.rotation.x=Math.PI/2;const l=Wt(e,r,a);o.position.set(r,l+.15,a),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o)}}ensureSparks(){if(this.sparks)return;const e=this.quality.particles,t=new Float32Array(e*3),i=new Float32Array(e*3);this.sparkLife=new Float32Array(e);const s=new Et;s.setAttribute("position",new sn(t,3)),s.setAttribute("color",new sn(i,3)),this.sparks=new Tl(s,new Aa({size:.18,vertexColors:!0,transparent:!0,depthWrite:!1})),this.scene.add(this.sparks)}emit(e,t,i,s,r,a){if(this.ensureSparks(),!this.sparks)return;const o=this.sparks.geometry.attributes.position,l=this.sparks.geometry.attributes.color;let c=r;for(let h=0;h<this.sparkLife.length&&c>0;h++)this.sparkLife[h]>0||(o.setXYZ(h,e+(Math.random()-.5)*.4,t+Math.random()*.4,i+(Math.random()-.5)*.4),l.setXYZ(h,s.r,s.g,s.b),this.sparkLife[h]=.35+Math.random()*.4,c--);o.needsUpdate=!0,l.needsUpdate=!0}stepSparks(e){if(!this.sparks)return;const t=this.sparks.geometry.attributes.position;for(let i=0;i<this.sparkLife.length;i++)this.sparkLife[i]<=0||(this.sparkLife[i]-=e,t.setY(i,t.getY(i)+e*.8));t.needsUpdate=!0}sync(e,t){if(!this.alive)return;this.clock+=t;const i=new Set,s=Lo(this.quality);for(const r of e.units){const a=!r.alive&&r.down>0&&e.time-r.down<12;if(!r.alive&&!a)continue;i.add(r.id);let o=this.units.get(r.id);o||(o=this.makeUnit(r),this.units.set(r.id,o),this.scene.add(o));const l=this.grid?Wt(this.grid,r.x,r.y):0,c=r.kind==="vehicle"?.36:r.kind==="at"?.2:.08,h=a?e.time-r.down:0,u=a?Math.max(0,Math.min(1,(h-.9)/4))*1.6:0,d=a?e.units.find(x=>x.alive&&x.owner===r.owner&&x.id!==r.id):void 0,f=d?d.x-r.x:0,m=d?d.y-r.y:-1,y=Math.hypot(f,m)||1;o.position.set(r.x+f/y*u,l+c,r.y+m/y*u),o.rotation.y=r.facing-Math.PI/2;const g=r.alive&&r.knockUntil>e.time;o.rotation.z=a?Math.min(Math.PI/2,h*2):g?.75:0,o.position.y=l+(a?.16:c);const p=o.getObjectByName("turret");if(p){let x=r.turret-r.facing;for(;x>Math.PI;)x-=Math.PI*2;for(;x<-Math.PI;)x+=Math.PI*2;p.rotation.y=x}this.applyLod(o,r,e);const _=e.sky.rain>.2||e.sky.snow>0,w=o.getObjectByName("legL"),M=o.getObjectByName("legR"),A=r.path.length>0?Math.sin(this.clock*9+r.id)*.7:0;w&&(w.rotation.x=A),M&&(M.rotation.x=-A);const v=o.getObjectByName("armR");v&&(v.rotation.x=r.order==="attack"||r.order==="defend"?-1.1:-.2),o.traverse(x=>{const C=x;C.material&&_&&C.material instanceof qe&&(C.material.roughness=.35)})}for(const[r,a]of this.units)i.has(r)||(this.scene.remove(a),this.units.delete(r));if(this.puffWeather(e.sky),this.applySky(e.sky),this.easeFocus(t),this.stepCoast(t),this.moveMark&&(this.moveMark.visible=this.clock<this.moveMarkUntil,this.moveMark.rotation.z=this.clock*1.4),this.syncField(e),this.syncBreaks(e,t),this.syncArcs(e),this.glance+=(this.glanceTo-this.glance)*(1-Math.exp(-t*4)),this.roomVisible()||(this.glanceTo=0),this.placeCamera(),this.drawMapGrid(),this.hq){const r=this.dist>=this.zoomMax*.78;this.hq.root.visible=r,r&&this.hq.update(this.clock,this.advisorTalk,this.camera.position)}if(this.omaha){const r=St.smoothstep(this.dist,14,26)*(1-St.smoothstep(this.dist,70,92));this.omaha.labels.visible=r>.05,this.omaha.labels.traverse(a=>{const o=a;o.material&&"opacity"in o.material&&(o.material.opacity=r)}),this.omaha.update(this.clock,this.dist)}this.waterMat&&(this.waterMat.uniforms.uTime.value=this.clock);for(const r of e.shots){const a=r.weapon==="naval"||r.weapon==="flak88"||r.weapon==="gun75"||r.weapon==="sherman75"||!!r.mortar,o=new Be(r.weapon==="mg42"?14090138:a?16756832:16770736);this.emit(r.x,1.1,r.y,o,a?8:3,1);const l=this.readScale();if(this.addFlash(r.x,r.y,o,(a?1.4:.7)*l),r.tx!=null&&r.ty!=null&&this.tracers.length<s.tracers){const c=r.weapon==="mg42"||r.weapon==="m1919";this.addTracer(r.x,r.y,r.tx,r.ty,ay(r.weapon,r.side??"us"),c?.42:.16,(c?.16:.07)*l)}if(r.tx!=null&&r.ty!=null){this.addFlash(r.tx,r.ty,new Be(r.surface==="water"?14018282:a?16756832:15194032),(a?2.2:.8)*l,.28);const c=r.surface==="water"?14018282:r.surface==="sand"?13812386:r.surface==="concrete"?13157050:9075298;this.emit(r.tx,(this.grid?Wt(this.grid,r.tx,r.ty):0)+.3,r.ty,new Be(c),r.surface==="water"?8:5,r.surface==="water"?1.4:.6)}}this.stepTracers(t),this.stepFlashes(t),this.stepSparks(t),this.composer?this.composer.render():this.renderer.render(this.scene,this.camera)}makeUnit(e){const t=new pt,i=this.makeToken(e),s=this.buildModel(e);i.name="token",s.name="model";const r=new Di(new fi({map:this.flagBadge(),transparent:!0,depthWrite:!1,opacity:0}));return r.name="badge",r.center.set(.5,0),r.raycast=()=>{},r.position.y=1.6,t.add(i,s,r),t}flagMap=null;flagBadge(){if(this.flagMap)return this.flagMap;const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d");t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.clip();for(let s=0;s<13;s++)t.fillStyle=s%2===0?"#b22234":"#f4f1e8",t.fillRect(0,s*128/13,128,128/13+1);t.fillStyle="#3c3b6e",t.fillRect(4,4,54,38),t.fillStyle="#f4f1e8";for(let s=0;s<4;s++)for(let r=0;r<5;r++)t.beginPath(),t.arc(12+r*9,10+s*8,1.3,0,Math.PI*2),t.fill();const i=new Xi(e);return i.colorSpace=wt,this.flagMap=i,i}worldForPixels(e){const t=Math.max(1,this.canvas.clientHeight),i=this.camera.fov*Math.PI/180;return e/t*2*Math.tan(i/2)*Math.max(8,this.dist)}makeToken(e){const t=new pt,i=e.kind==="vehicle"||e.kind==="air"||e.kind==="truck"||e.kind==="drone",s=new oe(new Lt(i?.55:.4,i?.58:.44,.14,10),new qe({color:i?e.owner===0?12041408:9070428:7030320,roughness:i?.38:.84,metalness:i?.7:.04,transparent:!0})),r=new oe(new Lt(.02,.02,.8,4),new qe({color:2366484,roughness:.7,transparent:!0}));r.position.y=.46;const a=new oe(new _n(.4,.22),new qe({color:e.owner===0?1985926:9252394,roughness:.55,side:Nt,transparent:!0}));a.position.set(.18,.7,0);const o=new oe(new pr(.62,.78,24),new mt({color:14857815,side:Nt,transparent:!0,opacity:0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.12,o.name="select",t.add(s,r,a,o),t}buildModel(e){const t=new pt,i=_i(e.piece),s=new qe({color:e.owner===0?7172936:6961714,roughness:.55,metalness:.45,transparent:!0}),r=new qe({color:e.owner===0?5134908:5916214,roughness:.9,transparent:!0});if(e.piece==="m4a1"||e.piece==="dd-sherman"){const a=new oe(new qt(.55,12,8),s);a.scale.set(1.5,.55,.9);const o=new oe(new qt(.28,10,8),s);o.position.set(.1,.45,0);const l=new oe(new Lt(.04,.05,.9,6),s);l.rotation.z=Math.PI/2,l.position.set(.7,.5,0),t.add(a);const c=new pt;if(c.name="turret",c.position.set(.1,.45,0),o.position.set(0,0,0),l.position.set(.6,.05,0),c.add(o,l),t.add(c),e.piece==="dd-sherman"){const h=new oe(new Lt(.7,.75,.7,8,1,!0),new qe({color:12760202,roughness:.8,side:Nt}));h.position.y=.7,t.add(h)}}else if(e.piece==="m4a3"||e.piece==="m1a1"||e.piece==="m1a2"){const a=new oe(new De(1.5,.4,.8),s),o=new oe(new De(.7,.25,.78),s);o.position.set(.7,.2,0),o.rotation.z=-.5;const l=new oe(new De(.55,.28,.5),s);l.position.y=.4;const c=new oe(new Lt(.04,.05,e.piece.startsWith("m1")?1.3:.85,6),s);c.rotation.z=Math.PI/2,c.position.set(.9,.45,0),t.add(a,o);const h=new pt;h.name="turret",h.position.set(0,.4,0),l.position.set(0,0,0),c.position.set(.9,.05,0),h.add(l,c),t.add(h)}else if(e.piece==="flak88"||e.piece==="pak75"||e.piece==="pak50"||e.piece==="mg42"||e.piece==="mortar81"){const a=e.piece==="flak88"?1.5:e.piece==="mortar81"?.7:e.piece==="mg42"?.8:1,o=new oe(new Lt(e.piece==="mg42"?.03:.045,.05,a,6),s);o.rotation.z=Math.PI/2,o.position.set(a*.45,0,0);const l=new pt;l.name="turret",l.position.y=.4,l.add(o),t.add(l)}else if(e.piece==="stug-g"){const a=new oe(new De(1.4,.35,.75),s),o=new oe(new De(.7,.32,.6),s);o.position.set(-.05,.3,0);const l=new oe(new Lt(.045,.05,1.1,6),s);l.rotation.z=Math.PI/2,l.position.set(.7,.38,.08),t.add(a,o);const c=new pt;c.name="turret",c.position.set(.2,.38,0),l.position.set(.5,0,.08),c.add(l),t.add(c)}else if(e.piece==="mrap"){const a=new oe(new De(1.3,.7,.7),s);a.position.y=.45,t.add(a)}else if(e.piece==="m1114"){const a=new oe(new De(1.15,.45,.62),s);a.position.y=.35,t.add(a)}else if(i?.kind==="air"||i?.kind==="drone"){const a=new oe(new fr(.12,.8,4,8),s);a.rotation.z=Math.PI/2,a.position.y=3,t.add(a)}else for(let a=0;a<4;a++){const o=new oe(new fr(.08,.28,3,6),r);o.position.set((a-1.5)*.22,.3,a%2*.18),t.add(o)}return t.traverse(a=>{const o=a;o.isMesh&&(o.castShadow=!0,o.userData.unit=e.id)}),t}puffWeather(e){const t=e.rain>0||e.snow>0;if(t&&!this.rain){const s=new Float32Array(1800);for(let a=0;a<600;a++)s[a*3]=Math.random()*40,s[a*3+1]=Math.random()*12,s[a*3+2]=Math.random()*30;const r=new Et;r.setAttribute("position",new sn(s,3)),this.rain=new Tl(r,new Aa({color:e.snow>0?14542058:10466500,size:e.snow>0?.12:.05})),this.scene.add(this.rain)}if(!t&&this.rain&&(this.scene.remove(this.rain),this.rain=null),this.rain){const i=this.rain.geometry.attributes.position;for(let s=0;s<i.count;s++){let r=i.getY(s)-(e.snow>0?.03:.18);r<0&&(r=12),i.setY(s,r)}i.needsUpdate=!0}}applySky(e){const t=e.night,i=t?12175103:e.storm?12963030:16769712;this.sun.color.set(i),this.sun.intensity=t?.25:e.storm?.7:2.1;const s=t?.35:1.4;this.sun.position.set(10,s*18,6);const r=this.scene.fog;r.density=e.fog||e.cloud>90?.045:t?.02:.01,r.color.set(t?1844272:e.fog?12040114:10134440),e.storm&&Math.sin(this.clock*9)>.97?this.amb.intensity=1.6:this.amb.intensity=t?.25:.65}tokenMix(){return St.smoothstep(this.dist,18,62)}shakeGain(){return vn().cameraShake?1-St.smoothstep(this.dist,12,22):0}readScale(){return 1+this.tokenMix()*(.35+this.dist/48)}applyLod(e,t,i){const s=this.tokenMix(),r=e.getObjectByName("token"),a=e.getObjectByName("model"),o=i.selected.includes(t.id)&&t.owner===i.human&&t.alive,l=St.smoothstep(this.dist,22,58),c=o?1-l:1;if(a&&(this.fade(a,St.lerp(1,.55,s)*c),a.scale.setScalar(St.lerp(1,1.35,s))),r){this.fade(r,St.lerp(.15,1,s)*c),r.scale.setScalar(St.lerp(.8,2.4,s)),r.position.y=s*1.6,this.styleToken(r,t,i);const u=r.getObjectByName("select");u&&(u.visible=!1)}const h=e.getObjectByName("badge");if(h){const u=h.material;u.opacity=o?1:0,h.visible=o;const d=St.lerp(28,42,l),f=this.worldForPixels(d);h.scale.set(f,f,1),h.position.y=St.lerp(1.8,.35,l),h.userData.px=d}}emblemRead(e){const t=[];for(const i of e.units){if(!e.selected.includes(i.id))continue;const s=this.units.get(i.id),r=s?.getObjectByName("badge"),a=s?.getObjectByName("model");let o=1;a?.traverse(l=>{const h=l.material;h&&!Array.isArray(h)&&"opacity"in h&&(o=Number(h.opacity))}),t.push({id:i.id,flag:r?r.material.opacity:0,model:o,px:Number(r?.userData.px??0)})}return{dist:this.dist,rows:t}}styleToken(e,t,i){const r=e.children[0]?.material;if(!r)return;const a=i.shots.some(c=>Math.hypot(c.x-t.x,c.y-t.y)<1.1),o=i.time-t.underFireAt<1.4,l=t.hp<t.hpMax*.72;r.emissive=r.emissive??new Be,a?(r.emissive.set(t.piece==="mg42"?10354538:16769696),r.emissiveIntensity=1.4):l&&Math.sin(this.clock*9)>0?(r.emissive.set(12863290),r.emissiveIntensity=.9):(r.emissive.set(0),r.emissiveIntensity=0),e.position.x=o?Math.sin(this.clock*28+t.id)*.12:0}fade(e,t){e.visible=t>.04,e.traverse(i=>{const r=i.material;!r||Array.isArray(r)||!("opacity"in r)||(r.transparent=!0,r.opacity=t,r.depthWrite=t>.85)})}glideTo(e,t){this.glide={x:e,z:t}}aim(e){this.yaw=e}get focusPoint(){return{x:this.focus.x,z:this.focus.z}}get distance(){return this.dist}roomVisible(){return!!this.hq&&this.dist>=this.zoomMax*.78}setAdvisorTalk(e){this.advisorTalk=e}hitAdvisor(e,t){return this.hitStaff(e,t)==="advisor"}hitStaff(e,t){if(!this.hq||!this.roomVisible())return null;const i=this.canvas.getBoundingClientRect(),s=new Te((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),r=new To;r.setFromCamera(s,this.camera);const a=r.intersectObject(this.hq.root,!0);for(const o of a){let l=o.object;for(;l;){const c=l.name;if(Pa.some(h=>h.id===c))return c;l=l.parent}}return null}setGlance(e){this.glanceTo=Math.max(0,Math.min(1,e))}zoomCeiling(){return this.zoomMax}easeFocus(e){if(!this.glide)return;const t=1-Math.exp(-Math.max(.001,e)*4.2);this.focus.x+=(this.glide.x-this.focus.x)*t,this.focus.z+=(this.glide.z-this.focus.z)*t,Math.hypot(this.glide.x-this.focus.x,this.glide.z-this.focus.z)<.2&&(this.glide=null),this.rawFocus.copy(this.focus)}syncArcs(e){const t=e.units.filter(a=>a.alive&&a.arcs&&(e.arcsOn||a.id===e.picked)),i=e.arcsOn?Wa.filter(a=>!a.piece):[],s=`${e.arcsOn?"A":""}${e.picked??""}:${t.map(a=>a.id).join(",")}:${i.length}`;if(s===this.arcKey)return;this.arcKey=s;for(const a of[...this.arcGroup.children]){this.arcGroup.remove(a);const o=a;o.geometry?.dispose();const l=o.material;l&&!Array.isArray(l)&&l.dispose()}const r=(a,o,l)=>{l.position.y=(this.grid?Wt(this.grid,a,o):0)+.2,this.arcGroup.add(l)};for(const a of t)for(const o of a.arcs??[])r(a.x,a.y,uu(a.x,a.y,o.center,o.half,a.reach??12,a.id===e.picked));for(const a of i)for(const o of a.arcs)r(a.x,a.y,uu(a.x,a.y,o.center,o.half,14,!1))}syncBreaks(e,t){this.shake=Math.max(0,this.shake-t*1.1);const i=(a,o)=>this.grid?Wt(this.grid,a,o):0;for(const a of e.craters){if(this.seenCraters.has(a.id))continue;this.seenCraters.add(a.id),this.punch(a.x,a.y,a.r,a.depth),this.shake=Math.max(this.shake,a.r>2?.55:.28);const o=new oe(new $i(a.r,10),new mt({color:3814444,transparent:!0,opacity:.7,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.set(a.x,i(a.x,a.y)+.08,a.y),this.scene.add(o)}const s=Lo(this.quality),r=new Set;for(const a of e.booms){if(r.size>=s.debris)break;r.add(a.id);let o=this.booms.get(a.id);if(!o){o=new pt;const u=new Di(new fi({map:ir(),color:a.kind==="water"?14020338:16769696,transparent:!0,depthWrite:!1}));u.name="flash";const d=new Di(new fi({map:ir(),color:a.kind==="water"?10473688:16738842,transparent:!0,depthWrite:!1}));d.name="fire",o.add(u,d),this.booms.set(a.id,o),this.scene.add(o)}o.position.set(a.x,i(a.x,a.y)+.4,a.y),o.scale.setScalar(this.readScale());const l=a.life/a.max,c=o.getObjectByName("flash"),h=o.getObjectByName("fire");c&&c.scale.setScalar((1.2+(1-l)*3)*(a.kind==="water"?1.4:1)),h&&h.scale.setScalar(.6+(1-l)*1.8)}for(const[a,o]of this.booms)r.has(a)||(this.scene.remove(o),this.booms.delete(a));if(this.omaha)for(const a of e.props){const o=Nl(a);if(o==="intact")continue;const l=`${a.id}:${o}`;if(this.scarred.has(l))continue;this.scarred.add(l);const c=this.omaha.bits.find(h=>Math.hypot(h.x-a.x,h.z-a.y)<.85);if(o==="rubble"){c?.hide();const h=new oe(new De(a.r*1.4,.16,a.r),new qe({color:a.material==="concrete"?9078400:6968128,roughness:1}));h.position.set(a.x,i(a.x,a.y)+.08,a.y),this.scene.add(h)}else c?.scar(o)}}punch(e,t,i,s){if(!this.terrain||!this.grid)return;const r=this.terrain.geometry.attributes.position,a=this.grid;for(let o=0;o<r.count;o++){const l=r.getX(o)+a.w/2,c=r.getZ(o)+a.h/2,h=Math.hypot(l-e,c-t);if(h>i)continue;const u=s*(1-h/i);r.setY(o,r.getY(o)-u);const d=Math.max(0,Math.min(a.w-1,Math.round(l))),f=Math.max(0,Math.min(a.h-1,Math.round(c)));a.heights[f*a.w+d]=Math.max(-1.5,(a.heights[f*a.w+d]??0)-u)}r.needsUpdate=!0,this.terrain.geometry.computeVertexNormals()}syncField(e){const t=new Set,i=(r,a)=>this.grid?Wt(this.grid,r,a):0,s=Lo(this.quality);this.flareLights=0;for(const r of e.smokes){const a=`s${r.id}`;t.add(a);let o=this.field.get(a);o||(o=oy(r,s.puffs),this.field.set(a,o),this.scene.add(o)),o.position.set(r.x,i(r.x,r.y)+.35,r.y),o.scale.setScalar(this.readScale()),ly(o,r,this.clock)}for(const r of e.marks){const a=`m${r.id}`;t.add(a);let o=this.field.get(a);if(o)o.getObjectByName("flareLight")&&(this.flareLights+=1);else{const h=(r.method==="flare"||r.method==="para"||r.method==="star")&&this.flareLights<s.lights;o=r.method==="flare"||r.method==="para"||r.method==="star"?uy(r.method,r.color,h):this.makeMark(r.method,r.color),h&&(this.flareLights+=1),this.field.set(a,o),this.scene.add(o)}const l=o.userData.fall||0,c=r.method==="star"||r.method==="para"?6.2-l:r.method==="flare"?2.4:.45;o.position.set(r.x,i(r.x,r.y)+Math.max(.6,c),r.y),o.scale.setScalar(this.readScale()),(r.method==="flare"||r.method==="para"||r.method==="star")&&dy(o,r.life,18,this.clock)}for(const r of e.ruins){const a=`r${r.id}`;t.add(a);let o=this.field.get(a);o||(o=fy(r,s.debris),this.field.set(a,o),this.scene.add(o)),o.position.set(r.x,i(r.x,r.y),r.y),py(o,r,this.clock)}for(const r of e.events){const a=`e${r.id}`;t.add(a);let o=this.field.get(a);o||(o=my(r.kind),this.field.set(a,o),this.scene.add(o)),o.position.set(r.x,i(r.x,r.y)+.05,r.y);const l=1+Math.sin(this.clock*5)*.08;o.scale.setScalar(l*(.8+(1-Math.max(0,r.life)/9)*.4)),o.traverse(c=>{const h=c;h.material&&!Array.isArray(h.material)&&"opacity"in h.material&&(h.material.opacity=Math.max(.15,r.life/9))})}for(const[r,a]of this.field)t.has(r)||(this.scene.remove(a),this.field.delete(r))}addTracer(e,t,i,s,r,a=.16,o=.08){const l=(this.grid?Wt(this.grid,e,t):0)+.85,c=(this.grid?Wt(this.grid,i,s):0)+.5,h=i-e,u=s-t,d=Math.max(.4,Math.hypot(h,u)),f=new _n(o,d),m=new mt({color:r,transparent:!0,opacity:.9,depthWrite:!1,side:Nt}),y=new oe(f,m),g=new W(h,0,u).normalize(),p=new W().crossVectors(new W(0,1,0),g).normalize();y.quaternion.setFromRotationMatrix(new at().makeBasis(p,g,new W(0,1,0))),y.position.set((e+i)/2,(l+c)/2,(t+s)/2),this.scene.add(y),this.tracers.push({mesh:y,life:a,max:a})}addFlash(e,t,i,s,r=.09){const a=(this.grid?Wt(this.grid,e,t):0)+.9,o=new Di(new fi({map:ir(),color:i,transparent:!0,depthWrite:!1,blending:ya}));o.position.set(e,a,t),o.scale.setScalar(s),this.scene.add(o),this.flashes.push({sprite:o,life:r,max:r})}stepFlashes(e){this.flashes=this.flashes.filter(t=>{t.life-=e;const i=t.sprite.material;return i.opacity=Math.max(0,t.life/t.max),t.life>0?!0:(this.scene.remove(t.sprite),i.dispose(),!1)})}stepTracers(e){this.tracers=this.tracers.filter(t=>{t.life-=e;const i=t.mesh.material;return i.opacity=Math.max(0,t.life/t.max),t.life>0?!0:(this.scene.remove(t.mesh),t.mesh.geometry.dispose(),i.dispose(),!1)})}makeMark(e,t){const i=t==="red"?12863290:t==="violet"?8212136:t==="yellow"?13809738:t==="green"?4099910:16052708;return e==="laser"?new oe(new De(.05,.05,3),new mt({color:16729156})):e==="ir"?new oe(new qt(.18,8,8),new mt({color:7175423})):e==="flare"||e==="para"||e==="star"?new oe(this.flareGeo,new mt({color:i})):new oe(new qt(.28,10,8),new mt({color:i,transparent:!0,opacity:.92}))}placeCamera(){const e=St.clamp((this.dist-10)/52,0,1),t=St.lerp(7.4,this.dist*.62,e),i=St.lerp(1.45,this.dist*.8,e);let s=this.focus.x,r=this.focus.z,a=this.yaw;if(this.roomVisible()&&this.hq){const l=this.hq.root.position.x+this.hq.staffLocalX*this.hq.root.scale.x;s=St.lerp(this.focus.x,l,this.glance),r=St.lerp(this.focus.z,this.hq.root.position.z,this.glance),a=this.yaw+this.glance*(Math.PI/2)}this.camera.position.set(s+Math.sin(a)*t,i,r+Math.cos(a)*t);const o=this.shake*this.shakeGain();this.camera.position.x+=Math.sin(this.clock*42)*o,this.camera.position.y+=Math.cos(this.clock*31)*o*.65,this.camera.lookAt(s,St.lerp(.55,0,e),r)}setZoomRange(e,t){this.zoomMin=e,this.zoomMax=t,this.dist=St.clamp(this.dist,e,t)}look(e,t,i){this.dist=St.clamp(e,this.zoomMin,this.zoomMax),this.glide=null,this.coastX=0,this.coastZ=0,t!=null&&i!=null&&(this.focus.set(t,0,i),this.rawFocus.copy(this.focus)),this.placeCamera()}cameraState(){return{x:this.focus.x,z:this.focus.z,dist:this.dist,coast:Math.hypot(this.coastX,this.coastZ)}}snapToTable(){this.dist=Math.min(this.zoomMax,64)}stopGlide(){this.glide=null,this.coastX=0,this.coastZ=0}gliding(){return this.glide!=null||Math.hypot(this.coastX,this.coastZ)>.2}markMove(e,t){this.moveMark||(this.moveMark=new oe(new pr(.35,.5,20),new mt({color:14857815,side:Nt,transparent:!0,opacity:.9,depthWrite:!1})),this.moveMark.rotation.x=-Math.PI/2,this.scene.add(this.moveMark));const i=this.grid?Wt(this.grid,e,t)+.15:.15;this.moveMark.position.set(e,i,t),this.moveMark.visible=!0,this.moveMarkUntil=this.clock+2.4}pulseAt(e,t){const i=document.createElement("div");i.className="sel-pulse",i.style.left=`${e}px`,i.style.top=`${t}px`,document.body.appendChild(i),window.setTimeout(()=>i.remove(),500)}stepCoast(e){if(!e||this.fingerDown)return;const t=this.mapLimits();if(this.coastX!==0||this.coastZ!==0){this.rawFocus.x+=this.coastX*e,this.rawFocus.z+=this.coastZ*e;const s=Math.exp(-e/.36);this.coastX*=s,this.coastZ*=s,Math.hypot(this.coastX,this.coastZ)<.02*(this.dist/30)&&(this.coastX=0,this.coastZ=0)}const i=1-Math.exp(-e/.22);this.rawFocus.x<t.minX?(this.rawFocus.x+=(t.minX-this.rawFocus.x)*i,this.coastX<0&&(this.coastX*=Math.exp(-e/.1))):this.rawFocus.x>t.maxX&&(this.rawFocus.x+=(t.maxX-this.rawFocus.x)*i,this.coastX>0&&(this.coastX*=Math.exp(-e/.1))),this.rawFocus.z<t.minZ?(this.rawFocus.z+=(t.minZ-this.rawFocus.z)*i,this.coastZ<0&&(this.coastZ*=Math.exp(-e/.1))):this.rawFocus.z>t.maxZ&&(this.rawFocus.z+=(t.maxZ-this.rawFocus.z)*i,this.coastZ>0&&(this.coastZ*=Math.exp(-e/.1))),this.focusFromRaw()}mapLimits(){const e=this.grid?.w??36,t=this.grid?.h??24;return{minX:1,maxX:Math.max(2,e-1),minZ:1,maxZ:Math.max(2,t-1)}}rubber(e,t,i){return e<t?t-7*(1-Math.exp(-(t-e)/7)):e>i?i+7*(1-Math.exp(-(e-i)/7)):e}focusFromRaw(){const e=this.mapLimits();this.focus.x=this.rubber(this.rawFocus.x,e.minX,e.maxX),this.focus.z=this.rubber(this.rawFocus.z,e.minZ,e.maxZ)}planeAt(e,t){const i=this.canvas.getBoundingClientRect();if(i.width<2||i.height<2)return null;const s=new Te((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),r=new To;r.setFromCamera(s,this.camera);const a=r.ray.direction;if(Math.abs(a.y)<1e-4)return null;const o=-r.ray.origin.y/a.y;if(o<=0)return null;const l=r.ray.origin.clone().addScaledVector(a,o);return{x:l.x,z:l.z}}trackFinger(e,t,i,s){const r=this.planeAt(i,s),a=this.planeAt(e,t);if(!r||!a)return;const o=vn(),l=o.invertPan?-1:1,c=o.panSens||1;this.rawFocus.x+=(r.x-a.x)*c*l,this.rawFocus.z+=(r.z-a.z)*c*l,this.focusFromRaw(),this.placeCamera()}attachInput(e){const t=this.canvas,i=new Map,s=document.createElement("div");s.className="sel-box",s.hidden=!0,t.parentElement?.appendChild(s);let r=0,a=0,o=0,l=0,c=!1,h=!1,u=0,d=0,f=0,m=0,y=!1,g=!1,p=!1,_=!1,w=null,M=0;const R=450,A=()=>{cancelAnimationFrame(M),w?.remove(),w=null},v=(S,T,P)=>{A(),w=document.createElement("div"),w.className="hold-ring",w.style.left=`${S}px`,w.style.top=`${T}px`,w.innerHTML='<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="18"></circle></svg>',document.body.appendChild(w);const D=()=>{if(!w)return;const L=Math.min(1,(performance.now()-P)/R);w.style.setProperty("--p",String(L)),L<1&&(M=requestAnimationFrame(D))};M=requestAnimationFrame(D)},x=(S,T)=>{const P=Math.min(o,S),D=Math.min(l,T);s.hidden=!1,s.style.left=`${P}px`,s.style.top=`${D}px`,s.style.width=`${Math.abs(S-o)}px`,s.style.height=`${Math.abs(T-l)}px`};t.addEventListener("wheel",S=>{S.preventDefault(),this.zoom(S.deltaY>0?1.07:.93)},{passive:!1}),t.addEventListener("pointerdown",S=>{try{t.setPointerCapture(S.pointerId)}catch{}i.set(S.pointerId,{x:S.clientX,y:S.clientY});const T=this.gliding();if(this.fingerDown=!0,this.coastTrail=[],this.stopGlide(),T&&(p=!0),i.size===1){const P=performance.now();y=P-d<320&&Math.hypot(S.clientX-f,S.clientY-m)<36,o=S.clientX,l=S.clientY,c=!1,h=!1,g=!1,window.clearTimeout(u),y||(v(S.clientX,S.clientY,P),u=window.setTimeout(()=>{if(!c&&i.size===1&&!g){h=!0,_=!0,A();const D=this.groundAt(o,l);e.hold(D?.x??0,D?.y??0,o,l)}},R))}if(i.size===2){window.clearTimeout(u),A(),_=!1,y=!1,g=!1,s.hidden=!0;const[P,D]=[...i.values()];r=Math.hypot(P.x-D.x,P.y-D.y),a=Math.atan2(D.y-P.y,D.x-P.x)}}),t.addEventListener("pointermove",S=>{const T=i.get(S.pointerId);if(!T)return;i.set(S.pointerId,{x:S.clientX,y:S.clientY});const P=Math.hypot(S.clientX-o,S.clientY-l);if(_&&i.size===1){e.wheelMove?.(S.clientX,S.clientY);return}if(P>16&&!_&&(window.clearTimeout(u),A()),P>18&&(c=!0,window.clearTimeout(u),A()),i.size===2){const[D,L]=[...i.values()],G=Math.hypot(D.x-L.x,D.y-L.y),q=Math.atan2(L.y-D.y,L.x-D.x);if(r>0){this.zoom(r/G);let H=q-a;for(;H>Math.PI;)H-=Math.PI*2;for(;H<-Math.PI;)H+=Math.PI*2;Math.abs(H)<1.1&&this.twist(H)}r=G,a=q}else i.size===1&&y&&P>14?(g=!0,x(S.clientX,S.clientY)):i.size===1&&c&&!y&&(this.trackFinger(S.clientX,S.clientY,T.x,T.y),this.coastTrail.push({t:performance.now(),dx:this.rawFocus.x,dz:this.rawFocus.z}),this.coastTrail.length>6&&this.coastTrail.shift())});const C=S=>{if(i.delete(S.pointerId),this.fingerDown=i.size>0,i.size<2&&(r=0),S.type!=="pointerup"){A();return}if(window.clearTimeout(u),A(),_&&i.size===0){_=!1,e.wheelUp?.(S.clientX,S.clientY);return}if(i.size>0)return;if(g){s.hidden=!0,e.box(o,l,S.clientX,S.clientY),y=!1,g=!1,d=0;return}if(c||h){if(c&&(p=!1),c&&!y){const L=this.coastTrail[this.coastTrail.length-1],G=this.coastTrail[this.coastTrail.length-2],q=G&&L?(L.t-G.t)/1e3:0,H=L?performance.now()-L.t<400:!1;G&&L&&H&&q>.012&&q<.45&&(this.coastX=(L.dx-G.dx)/q,this.coastZ=(L.dz-G.dz)/q)}this.coastTrail=[];return}if(p){p=!1;return}const T=performance.now(),P=this.groundAt(S.clientX,S.clientY);if(y){y=!1,d=0,P&&e.doubleTap(P.x,P.y);return}d=T,f=S.clientX,m=S.clientY;const D=this.hitStaff(S.clientX,S.clientY);if(D){e.staff?.(D);return}P&&e.tap(P.x,P.y,S.clientX,S.clientY)};t.addEventListener("pointerup",C),t.addEventListener("pointercancel",C)}zoom(e){const t=vn(),i=t.zoomSens||1,s=e>=1?1+(e-1)*i:1-(1-e)*i,r=t.invertZoom?1/Math.max(.05,s):s;this.dist=St.clamp(this.dist*r,this.zoomMin,this.zoomMax)}pan(e,t){const i=this.canvas.getBoundingClientRect(),s=i.left+i.width/2,r=i.top+i.height/2,a=this.planeAt(s,r),o=this.planeAt(s+e,r+t),l=vn(),c=l.invertPan?-1:1,h=l.panSens||1;!a||!o||(this.rawFocus.x+=(a.x-o.x)*h*c,this.rawFocus.z+=(a.z-o.z)*h*c,this.focusFromRaw())}twist(e){const t=vn(),i=t.invertTwist?-1:1;this.yaw+=e*(t.twistSens||1)*i}drawMapGrid(){const e=this.gridOverlay,t=this.canvas.clientWidth||1,i=this.canvas.clientHeight||1;(e.width!==t||e.height!==i)&&(e.width=t,e.height=i);const s=e.getContext("2d");if(!s)return;s.clearRect(0,0,t,i);const r=St.smoothstep(this.dist,24,42);if(!this.grid||r<.03)return;s.save(),s.globalAlpha=r*.85,s.strokeStyle="#e4d7b0",s.fillStyle="#e4d7b0",s.lineWidth=1,s.font="12px ui-monospace, monospace";const a=8,o=6,l=this.grid.w,c=this.grid.h;for(let h=0;h<=a;h++){const u=h/a*l,d=this.screenOf(u,0),f=this.screenOf(u,c);if(!(!d||!f)&&(s.beginPath(),s.moveTo(d.x,d.y),s.lineTo(f.x,f.y),s.stroke(),h<a)){const m=this.screenOf(u+l/a/2,.6);m&&s.fillText(String.fromCharCode(65+h),m.x,m.y)}}for(let h=0;h<=o;h++){const u=h/o*c,d=this.screenOf(0,u),f=this.screenOf(l,u);if(!(!d||!f)&&(s.beginPath(),s.moveTo(d.x,d.y),s.lineTo(f.x,f.y),s.stroke(),h<o)){const m=this.screenOf(.8,u+c/o/2);m&&s.fillText(String(h+1),m.x,m.y)}}s.restore()}screenOf(e,t){const i=this.camera.position,s=new W;this.camera.getWorldDirection(s);const r=new W(e,.4,t);if(r.clone().sub(i).dot(s)<=0)return null;const a=r.project(this.camera),o=this.canvas.getBoundingClientRect();return{x:o.left+(a.x*.5+.5)*o.width,y:o.top+(-a.y*.5+.5)*o.height}}groundAt(e,t){const i=this.canvas.getBoundingClientRect(),s=new Te((e-i.left)/i.width*2-1,-((t-i.top)/i.height)*2+1),r=new To;if(r.setFromCamera(s,this.camera),!this.terrain)return null;const a=r.intersectObject(this.terrain,!1)[0];return a?{x:a.point.x,y:a.point.z}:null}clearField(){for(const e of this.units.values())this.scene.remove(e);this.units.clear(),this.terrain&&this.scene.remove(this.terrain)}dispose(){this.alive=!1,this.renderer.dispose(),this.canvas.remove(),this.gridOverlay.remove()}}const Sy=[{id:"dummy",name:"DUMMY POSITION",stamp:"SECRET",cost:20,seconds:42,cooldown:28,blurb:"Fake units and a fake base signature in the sector.",era:{modern:"Inflatable shapes and a false electronic signature.",ww2:"Ghost Army inflatable armor, nets, and loudspeakers.",vietnam:"Dummy firebase, empty hootches, and recorded chatter."}},{id:"concealment",name:"CONCEALMENT",stamp:"SECRET",cost:16,seconds:30,cooldown:24,blurb:"Friendly units in the sector stay off enemy eyes.",era:{modern:"Camouflage, thermal screens, and discipline.",ww2:"Nets, foliage, and smoke over the guns.",vietnam:"Canopy, mud, and no fresh tracks."}},{id:"emcon",name:"EMCON",stamp:"SECRET",cost:12,seconds:28,cooldown:22,blurb:"Emissions control. Enemy signals tools go deaf here.",era:{modern:"Radios cold. Datalinks off.",ww2:"Radio silence. Wireless sets stay off.",vietnam:"Radio silence on the team net."}},{id:"humint",name:"HUMINT",stamp:"SECRET",cost:22,seconds:18,cooldown:26,blurb:"A source confirms the real units in the sector.",era:{modern:"A walk-in marks who is actually there.",ww2:"A patrol and a prisoner. Real guns only.",vietnam:"A trail watcher counts real bodies, not props."}},{id:"sigint",name:"SIGINT",stamp:"SECRET",cost:24,seconds:20,cooldown:26,blurb:"Read enemy orders in the sector.",era:{modern:"Traffic analysis on their command net.",ww2:"Wireless intercept. You hear the next bound.",vietnam:"A monitor set on their battalion frequency."}},{id:"tempo",name:"TEMPO",stamp:"SECRET",cost:18,seconds:18,cooldown:24,blurb:"Friendly units in the sector move faster.",era:{modern:"A short, violent bound before they reset.",ww2:"Push while their guns are still shifting.",vietnam:"Move in the gap between their adjustments."}},{id:"psyop",name:"PSYOP",stamp:"SECRET",cost:22,seconds:16,cooldown:30,blurb:"Enemy morale drops. A rout comes sooner.",era:{modern:"Broadcasts aimed at a unit that is already shaking.",ww2:"Leaflets and a loudspeaker calling them out.",vietnam:"Loudspeakers on the tree line."}},{id:"hold",name:"HOLD THE LINE",stamp:"SECRET",cost:14,seconds:24,cooldown:28,blurb:"No retreat. Morale cannot fall through the floor.",era:{modern:"The order is to stay. Leaders keep the line.",ww2:"Stand fast. No voluntary retreat.",vietnam:"Hold the wire until the guns shift."}},{id:"isr",name:"ISR SWEEP",stamp:"SECRET",cost:26,seconds:14,cooldown:24,blurb:"Reveal the sector, including what is fake.",era:{modern:"A pass with radar and a drone.",ww2:"Photo run and a low reconnaissance.",vietnam:"A bird dog and a flare pass."}},{id:"feint",name:"FEINT / MEACONING",stamp:"SECRET",cost:18,seconds:22,cooldown:26,blurb:"False radio traffic. A contact that is not there.",era:{modern:"Meaconing and a fake net in the wrong sector.",ww2:"A wireless deception. The attack seems to be elsewhere.",vietnam:"A false team net. Their reserves turn the wrong way."}},{id:"jam",name:"JAM",stamp:"SECRET",cost:20,seconds:16,cooldown:22,blurb:"Their radios in the sector fill with noise.",era:{modern:"Barrage jamming on the command net.",ww2:"A transmitter sat on their frequency.",vietnam:"The battalion net is a wall of static."}},{id:"spoof",name:"SPOOF",stamp:"SECRET",cost:28,seconds:8,cooldown:34,blurb:"A false order pulls an enemy unit off its line.",era:{modern:"A mimicked callsign and a bad grid.",ww2:"A stolen callsign sends one platoon the wrong way.",vietnam:"A false extraction azimuth."}},{id:"cyber",name:"CYBER INTRUSION",stamp:"SECRET",cost:32,seconds:18,cooldown:40,blurb:"Enemy production in the sector stops.",era:{modern:"Their headquarters network locks up.",ww2:"The switchboard and the fuel point are sabotaged.",vietnam:"A sapper team cuts the generator and the wire."}},{id:"comsec",name:"COMSEC",stamp:"SECRET",cost:16,seconds:30,cooldown:20,blurb:"Counters enemy signals intelligence and jamming.",era:{modern:"New fills. Their intercept goes stale.",ww2:"Codes changed. The jammer loses the net.",vietnam:"A burst transmission and a new SOI."}}];function Il(n){return Sy.find(e=>e.id===n)}const Ey={dummy:"Dummy vehicles and a false radio picture on a side street.",concealment:"Nets, dust, and no lights. The post looks empty from the road.",emcon:"Emissions control. The outpost net stays off.",humint:"A local source marks who is actually in the neighborhood.",sigint:"A monitor on their handheld radios.",tempo:"A short bound before they reset the ambush.",psyop:"A loudspeaker truck. It can hurry a break, or harden one.",hold:"Hold the outpost. Do not give the block back.",isr:"A drone pass. It shows the real posts and the dummies.",feint:"False traffic on a net they are listening to.",jam:"Their handhelds fill with noise.",spoof:"A mimicked call pulls a group the wrong way.",cyber:"A headquarters computer and a generator go down.",comsec:"New fills. Their eavesdrop goes stale."};function Dl(n,e){return e==="gwot"?Ey[n.id]??n.era.modern:n.era[e]}function Ty(n){let e=1,t=1,i=1,s=1,r=1,a=1,o=1,l=0,c=1,h=1,u=1,d=0,f=1;return(n.rain>.4||n.code===61||n.code===63||n.code===65||n.code===51)&&(e*=.82,t*=.78,i*=.62),(n.snow>0||n.code===71||n.code===73||n.code===75)&&(e*=.7,t*=.66,i*=.5),(n.fog||n.cloud>90)&&(s*=.62,r*=.45,a*=.4),n.wind>35&&(a*=.55,o*=.5,l=n.wind/40),(n.storm||n.gust>55||n.code>=95)&&(c*=.45,h*=.4,r*=.35,s*=.8),(n.heat||n.temp>=35)&&(u*=1.25,d=.35),n.night&&(s*=.42,f*=1.35,r*=.7),{armor:e,truck:t,offroad:i,sight:s,air:r,drone:a,para:o,smokeDrift:l,radio:c,ew:h,fuel:u,fatigue:d,sof:f}}function xr(n,e){return n==="modern"||n==="gwot"?e==="vehicle"||e==="sof"||e==="air"||e==="drone":!1}function Ay(n,e,t,i,s,r,a,o){const c=s>92,h=i>=60;return{code:n,temp:e,wind:t,gust:i,cloud:s,rain:r,snow:0,fog:c,storm:h,heat:e>=35,night:o,hour:a}}function Ry(n=12){return{...Ay(1,16,8,14,20,0,n,n<6||n>=20),source:"clear",label:"Clear",credit:"No fetch. Clear setting."}}const Cy=/fictional officer|historical man|not a character|this build|secondary accounts|wording is not|do not treat/i;function qa(n){return/history note|not a character/i.test(n)}function La(n){return/history note|not a character|war department|american forces in action|pointe du hoc was a separate|independent astronomer|verbatim|this build|secondary accounts/i.test(n)}function Py(n){const e=`${n.theater} ${n.place} ${n.title}`.toLowerCase();return n.era==="vietnam"?"VIETNAM":n.era==="gwot"||n.era==="modern"?/afghan|kunar|marjah|sangin/.test(e)?"AFGHANISTAN":/iraq|ramadi|fallujah|baghdad|nasir|anbar/.test(e)?"IRAQ":n.theater.toUpperCase():/pacific|solomon|iwo|okinawa|tarawa|guam|saipan|peleliu|philippines|wake|midway/.test(e)?"PACIFIC THEATER":/normandy|omaha|utah|europe|france|belgium|italy|netherlands|germany|market|bastogne/.test(e)?`EUROPEAN THEATER — ${n.theater.toUpperCase()}`:n.theater.toUpperCase()}function Ly(n,e){if(qa(n)||La(e))return null;const i=e.split(/(?<=\.)\s+/).map(s=>s.trim()).filter(s=>s&&!Cy.test(s)&&!La(s)).join(" ").trim();return i?{who:Ny(n),text:i}:null}function Ny(n){return/naval/i.test(n)?"NAVAL":/staff/i.test(n)?"STAFF":/civil/i.test(n)?"CIVIL":/liaison/i.test(n)?"LIAISON":/intel/i.test(n)?"INTEL":/command|captain|lead/i.test(n)?"COMMAND":"NET"}function Iy(n,e){const t=Py(n),i=[];for(const s of D_(n,e)){const r=/MCDP|MCRP|Open-Meteo|CC BY/i.test(s.source);i.push({text:s.text,source:s.source,theater:r?"DOCTRINE":t})}for(const s of n.advice)qa(s.speaker)&&i.push({text:s.text,source:s.source,theater:t});for(const s of n.really)i.push({text:s,source:n.sources[0]??"",theater:t});return i.length?i:[{text:n.briefing,source:n.sources[0]??"",theater:t}]}const du="af-load-note";function Fd(n){const e=Iy(n,n.era);let t=0;try{t=Number(localStorage.getItem(du)??"0")||0}catch{t=0}const i=e[(t%e.length+e.length)%e.length];try{localStorage.setItem(du,String(t+1))}catch{}return i}const Ni={red:"#c4473a",violet:"#7d4ea8",yellow:"#d2b84a",green:"#3e8f46",white:"#f4f1e4"};function Dy(n){return Ni[n]}function Uy(n,e,t,i){return n==="modern"||n==="gwot"?e==="enemy"?{method:"laser",color:"red",name:"laser designator"}:{method:"ir",color:"violet",name:e==="supply"||e==="landing"?"IR strobe, landing":"IR strobe"}:n==="vietnam"?t?{method:"flare",color:e==="enemy"?"red":"white",name:"pen flare"}:e==="enemy"?{method:"smoke",color:"red",name:"red smoke"}:e==="supply"||e==="landing"?{method:"smoke",color:"violet",name:"violet smoke"}:e==="friendly"?{method:"smoke",color:"yellow",name:"yellow smoke"}:{method:"smoke",color:"green",name:"green smoke"}:t?e==="enemy"?{method:"star",color:"white",name:"star shell"}:{method:"para",color:e==="supply"||e==="landing"?"violet":"green",name:"parachute flare"}:e==="enemy"?{method:"smoke",color:"red",name:"M18 red smoke"}:e==="supply"||e==="landing"?{method:"smoke",color:"violet",name:"M18 violet smoke"}:e==="friendly"?{method:"smoke",color:"yellow",name:"M18 yellow smoke"}:{method:"smoke",color:"green",name:"M18 green smoke"}}function Fy(n,e){if(n==="modern"||n==="gwot")return[{color:Ni.red,text:"Laser — enemy"},{color:"#6d7cff",text:"IR strobe — friendly / landing"}];const t=[{color:Ni.red,text:"Red — enemy target"},{color:Ni.violet,text:"Violet — supply or landing"},{color:Ni.yellow,text:"Yellow — friendly"},{color:Ni.green,text:"Green — assault lane"}];return e&&t.push({color:Ni.white,text:n==="vietnam"?"Pen flare":"Flare or star shell"}),t}function ky(n,e){const t="ABCDEFGHIJKLMNOP";return`${t[Math.max(0,Math.min(t.length-1,Math.floor(n/3)))]??"A"}${Math.max(1,Math.round(e))}`}function Oy(n){return n==="naval"?"enemy":n==="assault"?"lane":n==="ammo"||n==="reinforcements"?"supply":"friendly"}let Hi=1;function By(n,e){const t=.55+n.sky.wind/22,i=-.7;for(const r of n.smokes)r.life-=e,r.x+=Math.cos(i)*t*(r.role==="marker"?.22:.4)*e,r.y+=Math.sin(i)*t*(r.role==="marker"?.22:.4)*e,r.r=Math.min(r.role==="marker"?2.2:4.2,r.r+e*.12);n.smokes=n.smokes.filter(r=>r.life>0);for(const r of n.marks)r.life-=e;n.marks=n.marks.filter(r=>r.life>0);for(const r of n.events)r.life-=e;n.events=n.events.filter(r=>r.life>0);for(const r of n.heals){const a=n.units.find(o=>o.id===r.id&&o.alive);a&&(a.hp=Math.min(a.hpMax,a.hp+8*e))}n.heals=n.heals.filter(r=>r.until>n.time);const s=n.strikes.filter(r=>n.time>=r.at);n.strikes=n.strikes.filter(r=>n.time<r.at);for(const r of s){for(const a of n.units)a.alive&&(Math.hypot(a.x-r.x,a.y-r.y)>r.r||(a.hp-=r.dmg*(a.owner===n.human?.25:1),a.hp<=0&&(Mc(n,a),Un(n,"killed",a.x,a.y,`${a.callsign||a.name} is gone.`))));n.shots.push({weapon:r.weapon,x:r.x,y:r.y,tx:r.x,ty:r.y,side:"us",surface:"sand"}),Dd(n,r.x,r.y,r.x,r.y,"naval","sand"),Un(n,"destroyed",r.x,r.y,"Fire mission on the deck.")}Xy(n);for(const r of n.units)!r.alive||r.smokes<=0||n.time<r.smokeAt||Gy(n,r)&&Xa(n,r,"HC smoke")}function kd(n,e,t,i,s){for(const r of n.smokes)if(!(r.life/r.max<.22)&&Yy(r.x,r.y,e,t,i,s)<=r.r*.72)return!0;return My(n,e,t,i,s)}function zy(n,e,t,i){n.time-t.underFireAt>8&&(t.underFireAt=n.time,Un(n,"underfire",t.x,t.y,`${t.callsign||t.name} is under fire.`),Ia(n,t,`${t.callsign}, taking fire.`,"contact"));const s=e.piece==="flak88"||e.piece==="mg42"||e.piece==="stug-g"||e.kind==="vehicle";s&&!e.hurtPing&&e.hp<e.hpMax*.55&&e.owner!==n.human&&(e.hurtPing=!0,Un(n,"damaged",e.x,e.y,`${e.name} is hit.`)),i&&(Un(n,"killed",t.x,t.y,`${t.callsign||t.name} is down.`),Ia(n,t.owner===n.human?t:e,`${t.callsign||t.name} is down.`,"sitrep"),s&&Un(n,"destroyed",t.x,t.y,`${t.name} destroyed.`)),t.owner===n.human&&t.hp<t.hpMax*.55&&t.smokes>0&&n.time>=t.smokeAt&&Xa(n,t,"Pulling smoke on the wounded.")}function Xa(n,e,t){if(e.smokes<=0)return;e.smokes-=1,e.smokeAt=n.time+18;const i=e.owner!==n.human,s=i?"#d9d4c8":"#e6e2d4";Na(n,e.x,e.y,s,i?"Smoke candle":"HC smoke","screen"),Un(n,"smoke",e.x,e.y,t),Ia(n,e,`${e.callsign}, smoke out.`,"break")}function Gy(n,e){if(e.kind==="vehicle"||e.kind==="air"||e.kind==="drone"||e.kind==="at")return!1;const t=e.y<26&&e.y>14;return!n.units.some(s=>s.alive&&s.owner!==e.owner&&(s.piece==="mg42"||s.piece==="m1919"||s.piece==="flak88")&&Math.hypot(s.x-e.x,s.y-e.y)<16)||!t?!1:e.hp<e.hpMax*.72?!0:(e.order==="move"||e.order==="attack")&&e.path.length>0}function Na(n,e,t,i,s,r){n.smokes.push({id:Hi++,x:e,y:t,r:r==="marker"?.7:1.15,life:r==="marker"?26:32,max:r==="marker"?26:32,color:i,vx:0,vy:0,label:s,role:r})}const Hy=new Set(["rifle","mg","sof","engineer"]);function Mc(n,e){if(e.alive=!1,e.path=[],Hy.has(e.kind)){e.down=n.time;return}n.ruins.push({id:Hi++,x:e.x,y:e.y,life:18,max:18,kind:e.fixed||e.kind==="at"?"bunker":"vehicle"})}function Vy(n,e,t,i,s){const r=n.sky.night,a=Uy(n.op.era,i,r),o=ky(e,t),l={id:Hi++,x:e,y:t,life:a.method==="smoke"?32:r?18:14,method:a.method,color:a.color,name:a.name,german:s,text:`${a.name}, grid ${o}`};return n.marks.push(l),a.method==="smoke"&&Na(n,e,t,Dy(a.color),a.name,"marker"),l}function Wy(n){Na(n,34,18,"#c4473a","red smoke","marker"),Na(n,28,17,"#e6e2d4","HC smoke","screen"),n.marks.push({id:Hi++,x:40,y:16,life:16,method:"para",color:"white",name:"parachute flare",german:!1,text:"parachute flare"}),n.ruins.push({id:Hi++,x:50,y:36,life:16,max:16,kind:"bunker"}),n.time=1.2;const e=n.units.find(t=>t.owner===n.human&&t.piece==="garand");e&&(e.alive=!1,e.down=.3),Un(n,"destroyed",50,36,"The casemate is burning."),Un(n,"killed",e?.x??26,e?.y??16,"A rifleman is down.")}function Un(n,e,t,i,s){n.events.push({id:Hi++,kind:e,x:t,y:i,text:s,life:9,at:n.time}),n.log.push(s)}const fu=new Map;function Ia(n,e,t,i){if(n.op.id==="omaha"&&!(n.releaseAt>0&&n.time>=n.releaseAt))return;const s=`${e.id}:${t.slice(0,48)}`,r=fu.get(s)??-999;if(n.time-r<75)return;fu.set(s,n.time);const a=.82+e.id%5*.06,o=.9+e.id%3*.05;n.voiceLines+=1,n.radio.push({who:e.callsign||e.name,text:t,clip:i,say:t,pitch:a,rate:o})}const qy=[{t:4,kind:"smoke",x:40,y:22.4,line:"Smoke on the shingle. We are in the open.",clip:"break"},{t:30,kind:"naval",x:54,y:37,line:"Naval guns on WN-62.",clip:"call_for_fire"},{t:48,kind:"medic",x:26,y:17,line:"Need a medic. Man down on the sand.",clip:"sitrep"},{t:68,kind:"ammo",x:36,y:16,line:"Need ammo on the landing point.",clip:"need_ammo"},{t:92,kind:"reinforcements",x:44,y:14,line:"Request the next wave at the waterline.",clip:"initiate"},{t:116,kind:"assault",x:42,y:34,line:"Permission to assault the E-1 draw.",clip:"moving"},{t:142,kind:"fallback",x:30,y:18,line:"Permission to fall back to the shingle.",clip:"extract"}];function Xy(n){if(n.op.id!=="omaha"||!(n.releaseAt>0&&n.time>=n.releaseAt))return;const e=n.units.find(i=>i.alive&&i.owner===n.human&&i.piece==="garand")??n.units.find(i=>i.alive&&i.owner===n.human);if(!e)return;const t=n.time-n.releaseAt;for(const i of qy)n.beats[i.kind]||t<i.t||(n.beats[i.kind]=!0,$y(n,e,i.kind,i.x,i.y,i.line,i.clip))}function $y(n,e,t,i,s,r,a){const l=Oy(t),c=Vy(n,i,s,l,!1),h=`${r} ${c.text}.`,u={id:Hi++,kind:t,unitId:e.id,who:e.callsign||e.name,text:h,clip:a,say:h,x:i,y:s,left:28};n.opened+=1,Un(n,"request",i,s,h);const d=n.policy[t]??"ask",f=t==="naval"||t==="assault"||t==="fallback";u.auto=d==="staff"||d==="risky"&&!f,n.requests.push(u),Ia(n,e,h,a)}function Yy(n,e,t,i,s,r){const a=s-t,o=r-i,l=a*a+o*o||1;let c=((n-t)*a+(e-i)*o)/l;c=Math.max(0,Math.min(1,c));const h=t+a*c,u=i+o*c;return Math.hypot(n-h,e-u)}const bs=[{id:"rifle",name:"Rifle squad",piece:"garand",supply:28,man:8,fuel:0,seconds:8,needsHq:!1,pop:!0,blurb:"Landing craft to the waterline.",symbol:"rifle"},{id:"mg",name:"MG team",piece:"m1919",supply:36,man:6,fuel:0,seconds:10,needsHq:!1,pop:!0,blurb:"Belt gun. Comes in by boat.",symbol:"mg"},{id:"mortar",name:"Mortar team",piece:"m2-mortar",supply:40,man:5,fuel:0,seconds:11,needsHq:!1,pop:!0,blurb:"60mm. Comes in by boat.",symbol:"mortar"},{id:"engineer",name:"Engineers",piece:"engineer",supply:32,man:6,fuel:0,seconds:9,needsHq:!1,pop:!0,blurb:"Blow wire and beach obstacles.",symbol:"engineer"},{id:"ranger",name:"Rangers",piece:"ranger",supply:48,man:8,fuel:0,seconds:12,needsHq:!1,pop:!0,blurb:"A harder squad for the draw.",symbol:"rifle"},{id:"dd",name:"DD tank",piece:"dd-sherman",supply:70,man:4,fuel:16,seconds:14,needsHq:!1,pop:!0,blurb:"Swims in, then drops the screen.",symbol:"armor"},{id:"supply",name:"Supply",piece:null,structure:"supply",supply:40,man:0,fuel:0,seconds:6,needsHq:!0,pop:!1,blurb:"A dump on the beachhead. Feeds the net.",symbol:"rifle"},{id:"aid",name:"Aid station",piece:null,structure:"aid",supply:36,man:4,fuel:0,seconds:6,needsHq:!0,pop:!1,blurb:"Patches men near the beachhead.",symbol:"rifle"}];function Zy(n,e){return n.includes("mortar")?"mortar":n==="engineer"?"engineer":e==="mg"?"mg":e==="vehicle"?"armor":e==="air"||e==="drone"?"air":n==="lcvp"?"boat":"rifle"}let Ss=1;function Ky(n,e,t=[],i){const s=typeof n=="string"?gr(n)??gr("omaha"):n,r={op:s,time:0,sky:e,hourly:t,players:[{id:0,nation:s.player,supply:200,fuel:80,manpower:40,team:0},{id:1,nation:s.enemy==="iraq"?"insurgent":s.enemy,supply:160,fuel:60,manpower:30,team:1}],units:[],towns:[],agents:[],cops:0,bluffHeld:!1,log:[],adviceShown:[],pendingAdvice:[],outcome:"play",fog:i?.fog??!0,human:i?.human??0,pass:null,seed:1,persist:i?.persist??!1,known:{0:[],1:[]},obstacles:[],objectives:[],waves:[],hq:!1,hqAt:null,supplyAt:null,aidAt:null,supplyTick:0,popCap:12,rallyAt:0,justDone:[],shots:[],radio:[],requests:[],opened:0,beats:{},strikes:[],smoke:null,heals:[],smokes:[],ruins:[],props:[],craters:[],booms:[],remains:[],marks:[],events:[],aim:null,arcsOn:!1,picked:null,selected:[],sandbox:i?.sandbox??!1,releaseAt:0,shotsFired:0,voiceLines:0,policy:{naval:"ask",smoke:"ask",medic:"ask",ammo:"ask",reinforcements:"ask",fallback:"ask",assault:"ask"}};s.id==="omaha"?Jy(r):jy(r);const a=[{x:16,y:48},{x:54,y:48}];return s.towns.forEach((o,l)=>{const c=s.id==="omaha"?a[l]:void 0;r.towns.push({id:Ss++,name:o.name,title:o.title,kind:o.kind,x:c?.x??14,y:c?.y??8+l*4,opinion:{0:0,1:-5},harm:{0:0,1:0},trust:{0:10,1:0},personality:l===0?"frightened":"honest",risen:!1,against:null,weapons:0,armedBy:null,memory:[]})}),r}function Jy(n){const e=[{x:22,y:7.2},{x:36,y:6.6},{x:50,y:7.4},{x:64,y:6.8}];for(const t of e){const i=kn(n,0,"lcvp",t.x,t.y);i&&(i.role="assault",i.facing=0,i.turret=0,i.aboard=!0,i.order="hold")}for(const t of Wa){if(!t.piece)continue;const i=kn(n,1,t.piece,t.x,t.y);i&&(i.role="defend",i.order="defend",i.name=t.name,i.wn=t.wn,i.arcs=t.arcs,i.reach=t.reach,i.fixed=!0,i.garrison=!0,i.facing=t.arcs[0]?.center??Math.PI,i.turret=i.facing,i.homeX=i.x,i.homeY=i.y)}n.props=vy(),gc(n),n.objectives=[{id:"beach",text:"Get off the beach: reach the shingle",x:42,y:22.6,n:1,kind:"reach",radius:8,line:22.2,done:!1},{id:"e1",text:"Open the E-1 draw",x:42,y:36,n:2,kind:"clear",radius:3.2,done:!1},{id:"wn62",text:"Clear WN-62",x:54,y:38,n:3,kind:"clear",radius:3.2,done:!1},{id:"bluff",text:"Hold the bluff top",x:42,y:44,n:4,kind:"hold",radius:4,done:!1}]}function jy(n){I_(n.op).forEach((t,i)=>kn(n,0,t.id,4+i%4*2,6+Math.floor(i/4)*2)),kn(n,1,n.op.era==="ww2"?"stug-g":"insurgent",22,8),kn(n,1,n.op.era==="ww2"?"stug-g":"insurgent",24,12),n.objectives=[{id:"hold",text:"Break the force in front of you",x:18,y:10,n:1,kind:"clear",radius:8,done:!1}]}function kn(n,e,t,i,s){const r=_i(t);if(!r||n.op.banned.includes(t)||r.from&&n.op.year<r.from)return null;const a=Va(ei(n.op),i,s,.4),o=e===n.human?0:Math.PI,l={id:Ss++,owner:e,piece:r.id,name:r.name,kind:r.kind,x:a.x,y:a.y,hp:r.hp,hpMax:r.hp,supply:80,fuel:r.fuel>0?70:100,morale:70,vet:0,alive:!0,order:"hold",nx:a.x,ny:a.y,path:[],homeX:a.x,homeY:a.y,role:"assault",target:null,symbol:Zy(r.id,r.kind),facing:o,turret:o,lockUntil:0,repath:0,garrison:!1,cool:Ss%7*.08,burstLeft:0,clip:0,callsign:"",smokes:e===n.human&&(r.kind==="rifle"||r.kind==="sof"||r.kind==="mg")?2:r.kind==="rifle"||r.kind==="mg"?1:0,smokeAt:0,hurtPing:!1,underFireAt:0,arcs:null,reach:null,fixed:!1,wn:"",down:0,knockUntil:0,aboard:!1},c=n.units.filter(h=>h.owner===e).length;return l.callsign=e===n.human?`Blue ${c}`:`Red ${c}`,n.units.push(l),l}function Qy(n,e){if(n.outcome!=="play")return;n.shots=[],n.time+=e,n.justDone=[],eM(n);const t=ei(n.op);gM(n,e),mM(n,e),xy(n,e),pM(n),nM(n),Ui(n)&&(n.op.id==="omaha"?iM(n):tM(n));const i=Ty(n.sky);EM(n,e);for(const a of n.units){if(!a.alive||!Ui(n)&&n.op.id==="omaha")continue;rM(n,a,e,i);const o=Va(t,a.x,a.y,.4);a.x=o.x,a.y=o.y,a.garrison=(a.role==="defend"||a.role==="reserve")&&Math.hypot(a.x-a.homeX,a.y-a.homeY)<1.25,aM(n,a,e),n.op.id==="omaha"&&a.owner===n.human&&a.kind!=="air"&&dM(a,e)}lM(n,i),Ui(n)&&hM(n,e,i),cM(n,e),vM(n),By(n,e);const s=n.requests.filter(a=>a.auto).map(a=>a.id);for(const a of s)gs(n,a,"approve");for(const a of n.requests)a.left-=e;const r=n.requests.filter(a=>a.left<=0);n.requests=n.requests.filter(a=>a.left>0);for(const a of r)Sn(n,a.who,`${a.who}, no reply. Holding.`,"holding",.9,1);if(n.shotsFired+=n.shots.length,Ui(n))for(const a of n.op.advice){if(n.time<a.at||n.adviceShown.includes(a.id))continue;n.adviceShown.push(a.id);const o=Ly(a.speaker,a.text);o&&n.pendingAdvice.push({speaker:o.who,text:o.text,source:a.source})}xM(n)}function eM(n){if(!n.hourly.length)return;const e=(n.sky.hour+Math.floor(n.time/30))%24,t=n.hourly.find(i=>i.hour===e);if(t&&t.hour!==n.sky.hour){const i=n.sky.label;n.sky={...t},n.sky.label!==i&&n.log.push(`Weather is now ${n.sky.label}. ${n.sky.credit}`)}}function wc(n){return n.obstacles}function Od(n){return n.kind==="air"||n.kind==="drone"?"air":n.role==="defend"||n.role==="reserve"?"defender":n.piece==="lcvp"||n.piece==="dd-sherman"?"amphib":n.piece==="engineer"?"engineer":n.kind==="vehicle"?"vehicle":"foot"}function tM(n){for(const e of n.units){if(!e.alive||e.owner===n.human||e.role!=="assault"||e.order!=="hold"||n.time<4)continue;const t=n.units.find(i=>i.alive&&i.owner===n.human);t&&(ti(n,e,t.x,t.y),e.order="move")}}function nM(n){for(const e of n.units){if(!e.alive||e.fixed||e.kind!=="rifle"&&e.kind!=="mg"&&e.kind!=="sof"&&e.kind!=="engineer")continue;const t=n.time-e.underFireAt<7,i=(e.order==="move"||e.order==="attack")&&e.path.length>0;if(!t&&!i||e.lockUntil>n.time||e.repath>n.time)continue;const s=_c(n,e.x,e.y);if(s.cover>=.35||s.conceal>=.4)continue;const r=wy(n,e.x,e.y,9);r&&(ti(n,e,r.x,r.y),e.order="move",e.repath=n.time+4)}}function iM(n){const e=n.objectives.filter(t=>t.kind==="clear"||t.kind==="hold");for(const t of n.units){if(!t.alive||t.owner===n.human||t.fixed||t.path.length&&t.lockUntil>n.time)continue;const i=t.hp<t.hpMax*.28;if(t.role==="defend"&&i){const s=e.filter(r=>Math.hypot(r.x-t.homeX,r.y-t.homeY)>3).sort((r,a)=>Math.hypot(r.x-t.x,r.y-t.y)-Math.hypot(a.x-t.x,a.y-t.y))[0];s&&(t.homeX=s.x,t.homeY=s.y,t.role="reserve",la(n,t,s.x,s.y));continue}if(t.role==="reserve"){const s=e.find(r=>sM(n,r)&&Math.hypot(r.x-t.x,r.y-t.y)<11);if(s&&Math.hypot(t.x-t.homeX,t.y-t.homeY)<1.4){t.homeX=s.x,t.homeY=s.y,la(n,t,s.x,s.y);continue}!t.path.length&&Math.hypot(t.x-t.homeX,t.y-t.homeY)>.85&&la(n,t,t.homeX,t.homeY);continue}!t.path.length&&Math.hypot(t.x-t.homeX,t.y-t.homeY)>.55?la(n,t,t.homeX,t.homeY):t.path.length||(t.order="defend")}}function sM(n,e){const t=n.units.some(s=>s.alive&&s.owner===n.human&&Math.hypot(s.x-e.x,s.y-e.y)<2.5),i=n.units.some(s=>s.alive&&s.owner!==n.human&&s.role==="defend"&&Math.hypot(s.x-e.x,s.y-e.y)<2.8);return t&&!i}function la(n,e,t,i){const s=ei(n.op),r=n.op.id==="omaha"?28:11.2,a=Va(s,t,Math.max(r,i),.5);e.path=Pd(s,e.x,e.y,a.x,a.y,"defender",wc(n)),e.order="shift",e.lockUntil=n.time+5,e.nx=a.x,e.ny=a.y}function rM(n,e,t,i){if(e.fixed)return;const s=_i(e.piece);if(!s)return;if(e.order==="attack"){const c=e.target!=null?n.units.find(h=>h.alive&&h.id===e.target):null;if(c&&n.time>=e.repath){const h=zd(e,c,s.range);Math.hypot(c.x-e.x,c.y-e.y)<=s.range*.92?e.path=[]:ti(n,e,h.x,h.y),e.repath=n.time+.75}else!c&&!e.path.length&&(e.order="hold")}let r=s.speed*(e.kind==="vehicle"||e.kind==="truck"?i.armor:1);if(e.kind==="truck"&&(r=s.speed*i.truck),e.kind==="air"&&(r=s.speed*i.air),e.kind==="drone"&&(r=s.speed*i.drone),n.sky.night&&!xr(n.op.era,e.kind)&&(r*=.85),!e.path.length)return;const a=ei(n.op),o=Od(e);let l=r*t;for(;l>0&&e.path.length;){const c=e.path[0],h=c.x-e.x,u=c.y-e.y,d=Math.hypot(h,u);if(d<.12){e.path.shift();continue}const f=Math.min(l,d),m=e.x+h/d*f,y=e.y+u/d*f;if(!k_(a,e.x,e.y,m,y,o,wc(n))){e.path=[],e.order==="move"&&(e.order="hold");break}e.x=m,e.y=y,l-=f,f>=d-1e-4&&e.path.shift()}!e.path.length&&(e.order==="move"||e.order==="shift")&&(e.order=e.role==="assault"?"hold":"defend")}function aM(n,e,t){if(e.arcs&&e.arcs.length){const f=pu(n,e);e.facing=e.arcs[0].center;const m=f==null?e.facing:ey(e.arcs,f);e.turret=aa(e.turret,m,.28,t);return}const i=pu(n,e),s=e.path.length>0,r=e.path[0],a=r?Math.atan2(r.x-e.x,r.y-e.y):e.facing,o=e.kind==="vehicle",l=e.piece==="stug-g",c=oM(e);let h=c;o?h=s?a:i??c:h=i??(s?a:c);const u=o?s?1.22:e.garrison?.31:.52:2.4;e.facing=aa(e.facing,h,u,t);const d=i??c;if(o){const f=l?.175:Math.PI;let m=d-e.facing;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;m=Math.max(-f,Math.min(f,m));const y=e.facing+m,g=l?.2:e.piece==="dd-sherman"?.35:.42;e.turret=aa(e.turret,y,g,t)}else e.turret=aa(e.turret,e.facing,2.4,t)}function oM(n){return n.role==="defend"||n.role==="reserve"||n.owner!==0?Math.PI:0}function pu(n,e){const t=(n.known[e.owner]??[]).filter(r=>r.conf>.18);if(!t.length)return null;let i=t[0],s=1/0;for(const r of t){const a=Math.hypot(r.x-e.x,r.y-e.y)/Math.max(.25,r.conf);a<s&&(s=a,i=r)}return Math.atan2(i.x-e.x,i.y-e.y)}function lM(n,e){const t=ei(n.op);for(const i of n.units){if(!i.alive)continue;const s=_i(i.piece);if(!s)continue;let r=s.sight*e.sight;n.sky.night&&xr(n.op.era,i.kind)&&(r*=1.4),n.sky.night&&!xr(n.op.era,i.kind)&&(r*=.5),i.kind==="sof"&&n.sky.night&&(r*=e.sof),Wt(t,i.x,i.y)>.6&&(r*=1.12);for(const o of n.units)!o.alive||o.owner===i.owner||Math.hypot(o.x-i.x,o.y-i.y)>r||!Cd(t,i.x,i.y,o.x,o.y)||kd(n,i.x,i.y,o.x,o.y)||Ul(n,i.owner,o,1)}}function Ul(n,e,t,i){const s=n.known[e]??(n.known[e]=[]);let r=s.find(a=>a.id===t.id);r||(r={id:t.id,x:t.x,y:t.y,conf:i},s.push(r)),r.x=t.x,r.y=t.y,r.conf=Math.max(r.conf,i)}function cM(n,e){for(const t of Object.keys(n.known)){const i=n.known[Number(t)]??[];for(const s of i){const r=n.units.find(o=>o.id===s.id),a=!r||!r.alive?.22:.03;s.conf=Math.max(0,s.conf-e*a)}n.known[Number(t)]=i.filter(s=>s.conf>.08)}}function hM(n,e,t){const i=ei(n.op);for(const s of n.units){if(!s.alive||s.cease)continue;const r=_i(s.piece);if(!r)continue;let a=r.sight*t.sight;if(n.sky.night&&xr(n.op.era,s.kind)&&(a*=1.4),n.sky.night&&!xr(n.op.era,s.kind)&&(a*=.5),s.kind==="sof"&&n.sky.night&&(a*=t.sof),s.kind==="air"&&t.air<.5||s.kind==="drone"&&t.drone<.5)continue;const o=Math.min(s.reach??r.range,a),l=uM(n,s,o);if(!l||!(zc(s.piece)?.mortar&&s.arcs)&&!Cd(i,s.x,s.y,l.x,l.y)&&s.order!=="attack"||kd(n,s.x,s.y,l.x,l.y))continue;const h=zc(s.piece),u=h?yy(n,s.x,s.y,l.x,l.y,hu(h.id)):1;if(u<=0)continue;if(h){if(s.cool-=e,s.cool>0)continue;s.burstLeft<=0&&(s.burstLeft=h.burst),s.burstLeft-=1,s.cool=s.burstLeft>0?h.round:h.round+h.rest,s.clip+=1}const d=_i(l.piece),f=(r.pen??20)/Math.max(8,d?.armor??4),m=Wt(i,s.x,s.y)>Wt(i,l.x,l.y)+.35?1.18:1,y=fM(i,n,l),g=h?rf(h):e,p=r.dps*g*Math.min(2,f)*(s.supply>10?1:.35)*m*y*u;if(l.hp-=p,s.supply>0&&h?s.supply=Math.max(0,s.supply-(h.cannon||h.mortar?4:.4)):s.supply=Math.max(0,s.supply-e*2),h){const w=i.tiles[Math.max(0,Math.min(i.h-1,Math.round(l.y)))*i.w+Math.max(0,Math.min(i.w-1,Math.round(l.x)))]??0,M=Wt(i,l.x,l.y),R=w===2?"water":w===3?"sand":w===4||M>2.2||l.fixed?"concrete":"earth";Dd(n,s.x,s.y,l.x,l.y,hu(h.id),R==="water"?"water":R==="concrete"?"concrete":"sand"),n.shots.push({weapon:h.id,x:s.x,y:s.y,tx:l.x,ty:l.y,side:s.owner===n.human?"us":"de",surface:R,ping:!!h.clip&&s.clip%h.clip===0,bolt:h.bolt&&s.burstLeft===0,mortar:h.mortar,scream:h.scream})}Ul(n,l.owner,s,.9),Ul(n,s.owner,l,1);const _=l.hp<=0;if(_){const w=l.piece==="lcvp";Mc(n,l),w&&Bd(n,l),s.vet+=1,n.log.push(`${s.name} destroyed a ${l.name}.`)}zy(n,s,l,_)}}function uM(n,e,t){let i=null,s=t;for(const r of n.units){if(!r.alive||r.owner===e.owner||e.arcs&&!Q_(e.arcs,e.x,e.y,r.x,r.y))continue;const a=Math.hypot(r.x-e.x,r.y-e.y);a<s&&(s=a,i=r)}return i}function dM(n,e){n.y<25.2||n.y>27.4||Math.abs(n.x-22)>3&&Math.abs(n.x-48)>3||[16,28,42,54,64].some(t=>Math.abs(n.x-t)<2.2)||(n.hp-=6*e)}function fM(n,e,t){let i=1;const s=Math.max(0,Math.min(n.w-1,Math.round(t.x))),r=Math.max(0,Math.min(n.h-1,Math.round(t.y))),a=n.tiles[r*n.w+s]??0;return(a===7||a===1)&&(i*=.86),(n.heights[r*n.w+s]??0)>1.4&&(t.role==="defend"||t.role==="reserve")&&(i*=.72),(t.role==="defend"||t.role==="reserve")&&Math.hypot(t.x-t.homeX,t.y-t.homeY)<2.2&&(i*=.78),e.aidAt&&t.owner===e.human&&Math.hypot(t.x-e.aidAt.x,t.y-e.aidAt.y)<4&&(i*=.94),i*by(e,t)}function pM(n){for(const e of n.units){if(!e.alive||e.hp>0)continue;const t=e.piece==="lcvp";Mc(n,e),t&&Bd(n,e)}}function Bd(n,e){for(let t=0;t<2;t++){const i=kn(n,e.owner,"garand",e.x+(t===0?-.7:.7),e.y+.5);i&&(i.alive=!1,i.hp=0,i.down=n.time)}n.pendingAdvice.push({speaker:"NET",text:"The boat is hit. Men in the water.",source:"orders"})}function mM(n,e){if(n.supplyAt&&n.time-n.supplyTick>=5&&(n.players[0].supply+=8,n.supplyTick=n.time),!!n.aidAt)for(const t of n.units)!t.alive||t.owner!==n.human||Math.hypot(t.x-n.aidAt.x,t.y-n.aidAt.y)>4.5||(t.hp=Math.min(t.hpMax,t.hp+3*e),t.morale=Math.min(100,t.morale+2*e))}function gM(n,e){for(const t of n.waves){t.left-=e;const i=1-Math.max(0,t.left)/Math.max(.01,t.dur);if(t.y=t.fromY+(t.toY-t.fromY)*Math.max(0,Math.min(1,i)),t.x=t.toX,t.left>0)continue;const s=bs.find(r=>r.id===t.build);if(s){if(s.structure==="supply")n.supplyAt={x:t.toX,y:t.toY};else if(s.structure==="aid")n.aidAt={x:t.toX,y:t.toY};else if(s.piece){const r=kn(n,n.human,s.piece,t.toX,t.toY);r&&(r.facing=0,r.turret=0,r.order="hold")}}}n.waves=n.waves.filter(t=>t.left>0)}function vM(n){const e=n.units.filter(i=>i.alive&&i.owner===n.human),t=n.units.filter(i=>i.alive&&i.owner!==n.human);for(const i of n.objectives){if(i.done)continue;const s=e.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius||i.line!=null&&o.y>=i.line&&o.kind!=="truck"),r=t.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius+.4);let a=!1;i.kind==="reach"&&(a=e.some(o=>o.kind!=="truck"&&(o.y>=(i.line??99)||Math.hypot(o.x-i.x,o.y-i.y)<=1.6))),i.kind==="clear"&&(a=s&&!r),i.kind==="hold"&&(a=s&&!t.some(o=>Math.hypot(o.x-i.x,o.y-i.y)<=i.radius+1)),a&&(i.done=!0,n.justDone.push(i.id),n.pendingAdvice.push({speaker:"NET",text:`${i.text}. Done.`,source:"orders"}),n.events.push({id:Ss++,kind:"objective",x:i.x,y:i.y,text:i.text,life:10,at:n.time}),!n.hq&&(i.id==="beach"||i.kind==="clear")&&(n.hq=!0,n.hqAt={x:i.x,y:i.id==="beach"?i.y:n.op.id==="omaha"?22.4:Math.min(i.y,12)},n.pendingAdvice.push({speaker:"STAFF",text:"Beachhead is in. You can build supply and an aid station.",source:"orders"})))}}function xM(n){if(n.sandbox)return;n.op.id==="omaha"?n.objectives.length&&n.objectives.every(t=>t.done)&&(n.outcome="win",n.log.push("The draw exits and the crest are yours.")):n.op.id==="ramadi"&&n.cops>=2&&n.towns.some(t=>t.opinion[0]>25&&!t.risen)?(n.outcome="win",n.log.push("The outposts are in, and the neighborhood has not risen against you.")):n.op.id!=="ramadi"&&n.units.filter(i=>i.owner===1&&i.alive).length===0&&n.time>5&&(n.outcome="win"),n.units.filter(t=>t.owner===n.human&&t.alive).length===0&&n.waves.length===0&&(n.outcome="loss")}function ti(n,e,t,i){const s=ei(n.op),r=Va(s,t,i,.5),a=Od(e);if(a!=="amphib"&&a!=="air"){const o=Math.round(r.y),l=Math.round(r.x);s.tiles[Math.max(0,o)*s.w+Math.max(0,l)]===2&&(r.y=Math.max(r.y,4.3))}return e.nx=r.x,e.ny=r.y,Math.hypot(r.x-e.x,r.y-e.y)<.35?(e.path=[],!0):(e.path=Pd(s,e.x,e.y,r.x,r.y,a,wc(n)),e.path.length>0)}function wi(n,e){return n.units.filter(t=>e.includes(t.id)&&t.owner===n.human&&t.alive)}function Da(n,e){for(const t of wi(n,e))t.path=[],t.nx=t.x,t.ny=t.y,t.order="hold",t.target=null}function _M(n,e){for(const t of wi(n,e))t.path=[],t.nx=t.x,t.ny=t.y,t.order="hold",t.target=null,t.cease=!0}function mu(n,e){const t=wi(n,e);if(!t.length)return"No one selected.";const i=t.reduce((a,o)=>a+o.x,0)/t.length,s=t.reduce((a,o)=>a+o.y,0)/t.length;let r=!1;return t.forEach((a,o)=>{const l=o-(t.length-1)/2;a.order="move",a.cease=!1,a.target=null;const c=i+l*1.15,h=s+1.6+Math.abs(l)*.8;ti(n,a,c,h)&&(r=!0)}),r?null:"No way through. The bluff face is closed. Use a draw."}function gu(n,e,t,i){const s=wi(n,e);if(!s.length)return"No one selected.";let r=!1;return s.forEach((a,o)=>{const l=(o%3-1)*.7,c=Math.floor(o/3)%2*.6;a.order="move",a.cease=!1,a.target=null,ti(n,a,t+l,i+c)&&(r=!0)}),r?null:"No way through. The bluff face is closed. Use a draw."}function yM(n,e,t,i,s){const r=wi(n,e);if(!r.length)return"No one selected.";const a=MM(n,t,i);for(const o of r){o.order="attack",o.cease=!1,o.target=a?.id??null,o.repath=0;const l=a?zd(o,a,_i(o.piece)?.range??6):{x:t,y:i};ti(n,o,l.x,l.y)}return null}function MM(n,e,t){let i=null,s=8;for(const r of n.units){if(!r.alive||r.owner===n.human)continue;const a=Math.hypot(r.x-e,r.y-t);a<s&&(s=a,i=r)}return i}function zd(n,e,t){const i=Math.hypot(e.x-n.x,e.y-n.y)||1,s=Math.max(1.2,t*.78);if(i<=s)return{x:n.x,y:n.y};const r=(i-s)/i;return{x:n.x+(e.x-n.x)*r,y:n.y+(e.y-n.y)*r}}function Gd(n,e){const t=wi(n,e);if(!t.length)return"No one selected.";for(const i of t){const s=(n.known[i.owner]??[]).slice().sort((o,l)=>Math.hypot(o.x-i.x,o.y-i.y)-Math.hypot(l.x-i.x,l.y-i.y))[0];let r=i.x,a=Math.max(4.3,i.y-5);if(s){const o=Math.hypot(i.x-s.x,i.y-s.y)||1;r=i.x+(i.x-s.x)/o*5,a=i.y+(i.y-s.y)/o*5}i.role!=="defend"&&(a=Math.max(4.2,a)),i.order="move",i.cease=!1,i.target=null,ti(n,i,r,a)}return null}function wM(n,e){const t=wi(n,e);if(!t.length)return"No one selected.";const i=ei(n.op);for(const s of t){let r=null,a=1e9;for(let o=0;o<i.h;o++)for(let l=0;l<i.w;l++){const c=i.tiles[o*i.w+l];if(c!==7&&c!==1&&c!==4)continue;const h=Math.hypot(l-s.x,o-s.y);h<a&&h<10&&(a=h,r={x:l,y:o})}s.order="move",s.cease=!1,s.target=null,r?ti(n,s,r.x,r.y):Da(n,[s.id])}return null}function Hd(n){return{n:n.units.filter(t=>t.owner===n.human&&t.alive).length+n.waves.filter(t=>bs.find(i=>i.id===t.build)?.pop).length,cap:n.popCap}}function vu(n,e){const t=bs.find(d=>d.id===e);if(!t)return"No such unit.";if(t.needsHq&&!n.hq)return"Locked until you take the shingle or open a draw.";if(n.waves.length)return"A wave is already inbound.";if(t.structure==="supply"&&n.supplyAt)return"Supply is already up.";if(t.structure==="aid"&&n.aidAt)return"The aid station is already up.";const i=Hd(n);if(t.pop&&i.n>=i.cap)return"Pop cap.";const s=n.players[n.human];if(s.supply<t.supply||s.manpower<t.man||s.fuel<t.fuel)return"Not enough for that.";s.supply-=t.supply,s.manpower-=t.man,s.fuel-=t.fuel;const r=i.n%6,a=t.needsHq&&n.hqAt,o=n.op.id==="omaha",l=a?n.hqAt.x+(r%3-1)*1.2:(o?28:7)+r*(o?4:3.2),c=a?n.hqAt.y:t.piece==="dd-sherman"||t.piece==="lcvp"?o?13.2:3.6:o?16.4:4.35,h=a?t.seconds*.55:t.seconds,u=a?c:o?12.2:1.4;return n.waves.push({id:Ss++,build:t.id,x:l,y:u,fromY:u,toX:l,toY:c,left:h,dur:h,boat:!a}),null}function Vd(n,e){const t=n.waves.find(s=>s.build===e.id);if(e.needsHq&&!n.hq)return{locked:!0,reason:"Locked — take the shingle or open a draw",timer:null};if(e.structure==="supply"&&n.supplyAt)return{locked:!0,reason:"Already built",timer:null};if(e.structure==="aid"&&n.aidAt)return{locked:!0,reason:"Already built",timer:null};const i=Hd(n);return e.pop&&i.n>=i.cap&&!t?{locked:!0,reason:"Pop cap",timer:null}:{locked:!1,reason:"",timer:t?Math.ceil(t.left):null}}function bM(n,e){if(n.rallyAt>n.time)return`Rally in ${Math.ceil(n.rallyAt-n.time)}s.`;const t=wi(n,e),i=t.length?t:n.units.filter(s=>s.alive&&s.owner===n.human);if(!i.length)return"No one to rally.";if(n.players[n.human].supply<25)return"Need 25 supply.";n.players[n.human].supply-=25;for(const s of i)s.morale=Math.min(100,s.morale+25),s.hp=Math.min(s.hpMax,s.hp+s.hpMax*.08);return n.rallyAt=n.time+45,null}function SM(n,e){const t=Il(e);return t?n.players[0].supply<t.cost?"Need supply.":(n.players[0].supply-=t.cost,n.log.push(t.name),n.pendingAdvice.push({speaker:"Intel",text:Dl(t,n.op.era),source:"MILDEC"}),null):"No such card."}function Ui(n){return n.op.id!=="omaha"?!0:n.releaseAt>0&&n.time>=n.releaseAt}function No(n){n.op.id!=="omaha"||n.releaseAt>0||(n.releaseAt=n.time+8)}function EM(n,e){if(n.op.id!=="omaha"||!Ui(n))return;n.units.filter(i=>i.alive&&i.piece==="lcvp").forEach((i,s)=>{const r=n.releaseAt+(s>=2?2:0);n.time<r||(i.y<15.6&&(i.y=Math.min(15.6,i.y+e*2.4)),i.aboard&&i.y>=14.6&&(i.aboard=!1,i.order="hold",kn(n,n.human,"garand",i.x-.5,i.y+.5),kn(n,n.human,s%2===0?"dd-sherman":"m4a1",i.x+.7,i.y+.3)))})}const xu=new Map;function Sn(n,e,t,i,s,r){if(n.op.id==="omaha"&&!Ui(n))return;const a=`${e}:${t.slice(0,48)}`,o=xu.get(a)??-999;n.time-o<75||(xu.set(a,n.time),n.voiceLines+=1,n.radio.push({who:e,text:t,clip:i,say:t,pitch:s,rate:r}))}function gs(n,e,t,i,s){const r=n.requests.findIndex(h=>h.id===e);if(r<0)return"That call is gone.";const a=n.requests[r];if(t==="redirect")return n.aim=a.id,Sn(n,a.who,`${a.who}, mark the target.`,"clarify",.94,1),"pick";n.requests.splice(r,1),n.aim===e&&(n.aim=null);const o=n.units.find(h=>h.id===a.unitId&&h.alive),l=i??a.x,c=s??a.y;if(t==="deny")return Sn(n,a.who,`${a.who}, negative. Hold what you have.`,"holding",.9,1),o&&Da(n,[o.id]),null;if(t==="hold")return Sn(n,a.who,`${a.who}, hold.`,"holding",.92,.98),o&&Da(n,[o.id]),null;if(a.kind==="naval")n.strikes.push({at:n.time+4,x:l,y:c,r:2.6,dmg:80,weapon:"naval"}),Sn(n,"NAVAL",`Shot, grid ${l.toFixed(0)}-${c.toFixed(0)}.`,"roger",.78,.92);else if(a.kind==="smoke")o&&o.smokes>0?Xa(n,o,"Smoke out."):n.smokes.push({id:Ss++,x:l,y:c,r:1.2,life:26,max:26,color:"#d2b84a",vx:0,vy:0,label:"Smoke",role:"marker"}),Sn(n,a.who,`${a.who}, smoke is out.`,"roger",.95,1);else if(a.kind==="medic")o&&n.heals.push({id:o.id,until:n.time+14}),Sn(n,a.who,`${a.who}, medic is with you.`,"roger",.96,1);else if(a.kind==="ammo")o&&(o.supply=100),n.players[n.human].supply+=15,Sn(n,a.who,`${a.who}, ammo on the mark.`,"roger",.94,1);else if(a.kind==="reinforcements"){const h=kn(n,n.human,"garand",l,Math.max(4.2,c));h&&(h.facing=0,h.turret=0),Sn(n,a.who,"Wave is on the beach.","moving",.9,1)}else a.kind==="fallback"?(o&&Gd(n,[o.id]),Sn(n,a.who,`${a.who}, falling back.`,"extract",.9,1)):a.kind==="assault"&&(o&&(o.order="attack",ti(n,o,l,c)),Sn(n,a.who,`${a.who}, assaulting the draw.`,"moving",.98,1.04));return null}const pi=[{id:"pvt",title:"Private",xp:0,chevrons:0,rockers:0,device:"none"},{id:"pfc",title:"Private First Class",xp:100,chevrons:1,rockers:0,device:"none"},{id:"cpl",title:"Corporal",xp:250,chevrons:2,rockers:0,device:"none"},{id:"sgt",title:"Sergeant",xp:450,chevrons:3,rockers:0,device:"none"},{id:"psgt",title:"Platoon Sergeant",xp:700,chevrons:3,rockers:1,device:"none"},{id:"gysgt",title:"Gunnery Sergeant",xp:1e3,chevrons:3,rockers:2,device:"none"},{id:"1stsgt",title:"First Sergeant",xp:1400,chevrons:3,rockers:3,device:"diamond"},{id:"sgtmaj",title:"Sergeant Major",xp:1900,chevrons:3,rockers:3,device:"star"}],bc="ThatGuySota93",TM={garand:"Rifle Squad",m1919:"MG Team",engineer:"Engineers",m4a1:"Sherman","dd-sherman":"DD tank","m2-mortar":"Mortar team",ranger:"Rangers",lcvp:"Higgins boat"},AM=["garand","m1919","engineer","m4a1","dd-sherman"],Wd="af-service-v1";function Io(){return{tag:bc,xp:0,battles:0,wins:0,losses:0,objectives:0,unitsLost:0,unitsSaved:0,enemies:0,seconds:0,entries:[]}}function Sc(){try{if(typeof localStorage>"u")return Io();const n=localStorage.getItem(Wd);if(!n)return Io();const e=JSON.parse(n),t=s=>typeof s=="number"&&Number.isFinite(s)&&s>0?Math.floor(s):0,i=Array.isArray(e.entries)?e.entries.filter(s=>s&&(s.result==="win"||s.result==="loss"||s.result==="quit")):[];return{tag:typeof e.tag=="string"&&e.tag.trim()?e.tag.trim():bc,xp:t(e.xp),battles:t(e.battles),wins:t(e.wins),losses:t(e.losses),objectives:t(e.objectives),unitsLost:t(e.unitsLost),unitsSaved:t(e.unitsSaved),enemies:t(e.enemies),seconds:t(e.seconds),entries:i}}catch{return Io()}}function RM(n){typeof localStorage>"u"||localStorage.setItem(Wd,JSON.stringify(n))}function $a(n){let e=pi[0];for(const s of pi)n>=s.xp&&(e=s);const t=pi.findIndex(s=>s.id===e.id),i=pi[t+1]??null;return i?{current:e,next:i,into:Math.max(0,n-e.xp),span:i.xp-e.xp}:{current:e,next:null,into:1,span:1}}function qd(n){return n.outcome!=="win"&&n.outcome!=="loss"?0:(n.outcome==="win"?80:40)+Math.max(0,n.objectives)*20+Math.max(0,n.saved)+Math.max(0,n.enemies)*5}function CM(n){const e=Sc(),t=Math.max(0,Math.floor(n.seconds)),i=Math.max(0,n.enemies??0),s=qd({outcome:n.outcome,objectives:n.objectives,saved:n.saved,enemies:i});return e.seconds+=t,(n.outcome==="win"||n.outcome==="loss")&&(e.battles+=1,n.outcome==="win"?e.wins+=1:e.losses+=1,e.objectives+=Math.max(0,n.objectives),e.unitsLost+=Math.max(0,n.lost),e.unitsSaved+=Math.max(0,n.saved),e.enemies+=i,e.xp+=s),e.entries.unshift({op:n.op??"",title:n.title??"Battle",era:n.era??"",theater:n.theater??"",result:n.outcome==="play"?"quit":n.outcome,seconds:t,xp:s,objectives:Math.max(0,n.objectives),enemies:i,at:Date.now(),units:n.units??[]}),e.entries=e.entries.slice(0,24),RM(e),e}function Vi(n){return n.entries.filter(e=>e.result==="win"||e.result==="loss")}function Xd(n){return TM[n]??n}function PM(n,e){let t=0,i=0,s=0,r=0;for(const a of Vi(n)){const o=a.units.find(l=>l.piece===e);o&&(t+=o.fielded,i+=o.lost,s+=o.saved,r+=a.seconds)}return{fielded:t,lost:i,saved:s,seconds:r}}function Ya(n){if(n<=0)return"0";const e=Math.floor(n/60),t=n%60;return e<=0?`${t}s`:`${e}m ${t}s`}function Ec(n,e,t,i){if(n.clearRect(0,0,e,t),n.fillStyle="#6e1c22",n.fillRect(0,0,e,t),n.strokeStyle="#d4af5a",n.lineWidth=Math.max(1,e*.03),n.strokeRect(e*.06,t*.06,e*.88,t*.88),i.chevrons<=0&&i.rockers<=0)return;const s=e/2,r="#e6d7b8";n.fillStyle=r,n.strokeStyle=r;const a=t*.22;for(let c=0;c<i.chevrons;c++){const h=a+c*t*.1;n.beginPath(),n.moveTo(s-e*.28,h+t*.1),n.lineTo(s,h),n.lineTo(s+e*.28,h+t*.1),n.lineTo(s+e*.2,h+t*.1),n.lineTo(s,h+t*.045),n.lineTo(s-e*.2,h+t*.1),n.closePath(),n.fill()}const o=a+i.chevrons*t*.1+t*.06;n.lineWidth=Math.max(2,t*.035);for(let c=0;c<i.rockers;c++){const h=o+c*t*.08;n.beginPath(),n.arc(s,h-t*.12,e*.22,.35,Math.PI-.35),n.stroke()}if(i.device==="none")return;const l=o+Math.max(i.rockers,1)*t*.08;if(n.beginPath(),i.device==="diamond")n.moveTo(s,l),n.lineTo(s+e*.06,l+t*.045),n.lineTo(s,l+t*.09),n.lineTo(s-e*.06,l+t*.045);else{const c=e*.045;for(let h=0;h<5;h++){const u=-Math.PI/2+h*2*Math.PI/5,d=u+Math.PI/5;n[h===0?"moveTo":"lineTo"](s+Math.cos(u)*c,l+t*.04+Math.sin(u)*c),n.lineTo(s+Math.cos(d)*c*.45,l+t*.04+Math.sin(d)*c*.45)}}n.closePath(),n.fill()}const LM="af-usage-v1";function Do(){return{units:{},branches:{},nations:{}}}function NM(){try{if(typeof localStorage>"u")return Do();const n=localStorage.getItem(LM);if(!n)return Do();const e=JSON.parse(n);return{units:e.units??{},branches:e.branches??{},nations:e.nations??{}}}catch{return Do()}}const Hs={"flag-usa":"United States","flag-uk":"United Kingdom","flag-china":"China","flag-russia":"Russia","flag-france":"France","flag-germany":"Germany","flag-japan":"Japan","flag-india":"India","flag-ussr":"Soviet Union","flag-australia":"Australia","flag-arvn":"South Vietnam","flag-nva":"North Vietnam","flag-vc":"Viet Cong",usmc:"Eagle, Globe and Anchor",raiders:"Marine Raiders",rangers:"Army Rangers","airborne-101":"101st Airborne","us-army":"United States Army",seals:"Naval special warfare",sfod:"Special mission unit",sas:"Special Air Service",sbs:"Special Boat Service",spetsnaz:"Spetsnaz","pla-sof":"PLA special operations",sog:"MACV-SOG",lrrp:"Long range reconnaissance","force-recon":"Force Recon",brandenburg:"Brandenburg",gurkha:"Gurkha rifles","para-sf":"Para SF",ksk:"German special forces","fr-sof":"French special forces",sfg:"Japanese special forces","dac-cong":"Dac Cong",sapper:"Sappers",lldb:"LLDB","flag-israel":"Israel"};function Fl(n){return n.deployed*60+n.seconds}function IM(n){let e=null;for(const[l,c]of Object.entries(n.units)){const h=Fl(c);(!e||h>e.score)&&(e={key:l,stat:c,score:h})}let t=null;for(const[l,c]of Object.entries(n.branches)){const h=Fl(c);(!t||h>t.score)&&(t={key:l,stat:c,score:h})}const i=Object.values(n.nations).reduce((l,c)=>l+c,0);if((e?.score??0)+(t?.score??0)+i<=0)return{id:"flag-usa",label:Hs["flag-usa"],source:"First launch"};if(e&&t){const l=t.stat.emblem===e.stat.emblem?t.score:DM(n,e.stat.emblem);if((l>0?e.score/l:1)>=.45&&e.score>=t.score*.45)return{id:e.stat.emblem,label:Hs[e.stat.emblem]??e.stat.label,source:"Most used unit"}}else if(e&&e.score>0)return{id:e.stat.emblem,label:Hs[e.stat.emblem]??e.stat.label,source:"Most used unit"};if(t&&t.score>0)return{id:t.stat.emblem,label:Hs[t.stat.emblem]??t.stat.label,source:"Most used branch"};let r="",a=0;for(const[l,c]of Object.entries(n.nations))c>a&&(a=c,r=l);const o=UM(r);return{id:o,label:Hs[o]??"National flag",source:"Most played nation"}}function DM(n,e){let t=0;for(const i of Object.values(n.branches))i.emblem===e&&(t+=Fl(i));return t}function UM(n){return{usa:"flag-usa",uk:"flag-uk",china:"flag-china",russia:"flag-russia",france:"flag-france",germany:"flag-germany",japan:"flag-japan",india:"flag-india",ussr:"flag-ussr",australia:"flag-australia",arvn:"flag-arvn",nva:"flag-nva",vc:"flag-vc",israel:"flag-israel"}[n]??"flag-usa"}const ca=[["service","Service record"],["stats","Stats"],["medals","Medals"],["progression","Progression"],["units","Units"],["challenges","Challenges"]];function FM(n,e){const t=Sc(),i=$a(t.xp),s=pi.findIndex(A=>A.id===i.current.id)+1,r=NM(),a=IM(r),o=a.source==="First launch",l=document.createElement("section");l.className="career",l.innerHTML=`
    <button type="button" class="career-x" aria-label="Close">×</button>
    <header class="career-head">
      <button type="button" class="career-back">Back</button>
      <canvas class="insig" width="56" height="68"></canvas>
      <div class="career-id">
        <b class="career-rank"></b>
        <span class="career-tag"></span>
        <small class="career-level"></small>
        <span class="xp career-xp"><i></i></span>
      </div>
      <canvas class="career-mark" width="52" height="52"></canvas>
    </header>
    <div class="career-tabs" role="tablist"></div>
    <div class="career-body"></div>`;const c=l.querySelector(".insig");Ec(c.getContext("2d"),c.width,c.height,i.current),l.querySelector(".career-rank").textContent=i.current.title,l.querySelector(".career-tag").textContent=t.tag||bc;const h=i.next?`${i.span-i.into} XP to ${i.next.title}`:"Top of this ladder";l.querySelector(".career-level").textContent=`Level ${s} · ${t.xp} XP · ${h}`;const u=l.querySelector(".career-xp i"),d=i.next?i.into/i.span*100:100;requestAnimationFrame(()=>{u.style.width=`${d}%`}),JM(l.querySelector(".career-mark").getContext("2d")),l.querySelector(".career-mark").setAttribute("aria-label",o?"No unit recorded yet":a.label);const f=l.querySelector(".career-tabs"),m=l.querySelector(".career-body");let y=0;const g=[];ca.forEach(([A,v],x)=>{const C=document.createElement("button");C.type="button",C.className="career-tab",C.dataset.tab=A,C.textContent=v,C.addEventListener("click",()=>p(x,x>y?1:-1)),f.appendChild(C),g.push(C)});const p=(A,v=1)=>{y=Math.max(0,Math.min(ca.length-1,A)),g.forEach((T,P)=>T.classList.toggle("on",P===y)),g[y].scrollIntoView({inline:"center",block:"nearest"}),m.innerHTML="";const x=document.createElement("div");x.className="career-page",x.dataset.tab=ca[y][0],x.style.animationName=v<0?"career-in-left":"career-in",x.appendChild(OM(ca[y][0],t,a.label,o)),m.appendChild(x);let C=0,S=0;x.addEventListener("pointerdown",T=>{C=T.clientX,S=T.clientY}),x.addEventListener("pointerup",T=>{const P=T.clientX-C,D=T.clientY-S;Math.abs(P)>48&&Math.abs(P)>Math.abs(D)*1.2&&p(y+(P<0?1:-1),P<0?1:-1)})};p(0,1);let _=!1;const w=()=>{_||(_=!0,window.removeEventListener("popstate",M),l.remove(),e?.())},M=()=>w();history.pushState({af:"career"},""),window.addEventListener("popstate",M);const R=()=>history.back();l.querySelector(".career-back")?.addEventListener("click",()=>R()),l.querySelector(".career-x")?.addEventListener("click",()=>R()),n.appendChild(l)}function kM(n,e,t,i){const s=document.createElement("section");s.className="xp-summary";const r=e.map(a=>`<p><span>${a.label}</span><b>+${a.xp}</b></p>`).join("");s.innerHTML=`<h2>After action</h2>${r}<p class="xp-total"><span>XP earned</span><b>+${t}</b></p><button type="button" class="career-back">Continue</button>`,s.querySelector("button")?.addEventListener("click",()=>{s.remove(),i()}),n.appendChild(s)}function OM(n,e,t,i){const s=document.createElement("div");return n==="service"&&(s.appendChild(BM(e)),s.appendChild(VM(e))),n==="stats"&&s.appendChild(zM(e)),n==="progression"&&s.appendChild(GM(e)),n==="medals"&&s.appendChild(qM(e)),n==="units"&&s.appendChild(XM(e,t,i)),n==="challenges"&&s.appendChild($M(e)),s}function BM(n){const e=$a(n.xp),t=document.createElement("div"),i=Vi(n).slice(0,5),s=pi.filter(a=>a.xp>n.xp).slice(0,3);if(t.innerHTML=`<h3>Rank progress</h3><p>${e.current.title}. ${e.next?`${e.span-e.into} XP to ${e.next.title}.`:"No higher grade on this ladder."}</p><h3>Recent battles</h3>`,i.length)for(const a of i){const o=document.createElement("p");o.textContent=`${a.title}: ${a.result}, ${Ya(a.seconds)}, +${a.xp} XP`,t.appendChild(o)}else{const a=document.createElement("p");a.textContent="No battles yet.",t.appendChild(a)}const r=document.createElement("h3");if(r.textContent="Next unlocks",t.appendChild(r),!s.length){const a=document.createElement("p");a.textContent="No further rank on this ladder.",t.appendChild(a)}for(const a of s){const o=document.createElement("p");o.textContent=`${a.title} at ${a.xp} XP. Unlock: Coming soon.`,t.appendChild(o)}return t}function zM(n){const e=n.battles,t=[["battles","Battles played",String(e)],["wins","Wins",String(n.wins)],["enemies","Kills",String(n.enemies)],["lost","Casualties",String(n.unitsLost)],["wins","Missions completed",String(n.wins)],["objectives","Objectives",String(n.objectives)],["time","Time played",Ya(n.seconds)]];return HM(n,t)}function GM(n){const e=document.createElement("div"),t=Vi(n),i=document.createElement("h3");if(i.textContent="XP by match",e.appendChild(i),!t.length){const a=document.createElement("p");a.textContent="No matches yet.",e.appendChild(a)}for(const a of t){const o=document.createElement("p");o.textContent=`${a.title}: ${a.result}, +${a.xp} XP, ${Ya(a.seconds)}`,e.appendChild(o)}const s=document.createElement("h3");s.textContent="Unlocks",e.appendChild(s);const r=pi.filter(a=>a.xp>n.xp).slice(0,3);if(!r.length){const a=document.createElement("p");a.textContent="No further rank on this ladder.",e.appendChild(a)}for(const a of r){const o=document.createElement("p");o.textContent=`${a.title} at ${a.xp} XP. Unlock: Coming soon.`,e.appendChild(o)}return e}function HM(n,e){const t=document.createElement("div");t.className="stat-list";for(const[i,s,r]of e){const a=document.createElement("button");a.type="button",a.className="stat-row",a.dataset.stat=i,a.innerHTML=`<span>${s}</span><b>${r}</b>`,a.addEventListener("click",()=>$d(t,s,YM(n,i))),t.appendChild(a)}return t}function VM(n){const e=document.createElement("ol");e.className="ladder";for(const t of pi){const i=n.xp>=t.xp,s=document.createElement("li");s.className=i?"earned":"locked";const r=document.createElement("canvas");r.width=36,r.height=44,Ec(r.getContext("2d"),r.width,r.height,t),s.appendChild(r);const a=document.createElement("span"),o=t.id==="pvt"?"The battles on the menu.":"Coming soon";a.textContent=`${t.title} · ${t.xp} XP · ${i?"Earned":"Locked"} · ${o}`,s.appendChild(a),e.appendChild(s)}return e}function WM(n){const e=Vi(n).filter(i=>i.era==="ww2"&&/europe|normandy|france|omaha|utah|belgium|italy|germany/i.test(`${i.theater} ${i.title} ${i.op}`)).length,t=Vi(n).filter(i=>i.era==="ww2"&&/pacific|solomon|iwo|okinawa|tarawa|guam|saipan|peleliu|philippines/i.test(`${i.theater} ${i.title} ${i.op}`)).length;return[{id:"eame",name:"European-African-Middle Eastern Campaign Medal",hist:"Service in that theater, 7 December 1941 to 8 November 1945.",have:e,need:1},{id:"apac",name:"Asiatic-Pacific Campaign Medal",hist:"Service in that theater, 7 December 1941 to 2 March 1946.",have:t,need:1},{id:"victory",name:"World War II Victory Medal",hist:"Service between 7 December 1941 and 31 December 1946.",have:n.battles,need:1},{id:"purple",name:"Purple Heart",hist:"A wound received in action.",soon:!0,have:0,need:1},{id:"bronze",name:"Bronze Star Medal",hist:"Heroic or meritorious achievement in action.",soon:!0,have:0,need:1},{id:"silver",name:"Silver Star",hist:"Gallantry in action.",soon:!0,have:0,need:1},{id:"puc",name:"Presidential Unit Citation",hist:"A unit citation for extraordinary heroism.",soon:!0,have:0,need:1},{id:"good",name:"Good Conduct Medal",hist:"A set term of honest and faithful service.",soon:!0,have:0,need:1}]}function qM(n){const e=document.createElement("div");e.className="medal-grid";for(const t of WM(n)){const i=document.createElement("button");i.type="button",i.className=t.soon?"medal locked":t.have>=t.need?"medal earned":"medal",i.dataset.medal=t.id,i.innerHTML=`<b>${t.name}</b><small>${t.soon?"Coming soon":`${Math.min(t.have,t.need)} / ${t.need}`}</small>`,i.addEventListener("click",()=>{const s=t.soon?`${t.name}. ${t.hist} Coming soon. This record does not track that yet.`:`${t.name}. ${t.hist} In this record: ${Math.min(t.have,t.need)} of ${t.need}. ${t.have>=t.need?"Earned from saved battles.":"Not earned."}`;$d(e,t.name,{note:s,missions:[],units:[]})}),e.appendChild(i)}return e}function XM(n,e,t){const i=document.createElement("div"),s=document.createElement("p");s.textContent=t?"No unit recorded yet. The branch device is the Eagle, Globe, and Anchor.":`Unit emblem: ${e}`,i.appendChild(s);for(const r of AM){const a=PM(n,r),o=Math.min(100,a.fielded*20),l=document.createElement("p");l.className="mastery",l.innerHTML=`<span>${Xd(r)}</span><span class="xp"><i style="width:${o}%"></i></span><small>${a.fielded} fielded · ${a.lost} lost · ${a.saved} saved</small>`,i.appendChild(l)}return i}function $M(n){const e=new Date().toDateString(),t=Vi(n).filter(a=>new Date(a.at).toDateString()===e),i=t.reduce((a,o)=>a+o.objectives,0),s=[{name:"Finish a battle today",have:t.length,need:1},{name:"Take an objective today",have:i,need:1},{name:"Daily order from headquarters",have:0,need:1,soon:!0},{name:"Finish five battles",have:n.battles,need:5},{name:"Win three",have:n.wins,need:3},{name:"Capture four objectives",have:n.objectives,need:4},{name:"Destroy ten enemy positions",have:n.enemies,need:10},{name:"Head-to-head match",have:0,need:1,soon:!0}],r=document.createElement("div");for(const a of s){const o=a.soon?0:Math.min(100,a.have/a.need*100),l=document.createElement("p");l.className="mastery",l.innerHTML=`<span>${a.name}</span><span class="xp"><i style="width:${o}%"></i></span><small>${a.soon?"Coming soon":`${Math.min(a.have,a.need)} / ${a.need}`}</small>`,r.appendChild(l)}return r}function YM(n,e){const t=Vi(n),i=t.map(o=>`${o.title}: ${ZM(o,e)}`),s=new Map;for(const o of t)for(const l of o.units)s.set(l.label,(s.get(l.label)??0)+KM(l,o,e));const r=[...s.entries()].filter(([,o])=>o>0).map(([o,l])=>`${o}: ${l}`);return{note:t.length?"From saved battles only.":"No battles yet.",missions:i,units:r}}function ZM(n,e){return e==="battles"?"1":e==="wins"?n.result==="win"?"win":"—":e==="losses"?n.result==="loss"?"loss":"—":e==="win"?n.result:e==="time"?Ya(n.seconds):e==="objectives"?String(n.objectives):e==="enemies"?String(n.enemies):e==="lost"?String(n.units.reduce((t,i)=>t+i.lost,0)):e==="saved"?String(n.units.reduce((t,i)=>t+i.saved,0)):e==="ratio"?"see units":e==="favorite"&&n.units.map(t=>t.label).join(", ")||"—"}function KM(n,e,t){return t==="lost"?n.lost:t==="saved"||t==="favorite"?n.fielded:t==="time"?e.seconds:t==="enemies"||t==="objectives"||t==="wins"||t==="losses"||t==="battles"||t==="win"?0:n.fielded}function $d(n,e,t){n.querySelector(".stat-detail")?.remove();const i=document.createElement("div");i.className="stat-detail";const s=t.missions.length?t.missions.map(a=>`<p>${a}</p>`).join(""):"<p>No battles yet.</p>",r=t.units.length?t.units.map(a=>`<p>${a}</p>`).join(""):"<p>No unit breakdown yet.</p>";i.innerHTML=`<h3>${e}</h3><p>${t.note}</p><h3>By mission</h3>${s}<h3>By unit type</h3>${r}<button type="button">Close</button>`,i.querySelector("button")?.addEventListener("click",()=>i.remove()),n.appendChild(i)}function JM(n){n.clearRect(0,0,52,52),n.strokeStyle="#d4af5a",n.lineWidth=2,n.strokeRect(4,4,44,44),n.strokeStyle="#e6d7b8",n.beginPath(),n.arc(26,22,8,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(16,34),n.lineTo(26,28),n.lineTo(36,34),n.stroke()}const jM=2,QM=3,kl=0,ew=4,Tc=7,Yd="af-map-draft";function tw(){return{title:"New map",size:pc,ground:"beach"}}function nw(){try{const n=JSON.parse(localStorage.getItem(Yd)||""),e=n.size&&S_(n.size)?n.size:pc,t=n.ground==="city"||n.ground==="valley"||n.ground==="beach"?n.ground:"beach";return{title:n.title||"New map",size:e,ground:t}}catch{return tw()}}function iw(n){localStorage.setItem(Yd,JSON.stringify(n))}function sw(n){const e=Ra(n.size);return n.ground==="city"?aw(e.w,e.h,n.title):n.ground==="valley"?ow(e.w,e.h,n.title):rw(e.w,e.h,n.title)}function rw(n,e,t){const i=new Uint8Array(n*e),s=new Float32Array(n*e),r=Math.round(e*.18),a=Math.round(e*.38),o=Math.round(e*.62),l=[.22,.5,.78].map(c=>Math.round(c*(n-1)));for(let c=0;c<e;c++)for(let h=0;h<n;h++){const u=c*n+h,d=l.some(f=>Math.abs(h-f)<=1);if(c<r)i[u]=jM,s[u]=-.6;else if(c<a)i[u]=QM,s[u]=(c-r)/Math.max(1,a-r)*.2;else if(c<o){i[u]=d?Tc:kl;const f=(c-a)/Math.max(1,o-a);s[u]=d?.3+f*1.2:.4+f*2.2}else i[u]=kl,s[u]=2.5}return{w:n,h:e,tiles:i,heights:s,note:`${t} at ${n} by ${e}. Generated beach. Not a surveyed coast.`}}function aw(n,e,t){const i=new Uint8Array(n*e),s=new Float32Array(n*e),r=Math.max(4,Math.round(n/10)),a=Math.max(4,Math.round(e/8));for(let o=0;o<e;o++)for(let l=0;l<n;l++){const c=o*n+l;i[c]=l%r===0||o%a===0?Tc:ew,s[c]=.05}return{w:n,h:e,tiles:i,heights:s,note:`${t} at ${n} by ${e}. Generated streets. Not a surveyed city.`}}function ow(n,e,t){const i=new Uint8Array(n*e),s=new Float32Array(n*e),r=n/2;for(let a=0;a<e;a++)for(let o=0;o<n;o++){const l=a*n+o,c=Math.abs(o-r);i[l]=c<Math.max(2,n*.06)?Tc:kl,s[l]=c*.12}return{w:n,h:e,tiles:i,heights:s,note:`${t} at ${n} by ${e}. Generated valley. Not a surveyed spur.`}}const lw=[{id:"career",title:"Career"},{id:"campaign",title:"War Campaign"},{id:"story",title:"Story"},{id:"operations",title:"Operations",ops:!0},{id:"battle",title:"Battle",play:!0},{id:"quick",title:"Quick Match",quick:!0},{id:"sandbox",title:"Sandbox",sandbox:!0},{id:"multi",title:"Multiplayer"},{id:"maps",title:"Map Builder"},{id:"options",title:"Options"}];function cw(n,e,t){const i=document.createElement("section");i.className="menu-box",i.innerHTML='<button type="button" class="menu-x" aria-label="Close">×</button><h2></h2><div class="menu-box-body"></div><button type="button" class="career-back">Back</button>',i.querySelector("h2").textContent=e,t(i.querySelector(".menu-box-body"));let s=!1;const r=()=>{s||(s=!0,window.removeEventListener("popstate",a),i.remove())},a=()=>r();history.pushState({af:"menu-box"},""),window.addEventListener("popstate",a);const o=()=>history.back();i.querySelector(".menu-x")?.addEventListener("click",()=>o()),i.querySelector(".career-back")?.addEventListener("click",()=>o()),n.appendChild(i)}function hw(n){const e=nw();n.replaceChildren();const t=document.createElement("b");t.textContent="Map Builder";const i=document.createElement("span"),s=document.createElement("span");s.className="war-sizes";const r=()=>{const a=Ra(e.size),o=sw(e);i.textContent=`${a.label}, ${o.w} by ${o.h}. Painting is still coming. The generator uses this footprint.`};for(const a of b_){const o=document.createElement("button");o.type="button",o.textContent=Ra(a).label,o.classList.toggle("on",a===e.size),o.addEventListener("click",()=>{Zs(),e.size=a,iw(e),s.querySelectorAll("button").forEach(l=>l.classList.toggle("on",l===o)),r()}),s.appendChild(o)}n.append(t,i,s),r()}function uw(n,e){const t=gr("omaha"),i=t?Fd(t):{text:"The draws are the way off the beach.",source:"omaha-afa",theater:"EUROPEAN THEATER — NORMANDY"},s=document.createElement("section");s.className="war-room",s.innerHTML=`
    <div class="war-ui">
      <div class="war-brand">
        <canvas class="war-emblem" width="72" height="72"></canvas>
        <div>
          <h1>${va.gameTitle}</h1>
          <p class="war-rule"><i></i><b>★</b><i></i></p>
        </div>
      </div>
      <nav class="war-nav" hidden></nav>
      <button type="button" class="war-rank" aria-label="Career">
        <canvas width="54" height="64"></canvas>
        <div>
          <b class="rank-name">PRIVATE</b>
          <strong class="rank-level">LEVEL 1</strong>
          <span class="xp"><i></i></span>
          <small class="rank-xp">0 / 100 XP</small>
        </div>
      </button>
      <article class="desk-note">
        <h2 class="desk-theater"></h2>
        <p class="fact"></p>
        <cite></cite>
        <div class="bar"><span></span></div>
      </article>
      <footer class="war-foot"><i></i><span>U.S. MARINE CORPS</span><i></i><b>★</b></footer>
      <p class="war-soon" hidden></p>
    </div>`,n.appendChild(s);const r=s.querySelector(".war-emblem");gw(r.getContext("2d"));const a=s.querySelector(".war-rank");_u(a),a.addEventListener("pointerdown",()=>a.classList.add("is-down")),a.addEventListener("pointerup",()=>a.classList.remove("is-down")),a.addEventListener("pointercancel",()=>a.classList.remove("is-down")),a.addEventListener("click",()=>{FM(n,()=>_u(a))});const o=s.querySelector(".fact"),l=s.querySelector("cite");o.textContent=i.text,l.textContent=i.source;const c=s.querySelector(".desk-theater");c.textContent=i.theater;const h=s.querySelector(".war-nav"),u=s.querySelector(".war-soon"),d=s.querySelector(".bar span"),f=s.querySelector(".desk-note");for(const p of lw){const _=document.createElement("button");_.type="button",_.className="war-item"+(p.play?" on":""),_.textContent=p.title,_.addEventListener("click",()=>{if(Zs(),u.hidden=!0,p.play||p.ops){e.onPlay("battle");return}if(p.quick){e.onPlay("quick");return}if(p.sandbox){e.onPlay("sandbox");return}if(p.id==="options"){e.onOptions();return}cw(n,p.title,w=>{if(p.id==="maps"){const R=document.createElement("div");R.className="war-soon",R.hidden=!1,w.appendChild(R),hw(R);return}const M=document.createElement("p");M.textContent=p.soon??`${p.title} — Coming soon.`,w.appendChild(M)})}),h.appendChild(_)}const m=dw(s);let y=!e.loading;e.loading||(h.hidden=!1),e.immediate||Wc()?Wc()&&_a("room"):e.loading||s.addEventListener("pointerdown",()=>{pn(),_a("room"),df()},{once:!0}),e.loading?(h.hidden=!0,f.classList.add("show")):(f.classList.add("show"),window.setTimeout(()=>f.classList.remove("show"),4200));const g={root:s,setLoad:p=>{d.style.width=`${Math.round(Math.max(0,Math.min(1,p))*100)}%`,f.classList.add("show")},showMenu:()=>{y=!0,h.hidden=!y,f.classList.remove("show")},destroy:()=>{m.stop(),s.remove()}};return s.querySelector(".war-foot").addEventListener("click",()=>e.onSources()),g}function dw(n){const e=document.createElement("canvas");e.className="war-canvas",n.prepend(e);const t=new Ed({canvas:e,antialias:!0});t.setPixelRatio(Math.min(1.5,devicePixelRatio||1)),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=yr,t.outputColorSpace=wt,t.shadowMap.enabled=!0;const i=new ed;i.background=new Be(460293),i.fog=new rc(460293,4.5,11);const s=new dn(38,window.innerWidth/window.innerHeight,.1,30),r=new ud(2761756,525828,.35);i.add(r);const a=new uc(16757082,18,7,1.6);a.position.set(1.05,1.15,.15),a.castShadow=!0,i.add(a);const o=new oe(new Oa(.28,.32,16,1,!0),new qe({color:1709586,side:Nt,roughness:.6,metalness:.4}));o.position.set(1.05,1.28,.15),i.add(o);const l=new oe(new qt(.06,10,8),new mt({color:16765600}));l.position.copy(a.position),i.add(l);const c=new qe({color:5913380,roughness:.78});new hd().load("/textures/wood_diff.jpg",C=>{C.colorSpace=wt,C.wrapS=C.wrapT=gi,C.repeat.set(2,2),c.map=C,c.needsUpdate=!0});const h=new oe(new De(5.4,.14,3.1),c);h.position.set(.35,-.07,0),h.receiveShadow=!0,i.add(h);const u=Ld(2.7,1.55,2.5);u.root.position.set(.35,0,0),i.add(u.root);const d=new oe(new _n(1.7,1.15),new qe({map:fw(),roughness:.9}));d.rotation.x=-Math.PI/2,d.position.set(.72,.01,.15),d.receiveShadow=!0,i.add(d);const f=new qe({map:mw(),color:13153418,roughness:.7}),m=[[.25,.05],[.55,.22],[.9,-.05],[1.15,.28],[.4,-.28]];for(const[C,S]of m){const T=new oe(new De(.12,.12,.12),f);T.position.set(C,.08,S),T.castShadow=!0,i.add(T)}const y=new oe(new Ba(.28,.045,12,28),new qe({color:13017434,metalness:.85,roughness:.28})),g=new oe(new $i(.24,28),new mt({map:pw(),side:Nt}));g.position.set(.05,.34,.55),g.rotation.x=-.4,i.add(g),y.position.copy(g.position),y.rotation.copy(g.rotation),i.add(y);const p=new Et,_=70,w=new Float32Array(_*3);for(let C=0;C<_;C++)w[C*3]=(Math.random()-.4)*3,w[C*3+1]=Math.random()*1.6,w[C*3+2]=(Math.random()-.5)*2;p.setAttribute("position",new sn(w,3));const M=new Tl(p,new Aa({color:16769208,size:.015,transparent:!0,opacity:.55}));i.add(M);let R=!0;const A=new fm,v=()=>{if(!R)return;const C=A.getElapsedTime();a.intensity=16+Math.sin(C*13)*.45+(Math.random()<.015?2.4:0),u.update(C),s.position.set(-.55+Math.sin(C*.13)*.06,1.42+Math.sin(C*.09)*.03,2.15),s.lookAt(.35,.12,.05);const S=M.geometry.attributes.position;for(let T=0;T<_;T++){let P=S.getY(T)+.004;P>1.7&&(P=.05),S.setY(T,P)}S.needsUpdate=!0,t.render(i,s),requestAnimationFrame(v)},x=()=>{s.aspect=window.innerWidth/Math.max(1,window.innerHeight),s.updateProjectionMatrix(),t.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",x),v(),{stop:()=>{R=!1,window.removeEventListener("resize",x),t.dispose()}}}function fw(){const n=document.createElement("canvas");n.width=1024,n.height=680;const e=n.getContext("2d");e.fillStyle="#d9c7a2",e.fillRect(0,0,1024,680),e.strokeStyle="rgba(90,70,40,0.25)";for(let i=0;i<16;i++)e.beginPath(),e.moveTo(40,40+i*38),e.lineTo(980,30+i*40),e.stroke();e.fillStyle="rgba(70,90,70,0.35)",e.beginPath(),e.ellipse(220,220,90,50,.4,0,Math.PI*2),e.ellipse(480,300,140,70,-.2,0,Math.PI*2),e.ellipse(760,180,70,40,.3,0,Math.PI*2),e.fill(),e.fillStyle="#5a4632",e.font="600 42px Palatino, Georgia, serif",e.fillText("PACIFIC THEATER",48,80),e.font="18px Palatino, Georgia, serif",e.fillText("A drawn table map. Not a chart.",48,112);const t=new Xi(n);return t.colorSpace=wt,t}function pw(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.beginPath(),e.arc(128,128,124,0,Math.PI*2),e.clip();for(let i=0;i<13;i++)e.fillStyle=i%2?"#f4f0e6":"#b22234",e.fillRect(0,256/13*i,256,256/13+1);e.fillStyle="#3c3b6e",e.fillRect(0,0,112,138),e.fillStyle="#f4f0e6";for(let i=0;i<5;i++)for(let s=0;s<6;s++)e.beginPath(),e.arc(12+s*16,16+i*24,2.1,0,Math.PI*2),e.fill();const t=new Xi(n);return t.colorSpace=wt,t}function mw(){const n=document.createElement("canvas");n.width=64,n.height=64;const e=n.getContext("2d");e.fillStyle="#6a4a2c",e.fillRect(0,0,64,64),e.fillStyle="#f0e2c0",e.beginPath();for(let i=0;i<10;i++){const s=-Math.PI/2+i*Math.PI/5,r=i%2===0?22:9,a=32+Math.cos(s)*r,o=32+Math.sin(s)*r;i===0?e.moveTo(a,o):e.lineTo(a,o)}e.closePath(),e.fill();const t=new Xi(n);return t.colorSpace=wt,t}function gw(n){n.clearRect(0,0,72,72),n.strokeStyle="#d4af5a",n.lineWidth=2,n.strokeRect(8,8,56,56),n.fillStyle="#e6d7b8",n.beginPath(),n.moveTo(36,16),n.lineTo(42,30),n.lineTo(56,32),n.lineTo(46,42),n.lineTo(49,56),n.lineTo(36,48),n.lineTo(23,56),n.lineTo(26,42),n.lineTo(16,32),n.lineTo(30,30),n.closePath(),n.fill()}function _u(n){const e=Sc(),t=$a(e.xp),i=vw(e.xp)+1,s=n.querySelector("canvas");Ec(s.getContext("2d"),s.width,s.height,t.current);const r=n.querySelector(".rank-name"),a=n.querySelector(".rank-level"),o=n.querySelector(".rank-xp"),l=n.querySelector(".xp i");r&&(r.textContent=t.current.title.toUpperCase()),a&&(a.textContent=`LEVEL ${i}`),t.next?(o&&(o.textContent=`${e.xp} / ${t.next.xp} XP`),l&&(l.style.width=`${Math.round(t.into/t.span*100)}%`)):(o&&(o.textContent=`${e.xp} XP`),l&&(l.style.width="100%"))}function vw(n){const e=$a(n);return Math.max(0,["pvt","pfc","cpl","sgt","psgt","gysgt","1stsgt","sgtmaj"].indexOf(e.current.id))}function xw(n,e,t,i=!1){if(t==="off"&&!i)return"";const s=e.toLowerCase(),r=n.objectives.find(o=>!o.done),a=t==="learning"?" The written plan uses the draws, not the bluff face.":"";if(/sitrep|status|how are we|situation/.test(s)){const o=n.players[0];return`Sitrep. ${n.units.filter(c=>c.alive&&c.owner===n.human).length} of ours still up. Supply ${Math.round(o.supply)}. ${r?r.text:"The crest is the job now."}${a}`}if(/request|approve|card|should i/.test(s)){const o=n.requests[0];return o?`I would approve the ${o.kind} from ${o.who}. It is the one on the desk.`:"Nothing is waiting on you. Let the next call come in."}if(/plan|history|h-hour|tide|historical|why/.test(s))return`The plan is H-Hour at 0630, on a rising tide, with the exits in the draws. WN 72 rakes east along the sand and WN 61 rakes west. Do not climb the open face.${a}`;if(/draw|bluff|beach|shingle|wn|objective|what now|what do|where/.test(s))return r?`${r.text}. The guns sit on the bluff. Use a draw, and do not climb the face.${a}`:`The draws are open. Hold the crest.${a}`;if(/supply|ammo|manpower|fuel/.test(s)){const o=n.players[0];return`Supply ${Math.round(o.supply)}, fuel ${Math.round(o.fuel)}, manpower ${Math.round(o.manpower)}. Build calls a wave at the waterline.`}return/wire|obstacle|engineer/.test(s)?"Wire blocks the draw mouths. Engineers blow it. A tank can crush it if you drive onto it.":/german|enemy|gun|bunker|88|defend/.test(s)?"They stay on the bluff. The 88 at WN 72 fires east along the beach. The 88 at WN 61 fires west. Wing walls hide them from the sea. They do not come down onto the sand.":t==="critical"?n.op.objective:`${n.op.objective} Ask for a sitrep, the next objective, the German guns, or which request to approve.`}const yu=[{id:"nimitz-uncommon-valor",text:"Among the Americans who served on Iwo Island, uncommon valor was a common virtue.",speaker:"Fleet Admiral Chester W. Nimitz",work:"CINCPOA Communiqué No. 300",era:"ww2",nation:"usa",branch:"navy",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/world-war-ii/1945/battle-of-iwo-jima/iwo-jima-sailors-view.html",citation:"Naval History and Heritage Command, reprint of the 16 March 1945 communiqué."},{id:"churchill-the-few",text:"Never in the field of human conflict was so much owed by so many to so few.",speaker:"Winston Churchill",work:"House of Commons, 20 August 1940",era:"ww2",nation:"uk",branch:"air",sourceUrl:"https://api.parliament.uk/historic-hansard/commons/1940/aug/20/war-situation",citation:"Hansard, HC Deb 20 August 1940, vol. 364."},{id:"kohima-epitaph",text:"When you go home, tell them of us and say, for your tomorrow, we gave our today.",speaker:"British 2nd Division memorial, Kohima War Cemetery",work:"Inscription on the 2nd Division memorial",era:"ww2",nation:"uk",branch:"army",sourceUrl:"https://www.cwgc.org/visit-us/find-cemeteries-memorials/cemetery-details/2058100/kohima-war-cemetery/",citation:"Commonwealth War Graves Commission. The earlier 1919 wording is John Maxwell Edmonds; this is the cemetery inscription."},{id:"olive-mates",text:"So many of my mates are dead and gone, were killed in the war.",speaker:"Billy Olive",work:"Veterans History Project interview, 14 August 2004",era:"ww2",nation:"usa",branch:"army",sourceUrl:"https://tile.loc.gov/storage-services/service/vhp/1259/125909/pd0001.pdf",citation:"Library of Congress, Veterans History Project. Company L, 378th Infantry, 95th Division."},{id:"kellogg-brother",text:"You're happy you're home, but you're sad for your brother and your friends that you left over there and -- it's hard to explain.",speaker:"Raymond E. Kellogg",work:"Veterans History Project interview",era:"ww2",nation:"usa",branch:"army",sourceUrl:"https://www.loc.gov/item/afc2001001.01499/",citation:"Library of Congress, Veterans History Project. Technician Five, 504th Military Police Battalion."},{id:"korea-freedom",text:"Freedom Is Not Free.",speaker:"Korean War Veterans Memorial",work:"Granite inscription, National Mall",era:"korea",nation:"usa",branch:"joint",sourceUrl:"https://www.nps.gov/kowa/kowahome.htm",citation:"National Park Service. The wall does not name an author. It is the memorial’s own line, not a soldier’s speech."},{id:"willink-remember-us",text:"Live a life that honors us, the fallen heroes. Remember us.",speaker:"Jocko Willink",work:"The Fallen Soldier",era:"gwot",nation:"usa",branch:"navy",sourceUrl:"https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf",citation:"Transcript PDF. The next sentence in the transcript is “And make every day...Memorial Day.” The honor roll uses only the two sentences above. He is not depicted in the game."},{id:"willink-remember-us-modern",text:"Live a life that honors us, the fallen heroes. Remember us.",speaker:"Jocko Willink",work:"The Fallen Soldier",era:"modern",nation:"usa",branch:"navy",sourceUrl:"https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf",citation:"Same transcript as the GWOT default. Present-day battles use it until a checked present-day speech is added."}],Mu="af-memorial-quote";function _w(n,e){const t=yu.filter(r=>r.era===n),i=t.length?t:yu.filter(r=>r.era==="gwot"),s=i.filter(r=>r.nation===e);return s.length?s.concat(i.filter(r=>r.nation!==e)):i}function yw(n,e){const t=_w(n,e);let i=0;try{i=Number(localStorage.getItem(Mu)??"0")||0,localStorage.setItem(Mu,String(i+1))}catch{i=0}return(n==="gwot"||n==="modern")&&i%t.length===0?t.find(s=>s.id.startsWith("willink"))??t[0]:t[i%t.length]}const wu=[{id:"monteith",rank:"First Lieutenant",name:"Jimmie W. Monteith Jr.",unit:"16th Infantry, 1st Infantry Division",died:"6 June 1944",place:"Near Colleville-sur-Mer, France",award:"Medal of Honor",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"Congressional Medal of Honor Society",sourceUrl:"https://www.cmohs.org/recipients/jimmie-w-monteith"},{id:"benn",rank:"Technical Sergeant",name:"William R. Benn Jr.",unit:"16th Infantry Regiment, 1st Infantry Division",died:"6 June 1944",place:"Omaha Beach, France",award:"Distinguished Service Cross, Silver Star, Purple Heart",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"American Battle Monuments Commission",sourceUrl:"https://www.abmc.gov/news-events/news/remembered-across-generations-tech-sgt-william-r-benn-jr-at-cambridge-american-cemetery/"},{id:"peregory",rank:"Technical Sergeant",name:"Frank D. Peregory",unit:"Company K, 116th Infantry, 29th Infantry Division",died:"14 June 1944",place:"France. The Medal of Honor action was at Grandcamp on 8 June.",award:"Medal of Honor",branch:"army",branchMark:"us-army",unitMark:"us-army",ops:["omaha"],era:"ww2",nation:"usa",source:"Congressional Medal of Honor Society",sourceUrl:"https://www.cmohs.org/recipients/frank-d-peregory"},{id:"murphy",rank:"Lieutenant",name:"Michael P. Murphy",unit:"Naval Special Warfare Task Unit Afghanistan",died:"28 June 2005",place:"Near Asadabad, Konar Province, Afghanistan",award:"Medal of Honor",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"U.S. Navy Medal of Honor citation",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-P-MURPHY/"},{id:"dietz",rank:"Gunner's Mate Second Class",name:"Danny Dietz",mos:"Gunner's Mate",unit:"Navy SEAL",died:"28 June 2005",place:"Near Asadabad, Afghanistan, on Operation Red Wings",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"U.S. Navy account of Operation Red Wings, on the Murphy citation page",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-P-MURPHY/"},{id:"axelson",rank:"Sonar Technician (Surface) Second Class",name:"Matthew G. Axelson",mos:"Sonar Technician (Surface)",unit:"SEAL Delivery Vehicle Team 1",died:"28 June 2005",place:"Afghanistan, Operation Red Wings",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command caption; Navy file photo on the Murphy page names SEAL Delivery Vehicle Team 1",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"healy",rank:"Senior Chief Information Systems Technician",name:"Daniel R. Healy",mos:"Information Systems Technician",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"suh",rank:"Quartermaster Second Class",name:"James Suh",mos:"Quartermaster",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"patton-eric",rank:"Machinist's Mate Second Class",name:"Eric S. Patton",mos:"Machinist's Mate",unit:"Navy SEAL",died:"28 June 2005",place:"Afghanistan, supporting Operation Redwing",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["redwings"],era:"gwot",nation:"usa",source:"Naval History and Heritage Command",sourceUrl:"https://www.history.navy.mil/browse-by-topic/wars-conflicts-and-operations/middle-east/operation-enduring-freedom.html"},{id:"monsoor",rank:"Master-at-Arms Second Class",name:"Michael A. Monsoor",mos:"Master-at-Arms",unit:"Naval Special Warfare Task Group Arabian Peninsula",died:"29 September 2006",place:"Ar Ramadi, Iraq",award:"Medal of Honor",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["ramadi"],era:"gwot",nation:"usa",source:"U.S. Navy Medal of Honor citation",sourceUrl:"https://www.navy.mil/MEDAL-OF-HONOR-RECIPIENT-MICHAEL-A-MONSOOR/"},{id:"marc-lee",rank:"Aviation Ordnanceman Second Class",name:"Marc Alan Lee",mos:"AO — Aviation Ordnanceman",unit:"SEAL Team 3",died:"2 August 2006",place:"Ramadi, Iraq",award:"Silver Star",branch:"navy",branchMark:"us-navy",unitMark:"seals",ops:["ramadi"],era:"gwot",nation:"usa",source:"National Navy UDT-SEAL Museum memorial wall",sourceUrl:"https://www.navysealmuseum.org/memorial-wall/global-war-on-terror/marc-alan-lee"},{id:"schwarz",rank:"Lance Corporal",name:"Michael A. Schwarz",unit:"Company A, 1st Battalion, 6th Marine Regiment",died:"27 November 2006",place:"Ar Ramadi, Iraq",branch:"usmc",branchMark:"usmc",unitMark:"usmc",ops:["ramadi"],era:"gwot",nation:"usa",source:"I Marine Expeditionary Force",sourceUrl:"https://www.imef.marines.mil/Media-Room/Stories/Article/Article/534637/16-mourns-fallen-warrior-in-ramadi/"}],bu="af-memorial-roll";function Mw(n,e){const t=wu.filter(l=>l.ops.includes(n)),i=t.length?t:wu.filter(l=>l.era===e&&l.nation==="usa");if(!i.length)return[];let s=0;try{s=Number(localStorage.getItem(bu)??"0")||0,localStorage.setItem(bu,String(s+1))}catch{s=0}const r=Math.min(5,Math.max(3,Math.min(4,i.length))),a=Math.min(r,i.length),o=[];for(let l=0;l<a;l++)o.push(i[(s+l)%i.length]);return o}function ww(n,e){return yw(n==="modern"?"modern":n==="vietnam"?"vietnam":n==="ww2"?"ww2":"gwot","usa")}function bw(n,e,t){if(n.clearRect(0,0,t,t),n.fillStyle="#1a2433",n.fillRect(0,0,t,t),n.strokeStyle="#c6b48a",n.lineWidth=2,n.strokeRect(3,3,t-6,t-6),n.strokeStyle="#e6d7c3",n.fillStyle="#e6d7c3",e==="us-army"){n.beginPath(),n.moveTo(t/2,10);for(let i=0;i<5;i++){const s=-Math.PI/2+i*2*Math.PI/5,r=s+Math.PI/5;n.lineTo(t/2+Math.cos(s)*16,t/2+Math.sin(s)*16),n.lineTo(t/2+Math.cos(r)*7,t/2+Math.sin(r)*7)}n.closePath(),n.fill()}else e==="us-navy"||e==="seals"?(n.beginPath(),n.arc(t/2,18,7,Math.PI,0),n.stroke(),n.beginPath(),n.moveTo(t/2,18),n.lineTo(t/2,t-14),n.moveTo(t/2-10,t-22),n.lineTo(t/2+10,t-22),n.stroke()):(n.beginPath(),n.arc(t/2,t/2,12,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(t/2,12),n.lineTo(t/2,t-12),n.stroke())}function Su(n,e){const t=document.createElement("canvas");t.width=64,t.height=64,t.className="mark",n.appendChild(t);const i=t.getContext("2d");if(!i)return;bw(i,e,64);const s=new Image;s.onload=()=>{s.naturalWidth>0&&i.drawImage(s,0,0,64,64)},s.src=`/insignia/${e}.png`}function Sw(){const n=window.AudioContext||window.webkitAudioContext;if(!n)return;const e=new n,t=[392,392,523,392,523,659,784,784,523,659,784,523,659,784,659,523,392,523],i=e.createGain();i.gain.value=.04,i.connect(e.destination),t.forEach((s,r)=>{const a=e.createOscillator(),o=e.createGain();a.type="triangle",a.frequency.value=s,a.connect(o),o.connect(i);const l=e.currentTime+.6+r*.42;o.gain.setValueAtTime(0,l),o.gain.linearRampToValueAtTime(.8,l+.05),o.gain.exponentialRampToValueAtTime(.01,l+.4),a.start(l),a.stop(l+.42)}),window.setTimeout(()=>e.close().catch(()=>{}),12e3)}function Ew(n,e,t,i=!1){const s=document.createElement("section");s.className="memorial",s.innerHTML='<div class="mem-flag" aria-hidden="true"></div><div class="mem-cards"></div><blockquote class="mem-close"></blockquote><button type="button" class="mem-go" disabled>Tap to continue</button>';const r=s.querySelector(".mem-cards");e.forEach((c,h)=>{const u=document.createElement("article");u.className="mem-card",u.style.animationDelay=`${.4+h*.7}s`;const d=document.createElement("div");d.className="mem-marks",Su(d,c.branchMark),Su(d,c.unitMark),u.appendChild(d);const f=document.createElement("div"),m=c.mos?`<p class="mos">${c.mos}</p>`:"",y=c.award?`<p class="award">${c.award}</p>`:"";f.innerHTML=`<p class="rank">${c.rank}</p><h2>${c.name}</h2>${m}<p>${c.unit}</p><p>${c.died}</p><p>${c.place}</p>${y}`,u.appendChild(f),r.appendChild(u)});const a=s.querySelector(".mem-close");a.innerHTML=`<p>${t.text}</p><footer>— ${t.speaker}, “${t.work}”</footer>`,n.appendChild(s),i?s.classList.add("mem-ready"):window.setTimeout(()=>s.classList.add("mem-ready"),400);try{Sw()}catch{}const o=s.querySelector("button"),l=i?400:4e3;return new Promise(c=>{window.setTimeout(()=>{o.disabled=!1;const h=()=>{s.remove(),c()};o.addEventListener("click",h),s.addEventListener("pointerdown",u=>{u.target.closest("button")||o.disabled||h()})},l)})}const Tw=[{heading:"Always Faithful",lines:["TGSIC presents","Developed by Ortega & Co","Original table, figures, and flag drawings."]},{heading:"Honor roll",lines:["Names are taken from the citations stored on each card. They are not characters.","Jocko Willink, “The Fallen Soldier,” transcript: “Live a life that honors us, the fallen heroes. Remember us.”","https://assets.ctfassets.net/qnesrjodfi80/6JSEzN7mGc1Upl71NVNidC/de7872c759646f35b5d11ea85ff41878/Willink-The_Fallen_Soldier-Transcript.pdf","Chester W. Nimitz, CINCPOA Communiqué No. 300, 16 March 1945. Naval History and Heritage Command.","Winston Churchill, House of Commons, 20 August 1940. Hansard, vol. 364.","Kohima War Cemetery, 2nd Division memorial. Commonwealth War Graves Commission.","Billy Olive and Raymond E. Kellogg. Library of Congress, Veterans History Project.","“Freedom Is Not Free.” Korean War Veterans Memorial. National Park Service.","Michael P. Murphy and Michael A. Monsoor. U.S. Navy Medal of Honor pages.","Matthew G. Axelson, Daniel R. Healy, James Suh, Eric S. Patton. Naval History and Heritage Command. Marcus Luttrell survived and is not listed.","Marc Alan Lee. National Navy UDT-SEAL Museum memorial wall.","Michael A. Schwarz. I Marine Expeditionary Force, 29 November 2006.","Jimmie W. Monteith Jr. and Frank D. Peregory. Congressional Medal of Honor Society.","William R. Benn Jr. American Battle Monuments Commission, 10 June 2026."]},{heading:"Weather",lines:["Weather data by Open-Meteo.com","https://open-meteo.com/en/license","CC BY 4.0"]},{heading:"Stand-in models",lines:["Every vehicle and figure is an original mesh. None is a licensed scan.","M4A1 is a rounded cast hull. M4A3 is a welded hull. The DD Sherman adds a canvas screen.","The StuG III is a low casemate. GWOT vehicles are silhouettes: Abrams, Bradley, M1114, a generic MRAP, Stryker, Apache, Predator, Reaper.","Replace a mesh by dropping a model in public/models using the piece id as the file name."]},{heading:"Sound",lines:["Gunfire, surf, wind, gulls, the match bed, and the war-room bed are original synthesis in the Web Audio API. No game audio was copied.","The war-room bed is a clock tick, radio-static noise, distant low booms, and a paper rustle. The title sting is a short synthesized brass fifth plus a snare noise. Menu clicks are a short square tick. Music and effects sliders control those buses. iOS starts them on the first touch.","Spoken lines use this project's own clips in public/audio/v when a line exists. Otherwise the browser speech synthesizer speaks, after the first tap.","Cadence follows published figures: M1 Garand aimed fire with an en-bloc ping on the eighth round, M1919 about 500 rpm, MG 42 about 1,200 rpm, Kar98k about 15 rpm with a bolt cycle, the 75mm and 88mm as single cracks, the 81mm as thump-whistle-impact, and the Nebelwerfer as a scream."]},{heading:"Omaha map",lines:["The beach is a schematic you can read from the sea inland. It is not a surveyed elevation model and it is not Copernicus or SRTM.","Sector order west to east (Charlie, Dog Green, Dog White, Dog Red, Easy Green, Easy Red, Fox Green, Fox Red), the five draws (D-1 Vierville, D-3 Les Moulins, E-1 St. Laurent, E-3 Colleville, F-1), and bluffs in the 100–170 foot band follow War Department, Omaha Beachhead (6 June–13 June 1944), American Forces in Action.","Widerstandsnester are spaced on that front so the fight stays readable. Positions are a layout, not a survey plot.","WN 72, at the D-1 Vierville exit: an 8.8 cm Pak 43/41 in a Regelbau 677 (surveys also write R677 or H677). The embrasure faces east along the beach, not out to sea, and a concrete cheek stands between the opening and the Channel. The type sheet gives that 677 a 56° traverse for the 8.8 cm. A 5 cm gun in a double embrasure could fire east or west along the sand. Steven Zaloga, Armored Attack 1944; Normandy bunker surveys; Yves Cordelle’s notes on the Vierville exit, including Michel Hardelay.","WN 61, on the beach just east of the E-3 Colleville draw: the other 8.8 cm Pak 43/41 in a Regelbau 677, embrasure west along the beach, same 56° design traverse, same seaward cheek. Zaloga describes the pair at the two ends of the landing zone. Ian R. Gumm’s survey of the German defences lists the WN 61 armament. Some lists call the casemate a 667. This table uses 677.","The 56° and 60° figures are the Regelbau type-sheet traverses (677 for the 8.8 cm, 669 for a field gun), as summarized from the Typenheft. They are not angles measured inside the Omaha embrasures on 6 June.","WN 62, on the spur west of E-3: Belgian 7.5 cm guns, one in a Regelbau 669, plus a 5 cm, a mortar, and machine guns, looking down onto Easy Red and the draw. The table shows one 75mm and one MG 42 for that nest, not every tube. Gumm’s list and the 352nd Division bunker notes disagree on some calibers. Where they disagree, the gun on the table follows Gumm.","WN 60, 64, 65, 66, 68, 70, and 71 each have one representative gun, mortar, or MG 42 covering that nest’s draw and the flat in front. The same two surveys name the classes of weapon. A full inventory is not on the table.","A gun fires only inside its embrasure. Troops outside that arc are not in the beaten zone. That is how the enfilade 88s are flanked.","The mark on a casemate is a Balkenkreuz, the straight military cross. There is no swastika.","Vierville-sur-Mer, Saint-Laurent-sur-Mer, and Colleville-sur-Mer sit behind the draws they adjoin. Pointe du Hoc is the cliff on the west flank. Its battery was built to face the sea. The 155 mm guns had been moved inland before H-Hour, so the pits are empty and do not shoot. War Department, Omaha Beachhead; the Ranger association note already in this game.","Map size is a setting on each map: Small, Standard, or Large. Standard is the default, the R.U.S.E. or Halo Wars 2 table, and Omaha is built at that size (Vierville to Colleville). The map editor and the map generator both take all three presets. Small obstacles drop out when the camera pulls back.","Czech hedgehogs, Belgian gates, and log ramps are the obstacle types described on the tidal flat. Mine signs mark belts. There is no gore.","Smoke, flares, tracers, impacts, and ruins are drawn in this project. Screening smoke is gray and drifts with the wind. Marker smoke keeps its signal color. German MG 42 tracers are green. US machine-gun tracers are red. A soldier who is hit falls and may be dragged clear. There is no blood.","Houses, casemates, Tobruks, hedgerows, beach obstacles, the seawall, wire, mines, and landing craft have hit points. Small arms chip them. High explosive, naval shells, and demolition charges break them in stages down to rubble. A crater stays for the match and is light cover. Concrete needs a naval shell or a charge. There is no gore.","The officers beside the table are posts, not portraits: 1st Division staff for the 16th Infantry on Easy and Fox, 29th Division staff for the 116th on Dog Green, an S-2, an S-3, a naval liaison for the destroyers, and a radio operator. V Corps landed the 1st and 29th Infantry Divisions on Omaha. They are not likenesses of the commanding generals."]},{heading:"Textures",lines:["Poly Haven, CC0: coast_sand_01, grass_ground, pebble_ground_01, rock_boulder_dry, and the HDRI kloofendal_48d_partly_cloudy_puresky. https://polyhaven.com","The desk flag, Pacific table map, star blocks, and the gold star emblem are drawn in this project. The emblem is not the Eagle, Globe, and Anchor."]}],Ua=[{id:"jaws",file:"branding/load/jaws-of-death.jpg",title:"Into the Jaws of Death",credit:"Into the Jaws of Death. CPhoM Robert F. Sargent, USCG, 6 June 1944 (NARA 26-G-2343)"},{id:"first-wave",file:"branding/load/omaha-first-wave.jpg",title:"The first wave off Omaha",credit:"LCVPs put troops ashore on Omaha. U.S. Coast Guard, 6 June 1944 (NARA 26-G-2337)"},{id:"uscg-1",file:"branding/load/uscg-1-omaha.jpg",title:"USCG-1 leading the boats in",credit:"USCG-1 escorts the first waves toward Omaha. CPhoM Robert F. Sargent, USCG, 6 June 1944 (Coast Guard photo 205)"},{id:"rescue",file:"branding/load/rescue-craft-2374.jpg",title:"A rescue craft under fire",credit:"Rescue craft under shore-battery fire. S. Scott Wigle, USCG, 6 June 1944 (NARA 26-G-2374)"},{id:"surf",file:"branding/load/reinforcements-surf.jpg",title:"Reinforcements wade in",credit:"Army reinforcements wade in from a Coast Guard barge. U.S. Coast Guard, June 1944 (026-G-037-049-001)"},{id:"lci",file:"branding/load/lci-to-barge.jpg",title:"From an LCI into a barge",credit:"Soldiers move from a Coast Guard LCI into a landing barge. U.S. Coast Guard, 6 June 1944 (026-G-037-051-001)"},{id:"jeep",file:"branding/load/jeep-lcm-3423.jpg",title:"A jeep goes into an LCM",credit:"A Coast Guard transport lowers a jeep into an LCM. U.S. Coast Guard collection, June 1944 (NARA 26-G-3423)"},{id:"channel",file:"branding/load/channel-lci.jpg",title:"Crossing the Channel",credit:"Soldiers cross the Channel on a Coast Guard LCI. U.S. Coast Guard, June 1944 (026-G-037-020-001)"}],Eu="af-load-photo";function Aw(n,e){const t=Ua.filter(r=>r.id!==n),i=t.length?t:Ua,s=Math.abs(Math.floor(e))%i.length;return i[s]}function Rw(){let n=null;try{n=localStorage.getItem(Eu)}catch{n=null}const e=Ua.filter(i=>i.id!==n).length||Ua.length,t=Aw(n,Math.floor(Math.random()*e));try{localStorage.setItem(Eu,t.id)}catch{}return t}function Cw(n,e,t=!1){const i=Fd(e),s=Rw(),r=document.createElement("section");r.className="vload",r.dataset.photo=s.id,r.innerHTML=`
    <img class="vload-photo" alt="" src="${ko(s.file)}">
    <div class="vload-veil"></div>
    <p class="vload-fact"></p>
    <p class="vload-credit"></p>
    <div class="vload-status"><b>LOADING...</b><div class="vload-bar"><span></span></div></div>`;const a=r.querySelector(".vload-photo");a.alt=s.title,r.querySelector(".vload-credit").textContent=s.credit,r.querySelector(".vload-fact").textContent=i.text,n.appendChild(r);const o=r.querySelector(".vload-bar span");let l=t?.42:0;const c=()=>{o.style.width=`${Math.round(l*100)}%`};c();const h=performance.now();return{set:u=>{l=Math.max(l,Math.min(1,u)),c()},finish:()=>{if(t)return new Promise(()=>{});l=1,c();const u=Math.max(0,3e3-(performance.now()-h));return new Promise(d=>{window.setTimeout(()=>{r.classList.add("out"),window.setTimeout(()=>{r.remove(),d()},700)},u)})}}}async function Pw(n,e){if(of(),e==="load"){await Uo(n,!0);return}if(!e||e==="menu"){e||await Uo(n,!1),Ac(n,e==="menu");return}if(e==="memorial"){await Jd(n,"ramadi","gwot",!0);return}await Uo(n,!1),await Rc(n,"omaha",e)}async function Uo(n,e){const t=gr("omaha"),i=Cw(n,t,e);if(e)return;const s=new Ud(n);s.canvas.style.visibility="hidden",await s.prepare(Zd,r=>i.set(r)),s.dispose(),await i.finish()}const Zd=["/textures/wood_diff.jpg","/textures/cc0/coast_sand_01_diff.jpg","/textures/cc0/coast_sand_01_nor.jpg","/textures/cc0/coast_sand_01_rough.jpg","/textures/cc0/coast_sand_01_ao.jpg","/textures/cc0/grass_ground_diff.jpg","/textures/cc0/grass_ground_nor.jpg","/textures/cc0/grass_ground_rough.jpg","/textures/cc0/grass_ground_ao.jpg","/textures/cc0/pebble_ground_01_diff.jpg","/textures/cc0/pebble_ground_01_nor.jpg","/textures/cc0/pebble_ground_01_rough.jpg","/textures/cc0/pebble_ground_01_ao.jpg","/textures/cc0/rock_boulder_dry_diff.jpg","/textures/cc0/rock_boulder_dry_nor.jpg","/textures/cc0/rock_boulder_dry_rough.jpg","/textures/cc0/rock_boulder_dry_ao.jpg"];function Ac(n,e=!1){const t=uw(n,{immediate:e,onPlay:i=>{if(t.destroy(),i==="quick"){const s=vn();s.ruleset="balanced",Pi(s)}Rc(n,"omaha",null,i==="sandbox")},onOptions:()=>Kd(n),onSources:()=>Lw(n)})}function Lw(n){const e=document.createElement("section");e.className="sheet",e.innerHTML=Tw.map(t=>`<h2>${t.heading}</h2>${t.lines.map(i=>`<p>${i}</p>`).join("")}`).join("")+'<div class="row"><button type="button" class="choice">Back</button></div>',e.querySelector("button").addEventListener("click",()=>e.remove()),n.appendChild(e)}function Kd(n){const e=vn(),t=document.createElement("section");t.className="sheet overlay";const i=document.createElement("button");i.type="button",i.className="menu-x",i.setAttribute("aria-label","Close"),i.textContent="×",i.addEventListener("click",()=>t.remove());const s=(a,o,l,c,h)=>`<label class="opt-slide">${a}<input type="range" min="${l}" max="${c}" step="${h}" data-set="${o}" value="${e[o]}"></label>`;t.innerHTML=`<h2>Options</h2><p>Graphics quality is used the next time a battle starts. Low keeps the phone smooth.</p><div class="row"><button type="button" class="choice" data-gfx="low">Low</button><button type="button" class="choice" data-gfx="medium">Medium</button><button type="button" class="choice" data-gfx="high">High</button></div><p>Camera shake only when you are zoomed in close. Off means never.</p><div class="row"><button type="button" class="choice" data-shake="1">Shake on</button><button type="button" class="choice" data-shake="0">Shake off</button></div><p>Pan sensitivity scales the flick. Invert pan is off unless you turn it on.</p>${s("Pan sensitivity","panSens","0.5","2","0.1")}<div class="row"><button type="button" class="choice" data-invert="0">Invert pan off</button><button type="button" class="choice" data-invert="1">Invert pan on</button></div><p>Volume</p>${s("Master","master","0","1","0.05")}${s("Music","music","0","1","0.05")}${s("Effects","sfx","0","1","0.05")}${s("Voice","voice","0","1","0.05")}${s("Ambient","ambient","0","1","0.05")}<p>Subtitles and the honor roll.</p><div class="row"><button type="button" class="choice" data-sub="1">Subtitles on</button><button type="button" class="choice" data-sub="0">Subtitles off</button></div><div class="row"><button type="button" class="choice" data-on="1">Honor roll on</button><button type="button" class="choice" data-on="0">Honor roll off</button><button type="button" class="choice" data-back="1">Back</button></div>`;const r=()=>{const a=e.graphics==="low"||e.graphics==="battery"?"low":e.graphics==="high"||e.graphics==="ultra"?"high":"medium";t.querySelectorAll("[data-gfx]").forEach(o=>o.classList.toggle("on",o.dataset.gfx===a)),t.querySelectorAll("[data-shake]").forEach(o=>o.classList.toggle("on",o.dataset.shake==="1"===e.cameraShake)),t.querySelectorAll("[data-sub]").forEach(o=>o.classList.toggle("on",o.dataset.sub==="1"===e.subtitles)),t.querySelectorAll("[data-invert]").forEach(o=>o.classList.toggle("on",o.dataset.invert==="1"===e.invertPan)),t.querySelectorAll("[data-on]").forEach(o=>o.classList.toggle("on",o.dataset.on==="1"===e.memorial))};r(),t.querySelectorAll("input[data-set]").forEach(a=>{a.addEventListener("input",()=>{const o=a.dataset.set;e[o]=Number(a.value),Pi(e),Cu()})}),t.querySelectorAll("button").forEach(a=>{a.addEventListener("click",()=>{const o=a;if(o.dataset.back){t.remove();return}if(o.dataset.gfx==="low"||o.dataset.gfx==="medium"||o.dataset.gfx==="high"){e.graphics=o.dataset.gfx,e.graphicsAuto=!1,Pi(e),t.querySelectorAll("[data-gfx]").forEach(l=>l.classList.toggle("on",l===o));return}if(o.dataset.shake==="0"||o.dataset.shake==="1"){e.cameraShake=o.dataset.shake==="1",Pi(e),r();return}if(o.dataset.sub==="0"||o.dataset.sub==="1"){e.subtitles=o.dataset.sub==="1",Pi(e),r();return}if(o.dataset.invert==="0"||o.dataset.invert==="1"){e.invertPan=o.dataset.invert==="1",Pi(e),r();return}(o.dataset.on==="0"||o.dataset.on==="1")&&(e.memorial=o.dataset.on==="1",Pi(e),r())})}),t.appendChild(i),n.appendChild(t)}async function Jd(n,e,t,i){const s=Mw(e,t),r=ww(t);await Ew(n,s,r,i),i||Ac(n)}async function Rc(n,e,t,i=!1){const s=gr(e),r=Ky(s,Ry(7),[],{persist:!1,sandbox:i}),a=new Ud(n);_a("beach"),await a.prepare(Zd,()=>{}),t==="vfx"&&Wy(r),a.mount(r),a.setZoomRange(8,72),s.id==="omaha"?(a.setZoomRange(12,100),a.look(t==="vfx"?26:t==="zoom"?54:96,t==="vfx"?36:39,t==="vfx"?20:26)):t==="battle"||t==="zoom"?a.look(t==="zoom"?36:22,14,8):t==="table"?a.look(36,16,12):a.look(22,14,8),a.aim(Math.PI);const o=document.createElement("div");o.className="hud",o.classList.add("match-layer"),o.innerHTML='<div class="strip"><span id="sup">SUPPLY</span><span id="fuel">FUEL</span><span id="man">MANPOWER</span><span id="posture" class="posture"></span></div><button type="button" class="corner wide" id="arcs">ARCS</button>',n.appendChild(o);const l=document.createElement("button");l.type="button",l.className="pause-btn",l.setAttribute("aria-label","Pause"),l.textContent="❚❚",n.appendChild(l);const c=document.createElement("section");c.className="pause-menu",c.hidden=!0,c.innerHTML='<h2>Paused</h2><p class="controls-help">Tap a troop to select it. Tap empty ground to deselect. Double-tap the ground to move. Hold still for the command wheel, then slide to an order. Double-tap and drag to box-select. One finger pans the map. Pinch zooms.</p><button type="button" data-act="resume">Resume</button><button type="button" data-act="options">Options</button><button type="button" data-act="restart">Restart Mission</button><button type="button" data-act="quit">Quit to Main Menu</button>',n.appendChild(c);const h=document.createElement("div");h.className="radio match-layer",h.innerHTML="<b>INTEL</b><p>The draws are the exits. Do not sit on the shingle.</p>",n.appendChild(h);const u=document.createElement("button");u.type="button",u.className="corner wide",u.id="talk",u.textContent="TALK",u.hidden=!0,o.appendChild(u);const d=document.createElement("div");d.className="talk match-layer",d.hidden=!0,d.innerHTML='<b>ADVISOR</b><p id="talk-line">Ask for a sitrep, the next objective, the German guns, or which request to approve.</p><input id="talk-text" placeholder="Type to the officer"><div class="row"><button type="button" id="talk-mic">MIC</button><button type="button" id="talk-send">Ask</button></div><p class="talk-note"></p>',n.appendChild(d);const f=document.createElement("div");f.className="glance",f.hidden=!0,f.innerHTML='<button type="button" id="to-staff">STAFF</button><button type="button" id="to-table">TABLE</button>',o.insertBefore(f,o.querySelector("#arcs"));const m=document.createElement("button");m.type="button",m.className="staff-line match-layer",m.hidden=!0,n.appendChild(m);const y=document.createElement("div");y.className="legend match-layer",n.appendChild(y);const g=document.createElement("div");g.className="feed match-layer",n.appendChild(g);const p=document.createElement("div");p.className="reqs match-layer",n.appendChild(p);const _=document.createElement("div");_.className="req-q match-layer",_.textContent="Requests 0",n.appendChild(_);const w=document.createElement("canvas");w.className="minimap match-layer",w.width=156,w.height=104,n.appendChild(w);const M=ei(s);w.addEventListener("click",I=>{const O=w.getBoundingClientRect(),k=(I.clientX-O.left)/O.width*M.w,j=(I.clientY-O.top)/O.height*M.h;let ie=null;for(const Y of r.events){const V=Y.x/M.w*O.width,ae=Y.y/M.h*O.height,U=Math.hypot(V-(I.clientX-O.left),ae-(I.clientY-O.top));U<14&&(!ie||U<ie.d)&&(ie={x:Y.x,y:Y.y,d:U})}a.glideTo(ie?ie.x:k,ie?ie.y:j)});const R=document.createElement("button");R.type="button",R.className="mic match-layer",R.textContent="MIC",R.addEventListener("click",()=>gn(h,"Intel","Tap to select. Tap empty ground to deselect. Double-tap to move. Hold for the command wheel. Drag to pan. Pinch to zoom.")),n.appendChild(R);const A=document.createElement("p");A.className="hold-hint",A.hidden=!0,A.textContent="Zoom in to take command",n.appendChild(A);const v=document.createElement("div");v.className="radial match-layer",v.hidden=t!=="radial";const x=document.createElement("div");x.className="fan match-layer",x.hidden=t!=="mildec";const C=["dummy","concealment","emcon","hold"];x.innerHTML=C.map(I=>{const O=Il(I);return`<button type="button" class="mcard" data-card="${I}"><b>${O.stamp}</b><h3>${O.name}</h3><p>${Dl(O,s.era==="gwot"?"gwot":s.era)}</p></button>`}).join(""),t==="mildec"&&x.querySelector(".mcard")?.classList.add("on"),n.appendChild(v),n.appendChild(x);const S=document.createElement("div");S.className="buildbar match-layer",n.appendChild(S);const T=document.createElement("div");T.className="objectives match-layer",n.appendChild(T);for(const I of bs){const O=document.createElement("button");O.type="button",O.className="tap",O.dataset.build=I.id,O.textContent=I.name,_r(O,()=>{pn();const k=vu(r,I.id);D("Build",k??`${I.name} is inbound.`,k?"clarify":"moving")}),S.appendChild(O)}const P=()=>{const I=r.selected.filter(O=>r.units.some(k=>k.id===O&&k.alive&&k.owner===r.human));return r.selected=I,I.length?I:r.units.filter(O=>O.owner===r.human&&O.alive).map(O=>O.id)},D=(I,O,k)=>{gn(h,I,O),Tr({who:I,text:O,clip:k,pitch:.94,rate:1})},L=()=>{v.hidden=!0,x.hidden=!0},G=(I,O)=>{const k=document.createElement("button");k.type="button",k.className="tap",k.dataset.order=I.toLowerCase(),k.textContent=I,_r(k,()=>{O(),I!=="Cards"&&L()}),v.appendChild(k)};G("Move",()=>{D("Orders","Double-tap the ground. They will move.","moving")}),G("Wedge",()=>{const I=mu(r,P());D("Orders",I??"Wedge. Keep the intervals.",I?"clarify":"moving")}),G("Halt",()=>{Da(r,P()),D("Orders","Holding.","holding")}),G("Cards",()=>{x.hidden=!1,D("Orders","Cards are up.")}),x.querySelectorAll("button").forEach(I=>{I.addEventListener("click",()=>{const O=I.dataset.card??"",k=SM(r,O),j=Il(O);x.querySelectorAll(".mcard").forEach(ie=>ie.classList.remove("on")),I.classList.add("on"),gn(h,"Intel",k??(j?Dl(j,s.era==="gwot"?"gwot":s.era):"Card played.")),k||window.setTimeout(()=>{x.hidden=!0},900)})});const q=o.querySelector("#arcs");q.addEventListener("click",()=>{r.arcsOn=!r.arcsOn,q.classList.toggle("on",r.arcsOn)});const H=I=>{const O=I.trim();if(!O)return;const k=xw(r,O,vn().advisor,!0),j=d.querySelector("#talk-line");j&&(j.textContent=k),gn(h,"ADVISOR",k),a.roomVisible()?(a.setAdvisorTalk(!0),Xc(k,()=>a.setAdvisorTalk(!1))):(a.setAdvisorTalk(!1),Tr({who:"Advisor",text:k,pitch:.84,rate:.94}))},se=I=>{const O=X_(I);if(!O)return;a.look(a.zoomCeiling()),a.setGlance(1),d.hidden=!1;const k=d.querySelector("b");k&&(k.textContent=O.title);const j=d.querySelector("#talk-line");j&&(j.textContent=O.blurb)},X=()=>se("advisor");u.addEventListener("click",()=>X()),f.querySelector("#to-staff")?.addEventListener("click",()=>{a.setGlance(1)}),f.querySelector("#to-table")?.addEventListener("click",()=>{a.setGlance(0),d.hidden=!0}),m.addEventListener("click",()=>{const I=m.dataset.id;I&&se(I)}),d.querySelector("#talk-send")?.addEventListener("click",()=>{const I=d.querySelector("#talk-text");H(I.value),I.value=""}),d.querySelector("#talk-mic")?.addEventListener("click",()=>{const I=window,O=I.SpeechRecognition??I.webkitSpeechRecognition,k=d.querySelector(".talk-note");if(!O){k&&(k.textContent="No microphone on this browser. Type instead.");return}const j=new O;j.lang="en-US",j.onresult=ie=>{const Y=ie.results[0]?.[0]?.transcript??"",V=d.querySelector("#talk-text");V.value=Y,H(Y)},j.start()});const F=()=>{o.dataset.selected=r.selected.join(",")},$=(I,O)=>{let k=null;for(const j of r.units){if(!j.alive||j.owner!==r.human)continue;const ie=a.screenOf(j.x,j.y);if(!ie)continue;const Y=Math.hypot(ie.x-I,ie.y-O);(!k||Y<k.d)&&(k={id:j.id,name:j.callsign||j.name,d:Y})}return k&&k.d<=56?k:null};if(t){const I=window;I.__af={look:(O,k,j)=>a.look(O,k,j),emblem:()=>a.emblemRead(r),screen:(O,k)=>a.screenOf(O,k),units:()=>r.units.filter(O=>O.alive&&O.owner===r.human).map(O=>({id:O.id,x:O.x,y:O.y,piece:O.piece})),cam:()=>a.cameraState()}}let ne=null,le=[],J=0,he=0;const de=document.createElement("div");de.className="cmd-layer match-layer",de.hidden=!0,n.appendChild(de);const we=I=>{const O='viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"',k={move:'<path d="M12 2l4 5h-3v15h-2V7H8z" fill="currentColor"/>',attack:'<circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2"/>',hold:'<rect x="6" y="6" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"/>',cover:'<path d="M4 16l8-10 8 10z" fill="none" stroke="currentColor" stroke-width="2"/>',rally:'<path d="M12 4v16M6 10l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2"/>',wedge:'<path d="M4 18l8-12 8 12z" fill="currentColor"/>',back:'<path d="M12 22l-4-5h3V4h2v13h3z" fill="currentColor"/>',smoke:'<circle cx="9" cy="14" r="4" fill="currentColor"/><circle cx="14" cy="12" r="4" fill="currentColor"/>',boat:'<path d="M3 15l9-8 9 8v2H3z" fill="currentColor"/>'};return`<svg ${O}>${k[I]??k.move}</svg>`},fe=()=>r.units.filter(I=>r.selected.includes(I.id)&&I.alive&&I.owner===r.human),Le=(I,O,k)=>{const j=[];return I&&j.push(`${I} supply`),O&&j.push(`${O} men`),k&&j.push(`${k} fuel`),j.join(" · ")||"Ready"},nt=()=>{const O=fe().filter(V=>V.smokes>0),k=O.reduce((V,ae)=>Math.max(V,ae.smokeAt-r.time),0),j=Math.max(0,r.rallyAt-r.time),ie=r.players[r.human].supply<25,Y=[{id:"move",label:"Move",note:"Tap ground",glyph:"move",off:!1,run:()=>{ne="move",D("Orders","Tap the ground.","moving")}},{id:"attack",label:"Attack",note:"Tap ground",glyph:"attack",off:!1,run:()=>{ne="attack",D("Orders","Tap the ground. Attack-move.","moving")}},{id:"hold",label:"Hold fire",note:"Cease fire",glyph:"hold",off:!1,run:()=>{_M(r,r.selected),D("Orders","Holding fire.","holding")}},{id:"cover",label:"Cover",note:"Nearest cover",glyph:"cover",off:!1,run:()=>{const V=wM(r,r.selected);D("Orders",V??"Taking cover.",V?"clarify":"moving")}},{id:"rally",label:"Rally",note:j>0?`${Math.ceil(j)}s`:"25 supply",glyph:"rally",off:j>0||ie,run:()=>{const V=bM(r,r.selected);D("Orders",V??"Rally. On me.",V?"clarify":"roger")}},{id:"wedge",label:"Wedge",note:"Form up",glyph:"wedge",off:!1,run:()=>{const V=mu(r,r.selected);D("Orders",V??"Wedge. Keep the intervals.",V?"clarify":"moving")}},{id:"back",label:"Fall back",note:"Break contact",glyph:"back",off:!1,run:()=>{const V=Gd(r,r.selected);D("Orders",V??"Falling back.",V?"clarify":"moving")}}];return O.length&&Y.push({id:"smoke",label:"Smoke",note:k>0?`${Math.ceil(k)}s`:`${O.reduce((V,ae)=>V+ae.smokes,0)} left`,glyph:"smoke",off:k>0,run:()=>{let V=0;for(const ae of O)ae.smokes>0&&r.time>=ae.smokeAt&&(Xa(r,ae,"Smoke out."),V+=1);D("Orders",V?"Smoke out.":"Smoke is not ready.",V?"break":"clarify")}}),Y.slice(0,8)},Pe=()=>{const I=r.players[r.human],O=r.waves.length>0;return bs.slice(0,8).map(k=>{const j=Vd(r,k),ie=I.supply<k.supply||I.manpower<k.man||I.fuel<k.fuel,Y=r.waves.find(U=>U.build===k.id),V=j.locked||ie||O&&!Y,ae=Y?`${Math.ceil(Y.left)}s`:j.reason||(ie?"Short":Le(k.supply,k.man,k.fuel));return{id:k.id,label:k.name,note:ae,glyph:k.piece==="lcvp"||k.symbol==="boat"?"boat":k.symbol==="armor"?"wedge":"move",off:V,run:()=>{const U=vu(r,k.id);D("Build",U??`${k.name} is inbound.`,U?"clarify":"moving")}}})},Ye=()=>{de.hidden=!0,de.classList.remove("stay"),le=[],o.dataset.wheel=""},Ze=I=>{de.querySelectorAll(".cmd-wedge").forEach((O,k)=>{O.classList.toggle("hot",I===k&&!O.disabled)})},ze=(I,O)=>{const k=I-J,j=O-he;if(Math.hypot(k,j)<48)return null;const ie=le.length;if(!ie)return null;let Y=Math.atan2(j,k)+Math.PI/2;return Y<0&&(Y+=Math.PI*2),Math.floor(Y/(Math.PI*2)*ie)%ie},gt=I=>{const O=le[I];if(!O||O.off)return;de.querySelectorAll(".cmd-wedge")[I]?.classList.add("pop"),Zs(),O.run(),window.setTimeout(Ye,160)},_t=(I,O)=>{le=fe().length?nt():Pe();const k=le.length,j=132,ie=document.createElement("div");ie.style.cssText="position:fixed;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",document.body.appendChild(ie);const Y=getComputedStyle(ie),V=U=>parseFloat(Y.getPropertyValue(`padding-${U}`))||0;ie.remove(),J=Math.min(window.innerWidth-j-8-V("right"),Math.max(j+8+V("left"),I)),he=Math.min(window.innerHeight-j-8-V("bottom"),Math.max(j+8+V("top"),O));const ae=360/k;de.innerHTML=`<button type="button" class="cmd-dismiss" aria-label="Close"></button><div class="cmd-wheel" style="left:${J}px;top:${he}px">${le.map((U,te)=>`<button type="button" class="cmd-wedge" data-order="${U.id}" style="--a:${(te+.5)*ae}deg" ${U.off?"disabled":""}>${we(U.glyph)}<b>${U.label}</b><small>${U.note}</small></button>`).join("")}<div class="cmd-core"></div></div>`,de.hidden=!1,de.classList.remove("stay"),o.dataset.wheel=fe().length?"orders":"build",Zs(),de.querySelector(".cmd-dismiss")?.addEventListener("click",()=>Ye()),de.querySelectorAll(".cmd-wedge").forEach((U,te)=>{U.addEventListener("click",()=>gt(te))})};a.attachInput({staff:I=>se(I),tap:(I,O,k,j)=>{if(pn(),!de.hidden)return;const ie=$(k,j);if(ie){ne=null,r.selected=[ie.id],F(),D(ie.name,"Selected.","roger");return}if(ne==="move"){No(r);const Y=gu(r,r.selected,I,O);a.markMove(I,O),o.dataset.marker=`${I.toFixed(1)},${O.toFixed(1)}`,D("Blue",Y??"Moving.",Y?"clarify":"moving"),ne=null;return}if(ne==="attack"){No(r);const Y=yM(r,r.selected,I,O);a.markMove(I,O),D("Blue",Y??"Attack-move.",Y?"clarify":"moving"),ne=null;return}if(r.aim!=null){gs(r,r.aim,"approve",I,O),D("Orders","Target marked.","roger");return}r.selected.length&&(r.selected=[],F(),Zs())},wheelMove:(I,O)=>Ze(ze(I,O)),wheelUp:(I,O)=>{const k=ze(I,O);if(k==null||le[k]?.off){de.classList.add("stay");return}gt(k)},doubleTap:(I,O)=>{if(pn(),!r.selected.length){D("Orders","No one selected.","clarify");return}No(r);const k=gu(r,r.selected,I,O);a.markMove(I,O),o.dataset.marker=`${I.toFixed(1)},${O.toFixed(1)}`,D("Blue",k??"Moving.",k?"clarify":"moving")},hold:(I,O,k,j)=>_t(k,j),box:(I,O,k,j)=>{const ie=Math.min(I,k),Y=Math.max(I,k),V=Math.min(O,j),ae=Math.max(O,j),U=[];for(const te of r.units){if(!te.alive||te.owner!==r.human)continue;const ee=a.screenOf(te.x,te.y);ee&&ee.x>=ie&&ee.x<=Y&&ee.y>=V&&ee.y<=ae&&U.push(te.id)}r.selected=U,F(),D("Orders",U.length?`${U.length} selected.`:"None in the box.",U.length?"roger":"clarify")}});let Oe=performance.now(),Ue=!1,ot=!1,ke=!1;const je=()=>{if(ot||t)return null;ot=!0;const I=new Map;for(const V of r.units){if(V.owner!==r.human)continue;const ae=I.get(V.piece)??{piece:V.piece,label:Xd(V.piece),fielded:0,lost:0,saved:0};ae.fielded+=1,V.alive?ae.saved+=1:ae.lost+=1,I.set(V.piece,ae)}const O=r.objectives.filter(V=>V.done).length,k=r.units.filter(V=>V.owner===r.human&&!V.alive).length,j=r.units.filter(V=>V.owner===r.human&&V.alive).length,ie=r.units.filter(V=>V.owner!==r.human&&!V.alive).length,Y=qd({outcome:r.outcome,objectives:O,saved:j,enemies:ie});return CM({outcome:r.outcome,seconds:r.time,objectives:O,lost:k,saved:j,enemies:ie,op:s.id,title:s.title,era:s.era,theater:s.theater,units:[...I.values()]}),r.outcome==="play"?null:{total:Y,lines:[{label:r.outcome==="win"?"Victory":"Defeat",xp:r.outcome==="win"?80:40},{label:"Objectives",xp:O*20},{label:"Units saved",xp:j},{label:"Enemy positions",xp:ie*5}]}};let lt=!0,Mt=performance.now()+8e3,z=!1,vt=!1,Ke=0;const ct=()=>{lt=!1,window.removeEventListener("keydown",Ne),window.removeEventListener("popstate",N),bf(),a.dispose(),n.querySelectorAll(".match-layer").forEach(I=>I.remove()),l.remove(),c.remove(),n.querySelector(".pause-confirm")?.remove(),n.querySelector(".sheet.overlay")?.remove()},pe=()=>{ke||(ke=!0,c.hidden=!1,Mf())},dt=()=>{ke=!1,c.hidden=!0,n.querySelector(".pause-confirm")?.remove(),wf()},Ae=()=>{if(n.querySelector(".pause-confirm"))return;const I=document.createElement("section");I.className="pause-confirm",I.innerHTML='<p>Leave this mission and return to the main menu?</p><div class="row"><button type="button" data-stay="1">Stay</button><button type="button" data-leave="1">Quit</button></div>',I.querySelector("[data-stay]")?.addEventListener("click",()=>I.remove()),I.querySelector("[data-leave]")?.addEventListener("click",()=>{je(),ct(),Ac(n,!0),_a("room")}),n.appendChild(I)};l.addEventListener("click",()=>{ke?dt():pe()}),c.querySelector("[data-act=resume]")?.addEventListener("click",()=>dt()),c.querySelector("[data-act=options]")?.addEventListener("click",()=>Kd(n)),c.querySelector("[data-act=restart]")?.addEventListener("click",()=>{const I=s.id,O=r.sandbox;ct(),Rc(n,I,t,O)}),c.querySelector("[data-act=quit]")?.addEventListener("click",()=>Ae());const Ne=I=>{if(I.key!=="Escape")return;const O=n.querySelector(".pause-confirm");if(O){O.remove();return}const k=n.querySelector(".sheet.overlay");if(k){k.remove();return}ke?dt():pe()},N=()=>{history.pushState({af:"match"},""),ke?Ae():pe()};window.addEventListener("keydown",Ne),window.addEventListener("popstate",N),history.pushState({af:"match"},"");const b=I=>{if(!lt)return;const O=Math.min(.05,(I-Oe)/1e3);if(Oe=I,o.dataset.paused=ke?"1":"0",o.dataset.time=r.time.toFixed(2),ke){a.sync(r,0),requestAnimationFrame(b);return}Qy(r,O);const k=vn();r.policy={...k.requests},ff(a.focusPoint.x,a.focusPoint.z,a.distance),cf(a.distance,a.zoomCeiling()),mf(r.shots);const j=Ui(r),ie=j?hf():0;if(vt&&ie<.05&&window.speechSynthesis?.cancel(),vt=ie>.08,!z&&ie>.12&&I>Mt&&(Mt=I+18e3+Math.random()*12e3,Math.random()<.42)){const re=$_(r);if(re){z=!0,k.subtitles&&(m.hidden=!1,m.dataset.id=re.id,m.textContent=`${re.who}: ${re.text}`);const ue=++Ke,Re=()=>{ue===Ke&&(z=!1,m.hidden=!0)};window.setTimeout(Re,8e3),Xc(re.text,Re,ie*k.voice*k.master,!1)}}if(j&&k.subtitles)for(const re of r.radio)gn(h,re.who,re.text),Tr(re);else if(j)for(const re of r.radio)Tr(re);r.radio=[],o.dataset.hold=r.releaseAt===0?"frozen":j?"live":"waiting",o.dataset.beached=String(r.units.filter(re=>re.piece==="lcvp"&&re.y>=14.6).length),o.dataset.shots=String(r.shotsFired),o.dataset.voices=String(r.voiceLines),A.hidden=r.releaseAt!==0||r.time<6,Ow(w,r,M),Iw(y,s.era,r.sky.night),Dw(g,r,re=>{a.glideTo(re.x,re.y),D("Intel",re.text)}),Uw(T,r,re=>{a.glideTo(re.x,re.y),D("Objective",re.text)}),Fw(S,r),kw(p,_,r,h,a),a.sync(r,O);const Y=r.players[0],V=o.querySelector("#sup"),ae=o.querySelector("#fuel"),U=o.querySelector("#man");V&&(V.textContent=`SUPPLY ${Math.round(Y.supply)}`),ae&&(ae.textContent=`FUEL ${Math.round(Y.fuel)}`),U&&(U.textContent=`MANPOWER ${Math.round(Y.manpower)}`);const te=r.pendingAdvice.shift();j&&te&&!qa(te.speaker)&&!La(te.text)&&gn(h,te.speaker,te.text);const ee=o.querySelector("#posture");ee&&Nw(ee,r);const me=a.roomVisible();if(u.hidden=!me,f.hidden=!me,me||(d.hidden=!0,a.setAdvisorTalk(!1)),!Ue&&r.outcome!=="play"&&!t){Ue=!0;const re=je();gn(h,"Net",r.outcome==="win"?"The crest is yours.":"The companies are gone.");const ue=()=>{r.outcome==="loss"&&vn().memorial&&(a.dispose(),o.remove(),h.remove(),R.remove(),v.remove(),x.remove(),Jd(n,s.id,s.era==="modern"?"modern":s.era,!1))};re?kM(n,re.lines,re.total,ue):ue()}requestAnimationFrame(b)};requestAnimationFrame(b)}function _r(n,e){let t=0,i=0,s=!1,r=0;const a=()=>{const o=performance.now();o-r<350||(r=o,e())};n.addEventListener("pointerdown",o=>{s=!0,t=o.clientX,i=o.clientY,n.classList.add("is-down"),o.stopPropagation()}),n.addEventListener("pointerup",o=>{n.classList.remove("is-down"),s&&(s=!1,!(Math.hypot(o.clientX-t,o.clientY-i)>18)&&(o.preventDefault(),o.stopPropagation(),a()))}),n.addEventListener("pointercancel",()=>{s=!1,n.classList.remove("is-down")}),n.addEventListener("click",o=>{o.preventDefault(),o.stopPropagation(),a()})}function gn(n,e,t){qa(e)||La(t)||(n.innerHTML=`<b>${e}</b><p>${t}</p>`,n.classList.add("on"))}function Nw(n,e){const t=e.units.find(o=>o.alive&&o.owner===e.human&&(o.kind==="rifle"||o.kind==="mg"||o.kind==="sof"||o.kind==="engineer"));if(!t){n.textContent="";return}const i=_c(e,t.x,t.y),s=i.cover>=.6?3:i.cover>=.4?2:i.cover>=.2?1:0,r='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="#c8b89a" d="M8 1.2 13.2 3.2v4.4c0 3.2-3.4 5.8-5.2 6.6-1.8-.8-5.2-3.4-5.2-6.6V3.2Z"/></svg>',a='<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path fill="none" stroke="#c8b89a" stroke-width="1.4" d="M1.5 8s2.4-4 6.5-4 6.5 4 6.5 4-2.4 4-6.5 4S1.5 8 1.5 8Z"/><path stroke="#c8b89a" stroke-width="1.4" d="M3 13 13 3"/></svg>';n.innerHTML=`${r.repeat(s)}${i.conceal>=.25?a:""}${s===0&&i.conceal<.25?"OPEN":""}`}function Iw(n,e,t){n.innerHTML=Fy(e,t).map(i=>`<span><i style="background:${i.color}"></i>${i.text}</span>`).join("")}function Dw(n,e,t){const i=e.events.slice(-3).reverse(),s=i.map(r=>r.id).join(",");if(n.dataset.key!==s){n.dataset.key=s,n.innerHTML="";for(const r of i){const a=document.createElement("button");a.type="button",a.className="tap",a.dataset.ping=String(r.id),a.textContent=r.text,_r(a,()=>t(r)),n.appendChild(a)}}}function Uw(n,e,t){const i=e.objectives.map(s=>`${s.id}:${s.done?1:0}`).join(",");if(n.dataset.key!==i){n.dataset.key=i,n.innerHTML="";for(const s of e.objectives){const r=document.createElement("button");r.type="button",r.className="tap obj-btn",r.dataset.obj=s.id,r.textContent=s.done?`Done. ${s.text}`:s.text,_r(r,()=>t(s)),n.appendChild(r)}}}function Fw(n,e){n.querySelectorAll("[data-build]").forEach(t=>{const i=bs.find(a=>a.id===t.dataset.build);if(!i)return;const s=Vd(e,i);t.classList.toggle("is-locked",s.locked&&s.timer==null);const r=s.timer!=null?` ${s.timer}s`:"";t.textContent=`${i.name}${r}`})}function kw(n,e,t,i,s){e.textContent=`Requests ${t.requests.length}`;const r=t.requests.map(a=>a.id).join(",");if(n.dataset.key===r){n.querySelectorAll(".req").forEach((a,o)=>{const l=a.querySelector("i"),c=t.requests[o];l&&c&&(l.style.transform=`scaleX(${Math.max(0,c.left/28)})`)});return}n.dataset.key=r,n.innerHTML="";for(const a of t.requests){const o=document.createElement("article");o.className="req",o.innerHTML=`<b>${a.who}</b><p>${a.text}</p><i></i><div class="req-acts"></div>`;const l=o.querySelector(".req-acts"),c=(h,u,d)=>{const f=document.createElement("button");f.type="button",f.className="tap",f.dataset.act=u,f.textContent=h,_r(f,()=>{pn(),d(),n.dataset.key=""}),l.appendChild(f)};c("Approve","approve",()=>{gs(t,a.id,"approve"),gn(i,a.who,"Approved.")}),c("Deny","deny",()=>{gs(t,a.id,"deny"),gn(i,a.who,"Negative. Hold what you have.")}),c("Hold","hold",()=>{gs(t,a.id,"hold"),gn(i,a.who,"Hold.")}),c("Pick target","redirect",()=>{gs(t,a.id,"redirect"),gn(i,a.who,"Mark the target.")}),c("Look","look",()=>{s.glideTo(a.x,a.y),gn(i,a.who,"Looking.")}),n.appendChild(o)}}function Ow(n,e,t){const i=n.getContext("2d");if(!i)return;const s=n.width,r=n.height;i.clearRect(0,0,s,r),i.fillStyle="#1a1612",i.fillRect(0,0,s,r);const a=l=>l/t.w*(s-8)+4,o=l=>l/t.h*(r-8)+4;for(let l=0;l<t.h;l++)for(let c=0;c<t.w;c++){const h=t.tiles[l*t.w+c];i.fillStyle=h===2?"#1a4d5c":h===3?"#c4b08a":h===7?"#8a8174":h===4?"#6e6a64":h===1?"#3e5234":"#5d6b48",i.fillRect(a(c),o(l),(s-8)/t.w+1,(r-8)/t.h+1)}for(const l of e.smokes)i.fillStyle=l.role==="marker"?l.color:"rgba(214,210,200,0.55)",i.globalAlpha=.55,i.beginPath(),i.arc(a(l.x),o(l.y),l.role==="marker"?4:6,0,Math.PI*2),i.fill(),i.globalAlpha=1;for(const l of e.ruins)i.fillStyle="#ff7a3a",i.fillRect(a(l.x)-2,o(l.y)-2,4,4);for(const l of e.units)!l.alive&&!(l.down>0)||(i.save(),i.translate(a(l.x),o(l.y)),i.fillStyle=l.alive?l.owner===0?"#8ec0f0":"#e08078":"#f4f1e4",i.beginPath(),l.alive?(i.moveTo(0,-3.5),i.lineTo(2.6,2.4),i.lineTo(-2.6,2.4),i.closePath(),i.fill()):(i.moveTo(-3,0),i.lineTo(3,0),i.lineWidth=1.5,i.strokeStyle="#f4f1e4",i.stroke()),i.restore());for(const l of e.events)i.strokeStyle=l.kind==="request"?"#e2b657":l.kind==="killed"?"#f4f1e4":l.kind==="destroyed"?"#ff7a3a":l.kind==="smoke"?"#d7d2c6":"#c4473a",i.lineWidth=1.25,i.strokeRect(a(l.x)-3,o(l.y)-3,6,6);for(const l of e.marks)i.fillStyle=l.color==="red"?"#c4473a":l.color==="violet"?"#7d4ea8":l.color==="yellow"?"#d2b84a":l.color==="green"?"#3e8f46":"#f4f1e4",i.beginPath(),i.arc(a(l.x),o(l.y),3.2,0,Math.PI*2),i.fill(),i.strokeStyle="rgba(255,255,255,0.7)",i.stroke();i.strokeStyle="#d4af5a",i.lineWidth=2,i.strokeRect(1,1,s-2,r-2)}const Fo=document.getElementById("app");if(Fo){const n=new URLSearchParams(location.search).get("shot");(async()=>{n&&n!=="boot"&&Nu(),(!n||n==="boot")&&await Pf(Fo),await Pw(Fo,n==="boot"?"menu":n)})()}
