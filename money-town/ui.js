{
const $=i=>document.getElementById(i),NAMES=['Spring','Summer','Fall','Winter'],IDS=['spring','summer','fall','winter'],RENT=180,STOPS=3;
const cash=n=>(n<0?'-$':'$')+Math.abs(n).toLocaleString('en-US'),calm=matchMedia('(prefers-reduced-motion:reduce)');
const store=(k,v)=>{try{if(v===undefined)return localStorage.getItem('money-town-'+k);localStorage.setItem('money-town-'+k,v)}catch(e){return null}};
let s,plan,pos,at='home',mode='title',walking=0,running=null,held={},seen={},audio,sound=store('sound')!=='off',lootAt=[];
const fresh=()=>({season:0,cash:150,hearts:3,car:1,been:[],lost:{Takeout:0,'Late fees':0,'Car trouble':0}});
function snd(f,d=.1){if(!sound)return;try{audio||=new (window.AudioContext||webkitAudioContext)();const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.type=f<200?'square':'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f<200?f*.6:f*1.35,t+d);g.gain.setValueAtTime(f<200?.05:.12,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(audio.destination);o.start(t);o.stop(t+d)}catch(e){}}
const tune=a=>a.forEach((f,i)=>setTimeout(()=>snd(f,.18),i*110));
function add(n){s.cash+=n;hud();const c=$('cash');c.className='';void c.offsetWidth;c.className=n<0?'down':'up'}
function hud(){$('season').innerHTML=`${NAMES[s.season]}<br>${[0,1,2].map(i=>`<i class="${i<STOPS-s.been.length?'on':''}"></i>`).join('')}`;$('season').setAttribute('aria-label',`${NAMES[s.season]}, ${STOPS-s.been.length} stops left`);$('cash').textContent=cash(s.cash);
 $('hearts').innerHTML=[0,1,2].map(i=>`<svg viewBox="-24 -22 48 44" aria-hidden="true">${HEART(i<s.hearts?'#ff6b74':'#3f6e58')}</svg>`).join('');$('hearts').setAttribute('aria-label',s.hearts+' hearts');$('mute').innerHTML=SPEAK(sound);$('mute').setAttribute('aria-pressed',sound)}

// The bubble over each building shows what it gives you, or what skipping it will cost
const tag=p=>({work:['+$','#2f6b4f'],bank:['+$','#2f6b4f'],store:['-$90','#c4391f'],home:['-$60','#c4391f'],cars:s.car?null:['-$120','#c4391f'],park:s.hearts<3?[0,s.hearts<2?'#c4391f':'#2f6b4f']:null})[p];
function town(){const w=$('stage');plan=PLANS[w.clientWidth>w.clientHeight*.95?'wide':'tall'];$('town').innerHTML=townArt({job:'barista',home:'own',ride:'used',season:IDS[s.season]},plan);const L=LAND[IDS[s.season]];$('town').style.background=`linear-gradient(${L.sky[0]} 50%,${L.grass} 50%)`;
 for(const g of document.querySelectorAll('.spot')){const p=g.dataset.p,d=s.been.includes(p),t=tag(p);if(d){g.classList.add('done');g.removeAttribute('tabindex')}else if(t&&mode!=='title'){g.querySelector('.tag').innerHTML=`<g class="bub">${rc(-42,-20,84,38,'#fff',19)+pa('M-9 14H9L0 27Z','#fff')}${t[0]?`<text class="sign" y="7" style="font-size:22px;font-weight:900" fill="${t[1]}">${t[0]}</text>`:`<g transform="scale(.75)">${HEART()}</g>`}</g>`}}
 pos=doorOf(plan,at);loot();put()}
function scatter(){lootAt=[...Array(5)].map(()=>[Math.random(),Math.random()])}
function loot(){const rows=[...new Set(Object.keys(plan.at).map(p=>doorOf(plan,p)[1]))];$('loot').innerHTML=mode==='title'?'':lootAt.map((c,i)=>{if(!c)return'';c.x=40+c[0]*(plan.W-80);c.y=rows[c[1]*rows.length|0]-8;return`<g data-c="${i}" transform="translate(${c.x} ${c.y}) scale(.75)">${COIN}</g>`}).join('')}
function put(f){const m=$('me');m.setAttribute('transform',`translate(${pos[0]} ${pos[1]}) scale(${plan.k*1.15})`);if(f)$('face').setAttribute('transform',`scale(${f} 1)`);
 if(mode==='town')lootAt.forEach((c,i)=>{if(c&&Math.hypot(c.x-pos[0],c.y+8-pos[1])<30){lootAt[i]=null;document.querySelector(`[data-c="${i}"]`)?.remove();snd(880);add(5)}})}
function goTo(p){if(mode!=='town'||s.been.includes(p))return;const end=doorOf(plan,p),pts=pos[1]===end[1]?[end]:[[plan.mid,pos[1]],[plan.mid,end[1]],end],me=++walking;let last=performance.now();$('me').classList.add('walk');
 const step=t=>{if(me!==walking||mode!=='town')return;let d=Math.min(60,t-last)*(calm.matches?9:.85);last=t;while(d>0&&pts.length){const[x,y]=pts[0],dx=x-pos[0],dy=y-pos[1],l=Math.hypot(dx,dy);if(l<=d){pos=[x,y];pts.shift();d-=l}else{pos=[pos[0]+dx/l*d,pos[1]+dy/l*d];d=0;put(dx<-1?-1:dx>1?1:0)}}put();if(pts.length)requestAnimationFrame(step);else{$('me').classList.remove('walk');enter(p)}};requestAnimationFrame(step)}
// Arrow keys: along the street, across at the side road, up into a door
let loop=0;function drive(){if(loop)return;let last=performance.now();const go=t=>{const x=(held.ArrowRight||held.d?1:0)-(held.ArrowLeft||held.a?1:0),y=(held.ArrowDown||held.s?1:0)-(held.ArrowUp||held.w?1:0);if(mode!=='town'||(!x&&!y)){loop=0;$('me')?.classList.remove('walk');return}
  walking++;const d=Math.min(50,t-last)*.55;last=t;const rows=[...new Set(Object.keys(plan.at).map(p=>doorOf(plan,p)[1]))],on=rows.find(r=>Math.abs(r-pos[1])<6);$('me').classList.add('walk');
  if(y<0&&on!==undefined){const p=Object.keys(plan.at).find(p=>{const e=doorOf(plan,p);return e[1]===on&&Math.abs(e[0]-pos[0])<55&&!s.been.includes(p)});if(p){held={};loop=0;$('me').classList.remove('walk');return enter(p)}}
  if(y&&Math.abs(pos[0]-plan.mid)<30)pos=[plan.mid,clamp(pos[1]+y*d,rows[0],rows.at(-1))];else if(x&&on!==undefined)pos=[clamp(pos[0]+x*d,24,plan.W-24),on];else if(x)pos=[plan.mid,rows.reduce((a,b)=>Math.abs(b-pos[1])<Math.abs(a-pos[1])?b:a)];
  put(x);loop=requestAnimationFrame(go)};loop=requestAnimationFrame(go)}

function card(h,dim=1){const o=$('over');o.className=dim?'dim':'';o.innerHTML=h?`<div class="card">${h}</div>`:'';o.querySelector('.go')?.focus({preventScroll:true})}
function enter(p){walking++;mode='game';at=p;s.been.push(p);const before=s.cash;running=playGame(p,s.season,{snd,cash:add},r=>{
   if(p==='cars'&&r.fixed)s.car=2;if(r.hearts)s.hearts=Math.min(3,s.hearts+r.hearts);const d=s.cash-before;hud();tune(d<0&&p!=='store'||r.fixed===false||r.hearts===0?[300,220]:[520,660,880]);
   card(`<svg class="art" viewBox="-60 -44 120 88" aria-hidden="true"><g transform="scale(1.35)">${GAMES[p].art}</g></svg><h2>${p==='park'?(r.hearts?'+'+r.hearts+(r.hearts>1?' hearts':' heart'):'No hearts'):p==='cars'?r.say:(d<0?'':'+')+cash(d)}</h2>${r.say&&p!=='cars'?`<p>${r.say}</p>`:''}`);
   setTimeout(()=>{if(mode!=='game')return;running.quit();running=null;card('');s.been.length<STOPS?(mode='town',town()):payUp()},1300)});
 const start=()=>{if(mode!=='game')return;card('');running.start()};
 card(`<svg class="art" viewBox="-60 -44 120 88" aria-hidden="true"><g transform="scale(1.35)">${GAMES[p].art}</g></svg><h2>${GAMES[p].name}</h2>${seen[p]?'':'<button class="go" id="b">Go</button>'}`);if(seen[p])setTimeout(start,900);else $('b').onclick=start;seen[p]=1}

function payUp(){mode='bills';const l=[['Rent',-RENT]];if(!s.been.includes('store')){l.push(['Takeout',-90]);s.lost.Takeout+=90}if(!s.been.includes('home')){l.push(['Late fees',-60]);s.lost['Late fees']+=60}
 s.car--;if(s.car<0){l.push(['Car broke down',-120]);s.lost['Car trouble']+=120;s.car=1}s.hearts--;town();
 card(`<h2>${NAMES[s.season]} bills</h2><div id="l"></div><div id="b"></div>`);l.push(['Energy',0]);
 l.forEach(([n,v],i)=>setTimeout(()=>{if(mode!=='bills')return;$('l').insertAdjacentHTML('beforeend',`<div class="chip bad"><span>${n}</span><b>${v?cash(v):'-1 heart'}</b></div>`);snd(150);v?add(v):hud()},400+i*480));
 setTimeout(()=>{if(mode!=='bills')return;const dead=s.cash<0?'broke':s.hearts<=0?'tired':s.season===3?'won':'';$('b').innerHTML=`<button class="go">${dead?'Finish':NAMES[s.season+1]+'!'}</button>`;const b=$('b').firstChild;b.focus({preventScroll:true});b.onclick=()=>{if(dead)return end(dead);s.season++;s.been=[];at='home';scatter();mode='town';hud();card('');town()}},500+l.length*480)}

const TIPS={Takeout:['Skipping groceries cost you the most.','Find your sneaky expenses','sneaky-expense-calculator.html'],'Late fees':['Late fees cost you the most.','Plan your bills','budget.html'],'Car trouble':['Car trouble cost you the most.','Save up for big bills','sinking-fund-calculator.html']};
function end(why){mode='end';const won=why==='won',best=+store('best')||0,rec=won&&s.cash>best;if(rec)store('best',s.cash);const n=!won?0:s.cash>=450?3:s.cash>=200?2:1,w=Object.entries(s.lost).sort((a,b)=>b[1]-a[1])[0],t=w[1]?TIPS[w[0]]:null;tune(won?[520,660,780,1040]:[330,260,190]);
 card(`<div class="stars" role="img" aria-label="${n} of 3 stars">${[0,1,2].map(i=>`<svg viewBox="-24 -24 48 48">${pa('M0 -21L6 -7L21 -6L9 4L13 19L0 11L-13 19L-9 4L-21 -6L-6 -7Z',i<n?'#f0b03c':'#e5dcc4')}</svg>`).join('')}</div><h2>${won?(rec&&best?'New best!':'You made it!'):why==='broke'?'Broke!':'Burned out!'}</h2><div class="score">${cash(s.cash)}</div>${won?`<p class="best">Best ${cash(Math.max(best,s.cash))}</p>`:why==='tired'?'<p>Next time, fly a kite.</p>':`<p>You got to ${NAMES[s.season].toLowerCase()}.</p>`}<button class="go">Play again</button>${t?`<p>${t[0]} <a href="/${t[2]}">${t[1]}</a></p>`:''}`);
 $('over').querySelector('.go').onclick=play}
function play(){document.querySelector('.mt').scrollIntoView({block:'nearest'});s=fresh();at='home';scatter();mode='town';hud();card('');town();snd(660);const t=document.createElement('div');t.id='toast';t.textContent='Pick 3 stops, then pay rent';$('stage').append(t);setTimeout(()=>t.remove(),3500)}

const pick=e=>{const g=e.target.closest('.spot');if(g)goTo(g.dataset.p)};$('town').addEventListener('click',pick);
addEventListener('keydown',e=>{if(mode!=='town'||$('stage').getBoundingClientRect().bottom<200)return;const g=document.activeElement?.closest?.('.spot');if((e.key==='Enter'||e.key===' ')&&g){e.preventDefault();return goTo(g.dataset.p)}if(/^(Arrow|[wasd]$)/.test(e.key)){e.preventDefault();held[e.key]=1;drive()}});
addEventListener('keyup',e=>delete held[e.key]);addEventListener('blur',()=>held={});
$('mute').onclick=()=>{sound=!sound;store('sound',sound?'on':'off');hud();snd(600)};
new ResizeObserver(()=>{if(mode!=='game'){walking++;town()}}).observe($('stage'));
s=fresh();hud();town();card('<h2 class="title">Money Town</h2><p>Pay the rent. Don\'t go broke.</p><button class="go">Play</button>',0);$('over').querySelector('.go').onclick=play;
window.moneyTown={get state(){return{mode,...s,T:running?.T}}};
}
