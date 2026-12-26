// The town picture. Every building is drawn around its own door: x 0 is the middle, y 0 is the ground.
const rc=(x,y,w,h,f,r=0,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${x2}/>`;
const ci=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`,pa=(d,f,x2='')=>`<path d="${d}" fill="${f}" ${x2}/>`;
const sign=(y,w,t,bg,fg='#fff')=>rc(-w/2,y,w,32,bg,7)+`<text class="sign" x="0" y="${y+22.5}" fill="${fg}">${t}</text>`;
const awning=(x,y,w,c)=>{let o='';const n=Math.round(w/18),k=w/n;for(let i=0;i<n;i++){const f=i%2?'#fff':c;o+=rc(x+i*k,y,k+.4,17,f)+`<path d="M${x+i*k} ${y+17}a${k/2} 8 0 0 0 ${k} 0Z" fill="${f}"/>`}return o};
const pane=(x,y,w,h)=>rc(x,y,w,h,'#fff',3)+rc(x+3,y+3,w-6,h-6,'#a8d3d6',2)+pa(`M${x+5} ${y+h-5}L${x+w*.55} ${y+5}H${x+w*.75}L${x+w*.25} ${y+h-5}Z`,'#fff','opacity=".45"');
const carArt=c=>rc(-38,-26,76,18,c,7)+pa('M-24 -25L-15 -42H14L26 -25Z',c)+pa('M-18 -26L-12 -38H-2V-26ZM2 -26V-38H12L20 -26Z','#d6ecec')+ci(-21,-8,8.5,'#2b2f29')+ci(-21,-8,3.5,'#d9d5c9')+ci(21,-8,8.5,'#2b2f29')+ci(21,-8,3.5,'#d9d5c9')+ci(35,-19,2.6,'#ffe08a');
const LAND={winter:{sky:['#a9c4d3','#eef3f2'],far:'#c3d3cb',grass:'#e4ebe2',edge:'#cfdcd0',leaf:['#7e9a87','#6d8b78']},spring:{sky:['#a5d3dc','#f3f4dc'],far:'#a9cfa4',grass:'#a6d08d',edge:'#8cbd76',leaf:['#f1a9b5','#7db56a']},
 summer:{sky:['#7cc3dc','#fbf0c8'],far:'#8fc08a',grass:'#8fc774',edge:'#77b25f',leaf:['#4f9a55','#3e8449']},fall:{sky:['#f0bd8a','#fbeed0'],far:'#c9b375',grass:'#c0c27a',edge:'#a9aa62',leaf:['#d9782f','#c4502f']}};
const tree=(x,y,k,L,i=0,snow)=>`<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="4" cy="1" rx="22" ry="5" fill="#1d4231" opacity=".16"/>${rc(-4,-28,8,29,'#7a5636',2)+ci(-11,-38,16,L.leaf[i%2])+ci(11,-36,15,L.leaf[i%2])+ci(0,-54,18,L.leaf[i%2])+ci(-5,-58,8,'#fff','opacity=".22"')}${snow?pa('M-16 -58Q0 -84 17 -57Q8 -64 0 -60Q-8 -64 -16 -58Z','#fff'):''}</g>`;
const PLACE={
 work:s=>{const k={barista:['#8a4b32','Coffee shop','#f4dfc0'],desk:['#2b7a86','Dental office','#eef5f3'],electrician:['#d79a24','Electric Co.','#f6ecd6']}[s.job];
  return rc(-105,-134,210,134,k[2],4)+rc(-111,-142,222,13,k[0],4)+rc(70,-134,35,134,'#1d4231',0,'opacity=".09"')+sign(-122,170,k[1],k[0])+awning(-92,-82,184,k[0])+pane(-88,-54,62,42)+pane(28,-54,62,42)+rc(-20,-56,40,56,k[0],3)+rc(-14,-50,28,30,'#a8d3d6',2)+ci(12,-14,2.5,'#ffe08a')
   +(s.job==='barista'?pa('M-20 -176H14V-160Q14 -146 -3 -146Q-20 -146 -20 -160Z','#fff')+`<path d="M14 -171q13 0 11 9t-13 7M-10 -182q-5 -6 0 -11M3 -182q-5 -6 0 -11" fill="none" stroke="${k[0]}" stroke-width="3"/>`:s.job==='desk'?pa('M-17 -178Q-7 -184 0 -177Q8 -184 17 -177Q21 -164 12 -146Q6 -144 3 -157Q0 -161 -3 -157Q-6 -144 -12 -146Q-22 -164 -17 -178Z','#fff',`stroke="${k[0]}" stroke-width="3"`):pa('M4 -186L-16 -162H-2L-6 -143L16 -168H2Z','#f3c33c',`stroke="${k[0]}" stroke-width="3"`))},
 bank:()=>pa('M-108 -112L0 -170L108 -112Z','#f7f1e0')+pa('M-78 -118L0 -159L78 -118Z','#dfd4b8')+ci(0,-134,12,'#e0a336')+`<text class="sign" x="0" y="-127" fill="#fff">$</text>`+rc(-104,-112,208,100,'#eee4cb')+rc(-108,-114,216,10,'#d3c6a4',2)+sign(-101,96,'Bank','#234f3b')+[-90,-58,42,74].map(x=>rc(x,-104,16,92,'#fffaf0',3)+rc(x+10,-104,6,92,'#d3c6a4',2)).join('')+rc(-24,-62,48,52,'#234f3b',3)+rc(-1,-62,2,52,'#e0a336')+ci(-7,-36,2.5,'#e0a336')+ci(7,-36,2.5,'#e0a336')+rc(-108,-12,216,6,'#dfd4b8')+rc(-114,-6,228,7,'#cbbd98'),
 home:s=>{const c={share:'#c8694d',own:'#b95840',nice:'#3d5c78'}[s.home],n=s.home==='nice';let o=rc(-84,-176,168,176,c,4)+rc(56,-176,28,176,'#1d4231',0,'opacity=".14"')+rc(-90,-182,180,11,'#f4ead3',3);
  for(let r=0;r<3;r++)for(let q=0;q<3;q++)if(r<2||q!==1){const lit=(r*3+q*2)%3;o+=rc(-66+q*50,-162+r*44+(r===2?22:0),32,28,'#fff',2)+rc(-63+q*50,-159+r*44+(r===2?22:0),26,22,lit?'#a8d3d6':'#ffdf93')+(n?rc(-69+q*50,-134+r*44+(r===2?22:0),38,6,'#e0a336',2):rc(-66+q*50,-134+r*44+(r===2?22:0),32,4,'#f4ead3'))}
  return o+rc(-18,-48,36,48,'#234f3b',18)+rc(-18,-26,36,26,'#234f3b')+ci(9,-20,2.5,'#ffe08a')+sign(-88,140,'Your place','#f4ead3','#22261f')},
 store:()=>rc(-112,-122,224,122,'#fdf3dc',4)+rc(-118,-130,236,14,'#3f8a4c',4)+rc(80,-116,32,116,'#1d4231',0,'opacity=".08"')+sign(-114,120,'Groceries','#3f8a4c')+awning(-102,-78,204,'#d9482f')+pane(-96,-50,74,34)+pane(36,-50,62,34)+rc(-14,-52,42,52,'#3f8a4c',3)+rc(-10,-48,16,44,'#a8d3d6')+rc(8,-48,16,44,'#a8d3d6')
   +rc(-100,-16,82,16,'#9a6b3f',2)+[-90,-78,-66,-54,-42,-30].map((x,i)=>ci(x,-18,7,i<2?'#d9482f':i<4?'#f0a02f':'#7fb84a')).join('')+rc(40,-16,58,16,'#9a6b3f',2)+[50,62,74,86].map((x,i)=>ci(x,-18,7,i%2?'#8a4d8f':'#f3cf45')).join(''),
 cars:()=>rc(-116,-8,232,10,'#cfcabb',4)+rc(-112,-96,96,92,'#f7f1e0',4)+rc(-118,-104,108,12,'#d9482f',4)+pane(-104,-70,50,34)+rc(-46,-58,24,54,'#d9482f',2)+pa('M-10 -122L0 -112L10 -122L20 -112L30 -122L40 -112L50 -122L60 -112L70 -122L80 -112L90 -122L100 -112L110 -122','none','stroke="#e0a336" stroke-width="4"')+rc(-10,-124,4,120,'#7a7466')+rc(110,-124,4,120,'#7a7466')
   +`<g transform="translate(28 -26) scale(.86)">${carArt('#3d8f9b')}</g><g transform="translate(66 0)">${carArt('#d9482f')}</g>`+`<g transform="translate(-10 -28)">${sign(-122,120,'Car lot','#22261f')}</g>`,
 park:(s,L,snow)=>`<ellipse cx="20" cy="-34" rx="92" ry="25" fill="${snow?'#dcecf2':'#6cb6cc'}"/><ellipse cx="6" cy="-39" rx="44" ry="6" fill="#fff" opacity=".4"/>`+tree(-88,-22,1.5,L,1,snow)+tree(92,-52,1.15,L,0,snow)+(snow?'':`<g transform="translate(40 -36)">${ci(0,0,9,'#fff')+ci(9,-8,5.5,'#fff')+pa('M14 -9l8 3l-8 2Z','#f0a02f')+ci(10,-9,1.3,'#22261f')}</g>`)
   +rc(-44,-18,62,6,'#9a6b3f',2)+rc(-44,-28,62,6,'#9a6b3f',2)+rc(-38,-14,5,14,'#5f4227')+rc(7,-14,5,14,'#5f4227')+`<g transform="translate(6 0)">${rc(-3,-118,6,60,'#7a5636')+sign(-142,84,'Park','#7a5636')}</g>`};
const PERSON=`<ellipse cx="0" cy="0" rx="15" ry="4" fill="#1d4231" opacity=".25"/><g class="bod"><g class="l1">${rc(-7,-20,6,20,'#33405c',3)}</g><g class="l2">${rc(1,-20,6,20,'#33405c',3)}</g>${rc(-11,-43,22,27,'#e0a336',9)+rc(-14,-40,6,19,'#c98a2b',3)+rc(8,-40,6,19,'#c98a2b',3)+rc(-13,-37,5,18,'#2f6b4f',3)+ci(0,-54,12.5,'#c98a62')+pa('M-13 -53Q-15 -70 0 -69Q15 -70 13 -53Q9 -61 0 -61Q-9 -61 -13 -53Z','#3a2519')+ci(0,-70,5.5,'#3a2519')+ci(-3,-53,1.6,'#22261f')+ci(6,-53,1.6,'#22261f')}<path d="M-1 -48q3 3 6 0" fill="none" stroke="#22261f" stroke-width="1.6" stroke-linecap="round"/></g>`;
// Two street plans: one for computers, one for phones
const PLANS={wide:{W:1000,H:642,k:1,mid:342,sky:210,at:{work:[172,290],bank:[512,290],home:[826,290],store:[172,578],cars:[512,578],park:[826,578]}},
 tall:{W:480,H:856,k:.9,mid:240,sky:160,at:{work:[118,246],bank:[362,246],home:[118,520],store:[362,520],cars:[118,788],park:[362,788]}}};
const doorOf=(P,p)=>[P.at[p][0],P.at[p][1]+36];
function townArt(s,P){
 const se=s.season,L=LAND[se],sn=se==='winter',{W,H,mid}=P,rows=[...new Set(Object.values(P.at).map(a=>a[1]))];let o='';
 o+=`<defs><linearGradient id="sk" x2="0" y2="1"><stop stop-color="${L.sky[0]}"/><stop offset="1" stop-color="${L.sky[1]}"/></linearGradient></defs>`+rc(0,0,W,P.sky+20,'url(#sk)')+ci(W*.93,46,24,'#fff6d6')+ci(W*.93,46,36,'#fff6d6','opacity=".35"');
 o+=`<g class="drift" fill="#fff" opacity=".85">${[[.12,30],[.52,22],[.72,44]].map(([a,y])=>`<g transform="translate(${W*a} ${y})">${rc(-28,0,62,12,'#fff',6)+ci(-6,0,11,'#fff')+ci(12,-3,13,'#fff')}</g>`).join('')}</g>`;
 let x=0,i=0;while(x<W){const w=24+(i*37%23),h=26+(i*53%46);o+=rc(x,P.sky-h-8,w,h+20,L.far,2,'opacity=".75"');x+=w+4+(i*7%14);i++}
 o+=pa(`M0 ${P.sky}Q${W*.25} ${P.sky-26} ${W*.5} ${P.sky-4}T${W} ${P.sky-10}V${H}H0Z`,L.edge)+pa(`M0 ${P.sky+16}Q${W*.3} ${P.sky-4} ${W*.6} ${P.sky+12}T${W} ${P.sky+6}V${H}H0Z`,L.grass);
 const walk=sn?'#f4f3ee':'#efe6d0',road='#8b8f88';
 o+=rc(mid-26,rows[0]+36,52,rows.at(-1)-rows[0],walk);for(const y of rows)o+=rc(0,y,W,64,walk);
 o+=rc(mid-15,rows[0]+36,30,rows.at(-1)-rows[0],road);for(const y of rows){o+=rc(0,y+21,W,31,road);for(let q=14;q<W;q+=46)if(Math.abs(q+11-mid)>30)o+=rc(q,y+35,22,3,'#f3e6b0',1.5)}
 let n=0;for(const y of rows){for(const tx of P===PLANS.wide?[mid-46,mid+52,W-42,668,18]:[mid-34,mid+34])o+=tree(tx,y-(n%2?10:3),.72*P.k+(n%3)*.08,L,n++,sn)}
 for(const p in P.at){const[a,b]=P.at[p],nm=p==='work'?'Work':p==='home'?'Your place':p==='store'?'Grocery store':p==='cars'?'Car lot':p==='park'?'Park':'Bank';
  o+=`<g class="spot" data-p="${p}" role="button" tabindex="0" aria-label="${nm}" transform="translate(${a} ${b+2}) scale(${P.k})"><ellipse class="ring" cx="0" cy="0" rx="128" ry="16" fill="#e0a336"/><rect x="-120" y="-175" width="240" height="210" fill="transparent"/><g class="lift">${PLACE[p](s,L,sn)}</g><g transform="translate(0 ${P===PLANS.wide?-206:-196})" class="tag" data-tag="${p}"></g></g>`}
 const[hx,hy]=P.at.home,rx=hx+(P===PLANS.wide?118:84);
 o+=`<g transform="translate(${rx} ${hy+46}) scale(${.9*P.k})" pointer-events="none">${s.ride==='bus'?rc(-2,-84,5,80,'#5e655c')+rc(-22,-100,44,28,'#2b7a86',5)+`<text class="sign" x="0" y="-80" fill="#fff">Bus</text>`:carArt(s.ride==='new'?'#2f6b4f':'#a39a82')}</g>`;
 if(sn)for(let q=0;q<46;q++)o+=ci(q*197%W,q*131%H,2+q%3*.7,'#fff','opacity=".8"');
 return`<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" role="group" aria-label="The town. Pick a building to walk to it.">${o}<g id="loot"></g><g id="me" pointer-events="none"><g id="face">${PERSON}</g></g></svg>`}

// Art for the mini games, each drawn around 0,0 and about 60 wide
const COIN=ci(0,0,17,'#c98a2b')+ci(0,-2,17,'#f0b03c')+ci(0,-2,12,'#ffd873')+'<text class="num" y="5" fill="#a86d17">$</text>';
const HEART=(c='#e8505b')=>pa('M0 19C-26 2 -23 -17 -10 -17C-4 -17 0 -12 0 -8C0 -12 4 -17 10 -17C23 -17 26 2 0 19Z',c)+pa('M-14 -8Q-13 -13 -8 -13','none','stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"');
const CASH=rc(-28,-16,56,32,'#4f9a55',5)+rc(-23,-11,46,22,'#8fc774',3)+ci(0,0,9,'#4f9a55')+'<text class="num" y="6.5" fill="#fff">$</text>';
const MENU={
 coffee:rc(-19,-14,32,34,'#fff',6)+'<path d="M13 -7h6a8 8 0 0 1 0 16h-6" fill="none" stroke="#fff" stroke-width="5"/>'+'<ellipse cx="-3" cy="-13" rx="16" ry="5" fill="#6b3c22"/><path d="M-9 -23q-5 -5 0 -10M3 -23q-5 -5 0 -10" fill="none" stroke="#8a6a50" stroke-width="3" stroke-linecap="round"/>',
 donut:ci(0,0,24,'#d79a56')+ci(0,-2,22,'#f08aa5')+ci(0,-1,8,'#fffaf0')+[[-13,-7,'#fff'],[-6,-16,'#ffe08a'],[8,-15,'#7cc3dc'],[15,-3,'#fff'],[10,12,'#ffe08a'],[-10,12,'#7cc3dc']].map(a=>rc(a[0]-3,a[1]-1.5,6,3,a[2],1.5)).join(''),
 juice:pa('M-15 -18H15L11 22H-11Z','#fff')+pa('M-13 -8H13L10 20H-10Z','#f0862f')+rc(3,-34,5,34,'#d9482f',2,'transform="rotate(14 5 -18)"')+ci(-13,-18,9,'#ffc04a')+ci(-13,-18,5,'#ffe08a')};
const FOODART={
 apple:ci(-7,2,15,'#d9482f')+ci(7,2,15,'#d9482f')+rc(-1.5,-22,3,12,'#6b3c22',1)+pa('M2 -16Q12 -26 18 -16Q10 -10 2 -16Z','#4f9a55')+ci(-11,-4,4,'#fff','opacity=".5"'),
 bread:rc(-24,-14,48,30,'#d79a56',10)+rc(-20,-10,40,22,'#f1cf95',7)+rc(-12,-5,5,12,'#d79a56',2)+rc(0,-5,5,12,'#d79a56',2)+rc(11,-5,5,12,'#d79a56',2),
 milk:pa('M-14 -12L-8 -24H8L14 -12V22H-14Z','#fff')+rc(-14,-2,28,15,'#3d8fb0')+rc(-8,-28,16,6,'#d9482f',2)+'<path d="M-14 -12L-8 -24H8L14 -12V22H-14Z" fill="none" stroke="#b9c4c2" stroke-width="2"/>',
 egg:'<ellipse cx="0" cy="2" rx="16" ry="20" fill="#f6e3c5"/><ellipse cx="-5" cy="-6" rx="5" ry="7" fill="#fff" opacity=".7"/>',
 carrot:pa('M-11 -8H11L0 26Z','#f0862f')+pa('M0 -8Q-14 -20 -8 -28Q0 -22 0 -12Q2 -24 9 -28Q14 -18 0 -8Z','#4f9a55')+'<path d="M-7 1h7M5 8h-6" stroke="#c4601a" stroke-width="2"/>',
 cheese:pa('M-24 14V0L20 -16Q26 -6 24 0V14Z','#f3c33c')+pa('M-24 0L20 -16Q26 -6 24 0Z','#ffe08a')+ci(-9,8,4,'#d79a24')+ci(9,7,5,'#d79a24')};
const TREATS=[rc(-16,-14,32,34,'#8a4d8f',4)+'<path d="M-8 -12v-6a8 8 0 0 1 16 0v6" fill="none" stroke="#5d2f61" stroke-width="4"/><text class="num" y="10" fill="#fff" style="font-size:13px">SALE</text>',
 rc(-22,-16,44,28,'#22261f',4)+rc(-18,-12,36,20,'#7cc3dc',2)+rc(-9,14,18,5,'#22261f',2),
 pa('M-24 6Q-24 -10 -10 -14L-2 -4Q8 4 22 4Q27 12 22 14H-24Z','#d9482f')+rc(-24,12,48,6,'#fff',3)+pa('M-8 -4l8 -5M-2 1l8 -5','none','stroke="#fff" stroke-width="3"')];
const LETTER=(c,m)=>rc(-34,-23,68,46,c,5)+`<path d="M-34 -19L0 6L34 -19" fill="none" stroke="#22261f" stroke-opacity=".25" stroke-width="3"/>`+m;
const BILL=LETTER('#fff',rc(-26,-2,52,20,'#d9482f',4)+'<text class="num" y="14" fill="#fff" style="font-size:16px">BILL</text>');
const LOVE=LETTER('#f9c3d0',`<g transform="translate(0 6) scale(.75)">${HEART()}</g>`);
const guest=(skin,hair,top)=>ci(0,-96,30,hair)+rc(-34,-48,68,80,top,24)+rc(-8,-62,16,20,skin,6)+ci(0,-84,25,skin)+pa('M-26 -88Q-22 -116 0 -114Q22 -116 26 -88Q10 -100 -4 -100Q-18 -98 -26 -88Z',hair)+ci(-8,-83,2.8,'#22261f')+ci(8,-83,2.8,'#22261f')+'<path class="smile" d="M-7 -73q7 6 14 0" fill="none" stroke="#22261f" stroke-width="2.6" stroke-linecap="round"/>';
const PIG=rc(-20,14,10,16,'#d96a84',4)+rc(12,14,10,16,'#d96a84',4)+'<ellipse cx="0" cy="2" rx="40" ry="26" fill="#f08aa5"/>'+pa('M-28 -14L-34 -30L-14 -22Z','#d96a84')+ci(-22,-3,3,'#22261f')+rc(-46,-4,15,16,'#d96a84',7)+ci(-41,4,1.8,'#22261f')+ci(-36,4,1.8,'#22261f')+rc(-10,-26,24,5,'#a8475f',2)+pa('M38 -2q12 -4 8 -12','none','stroke="#d96a84" stroke-width="4" stroke-linecap="round"');
const KITE=pa('M0 -34L26 0L0 40L-26 0Z','#d9482f')+pa('M0 -34L26 0H0Z','#f0b03c')+pa('M0 40L-26 0H0Z','#f0b03c')+'<path d="M0 -34V40M-26 0H26" stroke="#8c2c1a" stroke-width="2"/>';
const STORM='<g fill="#5a6475"><circle cx="-20" cy="0" r="18"/><circle cx="3" cy="-10" r="23"/><circle cx="24" cy="2" r="16"/><rect x="-36" y="0" width="74" height="18" rx="9"/></g>'+pa('M4 14L-8 34H2L-4 52L16 28H6L12 14Z','#ffd23f');
const SPEAK=on=>`<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M4 10h5l7-6v20l-7-6H4z" fill="#fff"/><path d="${on?'M19 9q4 5 0 10M22 6q7 8 0 16':'M19 10l7 8M26 10l-7 8'}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
