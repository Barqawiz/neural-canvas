import{useEffect as ze,useRef as De}from"react";var{cos:se,sin:ce,max:F,min:Q,hypot:we,random:W,floor:Ge,abs:to,exp:no,atan2:uo,round:qe,PI:ao}=Math,Ce=ao*2,le=["manifold","dag","ensemble"],go=[[[30,67,110],[194,65,12],[132,126,114]],[[124,168,216],[232,114,70],[118,122,132]]],vo=[3,4,5,4,2],ho=[[.6,.42,1.08,.044,.115,.3],[.32,.66,.78,.052,-.095,2.1],[.76,.74,.72,.038,.088,3.7],[.22,.24,.62,.042,.102,5]],yo=[0,65,18,66,35,16675,19,67,67,19,4675,35,66,18,65,0],xo="a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner",io=(m,a,o)=>F(a,Q(o,m)),ro=(m,a)=>`rgba(${m[0]},${m[1]},${m[2]},${a.toFixed(3)})`;function Ie(m,a){if(!m)return a;if(Array.isArray(m))return m.map(s=>io(qe(s),0,255));let o=m.trim().replace(/^#/,"");if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(o)){let s=parseInt(o.length===3?o.replace(/./g,"$&$&"):o,16);return[s>>16&255,s>>8&255,s&255]}let t=m.match(/\d+/g);return t&&t.length>2?[+t[0]&255,+t[1]&255,+t[2]&255]:a}function so(m,a={}){if(typeof document>"u")throw new Error("browser DOM required");let o=typeof m=="string"?document.querySelector(m):m;if(!o)throw new Error(`Target not found: ${m}`);let t=o instanceof HTMLCanvasElement,s=t?a.container||o.parentElement||document.body:o,y=t?o:document.createElement("canvas");t||(y.setAttribute("aria-hidden","true"),y.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",getComputedStyle(s).position==="static"&&(s.style.position="relative"),s.prepend(y));let d=y.getContext("2d"),l={protectSelectors:["h1","[data-manifold-protect]"],...a},x=()=>l.allowedModes&&l.allowedModes.length?l.allowedModes:le,f=l.mode&&x().includes(l.mode)?l.mode:x()[0];if(l.storageKey)try{let e=localStorage.getItem(l.storageKey);x().includes(e)&&(f=e)}catch{}let B=()=>typeof l.reducedMotion=="boolean"?l.reducedMotion:!!matchMedia?.("(prefers-reduced-motion: reduce)").matches,c=0,p=0,U=!0,h=!1,D=0,_=0,R=0,G=f==="manifold"?1:.35,q=-999,oe=-999,V=!1,ge=.72,de=.44,te=0,me=!1,ne=0,C=0,M=0,K=0,H=[],Pe=[];vo.forEach((e,i)=>{for(let u=0;u<e;u++){let b=.08+i*.21+(W()-.5)*.02,g=.16+(u+.5)/e*.68+(W()-.5)*.025;H.push([b,g,0,0,b,g,H.length<7?2.6:1.9,W()*.25,W()*Ce,i]),Pe.push([])}});let Ke=[];for(let e=0;e<4;e++){let i=[],u=[];H.forEach((b,g)=>b[9]===e?i.push(g):b[9]===e+1&&u.push(g)),i.forEach(b=>u.slice().sort((g,O)=>to(H[g][5]-H[b][5])-to(H[O][5]-H[b][5])).slice(0,2).forEach(g=>Ke.push([b,g])))}let $e=[];for(let e=1;e<=6;e++)$e.push([e,0],[e,e%6+1]);for(let e=7;e<18;e++)$e.push([e,1+(e-7)%6]);let po=Array.from({length:10},(e,i)=>[i,W(),.004+W()*.0022,i%3?0:1]),Ee=[],ve=new Float32Array(1479),Le=()=>s.getBoundingClientRect(),he=(e,i,u)=>{let b=te>.01?.96*te*no(-((e-ge)**2+(i-de)**2)/.056):0;for(let g of ho)b+=g[2]*no(-((e-g[0]-se(u*g[4]+g[5])*.062)**2+(i-g[1]-ce(u*g[4]*1.12+g[5])*.062)**2)/(2*g[3]));return b},He=(e,i,u,b)=>{d.strokeStyle=ro(e,i),d.lineWidth=u,d.beginPath(),b(),d.stroke()},pe=(e,i,u,b,g,O)=>{O?He(b,g,O,()=>d.arc(e,i,u,0,Ce)):(d.fillStyle=ro(b,g),d.beginPath(),d.arc(e,i,u,0,Ce),d.fill())},Fe=()=>{let e=Q(devicePixelRatio||1,2);c=s.clientWidth||y.clientWidth||0,p=s.clientHeight||y.clientHeight||0,c>0&&p>0&&(y.width=qe(c*e),y.height=qe(p*e),d.setTransform(e,0,0,e,0,0)),me=!1;let i=l.protectSelectors,u=i?(Array.isArray(i)?i.join(","):i).trim():"";if(!u||c<=0||p<=0)return;let b=Le(),g=1e9,O=1e9,Z=-1e9,ee=-1e9;try{s.querySelectorAll(u).forEach(Se=>{let Y=Se.getBoundingClientRect();Y.width>0&&Y.height>0&&(g=Q(g,Y.left-b.left),O=Q(O,Y.top-b.top),Z=F(Z,Y.right-b.left),ee=F(ee,Y.bottom-b.top))})}catch{}g<Z&&O<ee&&(ne=F(0,g),C=F(0,O),M=Q(c>760?c*(l.protectMaxWidthRatio??.62):c,Z),K=Q(p,ee),me=M>ne&&K>C)},je=(e,i)=>{Ee.push([e,i,4,F(c,p)*.46,.38]);for(let u of H){let b=we(u[0]*c-e,u[1]*p-i);if(b<240&&(u[7]=.9),f==="manifold"){let g=uo(u[1]*p-i,u[0]*c-e),O=F(0,1-b/300)*.0045;u[2]+=se(g)*O,u[3]+=ce(g)*O}}},_e=(e,i)=>{if(c<=0||p<=0)return;let u=l.interactive!==!1,b=io(l.protectStrength??.44,0,1),g=F(1,l.protectPadding??28),O=(L,n)=>!me||b>.999||L<ne-g||L>M+g||n<C-g||n>K+g?1:b+(1-b)*Q(1,we(F(0,ne-L,L-M),F(0,C-n,n-K))/g);u&&V?(ge+=(q/c-ge)*.075,de+=(oe/p-de)*.075,te+=(1-te)*.065):te*=.96;let Z=l.theme||"auto",ee=document.documentElement,Se=ee.dataset.surface||ee.dataset.theme||"",Y=go[Z==="lab"||Z==="dark"||Z==="auto"&&(Se==="lab"||Se==="dark"||ee.classList.contains("dark")||document.body?.classList.contains("dark"))?1:0],fe=Ie(l.colors?.primary,Y[0]),Me=Ie(l.colors?.accent,Y[1]),fo=Ie(l.colors?.line,Y[2]);d.clearRect(0,0,c,p),G+=((f==="manifold"?1:.35)-G)*.06;let Ve=G*F(0,l.contourOpacity??1);if(Ve>.005){for(let w=0;w<=28;w++)for(let r=0;r<=50;r++)ve[w*51+r]=he(r/50,w/28,e);let L=f==="manifold"?[.24,.4,.57,.75,.95,1.16]:[.42,.78],n=c/50,k=p/28;L.forEach((w,r)=>{let v=r>=L.length-2,T=r>=L.length-4&&!v,S=v?Me:T?fe:fo,$=(v?.33:T?.25:.18)*Ve;if(!($<.012))for(let I=0;I<28;I++){let N=I*51,A=I*k,z=A+k;for(let E=0;E<50;E++){let j=ve[N+E],re=ve[N+E+1],ue=ve[N+52+E],J=ve[N+51+E],ae=yo[(j>=w?1:0)|(re>=w?2:0)|(ue>=w?4:0)|(J>=w?8:0)];if(!ae)continue;let ie=E*n,Je=ie+n,Qe=$*O((ie+Je)*.5,(A+z)*.5);if(Qe<.008)continue;let Ze=[[ie+(w-j)/(re-j||1e-5)*n,A],[Je,A+(w-re)/(ue-re||1e-5)*k],[ie+(w-J)/(ue-J||1e-5)*n,z],[ie,A+(w-j)/(J-j||1e-5)*k]];He(S,Qe,v?1.35:1.08,()=>{for(;ae;ae>>=8){let eo=Ze[(ae>>4&15)-1],oo=Ze[(ae&15)-1];d.moveTo(eo[0],eo[1]),d.lineTo(oo[0],oo[1])}})}}})}let ke=B();if(f==="manifold")for(let L=0;L<14;L++){let n=H[L],k=Pe[L];if(ke)k.length||k.push([n[0]*c,n[1]*p]);else{let v=(he(n[0]+.01,n[1],e)-he(n[0]-.01,n[1],e))*50,T=(he(n[0],n[1]+.01,e)-he(n[0],n[1]-.01,e))*50;if(n[2]=n[2]*.915+(v*24e-5+se(e*.65+n[8])*3e-5)*i,n[3]=n[3]*.915+(T*24e-5+ce(e*.65+n[8])*3e-5)*i,n[0]+=n[2],n[1]+=n[3],(we(n[2],n[3])<1e-4||n[0]<.03||n[0]>.97||n[1]<.05||n[1]>.95)&&(W()<.022||n[0]<.01||n[0]>.99||n[1]<.02||n[1]>.98)){let S=W()*Ce;n[0]=.54+se(S)*(.3+W()*.14),n[1]=.48+ce(S)*(.3+W()*.12),n[2]=n[3]=0,k.length=0}k.push([n[0]*c,n[1]*p]),k.length>16&&k.shift(),n[7]*=.96}if(!k.length)continue;let w=L%3?fe:Me;for(let v=1;v<k.length;v++){let T=v/k.length;He(w,T*.38*O(k[v][0],k[v][1]),1+T*1.1,()=>{d.moveTo(k[v-1][0],k[v-1][1]),d.lineTo(k[v][0],k[v][1])})}let r=k[k.length-1];pe(r[0],r[1],2.35,w,.58*O(r[0],r[1]))}else{let L=c>860?.64:.5,n=.23/F(1.05,c/p*.62),k=r=>{let v=(r-1)/6*Ce+e*.045;return[L+se(v)*n,.45+ce(v)*.23]};H.forEach((r,v)=>{let T=r[4],S=r[5];if(f==="ensemble")if(!v)T=L,S=.45;else if(v<=6)[T,S]=k(v);else{let N=1+(v-7)%6,[A,z]=k(N),E=Ge((v-7)/6)*ao-e*.09+N;T=A+se(E)*n*.38,S=z+ce(E)*.0874}let $=T+(ke?0:se(e*.72+r[8])*.0055),I=S+(ke?0:ce(e*.65+r[8])*.0065);if(u&&V){let N=q-r[0]*c,A=oe-r[1]*p,z=we(N,A);if(z<200&&z>1){let E=(1-z/200)*.024;$+=N/c*E,I+=A/p*E}}ke?(r[0]=$,r[1]=I):(r[2]=(r[2]+($-r[0])*.075)*.77,r[3]=(r[3]+(I-r[1])*.075)*.77,r[0]+=r[2],r[1]+=r[3],r[7]*=.95)});let w=f==="ensemble"?$e:Ke;if(f==="ensemble"){let r=H[0][0]*c,v=H[0][1]*p;d.save(),d.setLineDash([4,5]),pe(r,v,we(H[1][0]*c-r,H[1][1]*p-v),fe,.16,1.1),d.restore()}for(let[r,v]of w){let T=H[r],S=H[v],$=T[0]*c,I=T[1]*p,N=S[0]*c,A=S[1]*p,z=($+N)*.5;He(fe,(.175+F(T[7],S[7])*.18)*O(z,(I+A)*.5),1.15,()=>{d.moveTo($,I),f==="dag"?d.bezierCurveTo(z,I,z,A,N,A):d.lineTo(N,A)})}if(!ke)for(let r of po){let v=w[r[0]%w.length];if((r[1]+=r[2]*i)>=1){r[1]=0,H[v[1]][7]=.85;let J=[];w.forEach((ae,ie)=>ae[0]===v[1]&&J.push(ie)),r[0]=J.length?J[Ge(W()*J.length)]:Ge(W()*w.length)}let T=w[r[0]%w.length],S=H[T[0]],$=H[T[1]],I=S[0]*c,N=S[1]*p,A=$[0]*c,z=$[1]*p,E=r[1],j=1-E,re=f==="dag"?j**3*I+3*j*E*((I+A)*.5)+E**3*A:I+(A-I)*E,ue=f==="dag"?j**3*N+3*j*j*E*N+3*j*E*E*z+E**3*z:N+(z-N)*E;pe(re,ue,2.45,r[3]?Me:fe,.72*O(re,ue))}H.forEach((r,v)=>{let T=r[0]*c,S=r[1]*p,$=O(T,S),I=!v||r[7]>.45?Me:fe;r[7]>.18&&pe(T,S,r[6]+2.5+(1-r[7])*4,I,r[7]*.28*$,1),pe(T,S,r[6],I,Q(.75,(.4+r[7]*.35)*$))})}for(let L=Ee.length-1;L>=0;L--){let n=Ee[L];n[2]+=3.8*i,n[4]*=.96,n[4]<.012||n[2]>n[3]?Ee.splice(L,1):pe(n[0],n[1],n[2],Me,n[4],1.2)}},ye=()=>{B()&&_e(R,0)},We=e=>{if(h)return;let i=F(0,l.speed??1);R+=(_?Q(.05,(e-_)*.001):.016)*i,_=e,U&&c>0&&p>0&&_e(R,i),D=B()?0:requestAnimationFrame(We)},Ye=()=>{h||(B()?(D&&cancelAnimationFrame(D),D=0,_e(R,0)):D||(_=0,D=requestAnimationFrame(We)))},xe=[],be=(e,i,u)=>{s.addEventListener(e,i,u),xe.push(()=>s.removeEventListener(e,i))};be("mousemove",e=>{if(l.interactive===!1)return;let i=Le();q=e.clientX-i.left,oe=e.clientY-i.top,V=!0},{passive:!0}),be("mouseleave",()=>V=!1),be("touchmove",e=>{if(l.interactive===!1||!e.touches[0])return;let i=Le();q=e.touches[0].clientX-i.left,oe=e.touches[0].clientY-i.top,V=!0},{passive:!0}),be("touchend",()=>V=!1,{passive:!0}),be("click",e=>{let i=l.ignoreClickSelector??xo;if(l.interactive===!1||i&&e.target?.closest?.(i))return;let u=Le();je(e.clientX-u.left,e.clientY-u.top),ye()});let Xe=()=>{Fe(),ye()};if(typeof ResizeObserver<"u"){let e=new ResizeObserver(Xe);e.observe(s),xe.push(()=>e.disconnect())}if(typeof IntersectionObserver<"u"){let e=new IntersectionObserver(i=>U=i[0]?.isIntersecting??!0);e.observe(s),xe.push(()=>e.disconnect())}if(typeof MutationObserver<"u"){let e=new MutationObserver(ye);e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-surface","data-theme","class"]}),xe.push(()=>e.disconnect())}return Fe(),Ye(),{canvas:y,container:s,getMode:()=>f,setMode(e){if(x().includes(e)){if(f=e,l.storageKey)try{localStorage.setItem(l.storageKey,e)}catch{}e==="manifold"&&H.forEach((i,u)=>{i[2]=i[3]=0,Pe[u].length=0}),l.onModeChange?.(e),ye()}},setCoreOptions(e){let i=e.protectSelectors!==void 0||e.protectMaxWidthRatio!==void 0;l={...l,...e},x().includes(f)?e.mode&&x().includes(e.mode)&&e.mode!==f&&this.setMode(e.mode):this.setMode(x()[0]),i&&Fe(),Ye()},getTextShieldBounds:()=>me?{x1:ne,y1:C,x2:M,y2:K,pad:F(1,l.protectPadding??28)}:null,pulse(e,i){je(e??c*.62,i??p*.45),ye()},resize:Xe,destroy(){h||(h=!0,D&&cancelAnimationFrame(D),xe.forEach(e=>e()),t||y.remove())}}}var Ne={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(\u03B8)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page."},dag:{code:"02",label:"Multi-Agent DAG",meta:"Graph",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},ensemble:{code:"03",label:"6-Agent Ring",meta:"IEEE",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}},Ae="https://github.com/Barqawiz/neural-canvas",Be="neural-canvas \xB7 github.com/Barqawiz/neural-canvas \u2197";function Te(m,a="manifold"){let o;return m?Array.isArray(m)?o=le.filter(t=>m.includes(t)):o=le.filter(t=>m[t]!==!1):o=[...le],o.length||(o=[le.includes(a)?a:"manifold"]),o}function Re(m){return m==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(\u03B8)</text>
    </svg>`:m==="dag"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
  </svg>`}var co="neural-canvas-ui-styles";function Ue(){if(typeof document>"u"||document.getElementById(co))return;let m=document.createElement("style");m.id=co,m.textContent=`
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
`,document.head.appendChild(m)}function Oe(m,a){let o=Ne[m],t=a?.[m]||{};return{code:t.code??o.code,label:t.label??o.label,meta:t.meta??o.meta,tag:t.tag??o.tag,descriptionHtml:t.descriptionHtml??o.descriptionHtml,linkLabel:t.linkLabel??o.linkLabel,linkUrl:t.linkUrl===!1?void 0:t.linkUrl??o.linkUrl}}function lo(m){Ue();let a={...m},o=()=>{if(a.mountTarget){let h=typeof a.mountTarget=="string"?m.host.querySelector(a.mountTarget)||document.querySelector(a.mountTarget):a.mountTarget;if(h)return h}return m.host},t=document.createElement("div");t.setAttribute("data-manifold-ignore","");let s=document.createElement("div");s.className="mc-backdrop",s.hidden=!0,document.body.appendChild(s);let y,d;function l(){t.classList.remove("open");let h=t.querySelector(".mc-trigger");h&&h.setAttribute("aria-expanded","false")}function x(){a.showHowTo&&(l(),s.hidden=!1,document.body.style.overflow="hidden",s.querySelector("[data-mc-close]")?.focus())}function f(){s.hidden||(s.hidden=!0,document.body.style.overflow="")}function B(){let h=o();getComputedStyle(h).position==="static"&&(h.style.position="relative"),t.parentNode!==h&&h.insertBefore(t,h.firstChild),t.className=a.tunerClassName?`mc-tuner ${a.tunerClassName}`:"mc-tuner",t.hidden=!a.showSettings;let D=a.getMode(),_=Oe(D,a.modeConfig),R=a.howToConfig||{},G=a.enabledModes.map(C=>{let M=Oe(C,a.modeConfig),K=C===D;return`<button type="button" role="menuitemradio" class="mc-opt${K?" active":""}" data-mc-mode="${C}" aria-checked="${K}">
          <span class="mc-opt-left"><code>${M.code}</code><strong>${M.label}</strong></span>
          <span class="mc-opt-meta">${M.meta}</span>
        </button>`}).join(""),q=a.showHowTo?`<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${R.menuLabel||"How It Works"}</strong></span>
           <span class="mc-opt-meta">${R.menuMeta||"Guide \u2192"}</span>
         </button>`:"";t.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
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
      </div>`;let oe=t.querySelector(".mc-trigger");if(oe?.addEventListener("click",C=>{if(C.stopPropagation(),clearTimeout(y),clearTimeout(d),t.classList.remove("peeking"),a.enabledModes.length<=1&&!a.showHowTo)return;let M=!t.classList.contains("open");t.classList.toggle("open",M),oe.setAttribute("aria-expanded",String(M))}),t.querySelectorAll("[data-mc-mode]").forEach(C=>{C.addEventListener("click",M=>{M.stopPropagation();let K=C.dataset.mcMode;a.onSelectMode(K),l()})}),t.querySelector("[data-mc-open-howto]")?.addEventListener("click",C=>{C.stopPropagation(),x()}),!a.showHowTo){f(),s.innerHTML="";return}let V=R.title||"How the Hero Simulations Work",ge=R.kicker||"Data Science & Multi-Agent Concepts",de=R.repoUrl===!1?"":R.repoUrl||Ae,te=R.repoLabel||Be,me=a.enabledModes.map(C=>{let M=Oe(C,a.modeConfig),K=M.linkUrl&&M.linkLabel?`<a class="mc-link" href="${M.linkUrl}" target="_blank" rel="noopener">${M.linkLabel}</a>`:"";return`<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${M.code}</code> <strong>${M.label}</strong></span>
              <span class="mc-tag">${M.tag}</span>
            </div>
            ${Re(C)}
            <p>${M.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${K}
            <button type="button" class="mc-try" data-mc-try="${C}">Preview ${M.code} \u2192</button>
          </div>
        </article>`}).join(""),ne=de?`<div class="mc-foot">
           <a class="mc-repo-link" href="${de}" target="_blank" rel="noopener">${te}</a>
         </div>`:"";s.innerHTML=`<div class="mc-modal" data-cols="${a.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${V}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${ge}</span>
            <h3>${V}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide"><span class="mc-close-esc">ESC</span><span class="mc-close-touch">Close</span></button>
        </div>
        <div class="mc-grid">${me}</div>
        ${ne}
      </div>`,s.querySelector("[data-mc-close]")?.addEventListener("click",f),s.querySelectorAll("[data-mc-try]").forEach(C=>{C.addEventListener("click",()=>{let M=C.dataset.mcTry;f(),a.onSelectMode(M)})})}B(),a.showSettings&&a.peekOnLoad&&(y=setTimeout(()=>{t.classList.contains("open")||(t.classList.add("peeking"),d=setTimeout(()=>t.classList.remove("peeking"),2800))},950));let c=h=>{h.target===s&&f()},p=h=>{t.classList.contains("open")&&!t.contains(h.target)&&l()},U=h=>{h.key==="Escape"&&(s.hidden?t.classList.contains("open")&&l():(h.preventDefault(),f()))};return s.addEventListener("click",c),document.addEventListener("click",p),document.addEventListener("keydown",U),{sync(h){let D=Oe(h,a.modeConfig),_=t.querySelector(".mc-code"),R=t.querySelector(".mc-slip");_&&(_.textContent=D.code),R&&(R.textContent="\xB7 "+D.label),t.querySelectorAll("[data-mc-mode]").forEach(G=>{let q=G.dataset.mcMode===h;G.classList.toggle("active",q),G.setAttribute("aria-checked",String(q))})},update(h){a={...a,...h},B()},openHowTo:x,closeHowTo:f,destroy(){clearTimeout(y),clearTimeout(d),f(),s.removeEventListener("click",c),document.removeEventListener("click",p),document.removeEventListener("keydown",U),t.remove(),s.remove()}}}function mo(m,a={}){let o={showSettings:!0,showHowTo:!0,peekOnLoad:!0,...a},t=Te(o.modes,o.mode||"manifold"),s=!1;if(o.storageKey&&typeof window<"u")try{let x=window.localStorage.getItem(o.storageKey);s=!!(x&&t.includes(x))}catch{}let y=null,d=so(m,{...o,allowedModes:t,onModeChange:x=>{y?.sync(x),o.onModeChange?.(x)}}),l=typeof o.reducedMotion=="boolean"?o.reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return y=lo({host:d.container,mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,getMode:()=>d.getMode(),onSelectMode:x=>d.setMode(x),enabledModes:t,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:o.peekOnLoad!==!1&&!s&&!l,modeConfig:o.modeConfig,howToConfig:o.howToConfig}),{canvas:d.canvas,container:d.container,getMode:()=>d.getMode(),getEnabledModes:()=>[...t],setMode(x){d.setMode(x)},setOptions(x){let f=x.mode!==void 0;o={...o,...x},t=Te(o.modes,f?o.mode:d.getMode());let{mode:B,...c}=o;d.setCoreOptions({...c,...f?{mode:x.mode}:{},allowedModes:t,onModeChange:p=>{y?.sync(p),o.onModeChange?.(p)}}),y?.update({mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,enabledModes:t,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:!1,modeConfig:o.modeConfig,howToConfig:o.howToConfig})},openHowTo:()=>y?.openHowTo(),closeHowTo:()=>y?.closeHowTo(),getTextShieldBounds:()=>d.getTextShieldBounds(),pulse:(x,f)=>d.pulse(x,f),resize:()=>d.resize(),destroy(){y?.destroy(),d.destroy()}}}import{jsx as P,jsxs as X}from"react/jsx-runtime";function bo(m){let{mode:a,...o}=m;try{return JSON.stringify(o)}catch{return String(Date.now())}}function Mo({className:m,style:a,children:o,onReady:t,...s}){let y=De(null),d=De(null),l=bo(s),x=De(s.mode),f=De(l);return ze(()=>{if(!y.current)return;let B=mo(y.current,s);return d.current=B,x.current=s.mode,f.current=l,t?.(B),()=>{B.destroy(),d.current=null}},[]),ze(()=>{let B=d.current;if(!B)return;let c=s.mode!==x.current,p=l!==f.current;if(!(!c&&!p))if(x.current=s.mode,f.current=l,c)B.setOptions(s);else{let{mode:U,...h}=s;B.setOptions(h)}},[s.mode,l]),P("div",{ref:y,className:m,style:{position:"relative",overflow:"hidden",...a},children:P("div",{style:{position:"relative",zIndex:1},children:o})})}var Io=Mo;function Oo({open:m,onClose:a,onSelectMode:o,modes:t,modeConfig:s,howToConfig:y}){if(ze(()=>{Ue()},[]),ze(()=>{if(!m)return;let c=document.body.style.overflow;document.body.style.overflow="hidden";let p=U=>{U.key==="Escape"&&a()};return document.addEventListener("keydown",p),()=>{document.body.style.overflow=c,document.removeEventListener("keydown",p)}},[m,a]),!m)return null;let d=Te(t),l=y?.title||"How the Hero Simulations Work",x=y?.kicker||"Data Science & Multi-Agent Concepts",f=y?.repoUrl===!1?"":y?.repoUrl||Ae,B=y?.repoLabel||Be;return P("div",{className:"mc-backdrop",onClick:c=>{c.target===c.currentTarget&&a()},children:X("div",{className:"mc-modal","data-cols":d.length,role:"dialog","aria-modal":"true","aria-label":l,children:[X("div",{className:"mc-head",children:[X("div",{children:[P("span",{className:"mc-kicker",children:x}),P("h3",{children:l})]}),X("button",{type:"button",className:"mc-close",onClick:a,children:[P("span",{className:"mc-close-esc",children:"ESC"}),P("span",{className:"mc-close-touch",children:"Close"})]})]}),P("div",{className:"mc-grid",children:d.map(c=>{let p=Ne[c],U=s?.[c]||{},h=U.code??p.code,D=U.label??p.label,_=U.tag??p.tag,R=U.descriptionHtml??p.descriptionHtml,G=U.linkLabel??p.linkLabel,q=U.linkUrl===!1?void 0:U.linkUrl??p.linkUrl;return X("article",{className:"mc-card",children:[X("div",{children:[X("div",{className:"mc-card-top",children:[X("span",{children:[P("code",{children:h})," ",P("strong",{children:D})]}),P("span",{className:"mc-tag",children:_})]}),P("div",{dangerouslySetInnerHTML:{__html:Re(c)}}),P("p",{dangerouslySetInnerHTML:{__html:R}})]}),X("div",{className:"mc-actions",children:[q&&G?P("a",{className:"mc-link",href:q,target:"_blank",rel:"noopener",children:G}):null,X("button",{type:"button",className:"mc-try",onClick:()=>{a(),o?.(c)},children:["Preview ",h," \u2192"]})]})]},c)})}),f?P("div",{className:"mc-foot",children:P("a",{className:"mc-repo-link",href:f,target:"_blank",rel:"noopener",children:B})}):null]})})}export{Io as ManifoldCanvas,Mo as NeuralCanvas,Oo as SimulationExplainer};
