// ===== Cenas ilustradas (arte original em SVG, 400x300) =====
const SC = (() => {
const W=400,H=300;
const grad=(id,c1,c2,v=true)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient>`;
const sky=(c1,c2)=>`<defs>${grad('sk',c1,c2)}</defs><rect width="${W}" height="${H}" fill="url(#sk)"/>`;
const sun=(x,y,r,c='#ffd43b')=>{let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=`<line x1="${x+Math.cos(a)*(r+6)}" y1="${y+Math.sin(a)*(r+6)}" x2="${x+Math.cos(a)*(r+16)}" y2="${y+Math.sin(a)*(r+16)}" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;}return s+`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;};
const cloud=(x,y,s=1,c='#fff',o=1)=>`<g transform="translate(${x},${y}) scale(${s})" fill="${c}" opacity="${o}"><ellipse cx="0" cy="0" rx="28" ry="14"/><ellipse cx="22" cy="-8" rx="20" ry="16"/><ellipse cx="-20" cy="-4" rx="16" ry="12"/><ellipse cx="40" cy="2" rx="16" ry="10"/></g>`;
const stars=(n,seed,x0,x1,y0,y1,c='#fff')=>{let s='',r=seed;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<n;i++){s+=`<circle cx="${x0+rnd()*(x1-x0)}" cy="${y0+rnd()*(y1-y0)}" r="${.8+rnd()*1.6}" fill="${c}" opacity="${.5+rnd()*.5}"/>`;}return s;};
const star5=(x,y,r,c)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=`${x+Math.cos(a)*rr},${y+Math.sin(a)*rr} `;}return `<polygon points="${p}" fill="${c}"/>`;};
const tree=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><rect x="-4" y="-30" width="8" height="30" fill="#8d5524"/><circle cx="0" cy="-42" r="18" fill="#2f9e44"/><circle cx="-12" cy="-32" r="12" fill="#37b24d"/><circle cx="12" cy="-34" r="13" fill="#40c057"/></g>`;
const palm=(x,y,s=1)=>`<g transform="translate(${x},${y}) scale(${s})"><path d="M0 0 Q-4 -30 4 -60" stroke="#a0522d" stroke-width="7" fill="none"/><g fill="#2b8a3e"><path d="M4 -60 Q-20 -70 -36 -52 Q-16 -62 4 -58Z"/><path d="M4 -60 Q28 -72 42 -52 Q22 -62 4 -58Z"/><path d="M4 -60 Q-6 -84 -26 -84 Q-8 -76 4 -60Z"/><path d="M4 -60 Q14 -86 34 -82 Q16 -76 4 -60Z"/></g></g>`;
const emo=(x,y,sz,e)=>`<text x="${x}" y="${y}" font-size="${sz}" text-anchor="middle" dominant-baseline="central">${e}</text>`;
const waves=(y,c,amp=6,len=40,h=300)=>{let d=`M0 ${y}`;for(let x=0;x<=W;x+=len)d+=` q${len/4} ${-amp} ${len/2} 0 t${len/2} 0`;return `<path d="${d} L${W} ${h} L0 ${h}Z" fill="${c}"/>`;};
// Pessoa: pés em (x,y). o: skin, hair, robe, sash, arms, beard, scarf, long, kneel
function P(x,y,s,o={}){o=Object.assign({skin:'#d9a066',hair:'#3b2314',robe:'#c0392b',sash:'#f1c40f',arms:'down',beard:false,scarf:null,long:false,kneel:false,face:true,wings:false},o);
 const sh=[[-8,-46],[8,-46]];const A={down:[[-15,-24],[15,-24]],up:[[-19,-74],[19,-74]],out:[[-25,-52],[25,-52]],pray:[[-2,-37],[2,-37]],staff:[[-15,-26],[19,-74]],sling:[[-24,-50],[20,-76]],hug:[[-20,-44],[22,-44]],hold:[[-10,-34],[10,-34]]}[o.arms];
 let g='';
 if(o.wings)g+=`<path d="M-6 -44 Q-40 -80 -46 -30 Q-30 -40 -6 -30Z" fill="#fffbe6" stroke="#f5e6a8" stroke-width="1.5"/><path d="M6 -44 Q40 -80 46 -30 Q30 -40 6 -30Z" fill="#fffbe6" stroke="#f5e6a8" stroke-width="1.5"/>`;
 if(o.long&&!o.scarf)g+=`<path d="M-10 -62 Q-13 -40 -7 -43 L7 -43 Q13 -40 10 -62Z" fill="${o.hair}"/>`;
 if(o.scarf)g+=`<path d="M-11 -60 Q-12 -74 0 -74 Q12 -74 11 -60 L14 -38 L-14 -38Z" fill="${o.scarf}"/>`;
 const body=o.kneel?`<path d="M-15 0 Q-14 -12 -9 -48 Q0 -53 9 -48 L12 -14 Q22 -8 24 0Z" fill="${o.robe}"/>`:`<path d="M-13 0 L-9 -48 Q0 -53 9 -48 L13 0Z" fill="${o.robe}"/><path d="M0 -50 L0 0 L13 0 L9 -48Z" fill="#000" opacity=".08"/>`;
 g+=body+`<path d="M-9 -38 L9 -30" stroke="${o.sash}" stroke-width="4" stroke-linecap="round"/>`;
 A.forEach((e,i)=>{g+=`<line x1="${sh[i][0]}" y1="${sh[i][1]}" x2="${e[0]}" y2="${e[1]}" stroke="${o.robe}" stroke-width="5.5" stroke-linecap="round"/><circle cx="${e[0]}" cy="${e[1]}" r="3" fill="${o.skin}"/>`;});
 g+=`<circle cx="0" cy="-60" r="9" fill="${o.skin}"/>`;
 if(o.scarf)g+=`<path d="M-10 -61 Q-10 -73 0 -73 Q10 -73 10 -61 Q5 -67 0 -67 Q-5 -67 -10 -61Z" fill="${o.scarf}"/>`;
 else g+=`<path d="M-9.5 -61 Q-9 -71 0 -71 Q9 -71 9.5 -61 Q5 -66 0 -65.5 Q-5 -66 -9.5 -61Z" fill="${o.hair}"/>`;
 if(o.beard)g+=`<path d="M-8.5 -60 Q-7 -48 0 -48 Q7 -48 8.5 -60 Q4 -54.5 0 -54.5 Q-4 -54.5 -8.5 -60Z" fill="${o.hair}"/>`;
 if(o.face)g+=`<circle cx="-3.2" cy="-61" r="1.2" fill="#222"/><circle cx="3.2" cy="-61" r="1.2" fill="#222"/>`+(o.beard?'':`<path d="M-2.5 -56.5 Q0 -54.5 2.5 -56.5" stroke="#7a3e1d" stroke-width="1" fill="none"/>`);
 return `<g transform="translate(${x},${y+(o.kneel?6:0)}) scale(${s})">${g}</g>`;}
const JESUS={robe:'#fdfdfd',sash:'#c0392b',hair:'#5a3a22',beard:true,skin:'#c68a56'};
const ANGEL={robe:'#ffffff',sash:'#ffe066',hair:'#e0b04c',wings:true,skin:'#e8b88a'};
const svg=b=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">${b}</svg>`;

const S={
criacao(){return svg(`<defs>${grad('dn','#0b1546','#7fd3ff',false)}</defs><rect width="400" height="300" fill="url(#dn)"/>${stars(40,7,0,170,0,170)}
<circle cx="70" cy="60" r="22" fill="#fff6c9"/><circle cx="81" cy="54" r="20" fill="#14215a"/>${sun(330,62,26)}${cloud(250,110,.8)}
${waves(200,'#1c7ed6',5,36)}${waves(214,'#339af0',5,44)}
<path d="M150 300 Q190 180 290 190 Q360 196 400 170 L400 300Z" fill="#69db7c"/><path d="M220 300 Q280 220 400 230 L400 300Z" fill="#40c057"/>
${tree(300,210,.9)}${tree(355,190,1.1)}${tree(250,232,.7)}
${emo(60,250,26,'🐟')}${emo(110,262,20,'🐠')}${emo(220,100,18,'🐦')}${emo(190,80,14,'🐦')}${emo(275,262,30,'🐘')}${emo(335,262,30,'🦒')}${emo(375,280,20,'🐇')}
<g fill="#ff6b6b">${[190,206,232,320,380].map((x,i)=>`<circle cx="${x}" cy="${282-i*3}" r="4"/>`).join('')}</g><g fill="#ffd43b">${[198,214,300,345,392].map((x,i)=>`<circle cx="${x}" cy="${290-i*2}" r="3.5"/>`).join('')}</g>`);},

noe(){const rb=['#ff6b6b','#ffa94d','#ffe066','#69db7c','#4dabf7','#9775fa'];return svg(sky('#74c0fc','#e7f5ff')+sun(345,50,20)+
rb.map((c,i)=>`<path d="M${40+i*7} 220 A${160-i*7} ${150-i*7} 0 0 1 ${360-i*7} 220" stroke="${c}" stroke-width="7" fill="none" opacity=".9"/>`).join('')+
cloud(60,60,1)+cloud(250,40,.8)+emo(300,95,22,'🕊️')+`<ellipse cx="288" cy="100" rx="5" ry="2.5" fill="#2f9e44"/>`+
`<path d="M80 200 L320 200 L295 248 L105 248Z" fill="#8b5a2b"/><path d="M80 200 L320 200 L316 210 L84 210Z" fill="#6f4518"/>${[0,1,2,3].map(i=>`<line x1="${95+i*2}" y1="${220+i*7}" x2="${305-i*2}" y2="${220+i*7}" stroke="#6f4518" stroke-width="2"/>`).join('')}
<rect x="140" y="160" width="120" height="40" fill="#a9713a"/><path d="M130 162 L200 130 L270 162Z" fill="#7a4a1f"/><rect x="185" y="172" width="30" height="22" fill="#4a2c12"/>
${emo(110,186,26,'🦒')}${emo(290,186,24,'🐘')}${emo(160,154,16,'🐑')}${emo(240,154,16,'🦁')}`+P(200,200,.55,{robe:'#5c7cfa',beard:true,hair:'#ced4da',arms:'up'})+
waves(240,'#1971c2',7,40)+waves(258,'#339af0',6,50));},

jose(){return svg(`<defs>${grad('sk','#ff9f43','#ffe8a3')}<linearGradient id="st" x1="0" x2="1"><stop offset="0" stop-color="#e03131"/><stop offset=".2" stop-color="#e03131"/><stop offset=".2" stop-color="#fcc419"/><stop offset=".4" stop-color="#fcc419"/><stop offset=".4" stop-color="#37b24d"/><stop offset=".6" stop-color="#37b24d"/><stop offset=".6" stop-color="#1c7ed6"/><stop offset=".8" stop-color="#1c7ed6"/><stop offset=".8" stop-color="#9c36b5"/><stop offset="1" stop-color="#9c36b5"/></linearGradient></defs><rect width="400" height="300" fill="url(#sk)"/>`+
sun(80,70,30,'#fff3bf')+`<polygon points="200,90 290,200 110,200" fill="#e9b872"/><polygon points="200,90 290,200 220,200" fill="#c98f45"/><polygon points="320,130 380,200 260,200" fill="#e9b872"/><polygon points="320,130 380,200 335,200" fill="#c98f45"/>
<path d="M0 205 Q100 185 200 205 T400 200 L400 300 L0 300Z" fill="#f4d58d"/><path d="M0 245 Q120 225 260 250 T400 240 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(50,250,1)+palm(360,262,.8)+emo(110,250,34,'🐪')+
P(215,272,1.6,{robe:'url(#st)',sash:'#fff',hair:'#2b1a0e',arms:'out',skin:'#c98b55'}));},

mar(){return svg(sky('#1864ab','#a5d8ff')+cloud(80,40,.7,'#fff',.8)+
`<defs>${grad('wl','#4dabf7','#0b4f8a')}</defs><path d="M0 60 Q60 50 150 80 L175 300 L0 300Z" fill="url(#wl)"/><path d="M400 60 Q340 50 250 80 L225 300 L400 300Z" fill="url(#wl)"/>
<path d="M0 60 Q60 50 150 80" stroke="#e7f5ff" stroke-width="6" fill="none"/><path d="M400 60 Q340 50 250 80" stroke="#e7f5ff" stroke-width="6" fill="none"/>
${emo(60,150,22,'🐟')}${emo(110,210,18,'🐠')}${emo(340,140,22,'🐟')}${emo(300,230,18,'🐡')}
<path d="M150 80 L250 80 L225 300 L175 300Z" fill="#e3c08d"/><path d="M190 80 L210 80 L206 300 L194 300Z" fill="#d4a86a" opacity=".6"/>`+
[[180,120,.35,'#f08c00'],[215,128,.35,'#2b8a3e'],[195,150,.42,'#862e9c'],[170,175,.48,'#1971c2'],[228,180,.48,'#e8590c']].map(([x,y,s,c])=>P(x,y,s,{robe:c,sash:'#fff',face:false})).join('')+
P(200,282,1.35,{robe:'#a0522d',sash:'#ffd43b',beard:true,hair:'#868e96',arms:'staff',skin:'#c98b55'})+`<line x1="226" y1="182" x2="232" y2="282" stroke="#5c3a1a" stroke-width="5" stroke-linecap="round" transform="rotate(-8 226 182)"/>`);},

davi(){return svg(sky('#74c0fc','#e3fafc')+cloud(90,50,.8)+cloud(300,70,.6)+
`<path d="M0 170 Q100 130 200 165 T400 150 L400 300 L0 300Z" fill="#8ce99a"/><path d="M0 220 Q150 195 260 225 T400 215 L400 300 L0 300Z" fill="#51cf66"/><path d="M0 270 Q120 250 230 268 T400 262 L400 300 L0 300Z" fill="#4dabf7"/>
<g fill="#adb5bd">${[60,80,100,120,140].map((x,i)=>`<ellipse cx="${x}" cy="${276+(i%2)*4}" rx="6" ry="4"/>`).join('')}</g>`+emo(40,215,24,'🐑')+emo(75,228,20,'🐑')+
P(300,255,2.2,{robe:'#868e96',sash:'#b08900',hair:'#212529',beard:true,arms:'out',skin:'#b07040'})+
`<path d="M279 109 Q300 85 321 109 L321 116 L279 116Z" fill="#c9a227"/><line x1="355" y1="40" x2="352" y2="255" stroke="#5c3a1a" stroke-width="5"/><polygon points="355,30 349,48 361,48" fill="#adb5bd"/><circle cx="250" cy="190" r="22" fill="#c9a227" stroke="#8a6d00" stroke-width="3"/>`+
P(120,240,.95,{robe:'#1c7ed6',sash:'#fff',hair:'#7a4b1e',arms:'sling'})+`<path d="M139 168 Q128 150 150 150" stroke="#5c3a1a" stroke-width="2" fill="none"/><circle cx="152" cy="150" r="4" fill="#868e96"/>`);},

daniel(){return svg(`<defs><radialGradient id="cv" cx=".5" cy=".1" r=".9"><stop offset="0" stop-color="#8d6e63"/><stop offset="1" stop-color="#2d1b14"/></radialGradient></defs><rect width="400" height="300" fill="url(#cv)"/>
<ellipse cx="200" cy="0" rx="60" ry="22" fill="#90caf9"/><polygon points="150,0 250,0 330,300 70,300" fill="#fff59d" opacity=".25"/>
<path d="M0 240 Q200 220 400 240 L400 300 L0 300Z" fill="#4e342e"/>`+P(200,262,1.3,{robe:'#5f3dc4',sash:'#ffd43b',hair:'#2b1a0e',beard:true,arms:'pray',kneel:true,skin:'#b07040'})+
P(200,120,1,ANGEL)+emo(70,235,64,'🦁')+emo(335,240,58,'🦁')+emo(120,270,40,'🦁'));},

jonas(){return svg(sky('#ff8787','#ffe8cc')+sun(320,120,30,'#fff3bf')+
`<g fill="#495057" opacity=".55">${[[300,150,20,40],[325,140,18,50],[348,155,24,35],[278,160,16,30],[370,150,14,40]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`+
waves(185,'#1c7ed6',6,40)+`<path d="M230 300 Q280 210 400 215 L400 300Z" fill="#ffe066"/>`+
`<g transform="translate(110,215)"><path d="M-90 0 Q-60 -55 20 -45 Q70 -40 95 -10 L80 5 L95 18 Q60 45 0 40 Q-60 38 -90 0Z" fill="#364fc7"/><path d="M-90 0 L-125 -30 L-118 0 L-128 28Z" fill="#364fc7"/><path d="M-60 20 Q0 40 70 15" stroke="#91a7ff" stroke-width="10" fill="none" opacity=".7"/><circle cx="55" cy="-22" r="6" fill="#fff"/><circle cx="57" cy="-22" r="3" fill="#000"/></g>`+
P(290,232,1.1,{robe:'#e67700',sash:'#fff',hair:'#3b2314',beard:true,arms:'up'})+waves(262,'#339af0',5,50));},

natal(){return svg(sky('#0b1546','#364fc7')+stars(60,3,0,400,0,180)+star5(200,40,22,'#ffe066')+`<polygon points="200,40 120,300 280,300" fill="#fff9db" opacity=".12"/>`+
`<path d="M0 220 Q200 200 400 225 L400 300 L0 300Z" fill="#2b3a67"/>
<path d="M80 130 L200 80 L320 130 L310 140 L200 96 L90 140Z" fill="#8b5a2b"/><rect x="100" y="135" width="10" height="120" fill="#6f4518"/><rect x="290" y="135" width="10" height="120" fill="#6f4518"/>
<path d="M160 230 L240 230 L228 262 L172 262Z" fill="#a0522d"/><path d="M162 232 Q200 215 238 232Z" fill="#ffd43b"/><ellipse cx="200" cy="226" rx="20" ry="9" fill="#fff4e6"/><circle cx="186" cy="222" r="7" fill="#e0a370"/>`+
P(140,262,1.25,{robe:'#ffffff',scarf:'#4dabf7',sash:'#4dabf7',arms:'hold',skin:'#d9a066'})+P(262,262,1.35,{robe:'#8d6e63',sash:'#f1c40f',beard:true,hair:'#3b2314',arms:'staff'})+`<line x1="290" y1="160" x2="295" y2="262" stroke="#5c3a1a" stroke-width="4"/>`+
emo(330,250,30,'🐑')+emo(70,248,30,'🐂')+emo(360,270,22,'🐑'));},

tempestade(){return svg(sky('#212529','#5c6f7e')+cloud(80,40,1.3,'#343a40')+cloud(280,30,1.5,'#2b3035')+`<path d="M300 50 L285 90 L300 90 L280 135" stroke="#ffe066" stroke-width="5" fill="none"/>`+
`<g stroke="#a5d8ff" stroke-width="2" opacity=".5">${Array.from({length:30},(_,i)=>`<line x1="${(i*37)%400}" y1="${(i*53)%200}" x2="${(i*37)%400-8}" y2="${(i*53)%200+18}"/>`).join('')}</g>`+
waves(205,'#0b7285',14,60)+`<path d="M70 210 L330 210 L300 255 L100 255Z" fill="#8b5a2b"/><line x1="200" y1="210" x2="200" y2="90" stroke="#5c3a1a" stroke-width="5"/><path d="M204 95 L260 180 L204 180Z" fill="#e9ecef"/>`+
[[110,210,'#e67700'],[140,210,'#2f9e44'],[270,210,'#7048e8'],[300,210,'#d6336c']].map(([x,y,c])=>P(x,y,.6,{robe:c,beard:true,arms:'up'})).join('')+
P(175,210,1.05,Object.assign({arms:'out'},JESUS))+waves(240,'#1098ad',10,50));},

paes(){return svg(sky('#74c0fc','#ebfbee')+sun(60,50,20)+cloud(300,50,.8)+`<path d="M0 150 Q200 90 400 150 L400 300 L0 300Z" fill="#8ce99a"/><path d="M0 230 Q200 200 400 235 L400 300 L0 300Z" fill="#69db7c"/>`+
(()=>{let s='',r=5;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const sk=['#f1c27d','#e0ac69','#c68642','#8d5524','#ffdbac'];for(let i=0;i<70;i++){const x=rnd()*400,y=130+rnd()*70;s+=`<rect x="${x-4}" y="${y}" width="8" height="8" rx="3" fill="${['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44'][i%5]}"/><circle cx="${x}" cy="${y-2}" r="3.5" fill="${sk[i%5]}"/>`;}return s;})()+
P(200,262,1.4,Object.assign({arms:'out'},JESUS))+P(285,262,.8,{robe:'#f08c00',sash:'#fff',hair:'#3b2314',arms:'hold'})+
`<ellipse cx="285" cy="236" rx="20" ry="8" fill="#a0522d"/>${[275,283,291,279,287].map((x,i)=>`<ellipse cx="${x}" cy="${230-(i>2?5:0)}" rx="6" ry="4" fill="#e9b872"/>`).join('')}
<g fill="#ff922b">${[[120,262],[150,266]].map(([x,y])=>`<path d="M${x} ${y} q12 -8 22 0 q-10 8 -22 0z M${x+22} ${y} l7 -6 l0 12z"/>`).join('')}</g>`+[100,135,165].map(x=>`<path d="M${x-12} 280 L${x+12} 280 L${x+8} 295 L${x-8} 295Z" fill="#a0522d"/>`).join(''));},

prodigo(){return svg(sky('#ff6b6b','#ffd8a8')+`<circle cx="320" cy="170" r="40" fill="#ffe066" opacity=".9"/>`+`<path d="M0 190 Q200 160 400 195 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 240 Q200 220 400 245 L400 300 L0 300Z" fill="#74b816"/>
<path d="M300 300 Q260 240 330 200 Q360 185 390 190" stroke="#e9c46a" stroke-width="26" fill="none" opacity=".8"/>
<rect x="40" y="120" width="90" height="70" fill="#f8f0e3"/><polygon points="30,122 85,80 140,122" fill="#c0392b"/><rect x="75" y="150" width="20" height="40" fill="#8b5a2b"/><rect x="48" y="135" width="16" height="14" fill="#74c0fc"/>`+tree(170,195,1)+emo(360,205,14,'🐖')+emo(380,212,12,'🐖')+
P(240,262,1.45,{robe:'#7048e8',sash:'#ffd43b',hair:'#ced4da',beard:true,arms:'hug'})+P(272,262,1.3,{robe:'#8d7b68',sash:'#5c4a3a',hair:'#3b2314',arms:'hug'}));},

pascoa(){return svg(sky('#ffc078','#fff9db')+`<g opacity=".5">${Array.from({length:10},(_,i)=>{const a=Math.PI+i*Math.PI/9;return `<line x1="250" y1="150" x2="${250+Math.cos(a)*400}" y2="${150+Math.sin(a)*400}" stroke="#fff3bf" stroke-width="10"/>`}).join('')}</g>`+
`<path d="M150 260 Q170 110 260 100 Q370 100 400 200 L400 300 L150 300Z" fill="#adb5bd"/><path d="M220 120 Q300 105 360 160" stroke="#868e96" stroke-width="4" fill="none"/>
<ellipse cx="260" cy="215" rx="38" ry="48" fill="#212529"/><ellipse cx="260" cy="215" rx="30" ry="40" fill="#fff9db" opacity=".55"/>
<path d="M0 250 Q200 230 400 255 L400 300 L0 300Z" fill="#69db7c"/><circle cx="340" cy="232" r="38" fill="#868e96" stroke="#495057" stroke-width="3"/>`+
P(340,200,.95,ANGEL)+P(80,270,1.2,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'out'})+P(130,272,1.15,{robe:'#1c7ed6',scarf:'#d0ebff',sash:'#fff',arms:'pray',skin:'#b07040'})+
`<g>${[20,45,170,190,215].map((x,i)=>`<circle cx="${x}" cy="${285-i%2*6}" r="5" fill="${['#ff6b6b','#ffd43b','#f783ac','#ffa94d','#fff'][i]}"/>`).join('')}</g>`);}
};
const cache={};
return {svg:(k)=>S[k](), uri:(k)=>cache[k]||(cache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(S[k]()))};
})();
