// Money Town rules. No drawing in here. Rents, food, car costs and taxes come from the cost of living files;
// everything marked "game number" is made up to keep the game fair.
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const JOBS={ // game numbers: yearly pay before tax
 barista:{name:'Barista',pay:36000,note:'Tight. You will need a roommate or the bus in most cities.'},
 desk:{name:'Dental office front desk',pay:46000,note:'Workable, if you watch the small stuff.'},
 electrician:{name:'Electrician',pay:60000,note:'Room to breathe, and room to overspend.'}};
const CARD_LIMIT=2500,CARD_RATE=.02,SAVE_RATE=.04/12,STOPS=3,LEAK=.2,LEAK_FREE=150; // game numbers
const money=x=>(x<0?'-$':'$')+Math.abs(Math.round(x)).toLocaleString('en-US');
const cityOf=s=>CITIES.find(c=>c.id===s.city);
const roll=s=>{s.seed=(s.seed+0x6D2B79F5)|0;let t=Math.imul(s.seed^s.seed>>>15,1|s.seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};

const HOMES={
 share:{name:'Two bedroom with a roommate',cost:c=>c.rent[1]/2,mood:-4},
 own:{name:'One bedroom to yourself',cost:c=>c.rent[0],mood:0},
 nice:{name:'Shiny one bedroom downtown',cost:c=>c.rent[0]*1.3,mood:6}};
const FOODS={
 cook:{name:'Cook at home',cost:()=>FOOD[1],mood:-2},
 mix:{name:'Cook some, order some',cost:()=>FOOD[1]*1.4,mood:1},
 out:{name:'Eat out most nights',cost:()=>FOOD[1]*2.2,mood:5}};
const RIDES={
 bus:{name:'Bus pass',cost:()=>90,mood:-4},
 used:{name:'Your old used car',cost:c=>c.car,mood:0},
 new:{name:'New car on a loan',cost:c=>c.car+420,mood:5}};

const newGame=(city,job,seed)=>({v:1,city,job,seed:seed|0,month:0,pay:JOBS[job].pay,cash:500,save:0,card:0,mood:70,home:'own',food:'mix',ride:'used',extra:0,
 stops:STOPS,done:[],course:0,asked:false,seen:[],later:[],event:null,eventDone:false,over:null,cutPay:0,log:[],tot:{leak:0,interest:0,surprise:0,fun:0,housing:0,food:0,ride:0,earned:0}});

const payday=s=>Math.round(take(s.pay,cityOf(s))/12);
const bills=s=>{const c=cityOf(s);return[
 ['Rent and utilities',HOMES[s.home].cost(c),'housing'],['Food',FOODS[s.food].cost(),'food'],[s.ride==='bus'?'Bus pass':'Car',RIDES[s.ride].cost(c),'ride'],
 ['Health care',c.health],['Phone and internet',120+s.extra],['Clothes and household',110]].map(([n,a,k])=>[n,Math.round(a),k])};
const billTotal=s=>bills(s).reduce((a,b)=>a+b[1],0);
const worth=s=>s.cash+s.save-s.card;

// Checking first, then savings, then the card. Past the card limit you are broke.
function spend(s,n){
 n=Math.round(n);const a=Math.min(Math.max(0,s.cash),n);s.cash-=a;const b=Math.min(s.save,n-a);s.save-=b;const c=n-a-b;s.card+=c;
 if(s.card>CARD_LIMIT)s.over='broke';
 return{cash:a,save:b,card:c}}
const how=p=>p.card?`${money(p.card)} went on the credit card.`:p.save?`Your savings covered ${money(p.save)} of it.`:'You paid from checking.';
const feel=(s,n)=>s.mood=Math.max(0,Math.min(100,s.mood+n));

function startMonth(s){
 const full=payday(s),got=Math.round(full*(1-s.cutPay));s.cutPay=0;s.cash+=got;s.tot.earned+=got;s.stops=STOPS;s.done=[];s.event=null;s.eventDone=false;return got}

// What each place offers. use:1 takes one of the three free days. Banking and switching groceries are free.
function choices(s,place){
 const c=cityOf(s),o=[],add=(id,t,d,use,go,off)=>o.push({id,t,d,use,go,off:off||(use&&!s.stops?'No free days left this month':s.done.includes(id)?'Done this month':'')});
 const hour=s.pay/2080,sw=(k,set,cost,ids)=>{for(const id of ids){const x=set[id],now=s[k]===id;add(k+id,x.name,`${money(x.cost(c))} a month`+(x.mood?`, mood ${x.mood>0?'+':''}${x.mood}`:''),cost(id).use,()=>{const f=cost(id).fee;let m=`${x.name}. That is ${money(x.cost(c))} a month from now on.`;if(f)m+=` ${cost(id).word} ${money(f)}. `+how(spend(s,f));s[k]=id;return m},now?'This is what you have now':'')}};
 if(place==='work'){
  const ot=Math.round(hour*1.5*10*.78);
  add('ot','Pick up an extra shift',`+${money(ot)} after tax, mood -9`,1,()=>{s.cash+=ot;s.tot.earned+=ot;feel(s,-9);return`Ten extra hours. ${money(ot)} lands in checking, and you sleep all Sunday.`});
  add('course',`Take a class (${s.course} of 3 done)`,'$90, mood -4. Finish three for a 10% raise',1,()=>{const p=spend(s,90);s.course++;feel(s,-4);if(s.course===3){s.pay*=1.1;return`Class three is done and you get a 10% raise. Paychecks are now ${money(payday(s))}.`}return`One class down, ${3-s.course} to go. `+how(p)},s.course>=3?'All finished':'');
  add('ask','Ask for a raise',s.month<4?'You can try from May':'Works about half the time. One try a year',1,()=>{s.asked=true;if(roll(s)<(s.mood>50?.6:.4)){s.pay*=1.05;return`They said yes! Paychecks are now ${money(payday(s))}.`}feel(s,-6);return'Not this year. It stings, but you asked.'},s.asked?'You already asked this year':s.month<4?'Too soon':'')}
 if(place==='home'){sw('home',HOMES,()=>({use:1,fee:350,word:'Moving costs'}),['share','own','nice']);
  add('rest','Stay in and rest','Free, mood +7',1,()=>{feel(s,7);return'Laundry, a show, an early night. It cost nothing.'})}
 if(place==='store')sw('food',FOODS,()=>({use:0,fee:0}),['cook','mix','out']);
 if(place==='cars')sw('ride',RIDES,id=>id==='bus'?{use:1,fee:0}:{use:1,fee:id==='new'?900:s.ride==='new'?1200:700,word:id==='used'&&s.ride==='new'?'You owed more than the car was worth, so getting out cost':'You put down'},['bus','used','new']);
 if(place==='park'){
  add('walk','Walk by the lake','Free, mood +8',1,()=>{feel(s,8);return'Ducks, sunshine, zero dollars.'});
  add('dinner','Dinner with friends','$65, mood +17',1,()=>{const p=spend(s,65);s.tot.fun+=65;feel(s,17);return'You laughed until the place closed. '+how(p)});
  add('trip','Weekend trip','$380, mood +40',1,()=>{const p=spend(s,380);s.tot.fun+=380;feel(s,40);return'Two days somewhere new. '+how(p)})}
 return o}
function act(s,place,id){const o=choices(s,place).find(x=>x.id===id);if(!o||o.off)return null;const m=o.go();if(o.use)s.stops--;s.done.push(id);return m+tired(s)}
const tired=s=>{if(s.mood>0)return'';burn(s);return' Then you burned out and missed work. Your next paycheck is cut in half, and one more burnout ends the year.'};
// First burnout costs half a paycheck. The second one ends the year.
const burn=s=>{s.burned=(s.burned||0)+1;if(s.burned>1){s.over=s.over||'tired';return}s.cutPay=Math.max(s.cutPay,.5);s.mood=35};

// Bank moves are free. to: 'save' or 'card', negative save takes money out.
function bank(s,to,n){n=Math.round(n);if(to==='save'){n=n<0?-Math.min(-n,s.save):Math.min(n,s.cash);s.cash-=n;s.save+=n}else{n=Math.max(0,Math.min(n,s.cash,s.card));s.cash-=n;s.card-=n}return n}

const hit=(s,n)=>{s.tot.surprise+=n;return how(spend(s,n))};
// Surprises. when: can it happen now. opts: [label, what it does]. All costs are game numbers.
const EVENTS={
 tire:{t:'Flat tire',d:'You walk out to the car and it is sitting on the rim.',when:s=>s.ride!=='bus',opts:[['Buy a new tire, $180',s=>'Fixed for good. '+hit(s,180)],['Patch it, $25',s=>{if(roll(s)<.55)s.later.push([s.month+1,'tire2']);return'It holds, for now. '+hit(s,25)}]]},
 tire2:{t:'The patch gave out',d:'It blew on the highway. You need a tow and a tire.',when:()=>false,opts:[['Pay $290',s=>'The cheap fix cost more in the end. '+hit(s,290)]]},
 brakes:{t:'Your brakes are grinding',d:'The mechanic holds up a very thin brake pad.',when:s=>s.ride==='used',opts:[['Fix them, $340',s=>'Quiet brakes, lighter wallet. '+hit(s,340)]]},
 bus:{t:'The bus never came',d:'You have twenty minutes to get to work.',when:s=>s.ride==='bus',opts:[['Call a ride, $38',s=>'You made it with a minute to spare. '+hit(s,38)],['Walk and be late',s=>{s.cash-=Math.min(s.cash,55);s.tot.surprise+=55;feel(s,-3);return'You lost $55 of pay and gained a blister.'}]]},
 raise:{t:'You got a raise!',d:'Your boss noticed. Your pay goes up 4%.',good:1,when:s=>s.month>2,opts:[['Celebrate',s=>{s.pay*=1.04;feel(s,8);return`Paychecks are now ${money(payday(s))}. Your bills stayed the same, so the extra is yours to aim.`}]]},
 clinic:{t:'Urgent care visit',d:'That cough was not nothing.',when:()=>true,opts:[['Pay the bill, $260',s=>'You feel better in a week. '+hit(s,260)]]},
 tooth:{t:'Toothache',d:'It only hurts when you chew. Or breathe.',when:()=>true,opts:[['See a dentist now, $190',s=>'One filling and done. '+hit(s,190)],['Wait and hope',s=>{feel(s,-5);if(roll(s)<.65)s.later.push([s.month+2,'tooth2']);return'You start chewing on the left.'}]]},
 tooth2:{t:'The tooth got worse',d:'Now it is a root canal.',when:()=>false,opts:[['Pay $620',s=>'Waiting turned a small bill into a big one. '+hit(s,620)]]},
 phone:{t:'Cracked phone',d:'It landed face down. It always lands face down.',when:()=>true,opts:[['Repair it, $120',s=>'Good as new. '+hit(s,120)],['Live with the crack',s=>{feel(s,-7);return'You read texts around the crack. Free, but annoying.'}]]},
 wedding:{t:'A friend is getting married',d:'The invitation is beautiful. So is the hotel it mentions.',when:s=>s.month>2&&s.month<10,opts:[['Go, $320',s=>{feel(s,18);return'You cried at the vows. '+hit(s,320)}],['Send a gift, $50',s=>{feel(s,2);return'They loved it. '+hit(s,50)}],['Say you are busy',s=>{feel(s,-8);return'You watch the videos on your phone.'}]]},
 refund:{t:'Tax refund',d:'You filed early and it paid off.',good:1,when:s=>s.month>0&&s.month<4,opts:[['Take the $430',s=>{s.cash+=430;return'It is in checking. It will leak away if you leave it there.'}]]},
 hours:{t:'Your hours got cut',d:'It is a slow month at work.',when:s=>s.month>1,opts:[['Get through it',s=>{s.cutPay=.15;feel(s,-4);return'Your next paycheck will be 15% smaller. You have this month to get ready.'}]]},
 subs:{t:'Your streaming went up',d:'Three services, all more expensive now.',when:()=>true,opts:[['Keep them all, +$24 a month',s=>{s.extra+=24;feel(s,3);return'It is only $24. Every single month.'}],['Cancel two',s=>{s.extra-=18;feel(s,-2);return'Your phone and internet bill drops $18 a month.'}]]},
 sale:{t:'Big TV, 40% off',d:'You did not want a TV until eleven seconds ago.',when:()=>true,opts:[['Buy it, $420',s=>{s.tot.fun+=420;feel(s,12);return'Movie night looks amazing. '+how(spend(s,420))}],['Keep walking',()=>'You saved 100%.']]},
 weather:{t:'Wild weather',d:'The power company sends a very long number.',when:s=>[0,1,6,7].includes(s.month),opts:[['Pay the extra $110',s=>'Next time, a blanket or a fan. '+hit(s,110)]]},
 sit:{t:'A neighbor needs a sitter',d:'Two kids, one Saturday, a lot of glitter.',good:1,when:()=>true,opts:[['Do it for $130',s=>{s.cash+=130;s.tot.earned+=130;feel(s,-5);return'$130 richer. There is glitter in your car forever.'}],['Not this time',s=>{feel(s,2);return'You had a quiet Saturday instead.'}]]},
 found:{t:'A friend paid you back',d:'You forgot all about it. They did not.',good:1,when:()=>true,opts:[['Take the $85',s=>{s.cash+=85;feel(s,4);return'Money you had already said goodbye to.'}]]},
 laptop:{t:'Laptop will not turn on',d:'You try the off and on trick eleven times.',when:()=>true,opts:[['Buy a used one, $210',s=>'It has a stranger\'s stickers on it. '+hit(s,210)],['Buy a new one, $640',s=>{feel(s,6);return'So fast. So shiny. '+hit(s,640)}],['Use the library for now',s=>{feel(s,-6);return'Free, and it closes at six.'}]]},
 ticket:{t:'Parking ticket',d:'The sign was behind a tree.',when:s=>s.ride!=='bus',opts:[['Pay it, $65',s=>hit(s,65)+' You take a photo of the tree.']]},
 concert:{t:'Your favorite band is coming',d:'Tickets are on sale in ten minutes.',when:()=>true,opts:[['Get a ticket, $140',s=>{s.tot.fun+=140;feel(s,20);return'You lost your voice. Worth it. '+how(spend(s,140))}],['Listen from the parking lot',s=>{feel(s,5);return'You brought snacks. It sounded great.'}]]},
 mate:{t:'Your roommate is moving out',d:'You have to cover the empty room until someone new comes.',when:s=>s.home==='share',opts:[['Cover half a month',s=>{const n=Math.round(HOMES.share.cost(cityOf(s))/2);return`That was ${money(n)}. `+hit(s,n)}],['Take the first person who calls, $60',s=>{feel(s,-10);return'They play the drums. '+hit(s,60)}]]},
 gifts:{t:'Holiday gifts',d:'This one was never a surprise. It comes every December.',when:()=>false,opts:[['Go all out, $450',s=>{feel(s,12);return'Everyone is thrilled. '+hit(s,450)}],['Set a limit, $180',s=>{feel(s,6);return'Thoughtful beats expensive. '+hit(s,180)}],['Make them by hand, $40',s=>{feel(s,1);return'Your mom cried at the photo frame. '+hit(s,40)}]]}};
function drawEvent(s){
 if(s.eventDone||s.event)return s.event;
 const i=s.later.findIndex(l=>l[0]<=s.month);let id;
 if(i>-1)id=s.later.splice(i,1)[0][1];else if(s.month===11)id='gifts';
 else{const ok=Object.keys(EVENTS).filter(k=>!s.seen.includes(k)&&EVENTS[k].when(s));id=ok[Math.floor(roll(s)*ok.length)]||'found'}
 s.seen.push(id);return s.event=id}
function answer(s,i){const e=EVENTS[s.event],m=e.opts[i][1](s);s.log.push([s.month,e.t,e.opts[i][0]]);s.event=null;s.eventDone=true;return m+tired(s)}

// Bills, then small spending on what is left loose, then interest. Returns what happened.
function endMonth(s){
 const list=bills(s),r={month:s.month,bills:list,total:billTotal(s)};for(const[,a,k]of list)if(k)s.tot[k]+=a;
 r.paid=spend(s,r.total);
 r.leak=Math.round(Math.max(0,s.cash-LEAK_FREE)*LEAK);s.cash-=r.leak;s.tot.leak+=r.leak;
 r.grow=Math.round(s.save*SAVE_RATE);s.save+=r.grow;
 r.interest=Math.round(s.card*CARD_RATE);s.card+=r.interest;s.tot.interest+=r.interest;if(s.card>CARD_LIMIT)s.over='broke';
 r.mood=HOMES[s.home].mood+FOODS[s.food].mood+RIDES[s.ride].mood-7;feel(s,r.mood);r.burn=s.mood<=0;if(r.burn)burn(s);
 r.worth=worth(s);(s.hist||=[]).push(r.worth);
 if(!s.over){s.month++;if(s.month===12){s.month=11;s.over='done'}}
 return r}
function ending(s){
 const w=worth(s),m=w/billTotal(s);
 const rank=s.over==='broke'?['Broke in '+MONTHS[s.month],'The card hit its limit. Most first tries end here.']:s.over==='tired'?['Burned out in '+MONTHS[Math.min(11,s.month)],'You ran out of energy twice and moved back home. Fun belongs in a budget too.']:w<0?['You made it, owing money','Twelve months done, with a card balance to clear next year.']:m<.5?['You made it','You are still standing, with a little left over.']:m<3?['Steady','You ended the year with a real cushion.']:['Town legend','Three months of bills in the bank. You could lose your job and be okay.'];
 // the lesson that cost the most, matched to a Ledgr tool
 const t=s.tot,c=[[t.interest*3,`You paid ${money(t.interest)} in card interest.`,'See the fastest way to clear a card','debt-snowball-avalanche-calculator.html'],
 [t.leak,`${money(t.leak)} slipped out of checking on small stuff.`,'Find your own sneaky expenses','sneaky-expense-calculator.html'],
 [t.surprise*.6,`Surprises cost you ${money(t.surprise)}.`,'Plan ahead for big bills','sinking-fund-calculator.html'],
 [s.over==='broke'?1e6:0,'One bad month was enough to sink you.','Work out your emergency fund','emergency-fund-calculator.html']].sort((a,b)=>b[0]-a[0]);
 return{rank:rank[0],line:rank[1],worth:w,months:Math.max(0,(s.cash+s.save)/billTotal(s)),lessons:c.filter(x=>x[0]>0).slice(0,2)}}
