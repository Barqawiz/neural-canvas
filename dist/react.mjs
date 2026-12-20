import{useEffect as Re,useRef as mo}from"react";var{cos:ie,sin:se,max:z,min:X,hypot:ke,random:K,floor:_e,abs:oo,exp:to,atan2:uo,round:Ge,PI:ro}=Math,we=ro*2,ce=["manifold","dag","ensemble"],go=[[[30,67,110],[194,65,12],[132,126,114]],[[124,168,216],[232,114,70],[118,122,132]]],vo=[3,4,5,4,2],ho=[[.6,.42,1.08,.044,.115,.3],[.32,.66,.78,.052,-.095,2.1],[.76,.74,.72,.038,.088,3.7],[.22,.24,.62,.042,.102,5]],yo=[0,65,18,66,35,16675,19,67,67,19,4675,35,66,18,65,0],xo="a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner",ao=(d,i,o)=>z(i,X(o,d)),no=(d,i)=>`rgba(${d[0]},${d[1]},${d[2]},${i.toFixed(3)})`;function He(d,i){if(!d)return i;if(Array.isArray(d))return d.map(n=>ao(Ge(n),0,255));let o=d.trim().replace(/^#/,"");if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(o)){let n=parseInt(o.length===3?o.replace(/./g,"$&$&"):o,16);return[n>>16&255,n>>8&255,n&255]}let t=d.match(/\d+/g);return t&&t.length>2?[+t[0]&255,+t[1]&255,+t[2]&255]:i}function io(d,i={}){if(typeof document>"u")throw new Error("browser DOM required");let o=typeof d=="string"?document.querySelector(d):d;if(!o)throw new Error(`Target not found: ${d}`);let t=o instanceof HTMLCanvasElement,n=t?i.container||o.parentElement||document.body:o,v=t?o:document.createElement("canvas");t||(v.setAttribute("aria-hidden","true"),v.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",getComputedStyle(n).position==="static"&&(n.style.position="relative"),n.prepend(v));let c=v.getContext("2d"),l={protectSelectors:["h1","[data-manifold-protect]"],...i},b=()=>l.allowedModes&&l.allowedModes.length?l.allowedModes:ce,h=l.mode&&b().includes(l.mode)?l.mode:b()[0];if(l.storageKey)try{let e=localStorage.getItem(l.storageKey);b().includes(e)&&(h=e)}catch{}let Y=()=>typeof l.reducedMotion=="boolean"?l.reducedMotion:!!matchMedia?.("(prefers-reduced-motion: reduce)").matches,m=0,p=0,D=!0,y=!1,R=0,F=0,B=0,_=h==="manifold"?1:.35,j=-999,le=-999,ee=!1,ge=.72,de=.44,oe=0,me=!1,te=0,C=0,M=0,G=0,H=[],Ue=[];vo.forEach((e,s)=>{for(let f=0;f<e;f++){let x=.08+s*.21+(K()-.5)*.02,u=.16+(f+.5)/e*.68+(K()-.5)*.025;H.push([x,u,0,0,x,u,H.length<7?2.6:1.9,K()*.25,K()*we,s]),Ue.push([])}});let qe=[];for(let e=0;e<4;e++){let s=[],f=[];H.forEach((x,u)=>x[9]===e?s.push(u):x[9]===e+1&&f.push(u)),s.forEach(x=>f.slice().sort((u,O)=>oo(H[u][5]-H[x][5])-oo(H[O][5]-H[x][5])).slice(0,2).forEach(u=>qe.push([x,u])))}let De=[];for(let e=1;e<=6;e++)De.push([e,0],[e,e%6+1]);for(let e=7;e<18;e++)De.push([e,1+(e-7)%6]);let po=Array.from({length:10},(e,s)=>[s,K(),.004+K()*.0022,s%3?0:1]),Te=[],ve=new Float32Array(1479),Pe=()=>n.getBoundingClientRect(),he=(e,s,f)=>{let x=oe>.01?.96*oe*to(-((e-ge)**2+(s-de)**2)/.056):0;for(let u of ho)x+=u[2]*to(-((e-u[0]-ie(f*u[4]+u[5])*.062)**2+(s-u[1]-se(f*u[4]*1.12+u[5])*.062)**2)/(2*u[3]));return x},Ee=(e,s,f,x)=>{c.strokeStyle=no(e,s),c.lineWidth=f,c.beginPath(),x(),c.stroke()},pe=(e,s,f,x,u,O)=>{O?Ee(x,u,O,()=>c.arc(e,s,f,0,we)):(c.fillStyle=no(x,u),c.beginPath(),c.arc(e,s,f,0,we),c.fill())},ze=()=>{let e=X(devicePixelRatio||1,2);m=n.clientWidth||v.clientWidth||0,p=n.clientHeight||v.clientHeight||0,m>0&&p>0&&(v.width=Ge(m*e),v.height=Ge(p*e),c.setTransform(e,0,0,e,0,0)),me=!1;let s=l.protectSelectors,f=s?(Array.isArray(s)?s.join(","):s).trim():"";if(!f||m<=0||p<=0)return;let x=Pe(),u=1e9,O=1e9,Q=-1e9,Z=-1e9;try{n.querySelectorAll(f).forEach(Le=>{let W=Le.getBoundingClientRect();W.width>0&&W.height>0&&(u=X(u,W.left-x.left),O=X(O,W.top-x.top),Q=z(Q,W.right-x.left),Z=z(Z,W.bottom-x.top))})}catch{}u<Q&&O<Z&&(te=z(0,u),C=z(0,O),M=X(m>760?m*(l.protectMaxWidthRatio??.62):m,Q),G=X(p,Z),me=M>te&&G>C)},Ke=(e,s)=>{Te.push([e,s,4,z(m,p)*.46,.38]);for(let f of H){let x=ke(f[0]*m-e,f[1]*p-s);if(x<240&&(f[7]=.9),h==="manifold"){let u=uo(f[1]*p-s,f[0]*m-e),O=z(0,1-x/300)*.0045;f[2]+=ie(u)*O,f[3]+=se(u)*O}}},$e=(e,s)=>{if(m<=0||p<=0)return;let f=l.interactive!==!1,x=ao(l.protectStrength??.44,0,1),u=z(1,l.protectPadding??28),O=(L,r)=>!me||x>.999||L<te-u||L>M+u||r<C-u||r>G+u?1:x+(1-x)*X(1,ke(z(0,te-L,L-M),z(0,C-r,r-G))/u);f&&ee?(ge+=(j/m-ge)*.075,de+=(le/p-de)*.075,oe+=(1-oe)*.065):oe*=.96;let Q=l.theme||"auto",Z=document.documentElement,Le=Z.dataset.surface||Z.dataset.theme||"",W=go[Q==="lab"||Q==="dark"||Q==="auto"&&(Le==="lab"||Le==="dark"||Z.classList.contains("dark")||document.body?.classList.contains("dark"))?1:0],fe=He(l.colors?.primary,W[0]),be=He(l.colors?.accent,W[1]),fo=He(l.colors?.line,W[2]);c.clearRect(0,0,m,p),_+=((h==="manifold"?1:.35)-_)*.06;let Ve=_*z(0,l.contourOpacity??1);if(Ve>.005){for(let w=0;w<=28;w++)for(let a=0;a<=50;a++)ve[w*51+a]=he(a/50,w/28,e);let L=h==="manifold"?[.24,.4,.57,.75,.95,1.16]:[.42,.78],r=m/50,k=p/28;L.forEach((w,a)=>{let g=a>=L.length-2,T=a>=L.length-4&&!g,S=g?be:T?fe:fo,P=(g?.33:T?.25:.18)*Ve;if(!(P<.012))for(let I=0;I<28;I++){let N=I*51,A=I*k,U=A+k;for(let E=0;E<50;E++){let q=ve[N+E],ne=ve[N+E+1],ue=ve[N+52+E],V=ve[N+51+E],re=yo[(q>=w?1:0)|(ne>=w?2:0)|(ue>=w?4:0)|(V>=w?8:0)];if(!re)continue;let ae=E*r,Xe=ae+r,Je=P*O((ae+Xe)*.5,(A+U)*.5);if(Je<.008)continue;let Qe=[[ae+(w-q)/(ne-q||1e-5)*r,A],[Xe,A+(w-ne)/(ue-ne||1e-5)*k],[ae+(w-V)/(ue-V||1e-5)*r,U],[ae,A+(w-q)/(V-q||1e-5)*k]];Ee(S,Je,g?1.35:1.08,()=>{for(;re;re>>=8){let Ze=Qe[(re>>4&15)-1],eo=Qe[(re&15)-1];c.moveTo(Ze[0],Ze[1]),c.lineTo(eo[0],eo[1])}})}}})}let Me=Y();if(h==="manifold")for(let L=0;L<14;L++){let r=H[L],k=Ue[L];if(Me)k.length||k.push([r[0]*m,r[1]*p]);else{let g=(he(r[0]+.01,r[1],e)-he(r[0]-.01,r[1],e))*50,T=(he(r[0],r[1]+.01,e)-he(r[0],r[1]-.01,e))*50;if(r[2]=r[2]*.915+(g*24e-5+ie(e*.65+r[8])*3e-5)*s,r[3]=r[3]*.915+(T*24e-5+se(e*.65+r[8])*3e-5)*s,r[0]+=r[2],r[1]+=r[3],(ke(r[2],r[3])<1e-4||r[0]<.03||r[0]>.97||r[1]<.05||r[1]>.95)&&(K()<.022||r[0]<.01||r[0]>.99||r[1]<.02||r[1]>.98)){let S=K()*we;r[0]=.54+ie(S)*(.3+K()*.14),r[1]=.48+se(S)*(.3+K()*.12),r[2]=r[3]=0,k.length=0}k.push([r[0]*m,r[1]*p]),k.length>16&&k.shift(),r[7]*=.96}if(!k.length)continue;let w=L%3?fe:be;for(let g=1;g<k.length;g++){let T=g/k.length;Ee(w,T*.38*O(k[g][0],k[g][1]),1+T*1.1,()=>{c.moveTo(k[g-1][0],k[g-1][1]),c.lineTo(k[g][0],k[g][1])})}let a=k[k.length-1];pe(a[0],a[1],2.35,w,.58*O(a[0],a[1]))}else{let L=m>860?.64:.5,r=.23/z(1.05,m/p*.62),k=a=>{let g=(a-1)/6*we+e*.045;return[L+ie(g)*r,.45+se(g)*.23]};H.forEach((a,g)=>{let T=a[4],S=a[5];if(h==="ensemble")if(!g)T=L,S=.45;else if(g<=6)[T,S]=k(g);else{let N=1+(g-7)%6,[A,U]=k(N),E=_e((g-7)/6)*ro-e*.09+N;T=A+ie(E)*r*.38,S=U+se(E)*.0874}let P=T+(Me?0:ie(e*.72+a[8])*.0055),I=S+(Me?0:se(e*.65+a[8])*.0065);if(f&&ee){let N=j-a[0]*m,A=le-a[1]*p,U=ke(N,A);if(U<200&&U>1){let E=(1-U/200)*.024;P+=N/m*E,I+=A/p*E}}Me?(a[0]=P,a[1]=I):(a[2]=(a[2]+(P-a[0])*.075)*.77,a[3]=(a[3]+(I-a[1])*.075)*.77,a[0]+=a[2],a[1]+=a[3],a[7]*=.95)});let w=h==="ensemble"?De:qe;if(h==="ensemble"){let a=H[0][0]*m,g=H[0][1]*p;c.save(),c.setLineDash([4,5]),pe(a,g,ke(H[1][0]*m-a,H[1][1]*p-g),fe,.16,1.1),c.restore()}for(let[a,g]of w){let T=H[a],S=H[g],P=T[0]*m,I=T[1]*p,N=S[0]*m,A=S[1]*p,U=(P+N)*.5;Ee(fe,(.175+z(T[7],S[7])*.18)*O(U,(I+A)*.5),1.15,()=>{c.moveTo(P,I),h==="dag"?c.bezierCurveTo(U,I,U,A,N,A):c.lineTo(N,A)})}if(!Me)for(let a of po){let g=w[a[0]%w.length];if((a[1]+=a[2]*s)>=1){a[1]=0,H[g[1]][7]=.85;let V=[];w.forEach((re,ae)=>re[0]===g[1]&&V.push(ae)),a[0]=V.length?V[_e(K()*V.length)]:_e(K()*w.length)}let T=w[a[0]%w.length],S=H[T[0]],P=H[T[1]],I=S[0]*m,N=S[1]*p,A=P[0]*m,U=P[1]*p,E=a[1],q=1-E,ne=h==="dag"?q**3*I+3*q*E*((I+A)*.5)+E**3*A:I+(A-I)*E,ue=h==="dag"?q**3*N+3*q*q*E*N+3*q*E*E*U+E**3*U:N+(U-N)*E;pe(ne,ue,2.45,a[3]?be:fe,.72*O(ne,ue))}H.forEach((a,g)=>{let T=a[0]*m,S=a[1]*p,P=O(T,S),I=!g||a[7]>.45?be:fe;a[7]>.18&&pe(T,S,a[6]+2.5+(1-a[7])*4,I,a[7]*.28*P,1),pe(T,S,a[6],I,X(.75,(.4+a[7]*.35)*P))})}for(let L=Te.length-1;L>=0;L--){let r=Te[L];r[2]+=3.8*s,r[4]*=.96,r[4]<.012||r[2]>r[3]?Te.splice(L,1):pe(r[0],r[1],r[2],be,r[4],1.2)}},ye=()=>{Y()&&$e(B,0)},je=e=>{if(y)return;let s=z(0,l.speed??1);B+=(F?X(.05,(e-F)*.001):.016)*s,F=e,D&&m>0&&p>0&&$e(B,s),R=Y()?0:requestAnimationFrame(je)},We=()=>{y||(Y()?(R&&cancelAnimationFrame(R),R=0,$e(B,0)):R||(F=0,R=requestAnimationFrame(je)))},xe=[],Fe=(e,s,f)=>{n.addEventListener(e,s,f),xe.push(()=>n.removeEventListener(e,s))};Fe("mousemove",e=>{if(l.interactive===!1)return;let s=Pe();j=e.clientX-s.left,le=e.clientY-s.top,ee=!0},{passive:!0}),Fe("mouseleave",()=>ee=!1),Fe("click",e=>{let s=l.ignoreClickSelector??xo;if(l.interactive===!1||s&&e.target?.closest?.(s))return;let f=Pe();Ke(e.clientX-f.left,e.clientY-f.top),ye()});let Ye=()=>{ze(),ye()};if(typeof ResizeObserver<"u"){let e=new ResizeObserver(Ye);e.observe(n),xe.push(()=>e.disconnect())}if(typeof IntersectionObserver<"u"){let e=new IntersectionObserver(s=>D=s[0]?.isIntersecting??!0);e.observe(n),xe.push(()=>e.disconnect())}if(typeof MutationObserver<"u"){let e=new MutationObserver(ye);e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-surface","data-theme","class"]}),xe.push(()=>e.disconnect())}return ze(),We(),{canvas:v,container:n,getMode:()=>h,setMode(e){if(b().includes(e)){if(h=e,l.storageKey)try{localStorage.setItem(l.storageKey,e)}catch{}e==="manifold"&&H.forEach((s,f)=>{s[2]=s[3]=0,Ue[f].length=0}),l.onModeChange?.(e),ye()}},setCoreOptions(e){let s=e.protectSelectors!==void 0||e.protectMaxWidthRatio!==void 0;l={...l,...e},b().includes(h)?e.mode&&b().includes(e.mode)&&e.mode!==h&&this.setMode(e.mode):this.setMode(b()[0]),s&&ze(),We()},getTextShieldBounds:()=>me?{x1:te,y1:C,x2:M,y2:G,pad:z(1,l.protectPadding??28)}:null,pulse(e,s){Ke(e??m*.62,s??p*.45),ye()},resize:Ye,destroy(){y||(y=!0,R&&cancelAnimationFrame(R),xe.forEach(e=>e()),t||v.remove())}}}var Ie={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(\u03B8)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page."},dag:{code:"02",label:"Multi-Agent DAG",meta:"Graph",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},ensemble:{code:"03",label:"6-Agent Ring",meta:"IEEE",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}},Oe="https://github.com/Barqawiz/neural-canvas",Ne="Header animation module \xB7 github.com/Barqawiz/neural-canvas \u2197";function Ce(d,i="manifold"){let o;return d?Array.isArray(d)?o=ce.filter(t=>d.includes(t)):o=ce.filter(t=>d[t]!==!1):o=[...ce],o.length||(o=[ce.includes(i)?i:"manifold"]),o}function Ae(d){return d==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
      <ellipse cx="132" cy="58" rx="72" ry="41" fill="none" stroke="var(--mc-line)" stroke-width="1.3" />
      <ellipse cx="135" cy="58" rx="51" ry="29" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.4" stroke-width="1.4" />
      <ellipse cx="138" cy="58" rx="31" ry="17.5" fill="none" stroke="var(--mc-primary)" stroke-opacity="0.75" stroke-width="1.5" />
      <ellipse cx="140" cy="58" rx="13" ry="7.5" fill="none" stroke="var(--mc-accent)" stroke-width="1.7" />
      <circle cx="140" cy="58" r="3.4" fill="var(--mc-accent)" />
      <path d="M 28 25 C 62 31, 94 48, 135 57" fill="none" stroke="var(--mc-primary)" stroke-width="1.8" class="mc-flow" />
      <circle cx="28" cy="25" r="3.4" fill="var(--mc-primary)" />
      <text x="12" y="16" fill="var(--mc-muted)" font-size="10.5" font-family="var(--mc-mono)">High error</text>
      <text x="114" y="114" fill="var(--mc-ink)" font-size="10.5" font-family="var(--mc-mono)">Min L(\u03B8)</text>
    </svg>`:d==="dag"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
  </svg>`}var so="neural-canvas-ui-styles";function Be(){if(typeof document>"u"||document.getElementById(so))return;let d=document.createElement("style");d.id=so,d.textContent=`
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
.mc-tuner.peeking .mc-slip { max-width: 135px; opacity: 1; }
@media (hover: hover) {
  .mc-tuner:not(.open) .mc-trigger:hover .mc-slip { max-width: 135px; opacity: 1; }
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
`,document.head.appendChild(d)}function Se(d,i){let o=Ie[d],t=i?.[d]||{};return{code:t.code??o.code,label:t.label??o.label,meta:t.meta??o.meta,tag:t.tag??o.tag,descriptionHtml:t.descriptionHtml??o.descriptionHtml,linkLabel:t.linkLabel??o.linkLabel,linkUrl:t.linkUrl===!1?void 0:t.linkUrl??o.linkUrl}}function co(d){Be();let i={...d},o=()=>{if(i.mountTarget){let y=typeof i.mountTarget=="string"?d.host.querySelector(i.mountTarget)||document.querySelector(i.mountTarget):i.mountTarget;if(y)return y}return d.host},t=document.createElement("div");t.setAttribute("data-manifold-ignore","");let n=document.createElement("div");n.className="mc-backdrop",n.hidden=!0,document.body.appendChild(n);let v,c;function l(){t.classList.remove("open");let y=t.querySelector(".mc-trigger");y&&y.setAttribute("aria-expanded","false")}function b(){i.showHowTo&&(l(),n.hidden=!1,document.body.style.overflow="hidden",n.querySelector("[data-mc-close]")?.focus())}function h(){n.hidden||(n.hidden=!0,document.body.style.overflow="")}function Y(){let y=o();getComputedStyle(y).position==="static"&&(y.style.position="relative"),t.parentNode!==y&&y.insertBefore(t,y.firstChild),t.className=i.tunerClassName?`mc-tuner ${i.tunerClassName}`:"mc-tuner",t.hidden=!i.showSettings;let R=i.getMode(),F=Se(R,i.modeConfig),B=i.howToConfig||{},_=i.enabledModes.map(C=>{let M=Se(C,i.modeConfig),G=C===R;return`<button type="button" role="menuitemradio" class="mc-opt${G?" active":""}" data-mc-mode="${C}" aria-checked="${G}">
          <span class="mc-opt-left"><code>${M.code}</code><strong>${M.label}</strong></span>
          <span class="mc-opt-meta">${M.meta}</span>
        </button>`}).join(""),j=i.showHowTo?`<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${B.menuLabel||"How It Works"}</strong></span>
           <span class="mc-opt-meta">${B.menuMeta||"Guide \u2192"}</span>
         </button>`:"";t.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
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
      </div>`;let le=t.querySelector(".mc-trigger");if(le?.addEventListener("click",C=>{if(C.stopPropagation(),clearTimeout(v),clearTimeout(c),t.classList.remove("peeking"),i.enabledModes.length<=1&&!i.showHowTo)return;let M=!t.classList.contains("open");t.classList.toggle("open",M),le.setAttribute("aria-expanded",String(M))}),t.querySelectorAll("[data-mc-mode]").forEach(C=>{C.addEventListener("click",M=>{M.stopPropagation();let G=C.dataset.mcMode;i.onSelectMode(G),l()})}),t.querySelector("[data-mc-open-howto]")?.addEventListener("click",C=>{C.stopPropagation(),b()}),!i.showHowTo){h(),n.innerHTML="";return}let ee=B.title||"How the Hero Simulations Work",ge=B.kicker||"Data Science & Multi-Agent Concepts",de=B.repoUrl===!1?"":B.repoUrl||Oe,oe=B.repoLabel||Ne,me=i.enabledModes.map(C=>{let M=Se(C,i.modeConfig),G=M.linkUrl&&M.linkLabel?`<a class="mc-link" href="${M.linkUrl}" target="_blank" rel="noopener">${M.linkLabel}</a>`:"";return`<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${M.code}</code> <strong>${M.label}</strong></span>
              <span class="mc-tag">${M.tag}</span>
            </div>
            ${Ae(C)}
            <p>${M.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${G}
            <button type="button" class="mc-try" data-mc-try="${C}">Preview ${M.code} \u2192</button>
          </div>
        </article>`}).join(""),te=de?`<div class="mc-foot">
           <a class="mc-repo-link" href="${de}" target="_blank" rel="noopener">${oe}</a>
         </div>`:"";n.innerHTML=`<div class="mc-modal" data-cols="${i.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${ee}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${ge}</span>
            <h3>${ee}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide">ESC</button>
        </div>
        <div class="mc-grid">${me}</div>
        ${te}
      </div>`,n.querySelector("[data-mc-close]")?.addEventListener("click",h),n.querySelectorAll("[data-mc-try]").forEach(C=>{C.addEventListener("click",()=>{let M=C.dataset.mcTry;h(),i.onSelectMode(M)})})}Y(),i.showSettings&&i.peekOnLoad&&(v=setTimeout(()=>{t.classList.contains("open")||(t.classList.add("peeking"),c=setTimeout(()=>t.classList.remove("peeking"),2800))},950));let m=y=>{y.target===n&&h()},p=y=>{t.classList.contains("open")&&!t.contains(y.target)&&l()},D=y=>{y.key==="Escape"&&(n.hidden?t.classList.contains("open")&&l():(y.preventDefault(),h()))};return n.addEventListener("click",m),document.addEventListener("click",p),document.addEventListener("keydown",D),{sync(y){let R=Se(y,i.modeConfig),F=t.querySelector(".mc-code"),B=t.querySelector(".mc-slip");F&&(F.textContent=R.code),B&&(B.textContent="\xB7 "+R.label),t.querySelectorAll("[data-mc-mode]").forEach(_=>{let j=_.dataset.mcMode===y;_.classList.toggle("active",j),_.setAttribute("aria-checked",String(j))})},update(y){i={...i,...y},Y()},openHowTo:b,closeHowTo:h,destroy(){clearTimeout(v),clearTimeout(c),h(),n.removeEventListener("click",m),document.removeEventListener("click",p),document.removeEventListener("keydown",D),t.remove(),n.remove()}}}function lo(d,i={}){let o={showSettings:!0,showHowTo:!0,peekOnLoad:!0,...i},t=Ce(o.modes,o.mode||"manifold"),n=!1;if(o.storageKey&&typeof window<"u")try{let b=window.localStorage.getItem(o.storageKey);n=!!(b&&t.includes(b))}catch{}let v=null,c=io(d,{...o,allowedModes:t,onModeChange:b=>{v?.sync(b),o.onModeChange?.(b)}}),l=typeof o.reducedMotion=="boolean"?o.reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return v=co({host:c.container,mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,getMode:()=>c.getMode(),onSelectMode:b=>c.setMode(b),enabledModes:t,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:o.peekOnLoad!==!1&&!n&&!l,modeConfig:o.modeConfig,howToConfig:o.howToConfig}),{canvas:c.canvas,container:c.container,getMode:()=>c.getMode(),getEnabledModes:()=>[...t],setMode(b){c.setMode(b)},setOptions(b){o={...o,...b},t=Ce(o.modes,o.mode||c.getMode()),c.setCoreOptions({...o,allowedModes:t,onModeChange:h=>{v?.sync(h),o.onModeChange?.(h)}}),v?.update({mountTarget:o.settingsMount,tunerClassName:o.settingsClassName,enabledModes:t,showSettings:o.showSettings!==!1,showHowTo:o.showHowTo!==!1,peekOnLoad:!1,modeConfig:o.modeConfig,howToConfig:o.howToConfig})},openHowTo:()=>v?.openHowTo(),closeHowTo:()=>v?.closeHowTo(),getTextShieldBounds:()=>c.getTextShieldBounds(),pulse:(b,h)=>c.pulse(b,h),resize:()=>c.resize(),destroy(){v?.destroy(),c.destroy()}}}import{jsx as $,jsxs as J}from"react/jsx-runtime";function bo({className:d,style:i,children:o,onReady:t,...n}){let v=mo(null),c=mo(null);return Re(()=>{if(!v.current)return;let l=lo(v.current,n);return c.current=l,t?.(l),()=>{l.destroy(),c.current=null}},[]),Re(()=>{c.current?.setOptions(n)},[n.mode,n.modes,n.showSettings,n.showHowTo,n.theme,n.colors,n.protectSelectors,n.protectStrength,n.protectPadding,n.protectMaxWidthRatio,n.interactive,n.speed,n.contourOpacity,n.reducedMotion,n.storageKey,n.modeConfig,n.howToConfig]),$("div",{ref:v,className:d,style:{position:"relative",overflow:"hidden",...i},children:$("div",{style:{position:"relative",zIndex:1},children:o})})}var So=bo;function Io({open:d,onClose:i,onSelectMode:o,modes:t,modeConfig:n,howToConfig:v}){if(Re(()=>{Be()},[]),Re(()=>{if(!d)return;let m=document.body.style.overflow;document.body.style.overflow="hidden";let p=D=>{D.key==="Escape"&&i()};return document.addEventListener("keydown",p),()=>{document.body.style.overflow=m,document.removeEventListener("keydown",p)}},[d,i]),!d)return null;let c=Ce(t),l=v?.title||"How the Hero Simulations Work",b=v?.kicker||"Data Science & Multi-Agent Concepts",h=v?.repoUrl===!1?"":v?.repoUrl||Oe,Y=v?.repoLabel||Ne;return $("div",{className:"mc-backdrop",onClick:m=>{m.target===m.currentTarget&&i()},children:J("div",{className:"mc-modal","data-cols":c.length,role:"dialog","aria-modal":"true","aria-label":l,children:[J("div",{className:"mc-head",children:[J("div",{children:[$("span",{className:"mc-kicker",children:b}),$("h3",{children:l})]}),$("button",{type:"button",className:"mc-close",onClick:i,children:"ESC"})]}),$("div",{className:"mc-grid",children:c.map(m=>{let p=Ie[m],D=n?.[m]||{},y=D.code??p.code,R=D.label??p.label,F=D.tag??p.tag,B=D.descriptionHtml??p.descriptionHtml,_=D.linkLabel??p.linkLabel,j=D.linkUrl===!1?void 0:D.linkUrl??p.linkUrl;return J("article",{className:"mc-card",children:[J("div",{children:[J("div",{className:"mc-card-top",children:[J("span",{children:[$("code",{children:y})," ",$("strong",{children:R})]}),$("span",{className:"mc-tag",children:F})]}),$("div",{dangerouslySetInnerHTML:{__html:Ae(m)}}),$("p",{dangerouslySetInnerHTML:{__html:B}})]}),J("div",{className:"mc-actions",children:[j&&_?$("a",{className:"mc-link",href:j,target:"_blank",rel:"noopener",children:_}):null,J("button",{type:"button",className:"mc-try",onClick:()=>{i(),o?.(m)},children:["Preview ",y," \u2192"]})]})]},m)})}),h?$("div",{className:"mc-foot",children:$("a",{className:"mc-repo-link",href:h,target:"_blank",rel:"noopener",children:Y})}):null]})})}export{So as ManifoldCanvas,bo as NeuralCanvas,Io as SimulationExplainer};
