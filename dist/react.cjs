"use strict";var Fe=Object.defineProperty;var uo=Object.getOwnPropertyDescriptor;var go=Object.getOwnPropertyNames;var vo=Object.prototype.hasOwnProperty;var ho=(s,n)=>{for(var o in n)Fe(s,o,{get:n[o],enumerable:!0})},yo=(s,n,o,r)=>{if(n&&typeof n=="object"||typeof n=="function")for(let t of go(n))!vo.call(s,t)&&t!==o&&Fe(s,t,{get:()=>n[t],enumerable:!(r=uo(n,t))||r.enumerable});return s};var xo=s=>yo(Fe({},"__esModule",{value:!0}),s);var Ho={};ho(Ho,{ManifoldCanvas:()=>Eo,NeuralCanvas:()=>mo,SimulationExplainer:()=>Lo});module.exports=xo(Ho);var Z=require("react");var{cos:ie,sin:se,max:$,min:X,hypot:ke,random:K,floor:_e,abs:oo,exp:to,atan2:bo,round:Ge,PI:ro}=Math,we=ro*2,ce=["manifold","dag","ensemble"],Mo=[[[30,67,110],[194,65,12],[132,126,114]],[[124,168,216],[232,114,70],[118,122,132]]],ko=[3,4,5,4,2],wo=[[.6,.42,1.08,.044,.115,.3],[.32,.66,.78,.052,-.095,2.1],[.76,.74,.72,.038,.088,3.7],[.22,.24,.62,.042,.102,5]],Co=[0,65,18,66,35,16675,19,67,67,19,4675,35,66,18,65,0],To="a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner",ao=(s,n,o)=>$(n,X(o,s)),no=(s,n)=>`rgba(${s[0]},${s[1]},${s[2]},${n.toFixed(3)})`;function He(s,n){if(!s)return n;if(Array.isArray(s))return s.map(t=>ao(Ge(t),0,255));let o=s.trim().replace(/^#/,"");if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(o)){let t=parseInt(o.length===3?o.replace(/./g,"$&$&"):o,16);return[t>>16&255,t>>8&255,t&255]}let r=s.match(/\d+/g);return r&&r.length>2?[+r[0]&255,+r[1]&255,+r[2]&255]:n}function io(s,n={}){if(typeof document>"u")throw new Error("browser DOM required");let o=typeof s=="string"?document.querySelector(s):s;if(!o)throw new Error(`Target not found: ${s}`);let r=o instanceof HTMLCanvasElement,t=r?n.container||o.parentElement||document.body:o,v=r?o:document.createElement("canvas");r||(v.setAttribute("aria-hidden","true"),v.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.prepend(v));let l=v.getContext("2d"),d={protectSelectors:["h1","[data-manifold-protect]"],...n},b=()=>d.allowedModes&&d.allowedModes.length?d.allowedModes:ce,h=d.mode&&b().includes(d.mode)?d.mode:b()[0];if(d.storageKey)try{let e=localStorage.getItem(d.storageKey);b().includes(e)&&(h=e)}catch{}let Y=()=>typeof d.reducedMotion=="boolean"?d.reducedMotion:!!matchMedia?.("(prefers-reduced-motion: reduce)").matches,m=0,p=0,P=!0,y=!1,U=0,F=0,R=0,_=h==="manifold"?1:.35,j=-999,le=-999,ee=!1,ge=.72,de=.44,oe=0,me=!1,te=0,T=0,M=0,G=0,S=[],Re=[];ko.forEach((e,c)=>{for(let f=0;f<e;f++){let x=.08+c*.21+(K()-.5)*.02,u=.16+(f+.5)/e*.68+(K()-.5)*.025;S.push([x,u,0,0,x,u,S.length<7?2.6:1.9,K()*.25,K()*we,c]),Re.push([])}});let qe=[];for(let e=0;e<4;e++){let c=[],f=[];S.forEach((x,u)=>x[9]===e?c.push(u):x[9]===e+1&&f.push(u)),c.forEach(x=>f.slice().sort((u,N)=>oo(S[u][5]-S[x][5])-oo(S[N][5]-S[x][5])).slice(0,2).forEach(u=>qe.push([x,u])))}let Ue=[];for(let e=1;e<=6;e++)Ue.push([e,0],[e,e%6+1]);for(let e=7;e<18;e++)Ue.push([e,1+(e-7)%6]);let po=Array.from({length:10},(e,c)=>[c,K(),.004+K()*.0022,c%3?0:1]),Te=[],ve=new Float32Array(1479),De=()=>t.getBoundingClientRect(),he=(e,c,f)=>{let x=oe>.01?.96*oe*to(-((e-ge)**2+(c-de)**2)/.056):0;for(let u of wo)x+=u[2]*to(-((e-u[0]-ie(f*u[4]+u[5])*.062)**2+(c-u[1]-se(f*u[4]*1.12+u[5])*.062)**2)/(2*u[3]));return x},Ee=(e,c,f,x)=>{l.strokeStyle=no(e,c),l.lineWidth=f,l.beginPath(),x(),l.stroke()},pe=(e,c,f,x,u,N)=>{N?Ee(x,u,N,()=>l.arc(e,c,f,0,we)):(l.fillStyle=no(x,u),l.beginPath(),l.arc(e,c,f,0,we),l.fill())},Pe=()=>{let e=X(devicePixelRatio||1,2);m=t.clientWidth||v.clientWidth||0,p=t.clientHeight||v.clientHeight||0,m>0&&p>0&&(v.width=Ge(m*e),v.height=Ge(p*e),l.setTransform(e,0,0,e,0,0)),me=!1;let c=d.protectSelectors,f=c?(Array.isArray(c)?c.join(","):c).trim():"";if(!f||m<=0||p<=0)return;let x=De(),u=1e9,N=1e9,J=-1e9,Q=-1e9;try{t.querySelectorAll(f).forEach(Le=>{let W=Le.getBoundingClientRect();W.width>0&&W.height>0&&(u=X(u,W.left-x.left),N=X(N,W.top-x.top),J=$(J,W.right-x.left),Q=$(Q,W.bottom-x.top))})}catch{}u<J&&N<Q&&(te=$(0,u),T=$(0,N),M=X(m>760?m*(d.protectMaxWidthRatio??.62):m,J),G=X(p,Q),me=M>te&&G>T)},Ke=(e,c)=>{Te.push([e,c,4,$(m,p)*.46,.38]);for(let f of S){let x=ke(f[0]*m-e,f[1]*p-c);if(x<240&&(f[7]=.9),h==="manifold"){let u=bo(f[1]*p-c,f[0]*m-e),N=$(0,1-x/300)*.0045;f[2]+=ie(u)*N,f[3]+=se(u)*N}}},ze=(e,c)=>{if(m<=0||p<=0)return;let f=d.interactive!==!1,x=ao(d.protectStrength??.44,0,1),u=$(1,d.protectPadding??28),N=(H,a)=>!me||x>.999||H<te-u||H>M+u||a<T-u||a>G+u?1:x+(1-x)*X(1,ke($(0,te-H,H-M),$(0,T-a,a-G))/u);f&&ee?(ge+=(j/m-ge)*.075,de+=(le/p-de)*.075,oe+=(1-oe)*.065):oe*=.96;let J=d.theme||"auto",Q=document.documentElement,Le=Q.dataset.surface||Q.dataset.theme||"",W=Mo[J==="lab"||J==="dark"||J==="auto"&&(Le==="lab"||Le==="dark"||Q.classList.contains("dark")||document.body?.classList.contains("dark"))?1:0],fe=He(d.colors?.primary,W[0]),be=He(d.colors?.accent,W[1]),fo=He(d.colors?.line,W[2]);l.clearRect(0,0,m,p),_+=((h==="manifold"?1:.35)-_)*.06;let Ve=_*$(0,d.contourOpacity??1);if(Ve>.005){for(let C=0;C<=28;C++)for(let i=0;i<=50;i++)ve[C*51+i]=he(i/50,C/28,e);let H=h==="manifold"?[.24,.4,.57,.75,.95,1.16]:[.42,.78],a=m/50,w=p/28;H.forEach((C,i)=>{let g=i>=H.length-2,E=i>=H.length-4&&!g,I=g?be:E?fe:fo,z=(g?.33:E?.25:.18)*Ve;if(!(z<.012))for(let O=0;O<28;O++){let A=O*51,B=O*w,D=B+w;for(let L=0;L<50;L++){let q=ve[A+L],ne=ve[A+L+1],ue=ve[A+52+L],V=ve[A+51+L],re=Co[(q>=C?1:0)|(ne>=C?2:0)|(ue>=C?4:0)|(V>=C?8:0)];if(!re)continue;let ae=L*a,Xe=ae+a,Je=z*N((ae+Xe)*.5,(B+D)*.5);if(Je<.008)continue;let Qe=[[ae+(C-q)/(ne-q||1e-5)*a,B],[Xe,B+(C-ne)/(ue-ne||1e-5)*w],[ae+(C-V)/(ue-V||1e-5)*a,D],[ae,B+(C-q)/(V-q||1e-5)*w]];Ee(I,Je,g?1.35:1.08,()=>{for(;re;re>>=8){let Ze=Qe[(re>>4&15)-1],eo=Qe[(re&15)-1];l.moveTo(Ze[0],Ze[1]),l.lineTo(eo[0],eo[1])}})}}})}let Me=Y();if(h==="manifold")for(let H=0;H<14;H++){let a=S[H],w=Re[H];if(Me)w.length||w.push([a[0]*m,a[1]*p]);else{let g=(he(a[0]+.01,a[1],e)-he(a[0]-.01,a[1],e))*50,E=(he(a[0],a[1]+.01,e)-he(a[0],a[1]-.01,e))*50;if(a[2]=a[2]*.915+(g*24e-5+ie(e*.65+a[8])*3e-5)*c,a[3]=a[3]*.915+(E*24e-5+se(e*.65+a[8])*3e-5)*c,a[0]+=a[2],a[1]+=a[3],(ke(a[2],a[3])<1e-4||a[0]<.03||a[0]>.97||a[1]<.05||a[1]>.95)&&(K()<.022||a[0]<.01||a[0]>.99||a[1]<.02||a[1]>.98)){let I=K()*we;a[0]=.54+ie(I)*(.3+K()*.14),a[1]=.48+se(I)*(.3+K()*.12),a[2]=a[3]=0,w.length=0}w.push([a[0]*m,a[1]*p]),w.length>16&&w.shift(),a[7]*=.96}if(!w.length)continue;let C=H%3?fe:be;for(let g=1;g<w.length;g++){let E=g/w.length;Ee(C,E*.38*N(w[g][0],w[g][1]),1+E*1.1,()=>{l.moveTo(w[g-1][0],w[g-1][1]),l.lineTo(w[g][0],w[g][1])})}let i=w[w.length-1];pe(i[0],i[1],2.35,C,.58*N(i[0],i[1]))}else{let H=m>860?.64:.5,a=.23/$(1.05,m/p*.62),w=i=>{let g=(i-1)/6*we+e*.045;return[H+ie(g)*a,.45+se(g)*.23]};S.forEach((i,g)=>{let E=i[4],I=i[5];if(h==="ensemble")if(!g)E=H,I=.45;else if(g<=6)[E,I]=w(g);else{let A=1+(g-7)%6,[B,D]=w(A),L=_e((g-7)/6)*ro-e*.09+A;E=B+ie(L)*a*.38,I=D+se(L)*.0874}let z=E+(Me?0:ie(e*.72+i[8])*.0055),O=I+(Me?0:se(e*.65+i[8])*.0065);if(f&&ee){let A=j-i[0]*m,B=le-i[1]*p,D=ke(A,B);if(D<200&&D>1){let L=(1-D/200)*.024;z+=A/m*L,O+=B/p*L}}Me?(i[0]=z,i[1]=O):(i[2]=(i[2]+(z-i[0])*.075)*.77,i[3]=(i[3]+(O-i[1])*.075)*.77,i[0]+=i[2],i[1]+=i[3],i[7]*=.95)});let C=h==="ensemble"?Ue:qe;if(h==="ensemble"){let i=S[0][0]*m,g=S[0][1]*p;l.save(),l.setLineDash([4,5]),pe(i,g,ke(S[1][0]*m-i,S[1][1]*p-g),fe,.16,1.1),l.restore()}for(let[i,g]of C){let E=S[i],I=S[g],z=E[0]*m,O=E[1]*p,A=I[0]*m,B=I[1]*p,D=(z+A)*.5;Ee(fe,(.175+$(E[7],I[7])*.18)*N(D,(O+B)*.5),1.15,()=>{l.moveTo(z,O),h==="dag"?l.bezierCurveTo(D,O,D,B,A,B):l.lineTo(A,B)})}if(!Me)for(let i of po){let g=C[i[0]%C.length];if((i[1]+=i[2]*c)>=1){i[1]=0,S[g[1]][7]=.85;let V=[];C.forEach((re,ae)=>re[0]===g[1]&&V.push(ae)),i[0]=V.length?V[_e(K()*V.length)]:_e(K()*C.length)}let E=C[i[0]%C.length],I=S[E[0]],z=S[E[1]],O=I[0]*m,A=I[1]*p,B=z[0]*m,D=z[1]*p,L=i[1],q=1-L,ne=h==="dag"?q**3*O+3*q*L*((O+B)*.5)+L**3*B:O+(B-O)*L,ue=h==="dag"?q**3*A+3*q*q*L*A+3*q*L*L*D+L**3*D:A+(D-A)*L;pe(ne,ue,2.45,i[3]?be:fe,.72*N(ne,ue))}S.forEach((i,g)=>{let E=i[0]*m,I=i[1]*p,z=N(E,I),O=!g||i[7]>.45?be:fe;i[7]>.18&&pe(E,I,i[6]+2.5+(1-i[7])*4,O,i[7]*.28*z,1),pe(E,I,i[6],O,X(.75,(.4+i[7]*.35)*z))})}for(let H=Te.length-1;H>=0;H--){let a=Te[H];a[2]+=3.8*c,a[4]*=.96,a[4]<.012||a[2]>a[3]?Te.splice(H,1):pe(a[0],a[1],a[2],be,a[4],1.2)}},ye=()=>{Y()&&ze(R,0)},je=e=>{if(y)return;let c=$(0,d.speed??1);R+=(F?X(.05,(e-F)*.001):.016)*c,F=e,P&&m>0&&p>0&&ze(R,c),U=Y()?0:requestAnimationFrame(je)},We=()=>{y||(Y()?(U&&cancelAnimationFrame(U),U=0,ze(R,0)):U||(F=0,U=requestAnimationFrame(je)))},xe=[],$e=(e,c,f)=>{t.addEventListener(e,c,f),xe.push(()=>t.removeEventListener(e,c))};$e("mousemove",e=>{if(d.interactive===!1)return;let c=De();j=e.clientX-c.left,le=e.clientY-c.top,ee=!0},{passive:!0}),$e("mouseleave",()=>ee=!1),$e("click",e=>{let c=d.ignoreClickSelector??To;if(d.interactive===!1||c&&e.target?.closest?.(c))return;let f=De();Ke(e.clientX-f.left,e.clientY-f.top),ye()});let Ye=()=>{Pe(),ye()};if(typeof ResizeObserver<"u"){let e=new ResizeObserver(Ye);e.observe(t),xe.push(()=>e.disconnect())}if(typeof IntersectionObserver<"u"){let e=new IntersectionObserver(c=>P=c[0]?.isIntersecting??!0);e.observe(t),xe.push(()=>e.disconnect())}if(typeof MutationObserver<"u"){let e=new MutationObserver(ye);e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-surface","data-theme","class"]}),xe.push(()=>e.disconnect())}return Pe(),We(),{canvas:v,container:t,getMode:()=>h,setMode(e){if(b().includes(e)){if(h=e,d.storageKey)try{localStorage.setItem(d.storageKey,e)}catch{}e==="manifold"&&S.forEach((c,f)=>{c[2]=c[3]=0,Re[f].length=0}),d.onModeChange?.(e),ye()}},setCoreOptions(e){let c=e.protectSelectors!==void 0||e.protectMaxWidthRatio!==void 0;d={...d,...e},b().includes(h)?e.mode&&b().includes(e.mode)&&e.mode!==h&&this.setMode(e.mode):this.setMode(b()[0]),c&&Pe(),We()},getTextShieldBounds:()=>me?{x1:te,y1:T,x2:M,y2:G,pad:$(1,d.protectPadding??28)}:null,pulse(e,c){Ke(e??m*.62,c??p*.45),ye()},resize:Ye,destroy(){y||(y=!0,U&&cancelAnimationFrame(U),xe.forEach(e=>e()),r||v.remove())}}}var Ie={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(\u03B8)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page."},dag:{code:"02",label:"Multi-Agent DAG",meta:"Graph",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},ensemble:{code:"03",label:"6-Agent Ring",meta:"IEEE",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}},Oe="https://github.com/Barqawiz/neural-canvas",Ne="Header animation module \xB7 github.com/Barqawiz/neural-canvas \u2197";function Ce(s,n="manifold"){let o;return s?Array.isArray(s)?o=ce.filter(r=>s.includes(r)):o=ce.filter(r=>s[r]!==!1):o=[...ce],o.length||(o=[ce.includes(n)?n:"manifold"]),o}function Ae(s){return s==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(\u03B8)</text>
    </svg>`:s==="dag"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
  </svg>`}var so="neural-canvas-ui-styles";function Be(){if(typeof document>"u"||document.getElementById(so))return;let s=document.createElement("style");s.id=so,s.textContent=`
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
  border: 1px solid var(--mc-line); background: var(--mc-bg); color: var(--mc-soft); cursor: pointer;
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
`,document.head.appendChild(s)}function Se(s,n){let o=Ie[s],r=n?.[s]||{};return{code:r.code??o.code,label:r.label??o.label,meta:r.meta??o.meta,tag:r.tag??o.tag,descriptionHtml:r.descriptionHtml??o.descriptionHtml,linkLabel:r.linkLabel??o.linkLabel,linkUrl:r.linkUrl===!1?void 0:r.linkUrl??o.linkUrl}}function co(s){Be();let n={...s},o=()=>{if(n.mountTarget){let y=typeof n.mountTarget=="string"?s.host.querySelector(n.mountTarget)||document.querySelector(n.mountTarget):n.mountTarget;if(y)return y}return s.host},r=document.createElement("div");r.setAttribute("data-manifold-ignore","");let t=document.createElement("div");t.className="mc-backdrop",t.hidden=!0,document.body.appendChild(t);let v,l;function d(){r.classList.remove("open");let y=r.querySelector(".mc-trigger");y&&y.setAttribute("aria-expanded","false")}function b(){n.showHowTo&&(d(),t.hidden=!1,document.body.style.overflow="hidden",t.querySelector("[data-mc-close]")?.focus())}function h(){t.hidden||(t.hidden=!0,document.body.style.overflow="")}function Y(){let y=o();getComputedStyle(y).position==="static"&&(y.style.position="relative"),r.parentNode!==y&&y.insertBefore(r,y.firstChild),r.className=n.tunerClassName?`mc-tuner ${n.tunerClassName}`:"mc-tuner",r.hidden=!n.showSettings;let U=n.getMode(),F=Se(U,n.modeConfig),R=n.howToConfig||{},_=n.enabledModes.map(T=>{let M=Se(T,n.modeConfig),G=T===U;return`<button type="button" role="menuitemradio" class="mc-opt${G?" active":""}" data-mc-mode="${T}" aria-checked="${G}">
          <span class="mc-opt-left"><code>${M.code}</code><strong>${M.label}</strong></span>
          <span class="mc-opt-meta">${M.meta}</span>
        </button>`}).join(""),j=n.showHowTo?`<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${R.menuLabel||"How It Works"}</strong></span>
           <span class="mc-opt-meta">${R.menuMeta||"Guide \u2192"}</span>
         </button>`:"";r.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
        <svg class="mc-gear" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="5.5" cy="4.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-accent)" stroke-width="1.4" />
          <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="10.5" cy="11.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-primary)" stroke-width="1.4" />
        </svg>
        <span class="mc-code">${F.code}</span>
        <span class="mc-slip">\xB7 ${F.label}</span>
      </button>
      <div class="mc-popover" role="menu" aria-label="Simulation settings">
        <div class="mc-pop-head">Simulation Mode</div>
        ${_}
        ${j}
      </div>`;let le=r.querySelector(".mc-trigger");if(le?.addEventListener("click",T=>{if(T.stopPropagation(),clearTimeout(v),clearTimeout(l),r.classList.remove("peeking"),n.enabledModes.length<=1&&!n.showHowTo)return;let M=!r.classList.contains("open");r.classList.toggle("open",M),le.setAttribute("aria-expanded",String(M))}),r.querySelectorAll("[data-mc-mode]").forEach(T=>{T.addEventListener("click",M=>{M.stopPropagation();let G=T.dataset.mcMode;n.onSelectMode(G),d()})}),r.querySelector("[data-mc-open-howto]")?.addEventListener("click",T=>{T.stopPropagation(),b()}),!n.showHowTo){h(),t.innerHTML="";return}let ee=R.title||"How the Hero Simulations Work",ge=R.kicker||"Data Science & Multi-Agent Concepts",de=R.repoUrl===!1?"":R.repoUrl||Oe,oe=R.repoLabel||Ne,me=n.enabledModes.map(T=>{let M=Se(T,n.modeConfig),G=M.linkUrl&&M.linkLabel?`<a class="mc-link" href="${M.linkUrl}" target="_blank" rel="noopener">${M.linkLabel}</a>`:"";return`<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${M.code}</code> <strong>${M.label}</strong></span>
              <span class="mc-tag">${M.tag}</span>
            </div>
            ${Ae(T)}
            <p>${M.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${G}
            <button type="button" class="mc-try" data-mc-try="${T}">Preview ${M.code} \u2192</button>
          </div>
        </article>`}).join(""),te=de?`<div class="mc-foot">
           <a class="mc-repo-link" href="${de}" target="_blank" rel="noopener">${oe}</a>
         </div>`:"";t.innerHTML=`<div class="mc-modal" data-cols="${n.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${ee}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${ge}</span>
            <h3>${ee}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide">ESC</button>
        </div>
        <div class="mc-grid">${me}</div>
        ${te}
      </div>`,t.querySelector("[data-mc-close]")?.addEventListener("click",h),t.querySelectorAll("[data-mc-try]").forEach(T=>{T.addEventListener("click",()=>{let M=T.dataset.mcTry;h(),n.onSelectMode(M)})})}Y(),n.showSettings&&n.peekOnLoad&&(v=setTimeout(()=>{r.classList.contains("open")||(r.classList.add("peeking"),l=setTimeout(()=>r.classList.remove("peeking"),2800))},950));let m=y=>{y.target===t&&h()},p=y=>{r.classList.contains("open")&&!r.contains(y.target)&&d()},P=y=>{y.key==="Escape"&&(t.hidden?r.classList.contains("open")&&d():(y.preventDefault(),h()))};return t.addEventListener("click",m),document.addEventListener("click",p),document.addEventListener("keydown",P),{sync(y){let U=Se(y,n.modeConfig),F=r.querySelector(".mc-code"),R=r.querySelector(".mc-slip");F&&(F.textContent=U.code),R&&(R.textContent="\xB7 "+U.label),r.querySelectorAll("[data-mc-mode]").forEach(_=>{let j=_.dataset.mcMode===y;_.classList.toggle("active",j),_.setAttribute("aria-checked",String(j))})},update(y){n={...n,...y},Y()},openHowTo:b,closeHowTo:h,destroy(){clearTimeout(v),clearTimeout(l),h(),t.removeEventListener("click",m),document.removeEventListener("click",p),document.removeEventListener("keydown",P),r.remove(),t.remove()}}}function lo(s,n={}){let o={showSettings:!0,showHowTo:!0,peekOnLoad:!0,...n},r=Ce(o.modes,o.mode||"manifold"),t=!1;if(o.storageKey&&typeof window<"u")try{let b=window.localStorage.getItem(o.storageKey);t=!!(b&&r.includes(b))}catch{}let v=null,l=io(s,{...o,allowedModes:r,onModeChange:b=>{v?.sync(b),o.onModeChange?.(b)}}),d=typeof o.reducedMotion=="boolean"?o.reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return v=co({host:l.container,mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,getMode:()=>l.getMode(),onSelectMode:b=>l.setMode(b),enabledModes:r,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:o.peekOnLoad!==!1&&!t&&!d,modeConfig:o.modeConfig,howToConfig:o.howToConfig}),{canvas:l.canvas,container:l.container,getMode:()=>l.getMode(),getEnabledModes:()=>[...r],setMode(b){l.setMode(b)},setOptions(b){o={...o,...b},r=Ce(o.modes,o.mode||l.getMode()),l.setCoreOptions({...o,allowedModes:r,onModeChange:h=>{v?.sync(h),o.onModeChange?.(h)}}),v?.update({mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,enabledModes:r,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:!1,modeConfig:o.modeConfig,howToConfig:o.howToConfig})},openHowTo:()=>v?.openHowTo(),closeHowTo:()=>v?.closeHowTo(),getTextShieldBounds:()=>l.getTextShieldBounds(),pulse:(b,h)=>l.pulse(b,h),resize:()=>l.resize(),destroy(){v?.destroy(),l.destroy()}}}var k=require("react/jsx-runtime");function mo({className:s,style:n,children:o,onReady:r,...t}){let v=(0,Z.useRef)(null),l=(0,Z.useRef)(null);return(0,Z.useEffect)(()=>{if(!v.current)return;let d=lo(v.current,t);return l.current=d,r?.(d),()=>{d.destroy(),l.current=null}},[]),(0,Z.useEffect)(()=>{l.current?.setOptions(t)},[t.mode,t.modes,t.showSettings,t.showHowTo,t.theme,t.colors,t.protectSelectors,t.protectStrength,t.protectPadding,t.protectMaxWidthRatio,t.interactive,t.speed,t.contourOpacity,t.reducedMotion,t.storageKey,t.modeConfig,t.howToConfig]),(0,k.jsx)("div",{ref:v,className:s,style:{position:"relative",overflow:"hidden",...n},children:(0,k.jsx)("div",{style:{position:"relative",zIndex:1},children:o})})}var Eo=mo;function Lo({open:s,onClose:n,onSelectMode:o,modes:r,modeConfig:t,howToConfig:v}){if((0,Z.useEffect)(()=>{Be()},[]),(0,Z.useEffect)(()=>{if(!s)return;let m=document.body.style.overflow;document.body.style.overflow="hidden";let p=P=>{P.key==="Escape"&&n()};return document.addEventListener("keydown",p),()=>{document.body.style.overflow=m,document.removeEventListener("keydown",p)}},[s,n]),!s)return null;let l=Ce(r),d=v?.title||"How the Hero Simulations Work",b=v?.kicker||"Data Science & Multi-Agent Concepts",h=v?.repoUrl===!1?"":v?.repoUrl||Oe,Y=v?.repoLabel||Ne;return(0,k.jsx)("div",{className:"mc-backdrop",onClick:m=>{m.target===m.currentTarget&&n()},children:(0,k.jsxs)("div",{className:"mc-modal","data-cols":l.length,role:"dialog","aria-modal":"true","aria-label":d,children:[(0,k.jsxs)("div",{className:"mc-head",children:[(0,k.jsxs)("div",{children:[(0,k.jsx)("span",{className:"mc-kicker",children:b}),(0,k.jsx)("h3",{children:d})]}),(0,k.jsx)("button",{type:"button",className:"mc-close",onClick:n,children:"ESC"})]}),(0,k.jsx)("div",{className:"mc-grid",children:l.map(m=>{let p=Ie[m],P=t?.[m]||{},y=P.code??p.code,U=P.label??p.label,F=P.tag??p.tag,R=P.descriptionHtml??p.descriptionHtml,_=P.linkLabel??p.linkLabel,j=P.linkUrl===!1?void 0:P.linkUrl??p.linkUrl;return(0,k.jsxs)("article",{className:"mc-card",children:[(0,k.jsxs)("div",{children:[(0,k.jsxs)("div",{className:"mc-card-top",children:[(0,k.jsxs)("span",{children:[(0,k.jsx)("code",{children:y})," ",(0,k.jsx)("strong",{children:U})]}),(0,k.jsx)("span",{className:"mc-tag",children:F})]}),(0,k.jsx)("div",{dangerouslySetInnerHTML:{__html:Ae(m)}}),(0,k.jsx)("p",{dangerouslySetInnerHTML:{__html:R}})]}),(0,k.jsxs)("div",{className:"mc-actions",children:[j&&_?(0,k.jsx)("a",{className:"mc-link",href:j,target:"_blank",rel:"noopener",children:_}):null,(0,k.jsxs)("button",{type:"button",className:"mc-try",onClick:()=>{n(),o?.(m)},children:["Preview ",y," \u2192"]})]})]},m)})}),h?(0,k.jsx)("div",{className:"mc-foot",children:(0,k.jsx)("a",{className:"mc-repo-link",href:h,target:"_blank",rel:"noopener",children:Y})}):null]})})}
