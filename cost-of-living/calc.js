// Shared math: 2026 taxes and the monthly budget. One earner, single filer.
const steps=(t,b)=>b.reduce((s,[r,from],i)=>s+Math.max(0,Math.min(t,b[i+1]?b[i+1][1]:Infinity)-from)*r,0);
const FED=[[.1,0],[.12,12400],[.22,50400],[.24,105700],[.32,201775],[.35,256225],[.37,640600]];
const take=(g,c)=>{
 let tax=steps(Math.max(0,g-16100),FED)+Math.min(g,184500)*.062+g*.0145;const s=STATE_TAX[c.tax];
 if(s){const t=Math.max(0,g-s.deduct);tax+=Math.max(0,steps(t,s.b)-(s.credit||0));if(c.local==='nyc')tax+=steps(t,NYC);if(c.local==='md')tax+=t*.032}
 if(typeof c.local==='number')tax+=g*c.local;
 return g-tax};
const need=(net,c)=>{let a=0,b=net*2.2+1000;for(let i=0;i<40;i++){const m=(a+b)/2;take(m,c)<net?a=m:b=m}return b};
const hundred=x=>Math.round(x/100)*100,usd=x=>'$'+Math.round(x).toLocaleString('en-US');
// own: the visitor's edits, any of rent, food, car, health, fun, phone, save
function plan(c,beds,p,own={}){
 const o={rent:c.rent[beds],food:FOOD[p],car:c.car*p,health:c.health*p,fun:c.fun*p,phone:p>1?170:120,...own};
 o.spend=o.rent+o.food+o.car+o.health+o.fun+o.phone;if(own.save==null)o.save=Math.round(o.spend/9);o.total=o.spend+o.save;o.pay=hundred(need(o.total*12/p,c)*p);return o}
