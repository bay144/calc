{
const $=i=>document.getElementById(i),KEY='ledgr-money-town',calm=matchMedia('(prefers-reduced-motion:reduce)');
let s=null,at='home',view={k:'plan'},pos=null,moving=0,plan;
const keep=()=>{try{s?localStorage.setItem(KEY,JSON.stringify({s,view})):localStorage.removeItem(KEY)}catch(e){}};
const TITLE={work:'Work',bank:'Bank',home:'Your place',store:'Grocery store',cars:'Car lot',park:'Park'};
const HELLO={work:()=>`You take home ${money(payday(s))} a month.`,bank:()=>'Visits are free. Savings are safe from small spending. Money left in checking is not.',home:()=>'Moving takes a day and costs $350.',store:()=>'Your plan stays the same until you change it. Switching is free.',cars:()=>'How you get around, every month until you change it.',park:()=>'Your mood drops every month. Run out twice and the year is over.'};

function drawTown(){plan=PLANS[$('town').clientWidth<640?'tall':'wide'];$('town').innerHTML=townArt(s,plan);$('town').style.background=LAND[SEASON(s.month)].sky[0];if(!moving)pos=doorOf(plan,at);put()}
function put(face){const m=$('me');if(!m)return;m.setAttribute('transform',`translate(${pos[0]} ${pos[1]}) scale(${plan.k*1.05})`);if(face)$('face').setAttribute('transform',`scale(${face} 1)`)}
function walkTo(p){
 if(s.over||view.k==='event'||view.k==='bills')return;
 const end=doorOf(plan,p),me=++moving,done=()=>{moving=0;at=p;pos=end;put();$('me').classList.remove('walk');show({k:'place',p})};
 const pts=pos[1]===end[1]?[end]:[[plan.mid,pos[1]],[plan.mid,end[1]],end];if(calm.matches||(pos[0]===end[0]&&pos[1]===end[1]))return done();
 at=p;$('me').classList.add('walk');let last=performance.now();
 const step=t=>{if(me!==moving)return;let d=(t-last)*.55;last=t;while(d>0&&pts.length){const[x,y]=pts[0],dx=x-pos[0],dy=y-pos[1],l=Math.hypot(dx,dy);if(l<=d){pos=[x,y];pts.shift();d-=l}else{pos=[pos[0]+dx/l*d,pos[1]+dy/l*d];d=0;put(dx<-1?-1:dx>1?1:0)}}
  put();pts.length?requestAnimationFrame(step):done()};requestAnimationFrame(step)}

function hud(){
 const mo=view.k==='bills'?view.r.month:s.month;$('hud').hidden=false;$('restart').hidden=false;$('where').textContent=cityOf(s).name+', '+JOBS[s.job].name.toLowerCase();
 $('hud').innerHTML=`<div class="mo"><small>Month ${mo+1} of 12</small><strong>${MONTHS[mo]}</strong></div><div><small>Checking</small><strong>${money(s.cash)}</strong></div><div><small>Savings</small><strong>${money(s.save)}</strong></div><div class="${s.card?'neg':''}"><small>Card owed</small><strong>${money(s.card)}</strong></div>
 <div class="m"><small>Mood ${s.mood}</small><div class="bar" role="img" aria-label="Mood ${s.mood} out of 100"><i style="width:${s.mood}%;background:${s.mood<25?'#b3402e':s.mood<50?'#e0a336':'#2f6b4f'}"></i></div><small>Free days left<span class="days" role="img" aria-label="${s.stops} of ${STOPS}">${[0,1,2].map(i=>`<i class="${i<s.stops?'on':''}"></i>`).join('')}</span></small></div>`}

const opt=(id,t,d,off)=>`<button class="opt" data-o="${id}" ${off?'disabled':''}>${t}<span>${off?(off.startsWith('This is')?`<em>${off}</em>`:off)+'. ':''}${d}</span></button>`;
const rows=l=>l.map(([a,b,c])=>`<tr class="${c||''}"><td>${a}</td><td>${b}</td></tr>`).join('');
function show(v){
 const old=view;view=v;const P=$('panel');hud();P.className=v.k==='plan'?'':'open';let h='';
 if(v.k==='plan'){const left=s.cash-billTotal(s);
  h=(v.say?`<p class="say">${v.say}</p>`:'')+`<h2>${left<0?'You are short this month':'After bills'}</h2><div class="big ${left<0?'neg':''}">${money(left)}</div><p>${left<0?(s.save+left>=0?'Your savings will have to cover the gap.':'The rest will land on your credit card.'):s.stops?'Tap a building to walk there.':'No free days left. The bank and grocery store are still open.'}</p><table>${rows([['In checking',money(s.cash)],...bills(s).map(b=>[b[0],'-'+money(b[1])])])}</table><button class="go" data-end>Finish ${MONTHS[s.month]}</button>`}
 if(v.k==='place'){
  h=`<h2>${TITLE[v.p]}</h2>`+(v.say?`<p class="say">${v.say}</p>`:`<p>${HELLO[v.p]()}</p>`);
  if(v.p==='bank'){const free=Math.max(0,s.cash-billTotal(s)),am=(to,max,sg=1)=>`<div class="amt">${[100,500].map(n=>`<button data-b="${to}" data-n="${sg*n}" ${max<n?'disabled':''}>$${n}</button>`).join('')}<button data-b="${to}" data-n="${sg*max}" ${max<1?'disabled':''}>All ${money(max)}</button></div>`;
   h+=`<p>You have <b>${money(free)}</b> in checking beyond this month's bills.</p><h3>Move to savings, earns 4% a year</h3>${am('save',free)}${s.card?`<h3>Pay the card, charges 24% a year</h3>${am('card',Math.min(free,s.card))}`:''}<h3>Take out of savings</h3>${am('save',s.save,-1)}`}
  else h+=choices(s,v.p).map(o=>opt(o.id,o.t,o.d+(o.use&&!o.off?'. Takes a day':''),o.off)).join('');
  h+=`<button class="go" data-back>Back to town</button>`}
 if(v.k==='event'){const e=EVENTS[s.event];if(e.good)P.classList.add('good');P.classList.add('event');h=`<h2>${e.t}</h2><p>${e.d}</p>`+e.opts.map((o,i)=>`<button class="opt" data-e="${i}">${o[0]}</button>`).join('')+`<p class="fine">Checking ${money(s.cash)}, savings ${money(s.save)}, card ${money(s.card)}</p>`}
 if(v.k==='bills'){const r=v.r;
  h=`<h2>${MONTHS[r.month]} is done</h2><table>${rows([['Bills paid','-'+money(r.total)],...(r.paid.save?[['Pulled from savings',money(r.paid.save)]]:[]),...(r.paid.card?[['Put on the card',money(r.paid.card)]]:[]),...(r.leak?[['Snacks, apps and little buys','-'+money(r.leak)]]:[]),...(r.grow?[['Savings interest','+'+money(r.grow)]]:[]),...(r.interest?[['Card interest','-'+money(r.interest)]]:[]),['Mood',(r.mood>0?'+':'')+r.mood],['You are worth',money(r.worth),'sum']])}</table>`
   +(r.burn?`<p class="say">You burned out and missed work. ${s.over?'':'Your next paycheck is cut in half. One more time and the year is over.'}</p>`:r.leak>60?'<p class="say">A fifth of the loose money in checking slips away each month. Moving it to savings stops that.</p>':'')
   +`<button class="go" data-next>${s.over?'See how your year went':`Payday! Start ${MONTHS[s.month]}`}</button>`}
 P.innerHTML=h;P.scrollTop=0;keep();if(old.k!==v.k||old.p!==v.p)P.focus({preventScroll:true})}

function begin(first){const got=startMonth(s);drawTown();show({k:'plan',say:first?`You just moved in. ${money(got)} of pay is in checking, and you have three free days a month to spend around town.`:`${money(got)} of pay landed in checking.`+(s.month===10?' Holiday gifts are coming next month.':'')});scrollTo(0,0)}
function after(msg,p){ // a surprise shows up once you have used a free day
 if(s.over)return finish();if(!s.eventDone&&s.stops<STOPS){drawEvent(s);show({k:'event'});if(msg)$('panel').insertAdjacentHTML('afterbegin',`<p class="say">${msg}</p>`);return}
 show({k:'place',p,say:msg})}
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if('o'in d){const p=view.p,m=act(s,p,d.o);if(m===null)return;drawTown();after(m,p)}
 else if('b'in d){const n=bank(s,d.b,+d.n);show({k:'place',p:'bank',say:d.b==='card'?`${money(n)} off the card.`:n<0?`${money(-n)} moved back to checking.`:`${money(n)} tucked away.`})}
 else if('e'in d){const end=view.ending,m=answer(s,+d.e);drawTown();if(s.over)return finish();show({k:'plan',say:m+(end?' Anything else before the month ends?':'')})}
 else if('back'in d)show({k:'plan'});
 else if('end'in d){if(!s.eventDone){drawEvent(s);return show({k:'event',ending:1})}const r=endMonth(s);show({k:'bills',r})}
 else if('next'in d)s.over?finish():begin()});
const pick=e=>{const g=e.target.closest('.spot');if(g)walkTo(g.dataset.p)};
$('town').addEventListener('click',pick);$('town').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(e)}});
let armed=0;$('restart').addEventListener('click',e=>{if(!armed){armed=setTimeout(()=>{armed=0;e.target.textContent='Start over'},3000);e.target.textContent='Tap again to erase';return}clearTimeout(armed);armed=0;e.target.textContent='Start over';s=null;moving=0;keep();start()});

function start(){
 const st={city:'dallas',job:'desk'};
 $('cover').innerHTML=`<div class="start"><div class="pic" id="pic"></div><div class="form"><h1>Money Town</h1><p>One job, one paycheck, twelve months. Walk around town, make your choices, and try not to go broke.</p><label class="t" for="city">Where do you live?</label><select id="city">${[...CITIES].sort((a,b)=>a.name<b.name?-1:1).map(c=>`<option value="${c.id}" ${c.id===st.city?'selected':''}>${c.name}, ${c.st}</option>`).join('')}</select>
 <fieldset><legend>What do you do?</legend>${Object.entries(JOBS).map(([k,j])=>`<label class="job"><input type="radio" name="job" value="${k}" ${k===st.job?'checked':''}>${j.name}<span>${money(j.pay)}</span><small>${j.note}</small></label>`).join('')}</fieldset><button class="go" id="play">Start in January</button><p class="fine" id="odds"></p></div></div>`;
 const up=()=>{st.city=$('city').value;st.job=document.querySelector('[name=job]:checked').value;$('pic').innerHTML=scene(st.city);const t=newGame(st.city,st.job,1),l=payday(t)-billTotal(t);
  $('odds').textContent=`You would take home ${money(payday(t))} a month, and a one bedroom here rents for ${money(cityOf(t).rent[0])}. ${l<0?'You start out short every month, so change something fast.':l<500?'That leaves very little room.':'That leaves some room to save.'} Rents, food, car costs and taxes are real numbers. Jobs, surprises and prices around town are made up.`};
 $('cover').onchange=up;up();$('play').onclick=()=>{s=newGame(st.city,st.job,Math.random()*2**31);at='home';$('cover').innerHTML='';begin(true)}}

function finish(){
 view={k:'end'};keep();hud();const e=ending(s),h=s.hist||[],hi=Math.max(200,...h.map(Math.abs)),neg=h.some(x=>x<0),pos0=h.some(x=>x>0);
 const base=pos0?(neg?80:140):10,k=(neg&&pos0?66:122)/hi;
 $('cover').innerHTML=`<div class="end"><div><h1>${e.rank}</h1><p>${e.line}</p><div class="big ${e.worth<0?'neg':''}" style="margin:18px 0 4px">${money(e.worth)}</div><p>${e.worth<0?'is what you owe after counting everything you have':'is yours after paying everything you owe'}${e.months>=.1&&e.worth>0?`, or ${e.months.toFixed(1)} months of bills`:''}.</p>
 ${h.length?`<svg viewBox="0 0 480 170" role="img" aria-label="What you were worth at the end of each month: ${h.map((v,i)=>MONTHS[i]+' '+money(v)).join(', ')}" style="width:100%;margin-top:20px">${h.map((v,i)=>{const H=Math.max(2,Math.abs(v)*k);return rc(i*40+4,v<0?base:base-H,32,H,v<0?'#b3402e':'#2f6b4f',4)+`<text x="${i*40+20}" y="166" text-anchor="middle" font-size="14" fill="#5e655c">${MONTHS[i][0]}</text>`}).join('')}<path d="M0 ${base}H480" stroke="#22261f"/></svg><p class="fine">What you were worth at the end of each month</p>`:''}</div>
 <div><h2>What cost you the most</h2>${e.lessons.map(l=>`<div class="lesson"><p>${l[1]}</p><a href="https://www.ledgrcalc.com/${l[3]}" target="_blank" rel="noopener">${l[2]}</a></div>`).join('')}
 <h2 style="margin-top:26px">Where your pay went</h2><table>${rows([['Rent',money(s.tot.housing)],['Getting around',money(s.tot.ride)],['Food',money(s.tot.food)],['Surprises',money(s.tot.surprise)],['Fun',money(s.tot.fun)],['Little buys',money(s.tot.leak)]])}</table><button class="go" id="again">Play another year</button></div></div>`;
 $('cover').scrollTop=0;$('again').onclick=()=>{s=null;moving=0;keep();start()}}

let wide;new ResizeObserver(()=>{const w=$('town').clientWidth<640;if(s&&w!==wide){moving=0;drawTown()}wide=w}).observe($('town'));
let saved=null;try{saved=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(saved?.s?.v===1&&CITIES.some(c=>c.id===saved.s.city)){s=saved.s;hud();if(saved.view.k==='end')finish();else{drawTown();show(saved.view)}}else start();
}
