// Illustrated city scenes and icons. Each scene is built from a setting, a skyline height (1 to 3) and a landmark.
const SCENES={
'new-york':['river',3,'spire'],'philadelphia':['river',2,'dome'],'boston':['harbor',2,''],'pittsburgh':['bridge',2,'','gold'],'washington':['park',0,'obelisk'],'baltimore':['harbor',1,''],
'atlanta':['park',3,''],'charlotte':['park',2,'crown'],'nashville':['hills',2,'twin'],'miami':['beach',2,''],'orlando':['lakepalm',1,'wheel'],'tampa':['beach',1,''],
'dallas':['plain',3,'ball'],'fort-worth':['plain',1,'dome'],'houston':['plain',3,''],'austin':['hills',2,'crown'],'san-antonio':['river',1,'saucer'],
'chicago':['lake',3,'antennas'],'detroit':['river',2,'cylinders'],'minneapolis':['pines',2,'boat','water'],'st-louis':['river',1,'arch'],'kansas-city':['hills',1,'column'],'columbus':['park',2,''],'cleveland':['lake',2,'spire'],'cincinnati':['bridge',1,'','blue'],
'denver':['mountains',2,''],'phoenix':['desert',1,''],'las-vegas':['desert',2,'wheel'],'los-angeles':['palms',3,''],'san-diego':['beach',1,'boat'],'san-francisco':['bridge',2,'pyramid','red'],'san-jose':['hills',1,'palm'],'sacramento':['bridge',1,'dome','gold'],'portland':['pines',1,'peak'],'seattle':['mountains',2,'needle','water']};
let sceneNo=0;
function scene(id){
 const[set,tall,mark,tint]=SCENES[id]||['plain',2,''],u='s'+(++sceneNo);let seed=[...id].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7);const rnd=()=>{seed=seed*1103515245+12345&0x7fffffff;return seed/0x7fffffff};
 const warm=/desert|beach|palms|lakepalm/.test(set),cool=/mountains|pines/.test(set),sky=warm?['#f6cf9b','#fdf0dc']:cool?['#a9cfd3','#eaf3ee']:['#bcd9cb','#f8f0db'];
 const G=132,wet=/river|harbor|bridge|lake|beach/.test(set)||tint==='water';let o='';
 const pg=(p,f,x='')=>`<path d="${p}" fill="${f}" ${x}/>`,rc=(x,y,w,h,f,x2='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${x2}/>`,ci=(x,y,r,f,x2='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
 o+=ci(318,44,30,'#fff','opacity=".35"')+ci(318,44,20,warm?'#e8963f':'#f0bd5b');
 for(const[x,y,s]of[[70,34,1],[214,24,.7]])o+=`<g transform="translate(${x} ${y}) scale(${s})" fill="#fff" opacity=".8"><rect x="-26" y="0" width="58" height="11" rx="5.5"/><circle cx="-6" cy="0" r="10"/><circle cx="10" cy="-3" r="12"/></g>`;
 // far layer
 if(set==='mountains'||mark==='peak'){o+=pg('M-10 132L40 74L72 104L128 42L176 98L216 66L268 112L312 78L410 132Z','#86aeb0')+pg('M128 42L107 65L119 62L128 71L138 61L147 64Z','#fff')+pg('M216 66L203 77L212 76L220 82L229 77Z','#fff')+pg('M40 74L29 87L39 84L49 88L52 85Z','#fff')}
 if(set==='desert')o+=pg('M-10 132V104H34L46 88H104L116 106H190L206 94H262L276 110H410V132Z','#d9925f')+pg('M46 88H104L108 94H42Z','#eab27f');
 if(/hills|palms/.test(set)||set==='bridge')o+=pg('M-10 132Q50 78 120 108Q190 70 262 104Q330 76 410 112V140H-10Z','#9dbfa6');
 if(/plain|park|river|harbor|lake|pines/.test(set)&&mark!=='peak')o+=pg('M-10 132V116Q100 104 210 114T410 110V140H-10Z','#b4cfb9');
 // skyline: two rows of buildings
 if(tall)for(const[f,lit,k,off]of[['#6fa088','#8db8a2',.8,9],['#2f6b4f','#f3d58f',1,0]]){let x=64+off;while(x<330){const w=15+rnd()*14|0,mid=1-Math.abs(x-198)/190,hh=(16+rnd()*24+mid*tall*20*(.55+rnd()*.6))*k*(k<1?1.25:1)|0,y=G-hh;
   o+=rc(x,y,w,hh+2,f)+rc(x+w*.66,y,w*.34,hh+2,'#1d4231','opacity=".25"');if(rnd()>.72)o+=rc(x+w/2-.8,y-9,1.6,9,f);
   if(k===1)for(let r=y+6;r<G-6;r+=8)for(let q=x+3;q<x+w*.6;q+=5)if(rnd()>.42)o+=rc(q,r,2.4,3.4,lit);x+=w+2+(rnd()*5|0)}}
 const D='#234f3b',L='#e8d9b5';
 if(mark==='spire')o+=pg('M184 132V78H190V60H195V46H198L200 22L202 46H205V60H210V78H216V132Z',D)+[84,92,100,108,116].map(y=>[190,197,204].map(x=>rc(x,y,2.6,4,'#f3d58f')).join('')).join('');
 if(mark==='antennas')o+=rc(182,44,34,90,D)+rc(176,74,46,60,D)+rc(189,20,2.4,26,D)+rc(207,20,2.4,26,D)+[52,62,72,82,92,102,112].map(y=>rc(182,y,34,2,'#5d8d77')).join('');
 if(mark==='ball')o+=rc(105,70,4,64,D)+rc(113,70,4,64,D)+ci(111,60,14,'#c98a2b')+pg('M98 55H124M97 61H125M100 67H122','none','stroke="#f3d58f" stroke-width="1.6"');
 if(mark==='needle')o+=pg('M112 132L119 64H123L130 132H125L121 96L117 132Z','#f7f3e8')+pg('M101 62Q121 46 141 62L133 68H109Z','#c98a2b')+rc(120,34,2,18,D);
 if(mark==='saucer')o+=rc(119,58,5,76,L)+pg('M102 56H141L134 65H109Z','#c98a2b')+rc(120.5,38,2,18,D);
 if(mark==='arch')o+=pg('M144 134C148 6 252 6 256 134H248C243 28 157 28 152 134Z','#f7f3e8')+pg('M256 134C252 6 206 38 200 38C235 32 244 90 248 134Z','#c9d3cb');
 if(mark==='obelisk')o+=rc(0,120,400,14,'#7fa98d')+pg('M193 134L195 42L200 31L205 42L207 134Z','#fbf7ec')+pg('M200 31L205 42L207 134H200Z','#d9d5c6')+pg('M268 134V108H340V134ZM276 108Q304 66 332 108Z',L)+rc(302,72,4,12,L)+[276,288,300,312,324,334].map(x=>rc(x-1,112,3,20,'#c7b78d')).join('')+rc(60,112,72,22,L)+pg('M54 112L96 98L138 112Z','#d6c79f')+[68,82,96,110,122].map(x=>rc(x,114,4,20,'#fbf7ec')).join('');
 if(mark==='dome')o+=rc(92,104,62,30,L)+pg('M104 104Q123 66 142 104Z','#c98a2b')+rc(121.5,68,3,16,'#c98a2b')+[98,109,120,131,142].map(x=>rc(x,110,4,22,'#c7b78d')).join('');
 if(mark==='crown')o+=pg('M186 134V60L194 46L200 34L206 46L214 60V134Z',D)+pg('M194 58L200 42L206 58Z','#f3d58f')+[68,78,88,98,108].map(y=>rc(192,y,16,2.6,'#f3d58f')).join('');
 if(mark==='twin')o+=pg('M178 134V64H184V44H187V64H207V44H210V64H216V134Z',D)+[72,82,92,102,112].map(y=>rc(184,y,26,2.4,'#8db8a2')).join('');
 if(mark==='cylinders')o+=[150,172,194,216].map((x,i)=>`<rect x="${x}" y="${[72,58,46,72][i]}" width="19" height="80" rx="7" fill="${D}"/><rect x="${x+4}" y="${[80,66,54,80][i]}" width="4" height="54" fill="#5d8d77"/>`).join('');
 if(mark==='column')o+=pg('M112 134V62L115 50H121L124 62V134Z',L)+ci(118,46,5,'#e8963f')+rc(98,122,40,12,'#c7b78d');
 if(mark==='pyramid')o+=pg('M184 134L200 24L216 134Z','#f7f3e8')+pg('M200 24L216 134H200Z','#cfd6cc');
 if(mark==='wheel'){o+=ci(108,86,34,'none','stroke="#fff" stroke-width="4"')+ci(108,86,4,'#c98a2b')+pg('M108 86L92 134M108 86L124 134','none','stroke="#fff" stroke-width="4"');for(let a=0;a<10;a++){const x=108+34*Math.cos(a*.628),y=86+34*Math.sin(a*.628);o+=`<path d="M108 86L${x.toFixed(1)} ${y.toFixed(1)}" stroke="#fff" stroke-width="1"/>`+ci(x.toFixed(1),y.toFixed(1),4,a%2?'#c98a2b':'#2f6b4f')}}
 // ground
 const ground=set==='desert'?'#e8b680':warm?'#f0dcae':'#5d9272';o+=rc(-2,G,404,40,ground);
 const tree=(x,s=1)=>rc(x-1.2,G-4,2.4,10,'#6b5638')+ci(x,G-9,8*s,'#3f8a67')+ci(x+4,G-6,6*s,'#357a5a'),pine=(x,s=1)=>`<g transform="translate(${x} ${G+8}) scale(${s})">`+rc(-1.5,-6,3,8,'#6b5638')+pg('M0 -42L10 -22H5L14 -5H-14L-5 -22H-10Z','#1f5a42')+'</g>';
 const palm=(x,s=1)=>`<g transform="translate(${x} ${G+16}) scale(${s})">`+pg('M-2 0Q3 -30 -1 -58L3 -58Q8 -30 4 0Z','#8a6a42')+pg('M1 -58Q-14 -74 -30 -58Q-14 -64 1 -58Q-20 -56 -22 -40Q-10 -54 1 -58Q14 -78 32 -62Q15 -65 1 -58Q22 -56 25 -40Q12 -54 1 -58Q-2 -72 6 -80Q10 -66 1 -58Z','#2f7a58')+'</g>',boat=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">`+pg('M-16 0H16L10 8H-11Z','#c98a2b')+pg('M0 -34V-3H-13Z','#fff')+pg('M2 -28V-3H14Z','#f3e3bd')+'</g>';
 const cactus=(x,s=1)=>`<g transform="translate(${x} ${G+12}) scale(${s})" fill="none" stroke="#2f6b4f" stroke-width="8" stroke-linecap="round"><path d="M0 0V-42M0 -14H-13V-28M0 -20H13V-36"/></g>`;
 if(wet){const y=set==='beach'?144:138;o+=rc(-2,y,404,40,'#7db4b8')+[[40,8],[130,16],[236,9],[318,18],[182,24]].map(([x,q])=>`<rect x="${x}" y="${y+q}" width="38" height="2.4" rx="1.2" fill="#fff" opacity=".6"/>`).join('')}
 if(set==='bridge'){const c={red:'#c4532f',gold:'#dba23a',blue:'#3f7f95'}[tint];o+=rc(-2,126,404,5,c)+[96,304].map(x=>rc(x-4,66,4,84,c)+rc(x+4,66,4,84,c)+rc(x-4,80,12,4,c)+rc(x-4,100,12,4,c)).join('')+`<path d="M-10 108Q50 122 98 68Q200 178 306 68Q352 122 410 108" fill="none" stroke="${c}" stroke-width="3"/>`;for(let x=116;x<296;x+=15){const t=(x-98)/208,y=(1-t)**2*68+2*(1-t)*t*178+t*t*68;o+=rc(x,y,1.3,Math.max(0,126-y),c)}}
 if(/park|river|harbor|lake$/.test(set))o+=[22,44,362,384].map((x,i)=>tree(x,1+i%2*.25)).join('');
 if(set==='park')o+=[150,238,262].map(x=>tree(x,.9)).join('');
 if(set==='hills')o+=[18,36,346,374].map(x=>tree(x,1.1)).join('');
 if(set==='plain')o+=[24,370,386].map(x=>tree(x,.9)).join('');
 if(cool)o+=[[16,1.1],[40,.8],[352,.9],[378,1.2]].map(a=>pine(...a)).join('');
 if(set==='pines')o+=pine(62,1)+pine(330,1.1);
 if(/beach|palms|lakepalm/.test(set))o+=palm(34,1.1)+palm(62,.8)+palm(366,1.15);if(mark==='palm')o+=palm(60,1);
 if(set==='desert')o+=cactus(36,1)+cactus(360,1.15)+cactus(322,.6);
 if(set==='harbor'||mark==='boat')o+=boat(120,156)+boat(272,161,.8);if(set==='lake'||set==='beach'&&mark!=='boat')o+=boat(268,159,.85);
 return`<svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs><linearGradient id="${u}" x2="0" y2="1"><stop stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs><rect x="-400" y="-200" width="1200" height="400" fill="url(#${u})"/>${o}</svg>`}

// Simple line icons
const ICONS={rent:'M4 11L12 4L20 11M6 10V20H18V10M10 20V14H14V20',food:'M4 9H20L18 20H6ZM8 9L11 3M16 9L13 3M10 13V16M14 13V16',car:'M4 16V12L6.5 6.5H17.5L20 12V16ZM4 12H20M7 16V19M17 16V19M7 14H8M16 14H17',health:'M12 20C3 14 3 5 8.5 5C10.5 5 12 7 12 8C12 7 13.5 5 15.5 5C21 5 21 14 12 20ZM12 10V15M9.5 12.5H14.5',fun:'M4 7H20V10.5A1.5 1.5 0 0 0 20 13.5V17H4V13.5A1.5 1.5 0 0 0 4 10.5ZM14 7V9M14 11V13M14 15V17',phone:'M8 3H16V21H8ZM11 18H13',save:'M6 8H18V18A3 3 0 0 1 15 21H9A3 3 0 0 1 6 18ZM7 4H17V8H7ZM12 11V17M10 14H14',tax:'M6 3H18V21L15 19L12 21L9 19L6 21ZM9 8H15M9 12H15',key:'M14 10A4 4 0 1 0 10 14L12 14V17H15V20H19V16L14 11Z',lock:'M6 11H18V20H6ZM8.5 11V8A3.5 3.5 0 0 1 15.5 8V11M12 14V17',paper:'M6 3H14L18 7V21H6ZM14 3V7H18M9 12H15M9 16H15',box:'M4 8L12 4L20 8V17L12 21L4 17ZM4 8L12 12L20 8M12 12V21',umbrella:'M3 12A9 9 0 0 1 21 12ZM12 12V18A2 2 0 0 0 16 18M12 3V2'};
const icon=(k,c='#2f6b4f',bg='#e8f0ea')=>`<svg class="ic" viewBox="-6 -6 36 36" aria-hidden="true"><rect x="-6" y="-6" width="36" height="36" rx="11" fill="${bg}"/><path d="${ICONS[k]}" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
