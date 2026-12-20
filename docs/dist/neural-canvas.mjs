var{cos:re,sin:ae,max:U,min:Y,hypot:Me,random:P,floor:Be,abs:Ye,exp:Xe,atan2:lo,round:Re,PI:Je}=Math,ke=Je*2,ie=["manifold","dag","ensemble"],mo=[[[30,67,110],[194,65,12],[132,126,114]],[[124,168,216],[232,114,70],[118,122,132]]],po=[3,4,5,4,2],fo=[[.6,.42,1.08,.044,.115,.3],[.32,.66,.78,.052,-.095,2.1],[.76,.74,.72,.038,.088,3.7],[.22,.24,.62,.042,.102,5]],uo=[0,65,18,66,35,16675,19,67,67,19,4675,35,66,18,65,0],go="a,button,input,select,textarea,video,label,[data-manifold-ignore],.hero-portrait-card,.mc-tuner",Qe=(d,i,n)=>U(i,Y(n,d)),Ve=(d,i)=>`rgba(${d[0]},${d[1]},${d[2]},${i.toFixed(3)})`;function Le(d,i){if(!d)return i;if(Array.isArray(d))return d.map(c=>Qe(Re(c),0,255));let n=d.trim().replace(/^#/,"");if(/^[0-9a-f]{3}([0-9a-f]{3})?$/i.test(n)){let c=parseInt(n.length===3?n.replace(/./g,"$&$&"):n,16);return[c>>16&255,c>>8&255,c&255]}let r=d.match(/\d+/g);return r&&r.length>2?[+r[0]&255,+r[1]&255,+r[2]&255]:i}function ze(d,i={}){if(typeof document>"u")throw new Error("browser DOM required");let n=typeof d=="string"?document.querySelector(d):d;if(!n)throw new Error(`Target not found: ${d}`);let r=n instanceof HTMLCanvasElement,c=r?i.container||n.parentElement||document.body:n,E=r?n:document.createElement("canvas");r||(E.setAttribute("aria-hidden","true"),E.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0",getComputedStyle(c).position==="static"&&(c.style.position="relative"),c.prepend(E));let s=E.getContext("2d"),l={protectSelectors:["h1","[data-manifold-protect]"],...i},M=()=>l.allowedModes&&l.allowedModes.length?l.allowedModes:ie,g=l.mode&&M().includes(l.mode)?l.mode:M()[0];if(l.storageKey)try{let e=localStorage.getItem(l.storageKey);M().includes(e)&&(g=e)}catch{}let J=()=>typeof l.reducedMotion=="boolean"?l.reducedMotion:!!matchMedia?.("(prefers-reduced-motion: reduce)").matches,u=0,h=0,pe=!0,y=!1,D=0,G=0,z=0,_=g==="manifold"?1:.35,j=-999,Q=-999,K=!1,fe=.72,se=.44,Z=0,ce=!1,ee=0,w=0,x=0,F=0,H=[],Se=[];po.forEach((e,a)=>{for(let m=0;m<e;m++){let v=.08+a*.21+(P()-.5)*.02,p=.16+(m+.5)/e*.68+(P()-.5)*.025;H.push([v,p,0,0,v,p,H.length<7?2.6:1.9,P()*.25,P()*ke,a]),Se.push([])}});let Ue=[];for(let e=0;e<4;e++){let a=[],m=[];H.forEach((v,p)=>v[9]===e?a.push(p):v[9]===e+1&&m.push(p)),a.forEach(v=>m.slice().sort((p,O)=>Ye(H[p][5]-H[v][5])-Ye(H[O][5]-H[v][5])).slice(0,2).forEach(p=>Ue.push([v,p])))}let Ie=[];for(let e=1;e<=6;e++)Ie.push([e,0],[e,e%6+1]);for(let e=7;e<18;e++)Ie.push([e,1+(e-7)%6]);let so=Array.from({length:10},(e,a)=>[a,P(),.004+P()*.0022,a%3?0:1]),we=[],ue=new Float32Array(1479),Te=()=>c.getBoundingClientRect(),ge=(e,a,m)=>{let v=Z>.01?.96*Z*Xe(-((e-fe)**2+(a-se)**2)/.056):0;for(let p of fo)v+=p[2]*Xe(-((e-p[0]-re(m*p[4]+p[5])*.062)**2+(a-p[1]-ae(m*p[4]*1.12+p[5])*.062)**2)/(2*p[3]));return v},Ce=(e,a,m,v)=>{s.strokeStyle=Ve(e,a),s.lineWidth=m,s.beginPath(),v(),s.stroke()},le=(e,a,m,v,p,O)=>{O?Ce(v,p,O,()=>s.arc(e,a,m,0,ke)):(s.fillStyle=Ve(v,p),s.beginPath(),s.arc(e,a,m,0,ke),s.fill())},Oe=()=>{let e=Y(devicePixelRatio||1,2);u=c.clientWidth||E.clientWidth||0,h=c.clientHeight||E.clientHeight||0,u>0&&h>0&&(E.width=Re(u*e),E.height=Re(h*e),s.setTransform(e,0,0,e,0,0)),ce=!1;let a=l.protectSelectors,m=a?(Array.isArray(a)?a.join(","):a).trim():"";if(!m||u<=0||h<=0)return;let v=Te(),p=1e9,O=1e9,X=-1e9,V=-1e9;try{c.querySelectorAll(m).forEach(Ee=>{let q=Ee.getBoundingClientRect();q.width>0&&q.height>0&&(p=Y(p,q.left-v.left),O=Y(O,q.top-v.top),X=U(X,q.right-v.left),V=U(V,q.bottom-v.top))})}catch{}p<X&&O<V&&(ee=U(0,p),w=U(0,O),x=Y(u>760?u*(l.protectMaxWidthRatio??.62):u,X),F=Y(h,V),ce=x>ee&&F>w)},De=(e,a)=>{we.push([e,a,4,U(u,h)*.46,.38]);for(let m of H){let v=Me(m[0]*u-e,m[1]*h-a);if(v<240&&(m[7]=.9),g==="manifold"){let p=lo(m[1]*h-a,m[0]*u-e),O=U(0,1-v/300)*.0045;m[2]+=re(p)*O,m[3]+=ae(p)*O}}},Ae=(e,a)=>{if(u<=0||h<=0)return;let m=l.interactive!==!1,v=Qe(l.protectStrength??.44,0,1),p=U(1,l.protectPadding??28),O=(L,o)=>!ce||v>.999||L<ee-p||L>x+p||o<w-p||o>F+p?1:v+(1-v)*Y(1,Me(U(0,ee-L,L-x),U(0,w-o,o-F))/p);m&&K?(fe+=(j/u-fe)*.075,se+=(Q/h-se)*.075,Z+=(1-Z)*.065):Z*=.96;let X=l.theme||"auto",V=document.documentElement,Ee=V.dataset.surface||V.dataset.theme||"",q=mo[X==="lab"||X==="dark"||X==="auto"&&(Ee==="lab"||Ee==="dark"||V.classList.contains("dark")||document.body?.classList.contains("dark"))?1:0],de=Le(l.colors?.primary,q[0]),xe=Le(l.colors?.accent,q[1]),co=Le(l.colors?.line,q[2]);s.clearRect(0,0,u,h),_+=((g==="manifold"?1:.35)-_)*.06;let Ge=_*U(0,l.contourOpacity??1);if(Ge>.005){for(let k=0;k<=28;k++)for(let t=0;t<=50;t++)ue[k*51+t]=ge(t/50,k/28,e);let L=g==="manifold"?[.24,.4,.57,.75,.95,1.16]:[.42,.78],o=u/50,b=h/28;L.forEach((k,t)=>{let f=t>=L.length-2,T=t>=L.length-4&&!f,S=f?xe:T?de:co,$=(f?.33:T?.25:.18)*Ge;if(!($<.012))for(let I=0;I<28;I++){let A=I*51,B=I*b,R=B+b;for(let C=0;C<50;C++){let N=ue[A+C],oe=ue[A+C+1],me=ue[A+52+C],W=ue[A+51+C],te=uo[(N>=k?1:0)|(oe>=k?2:0)|(me>=k?4:0)|(W>=k?8:0)];if(!te)continue;let ne=C*o,qe=ne+o,_e=$*O((ne+qe)*.5,(B+R)*.5);if(_e<.008)continue;let je=[[ne+(k-N)/(oe-N||1e-5)*o,B],[qe,B+(k-oe)/(me-oe||1e-5)*b],[ne+(k-W)/(me-W||1e-5)*o,R],[ne,B+(k-N)/(W-N||1e-5)*b]];Ce(S,_e,f?1.35:1.08,()=>{for(;te;te>>=8){let Ke=je[(te>>4&15)-1],We=je[(te&15)-1];s.moveTo(Ke[0],Ke[1]),s.lineTo(We[0],We[1])}})}}})}let be=J();if(g==="manifold")for(let L=0;L<14;L++){let o=H[L],b=Se[L];if(be)b.length||b.push([o[0]*u,o[1]*h]);else{let f=(ge(o[0]+.01,o[1],e)-ge(o[0]-.01,o[1],e))*50,T=(ge(o[0],o[1]+.01,e)-ge(o[0],o[1]-.01,e))*50;if(o[2]=o[2]*.915+(f*24e-5+re(e*.65+o[8])*3e-5)*a,o[3]=o[3]*.915+(T*24e-5+ae(e*.65+o[8])*3e-5)*a,o[0]+=o[2],o[1]+=o[3],(Me(o[2],o[3])<1e-4||o[0]<.03||o[0]>.97||o[1]<.05||o[1]>.95)&&(P()<.022||o[0]<.01||o[0]>.99||o[1]<.02||o[1]>.98)){let S=P()*ke;o[0]=.54+re(S)*(.3+P()*.14),o[1]=.48+ae(S)*(.3+P()*.12),o[2]=o[3]=0,b.length=0}b.push([o[0]*u,o[1]*h]),b.length>16&&b.shift(),o[7]*=.96}if(!b.length)continue;let k=L%3?de:xe;for(let f=1;f<b.length;f++){let T=f/b.length;Ce(k,T*.38*O(b[f][0],b[f][1]),1+T*1.1,()=>{s.moveTo(b[f-1][0],b[f-1][1]),s.lineTo(b[f][0],b[f][1])})}let t=b[b.length-1];le(t[0],t[1],2.35,k,.58*O(t[0],t[1]))}else{let L=u>860?.64:.5,o=.23/U(1.05,u/h*.62),b=t=>{let f=(t-1)/6*ke+e*.045;return[L+re(f)*o,.45+ae(f)*.23]};H.forEach((t,f)=>{let T=t[4],S=t[5];if(g==="ensemble")if(!f)T=L,S=.45;else if(f<=6)[T,S]=b(f);else{let A=1+(f-7)%6,[B,R]=b(A),C=Be((f-7)/6)*Je-e*.09+A;T=B+re(C)*o*.38,S=R+ae(C)*.0874}let $=T+(be?0:re(e*.72+t[8])*.0055),I=S+(be?0:ae(e*.65+t[8])*.0065);if(m&&K){let A=j-t[0]*u,B=Q-t[1]*h,R=Me(A,B);if(R<200&&R>1){let C=(1-R/200)*.024;$+=A/u*C,I+=B/h*C}}be?(t[0]=$,t[1]=I):(t[2]=(t[2]+($-t[0])*.075)*.77,t[3]=(t[3]+(I-t[1])*.075)*.77,t[0]+=t[2],t[1]+=t[3],t[7]*=.95)});let k=g==="ensemble"?Ie:Ue;if(g==="ensemble"){let t=H[0][0]*u,f=H[0][1]*h;s.save(),s.setLineDash([4,5]),le(t,f,Me(H[1][0]*u-t,H[1][1]*h-f),de,.16,1.1),s.restore()}for(let[t,f]of k){let T=H[t],S=H[f],$=T[0]*u,I=T[1]*h,A=S[0]*u,B=S[1]*h,R=($+A)*.5;Ce(de,(.175+U(T[7],S[7])*.18)*O(R,(I+B)*.5),1.15,()=>{s.moveTo($,I),g==="dag"?s.bezierCurveTo(R,I,R,B,A,B):s.lineTo(A,B)})}if(!be)for(let t of so){let f=k[t[0]%k.length];if((t[1]+=t[2]*a)>=1){t[1]=0,H[f[1]][7]=.85;let W=[];k.forEach((te,ne)=>te[0]===f[1]&&W.push(ne)),t[0]=W.length?W[Be(P()*W.length)]:Be(P()*k.length)}let T=k[t[0]%k.length],S=H[T[0]],$=H[T[1]],I=S[0]*u,A=S[1]*h,B=$[0]*u,R=$[1]*h,C=t[1],N=1-C,oe=g==="dag"?N**3*I+3*N*C*((I+B)*.5)+C**3*B:I+(B-I)*C,me=g==="dag"?N**3*A+3*N*N*C*A+3*N*C*C*R+C**3*R:A+(R-A)*C;le(oe,me,2.45,t[3]?xe:de,.72*O(oe,me))}H.forEach((t,f)=>{let T=t[0]*u,S=t[1]*h,$=O(T,S),I=!f||t[7]>.45?xe:de;t[7]>.18&&le(T,S,t[6]+2.5+(1-t[7])*4,I,t[7]*.28*$,1),le(T,S,t[6],I,Y(.75,(.4+t[7]*.35)*$))})}for(let L=we.length-1;L>=0;L--){let o=we[L];o[2]+=3.8*a,o[4]*=.96,o[4]<.012||o[2]>o[3]?we.splice(L,1):le(o[0],o[1],o[2],xe,o[4],1.2)}},he=()=>{J()&&Ae(z,0)},Fe=e=>{if(y)return;let a=U(0,l.speed??1);z+=(G?Y(.05,(e-G)*.001):.016)*a,G=e,pe&&u>0&&h>0&&Ae(z,a),D=J()?0:requestAnimationFrame(Fe)},Ne=()=>{y||(J()?(D&&cancelAnimationFrame(D),D=0,Ae(z,0)):D||(G=0,D=requestAnimationFrame(Fe)))},ve=[],ye=(e,a,m)=>{c.addEventListener(e,a,m),ve.push(()=>c.removeEventListener(e,a))};ye("mousemove",e=>{if(l.interactive===!1)return;let a=Te();j=e.clientX-a.left,Q=e.clientY-a.top,K=!0},{passive:!0}),ye("mouseleave",()=>K=!1),ye("touchmove",e=>{if(l.interactive===!1||!e.touches[0])return;let a=Te();j=e.touches[0].clientX-a.left,Q=e.touches[0].clientY-a.top,K=!0},{passive:!0}),ye("touchend",()=>K=!1,{passive:!0}),ye("click",e=>{let a=l.ignoreClickSelector??go;if(l.interactive===!1||a&&e.target?.closest?.(a))return;let m=Te();De(e.clientX-m.left,e.clientY-m.top),he()});let Pe=()=>{Oe(),he()};if(typeof ResizeObserver<"u"){let e=new ResizeObserver(Pe);e.observe(c),ve.push(()=>e.disconnect())}if(typeof IntersectionObserver<"u"){let e=new IntersectionObserver(a=>pe=a[0]?.isIntersecting??!0);e.observe(c),ve.push(()=>e.disconnect())}if(typeof MutationObserver<"u"){let e=new MutationObserver(he);e.observe(document.documentElement,{attributes:!0,attributeFilter:["data-surface","data-theme","class"]}),ve.push(()=>e.disconnect())}return Oe(),Ne(),{canvas:E,container:c,getMode:()=>g,setMode(e){if(M().includes(e)){if(g=e,l.storageKey)try{localStorage.setItem(l.storageKey,e)}catch{}e==="manifold"&&H.forEach((a,m)=>{a[2]=a[3]=0,Se[m].length=0}),l.onModeChange?.(e),he()}},setCoreOptions(e){let a=e.protectSelectors!==void 0||e.protectMaxWidthRatio!==void 0;l={...l,...e},M().includes(g)?e.mode&&M().includes(e.mode)&&e.mode!==g&&this.setMode(e.mode):this.setMode(M()[0]),a&&Oe(),Ne()},getTextShieldBounds:()=>ce?{x1:ee,y1:w,x2:x,y2:F,pad:U(1,l.protectPadding??28)}:null,pulse(e,a){De(e??u*.62,a??h*.45),he()},resize:Pe,destroy(){y||(y=!0,D&&cancelAnimationFrame(D),ve.forEach(e=>e()),r||E.remove())}}}var eo={manifold:{code:"01",label:"Loss Manifold",meta:"\u2207L(\u03B8)",tag:"-\u2207L(\u03B8)",descriptionHtml:"Shows how a machine learning model learns during training. The nested rings work like elevation lines on a map: <strong>outer rings represent high error and the inner ring marks the minimum loss L(\u03B8)</strong>. Moving dots step downhill into that lowest-error valley, and moving your mouse moves that target valley across the page."},dag:{code:"02",label:"Multi-Agent DAG",meta:"Graph",tag:"Graph",descriptionHtml:"Models a <strong>Directed Acyclic Graph (DAG)</strong> pipeline where tasks move forward in stages with zero infinite loops. Signals pass left-to-right from input and retrieval (RAG) to parallel specialist agents, evaluation guardrails, and final output.",linkLabel:"IntelliNode Flows \u2197",linkUrl:"https://www.intellinode.ai/docs/python/flows/get-started"},ensemble:{code:"03",label:"6-Agent Ring",meta:"IEEE",tag:"IEEE",descriptionHtml:"Represents a collaborative <strong>6-agent consensus architecture</strong> from peer-reviewed clinical AI research. Six specialist agent clusters surround a central governance hub, cross-checking signals around the ring and reporting to the hub to verify predictions.",linkLabel:"IEEE CIBCB Paper \u2197",linkUrl:"https://ieeexplore.ieee.org/document/11177136"}},oo="https://github.com/Barqawiz/neural-canvas",to="Animation module \xB7 github.com/Barqawiz/neural-canvas \u2197";function $e(d,i="manifold"){let n;return d?Array.isArray(d)?n=ie.filter(r=>d.includes(r)):n=ie.filter(r=>d[r]!==!1):n=[...ie],n.length||(n=[ie.includes(i)?i:"manifold"]),n}function no(d){return d==="manifold"?`<svg viewBox="0 0 220 124" class="mc-svg" aria-hidden="true">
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
  </svg>`}var Ze="neural-canvas-ui-styles";function ro(){if(typeof document>"u"||document.getElementById(Ze))return;let d=document.createElement("style");d.id=Ze,d.textContent=`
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
.mc-tuner.open .mc-slip { max-width: 0 !important; opacity: 0 !important; transition: max-width 0.16s ease, opacity 0.1s ease; }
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
`,document.head.appendChild(d)}function He(d,i){let n=eo[d],r=i?.[d]||{};return{code:r.code??n.code,label:r.label??n.label,meta:r.meta??n.meta,tag:r.tag??n.tag,descriptionHtml:r.descriptionHtml??n.descriptionHtml,linkLabel:r.linkLabel??n.linkLabel,linkUrl:r.linkUrl===!1?void 0:r.linkUrl??n.linkUrl}}function ao(d){ro();let i={...d},n=()=>{if(i.mountTarget){let y=typeof i.mountTarget=="string"?d.host.querySelector(i.mountTarget)||document.querySelector(i.mountTarget):i.mountTarget;if(y)return y}return d.host},r=document.createElement("div");r.setAttribute("data-manifold-ignore","");let c=document.createElement("div");c.className="mc-backdrop",c.hidden=!0,document.body.appendChild(c);let E,s;function l(){r.classList.remove("open");let y=r.querySelector(".mc-trigger");y&&y.setAttribute("aria-expanded","false")}function M(){i.showHowTo&&(l(),c.hidden=!1,document.body.style.overflow="hidden",c.querySelector("[data-mc-close]")?.focus())}function g(){c.hidden||(c.hidden=!0,document.body.style.overflow="")}function J(){let y=n();getComputedStyle(y).position==="static"&&(y.style.position="relative"),r.parentNode!==y&&y.insertBefore(r,y.firstChild),r.className=i.tunerClassName?`mc-tuner ${i.tunerClassName}`:"mc-tuner",r.hidden=!i.showSettings;let D=i.getMode(),G=He(D,i.modeConfig),z=i.howToConfig||{},_=i.enabledModes.map(w=>{let x=He(w,i.modeConfig),F=w===D;return`<button type="button" role="menuitemradio" class="mc-opt${F?" active":""}" data-mc-mode="${w}" aria-checked="${F}">
          <span class="mc-opt-left"><code>${x.code}</code><strong>${x.label}</strong></span>
          <span class="mc-opt-meta">${x.meta}</span>
        </button>`}).join(""),j=i.showHowTo?`<div class="mc-div" role="separator"></div>
         <button type="button" role="menuitem" class="mc-howto-btn" data-mc-open-howto>
           <span class="mc-opt-left"><code>?</code><strong>${z.menuLabel||"How It Works"}</strong></span>
           <span class="mc-opt-meta">${z.menuMeta||"Guide \u2192"}</span>
         </button>`:"";r.innerHTML=`<button type="button" class="mc-trigger" aria-expanded="false" title="Switch simulation mode">
        <svg class="mc-gear" width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <line x1="2" y1="4.5" x2="14" y2="4.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="5.5" cy="4.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-accent)" stroke-width="1.4" />
          <line x1="2" y1="11.5" x2="14" y2="11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
          <circle cx="10.5" cy="11.5" r="1.8" fill="var(--mc-card)" stroke="var(--mc-primary)" stroke-width="1.4" />
        </svg>
        <span class="mc-code">${G.code}</span>
        <span class="mc-slip">\xB7 ${G.label}</span>
      </button>
      <div class="mc-popover" role="menu" aria-label="Simulation settings">
        <div class="mc-pop-head">Simulation Mode</div>
        ${_}
        ${j}
      </div>`;let Q=r.querySelector(".mc-trigger");if(Q?.addEventListener("click",w=>{if(w.stopPropagation(),clearTimeout(E),clearTimeout(s),r.classList.remove("peeking"),i.enabledModes.length<=1&&!i.showHowTo)return;let x=!r.classList.contains("open");r.classList.toggle("open",x),Q.setAttribute("aria-expanded",String(x))}),r.querySelectorAll("[data-mc-mode]").forEach(w=>{w.addEventListener("click",x=>{x.stopPropagation();let F=w.dataset.mcMode;i.onSelectMode(F),l()})}),r.querySelector("[data-mc-open-howto]")?.addEventListener("click",w=>{w.stopPropagation(),M()}),!i.showHowTo){g(),c.innerHTML="";return}let K=z.title||"How the Hero Simulations Work",fe=z.kicker||"Data Science & Multi-Agent Concepts",se=z.repoUrl===!1?"":z.repoUrl||oo,Z=z.repoLabel||to,ce=i.enabledModes.map(w=>{let x=He(w,i.modeConfig),F=x.linkUrl&&x.linkLabel?`<a class="mc-link" href="${x.linkUrl}" target="_blank" rel="noopener">${x.linkLabel}</a>`:"";return`<article class="mc-card">
          <div>
            <div class="mc-card-top">
              <span><code>${x.code}</code> <strong>${x.label}</strong></span>
              <span class="mc-tag">${x.tag}</span>
            </div>
            ${no(w)}
            <p>${x.descriptionHtml}</p>
          </div>
          <div class="mc-actions">
            ${F}
            <button type="button" class="mc-try" data-mc-try="${w}">Preview ${x.code} \u2192</button>
          </div>
        </article>`}).join(""),ee=se?`<div class="mc-foot">
           <a class="mc-repo-link" href="${se}" target="_blank" rel="noopener">${Z}</a>
         </div>`:"";c.innerHTML=`<div class="mc-modal" data-cols="${i.enabledModes.length}" role="dialog" aria-modal="true" aria-label="${K}">
        <div class="mc-head">
          <div>
            <span class="mc-kicker">${fe}</span>
            <h3>${K}</h3>
          </div>
          <button type="button" class="mc-close" data-mc-close aria-label="Close guide"><span class="mc-close-esc">ESC</span><span class="mc-close-touch">Close</span></button>
        </div>
        <div class="mc-grid">${ce}</div>
        ${ee}
      </div>`,c.querySelector("[data-mc-close]")?.addEventListener("click",g),c.querySelectorAll("[data-mc-try]").forEach(w=>{w.addEventListener("click",()=>{let x=w.dataset.mcTry;g(),i.onSelectMode(x)})})}J(),i.showSettings&&i.peekOnLoad&&(E=setTimeout(()=>{r.classList.contains("open")||(r.classList.add("peeking"),s=setTimeout(()=>r.classList.remove("peeking"),2800))},950));let u=y=>{y.target===c&&g()},h=y=>{r.classList.contains("open")&&!r.contains(y.target)&&l()},pe=y=>{y.key==="Escape"&&(c.hidden?r.classList.contains("open")&&l():(y.preventDefault(),g()))};return c.addEventListener("click",u),document.addEventListener("click",h),document.addEventListener("keydown",pe),{sync(y){let D=He(y,i.modeConfig),G=r.querySelector(".mc-code"),z=r.querySelector(".mc-slip");G&&(G.textContent=D.code),z&&(z.textContent="\xB7 "+D.label),r.querySelectorAll("[data-mc-mode]").forEach(_=>{let j=_.dataset.mcMode===y;_.classList.toggle("active",j),_.setAttribute("aria-checked",String(j))})},update(y){i={...i,...y},J()},openHowTo:M,closeHowTo:g,destroy(){clearTimeout(E),clearTimeout(s),g(),c.removeEventListener("click",u),document.removeEventListener("click",h),document.removeEventListener("keydown",pe),r.remove(),c.remove()}}}function io(d,i={}){let n={showSettings:!0,showHowTo:!0,peekOnLoad:!0,...i},r=$e(n.modes,n.mode||"manifold"),c=!1;if(n.storageKey&&typeof window<"u")try{let M=window.localStorage.getItem(n.storageKey);c=!!(M&&r.includes(M))}catch{}let E=null,s=ze(d,{...n,allowedModes:r,onModeChange:M=>{E?.sync(M),n.onModeChange?.(M)}}),l=typeof n.reducedMotion=="boolean"?n.reducedMotion:typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;return E=ao({host:s.container,mountTarget:n.settingsMount,tunerClassName:n.settingsClassName,getMode:()=>s.getMode(),onSelectMode:M=>s.setMode(M),enabledModes:r,showSettings:n.showSettings!==!1,showHowTo:n.showHowTo!==!1,peekOnLoad:n.peekOnLoad!==!1&&!c&&!l,modeConfig:n.modeConfig,howToConfig:n.howToConfig}),{canvas:s.canvas,container:s.container,getMode:()=>s.getMode(),getEnabledModes:()=>[...r],setMode(M){s.setMode(M)},setOptions(M){n={...n,...M},r=$e(n.modes,n.mode||s.getMode()),s.setCoreOptions({...n,allowedModes:r,onModeChange:g=>{E?.sync(g),n.onModeChange?.(g)}}),E?.update({mountTarget:n.settingsMount,tunerClassName:n.settingsClassName,enabledModes:r,showSettings:n.showSettings!==!1,showHowTo:n.showHowTo!==!1,peekOnLoad:!1,modeConfig:n.modeConfig,howToConfig:n.howToConfig})},openHowTo:()=>E?.openHowTo(),closeHowTo:()=>E?.closeHowTo(),getTextShieldBounds:()=>s.getTextShieldBounds(),pulse:(M,g)=>s.pulse(M,g),resize:()=>s.resize(),destroy(){E?.destroy(),s.destroy()}}}var Mo=io,ko=ze;var wo=io;export{eo as DEFAULT_MODE_CONFIG,to as DEFAULT_REPO_LABEL,oo as DEFAULT_REPO_URL,ie as VALID_MODES,Mo as createManifoldCanvas,ze as createManifoldCore,io as createNeuralCanvas,ko as createNeuralCore,wo as default,ro as ensureUIStyles,Le as parseColor,no as renderTopologyDiagramSvg,$e as resolveEnabledModes};
