// رسوم التصاميم 4 و5 و6. تُرسم على مقاس الشاشة الفعلي حتى تبقى الأعمدة والنخيل في مواضعها.
const F1=n=>n.toFixed(1);
let sd=77;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;

/* ── ظلال الحرم: مظلتان ورواق بعيد ── */
const UMB={
 light:{sky:['#bdd3da','#eaf0ee','#f8efe2'],c:['#fffaf0','#f6ead3','#e2d0b0'],rib:'#a58350',band:'#1f4a5f',gold:'#c2933f',col:'#e9e3d6',hi:.5,sh:['#5d4a2c',.2],glow:['#fff6df',.3],arc:['#b9c4c4','#f1efe9','#e6e9e6','#cfd9da'],ao:.62,floor:'#e9e7e0',line:'#cfccc2'},
 dark:{sky:['#07121b','#10222e','#1c3646'],c:['#e8c98f','#b88f55','#57452f'],rib:'#3b2c1a',band:'#173749',gold:'#d9ac57',col:'#8b8371',hi:.18,sh:['#0b1620',.62],glow:['#ffdc97',.5],arc:['#3a4c55','#71797a','#22343f','#1a2d38'],ao:.5,floor:'#122430',line:'#213947'}};
function umb(cx,w,top,neck,floor,t,id){const h=w/2,col=Math.max(12,Math.min(26,w*.034)),c=col*.6;let s='';
 const pt=(k,u)=>[cx+k*(c+(h-c)*Math.pow(1-u,1.55)),top+(neck-top)*u],ln=(k,r)=>{const a=[];for(let i=0;i<=20;i++)a.push(pt(k,i/20).map(F1).join(' '));return (r?a.reverse():a).join('L')};
 const body=`M${ln(-1)}L${ln(1,1)}z`;
 s+=`<defs><linearGradient id="${id}"><stop stop-color="${t.c[2]}"/><stop offset=".3" stop-color="${t.c[1]}"/><stop offset=".5" stop-color="${t.c[0]}"/><stop offset=".72" stop-color="${t.c[1]}"/><stop offset="1" stop-color="${t.c[2]}"/></linearGradient><linearGradient id="${id}g" x2="0" y2="1"><stop stop-color="${t.sh[0]}" stop-opacity="${t.sh[1]}"/><stop offset="1" stop-color="${t.glow[0]}" stop-opacity="${t.glow[1]}"/></linearGradient></defs><path d="${body}" fill="url(#${id})"/><path d="${body}" fill="url(#${id}g)"/>`;
 const n=w>500?26:18;for(let i=1;i<n;i++){const m=i===n/2;s+=`<path d="M${ln(-1+2*i/n)}" fill="none" stroke="${t.rib}" stroke-width="${m?2.6:.8}" opacity="${m?.9:.36}"/>`}
 const bh=22,m=Math.max(8,Math.round(w/24)),e=w/m;s+=`<rect x="${F1(cx-h)}" y="${top-bh}" width="${F1(w+.5)}" height="${bh}" fill="${t.band}"/>`;
 for(let i=0;i<m;i++)s+=`<path d="M${F1(cx-h+e*(i+.5))} ${top-bh/2-6}l6 6-6 6-6-6z" fill="${t.gold}"/>`;
 s+=`<rect x="${F1(cx-col/2)}" y="${neck-4}" width="${F1(col)}" height="${floor-neck+4}" fill="${t.col}"/><rect x="${F1(cx-col/2)}" y="${neck-4}" width="${F1(col*.3)}" height="${floor-neck+4}" fill="#fff" opacity="${t.hi}"/>`;
 for(const y of[neck+4,neck+col*1.15,floor-col*.9])s+=`<rect x="${F1(cx-col*.72)}" y="${F1(y)}" width="${F1(col*1.44)}" height="${F1(col*.28)}" rx="1" fill="${t.gold}"/>`;
 return s}
function arcade(w,n,floor,t){const e=w/n,r=e*.36,R=r*1.28,ox=R-r,sp=floor-e*.78;let s=`<rect y="${F1(sp-e*.78)}" width="${w}" height="${F1(floor-sp+e*.78)}" fill="${t.arc[2]}"/>`;
 for(let i=0;i<n;i++){const c=e*(i+.5),P=(q,u,d)=>{const a=Math.acos(ox/q)*u;return F1(c+d*(q*Math.cos(a)-ox))+' '+F1(sp-q*Math.sin(a))},k=7,a=[],b=[];
  for(const d of[1,-1])for(let j=0;j<k;j++)s+=`<path d="M${P(R,j/k,d)}L${P(R,(j+1)/k,d)}L${P(R*1.24,(j+1)/k,d)}L${P(R*1.24,j/k,d)}z" fill="${t.arc[j%2?0:1]}"/>`;
  for(let j=0;j<=10;j++){a.push(P(R,j/10,1));b.unshift(P(R,j/10,-1))}
  s+=`<path d="M${F1(c+r)} ${floor}L${a.join('L')}L${b.join('L')}L${F1(c-r)} ${floor}z" fill="${t.arc[3]}"/>`}
 return s}
function sceneD(w,h,th){const t=UMB[th],big=w>=940,floor=h-(big?170:44),neck=big?Math.round(Math.min(262,w*.19)):Math.round(Math.min(170,w*.42));
 let s=`<defs><linearGradient id="dsk" x2="0" y2="1"><stop stop-color="${t.sky[0]}"/><stop offset=".6" stop-color="${t.sky[1]}"/><stop offset="1" stop-color="${t.sky[2]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#dsk)"/><g opacity="${t.ao}">${arcade(w,Math.max(5,Math.round(w/92)),floor,t)}</g>${big?`<path d="M0 0H${w*.25}V${floor}H0zM${w*.75} 0H${w}V${floor}H${w*.75}z" fill="${t.sky[1]}" opacity=".62" transform="translate(0 ${floor}) scale(1 .22) translate(0 ${-floor})"/>`:''}<rect y="${floor}" width="${w}" height="${h-floor}" fill="${t.floor}"/>`;
 for(let i=-24;i<=24;i++)s+=`<path d="M${F1(w/2+i*46)} ${floor}L${F1(w/2+i*140)} ${h}" stroke="${t.line}"/>`;
 for(const k of[.08,.2,.38,.62,.92])s+=`<path d="M0 ${F1(floor+(h-floor)*k)}H${w}" stroke="${t.line}"/>`;
 return s+(big?umb(w*.25,w/2,22,neck,floor+24,t,'u1')+umb(w*.75,w/2,22,neck,floor+24,t,'u2'):umb(0,w,22,neck,floor+12,t,'u1')+umb(w,w,22,neck,floor+12,t,'u2'))}

/* ── البلاغ: موجات تنتشر من موضع الحديث ── */
function sceneE(w,h,th,cy){const big=w>=940,r0=big?190:w*.24,step=big?13:11,cx=w/2,far=Math.hypot(w/2,Math.max(cy,h-cy));let s='';
 for(let i=0,r=r0;r<far;i++,r=r0+step*i*(1+i*.018)){const c=2*Math.PI*r,gap=2+i*.42,g=i%6===0,seg=6+(i*5)%17;
  s+=`<circle cx="${F1(cx)}" cy="${F1(cy)}" r="${F1(r)}" fill="none" stroke="${g?'#f0c65b':'#8fc4b4'}" stroke-width="${g?1.6:1}" opacity="${Math.max(.16,.62-i*.0125).toFixed(2)}"${g?'':` stroke-dasharray="${(c/Math.round(c/(seg+gap))-gap).toFixed(2)} ${gap.toFixed(2)}" transform="rotate(${i*7} ${F1(cx)} ${F1(cy)})"`}/>`}
 const R=big?470:w*.75;
 return `<defs><radialGradient id="eg" cy="${(cy/h).toFixed(2)}" r=".75"><stop stop-color="#14564b"/><stop offset=".55" stop-color="#0b3b35"/><stop offset="1" stop-color="#072a26"/></radialGradient><radialGradient id="em" gradientUnits="userSpaceOnUse" cx="${F1(cx)}" cy="${F1(cy)}" r="${F1(R)}"><stop offset=".5" stop-color="#000"/><stop offset=".8" stop-color="#fff"/></radialGradient><linearGradient id="et" gradientUnits="userSpaceOnUse" x2="0" y2="150"><stop stop-opacity=".95"/><stop offset=".6" stop-opacity=".85"/><stop offset="1" stop-opacity="0"/></linearGradient><mask id="ek"><rect width="${w}" height="${h}" fill="url(#em)"/><rect width="${w}" height="150" fill="url(#et)"/></mask></defs><rect width="${w}" height="${h}" fill="url(#eg)"/><g mask="url(#ek)">${s}</g>`}

/* ── طيبة: جبال ونخيل ── */
const LAND={
 light:{a:['#c3a9a3','#d5bfb8','#a88a84'],b:['#a65f4c','#cf927b','#6f3427'],c:['#7d3c2e','#a75f4a','#53231a'],far:['#4d6b52','#5d4a3a','#3d5a45'],near:['#26402f','#4a3427','#3c6147']},
 dark:{a:['#4a3b44','#6a5660','#33272e'],b:['#4e2b2a','#8a5148','#2a1516'],c:['#331b1c','#5b3230','#1d0e10'],far:['#2f4a3a','#2e2320','#26402f'],near:['#0f1f17','#140d0c','#1b3326']}};
function mount(w,fl,base,amp,seed,rough,p,o,dens){const n=Math.round(Math.max(120,w/5.5)),wv=Math.max(w,900),P=[];const a=[...Array(9)].map((_,i)=>[Math.pow(1.85,i)*.9,Math.pow(rough,i),((seed*(i+3)*37)%100)/16]);
 for(let i=0;i<=n;i++){const x=w*i/n;let v=0;for(const[q,m,z]of a)v+=m*Math.abs(Math.sin((x+(wv-w)/2)/wv*q*Math.PI+z));P.push([x,base-amp*v*.62])}
 let s=`<path d="M0 ${fl}L${P.map(q=>q.map(F1).join(' ')).join('L')}L${w} ${fl}z" fill="${p[0]}"/>`,li='',dk='';
 for(let i=2;i<P.length-2;i+=dens){const[x,y]=P[i],sl=P[i+2][1]-P[i-2][1],dr=(sl>0?1:-1)*(5+rnd()*9),len=(fl-y)*(.35+rnd()*.6);let px=x,py=y,d=`M${F1(x)} ${F1(y+1)}`;for(let j=0;j<8;j++){px+=dr*(.5+rnd());py+=len/8;d+=`L${F1(px)} ${F1(py)}`}if(sl>0)dk+=d;else li+=d}
 return s+`<g fill="none" opacity="${o}" stroke-width="1.2"><path d="${li}" stroke="${p[1]}"/><path d="${dk}" stroke="${p[2]}"/></g>`}
function palm(id,[c,t,c2],sway,m){const h=200;let s='',l='',r='';for(let i=0;i<=20;i++){const u=i/20,x=sway*u*u,y=-h*u,q=7.2*(1.25-.45*u)*(i%2?1:.86);l+=`${F1(x-q)} ${F1(y)} `;r=`${F1(x+q)} ${F1(y)} `+r}
 const g={[c]:'',[c2]:''};for(let i=0;i<15;i++){const k=i/14,an=(-198+k*216+(rnd()-.5)*9)*Math.PI/180,ln=h*(.4+.11*Math.sin(k*Math.PI)+rnd()*.05),dx=Math.cos(an)*ln,dy=Math.sin(an)*ln*1.08,dp=h*(.1+.27*Math.abs(Math.cos(an))),P=u=>[sway+dx*u,-h+dy*u+dp*u*u];let rb=`M${sway} ${-h}`,lf='';
  for(let j=1;j<=m;j++){const u=j/m,q=P(u),z=P(u-.03),tx=q[0]-z[0],ty=q[1]-z[1],e=Math.hypot(tx,ty)||1,b=h*.105*Math.sin(Math.PI*Math.min(1,u*.86+.13));rb+=`L${F1(q[0])} ${F1(q[1])}`;for(const d of[1,-1])lf+=`M${F1(q[0])} ${F1(q[1])}l${F1((-ty/e*d*.72+tx/e*.75)*b)} ${F1((tx/e*d*.72+ty/e*.75)*b+b*.16)}`}
  g[i%3?c:c2]+=rb+lf}
 return `<g id="${id}"><path d="M${l}L${r}z" fill="${t}"/>${Object.entries(g).map(([k,d])=>`<path d="${d}" stroke="${k}" stroke-width="${m>20?1.35:2.2}" fill="none" stroke-linecap="round"/>`).join('')}</g>`}
function sceneF(w,h,th){const p=LAND[th];sd=77;const big=w>=940,fl=h,am=big?250:165,k=big?Math.min(1.15,w/1440):.66;
 let s=`<defs>${palm('pn1',p.near,14,26)}${palm('pn2',p.near,-14,26)}${palm('pf1',p.far,6,12)}${palm('pf2',p.far,-7,12)}</defs>`;
 s+=mount(w,fl,fl-am*.42,am*.55,5,.5,p.a,.35,3)+mount(w,fl,fl-am*.1,am*.7,11,.52,p.b,.3,1)+mount(w,fl,fl+am*.06,am*.3,23,.5,p.c,.24,2);
 const u=(i,x,H)=>`<use href="#${i}" transform="translate(${F1(x)} ${fl+4}) scale(${(H/200).toFixed(3)})"/>`,n=Math.round(w/42);
 for(let i=0;i<n;i++)s+=u(i%2?'pf1':'pf2',w*(i+rnd())/n,(62+rnd()*34)*(big?1:.7));
 const N=big?[[60,250],[176,190],[300,142],[-318,150],[-178,206],[-58,262]]:[[44,226],[134,170],[-104,178],[-38,240]];
 N.forEach(([x,H],i)=>s+=u(x<0?'pn2':'pn1',x<0?w+x*k:x*k,H*k*(x<0&&i%2?1.02:1)));
 return s}

/* الرسم وإعادته عند تغير مقاس الواجهة فقط */
let sceneRO;
function drawScene(d,th){sceneRO?.disconnect();const box=document.getElementById('hero6'),g=document.getElementById('scn');if(!box||!g)return;let last='';
 const run=()=>{const w=box.clientWidth,h=d==='f'?Math.min(box.clientHeight,w>=940?330:220):box.clientHeight,k=w+'x'+h;if(!w||k===last)return;last=k;
  if(d==='d'){const m=document.querySelectorAll('.D .bay.l,.D .low>section:last-child'),i=w>=940?0:1;m[i].id='lessons';m[1-i].removeAttribute('id')} /* رابط «الدروس» يذهب للقائمة الظاهرة */
  g.setAttribute('viewBox',`0 0 ${w} ${h}`);g.style.height=h+'px';
  const f=document.getElementById('focal');g.innerHTML=d==='d'?sceneD(w,h,th):d==='e'?sceneE(w,h,th,f.offsetTop+f.offsetHeight/2):sceneF(w,h,th)};
 run();sceneRO=new ResizeObserver(run);sceneRO.observe(box)}
