// Calculator on each city guide page
{
const $=i=>document.getElementById(i),n=i=>Math.max(0,+$(i).value||0),c=CITIES.find(x=>x.id===document.body.dataset.city),Z=ZIPS[c.id];
const KEYS=['rent','food','car','health','fun','phone','save'],NAME={rent:'Rent and utilities',food:'Groceries',car:'Getting around',health:'Healthcare',fun:'Clothes and fun',phone:'Phone and internet',save:'Savings'};
const COL={rent:'#234f3b',food:'#3f8a67',car:'#c98a2b',health:'#7a8f3c',fun:'#8a6fa3',phone:'#62675e',save:'#a9c3b4'};
let own={};
function jar(k){const y=138-k*98,shape='M22 34H106Q114 40 114 52V126Q114 143 98 143H30Q14 143 14 126V52Q14 40 22 34Z';let t='';
 for(let q=136,i=0;q>y+3;q-=7,i++)for(const x of i%2?[33,54,75,96]:[28,46,64,82,100])t+=`<ellipse cx="${x}" cy="${q}" rx="11" ry="4.6" fill="#e9b95a" stroke="#b97c1f" stroke-width="1.4"/>`;
 $('jar').innerHTML=`<defs><clipPath id="jc"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="#eef5f0"/><g clip-path="url(#jc)">${k?`<rect x="10" y="${y+4}" width="110" height="140" fill="#d79a35"/>`:''}${t}</g><path d="${shape}" fill="none" stroke="#2f6b4f" stroke-width="3"/><path d="M25 56V116" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/><rect x="18" y="14" width="92" height="19" rx="6" fill="#2f6b4f"/><rect x="18" y="26" width="92" height="7" rx="3" fill="#234f3b"/>`}
function draw(){
 const b=+$('beds').value,p=+$('people').value,z=Z.find(x=>x[0]===$('zip').value),e={...own};if(e.rent==null&&z)e.rent=z[2+b];
 const o=plan(c,b,p,e),pay=n('pay'),left=take(pay/p,c)*p/12-o.total;
 for(const k of KEYS){if(document.activeElement!==$(k)||own[k]==null)$(k).value=o[k];$(k).parentNode.classList.toggle('mine',own[k]!=null)}
 $('reset').hidden=!Object.keys(own).length&&$('zip').value==='all';
 $('who').textContent=p>1?'Pay you need together, before taxes':'Pay you need, before taxes';$('gross').textContent=usd(o.pay);
 $('hour').textContent=`a year, or about $${(o.pay/2080/p).toFixed(2)} an hour ${p>1?'each, ':''}working full time.`;$('dT').textContent=usd(o.total);
 const C=2*Math.PI*47,on=KEYS.filter(k=>o[k]>0);let at=0;
 $('bar').innerHTML=on.map(k=>{const L=o[k]/o.total*C,s=`<circle cx="60" cy="60" r="47" fill="none" stroke="${COL[k]}" stroke-width="17" stroke-dasharray="${Math.max(.5,L-1.4)} ${C}" stroke-dashoffset="${-at}" transform="rotate(-90 60 60)"/>`;at+=L;return s}).join('');
 $('key').innerHTML=on.map(k=>`<li><i style="background:${COL[k]}"></i>${NAME[k]}<b>${usd(o[k])}</b></li>`).join('');
 $('gap').className='gap'+(left<0?' short':'');$('gap').innerHTML=`<b>${usd(Math.abs(left))} ${left<0?'short':'left over'} a month</b>at ${usd(pay)} a year${left<0?'':', after savings'}`;
 const fund=o.rent*2+1700+o.spend,m=n('put')?Math.ceil(fund/n('put')):0;$('fund').textContent=usd(fund);jar(Math.min(1,n('put')*12/fund));
 $('when').textContent=m?`You'd get there in ${m} month${m>1?'s':''}. The jar shows how far a year gets you.`:'Enter a monthly amount to see how long it takes.';
 const s=[...Z].sort((x,y)=>x[2+b]-y[2+b]),lo=s[0],hi=s[s.length-1];
 $('zText').textContent=`HUD's ${['one','two','three'][b]}-bedroom benchmark runs from ${usd(lo[2+b])} in ${lo[0]} (${lo[1]}) to ${usd(hi[2+b])} in ${hi[0]} (${hi[1]}).`;
 for(const t of $('tiles').children){const x=Z.find(x=>x[0]===t.dataset.z);t.querySelector('b').textContent=usd(x[2+b]);t.setAttribute('aria-pressed',x===z&&own.rent==null)}
}
for(const k of KEYS)$(k).addEventListener('input',()=>{own[k]=n(k);if(k==='rent')$('zip').value='all';draw()});
$('zip').addEventListener('change',()=>{delete own.rent;draw()});$('beds').addEventListener('change',()=>{delete own.rent;draw()});$('people').addEventListener('change',()=>{own={};draw()});
$('pay').addEventListener('input',draw);$('put').addEventListener('input',draw);$('reset').addEventListener('click',()=>{own={};$('zip').value='all';draw()});
$('tiles').addEventListener('click',e=>{const t=e.target.closest('[data-z]');if(!t)return;delete own.rent;$('zip').value=$('zip').value===t.dataset.z?'all':t.dataset.z;draw();if($('zip').value!=='all')$('budget').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})});
draw();
}
