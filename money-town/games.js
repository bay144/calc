// The six mini games. Each one gets a stage T and returns {tick(dt), end()}.
// T.W and T.H are the drawing size, T.lvl is the season (0 to 3), T.left is seconds left.
const rnd=(a,b)=>a+Math.random()*(b-a),any=a=>a[Math.random()*a.length|0],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const PEOPLE=[['#f0c39b','#6b3c22','#3d8f9b'],['#8d5a3b','#22261f','#d79a24'],['#c98a62','#3a2519','#8a4d8f'],['#f6d7bd','#d9782f','#4f9a55'],['#5f3b26','#22261f','#d9482f'],['#e2ab7f','#b9b4a8','#33405c']];
const GAMES={
work:{name:'Make the orders!',art:MENU.coffee,secs:11,back:'#f1d9b8',run(T){
 const{W,H}=T,keys=['coffee','donut','juice'],line=H-150,cx=W/2;let lock=0,streak=0,earned=0,cur,n=0;
 T.add(rc(0,line-250,W,70,'#8a4b32')+awning(0,line-180,W,'#8a4b32'));if(line>480)T.add(rc(-150,-95,300,170,'#5f3d27',14)+rc(-140,-85,280,150,'#2f4a3c',8)+'<text class="num" y="-52" fill="#fff3dc" style="font-size:26px">Menu</text>'+keys.map((k,i)=>`<g transform="translate(${(i-1)*84} 12)">${MENU[k]}</g>`).join(''),cx,(line-250)/2+8);const crowd=T.layer();
 T.add(rc(0,line,W,H-line,'#8a5a3a')+rc(0,line,W,14,'#b98254'));
 const btn=keys.map((k,i)=>{const w=Math.min(150,(W-40)/3),x=cx+(i-1)*(w+6),g=T.add(`<g class="in">${rc(-w/2+4,-46,w-8,98,'#5f3d27',20)+rc(-w/2+4,-52,w-8,98,'#fff3dc',20)}<g transform="scale(1.35)">${k==='coffee'?ci(0,0,26,'#d9b48a'):k==='juice'?ci(0,-2,27,'#bfe0d2'):''}${MENU[k]}</g></g>`,x,line+82);g.classList.add('tap');T.tap(g,()=>serve(k));return g});
 function next(){const two=T.lvl>1&&Math.random()<.35,need=[any(keys)];if(two)need.push(any(keys));const g=T.put(crowd,guest(...PEOPLE[n++%6])+`<g class="say">${rc(24,-150,two?120:66,64,'#fff',20)+pa('M34 -96L20 -74L52 -90Z','#fff')}${need.map((k,i)=>`<g class="want" transform="translate(${57+i*54} -116) scale(.92)">${k==='coffee'?ci(-2,0,25,'#e6cba8'):k==='juice'?ci(0,-2,25,'#cfe8dd'):''}${MENU[k]}</g>`).join('')}</g>`,cx-200,line-8);cur={g,need,x:cx-220};}
 const gone=[];function serve(k){if(lock>0||!cur)return;const i=btn[keys.indexOf(k)];T.squash(i);
  if(k!==cur.need[0]){streak=0;lock=.45;T.no(cx,line-120);cur.shake=.4;return}
  cur.need.shift();cur.g.querySelector('.want')?.remove();if(cur.need.length){T.snd(520);return}
  streak++;const pay=12+(streak>3?4:0);earned+=pay;T.pay(cx,line-150,pay);cur.g.querySelector('.say').remove();gone.push(cur);next()}
 next();T.key=k=>{const i=+k-1;if(keys[i])serve(keys[i])};T.bot=()=>btn[keys.indexOf(cur.need[0])];
 return{tick(dt){lock-=dt;cur.x+=(cx-20-cur.x)*Math.min(1,dt*16);cur.shake=(cur.shake||0)-dt;T.at(cur.g,cur.x+(cur.shake>0?Math.sin(cur.shake*60)*9:0),line+26);for(const o of gone)if(o.g){o.x+=dt*900;T.at(o.g,o.x,line+26);if(o.x>W+80){o.g.remove();o.g=null}}},end:()=>({cash:earned})}}},

store:{name:'Grab the list. Go cheap!',art:FOODART.apple,secs:13,back:'#dff0d2',run(T){
 const{W,H}=T,all=Object.keys(FOODART),list=[...all].sort(()=>Math.random()-.5).slice(0,T.lvl>1?5:4),got={},belt=H*.6,sp=(W>600?230:165)+T.lvl*18;let spent=0,wait=0,items=[],stop=0;
 T.add(rc(0,0,W,120,'#3f8a4c'));const slots=list.map((k,i)=>{const x=W/2+(i-(list.length-1)/2)*Math.min(84,(W-20)/list.length);return T.add(rc(-34,-38,68,76,'#fffaf0',16)+`<g opacity=".95">${FOODART[k]}</g><g class="ok" visibility="hidden">${ci(22,-26,14,'#2f6b4f')}<path d="M15 -26l5 6l9 -11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>`,x,60)});
 T.add(rc(0,belt+34,W,64,'#4d524b')+rc(0,belt+34,W,10,'#6b7069'));const dash=T.add([...Array(24)].map((_,i)=>rc(i*60,belt+62,26,5,'#8b8f88',2)).join(''));const lay=T.layer();let off=0;
 function spawn(){const need=list.filter(k=>!got[k]),k=Math.random()<.72?any(need):Math.random()<.4?null:any(all),dear=!k||Math.random()<.4,p=dear?Math.round(rnd(18,28)):Math.round(rnd(5,9));
  const g=T.put(lay,rc(-46,-52,92,130,'transparent')+`<g transform="scale(1.35)">${k?FOODART[k]:any(TREATS)}</g>`+rc(-26,34,52,28,dear?'#d9482f':'#2f6b4f',8)+`<text class="num" y="55" fill="#fff">$${p}</text>`,W+60,belt-6);const it={g,k,p,dear,x:W+60};g.classList.add('tap');T.tap(g,()=>take(it));items.push(it)}
 function take(it){if(it.t||stop)return;it.t=1;spent+=it.p;const i=list.indexOf(it.k);T.pay(it.x,belt-40,-it.p,1);if(i>-1&&!got[it.k]){got[it.k]=1;slots[i].querySelector('.ok').setAttribute('visibility','visible');T.squash(slots[i]);T.snd(it.dear?420:760)}else T.no(it.x,belt-60);it.g.remove();items=items.filter(o=>o!==it);if(list.every(k=>got[k])){stop=1;T.finish()}}
 T.bot=()=>items.find(i=>i.x<W-40&&i.x>60&&i.k&&!got[i.k]&&(!i.dear||T.left<4))?.g;
 return{tick(dt){if(stop)return;wait-=dt;if(wait<0){spawn();wait=W>600?.62:.72}off=(off+sp*dt)%60;T.at(dash,-off,0);for(const i of items){i.x-=sp*dt;T.at(i.g,i.x,belt-6);if(i.x<-60){i.g.remove();i.dead=1}}items=items.filter(i=>!i.dead)},
  end(){const miss=list.filter(k=>!got[k]).length;return{cash:-miss*22,say:miss?`Forgot ${miss}. Takeout!`:'Full fridge!'}}}}},

bank:{name:'Catch coins. Dodge the junk!',art:COIN,secs:10,back:'#bfe0ea',run(T){
 const{W,H}=T,fl=H-60;let x=W/2,to=x,wait=0,sum=0,hold=0,things=[],hurt=0;T.add(rc(0,fl+30,W,H,'#8fc774')+rc(0,fl+30,W,8,'#77b25f'));const lay=T.layer(),pig=T.add(`<g class="in" transform="scale(1.15)">${PIG}</g>`,x,fl);
 T.move=p=>to=clamp(p.x,46,W-46);T.keys=k=>hold=(k.ArrowRight||k.d?1:0)-(k.ArrowLeft||k.a?1:0);
 T.bot=()=>{const c=things.filter(o=>o.v>0&&o.y<fl-10).sort((a,b)=>b.y-a.y)[0];return c&&{x:c.x,move:1}};
 return{tick(dt){if(hold)to=clamp(to+hold*dt*640,46,W-46);x+=(to-x)*Math.min(1,dt*18);T.at(pig,x+(hurt>0?Math.sin(hurt*70)*7:0),fl,to>x+3?-1:1);hurt-=dt;wait-=dt;
  if(wait<0){wait=rnd(.24,.42)-T.lvl*.02;const r=Math.random(),v=r<.6?6:r<.7?15:-12;things.push({v,x:rnd(34,W-34),y:-30,s:rnd(230,330)+T.lvl*25,r:rnd(-60,60),g:T.put(lay,v===6?COIN:v===15?CASH:any(TREATS),-99,-99)})}
  for(const o of things){o.y+=o.s*dt;T.at(o.g,o.x,o.y,1,o.v===6?0:o.r*Math.sin(o.y/90)/3);if(Math.abs(o.x-x)<52&&o.y>fl-44&&o.y<fl+24){o.dead=1;sum+=o.v;T.pay(o.x,fl-50,o.v);if(o.v<0){hurt=.35;T.shake()}else T.squash(pig)}else if(o.y>H+40)o.dead=1;if(o.dead)o.g.remove()}things=things.filter(o=>!o.dead)},end:()=>({cash:sum})}}},

home:{name:'Stamp the bills. Not the love notes!',art:BILL,secs:10,back:'#f3d9c4',run(T){
 const{W,H}=T,cw=Math.min(210,(W-24)/3),ch=Math.min(160,(H-40)/3),ox=W/2-cw,oy=H/2-ch;let wait=.2,sum=0,open=[];T.add(rc(ox-cw/2-14,oy-ch/2-16,cw*3+28,H,'#b95840',10)+rc(ox-cw/2-24,oy-ch/2-22,cw*3+48,18,'#f4ead3',6));
 const cell=[...Array(9)].map((_,i)=>{const x=ox+i%3*cw,y=oy+(i/3|0)*ch;return{x,y,b:T.add(rc(-cw/2+10,-ch/2+12,cw-20,ch-28,'#fff',8)+rc(-cw/2+17,-ch/2+19,cw-34,ch-42,'#3d5c78',4)+rc(-cw/2+6,ch/2-20,cw-12,12,'#f4ead3',4),x,y)}}),lay=T.layer();
 function hitIt(o){if(o.hit)return;o.hit=1;o.t=Math.min(o.t,.28);if(o.bill){sum+=5;T.pay(o.c.x,o.c.y-30,5);o.g.querySelector('.in').insertAdjacentHTML('beforeend','<g transform="rotate(-14)"><rect x="-36" y="-15" width="72" height="30" rx="6" fill="#fff" fill-opacity=".9" stroke="#2f6b4f" stroke-width="4"/><text class="num" y="7" fill="#2f6b4f">PAID</text></g>')}else{sum-=10;T.pay(o.c.x,o.c.y-30,-10);T.shake()}}
 T.key=k=>{const o=open.find(o=>o.c===cell[+k-1]);o&&hitIt(o)};T.bot=()=>open.find(o=>o.bill&&!o.hit&&o.age>.3)?.g;
 return{tick(dt){wait-=dt;if(wait<0){wait=.6-T.lvl*.06;const free=cell.filter(c=>!open.some(o=>o.c===c));if(free.length){const c=any(free),bill=Math.random()<.7,g=T.put(lay,`<g class="in">${rc(-cw/2,-ch/2,cw,ch,'transparent')}${bill?BILL:LOVE}</g>`,c.x,c.y,.1);g.classList.add('tap');const o={c,bill,g,t:1.45-T.lvl*.12,age:0};T.tap(g,()=>hitIt(o));open.push(o)}}
  for(const o of open){o.t-=dt;o.age+=dt;T.at(o.g,o.c.x,o.c.y-4,Math.min(1,o.age*8,Math.max(.05,o.t*7))*Math.min(1.25,cw/88));if(o.t<=0){o.dead=1;o.g.remove();if(o.bill&&!o.hit){sum-=8;T.pay(o.c.x,o.c.y-20,-8)}}}open=open.filter(o=>!o.dead)},end:()=>({cash:sum})}}},

cars:{name:'Tap in the green!',art:ci(0,0,27,'#2b2f29')+ci(0,0,14,'#d9d5c9')+ci(0,0,5,'#2b2f29'),secs:12,back:'#e8e3d3',run(T){
 const{W,H}=T,cx=W/2,cy=H/2+6,R=Math.min(W,H)*.36;let a=0,done=0,dir=1,mark=1.2,size=.62-T.lvl*.05,fine=0,stop=0;
 T.add(rc(0,cy+R+6,W,H,'#8b8f88')+ci(cx,cy,R+16,'#2b2f29')+ci(cx,cy,R-24,'#d9d5c9')+ci(cx,cy,R-34,'#bdb8a9'));const arc=T.add('');
 const nuts=[0,1,2,3,4].map(i=>{const t=i/5*6.283-1.571;return T.add(ci(0,0,17,'#8b8779')+pa('M-11 0L-5.5 -10H5.5L11 0L5.5 10H-5.5Z','#5e5b50'),cx+Math.cos(t)*R*.4,cy+Math.sin(t)*R*.4)});
 const hand=T.add(rc(0,-7,R-4,14,'#d9482f',7)+ci(R-10,0,15,'#d9482f')+ci(0,0,20,'#d9482f')+ci(0,0,8,'#fff'),cx,cy);
 const place=()=>{const p=t=>`${cx+Math.cos(t)*(R-4)} ${cy+Math.sin(t)*(R-4)}`;arc.innerHTML=`<path d="M${p(mark-size/2)}A${R-4} ${R-4} 0 0 1 ${p(mark+size/2)}" fill="none" stroke="#6fd06a" stroke-width="34" stroke-linecap="round"/>`};place();
 const off=()=>{const d=((a-mark)%6.283+9.425)%6.283-3.142;return Math.abs(d)};
 T.any=()=>{if(stop)return;if(off()<size/2+.12){T.at(nuts[done],...T.xy(nuts[done]),1.15);nuts[done].querySelector('path').setAttribute('fill','#2f6b4f');done++;T.snd(500+done*90);T.pop(cx,cy-R*.6,'Nice!','#2f6b4f');dir=-dir;mark=a+dir*rnd(1.6,4);size*=.94;place();if(done===5){stop=1;T.finish()}}else{fine+=5;T.pay(cx,cy-R*.6,-5);T.shake()}};
 T.bot=()=>off()<size*.35&&{x:cx,y:cy};
 return{tick(dt){if(!stop)a+=dir*dt*(3+done*.3+T.lvl*.35);T.at(hand,cx,cy,1,a*57.296)},end:()=>({fixed:done===5,say:done===5?'All fixed!':'Still wobbly'})}}},

park:{name:'Hold to fly. Get the hearts!',art:KITE,secs:10,back:'#9fd3e6',run(T){
 const{W,H}=T,x=W*.27;let y=H/2,v=0,up=0,wait=.2,n=0,hurt=0,things=[];T.add(ci(W-70,70,38,'#fff6d6')+pa(`M0 ${H-60}Q${W*.3} ${H-120} ${W*.6} ${H-66}T${W} ${H-80}V${H}H0Z`,'#8fc774'));const str=T.add('<path fill="none" stroke="#fff" stroke-width="2"/>').firstChild,lay=T.layer(),k=T.add(`<g class="in">${KITE}</g>`,x,y),count=T.add(`<g transform="translate(-26 0)">${HEART()}</g><text class="num" x="18" y="10" style="font-size:32px;font-weight:900" fill="#fff">0</text>`,W/2,56);
 T.press=d=>up=d;T.bot=()=>{const t=things.filter(o=>o.x>x-20).sort((a,b)=>a.x-b.x)[0];let want=t?(t.good?t.y:t.y>H/2?t.y-130:t.y+130):H/2;return{hold:y+v*.12>want}};
 return{tick(dt){v+=(up?-1150:900)*dt;v=clamp(v,-380,380);y+=v*dt;if(y<40){y=40;v=0}if(y>H-90){y=H-90;v=0}hurt-=dt;T.at(k,x,y,1,clamp(v/14,-24,24)+(hurt>0?Math.sin(hurt*60)*20:0));str.setAttribute('d',`M${x} ${y+38}Q${x-60} ${(y+H)/2+40} ${x-40} ${H-40}`);
  wait-=dt;if(wait<0){wait=.62;const good=Math.random()<.62;things.push({good,x:W+50,y:rnd(60,H-130),g:T.put(lay,good?`<g transform="scale(1.2)">${HEART()}</g>`:STORM,-99,-99)})}
  for(const o of things){o.x-=dt*((W>600?330:230)+T.lvl*20);T.at(o.g,o.x,o.y);if(Math.abs(o.x-x)<44&&Math.abs(o.y-y)<54){o.dead=1;if(o.good){n++;T.snd(700+n*30);T.pop(o.x,o.y-30,'+1','#e8505b')}else{n=Math.max(0,n-2);hurt=.5;T.no(o.x,o.y);T.shake()}count.querySelector('text').textContent=n}else if(o.x<-60)o.dead=1;if(o.dead)o.g.remove()}things=things.filter(o=>!o.dead)},end:()=>({hearts:n>4?2:1,say:n>4?'Best day ever!':'Fresh air helps'})}}}};

// Runs one mini game inside #game and calls back with its result.
function playGame(id,lvl,fx,back){
 const box=document.getElementById('game'),wide=box.parentNode.clientWidth>box.parentNode.clientHeight*.95,W=wide?800:400,H=clamp(Math.round(W*box.parentNode.clientHeight/box.parentNode.clientWidth),wide?430:480,wide?600:800),G=GAMES[id],NS='http://www.w3.org/2000/svg';
 box.hidden=false;box.innerHTML=`<svg viewBox="0 0 ${W} ${H}" style="background:${G.back}" role="application" aria-label="${G.name}"></svg>`;const svg=box.firstChild,held={};let live=false,ended=false,raf,last,jolt=0;const pops=[];
 const T={W,H,lvl,left:G.secs,snd:fx.snd,
  layer:()=>svg.appendChild(document.createElementNS(NS,'g')),
  put(p,html,x=0,y=0,s=1){const g=document.createElementNS(NS,'g');g.innerHTML=html;p.appendChild(g);T.at(g,x,y,s);return g},add:(h,x,y)=>T.put(svg,h,x,y),
  at(g,x,y,s=1,r=0){g._p=[x,y];g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)}) scale(${s===-1?'-1 1':s})`)},xy:g=>g._p,
  tap(g,f){g.addEventListener('pointerdown',e=>{if(live){e.preventDefault();f()}})},
  squash(g){(g.querySelector('.in')||g.firstElementChild).animate?.([{scale:1},{scale:.86},{scale:1.06},{scale:1}],180)},
  pop(x,y,t,c){const g=T.add(`<text class="num" style="font-size:30px;font-weight:900;paint-order:stroke" stroke="#fff" stroke-width="6" fill="${c}">${t}</text>`,clamp(x,40,W-40),y);g.style.pointerEvents='none';pops.push({g,t:.7,x:clamp(x,40,W-40),y})},
  pay(x,y,n,quiet){T.pop(x,y,(n<0?'-$':'+$')+Math.abs(n),n<0?'#c4391f':'#2f6b4f');fx.cash(n);if(!quiet)fx.snd(n<0?150:640+Math.random()*120)},
  no(x,y){T.pop(x,y,'Oops','#c4391f');fx.snd(140)},shake(){jolt=.25},finish(){T.left=Math.min(T.left,.6)}};
 const point=e=>{const m=svg.getScreenCTM(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse());return p};
 const run=G.run(T),bar=T.add(rc(0,H-12,W,12,'#22261f',0,'opacity=".25"')+rc(0,H-12,W,12,'#f0b03c')).lastChild;
 const down=e=>{if(!live)return;T.move?.(point(e));T.press?.(1);T.any?.()},up=()=>T.press?.(0),mv=e=>live&&T.move?.(point(e));
 const kd=e=>{if(!live)return;if(['ArrowLeft','ArrowRight','ArrowUp',' '].includes(e.key))e.preventDefault();held[e.key]=1;T.keys?.(held);if(!e.repeat){T.key?.(e.key);if(e.key===' '||e.key==='Enter'||e.key==='ArrowUp'){T.press?.(1);T.any?.()}}},ku=e=>{delete held[e.key];T.keys?.(held);if(e.key===' '||e.key==='Enter'||e.key==='ArrowUp')T.press?.(0)};
 svg.addEventListener('pointerdown',down);svg.addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('keydown',kd);addEventListener('keyup',ku);
 const step=t=>{const dt=Math.min(.05,(t-last)/1000);last=t;T.left-=dt;run.tick(dt);for(const p of pops)if(p.t>0){p.t-=dt;T.at(p.g,p.x,p.y-(.7-p.t)*60);p.g.setAttribute('opacity',Math.min(1,p.t*4));if(p.t<=0)p.g.remove()}
  jolt-=dt;svg.style.transform=jolt>0?`translate(${Math.sin(jolt*90)*6}px)`:'';bar.setAttribute('width',Math.max(0,W*T.left/G.secs));
  if(T.left<=0&&!ended){ended=true;live=false;off();const r=run.end();if(r.cash&&id==='store')fx.cash(r.cash);back(r);return}raf=requestAnimationFrame(step)};
 const off=()=>{removeEventListener('pointerup',up);removeEventListener('pointercancel',up);removeEventListener('keydown',kd);removeEventListener('keyup',ku);svg.style.transform=''};
 run.tick(0);
 return{T,start(){live=true;last=performance.now();raf=requestAnimationFrame(step)},quit(){cancelAnimationFrame(raf);off();box.hidden=true}}}
