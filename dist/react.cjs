"use strict";var Fe=Object.defineProperty;var uo=Object.getOwnPropertyDescriptor;var go=Object.getOwnPropertyNames;var vo=Object.prototype.hasOwnProperty;var ho=(c,t)=>{for(var o in t)Fe(c,o,{get:t[o],enumerable:!0})},yo=(c,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of go(t))!vo.call(c,i)&&i!==o&&Fe(c,i,{get:()=>t[i],enumerable:!(n=uo(t,i))||n.enumerable});return c};var xo=c=>yo(Fe({},"__esModule",{value:!0}),c);var So={};ho(So,{ManifoldCanvas:()=>Lo,NeuralCanvas:()=>mo,SimulationExplainer:()=>Ho});module.exports=xo(So);var X=require("react");var{cos:se,sin:ce,max:F,min:Q,hypot:we,random:W,floor:_e,abs:oo,exp:to,atan2:bo,round:Ge,PI:ro}=Math,Ce=ro*2,le=["manifold","dag","ensemble"],Mo=[[[30,67,110],[194,65,12],[132,126,114]],[[124,168,216],[232,114,70],[118,122,132]]],ko=[3,4,5,4,2],wo=[[.6,.42,1.08,.044,.115,.3],[.32,.66,.78,.052,-.095,2.1],[.76,.74,.72,.038,.088,3.7],[.22,.24,.62,.042,.102,5]],Co=[0,65,18,66,35,16675,19,67,67,19,4675,35,66,18,65,0],To="a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner",ao=(c,t,o)=>F(t,Q(o,c)),no=(c,t)=>`rgba(${c[0]},${c[1]},${c[2]},${t.toFixed(3)})`;function Ie(c,t){if(!c)return t;if(Array.isArray(c))return c.map(i=>ao(Ge(i),0,255));let o=c.trim().replace(/^#/,"");if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(o)){let i=parseInt(o.length===3?o.replace(/./g,"$&$&"):o,16);return[i>>16&255,i>>8&255,i&255]}let n=c.match(/\d+/g);return n&&n.length>2?[+n[0]&255,+n[1]&255,+n[2]&255]:t}function io(c,t={}){if(typeof document>"u")throw new Error("browser DOM required");let o=typeof c=="string"?document.querySelector(c):c;if(!o)throw new Error(`Target not found: ${c}`);let n=o instanceof HTMLCanvasElement,i=n?t.container||o.parentElement||document.body:o,y=n?o:document.createElement("canvas");n||(y.setAttribute("aria-hidden","true"),y.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",getComputedStyle(i).position==="static"&&(i.style.position="relative"),i.prepend(y));let m=y.getContext("2d"),d={protectSelectors:["h1","[data-manifold-protect]"],...t},x=()=>d.allowedModes&&d.allowedModes.length?d.allowedModes:le,f=d.mode&&x().includes(d.mode)?d.mode:x()[0];if(d.storageKey)try{let e=localStorage.getItem(d.storageKey);x().includes(e)&&(f=e)}catch{}let R=()=>typeof d.reducedMotion=="boolean"?d.reducedMotion:!!matchMedia?.("(prefers-reduced-motion: reduce)").matches,l=0,p=0,D=!0,h=!1,z=0,_=0,U=0,G=f==="manifold"?1:.35,q=-999,oe=-999,V=!1,ge=.72,de=.44,te=0,me=!1,ne=0,T=0,k=0,K=0,S=[],De=[];ko.forEach((e,s)=>{for(let u=0;u<e;u++){let b=.08+s*.21+(W()-.5)*.02,g=.16+(u+.5)/e*.68+(W()-.5)*.025;S.push([b,g,0,0,b,g,S.length<7?2.6:1.9,W()*.25,W()*Ce,s]),De.push([])}});let qe=[];for(let e=0;e<4;e++){let s=[],u=[];S.forEach((b,g)=>b[9]===e?s.push(g):b[9]===e+1&&u.push(g)),s.forEach(b=>u.slice().sort((g,N)=>oo(S[g][5]-S[b][5])-oo(S[N][5]-S[b][5])).slice(0,2).forEach(g=>qe.push([b,g])))}let ze=[];for(let e=1;e<=6;e++)ze.push([e,0],[e,e%6+1]);for(let e=7;e<18;e++)ze.push([e,1+(e-7)%6]);let po=Array.from({length:10},(e,s)=>[s,W(),.004+W()*.0022,s%3?0:1]),Ee=[],ve=new Float32Array(1479),Le=()=>i.getBoundingClientRect(),he=(e,s,u)=>{let b=te>.01?.96*te*to(-((e-ge)**2+(s-de)**2)/.056):0;for(let g of wo)b+=g[2]*to(-((e-g[0]-se(u*g[4]+g[5])*.062)**2+(s-g[1]-ce(u*g[4]*1.12+g[5])*.062)**2)/(2*g[3]));return b},He=(e,s,u,b)=>{m.strokeStyle=no(e,s),m.lineWidth=u,m.beginPath(),b(),m.stroke()},pe=(e,s,u,b,g,N)=>{N?He(b,g,N,()=>m.arc(e,s,u,0,Ce)):(m.fillStyle=no(b,g),m.beginPath(),m.arc(e,s,u,0,Ce),m.fill())},Pe=()=>{let e=Q(devicePixelRatio||1,2);l=i.clientWidth||y.clientWidth||0,p=i.clientHeight||y.clientHeight||0,l>0&&p>0&&(y.width=Ge(l*e),y.height=Ge(p*e),m.setTransform(e,0,0,e,0,0)),me=!1;let s=d.protectSelectors,u=s?(Array.isArray(s)?s.join(","):s).trim():"";if(!u||l<=0||p<=0)return;let b=Le(),g=1e9,N=1e9,Z=-1e9,ee=-1e9;try{i.querySelectorAll(u).forEach(Se=>{let Y=Se.getBoundingClientRect();Y.width>0&&Y.height>0&&(g=Q(g,Y.left-b.left),N=Q(N,Y.top-b.top),Z=F(Z,Y.right-b.left),ee=F(ee,Y.bottom-b.top))})}catch{}g<Z&&N<ee&&(ne=F(0,g),T=F(0,N),k=Q(l>760?l*(d.protectMaxWidthRatio??.62):l,Z),K=Q(p,ee),me=k>ne&&K>T)},Ke=(e,s)=>{Ee.push([e,s,4,F(l,p)*.46,.38]);for(let u of S){let b=we(u[0]*l-e,u[1]*p-s);if(b<240&&(u[7]=.9),f==="manifold"){let g=bo(u[1]*p-s,u[0]*l-e),N=F(0,1-b/300)*.0045;u[2]+=se(g)*N,u[3]+=ce(g)*N}}},$e=(e,s)=>{if(l<=0||p<=0)return;let u=d.interactive!==!1,b=ao(d.protectStrength??.44,0,1),g=F(1,d.protectPadding??28),N=(H,r)=>!me||b>.999||H<ne-g||H>k+g||r<T-g||r>K+g?1:b+(1-b)*Q(1,we(F(0,ne-H,H-k),F(0,T-r,r-K))/g);u&&V?(ge+=(q/l-ge)*.075,de+=(oe/p-de)*.075,te+=(1-te)*.065):te*=.96;let Z=d.theme||"auto",ee=document.documentElement,Se=ee.dataset.surface||ee.dataset.theme||"",Y=Mo[Z==="lab"||Z==="dark"||Z==="auto"&&(Se==="lab"||Se==="dark"||ee.classList.contains("dark")||document.body?.classList.contains("dark"))?1:0],fe=Ie(d.colors?.primary,Y[0]),Me=Ie(d.colors?.accent,Y[1]),fo=Ie(d.colors?.line,Y[2]);m.clearRect(0,0,l,p),G+=((f==="manifold"?1:.35)-G)*.06;let Xe=G*F(0,d.contourOpacity??1);if(Xe>.005){for(let C=0;C<=28;C++)for(let a=0;a<=50;a++)ve[C*51+a]=he(a/50,C/28,e);let H=f==="manifold"?[.24,.4,.57,.75,.95,1.16]:[.42,.78],r=l/50,w=p/28;H.forEach((C,a)=>{let v=a>=H.length-2,E=a>=H.length-4&&!v,I=v?Me:E?fe:fo,$=(v?.33:E?.25:.18)*Xe;if(!($<.012))for(let O=0;O<28;O++){let A=O*51,B=O*w,P=B+w;for(let L=0;L<50;L++){let j=ve[A+L],re=ve[A+L+1],ue=ve[A+52+L],J=ve[A+51+L],ae=Co[(j>=C?1:0)|(re>=C?2:0)|(ue>=C?4:0)|(J>=C?8:0)];if(!ae)continue;let ie=L*r,Ve=ie+r,Je=$*N((ie+Ve)*.5,(B+P)*.5);if(Je<.008)continue;let Qe=[[ie+(C-j)/(re-j||1e-5)*r,B],[Ve,B+(C-re)/(ue-re||1e-5)*w],[ie+(C-J)/(ue-J||1e-5)*r,P],[ie,B+(C-j)/(J-j||1e-5)*w]];He(I,Je,v?1.35:1.08,()=>{for(;ae;ae>>=8){let Ze=Qe[(ae>>4&15)-1],eo=Qe[(ae&15)-1];m.moveTo(Ze[0],Ze[1]),m.lineTo(eo[0],eo[1])}})}}})}let ke=R();if(f==="manifold")for(let H=0;H<14;H++){let r=S[H],w=De[H];if(ke)w.length||w.push([r[0]*l,r[1]*p]);else{let v=(he(r[0]+.01,r[1],e)-he(r[0]-.01,r[1],e))*50,E=(he(r[0],r[1]+.01,e)-he(r[0],r[1]-.01,e))*50;if(r[2]=r[2]*.915+(v*24e-5+se(e*.65+r[8])*3e-5)*s,r[3]=r[3]*.915+(E*24e-5+ce(e*.65+r[8])*3e-5)*s,r[0]+=r[2],r[1]+=r[3],(we(r[2],r[3])<1e-4||r[0]<.03||r[0]>.97||r[1]<.05||r[1]>.95)&&(W()<.022||r[0]<.01||r[0]>.99||r[1]<.02||r[1]>.98)){let I=W()*Ce;r[0]=.54+se(I)*(.3+W()*.14),r[1]=.48+ce(I)*(.3+W()*.12),r[2]=r[3]=0,w.length=0}w.push([r[0]*l,r[1]*p]),w.length>16&&w.shift(),r[7]*=.96}if(!w.length)continue;let C=H%3?fe:Me;for(let v=1;v<w.length;v++){let E=v/w.length;He(C,E*.38*N(w[v][0],w[v][1]),1+E*1.1,()=>{m.moveTo(w[v-1][0],w[v-1][1]),m.lineTo(w[v][0],w[v][1])})}let a=w[w.length-1];pe(a[0],a[1],2.35,C,.58*N(a[0],a[1]))}else{let H=l>860?.64:.5,r=.23/F(1.05,l/p*.62),w=a=>{let v=(a-1)/6*Ce+e*.045;return[H+se(v)*r,.45+ce(v)*.23]};S.forEach((a,v)=>{let E=a[4],I=a[5];if(f==="ensemble")if(!v)E=H,I=.45;else if(v<=6)[E,I]=w(v);else{let A=1+(v-7)%6,[B,P]=w(A),L=_e((v-7)/6)*ro-e*.09+A;E=B+se(L)*r*.38,I=P+ce(L)*.0874}let $=E+(ke?0:se(e*.72+a[8])*.0055),O=I+(ke?0:ce(e*.65+a[8])*.0065);if(u&&V){let A=q-a[0]*l,B=oe-a[1]*p,P=we(A,B);if(P<200&&P>1){let L=(1-P/200)*.024;$+=A/l*L,O+=B/p*L}}ke?(a[0]=$,a[1]=O):(a[2]=(a[2]+($-a[0])*.075)*.77,a[3]=(a[3]+(O-a[1])*.075)*.77,a[0]+=a[2],a[1]+=a[3],a[7]*=.95)});let C=f==="ensemble"?ze:qe;if(f==="ensemble"){let a=S[0][0]*l,v=S[0][1]*p;m.save(),m.setLineDash([4,5]),pe(a,v,we(S[1][0]*l-a,S[1][1]*p-v),fe,.16,1.1),m.restore()}for(let[a,v]of C){let E=S[a],I=S[v],$=E[0]*l,O=E[1]*p,A=I[0]*l,B=I[1]*p,P=($+A)*.5;He(fe,(.175+F(E[7],I[7])*.18)*N(P,(O+B)*.5),1.15,()=>{m.moveTo($,O),f==="dag"?m.bezierCurveTo(P,O,P,B,A,B):m.lineTo(A,B)})}if(!ke)for(let a of po){let v=C[a[0]%C.length];if((a[1]+=a[2]*s)>=1){a[1]=0,S[v[1]][7]=.85;let J=[];C.forEach((ae,ie)=>ae[0]===v[1]&&J.push(ie)),a[0]=J.length?J[_e(W()*J.length)]:_e(W()*C.length)}let E=C[a[0]%C.length],I=S[E[0]],$=S[E[1]],O=I[0]*l,A=I[1]*p,B=$[0]*l,P=$[1]*p,L=a[1],j=1-L,re=f==="dag"?j**3*O+3*j*L*((O+B)*.5)+L**3*B:O+(B-O)*L,ue=f==="dag"?j**3*A+3*j*j*L*A+3*j*L*L*P+L**3*P:A+(P-A)*L;pe(re,ue,2.45,a[3]?Me:fe,.72*N(re,ue))}S.forEach((a,v)=>{let E=a[0]*l,I=a[1]*p,$=N(E,I),O=!v||a[7]>.45?Me:fe;a[7]>.18&&pe(E,I,a[6]+2.5+(1-a[7])*4,O,a[7]*.28*$,1),pe(E,I,a[6],O,Q(.75,(.4+a[7]*.35)*$))})}for(let H=Ee.length-1;H>=0;H--){let r=Ee[H];r[2]+=3.8*s,r[4]*=.96,r[4]<.012||r[2]>r[3]?Ee.splice(H,1):pe(r[0],r[1],r[2],Me,r[4],1.2)}},ye=()=>{R()&&$e(U,0)},je=e=>{if(h)return;let s=F(0,d.speed??1);U+=(_?Q(.05,(e-_)*.001):.016)*s,_=e,D&&l>0&&p>0&&$e(U,s),z=R()?0:requestAnimationFrame(je)},We=()=>{h||(R()?(z&&cancelAnimationFrame(z),z=0,$e(U,0)):z||(_=0,z=requestAnimationFrame(je)))},xe=[],be=(e,s,u)=>{i.addEventListener(e,s,u),xe.push(()=>i.removeEventListener(e,s))};be("mousemove",e=>{if(d.interactive===!1)return;let s=Le();q=e.clientX-s.left,oe=e.clientY-s.top,V=!0},{passive:!0}),be("mouseleave",()=>V=!1),be("touchmove",e=>{if(d.interactive===!1||!e.touches[0])return;let s=Le();q=e.touches[0].clientX-s.left,oe=e.touches[0].clientY-s.top,V=!0},{passive:!0}),be("touchend",()=>V=!1,{passive:!0}),be("click",e=>{let s=d.ignoreClickSelector??To;if(d.interactive===!1||s&&e.target?.closest?.(s))return;let u=Le();Ke(e.clientX-u.left,e.clientY-u.top),ye()});let Ye=()=>{Pe(),ye()};if(typeof ResizeObserver<"u"){let e=new ResizeObserver(Ye);e.observe(i),xe.push(()=>e.disconnect())}if(typeof IntersectionObserver<"u"){let e=new IntersectionObserver(s=>D=s[0]?.isIntersecting??!0);e.observe(i),xe.push(()=>e.disconnect())}if(typeof MutationObserver<"u"){let e=new MutationObserver(ye);e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-surface","data-theme","class"]}),xe.push(()=>e.disconnect())}return Pe(),We(),{canvas:y,container:i,getMode:()=>f,setMode(e){if(x().includes(e)){if(f=e,d.storageKey)try{localStorage.setItem(d.storageKey,e)}catch{}e==="manifold"&&S.forEach((s,u)=>{s[2]=s[3]=0,De[u].length=0}),d.onModeChange?.(e),ye()}},setCoreOptions(e){let s=e.protectSelectors!==void 0||e.protectMaxWidthRatio!==void 0;d={...d,...e},x().includes(f)?e.mode&&x().includes(e.mode)&&e.mode!==f&&this.setMode(e.mode):this.setMode(x()[0]),s&&Pe(),We()},getTextShieldBounds:()=>me?{x1:ne,y1:T,x2:k,y2:K,pad:F(1,d.protectPadding??28)}:null,pulse(e,s){Ke(e??l*.62,s??p*.45),ye()},resize:Ye,destroy(){h||(h=!0,z&&cancelAnimationFrame(z),xe.forEach(e=>e()),n||y.remove())}}}var Ne={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(\u03B8)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page."},dag:{code:"02",label:"Multi-Agent DAG",meta:"Graph",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},ensemble:{code:"03",label:"6-Agent Ring",meta:"IEEE",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}},Ae="https://github.com/Barqawiz/neural-canvas",Be="neural-canvas \xB7 github.com/Barqawiz/neural-canvas \u2197";function Te(c,t="manifold"){let o;return c?Array.isArray(c)?o=le.filter(n=>c.includes(n)):o=le.filter(n=>c[n]!==!1):o=[...le],o.length||(o=[le.includes(t)?t:"manifold"]),o}function Re(c){return c==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(\u03B8)</text>
    </svg>`:c==="dag"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <path d="M 26 60 C 54 60, 54 28, 86 28" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 26 60 C 54 60, 54 60, 86 60" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 26 60 C 54 60, 54 92, 86 92" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 28 C 116 28, 116 44, 146 44" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 60 C 116 60, 116 44, 146 44" fill="none" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 60 C 116 60, 116 76, 146 76" fill="none" stroke="var(--mc-accent)" stroke-width="1.5" class="mc-flow" />
      <path d="M 86 92 C 116 92, 116 76, 146 76" fill="none" stroke="var(--mc-accent)" stroke-width="1.5" class="mc-flow" />
      <path d="M 146 44 C 170 44, 172 60, 194 60" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" class="mc-flow" />
      <path d="M 146 76 C 170 76, 172 60, 194 60" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" class="mc-flow" />
      <circle cx="26" cy="60" r="4.8" fill="var(--mc-primary)" />
      <circle cx="86" cy="28" r="4.2" fill="var(--mc-primary)" />
      <circle cx="86" cy="60" r="4.2" fill="var(--mc-primary)" />
      <circle cx="86" cy="92" r="4.2" fill="var(--mc-primary)" />
      <circle cx="146" cy="44" r="4.2" fill="var(--mc-accent)" />
      <circle cx="146" cy="76" r="4.2" fill="var(--mc-accent)" />
      <circle cx="194" cy="60" r="5.2" fill="var(--mc-accent)" />
      <text x="11" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Input</text>
      <text x="68" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Agents</text>
      <text x="133" y="114" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">Eval</text>
      <text x="180" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Out</text>
    </svg>`:`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
    <circle cx="110" cy="62" r="42" fill="none" stroke="var(--mc-line)" stroke-dasharray="4 4" stroke-width="1.3" />
    <line x1="110" y1="20" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="146" y1="41" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="146" y1="83" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="110" y1="104" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="74" y1="83" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <line x1="74" y1="41" x2="110" y2="62" stroke="var(--mc-primary)" stroke-width="1.5" class="mc-flow" />
    <circle cx="110" cy="20" r="4.3" fill="var(--mc-primary)" />
    <circle cx="146" cy="41" r="4.3" fill="var(--mc-primary)" />
    <circle cx="146" cy="83" r="4.3" fill="var(--mc-primary)" />
    <circle cx="110" cy="104" r="4.3" fill="var(--mc-primary)" />
    <circle cx="74" cy="83" r="4.3" fill="var(--mc-primary)" />
    <circle cx="74" cy="41" r="4.3" fill="var(--mc-primary)" />
    <circle cx="110" cy="62" r="6.2" fill="var(--mc-accent)" />
    <text x="156" y="66" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Hub</text>
  </svg>`}var so="neural-canvas-ui-styles";function Ue(){if(typeof document>"u"||document.getElementById(so))return;let c=document.createElement("style");c.id=so,c.textContent=`
:root {
  --mc-bg: var(--bg, #F4F2EC);
  --mc-card: var(--card, #FAF9F5);
  --mc-ink: var(--ink, #181715);
  --mc-soft: var(--ink-soft, #4F4D46);
  --mc-muted: var(--ink-muted, #7C786F);
  --mc-line: var(--line, #E0DDD4);
  --mc-line-strong: var(--line-strong, #C9C4B8);
  --mc-primary: var(--accent-primary, #1E436E);
  --mc-primary-soft: var(--accent-primary-soft, rgba(30, 67, 110, 0.09));
  --mc-accent: var(--accent-terra, #C2410C);
  --mc-glass: var(--sim-glass, rgba(250, 249, 245, 0.84));
  --mc-heading: var(--heading, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  --mc-body: var(--body, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif);
  --mc-mono: var(--mono, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace);
}
html[data-surface="lab"], html[data-theme="dark"], html.dark {
  --mc-bg: var(--bg, #121211);
  --mc-card: var(--card, #1A1A18);
  --mc-ink: var(--ink, #F2EFE9);
  --mc-soft: var(--ink-soft, #B5B0A6);
  --mc-muted: var(--ink-muted, #7D7970);
  --mc-line: var(--line, #2C2B28);
  --mc-line-strong: var(--line-strong, #3E3C37);
  --mc-primary: var(--accent-primary, #7CA8D8);
  --mc-primary-soft: var(--accent-primary-soft, rgba(124, 168, 216, 0.14));
  --mc-accent: var(--accent-terra, #E87246);
  --mc-glass: var(--sim-glass, rgba(26, 26, 24, 0.84));
}
.mc-tuner { position: absolute; top: 16px; right: 16px; z-index: 35; font-family: var(--mc-body); }
.mc-tuner[hidden] { display: none !important; }
.mc-trigger {
  display: inline-flex; align-items: center; gap: 5px; height: 28px; padding: 0 10px;
  border-radius: 999px; border: 1px solid var(--mc-line); background: var(--mc-glass);
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px);
  color: var(--mc-soft); font-family: var(--mc-mono); font-size: 10.5px; font-weight: 500;
  cursor: pointer; box-shadow: 0 4px 14px rgba(24, 23, 21, 0.05);
  transition: border-color 0.22s ease, color 0.22s ease, box-shadow 0.22s ease;
}
.mc-trigger:hover, .mc-tuner.open .mc-trigger, .mc-tuner.peeking .mc-trigger {
  border-color: var(--mc-primary); color: var(--mc-ink); box-shadow: 0 6px 18px rgba(30, 67, 110, 0.10);
}
.mc-gear { flex-shrink: 0; transition: transform 0.32s ease; }
.mc-tuner.open .mc-gear { transform: rotate(90deg); }
.mc-code { color: var(--mc-primary); font-weight: 500; }
.mc-slip {
  display: inline-block; max-width: 0; opacity: 0; overflow: hidden; white-space: nowrap;
  color: var(--mc-soft); transition: max-width 0.5s ease, opacity 0.32s ease;
}
.mc-tuner.open .mc-slip { display: none; }
.mc-tuner.peeking .mc-slip { max-width: 150px; opacity: 1; }
@media (hover: hover) {
  .mc-tuner:not(.open) .mc-trigger:hover .mc-slip { max-width: 150px; opacity: 1; }
}
.mc-popover {
  position: absolute; top: calc(100% + 7px); right: 0; width: 224px; padding: 6px;
  border-radius: 12px; background: var(--mc-card); border: 1px solid var(--mc-line-strong);
  box-shadow: 0 18px 42px rgba(20, 22, 28, 0.16); opacity: 0; visibility: hidden; pointer-events: none;
  transform: translateY(-6px) scale(0.96); transform-origin: top right;
  transition: opacity 0.2s ease, transform 0.22s ease, visibility 0s linear 0.2s;
}
.mc-tuner.open .mc-popover {
  opacity: 1; visibility: visible; pointer-events: auto; transform: translateY(0) scale(1);
  transition: opacity 0.2s ease, transform 0.22s ease, visibility 0s;
}
.mc-pop-head { font-family: var(--mc-mono); font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.07em; color: var(--mc-muted); padding: 5px 9px 6px; }
.mc-opt, .mc-howto-btn {
  width: 100%; border: none; background: transparent; color: var(--mc-ink); font-family: var(--mc-body);
  padding: 8px 9px; border-radius: 8px; display: flex; align-items: center; justify-content: space-between;
  gap: 8px; cursor: pointer; transition: background 0.16s ease; text-align: left;
}
.mc-opt:hover, .mc-howto-btn:hover { background: var(--mc-bg); }
.mc-opt.active { background: var(--mc-primary-soft); }
.mc-opt-left { display: inline-flex; align-items: center; gap: 7px; }
.mc-opt-left code { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-primary); }
.mc-opt-left strong { font-size: 13px; font-weight: 600; }
.mc-howto-btn .mc-opt-left code {
  display: inline-flex; align-items: center; justify-content: center;
  width: 16px; height: 16px; border-radius: 50%; background: var(--mc-primary-soft);
  color: var(--mc-accent); font-weight: 600;
}
.mc-opt-meta { font-family: var(--mc-mono); font-size: 10px; color: var(--mc-muted); }
.mc-div { height: 1px; background: var(--mc-line); margin: 5px 6px; }
.mc-backdrop {
  position: fixed; inset: 0; z-index: 9100; background: rgba(16, 16, 15, 0.52);
  backdrop-filter: blur(7px); -webkit-backdrop-filter: blur(7px);
  display: flex; align-items: center; justify-content: center; padding: 20px; font-family: var(--mc-body);
}
.mc-backdrop[hidden] { display: none !important; }
.mc-modal {
  width: 100%; max-width: 950px; max-height: 88vh; overflow-y: auto;
  background: var(--mc-card); color: var(--mc-ink); border: 1px solid var(--mc-line-strong);
  border-radius: 16px; box-shadow: 0 28px 72px rgba(0, 0, 0, 0.28); padding: 24px 26px 18px;
}
.mc-modal[data-cols="1"] { max-width: 440px; }
.mc-modal[data-cols="2"] { max-width: 680px; }
.mc-head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
  padding-bottom: 16px; margin-bottom: 18px; border-bottom: 1px solid var(--mc-line);
}
.mc-kicker {
  display: block; font-family: var(--mc-mono); font-size: 10.5px; text-transform: uppercase;
  letter-spacing: 0.08em; color: var(--mc-accent); margin-bottom: 3px;
}
.mc-head h3 { margin: 0; font-family: var(--mc-heading); font-size: 22px; font-weight: 600; letter-spacing: -0.02em; }
.mc-close {
  font-family: var(--mc-mono); font-size: 10.5px; padding: 5px 10px; border-radius: 7px;
  border: 1px solid var(--mc-line); background: var(--mc-bg); color: var(--mc-soft); cursor: pointer; flex-shrink: 0;
}
.mc-close-touch { display: none; }
@media (pointer: coarse), (max-width: 680px) {
  .mc-trigger { height: 30px; padding: 0 11px; }
  .mc-opt, .mc-howto-btn { padding: 10px 10px; }
  .mc-close { padding: 6px 11px; }
  .mc-close-esc { display: none; }
  .mc-close-touch { display: inline; }
  .mc-repo-link { font-size: 10.5px; }
}
.mc-close:hover { border-color: var(--mc-primary); color: var(--mc-ink); }
.mc-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; align-items: stretch; }
.mc-modal[data-cols="1"] .mc-grid { grid-template-columns: 1fr; }
.mc-modal[data-cols="2"] .mc-grid { grid-template-columns: repeat(2, 1fr); }
@media (max-width: 860px) {
  .mc-grid, .mc-modal[data-cols="2"] .mc-grid { grid-template-columns: 1fr; }
  .mc-modal { padding: 18px 16px 16px; }
}
.mc-card {
  background: var(--mc-bg); border: 1px solid var(--mc-line); border-radius: 12px; padding: 16px;
  display: flex; flex-direction: column; justify-content: space-between; gap: 14px;
}
.mc-card-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; }
.mc-card-top code { font-family: var(--mc-mono); font-size: 11px; color: var(--mc-primary); margin-right: 4px; }
.mc-card-top strong { font-family: var(--mc-heading); font-size: 16px; font-weight: 600; }
.mc-tag { font-family: var(--mc-mono); font-size: 10.5px; color: var(--mc-muted); }
.mc-svg {
  width: 100%; height: auto; display: block; background: var(--mc-card);
  border: 1px solid var(--mc-line); border-radius: 8px; padding: 6px; margin-bottom: 12px;
}
@keyframes mcDash { from { stroke-dashoffset: 28; } to { stroke-dashoffset: 0; } }
.mc-flow { stroke-dasharray: 4 3; animation: mcDash 1.6s linear infinite; }
.mc-card p { margin: 0; font-size: 13.5px; line-height: 1.54; color: var(--mc-soft); }
.mc-card p strong { color: var(--mc-ink); font-weight: 600; }
.mc-actions {
  display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;
  gap: 10px; padding-top: 10px; border-top: 1px solid var(--mc-line);
}
.mc-link { font-family: var(--mc-mono); font-size: 11.5px; color: var(--mc-primary); text-decoration: none; }
.mc-link:hover { text-decoration: underline; }
.mc-try {
  font-family: var(--mc-mono); font-size: 11px; font-weight: 500; padding: 4px 10px;
  border-radius: 999px; border: 1px solid var(--mc-line-strong); background: var(--mc-card);
  color: var(--mc-ink); cursor: pointer; margin-left: auto;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease;
}
.mc-try:hover { background: var(--mc-primary); border-color: var(--mc-primary); color: #FFFFFF; }
html[data-surface="lab"] .mc-try:hover, html[data-theme="dark"] .mc-try:hover, html.dark .mc-try:hover { color: #141413; }
.mc-foot {
  margin-top: 14px; padding-top: 11px; border-top: 1px solid var(--mc-line);
  display: flex; align-items: center; justify-content: flex-end;
}
.mc-repo-link {
  font-family: var(--mc-mono); font-size: 11px; color: var(--mc-muted);
  text-decoration: none; transition: color 0.18s ease;
}
.mc-repo-link:hover { color: var(--mc-soft); text-decoration: underline; }
`,document.head.appendChild(c)}function Oe(c,t){let o=Ne[c],n=t?.[c]||{};return{code:n.code??o.code,label:n.label??o.label,meta:n.meta??o.meta,tag:n.tag??o.tag,descriptionHtml:n.descriptionHtml??o.descriptionHtml,linkLabel:n.linkLabel??o.linkLabel,linkUrl:n.linkUrl===!1?void 0:n.linkUrl??o.linkUrl}}function co(c){Ue();let t={...c},o=()=>{if(t.mountTarget){let h=typeof t.mountTarget=="string"?c.host.querySelector(t.mountTarget)||document.querySelector(t.mountTarget):t.mountTarget;if(h)return h}return c.host},n=document.createElement("div");n.setAttribute("data-manifold-ignore","");let i=document.createElement("div");i.className="mc-backdrop",i.hidden=!0,document.body.appendChild(i);let y,m;function d(){n.classList.remove("open");let h=n.querySelector(".mc-trigger");h&&h.setAttribute("aria-expanded","false")}function x(){t.showHowTo&&(d(),i.hidden=!1,document.body.style.overflow="hidden",i.querySelector("[data-mc-close]")?.focus())}function f(){i.hidden||(i.hidden=!0,document.body.style.overflow="")}function R(){let h=o();getComputedStyle(h).position==="static"&&(h.style.position="relative"),n.parentNode!==h&&h.insertBefore(n,h.firstChild),n.className=t.tunerClassName?`mc-tuner ${t.tunerClassName}`:"mc-tuner",n.hidden=!t.showSettings;let z=t.getMode(),_=Oe(z,t.modeConfig),U=t.howToConfig||{},G=t.enabledModes.map(T=>{let k=Oe(T,t.modeConfig),K=T===z;return`<button type="button" role="menuitemradio" class="mc-opt${K?" active":""}" data-mc-mode="${T}" aria-checked="${K}">
          <span class="mc-opt-left"><code>${k.code}</code><strong>${k.label}</strong></span>
          <span class="mc-opt-meta">${k.meta}</span>
        </button>`}).join(""),q=t.showHowTo?`<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${U.menuLabel||"How It Works"}</strong></span>
           <span class="mc-opt-meta">${U.menuMeta||"Guide \u2192"}</span>
         </button>`:"";n.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
        <svg class="mc-gear" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="5.5" cy="4.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-accent)" stroke-width="1.4" />
          <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="10.5" cy="11.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-primary)" stroke-width="1.4" />
        </svg>
        <span class="mc-code">${_.code}</span>
        <span class="mc-slip">\xB7 ${_.label}</span>
      </button>
      <div class="mc-popover" role="menu" aria-label="Simulation settings">
        <div class="mc-pop-head">Simulation Mode</div>
        ${G}
        ${q}
      </div>`;let oe=n.querySelector(".mc-trigger");if(oe?.addEventListener("click",T=>{if(T.stopPropagation(),clearTimeout(y),clearTimeout(m),n.classList.remove("peeking"),t.enabledModes.length<=1&&!t.showHowTo)return;let k=!n.classList.contains("open");n.classList.toggle("open",k),oe.setAttribute("aria-expanded",String(k))}),n.querySelectorAll("[data-mc-mode]").forEach(T=>{T.addEventListener("click",k=>{k.stopPropagation();let K=T.dataset.mcMode;t.onSelectMode(K),d()})}),n.querySelector("[data-mc-open-howto]")?.addEventListener("click",T=>{T.stopPropagation(),x()}),!t.showHowTo){f(),i.innerHTML="";return}let V=U.title||"How the Hero Simulations Work",ge=U.kicker||"Data Science & Multi-Agent Concepts",de=U.repoUrl===!1?"":U.repoUrl||Ae,te=U.repoLabel||Be,me=t.enabledModes.map(T=>{let k=Oe(T,t.modeConfig),K=k.linkUrl&&k.linkLabel?`<a class="mc-link" href="${k.linkUrl}" target="_blank" rel="noopener">${k.linkLabel}</a>`:"";return`<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${k.code}</code> <strong>${k.label}</strong></span>
              <span class="mc-tag">${k.tag}</span>
            </div>
            ${Re(T)}
            <p>${k.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${K}
            <button type="button" class="mc-try" data-mc-try="${T}">Preview ${k.code} \u2192</button>
          </div>
        </article>`}).join(""),ne=de?`<div class="mc-foot">
           <a class="mc-repo-link" href="${de}" target="_blank" rel="noopener">${te}</a>
         </div>`:"";i.innerHTML=`<div class="mc-modal" data-cols="${t.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${V}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${ge}</span>
            <h3>${V}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide"><span class="mc-close-esc">ESC</span><span class="mc-close-touch">Close</span></button>
        </div>
        <div class="mc-grid">${me}</div>
        ${ne}
      </div>`,i.querySelector("[data-mc-close]")?.addEventListener("click",f),i.querySelectorAll("[data-mc-try]").forEach(T=>{T.addEventListener("click",()=>{let k=T.dataset.mcTry;f(),t.onSelectMode(k)})})}R(),t.showSettings&&t.peekOnLoad&&(y=setTimeout(()=>{n.classList.contains("open")||(n.classList.add("peeking"),m=setTimeout(()=>n.classList.remove("peeking"),2800))},950));let l=h=>{h.target===i&&f()},p=h=>{n.classList.contains("open")&&!n.contains(h.target)&&d()},D=h=>{h.key==="Escape"&&(i.hidden?n.classList.contains("open")&&d():(h.preventDefault(),f()))};return i.addEventListener("click",l),document.addEventListener("click",p),document.addEventListener("keydown",D),{sync(h){let z=Oe(h,t.modeConfig),_=n.querySelector(".mc-code"),U=n.querySelector(".mc-slip");_&&(_.textContent=z.code),U&&(U.textContent="\xB7 "+z.label),n.querySelectorAll("[data-mc-mode]").forEach(G=>{let q=G.dataset.mcMode===h;G.classList.toggle("active",q),G.setAttribute("aria-checked",String(q))})},update(h){t={...t,...h},R()},openHowTo:x,closeHowTo:f,destroy(){clearTimeout(y),clearTimeout(m),f(),i.removeEventListener("click",l),document.removeEventListener("click",p),document.removeEventListener("keydown",D),n.remove(),i.remove()}}}function lo(c,t={}){let o={showSettings:!0,showHowTo:!0,peekOnLoad:!0,...t},n=Te(o.modes,o.mode||"manifold"),i=!1;if(o.storageKey&&typeof window<"u")try{let x=window.localStorage.getItem(o.storageKey);i=!!(x&&n.includes(x))}catch{}let y=null,m=io(c,{...o,allowedModes:n,onModeChange:x=>{y?.sync(x),o.onModeChange?.(x)}}),d=typeof o.reducedMotion=="boolean"?o.reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return y=co({host:m.container,mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,getMode:()=>m.getMode(),onSelectMode:x=>m.setMode(x),enabledModes:n,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:o.peekOnLoad!==!1&&!i&&!d,modeConfig:o.modeConfig,howToConfig:o.howToConfig}),{canvas:m.canvas,container:m.container,getMode:()=>m.getMode(),getEnabledModes:()=>[...n],setMode(x){m.setMode(x)},setOptions(x){let f=x.mode!==void 0;o={...o,...x},n=Te(o.modes,f?o.mode:m.getMode());let{mode:R,...l}=o;m.setCoreOptions({...l,...f?{mode:x.mode}:{},allowedModes:n,onModeChange:p=>{y?.sync(p),o.onModeChange?.(p)}}),y?.update({mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,enabledModes:n,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:!1,modeConfig:o.modeConfig,howToConfig:o.howToConfig})},openHowTo:()=>y?.openHowTo(),closeHowTo:()=>y?.closeHowTo(),getTextShieldBounds:()=>m.getTextShieldBounds(),pulse:(x,f)=>m.pulse(x,f),resize:()=>m.resize(),destroy(){y?.destroy(),m.destroy()}}}var M=require("react/jsx-runtime");function Eo(c){let{mode:t,...o}=c;try{return JSON.stringify(o)}catch{return String(Date.now())}}function mo({className:c,style:t,children:o,onReady:n,...i}){let y=(0,X.useRef)(null),m=(0,X.useRef)(null),d=Eo(i),x=(0,X.useRef)(i.mode),f=(0,X.useRef)(d);return(0,X.useEffect)(()=>{if(!y.current)return;let R=lo(y.current,i);return m.current=R,x.current=i.mode,f.current=d,n?.(R),()=>{R.destroy(),m.current=null}},[]),(0,X.useEffect)(()=>{let R=m.current;if(!R)return;let l=i.mode!==x.current,p=d!==f.current;if(!(!l&&!p))if(x.current=i.mode,f.current=d,l)R.setOptions(i);else{let{mode:D,...h}=i;R.setOptions(h)}},[i.mode,d]),(0,M.jsx)("div",{ref:y,className:c,style:{position:"relative",overflow:"hidden",...t},children:(0,M.jsx)("div",{style:{position:"relative",zIndex:1},children:o})})}var Lo=mo;function Ho({open:c,onClose:t,onSelectMode:o,modes:n,modeConfig:i,howToConfig:y}){if((0,X.useEffect)(()=>{Ue()},[]),(0,X.useEffect)(()=>{if(!c)return;let l=document.body.style.overflow;document.body.style.overflow="hidden";let p=D=>{D.key==="Escape"&&t()};return document.addEventListener("keydown",p),()=>{document.body.style.overflow=l,document.removeEventListener("keydown",p)}},[c,t]),!c)return null;let m=Te(n),d=y?.title||"How the Hero Simulations Work",x=y?.kicker||"Data Science & Multi-Agent Concepts",f=y?.repoUrl===!1?"":y?.repoUrl||Ae,R=y?.repoLabel||Be;return(0,M.jsx)("div",{className:"mc-backdrop",onClick:l=>{l.target===l.currentTarget&&t()},children:(0,M.jsxs)("div",{className:"mc-modal","data-cols":m.length,role:"dialog","aria-modal":"true","aria-label":d,children:[(0,M.jsxs)("div",{className:"mc-head",children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("span",{className:"mc-kicker",children:x}),(0,M.jsx)("h3",{children:d})]}),(0,M.jsxs)("button",{type:"button",className:"mc-close",onClick:t,children:[(0,M.jsx)("span",{className:"mc-close-esc",children:"ESC"}),(0,M.jsx)("span",{className:"mc-close-touch",children:"Close"})]})]}),(0,M.jsx)("div",{className:"mc-grid",children:m.map(l=>{let p=Ne[l],D=i?.[l]||{},h=D.code??p.code,z=D.label??p.label,_=D.tag??p.tag,U=D.descriptionHtml??p.descriptionHtml,G=D.linkLabel??p.linkLabel,q=D.linkUrl===!1?void 0:D.linkUrl??p.linkUrl;return(0,M.jsxs)("article",{className:"mc-card",children:[(0,M.jsxs)("div",{children:[(0,M.jsxs)("div",{className:"mc-card-top",children:[(0,M.jsxs)("span",{children:[(0,M.jsx)("code",{children:h})," ",(0,M.jsx)("strong",{children:z})]}),(0,M.jsx)("span",{className:"mc-tag",children:_})]}),(0,M.jsx)("div",{dangerouslySetInnerHTML:{__html:Re(l)}}),(0,M.jsx)("p",{dangerouslySetInnerHTML:{__html:U}})]}),(0,M.jsxs)("div",{className:"mc-actions",children:[q&&G?(0,M.jsx)("a",{className:"mc-link",href:q,target:"_blank",rel:"noopener",children:G}):null,(0,M.jsxs)("button",{type:"button",className:"mc-try",onClick:()=>{t(),o?.(l)},children:["Preview ",h," \u2192"]})]})]},l)})}),f?(0,M.jsx)("div",{className:"mc-foot",children:(0,M.jsx)("a",{className:"mc-repo-link",href:f,target:"_blank",rel:"noopener",children:R})}):null]})})}
