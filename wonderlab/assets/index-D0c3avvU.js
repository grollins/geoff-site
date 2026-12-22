(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={id:`fluid`,name:`Wind Tunnel`,shortName:`Wind Tunnel`,emoji:`💨`,tagline:`Blast colored smoke past shapes, test race-car drafting, or draw your own walls`,challenges:[{id:`wiggle`,emoji:`🐟`,title:`Make the smoke wag like a fish tail`,prompt:`Places 1 circle in slow, calm air. Slowly slide Wind Speed higher—at what point does the smooth trail break?`},{id:`drafting`,emoji:`🏎️`,title:`Try the NASCAR drafting trick`,prompt:`Switches to Swirl Vision! Drag circle #2 close behind #1 and watch what happens to the spinning pockets trapped between them.`},{id:`wing`,emoji:`✈️`,title:`Streamlined wing vs. chunky block`,prompt:`Watch how a teardrop wing slices through fast smoke, then switch Shape to Square Block to see the difference behind it.`},{id:`draw`,emoji:`✏️`,title:`Build your own wind-tunnel wall`,prompt:`Sketch ramps, a funnel, or your own wing shape right on the tunnel to test how smoothly air gets around it.`}],whyCards:[{question:`Why does smooth air suddenly start swirling?`,answer:`Slow air easily hugs the curve of the pillar and meets neatly behind it. Speed the wind up past a tipping point and it cannot make the turn anymore—two spinning pockets build up in the back and take turns knocking each other loose, left-right-left-right!`,scienceTerm:`Kármán Vortex Street`},{question:`Why do cyclists and race cars ride bumper-to-bumper?`,answer:`Car #1 does the hard work of shoving the air aside, leaving a calm pocket right behind it. Car #2 gets an easier ride in that pocket—and by filling the empty space behind Car #1, it stops swirls from tugging backward on the leader too!`,scienceTerm:`Aerodynamic Drafting`},{question:`Why are airplane wings shaped like teardrops?`,answer:`Huge swirls behind a boxy shape tug backward on a plane like an invisible parachute, wasting fuel and shaking the wings. A gently pointed teardrop tail lets the air glide smoothly back together—cutting that backward tug so planes fly faster, smoother, and farther on less fuel.`,scienceTerm:`Streamlining & Separation`}],teacherGuide:{bigAha:`The core “aha!” for students is watching a completely steady, even breeze suddenly start wagging in a rhythmic left-right beat all on its own once it passes a speed tipping point—and realizing that aerodynamic shape design is all about taming those hidden swirls. Physically, this simulation solves 2D incompressible fluid flow across increasing Reynolds numbers (the ratio of fluid inertia to viscous damping): crossing the critical threshold (Re ≈ 47) triggers a symmetry-breaking Hopf bifurcation into an alternating Kármán vortex street, while streamlining delays boundary-layer separation to reduce pressure drag.`,openingScript:`Air is invisible, so we almost never see the wild shapes it makes when we bike, run, or drive through it. Today we are turning on a virtual wind tunnel filled with colored smoke so we can watch what air actually does when it hits different shapes. Before anyone touches the controls, let’s see if you can predict how a smooth breeze behaves when we crank up the speed!`,prompts:[{timing:`Before cranking up Wind Speed on 1 Circle`,image:`./diagrams/wind-pole.jpg`,imageAlt:`Top-down diagram showing steady horizontal arrows approaching a round pillar with a question mark behind it`,question:`Imagine steady streams of colored smoke blowing straight at a big, perfectly round pillar (seen from above). As we turn the wind speed higher and higher, what will the smoke behind it look like?`,choices:[`A) Still smooth and balanced on both sides, just faster`,`B) An instant messy, random cloud`,`C) A repeating left-right wiggle like a wagging fish tail`],listenFor:`Most students pick A (an even setup should stay even) or B (fast wind = random mess). Seeing an organized left-right rhythm appear on its own is the big surprise.`},{timing:`Before trying 2 Circles (Drafting)`,image:`./diagrams/wind-drafting.jpg`,imageAlt:`Top-down diagram of two race cars lined up bumper-to-bumper in airflow streamlines with question marks beside both`,question:`When Race Car #2 tucks right behind Race Car #1, who gets helped by the air: only #2, only #1, or both cars?`,choices:[`A) Only Car #2`,`B) Only Car #1`,`C) Both cars!`],listenFor:`Almost everyone guesses "only Car #2"—until they slide circle #2 close behind #1 and see the swirling wake right behind #1 quiet down too.`}],debrief:`Which shape you tested or drew left the calmest trail behind it—and what did it have in common with an airplane wing, dolphin, or fast fish?`,debriefTakeaway:`Gently tapered backs let the split air streams slide smoothly back together instead of breaking into drag-causing swirls.`,closingScript:`You just uncovered why aerodynamics matters everywhere from race cars to airplanes: even a totally steady breeze starts peeling off into alternating swirls once it moves fast enough. Whenever engineers shape a wing, a bike helmet, or a drafting line, their goal is guiding the air smoothly back together so those energy-stealing swirls never get a chance to form.`,companion:{title:`Real-World Scale-Up: Giant Cloud Vortices from Space (USGS Landsat 9)`,description:`After students make the smoke wag behind 1 Circle, play this short USGS satellite video of ocean winds hitting volcanic islands in the South Atlantic—carving the exact same alternating Kármán vortex street into clouds stretching hundreds of miles! Ask students to point out where the hidden island “pillar” sits and which way the wind is blowing.`,url:`https://www.youtube.com/watch?v=sprqcm5K7GA`,linkLabel:`Watch USGS Video on YouTube ↗`}},mount(e){let t=23040,n=.1,r=8.5,i=[0,1,0,-1,0,1,-1,-1,1],a=[0,0,1,0,-1,1,1,-1,-1],o=[4/9,1/9,1/9,1/9,1/9,1/36,1/36,1/36,1/36],s=[0,3,4,1,2,7,8,5,6],c=new Float32Array(9*t),l=new Float32Array(9*t),u=new Float32Array(t),d=new Float32Array(t),f=new Float32Array(t),p=new Float32Array(t),m=new Float32Array(t),h=new Float32Array(t),g=new Float32Array(t),_=new Float32Array(t),v=new Uint8Array(t),y=new Uint8Array(t),b=new Float32Array(650),x=new Float32Array(650),S=new Float32Array(650),C=new Float32Array(650),w=`empty`,T=`smoke`,E=`move`,D=20,O=1.8,k=!0,A=[],j=-1,M=!1,N=0;e.controls.innerHTML=`
      <div class="control-group">
        <label class="control-label">
          <span>Shape</span>
          <select id="wt-preset" class="select-input">
            <option value="single">1 Circle</option>
            <option value="tandem">2 Circles (Drafting)</option>
            <option value="side">Side-by-Side</option>
            <option value="wing">Teardrop Wing</option>
            <option value="block">Square Block</option>
            <option value="empty" selected>Empty Tunnel</option>
          </select>
        </label>
        <label class="control-label">
          <span>View</span>
          <select id="wt-mode" class="select-input">
            <option value="smoke" selected>Colored Smoke</option>
            <option value="vorticity">Swirl Vision</option>
            <option value="speed">Speed Heat</option>
            <option value="tracers">Flow Tracers</option>
          </select>
        </label>
      </div>
      <div class="control-group">
        <button id="wt-tool-move" type="button" class="btn btn-pill" aria-pressed="true">✋ Move</button>
        <button id="wt-tool-draw" type="button" class="btn btn-pill" aria-pressed="false">✏️ Draw Wall</button>
        <button id="wt-tool-erase" type="button" class="btn btn-pill" aria-pressed="false">🧽 Erase</button>
      </div>
      <div class="control-group">
        <label class="slider-label">
          <span>Wind Speed</span>
          <input id="wt-speed" type="range" min="20" max="220" step="5" value="20" />
          <span id="wt-badge" class="status-badge calm">Smooth Stream</span>
        </label>
      </div>
    `,e.viewport.innerHTML=`
      <div class="canvas-frame">
        <canvas id="wt-canvas" class="fluid-canvas"></canvas>
      </div>
    `,e.footer.innerHTML=`
      <div class="footer-metrics">
        <span id="wt-tip">Pick a shape above or switch to Draw Wall, then crank up the Wind Speed!</span>
      </div>
      <div class="footer-legend">
        <span id="wt-min" class="mono-val">Blue Streams</span>
        <div id="wt-bar" class="legend-bar"></div>
        <span id="wt-max" class="mono-val">Coral Streams</span>
      </div>
    `;let P=e.controls.querySelector(`#wt-preset`),F=e.controls.querySelector(`#wt-mode`),I=e.controls.querySelector(`#wt-speed`),L=e.controls.querySelector(`#wt-badge`),R=e.controls.querySelector(`#wt-tool-move`),z=e.controls.querySelector(`#wt-tool-draw`),B=e.controls.querySelector(`#wt-tool-erase`),V=e.viewport.querySelector(`#wt-canvas`),H=V.getContext(`2d`),U=e.footer.querySelector(`#wt-tip`),W=e.footer.querySelector(`#wt-min`),G=e.footer.querySelector(`#wt-max`),K=e.footer.querySelector(`#wt-bar`);V.width=720,V.height=288;let q=document.createElement(`canvas`);q.width=240,q.height=96;let ee=q.getContext(`2d`),te=ee.createImageData(240,96),J=te.data;function Y(e){E=e,R.setAttribute(`aria-pressed`,String(E===`move`)),z.setAttribute(`aria-pressed`,String(E===`draw`)),B.setAttribute(`aria-pressed`,String(E===`erase`)),V.classList.toggle(`drawing`,E!==`move`),E===`move`?U.textContent=`Drag shapes around the tunnel to see how the airflow reacts.`:E===`draw`?U.textContent=`Click and drag anywhere on the tunnel to paint solid walls!`:U.textContent=`Click and drag to erase any walls you painted.`}function X(){O=1/(2*r*n/D*3+.5),L.classList.remove(`calm`,`wiggle`,`wild`),D<48?(L.textContent=`Smooth Stream`,L.classList.add(`calm`)):D<110?(L.textContent=`Wiggle Wake`,L.classList.add(`wiggle`)):(L.textContent=`Vortex Factory!`,L.classList.add(`wild`))}function Z(e,t=!1){w=e,P.value=e,t&&v.fill(0),A=e===`single`?[{kind:`circle`,x:58,y:48,label:``}]:e===`tandem`?[{kind:`circle`,x:50,y:48,label:`1`},{kind:`circle`,x:103,y:48,label:`2`}]:e===`side`?[{kind:`circle`,x:60,y:33,label:`1`},{kind:`circle`,x:60,y:63,label:`2`}]:e===`wing`?[{kind:`wing`,x:62,y:48,label:``}]:e===`block`?[{kind:`block`,x:58,y:48,label:``}]:[]}function ne(e,t,n){let i=e-n.x,a=t-n.y;if(n.kind===`circle`)return i*i+a*a<=r*r;if(n.kind===`block`)return Math.abs(i)<=r*.9&&Math.abs(a)<=r*.9;if(i<-11||i>24)return!1;let o=(i+11)/35,s=8.5*Math.max(0,o)**.45*(1-o)*2.15;return Math.abs(a)<=s}function re(e=!1){for(let n=0;n<96;n++)for(let r=0;r<240;r++){let i=n*240+r,a=y[i],s=v[i];if(!s){for(let e=0;e<A.length;e++)if(ne(r,n,A[e])){s=1;break}}if(y[i]=s,e&&a&&!s){u[i]=1,d[i]=0,f[i]=0;for(let e=0;e<9;e++)c[e*t+i]=o[e],l[e*t+i]=o[e]}}}function ie(){for(let e=0;e<650;e++)b[e]=Math.random()*238+1,x[e]=Math.random()*94+1,S[e]=b[e],C[e]=x[e]}function ae(e){let t=e*1.45;for(let e=0;e<650;e++){S[e]=b[e],C[e]=x[e];let n=Math.max(0,Math.min(239,Math.floor(b[e]))),r=Math.max(0,Math.min(95,Math.floor(x[e])))*240+n,i=b[e]+d[r]*t,a=x[e]+f[r]*t,o=Math.max(0,Math.min(239,Math.floor(i))),s=y[Math.max(0,Math.min(95,Math.floor(a)))*240+o]===1;(i>=238.5||i<.5||a<=1||a>=94||s)&&(i=1+Math.random()*2,a=2+Math.random()*92,S[e]=i,C[e]=a),b[e]=i,x[e]=a}}function oe(e){return[+(e>=.16&&e<=.26||e>=.45&&e<=.55||e>=.74&&e<=.84),+(e>=.3&&e<=.4||e>=.6&&e<=.7)]}function se(){for(let e=0;e<96;e++){let[t,n]=oe(e/96);for(let r=0;r<2;r++){let i=e*240+r;m[i]=t,g[i]=n}}}function ce(e){se();for(let t=1;t<95;t++){let n=t*240;for(let r=2;r<240;r++){let i=n+r;if(y[i]){h[i]=0,_[i]=0;continue}let a=Math.max(0,Math.min(238.999,r-d[i]*e)),o=Math.max(0,Math.min(94.999,t-f[i]*e)),s=Math.floor(a),c=Math.floor(o),l=a-s,u=o-c,p=c*240+s,v=p+1,b=p+240,x=b+1,S=(m[p]*(1-l)+m[v]*l)*(1-u)+(m[b]*(1-l)+m[x]*l)*u,C=(g[p]*(1-l)+g[v]*l)*(1-u)+(g[b]*(1-l)+g[x]*l)*u;h[i]=S*.9985,_[i]=C*.9985}}let t=m;m=h,h=t;let n=g;g=_,_=n}function le(){let e=1.15;for(let r=0;r<96;r++){let o=r*240;for(let p=0;p<240;p++){let m=o+p;if(y[m]){for(let e=0;e<9;e++){let n=p+i[e],o=r+a[e];n>=0&&n<240&&o>=0&&o<96&&(l[e*t+(o*240+n)]=c[s[e]*t+m])}u[m]=1,d[m]=0,f[m]=0;continue}let h=c[m],g=c[t+m],_=c[2*t+m],v=c[3*t+m],b=c[4*t+m],x=c[5*t+m],S=c[6*t+m],C=c[7*t+m],w=c[8*t+m],T=h+g+_+v+b+x+S+C+w,E=(g-v+x-S-C+w)/T,D=(_-b+x+S-C-w)/T,k=E*E+D*D;if(k>.09){let e=.3/Math.sqrt(k);E*=e,D*=e}if(p<8){let e=(8-p)/8*.35;E=E*(1-e)+n*e,D*=1-e}u[m]=T,d[m]=E,f[m]=D;let A=O;if(p<8){let e=(8-p)/8;A=O*(1-e)+1.15*e}else if(p>233){let e=(p-233)/7;A=O*(1-e)+1.25*e}let j=1.5*(E*E+D*D),M=4/9*T,N=1/9*T,P=1/36*T,F=3*E,I=3*D,L=F+I,R=-F+I,z=M*(1-j),B=N*(1+F+.5*F*F-j),V=N*(1+I+.5*I*I-j),H=N*(1-F+.5*F*F-j),U=N*(1-I+.5*I*I-j),W=P*(1+L+.5*L*L-j),G=P*(1+R+.5*R*R-j),K=P*(1-L+.5*L*L-j),q=P*(1-R+.5*R*R-j),ee=h-z,te=g-B,J=v-H,Y=_-V,X=b-U,Z=x-W,ne=C-K,re=S-G,ie=w-q,ae=.5*(te+J),oe=.5*(te-J),se=.5*(Y+X),ce=.5*(Y-X),le=.5*(Z+ne),Q=.5*(Z-ne),ue=.5*(re+ie),de=.5*(re-ie),et=h-A*ee,$=g-A*ae-e*oe,tt=v-A*ae+e*oe,nt=_-A*se-e*ce,rt=b-A*se+e*ce,it=x-A*le-e*Q,at=C-A*le+e*Q,ot=S-A*ue-e*de,st=w-A*ue+e*de;l[m]=et,p+1<240&&(l[t+m+1]=$),r+1<96&&(l[2*t+m+240]=nt),p-1>=0&&(l[3*t+m-1]=tt),r-1>=0&&(l[4*t+m-240]=rt),p+1<240&&r+1<96&&(l[5*t+m+240+1]=it),p-1>=0&&r+1<96&&(l[6*t+m+240-1]=ot),p-1>=0&&r-1>=0&&(l[7*t+m-240-1]=at),p+1<240&&r-1>=0&&(l[8*t+m-240+1]=st)}}for(let e=0;e<240;e++){let n=e;l[2*t+n]=l[4*t+n],l[5*t+n]=l[8*t+n],l[6*t+n]=l[7*t+n];let r=22800+e;l[4*t+r]=l[2*t+r],l[8*t+r]=l[5*t+r],l[7*t+r]=l[6*t+r]}for(let e=0;e<96;e++){let n=e*240;l[n]=4/9*.985,l[t+n]=1/9*1.33,l[2*t+n]=1/9*.985,l[3*t+n]=1/9*.73,l[4*t+n]=1/9*.985,l[5*t+n]=1/36*1.33,l[6*t+n]=1/36*.73,l[7*t+n]=1/36*.73,l[8*t+n]=1/36*1.33}for(let e=0;e<96;e++){let n=e*240+239,r=n-1;l[3*t+n]=l[3*t+r],l[6*t+n]=l[6*t+r],l[7*t+n]=l[7*t+r]}let r=c;c=l,l=r}function Q(){re(!1),m.fill(0),g.fill(0);let e=A[0]?.x??58,s=A[0]?.y??48;for(let l=0;l<96;l++){let p=l/96;for(let h=0;h<240;h++){let _=l*240+h,v=n,b=0;if(h>e&&h<e+28&&Math.abs(l-s)<r*1.6&&(b=.008*Math.sin((h-e)*.25)),y[_])v=0,b=0;else{let[e,t]=oe(p);m[_]=e*.85,g[_]=t*.85}let x=v*v+b*b;u[_]=1,d[_]=v,f[_]=b;for(let e=0;e<9;e++){let n=i[e]*v+a[e]*b;c[e*t+_]=o[e]*(1+3*n+4.5*n*n-1.5*x)}}}for(let e=0;e<120;e++)le(),e%2==0&&ce(2);ie()}function ue(e){let t=Math.max(-1,Math.min(1,e));if(t>=0){let e=t**.85;return[Math.round(245+-11*e),Math.round(247+-127*e),Math.round(251+-180*e)]}let n=(-t)**.85;return[Math.round(245+-192*n),Math.round(247+-148*n),Math.round(251+-18*n)]}function de(e){let t=Math.max(0,Math.min(1,e)),n,r,i;if(t<.33){let e=t/.33;n=16+e*24,r=23+e*87,i=58+e*102}else if(t<.66){let e=(t-.33)/.33;n=40+e*45,r=110+e*95,i=160-e*35}else{let e=(t-.66)/.34;n=85+e*168,r=205+e*42,i=125-e*65}return[Math.round(n),Math.round(r),Math.round(i)]}function et(){T===`smoke`?(W.textContent=`Blue Streams`,G.textContent=`Coral Streams`,K.style.background=`linear-gradient(to right, #3563e9, #f5f7fb, #ea7847)`):T===`vorticity`?(W.textContent=`Spin Left`,G.textContent=`Spin Right`,K.style.background=`linear-gradient(to right, #3563e9, #f5f7fb, #ea7847)`):(W.textContent=`Slow`,G.textContent=`Fast!`,K.style.background=`linear-gradient(to right, #10173a, #286ea0, #55cd7d, #fdf53c)`)}function $(){if(T===`vorticity`){p.fill(0);for(let e=1;e<95;e++){let t=e*240;for(let e=3;e<238;e++){let n=t+e;p[n]=.5*(f[n+1]-f[n-1])-.5*(d[n+240]-d[n-240])}}}let e=T===`smoke`||T===`vorticity`;for(let t=0;t<96;t++){let r=t*240;for(let t=0;t<240;t++){let i=r+t,a=i*4,o;if(v[i])J[a]=e?31:226,J[a+1]=e?42:232,J[a+2]=e?58:240,J[a+3]=255;else{if(T===`smoke`){let e=Math.min(1,m[i]),t=Math.min(1,g[i]);o=[Math.max(0,Math.min(255,Math.round(245-e*192-t*11))),Math.max(0,Math.min(255,Math.round(247-e*148-t*127))),Math.max(0,Math.min(255,Math.round(251-e*18-t*180)))]}else if(T===`vorticity`)o=ue(p[i]*24);else if(T===`speed`)o=de(Math.hypot(d[i],f[i])/(n*1.8));else{let e=de(Math.hypot(d[i],f[i])/(n*1.9));o=[Math.round(e[0]*.45),Math.round(e[1]*.45),Math.round(e[2]*.45)]}J[a]=o[0],J[a+1]=o[1],J[a+2]=o[2],J[a+3]=255}}}if(ee.putImageData(te,0,0),H.imageSmoothingEnabled=!0,H.drawImage(q,0,0,V.width,V.height),T===`tracers`){H.save(),H.strokeStyle=`rgba(224, 242, 254, 0.88)`,H.lineWidth=1.8,H.lineCap=`round`,H.beginPath();for(let e=0;e<650;e++){let t=b[e]-S[e],n=x[e]-C[e];t*t+n*n<16&&(H.moveTo(S[e]*3,C[e]*3),H.lineTo(b[e]*3,x[e]*3))}H.stroke(),H.restore()}H.save(),H.font=`700 18px ui-rounded, system-ui, sans-serif`,H.textAlign=`center`,H.textBaseline=`middle`;for(let t=0;t<A.length;t++){let n=A[t],i=(n.x+.5)*3,a=(n.y+.5)*3,o=t===j;if(H.fillStyle=`#1f2a3a`,H.strokeStyle=o?`#3563e9`:e?`#0f172a`:`#e2e8f0`,H.lineWidth=o?3:2,H.beginPath(),n.kind===`circle`)H.arc(i,a,r*3,0,Math.PI*2);else if(n.kind===`block`){let e=r*.9*3;H.roundRect(i-e,a-e,e*2,e*2,5)}else{H.moveTo(i-33,a);for(let e=-11;e<=24;e++){let t=(e+11)/35,n=8.5*Math.max(0,t)**.45*(1-t)*2.15;H.lineTo(i+e*3,a-n*3)}for(let e=24;e>=-11;e--){let t=(e+11)/35,n=8.5*Math.max(0,t)**.45*(1-t)*2.15;H.lineTo(i+e*3,a+n*3)}H.closePath()}H.fill(),H.stroke(),n.label&&(H.fillStyle=`#f8fafc`,H.fillText(n.label,i,a+1))}H.restore()}function tt(e){let t=V.getBoundingClientRect();return{lx:(e.clientX-t.left)/t.width*240,ly:(e.clientY-t.top)/t.height*96}}function nt(e,t,n){let r=3.2,i=Math.max(4,Math.floor(e-r)),a=Math.min(235,Math.ceil(e+r)),o=Math.max(2,Math.floor(t-r)),s=Math.min(93,Math.ceil(t+r));for(let r=o;r<=s;r++)for(let o=i;o<=a;o++){let i=o-e,a=r-t;i*i+a*a<=10.240000000000002&&(v[r*240+o]=n)}re(!0),k||$()}let rt=e=>{let{lx:t,ly:n}=tt(e);if(E===`draw`||E===`erase`){M=!0,V.setPointerCapture(e.pointerId),nt(t,n,+(E===`draw`));return}let r=-1,i=17.5;for(let e=0;e<A.length;e++){let a=Math.hypot(t-A[e].x,n-A[e].y);(a<=i||ne(t,n,A[e]))&&(i=a,r=e)}r!==-1&&(j=r,V.setPointerCapture(e.pointerId),k||$())},it=e=>{let{lx:t,ly:n}=tt(e);if(M){nt(t,n,+(E===`draw`));return}if(j===-1)return;let r=Math.max(18,Math.min(212,Math.round(t))),i=Math.max(14,Math.min(82,Math.round(n))),a=A[j];(r!==a.x||i!==a.y)&&(a.x=r,a.y=i,re(!0),k||$())},at=e=>{M&&(M=!1,V.releasePointerCapture(e.pointerId)),j!==-1&&(j=-1,V.releasePointerCapture(e.pointerId),k||$())},ot=()=>{Z(P.value,!1),Q(),$()},st=()=>{T=F.value,et(),$()},ct=()=>{D=Number(I.value),X()},lt=()=>Y(`move`),ut=()=>Y(`draw`),dt=()=>Y(`erase`);V.addEventListener(`pointerdown`,rt),V.addEventListener(`pointermove`,it),V.addEventListener(`pointerup`,at),P.addEventListener(`change`,ot),F.addEventListener(`change`,st),I.addEventListener(`input`,ct),R.addEventListener(`click`,lt),z.addEventListener(`click`,ut),B.addEventListener(`click`,dt);function en(){if(k){for(let e=0;e<6;e++)le();ce(6*1.15),T===`tracers`&&ae(6),$()}N=requestAnimationFrame(en)}return X(),et(),Z(w,!0),Q(),$(),e.onPlayStateChange(k),N=requestAnimationFrame(en),{toggleRunning(){return k=!k,e.onPlayStateChange(k),k},isRunning(){return k},reset(){Z(w,!0),Q(),$()},applyChallenge(e){e===`wiggle`?(Y(`move`),T=`smoke`,F.value=`smoke`,D=30,I.value=`30`,X(),et(),Z(`single`,!0),Q(),$()):e===`drafting`?(Y(`move`),T=`vorticity`,F.value=`vorticity`,D=135,I.value=`135`,X(),et(),Z(`tandem`,!0),Q(),$()):e===`wing`?(Y(`move`),T=`smoke`,F.value=`smoke`,D=140,I.value=`140`,X(),et(),Z(`wing`,!0),Q(),$()):e===`draw`&&(Y(`draw`),T=`smoke`,F.value=`smoke`,D=135,I.value=`135`,X(),et(),Z(`empty`,!0),Q(),$())},resize(){$()},destroy(){cancelAnimationFrame(N),V.removeEventListener(`pointerdown`,rt),V.removeEventListener(`pointermove`,it),V.removeEventListener(`pointerup`,at),P.removeEventListener(`change`,ot),F.removeEventListener(`change`,st),I.removeEventListener(`input`,ct),R.removeEventListener(`click`,lt),z.removeEventListener(`click`,ut),B.removeEventListener(`click`,dt)}}}},t={regular:{a1:24,a2:14},borderline:{a1:82,a2:65},chaotic:{a1:130,a2:130},extreme:{a1:174,a2:174}},n={id:`pendulum`,name:`Twin Pendulums`,shortName:`Twin Pendulums`,emoji:`🦋`,tagline:`Drop identical twin pendulums a hair apart and watch the Butterfly Effect unfold`,challenges:[{id:`butterfly`,emoji:`🦋`,title:`Trigger the Butterfly Effect`,prompt:`Drops 3 twins started closer together than a strand of hair (0.05°). Watch how long they stay together on the timer!`},{id:`calm`,emoji:`😌`,title:`Find the Calm Zone`,prompt:`Drops 3 twins from a low angle so they stay glued together. How high can you drag a ball before they finally split?`},{id:`tame`,emoji:`🛑`,title:`Tame the chaos with Friction`,prompt:`Drops 3 twins from high up with light friction turned on. Watch the meter closely—can friction bring split twins back together?`},{id:`upside`,emoji:`🚀`,title:`Drop from upside-down!`,prompt:`Balances 3 twins almost straight upside-down. Watch the timer—how much faster do they split than on Wild Drop?`}],whyCards:[{question:`How can identical twins end up in totally different places?`,answer:`Because one swinging arm hangs from another, every tug and whip gets multiplied. When there is enough energy to flip, a tiny head start—thinner than a strand of hair—snowballs on every swing until the twins fly in opposite directions.`,scienceTerm:`The Butterfly Effect`},{question:`Why does it stay calm when you drop it low?`,answer:`Low drops never have enough energy to whip or flip over the top, so tiny differences stay tiny. Same machine, same gravity, same rules—only the starting height changed!`,scienceTerm:`Regular vs. Chaotic Regimes`},{question:`Why does adding Friction calm the chaos down?`,answer:`Friction drains a little energy on every swing. Even if the twins start high and split apart wildly at first, losing energy pulls them back down into the calm zone until they meet again at the bottom!`,scienceTerm:`Transient Chaos`}],teacherGuide:{bigAha:`The core “aha!” for students is discovering that wild unpredictability does not come from randomness or broken rules—the exact same rule-following pendulum that swings calmly at low height will explode twin clones apart once given enough energy. Physically, this illustrates deterministic chaos in a coupled nonlinear oscillator: at low mechanical energy the motion is quasi-periodic and nearly linear, whereas at high energy nonlinear inertial and gravitational coupling produces exponential sensitivity to initial conditions (a positive Lyapunov exponent), and adding viscous joint damping demonstrates transient chaos as energy dissipates toward a stable fixed point.`,openingScript:`If you push a playground swing the same way twice, you expect it to swing the exact same way both times. Today we are testing a machine that looks super simple—just one pendulum arm hanging from another—to see whether following strict physics rules always means being predictable. Before we let it drop, let’s vote on what you think will happen!`,prompts:[{timing:`Before lifting the solo pendulum from Low to High`,image:`./diagrams/pendulum-height.jpg`,imageAlt:`Split diagram comparing a double pendulum held low and calm on the left versus held high with a question mark on the right`,question:`Dropped from low down, this double pendulum swings in a neat, repeating rhythm. If we lift the exact same pendulum way up high and let go, what will its path look like?`,choices:[`A) The same neat rhythm, just bigger and faster`,`B) A big looping pattern that repeats over and over`,`C) Wild flips that never repeat the exact same path twice`],listenFor:`Students usually assume lifting a pendulum higher just makes a bigger version of the same swing—seeing the exact same machine switch from calm rhythm to unpredictable flips is the first big hook.`},{timing:`Before cranking Twins up to 3 on Wild Drop`,image:`./diagrams/pendulum-twins.jpg`,imageAlt:`Diagram of two nearly overlapping double pendulums held high with a magnifying glass showing the hairline gap and a question mark`,question:`Now we drop 3 identical twin pendulums from almost the exact same high spot—separated by less than the width of a hair (0.05°). After 10 seconds, where will they be?`,choices:[`A) Still moving almost right on top of each other`,`B) Just a tiny bit out of sync`,`C) Doing completely different flips in opposite directions`],listenFor:`Even after seeing one pendulum flip wildly, most students expect identical twins dropped together to stay together—making the sudden rainbow split a memorable reveal.`}],debrief:`Why did adding a little Friction let the twins explode into chaos at first, then eventually calm down and meet back together at the bottom?`,debriefTakeaway:`Chaos here requires high energy—as friction drains energy out of the swings, the pendulums drop below the chaos tipping point back into gentle, predictable motion.`,closingScript:`Here is the big takeaway: there was zero randomness in that computer code—every twin followed the exact same gravity and motion rules. Yet once the pendulum had enough energy to whip around, a starting difference thinner than a hair snowballed into completely different paths, which is what scientists call the Butterfly Effect—and it is why even supercomputers cannot predict exact weather weeks ahead.`,companion:{title:`Real-World Hardware Demo: Physical Double Pendulum in Action`,description:`Play this video of a real physical double pendulum (“Double Pendulum Displays Chaotic Motion”) so students can see that the wild flips are not just computer animation. Ask them to watch for the exact transition they saw with the Friction slider: chaotic whipping at first while energy is high, gradually settling into a calm repeating swing as real-world bearing and air friction drain energy away.`,url:`https://www.youtube.com/watch?v=AwT0k09w-jw`,linkLabel:`Watch Pendulum Demo on YouTube ↗`}},mount(e){let n=9.81,r=.004,i=`regular`,a=t.regular.a1*Math.PI/180,o=t.regular.a2*Math.PI/180,s=1,c=0,l=[],u=0,d=null,f=!0,p=0,m=!0,h=[],g=0,_=0;e.controls.innerHTML=`
      <div class="control-group">
        <label class="control-label">
          <span>Starting Drop</span>
          <select id="dp-preset" class="select-input">
            <option value="regular" selected>Gentle Swing (Low)</option>
            <option value="borderline">Edge of Chaos</option>
            <option value="chaotic">Wild Drop (High)</option>
            <option value="extreme">Upside-Down!</option>
          </select>
        </label>
      </div>
      <div class="control-group">
        <label class="slider-label">
          <span>Friction</span>
          <input id="dp-damp" type="range" min="0" max="0.5" step="0.02" value="0.00" />
          <span id="dp-damp-val" class="mono-val">Slippery</span>
        </label>
        <label class="slider-label">
          <span>Twins</span>
          <input id="dp-count" type="range" min="1" max="12" step="1" value="1" />
          <span id="dp-count-val" class="mono-val">1</span>
        </label>
      </div>
    `,e.viewport.innerHTML=`
      <div class="pendulum-grid">
        <div class="canvas-frame">
          <canvas id="dp-pend-canvas" class="pend-canvas"></canvas>
        </div>
        <div class="chaos-panel">
          <div class="chaos-header">
            <h3 class="chaos-title">Twin Split Meter</h3>
            <span id="dp-status" class="chaos-status-pill twins">Still Twins!</span>
          </div>

          <div class="chaos-timer-box">
            <div class="chaos-timer-label" id="dp-timer-label">Time together before splitting</div>
            <div class="chaos-timer-value" id="dp-timer-val">0.0s</div>
          </div>

          <div class="gauge-wrap">
            <div class="gauge-labels">
              <span>Twin Separation</span>
              <span id="dp-pct" class="mono-val">0%</span>
            </div>
            <div class="gauge-track">
              <div id="dp-gauge-fill" class="gauge-fill"></div>
            </div>
            <div class="gauge-labels">
              <span>Glued Together</span>
              <span>Total Chaos!</span>
            </div>
          </div>

          <canvas id="dp-spark-canvas" class="spark-canvas"></canvas>
        </div>
      </div>
    `,e.footer.innerHTML=`
      <div class="footer-metrics">
        <span>Slide <strong>Twins</strong> up to 3, then drag a glowing ball higher (or pick <strong>Wild Drop</strong>) to race them!</span>
      </div>
      <div class="footer-legend">
        <span id="dp-time" class="mono-val">Clock: 0.0s</span>
      </div>
    `;let v=e.controls.querySelector(`#dp-preset`),y=e.controls.querySelector(`#dp-damp`),b=e.controls.querySelector(`#dp-damp-val`),x=e.controls.querySelector(`#dp-count`),S=e.controls.querySelector(`#dp-count-val`),C=e.viewport.querySelector(`#dp-pend-canvas`),w=C.getContext(`2d`),T=e.viewport.querySelector(`#dp-spark-canvas`),E=T.getContext(`2d`),D=e.viewport.querySelector(`#dp-status`),O=e.viewport.querySelector(`#dp-timer-label`),k=e.viewport.querySelector(`#dp-timer-val`),A=e.viewport.querySelector(`#dp-pct`),j=e.viewport.querySelector(`#dp-gauge-fill`),M=e.footer.querySelector(`#dp-time`);function N(e,t){return t===1?`#38bdf8`:`hsl(${(188+e/Math.max(1,t-1)*165)%360}, 92%, 62%)`}function P(){c===0?b.textContent=`Slippery`:c<=.14?b.textContent=`Light`:c<=.3?b.textContent=`Medium`:b.textContent=`Sticky`}function F(){let e=Math.min(window.devicePixelRatio||1,2);for(let t of[C,T]){let n=t.getBoundingClientRect();n.width>0&&n.height>0&&(t.width=Math.round(n.width*e),t.height=Math.round(n.height*e))}}function I(){if(l.length<2)return 0;let e=l[0],t=l[l.length-1];return Math.hypot(e.a1-t.a1,e.a2-t.a2)*180/Math.PI}function L(){u=0,d=null,h=[],l=[];let e=.05*Math.PI/180,t=(s-1)/2;for(let n=0;n<s;n++){let r=(n-t)*e;l.push({a1:a+r,a2:o+r,w1:0,w2:0,trail:[]})}h.push(0),B()}function R(e,t,r,i){let a=e-t,o=Math.sin(a),s=Math.cos(a),l=3-Math.cos(2*a),u=(-29.43*Math.sin(e)-n*Math.sin(e-2*t)-2*o*(i*i*1+r*r*1*s))/l,d=2*o*(r*r*1*2+n*2*Math.cos(e)+i*i*1*s)/l,f=2-s*s,p=(-c*r+c*i*s)/f,m=(c*r*s-2*c*i)/f;return[r,i,u+p,d+m]}function z(e,t){let n=R(e.a1,e.a2,e.w1,e.w2),r=R(e.a1+.5*t*n[0],e.a2+.5*t*n[1],e.w1+.5*t*n[2],e.w2+.5*t*n[3]),i=R(e.a1+.5*t*r[0],e.a2+.5*t*r[1],e.w1+.5*t*r[2],e.w2+.5*t*r[3]),a=R(e.a1+t*i[0],e.a2+t*i[1],e.w1+t*i[2],e.w2+t*i[3]);e.a1+=t/6*(n[0]+2*r[0]+2*i[0]+a[0]),e.a2+=t/6*(n[1]+2*r[1]+2*i[1]+a[1]),e.w1+=t/6*(n[2]+2*r[2]+2*i[2]+a[2]),e.w2+=t/6*(n[3]+2*r[3]+2*i[3]+a[3])}function B(){if(M.textContent=`Clock: ${u.toFixed(1)}s`,l.length<2){D.textContent=`Solo Mode`,D.className=`chaos-status-pill twins`,O.textContent=`Add 2+ Twins to race them!`,k.textContent=`1 Pendulum`,A.textContent=`—`,j.style.width=`0%`;return}let e=I();d===null&&e>=20&&(d=u);let t=Math.min(100,Math.round(e/160*100));A.textContent=`${t}%`,j.style.width=`${Math.max(2,t)}%`,D.classList.remove(`twins`,`drifting`,`chaos`),e<4?(D.textContent=`Still Twins!`,D.classList.add(`twins`)):e<20?(D.textContent=`Drifting...`,D.classList.add(`drifting`)):(D.textContent=`Total Chaos!`,D.classList.add(`chaos`)),d===null?(O.textContent=`Still moving together for`,k.textContent=`${u.toFixed(1)}s`):(O.textContent=`Twins split apart at`,k.textContent=`${d.toFixed(1)}s!`)}function V(){let e=C.width,t=C.height;return{w:e,h:t,pivotX:e*.5,pivotY:t*.45,armPx:Math.min(e,t)*.235}}function H(){let{w:e,h:t,pivotX:n,pivotY:r,armPx:i}=V(),a=Math.min(window.devicePixelRatio||1,2);w.clearRect(0,0,e,t),w.save(),w.strokeStyle=`rgba(148, 163, 184, 0.12)`,w.lineWidth=+a,w.beginPath(),w.arc(n,r,i*2,0,Math.PI*2),w.stroke(),w.restore();for(let e=0;e<l.length;e++){let t=l[e].trail;if(t.length<2)continue;let o=N(e,l.length);w.save(),w.strokeStyle=o,w.lineCap=`round`,w.lineWidth=(l.length===1?2.8:1.8)*a;for(let e=1;e<t.length;e++)w.globalAlpha=e/t.length*(l.length===1?.85:.5),w.beginPath(),w.moveTo(n+t[e-1][0]*i,r+t[e-1][1]*i),w.lineTo(n+t[e][0]*i,r+t[e][1]*i),w.stroke();w.restore()}for(let e=0;e<l.length;e++){let t=l[e],o=n+1*Math.sin(t.a1)*i,s=r+1*Math.cos(t.a1)*i,c=o+1*Math.sin(t.a2)*i,u=s+1*Math.cos(t.a2)*i,d=N(e,l.length),m=e===Math.floor(l.length/2);w.save(),w.globalAlpha=l.length===1?1:m?.98:.65,w.strokeStyle=d,w.lineWidth=(m?2.6:1.6)*a,w.beginPath(),w.moveTo(n,r),w.lineTo(o,s),w.lineTo(c,u),w.stroke(),w.fillStyle=d,w.beginPath(),w.arc(o,s,(m?5.5:3.8)*a,0,Math.PI*2),w.fill(),w.beginPath(),w.arc(c,u,(m?6.8:4.5)*a,0,Math.PI*2),w.fill(),m&&(!f||p>0)&&(w.strokeStyle=`#ffffff`,w.lineWidth=1.8*a,w.beginPath(),w.arc(o,s,9*a,0,Math.PI*2),w.stroke(),w.beginPath(),w.arc(c,u,10.5*a,0,Math.PI*2),w.stroke()),w.restore()}w.save(),w.fillStyle=`#e2e8f0`,w.beginPath(),w.arc(n,r,4.5*a,0,Math.PI*2),w.fill(),w.restore()}function U(){let e=T.width,t=T.height;if(e===0||t===0)return;let n=Math.min(window.devicePixelRatio||1,2);E.clearRect(0,0,e,t);let r=10*n,i=e-r*2,a=t-r*2,o=r+a*.8888888888888888;if(E.save(),E.setLineDash([4*n,4*n]),E.strokeStyle=`rgba(244, 63, 94, 0.45)`,E.lineWidth=1.2*n,E.beginPath(),E.moveTo(r,o),E.lineTo(r+i,o),E.stroke(),E.restore(),E.fillStyle=`#94a3b8`,E.font=`600 ${10*n}px ui-rounded, system-ui, sans-serif`,E.textAlign=`right`,E.fillText(`Chaos line`,r+i,o-4*n),h.length<2||l.length<2)return;let s=E.createLinearGradient(0,r+a,0,r);s.addColorStop(0,`#10b981`),s.addColorStop(.35,`#f59e0b`),s.addColorStop(1,`#f43f5e`),E.strokeStyle=s,E.lineWidth=2.4*n,E.lineCap=`round`,E.beginPath();let c=Math.max(2,h.length-1);for(let e=0;e<h.length;e++){let t=r+e/c*i,n=r+a*(1-Math.min(1,h[e]/180));e===0?E.moveTo(t,n):E.lineTo(t,n)}E.stroke()}function W(){H(),B(),U()}function G(e){let t=C.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);return{x:(e.clientX-t.left)*n,y:(e.clientY-t.top)*n}}let K=t=>{let{x:n,y:r}=G(t),{pivotX:i,pivotY:a,armPx:o}=V(),s=Math.min(window.devicePixelRatio||1,2),c=l[Math.floor(l.length/2)],u=i+1*Math.sin(c.a1)*o,d=a+1*Math.cos(c.a1)*o,h=u+1*Math.sin(c.a2)*o,g=d+1*Math.cos(c.a2)*o,_=26*s;if(Math.hypot(n-h,r-g)<=_)p=2;else if(Math.hypot(n-u,r-d)<=_)p=1;else return;m=f,f=!1,e.onPlayStateChange(f),C.setPointerCapture(t.pointerId)},q=e=>{if(p===0)return;let{x:t,y:n}=G(e),{pivotX:r,pivotY:i,armPx:s}=V();if(p===1)a=Math.atan2(t-r,n-i);else{let e=r+1*Math.sin(a)*s,c=i+1*Math.cos(a)*s;o=Math.atan2(t-e,n-c)}L(),W()},ee=t=>{p!==0&&(p=0,C.releasePointerCapture(t.pointerId),f=m,e.onPlayStateChange(f),W())},te=()=>{i=v.value;let e=t[i];a=e.a1*Math.PI/180,o=e.a2*Math.PI/180,L(),W()},J=()=>{c=Number(y.value),P()},Y=()=>{s=Number(x.value),S.textContent=String(s),L(),W()};C.addEventListener(`pointerdown`,K),C.addEventListener(`pointermove`,q),C.addEventListener(`pointerup`,ee),v.addEventListener(`change`,te),y.addEventListener(`input`,J),x.addEventListener(`input`,Y);function X(){if(f){for(let e=0;e<4;e++){for(let e=0;e<l.length;e++)z(l[e],r);u+=r}for(let e=0;e<l.length;e++){let t=l[e],n=+Math.sin(t.a1)+1*Math.sin(t.a2),r=+Math.cos(t.a1)+1*Math.cos(t.a2);t.trail.push([n,r]),t.trail.length>110&&t.trail.shift()}++_%2==0&&(h.push(I()),h.length>260&&h.shift()),W()}g=requestAnimationFrame(X)}return P(),F(),L(),W(),e.onPlayStateChange(f),g=requestAnimationFrame(X),{toggleRunning(){return f=!f,e.onPlayStateChange(f),W(),f},isRunning(){return f},reset(){let e=t[i];a=e.a1*Math.PI/180,o=e.a2*Math.PI/180,L(),W()},applyChallenge(n){n===`butterfly`?(i=`chaotic`,c=0,s=3):n===`calm`?(i=`regular`,c=0,s=3):n===`tame`?(i=`chaotic`,c=.12,s=3):n===`upside`&&(i=`extreme`,c=0,s=3),v.value=i,y.value=c.toFixed(2),x.value=String(s),S.textContent=String(s),P();let r=t[i];a=r.a1*Math.PI/180,o=r.a2*Math.PI/180,f=!0,e.onPlayStateChange(!0),L(),W()},resize(){F(),W()},destroy(){cancelAnimationFrame(g),C.removeEventListener(`pointerdown`,K),C.removeEventListener(`pointermove`,q),C.removeEventListener(`pointerup`,ee),v.removeEventListener(`change`,te),y.removeEventListener(`input`,J),x.removeEventListener(`input`,Y)}}}},r=[{color:`#38bdf8`,glow:`rgba(56, 189, 248, 0.45)`},{color:`#fb923c`,glow:`rgba(251, 146, 60, 0.45)`},{color:`#c084fc`,glow:`rgba(192, 132, 252, 0.45)`},{color:`#34d399`,glow:`rgba(52, 211, 153, 0.45)`},{color:`#f472b6`,glow:`rgba(244, 114, 182, 0.45)`}],i=[e,n,{id:`space`,name:`Space Slingshot`,shortName:`Space Slingshot`,emoji:`🪐`,tagline:`Start with a peaceful 2-planet orbit, then drop a 3rd planet in and watch gravity go wild`,challenges:[{id:`break-pair`,emoji:`🪐`,title:`Break a peaceful 2-planet orbit`,prompt:`Starts with 2 equal planets in a calm loop. Click "+ Drop 3rd Planet" (or drag in space) to see what a 3rd planet does!`},{id:`figure8`,emoji:`♾️`,title:`Test the Secret Figure-8`,prompt:`Three equal planets chasing each other along one infinity track—click "👋 Nudge!" to see if the loop survives.`},{id:`slingshot`,emoji:`🚀`,title:`Spot a gravity slingshot`,prompt:`Watch 3 planets weave around each other—keep an eye out for a super-close pass right before one gets launched away!`},{id:`solar`,emoji:`☀️`,title:`Invade a mini solar system`,prompt:`One heavy Sun keeps 2 small planets in neat lanes—drag in space to fling a rogue planet through their neighborhood!`}],whyCards:[{question:`Why is a pair of planets peaceful, while a trio goes wild?`,answer:`With just two planets, gravity pulls straight between them, locking them into a repeating loop. Add a third planet of similar weight and all three constantly tug each other off-course—a three-way tug-of-war that almost never settles down.`,scienceTerm:`The Three-Body Problem`},{question:`How can gravity launch a planet OUT into deep space?`,answer:`When two planets whip super close past each other, one can steal a burst of speed from the other like a cracking whip—shooting away faster than gravity can pull it back! NASA uses this exact trick to speed up space probes.`,scienceTerm:`Gravity Assist / Slingshot`},{question:`How does that Figure-8 loop stay together?`,answer:`Mathematicians discovered a few ultra-rare orbits where 3 equal planets take turns pulling each other along the exact same infinity track. Because it is balanced on a knife-edge, even a tiny nudge breaks the spell!`,scienceTerm:`Periodic 3-Body Orbit`}],teacherGuide:{bigAha:`The core “aha!” for students is seeing that gravity does not only pull things together—adding just one extra planet to a peaceful orbit turns it into a tug-of-war where a close pass can whip and launch a planet completely out into deep space. Physically, this contrasts the integrable Kepler two-body problem (closed conic-section orbits) with the non-integrable Newtonian three-body problem: during close gravitational encounters, momentum and kinetic energy transfer between bodies can accelerate one body past local escape velocity while leaving the remaining pair more tightly bound, unless a massive central star dominates the gravitational potential.`,openingScript:`We usually picture orbits in space like steady clockwork—Earth travels around the Sun in a calm, dependable loop year after year. Today we are going to test whether orbits in space are always that peaceful, or if inviting just one extra neighbor into orbit can change everything. Before we drop another planet in, make your prediction!`,prompts:[{timing:`While showing Peaceful Pair, before dropping a 3rd planet`,image:`./diagrams/space-trio.jpg`,imageAlt:`Diagram of two glowing planets orbiting in a clean circle as a third glowing planet approaches with a question mark`,question:`Two planets orbiting each other repeat a smooth circle forever. If we drop a 3rd planet of the same size nearby, what happens over time?`,choices:[`A) They settle into a neat 3-planet pattern`,`B) They weave around chaotically forever`,`C) Gravity eventually flings one planet completely out into deep space`],listenFor:`Students usually assume gravity only pulls things together (into a group or a crash), so seeing gravity whip and fling a planet away is genuinely surprising.`},{timing:`Before switching to Mini Solar System`,image:`./diagrams/space-solar.jpg`,imageAlt:`Split diagram comparing one huge Sun with tiny orbiting planets on the left against three equal-sized planets with tangled paths on the right`,question:`Our own solar system has 8 planets and has not flung Earth into deep space! What is different about our solar system compared to 3 equal-sized planets?`,listenFor:`Helps students connect what they already know—our Sun is hundreds of times heavier than the planets, so its huge pull acts like an anchor keeping everyone in neat lanes.`}],debrief:`Right before a planet got flung out into deep space, what did you notice happening between two of the planets?`,debriefTakeaway:`Ejections happen right after a super-close near-miss, where one planet steals speed from another like a gravitational slingshot.`,closingScript:`You just witnessed the famous Three-Body Problem: two planets lock into a repeating rhythm, while three equal-sized planets pull each other into an unpredictable tug-of-war where a close pass can slingshot one straight out into deep space. Our own solar system stays peaceful because the Sun is hundreds of times heavier than all the planets combined—acting like a giant anchor at the center.`},mount(e){let t=.0025,n=`pair`,i=[],a=0,o=null,s=0,c=1/0,l=1,u=1,d=!0,f=0,p=null,m=null,h=Array.from({length:75},()=>({x:Math.random(),y:Math.random(),r:.6+Math.random()*1.4,a:.25+Math.random()*.65}));e.controls.innerHTML=`
      <div class="control-group">
        <label class="control-label">
          <span>Orbit Setup</span>
          <select id="sp-preset" class="select-input">
            <option value="pair" selected>Peaceful Pair (2 Planets)</option>
            <option value="solar">Mini Solar System (Sun + Planets)</option>
            <option value="figure8">Secret Figure-8 (3 Planets)</option>
            <option value="trio">Chaotic Trio (3 Planets)</option>
          </select>
        </label>
        <button id="sp-add" type="button" class="btn btn-pill">+ Drop 3rd Planet</button>
        <button id="sp-nudge" type="button" class="btn btn-pill">👋 Nudge!</button>
      </div>
      <div class="control-group">
        <label class="slider-label">
          <span>Speed</span>
          <input id="sp-speed" type="range" min="0.4" max="2.4" step="0.2" value="1.0" />
          <span id="sp-speed-val" class="mono-val">1.0×</span>
        </label>
      </div>
    `,e.viewport.innerHTML=`
      <div class="pendulum-grid">
        <div class="canvas-frame">
          <canvas id="sp-canvas" class="pend-canvas"></canvas>
        </div>
        <div class="chaos-panel">
          <div class="chaos-header">
            <h3 class="chaos-title">Orbit Stability</h3>
            <span id="sp-status" class="chaos-status-pill twins">Peaceful Orbit</span>
          </div>

          <div class="chaos-timer-box">
            <div class="chaos-timer-label" id="sp-timer-label">Orbiting safely for</div>
            <div class="chaos-timer-value" id="sp-timer-val">0.0s</div>
          </div>

          <div class="space-stats-grid">
            <div class="space-stat-card">
              <div class="chaos-timer-label">Bodies</div>
              <div class="space-stat-val" id="sp-count">2</div>
            </div>
            <div class="space-stat-card">
              <div class="chaos-timer-label">Closest Pass</div>
              <div class="space-stat-val" id="sp-close">Calm</div>
            </div>
          </div>

          <div class="chaos-timer-box">
            <div class="chaos-timer-label">What’s happening right now</div>
            <div class="space-tip-text" id="sp-live-explain">
              Two equal planets balance each other’s pull, tracing the exact same loop forever.
            </div>
          </div>
        </div>
      </div>
    `,e.footer.innerHTML=`
      <div class="footer-metrics">
        <span>Click &amp; drag anywhere in space to pull back a slingshot and fling a new planet into orbit!</span>
      </div>
      <div class="footer-legend">
        <span id="sp-best" class="mono-val"></span>
      </div>
    `;let g=e.controls.querySelector(`#sp-preset`),_=e.controls.querySelector(`#sp-add`),v=e.controls.querySelector(`#sp-nudge`),y=e.controls.querySelector(`#sp-speed`),b=e.controls.querySelector(`#sp-speed-val`),x=e.viewport.querySelector(`#sp-canvas`),S=x.getContext(`2d`),C=e.viewport.querySelector(`#sp-status`),w=e.viewport.querySelector(`#sp-timer-label`),T=e.viewport.querySelector(`#sp-timer-val`),E=e.viewport.querySelector(`#sp-count`),D=e.viewport.querySelector(`#sp-close`),O=e.viewport.querySelector(`#sp-live-explain`),k=e.footer.querySelector(`#sp-best`);function A(){let e=Math.min(window.devicePixelRatio||1,2),t=x.getBoundingClientRect();t.width>0&&t.height>0&&(x.width=Math.round(t.width*e),x.height=Math.round(t.height*e))}function j(e,t,n,i,a,o,s){let c=r[o%r.length];return{x:e,y:t,vx:n,vy:i,mass:a,radius:6+a**.33*5,color:c.color,glow:c.glow,name:s,trail:[],escaped:!1}}function M(e){if(n=e,g.value=e,a=0,o=null,c=1/0,u=1,e===`pair`){let e=.85,t=Math.sqrt(1/(4*e));i=[j(-.85,0,0,-t,1,0,`A`),j(e,0,0,t,1,1,`B`)]}else if(e===`figure8`)i=[j(-.97000436,.24308753,.466203685,.43236573,1,0,`1`),j(.97000436,-.24308753,.466203685,.43236573,1,1,`2`),j(0,0,-.93240737,-.86473146,1,2,`3`)];else if(e===`trio`)i=[j(-.85,-.25,.22,-.52,1,0,`1`),j(.82,-.18,-.18,.56,1,1,`2`),j(.05,.92,-.04,-.04,.9,2,`3`)];else{let e=.006,t=.01,n=.72,r=1.48,a=Math.sqrt(5*n*n/.5304**1.5),o=Math.sqrt(5*r*r/2.2024**1.5);i=[{x:0,y:0,vx:0,vy:-(e*a-t*o)/5,mass:5,radius:14,color:`#facc15`,glow:`rgba(250, 204, 21, 0.5)`,name:`Sun`,trail:[],escaped:!1},{...j(n,0,0,a,e,0,`1`),radius:6.5},{...j(-1.48,0,0,-o,t,2,`2`),radius:8}]}N(),R()}function N(){let e=n===`solar`?`Rogue Planet`:`Planet`;i.length>=6?_.textContent=`Max Planets (6)`:i.length===2?_.textContent=`+ Drop 3rd Planet`:_.textContent=`+ Drop ${e}`,_.disabled=i.length>=6}function P(){if(i.length>=6)return;let e=i.length,t=Math.random()*Math.PI*2,r=1.25+Math.random()*.45,s=Math.cos(t)*r,l=Math.sin(t)*r,u=n===`solar`?1.45+Math.random()*.35:.55+Math.random()*.25,d=j(s,l,-Math.sin(t)*u-Math.cos(t)*.12,Math.cos(t)*u-Math.sin(t)*.12,n===`solar`?.08:.85,e,String(e+1));n===`solar`&&(d.radius=8.5),i.push(d),i.length===3&&(a=0,o=null,c=1/0),N(),R()}function F(){if(i.length===0)return;let e=i[i.length-1];e.vx+=(Math.random()-.5)*.14+.05,e.vy+=(Math.random()-.5)*.14-.04}function I(e,t,n){let r=i.length,a=Array(r).fill(0),o=Array(r).fill(0);for(let s=0;s<r;s++)for(let c=s+1;c<r;c++){let r=e[c]-e[s],l=t[c]-t[s],d=r*r+l*l+n,f=u/(d*Math.sqrt(d));a[s]+=r*f*i[c].mass,o[s]+=l*f*i[c].mass,a[c]-=r*f*i[s].mass,o[c]-=l*f*i[s].mass}return{ax:a,ay:o}}function L(e){let t=i.length;if(t===0)return;let r=n===`figure8`&&t===3?1e-6:.012,l=i.map(e=>e.x),u=i.map(e=>e.y),d=i.map(e=>e.vx),f=i.map(e=>e.vy),p=I(l,u,r),m=l.map((t,n)=>t+.5*e*d[n]),h=u.map((t,n)=>t+.5*e*f[n]),g=d.map((t,n)=>t+.5*e*p.ax[n]),_=f.map((t,n)=>t+.5*e*p.ay[n]),v=I(m,h,r),y=l.map((t,n)=>t+.5*e*g[n]),b=u.map((t,n)=>t+.5*e*_[n]),x=d.map((t,n)=>t+.5*e*v.ax[n]),S=f.map((t,n)=>t+.5*e*v.ay[n]),C=I(y,b,r),w=l.map((t,n)=>t+e*x[n]),T=u.map((t,n)=>t+e*S[n]),E=d.map((t,n)=>t+e*C.ax[n]),D=f.map((t,n)=>t+e*C.ay[n]),O=I(w,T,r);for(let n=0;n<t;n++)i[n].x+=e/6*(d[n]+2*g[n]+2*x[n]+E[n]),i[n].y+=e/6*(f[n]+2*_[n]+2*S[n]+D[n]),i[n].vx+=e/6*(p.ax[n]+2*v.ax[n]+2*C.ax[n]+O.ax[n]),i[n].vy+=e/6*(p.ay[n]+2*v.ay[n]+2*C.ay[n]+O.ay[n]);let k=0,A=0,j=0;for(let e of i)e.escaped||(k+=e.x*e.mass,A+=e.y*e.mass,j+=e.mass);j>0&&(k/=j,A/=j);for(let e=0;e<t;e++){for(let n=e+1;n<t;n++){let t=Math.hypot(i[n].x-i[e].x,i[n].y-i[e].y);t<c&&(c=t)}let n=Math.hypot(i[e].x-k,i[e].y-A);!i[e].escaped&&n>4.6&&(i[e].escaped=!0,o===null&&t>=3&&(o=a)>s&&(s=o))}}function R(){let e=i.length,t=i.some(e=>e.escaped);E.textContent=String(e),c<.28?D.textContent=`WHIP CLOSE!`:c<.65?D.textContent=`Close!`:D.textContent=`Calm`,C.classList.remove(`twins`,`drifting`,`chaos`),t?(C.textContent=`Planet Ejected!`,C.classList.add(`chaos`),O.textContent=`Slingshot! One planet stole a burst of speed during a close pass and broke free of gravity forever.`):e<=2?(C.textContent=`Peaceful Orbit`,C.classList.add(`twins`),O.textContent=`Two equal planets balance each other’s pull, tracing the exact same loop forever.`):n===`solar`&&e===3&&c>.55?(C.textContent=`Peaceful Orbit`,C.classList.add(`twins`),O.textContent=`Because the Sun is hundreds of times heavier than the planets, its gravity keeps everyone in neat lanes.`):n===`figure8`&&e===3&&c>.55?(C.textContent=`Figure-8 Lock`,C.classList.add(`twins`),O.textContent=`Three equal planets taking turns on one fragile infinity track. Click Nudge to test its balance!`):(C.textContent=`Wild Dance!`,C.classList.add(`drifting`),O.textContent=`Three-way gravity tug-of-war! Watch what happens when two planets whip close past each other.`),o===null?(w.textContent=e>=3?`Everyone staying in orbit for`:`Orbiting peacefully for`,T.textContent=`${a.toFixed(1)}s`):(w.textContent=`A planet escaped at`,T.textContent=`${o.toFixed(1)}s 🚀`),s>0?k.textContent=`Best 3+ survival: ${s.toFixed(1)}s`:k.textContent=``}function z(){let e=x.width,t=x.height,n=Math.min(e,t)*.24,r=0,a=0,o=0;for(let e of i)e.escaped||(r+=e.x*e.mass,a+=e.y*e.mass,o+=e.mass);return o>0&&(r/=o,a/=o),{w:e,h:t,cx:e*.5,cy:t*.5,scale:n,comX:r,comY:a}}function B(){let{w:e,h:t,cx:n,cy:r,scale:a,comX:o,comY:s}=z(),c=Math.min(window.devicePixelRatio||1,2);S.clearRect(0,0,e,t);for(let n of h)S.fillStyle=`rgba(226, 232, 240, ${n.a})`,S.beginPath(),S.arc(n.x*e,n.y*t,n.r*c,0,Math.PI*2),S.fill();for(let e of i){let t=e.trail;if(!(t.length<2)){S.save(),S.strokeStyle=e.color,S.lineWidth=2.1*c,S.lineCap=`round`;for(let e=1;e<t.length;e++){S.globalAlpha=e/t.length*.72;let i=n+(t[e-1][0]-o)*a,c=r+(t[e-1][1]-s)*a,l=n+(t[e][0]-o)*a,u=r+(t[e][1]-s)*a;S.beginPath(),S.moveTo(i,c),S.lineTo(l,u),S.stroke()}S.restore()}}for(let e of i){let t=n+(e.x-o)*a,i=r+(e.y-s)*a,l=e.radius*c,u=S.createRadialGradient(t,i,l*.2,t,i,l*2.4);u.addColorStop(0,e.glow),u.addColorStop(1,`rgba(0,0,0,0)`),S.fillStyle=u,S.beginPath(),S.arc(t,i,l*2.4,0,Math.PI*2),S.fill(),S.fillStyle=e.color,S.beginPath(),S.arc(t,i,l,0,Math.PI*2),S.fill(),S.strokeStyle=`rgba(255,255,255,0.65)`,S.lineWidth=1.2*c,S.stroke()}if(p&&m){let e=p.sx-m.sx,t=p.sy-m.sy;S.save(),S.setLineDash([5*c,5*c]),S.strokeStyle=`#38bdf8`,S.lineWidth=2.2*c,S.beginPath(),S.moveTo(p.sx,p.sy),S.lineTo(p.sx+e,p.sy+t),S.stroke(),S.setLineDash([]),S.fillStyle=`#38bdf8`,S.beginPath(),S.arc(p.sx,p.sy,7*c,0,Math.PI*2),S.fill(),S.restore()}}function V(e){let t=x.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);return{sx:(e.clientX-t.left)*n,sy:(e.clientY-t.top)*n}}let H=e=>{if(i.length>=6)return;let{sx:t,sy:n}=V(e),{cx:r,cy:a,scale:o,comX:s,comY:c}=z();p={sx:t,sy:n,wx:(t-r)/o+s,wy:(n-a)/o+c},m={sx:t,sy:n},x.setPointerCapture(e.pointerId)},U=e=>{p&&(m=V(e),d||B())},W=e=>{if(!p||!m)return;let{scale:t}=z(),r=n===`solar`?1.6:.9,s=(p.sx-m.sx)/t*r,l=(p.sy-m.sy)/t*r,u=i.length,d=n===`solar`?.08:.85,f=j(p.wx,p.wy,s,l,d,u,String(u+1));n===`solar`&&(f.radius=8.5),i.push(f),i.length===3&&(a=0,o=null,c=1/0),p=null,m=null,x.releasePointerCapture(e.pointerId),N(),R(),B()},G=()=>{M(g.value),B()},K=()=>{l=Number(y.value),b.textContent=`${l.toFixed(1)}×`};x.addEventListener(`pointerdown`,H),x.addEventListener(`pointermove`,U),x.addEventListener(`pointerup`,W),g.addEventListener(`change`,G),_.addEventListener(`click`,P),v.addEventListener(`click`,F),y.addEventListener(`input`,K);function q(){if(d){let e=Math.max(2,Math.round(7*l));for(let n=0;n<e;n++)L(t),a+=t;for(let e of i)e.trail.push([e.x,e.y]),e.trail.length>150&&e.trail.shift();R(),B()}f=requestAnimationFrame(q)}return A(),M(`pair`),B(),e.onPlayStateChange(d),f=requestAnimationFrame(q),{toggleRunning(){return d=!d,e.onPlayStateChange(d),d},isRunning(){return d},reset(){M(n),B()},applyChallenge(t){t===`break-pair`?M(`pair`):t===`figure8`?M(`figure8`):t===`slingshot`?M(`trio`):t===`solar`&&M(`solar`),d=!0,e.onPlayStateChange(!0),B()},resize(){A(),B()},destroy(){cancelAnimationFrame(f),x.removeEventListener(`pointerdown`,H),x.removeEventListener(`pointermove`,U),x.removeEventListener(`pointerup`,W),g.removeEventListener(`change`,G),_.removeEventListener(`click`,P),v.removeEventListener(`click`,F),y.removeEventListener(`input`,K)}}}}],a=document.querySelector(`#app`);a.innerHTML=`
  <div class="app-shell">
    <header class="app-header">
      <div class="brand">
        <div class="brand-badge" aria-hidden="true">⚡</div>
        <div>
          <h1>WonderLab</h1>
          <p id="sim-tagline"></p>
        </div>
      </div>
      <div class="nav-cluster">
        <nav id="sim-tabs" class="tab-bar" role="tablist" aria-label="Experiments"></nav>
        <button id="overview-tab-btn" type="button" class="teacher-nav-btn" aria-pressed="false">🍎 Teacher Overview</button>
      </div>
    </header>

    <div id="lesson-view" class="lesson-view">
      <main class="sim-card">
        <div class="sim-toolbar">
          <div class="toolbar-transport">
            <button id="play-btn" type="button" class="btn btn-primary">Pause</button>
            <button id="reset-btn" type="button" class="btn">Reset</button>
          </div>
          <div id="sim-controls" class="sim-controls"></div>
        </div>

        <div id="sim-viewport"></div>
        <div id="sim-footer" class="sim-footer"></div>
      </main>

      <section class="section-card" aria-label="Try This Challenges">
        <div class="section-header">
          <h2>Try This!</h2>
          <span class="section-sub">Click any mini-experiment to load it right away</span>
        </div>
        <div id="challenges-grid" class="challenges-grid"></div>
      </section>

      <section class="section-card" aria-label="Wait, Why?">
        <div class="section-header">
          <h2>Wait, Why Did That Happen?</h2>
        </div>
        <div id="why-grid" class="why-grid"></div>
      </section>

      <details id="teacher-drawer" class="teacher-drawer">
        <summary class="teacher-summary">
          <span class="teacher-summary-left">
            <span aria-hidden="true">🍎</span>
            <span>For Teachers</span>
            <span class="teacher-summary-sub">— 4-step lesson script &amp; pre-activity prompts</span>
          </span>
          <span class="teacher-chevron" aria-hidden="true">▾</span>
        </summary>
        <div id="teacher-content" class="teacher-content"></div>
      </details>
    </div>

    <div id="overview-view" class="overview-view" hidden></div>
  </div>
`;var o=a.querySelector(`#sim-tagline`),s=a.querySelector(`#sim-tabs`),c=a.querySelector(`#overview-tab-btn`),l=a.querySelector(`#lesson-view`),u=a.querySelector(`#overview-view`),d=a.querySelector(`#play-btn`),f=a.querySelector(`#reset-btn`),p=a.querySelector(`#sim-controls`),m=a.querySelector(`#sim-viewport`),h=a.querySelector(`#sim-footer`),g=a.querySelector(`#challenges-grid`),_=a.querySelector(`#why-grid`),v=a.querySelector(`#teacher-drawer`),y=a.querySelector(`#teacher-content`),b=null,x=``,S=!1;function C(){s.innerHTML=``;for(let e of i){let t=document.createElement(`button`);t.type=`button`,t.className=`tab-btn`,t.setAttribute(`role`,`tab`),t.setAttribute(`aria-selected`,String(!S&&e.id===x)),t.textContent=`${e.emoji} ${e.shortName}`,t.addEventListener(`click`,()=>k(e.id)),s.appendChild(t)}c.setAttribute(`aria-pressed`,String(S))}function w(e){g.innerHTML=``;for(let t of e.challenges){let e=document.createElement(`button`);e.type=`button`,e.className=`challenge-btn`,e.innerHTML=`
      <div class="challenge-top">
        <span>${t.emoji}</span>
        <span>${t.title}</span>
      </div>
      <div class="challenge-prompt">${t.prompt}</div>
    `,e.addEventListener(`click`,()=>{g.querySelectorAll(`.challenge-btn`).forEach(e=>e.classList.remove(`active`)),e.classList.add(`active`),b?.applyChallenge(t.id)}),g.appendChild(e)}}function T(e,t,n){e.addEventListener(`click`,()=>{navigator.clipboard?.writeText(t).then(()=>{e.textContent=`Copied!`,window.setTimeout(()=>{e.textContent=n},1500)},()=>{e.textContent=`Copy failed`,window.setTimeout(()=>{e.textContent=n},1500)})})}function E(e){v.open=!1,y.innerHTML=``;let t=document.createElement(`div`);t.className=`drawer-overview-row`;let n=document.createElement(`button`);n.type=`button`,n.className=`link-btn`,n.textContent=`View full WonderLab Teacher Overview →`,n.addEventListener(`click`,()=>O()),t.appendChild(n);let r=document.createElement(`div`);r.className=`teacher-intro-box`,r.innerHTML=`
    <div class="script-callout-header">
      <span class="step-badge">Step 1 · Say to Open</span>
      <button type="button" class="copy-btn">Copy script</button>
    </div>
    <p class="script-quote">“${e.teacherGuide.openingScript}”</p>
  `,T(r.querySelector(`.copy-btn`),e.teacherGuide.openingScript,`Copy script`);let i=document.createElement(`div`);i.className=`lesson-step-bar`,i.innerHTML=`<span class="step-badge">Step 2 · Pre-Activity Prediction Polls</span><span class="lesson-step-note">Ask before students touch the controls</span>`;let a=document.createElement(`div`);a.className=`teacher-prompts-grid`;for(let t of e.teacherGuide.prompts){let e=document.createElement(`article`);e.className=`teacher-prompt-card`;let n=t.choices?`${t.question}
${t.choices.join(`
`)}`:t.question,r=t.choices?`<ul class="choice-list">${t.choices.map(e=>`<li>${e}</li>`).join(``)}</ul>`:``,i=t.image?`<div class="teacher-diagram-wrap"><img src="${t.image}" alt="${t.imageAlt??``}" class="teacher-diagram" loading="lazy" /></div>`:``;e.innerHTML=`
      <div class="teacher-card-top">
        <span class="timing-pill">${t.timing}</span>
        <button type="button" class="copy-btn">Copy prompt</button>
      </div>
      ${i}
      <p class="teacher-question">“${t.question}”</p>
      ${r}
      <p class="listen-note"><strong>Listen for:</strong> ${t.listenFor}</p>
    `,T(e.querySelector(`.copy-btn`),n,`Copy prompt`),a.appendChild(e)}let o=document.createElement(`div`);o.className=`explore-step-box`,o.innerHTML=`
    <span class="step-badge">Step 3 · Interactive Exploration</span>
    <span>Let students test their predictions using the simulation controls and the <strong>Try This!</strong> challenges above (5–10 min).</span>
  `;let s=document.createElement(`div`);if(s.className=`debrief-box`,s.innerHTML=`
    <div class="script-callout-header">
      <span class="debrief-label">Step 4 · Debrief &amp; Wrap-Up Summary</span>
      <button type="button" class="copy-btn">Copy wrap-up</button>
    </div>
    <p><strong>Ask the class:</strong> “${e.teacherGuide.debrief}”</p>
    <p class="debrief-takeaway"><strong>Target takeaway:</strong> ${e.teacherGuide.debriefTakeaway}</p>
    <div class="closing-script-wrap">
      <span class="closing-script-label">Say to Close</span>
      <p class="script-quote">“${e.teacherGuide.closingScript}”</p>
    </div>
  `,T(s.querySelector(`.copy-btn`),e.teacherGuide.closingScript,`Copy wrap-up`),y.appendChild(t),y.appendChild(r),y.appendChild(i),y.appendChild(a),y.appendChild(o),y.appendChild(s),e.teacherGuide.companion){let t=e.teacherGuide.companion,n=document.createElement(`div`);n.className=`companion-box`,n.innerHTML=`
      <div class="companion-body">
        <span class="companion-label">Companion Activity</span>
        <h4 class="companion-title">${t.title}</h4>
        <p>${t.description}</p>
      </div>
      <a href="${t.url}" target="_blank" rel="noopener noreferrer" class="btn companion-link">${t.linkLabel}</a>
    `,y.appendChild(n)}}function D(){u.innerHTML=`
    <section class="overview-hero">
      <h2>🍎 Teacher’s Overview of WonderLab</h2>
      <p>
        WonderLab is designed for <strong>10–14 year olds</strong> with one primary goal: <strong>piquing curiosity before introducing equations</strong>. Every simulation starts in a calm, predictable state and invites students to push a single parameter across a tipping point into surprising, emergent, or chaotic motion.
      </p>
      <div class="flow-steps-grid">
        <div class="flow-step-card">
          <span class="step-badge">Step 1</span>
          <strong>Say to Open</strong>
          <p>Read a 20-second hook framing an everyday mystery before anyone touches the controls.</p>
        </div>
        <div class="flow-step-card">
          <span class="step-badge">Step 2</span>
          <strong>Predict (Pre-Activity)</strong>
          <p>Take a quick show-of-hands vote using the illustrated prompts to surface intuition.</p>
        </div>
        <div class="flow-step-card">
          <span class="step-badge">Step 3</span>
          <strong>Explore Interactively</strong>
          <p>Give students 5–10 minutes with the sliders and <em>Try This!</em> cards to test their guesses.</p>
        </div>
        <div class="flow-step-card">
          <span class="step-badge">Step 4</span>
          <strong>Debrief &amp; Close</strong>
          <p>Ask one wrap-up question and read the closing summary to lock in the core takeaway.</p>
        </div>
      </div>
    </section>

    <section class="overview-lessons-grid" aria-label="Lesson goals and physics principles"></section>
  `;let e=u.querySelector(`.overview-lessons-grid`);for(let t of i){let n=document.createElement(`article`);n.className=`overview-lesson-card`,n.innerHTML=`
      <div class="overview-lesson-header">
        <h3 class="overview-lesson-title">${t.emoji} ${t.name}</h3>
        <button type="button" class="btn btn-primary open-lesson-btn">Open Lesson →</button>
      </div>
      <div class="overview-aha-text">${t.teacherGuide.bigAha}</div>
    `,n.querySelector(`.open-lesson-btn`).addEventListener(`click`,()=>{k(t.id),window.scrollTo({top:0,behavior:`smooth`})}),e.appendChild(n)}}function O(){if(S)return;b&&=(b.destroy(),null),S=!0,l.hidden=!0,u.hidden=!1,o.textContent=`Educator guide, 4-step lesson arc, and core physics principles across all three experiments`,C(),D();let e=new URL(window.location.href);e.searchParams.set(`sim`,`teachers`),window.history.replaceState(null,``,e.toString())}function k(e){if(e===`teachers`){O();return}let t=i.find(t=>t.id===e)??i[0];if(!S&&t.id===x&&b)return;b&&=(b.destroy(),null),S=!1,l.hidden=!1,u.hidden=!0,x=t.id,o.textContent=t.tagline,C(),w(t),function(e){_.innerHTML=e.whyCards.map(e=>`
      <article class="why-card">
        <h3>${e.question}</h3>
        <p>${e.answer}</p>
        <span class="science-tag">Real science name: ${e.scienceTerm}</span>
      </article>
    `).join(``)}(t),E(t);let n=new URL(window.location.href);n.searchParams.set(`sim`,t.id),window.history.replaceState(null,``,n.toString()),b=t.mount({viewport:m,controls:p,footer:h,onPlayStateChange:e=>{d.textContent=e?`Pause`:`Play`}})}c.addEventListener(`click`,()=>{O()}),d.addEventListener(`click`,()=>{b?.toggleRunning()}),f.addEventListener(`click`,()=>{g.querySelectorAll(`.challenge-btn`).forEach(e=>e.classList.remove(`active`)),b?.reset()}),window.addEventListener(`resize`,()=>{b?.resize()}),window.addEventListener(`keydown`,e=>{let t=e.target?.tagName;t!==`INPUT`&&t!==`SELECT`&&t!==`TEXTAREA`&&(e.code===`Space`?(e.preventDefault(),b?.toggleRunning()):(e.key===`r`||e.key===`R`)&&b?.reset())}),k(new URLSearchParams(window.location.search).get(`sim`)||`fluid`);