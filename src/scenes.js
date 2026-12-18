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
`<g>${[20,45,170,190,215].map((x,i)=>`<circle cx="${x}" cy="${285-i%2*6}" r="5" fill="${['#ff6b6b','#ffd43b','#f783ac','#ffa94d','#fff'][i]}"/>`).join('')}</g>`);},
eden(){return svg(sky('#8fd3ff','#e6fcf5')+sun(340,50,22)+cloud(80,50,.8)+
`<path d="M0 150 Q200 110 400 150 L400 300 L0 300Z" fill="#8ce99a"/><path d="M-10 300 Q80 230 150 250 T320 220 T420 240" stroke="#4dabf7" stroke-width="26" fill="none"/><path d="M-10 300 Q80 230 150 250 T320 220 T420 240" stroke="#a5d8ff" stroke-width="8" fill="none" opacity=".7"/>`+
tree(40,175,1.1)+tree(360,170,1.2)+tree(300,190,.8)+tree(90,200,.7)+
`<rect x="186" y="110" width="28" height="110" fill="#8d5524" rx="6"/><circle cx="200" cy="95" r="62" fill="#2f9e44"/><circle cx="160" cy="115" r="36" fill="#37b24d"/><circle cx="240" cy="115" r="38" fill="#40c057"/><g fill="#e03131">${[[175,80],[215,70],[240,105],[160,110],[200,125],[225,135]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>`+
emo(245,150,26,'🐍')+emo(60,250,30,'🦁')+emo(120,265,26,'🐑')+emo(330,265,30,'🦌')+emo(280,70,18,'🦋')+emo(120,90,16,'🐦')+
`<g>${[20,150,170,260,385,230].map((x,i)=>`<circle cx="${x}" cy="${285-i%3*6}" r="5" fill="${['#ff6b6b','#ffd43b','#f783ac','#fff','#ffa94d','#d0bfff'][i]}"/>`).join('')}</g>`);},

babel(){const b='#c97b4a',d='#a65f33';return svg(sky('#ffa94d','#ffe8cc')+sun(70,70,26,'#fff3bf')+cloud(300,60,.9,'#fff',.85)+
`<path d="M0 240 Q200 225 400 240 L400 300 L0 300Z" fill="#e9c46a"/>`+
[[90,310,240,200],[115,285,200,160],[140,260,160,122],[165,235,122,90],[185,215,90,58]].map(([x0,x1,yb,yt],i)=>`<rect x="${x0}" y="${yt}" width="${x1-x0}" height="${yb-yt}" fill="${i%2?b:d}"/>${Array.from({length:Math.floor((yb-yt)/12)},(_,k)=>`<line x1="${x0}" y1="${yt+k*12}" x2="${x1}" y2="${yt+k*12}" stroke="#7f4a24" stroke-width="1" opacity=".5"/>`).join('')}`).join('')+
`<rect x="190" y="196" width="20" height="44" fill="#5c3317"/><line x1="215" y1="60" x2="215" y2="95" stroke="#8b5a2b" stroke-width="3"/><line x1="235" y1="60" x2="235" y2="95" stroke="#8b5a2b" stroke-width="3"/><line x1="215" y1="70" x2="235" y2="70" stroke="#8b5a2b" stroke-width="2"/><line x1="215" y1="84" x2="235" y2="84" stroke="#8b5a2b" stroke-width="2"/>`+
cloud(240,95,.6,'#fff',.9)+[[50,262,'#1971c2'],[340,262,'#e8590c'],[365,268,'#2f9e44'],[30,270,'#862e9c']].map(([x,y,c])=>P(x,y,.55,{robe:c,face:true,arms:'hold'})).join('')+
`<g fill="${b}">${[[60,275],[72,275],[66,268],[330,280],[342,280]].map(([x,y])=>`<rect x="${x}" y="${y}" width="11" height="7" stroke="#7f4a24" stroke-width=".8"/>`).join('')}</g>`);},

abraao(){return svg(sky('#0b1546','#2c3e7a')+stars(140,11,0,400,0,230)+star5(330,50,10,'#fff3bf')+star5(80,40,8,'#fff3bf')+
`<path d="M0 230 Q120 205 220 225 T400 215 L400 300 L0 300Z" fill="#1b2a4e"/><path d="M0 260 Q200 245 400 262 L400 300 L0 300Z" fill="#243b6b"/>
<path d="M260 262 L320 190 L380 262Z" fill="#c9a26b"/><path d="M320 190 L335 262 L305 262Z" fill="#8b5a2b"/>`+emo(60,250,30,'🐪')+emo(110,262,20,'🐑')+
P(200,272,1.5,{robe:'#6741d9',sash:'#ffd43b',hair:'#e9ecef',beard:true,arms:'up',skin:'#c98b55'}));},

cesto(){return svg(sky('#74c0fc','#fff4e6')+sun(330,55,22)+`<polygon points="40,150 90,90 140,150" fill="#e9b872"/><polygon points="90,90 140,150 105,150" fill="#c98f45"/>`+palm(370,175,.9)+
`<path d="M0 150 L400 150 L400 300 L0 300Z" fill="#1c7ed6"/>${waves(170,'#339af0',5,40)}<path d="M300 300 Q320 200 400 190 L400 300Z" fill="#e9c46a"/>
<g stroke="#2b8a3e" stroke-width="4" stroke-linecap="round">${[20,34,48,62,250,264,278].map((x,i)=>`<line x1="${x}" y1="300" x2="${x+(i%2?6:-6)}" y2="${200+i%3*14}"/>`).join('')}</g><g fill="#8b5a2b">${[20,48,264].map(x=>`<ellipse cx="${x-4}" cy="208" rx="4" ry="10"/>`).join('')}</g>
<ellipse cx="170" cy="235" rx="52" ry="18" fill="#a0703c"/><path d="M118 232 Q170 210 222 232" fill="#c9a26b"/><g stroke="#7a4a1f" stroke-width="1.5">${[130,145,160,175,190,205].map(x=>`<line x1="${x}" y1="226" x2="${x}" y2="250"/>`).join('')}</g><ellipse cx="170" cy="226" rx="30" ry="9" fill="#fff4e6"/><circle cx="152" cy="222" r="9" fill="#e0a370"/><circle cx="149" cy="221" r="1.2" fill="#222"/><circle cx="155" cy="221" r="1.2" fill="#222"/>`+
P(345,235,1.3,{robe:'#fff',scarf:'#fcc419',sash:'#fcc419',arms:'out',skin:'#b07040'})+P(70,212,.65,{robe:'#e64980',sash:'#fff',long:true,arms:'pray'}));},

mandamentos(){return svg(sky('#343a40','#868e96')+`<path d="M150 40 L170 70 L160 70 L180 105" stroke="#ffe066" stroke-width="4" fill="none"/><path d="M290 30 L275 62 L288 62 L270 95" stroke="#ffe066" stroke-width="4" fill="none"/>`+cloud(120,40,1.4,'#495057')+cloud(260,35,1.5,'#495057')+
`<path d="M20 300 L200 70 L380 300Z" fill="#8d6e63"/><path d="M200 70 L380 300 L240 300Z" fill="#6d4c41"/><ellipse cx="200" cy="75" rx="60" ry="22" fill="#adb5bd" opacity=".85"/><ellipse cx="200" cy="80" rx="30" ry="10" fill="#ffa94d" opacity=".55"/>`+
P(200,170,1.05,{robe:'#a0522d',sash:'#ffd43b',beard:true,hair:'#e9ecef',arms:'up',skin:'#c98b55'})+
`<g transform="translate(200 82)"><path d="M-24 0 L-24 -16 Q-24 -24 -14 -24 Q-4 -24 -4 -16 L-4 0Z" fill="#ced4da" stroke="#868e96"/><path d="M4 0 L4 -16 Q4 -24 14 -24 Q24 -24 24 -16 L24 0Z" fill="#ced4da" stroke="#868e96"/><g stroke="#868e96" stroke-width="1">${[-16,-11,-6].map(y=>`<line x1="-20" y1="${y}" x2="-8" y2="${y}"/><line x1="8" y1="${y}" x2="20" y2="${y}"/>`).join('')}</g></g>`+
[[60,290,'#e8590c'],[90,295,'#1971c2'],[320,292,'#2f9e44'],[350,296,'#9c36b5'],[300,300,'#f08c00']].map(([x,y,c])=>P(x,y,.5,{robe:c,face:false})).join(''));},

jerico(){return svg(sky('#74c0fc','#fff3bf')+sun(330,50,22)+`<path d="M0 230 L400 230 L400 300 L0 300Z" fill="#e9c46a"/>`+
`<rect x="80" y="110" width="240" height="120" fill="#d4a373"/>${Array.from({length:12},(_,i)=>`<rect x="${80+i*20}" y="98" width="12" height="14" fill="#d4a373"/>`).join('')}<g stroke="#a67c52" stroke-width="1.2">${Array.from({length:9},(_,k)=>`<line x1="80" y1="${122+k*12}" x2="320" y2="${122+k*12}"/>`).join('')}</g>
<path d="M150 110 L170 160 L155 190 L180 230" stroke="#5c3a1a" stroke-width="3" fill="none"/><path d="M260 112 L245 150 L262 180 L250 230" stroke="#5c3a1a" stroke-width="3" fill="none"/><rect x="185" y="170" width="30" height="60" fill="#8b5a2b"/>
<g fill="#d4a373" stroke="#a67c52">${[[120,70,-20],[290,60,25],[200,50,10],[240,85,-30]].map(([x,y,r])=>`<rect x="${x}" y="${y}" width="16" height="10" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`+
[[60,285],[130,290],[270,290],[340,285]].map(([x,y],i)=>P(x,y,.75,{robe:['#fff','#f1f3f5','#fff','#f8f9fa'][i],sash:'#4dabf7',beard:true,arms:'out'})+`<path d="M${x+18} ${y-39} l22 -8 l0 10z" fill="#f59f00"/>`).join('')+emo(200,270,26,'📣'));},

rute(){return svg(sky('#74c0fc','#fff9db')+sun(70,55,24)+`<path d="M0 150 Q200 130 400 150 L400 300 L0 300Z" fill="#f4d35e"/>`+
`<g stroke="#c9a227" stroke-width="2">${Array.from({length:70},(_,i)=>{const x=(i*29)%400,y=170+(i*37)%120;return `<line x1="${x}" y1="${y+18}" x2="${x+2}" y2="${y}"/><ellipse cx="${x+2}" cy="${y-2}" rx="2.5" ry="6" fill="#e0b400" stroke="none"/>`}).join('')}</g>`+
P(300,150,.6,{robe:'#2b8a3e',sash:'#fff',beard:true,arms:'down'})+
P(150,272,1.4,{robe:'#e8590c',scarf:'#fff3bf',sash:'#fff3bf',arms:'hold',skin:'#c98b55'})+`<g transform="translate(150 230)"><g stroke="#c9a227" stroke-width="2">${[-8,-4,0,4,8].map(d=>`<line x1="0" y1="10" x2="${d}" y2="-14"/>`).join('')}</g><g fill="#e0b400">${[-8,-4,0,4,8].map(d=>`<ellipse cx="${d}" cy="-16" rx="2.5" ry="6"/>`).join('')}</g></g>`+
P(240,272,1.3,{robe:'#5f3dc4',scarf:'#dee2e6',sash:'#fff',arms:'pray'}));},

samuel(){return svg(`<defs><radialGradient id="lg" cx=".7" cy=".35" r=".6"><stop offset="0" stop-color="#ffe8a3"/><stop offset=".4" stop-color="#5c4b8a"/><stop offset="1" stop-color="#1b1640"/></radialGradient></defs><rect width="400" height="300" fill="url(#lg)"/>
<rect x="40" y="40" width="70" height="90" rx="35" fill="#0b1546"/>${stars(14,5,48,102,50,120)}<circle cx="90" cy="70" r="9" fill="#fff6c9"/>
<rect x="0" y="240" width="400" height="60" fill="#3b2c5e"/><rect x="270" y="150" width="8" height="90" fill="#c9a227"/><rect x="250" y="236" width="48" height="8" rx="3" fill="#c9a227"/><path d="M262 150 Q274 125 286 150Z" fill="#ffd43b"/><path d="M267 148 Q274 132 281 148Z" fill="#fff3bf"/>
<rect x="70" y="215" width="150" height="26" rx="8" fill="#8b5a2b"/><rect x="74" y="200" width="142" height="18" rx="8" fill="#e7f5ff"/><ellipse cx="96" cy="200" rx="18" ry="8" fill="#fff"/>`+
P(120,222,.9,{robe:'#4dabf7',sash:'#fff',hair:'#5a3a22',arms:'up'})+P(350,262,1.15,{robe:'#adb5bd',sash:'#5f3dc4',hair:'#f1f3f5',beard:true,arms:'hold'})+emo(150,150,26,'💬'));},

elias(){const raven=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="14" ry="8" fill="#212529"/><path d="M-4 -4 Q-20 -24 -28 -6 Q-14 -8 -4 2Z" fill="#343a40"/><path d="M4 -4 Q18 -26 28 -8 Q14 -8 4 2Z" fill="#343a40"/><circle cx="13" cy="-4" r="6" fill="#212529"/><path d="M18 -4 L26 -2 L18 0Z" fill="#f59f00"/><circle cx="14" cy="-5" r="1.4" fill="#fff"/><ellipse cx="22" cy="4" rx="7" ry="4" fill="#e9b872"/></g>`;return svg(sky('#ffd8a8','#fff4e6')+sun(330,50,22,'#ffe066')+
`<path d="M0 120 L120 110 L170 300 L0 300Z" fill="#a1887f"/><path d="M400 110 L280 100 L240 300 L400 300Z" fill="#8d6e63"/><path d="M170 300 Q200 220 230 300Z" fill="#4dabf7"/><path d="M150 300 Q200 180 250 300" stroke="#74c0fc" stroke-width="10" fill="none" opacity=".6"/>
<g fill="#795548">${[[40,200,22],[90,240,16],[330,220,20],[360,260,14]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}"/>`).join('')}</g>`+
P(110,262,1.3,{robe:'#795548',sash:'#ffd43b',hair:'#495057',beard:true,arms:'out',kneel:true,skin:'#c98b55'})+raven(200,80,1.2)+raven(280,130,.9));},

ester(){return svg(`<rect width="400" height="300" fill="#f3d9fa"/><rect y="230" width="400" height="70" fill="#c5a3e0"/>${[30,110,290,370].map(x=>`<rect x="${x-12}" y="20" width="24" height="210" fill="#fff4e6"/><rect x="${x-18}" y="14" width="36" height="12" fill="#e9c46a"/><rect x="${x-18}" y="226" width="36" height="10" fill="#e9c46a"/>`).join('')}
<path d="M0 0 Q60 60 0 150Z" fill="#7048e8"/><path d="M400 0 Q340 60 400 150Z" fill="#7048e8"/><rect x="250" y="120" width="100" height="110" rx="10" fill="#c9a227"/><rect x="260" y="130" width="80" height="60" rx="8" fill="#e03131"/>`+
P(300,225,1.2,{robe:'#1971c2',sash:'#ffd43b',beard:true,hair:'#212529',arms:'out',skin:'#c98b55'})+`<path d="M286 140 L290 128 L296 136 L300 124 L304 136 L310 128 L314 140Z" fill="#fcc419"/><line x1="328" y1="164" x2="210" y2="150" stroke="#fcc419" stroke-width="4" stroke-linecap="round"/><circle cx="208" cy="150" r="6" fill="#fcc419"/>`+
P(170,262,1.45,{robe:'#9c36b5',scarf:'#e599f7',sash:'#fcc419',arms:'out',skin:'#d9a066'})+`<path d="M160 162 L163 152 L168 158 L170 148 L172 158 L177 152 L180 162Z" fill="#fcc419"/>`);},

pesca(){return svg(sky('#ff8787','#ffe3e3')+sun(70,120,30,'#fff3bf')+waves(150,'#1971c2',5,40)+
`<path d="M40 190 L190 190 L172 222 L58 222Z" fill="#8b5a2b"/><path d="M220 196 L370 196 L352 228 L238 228Z" fill="#a0703c"/>`+
P(90,190,1.05,Object.assign({arms:'out'},JESUS))+P(150,190,.95,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'pray',kneel:true})+
P(270,196,.7,{robe:'#e8590c',beard:true,arms:'up'})+P(320,196,.7,{robe:'#2f9e44',beard:true,arms:'up'})+waves(240,'#339af0',6,50)+`<path d="M120 222 Q160 270 230 228" fill="rgba(255,255,255,.25)" stroke="#e9ecef" stroke-width="1.5"/><g stroke="#e9ecef" stroke-width="1" opacity=".8">${[130,150,170,190,210].map(x=>`<line x1="${x}" y1="224" x2="${x+4}" y2="${262-Math.abs(x-170)*.4}"/>`).join('')}</g>`+
[[140,248],[165,256],[190,250],[155,240],[180,240],[205,238]].map(([x,y])=>emo(x,y,16,'🐟')).join(''));},

samaritano(){return svg(sky('#74c0fc','#fff9db')+sun(330,50,22)+`<path d="M0 160 Q120 120 250 150 T400 140 L400 300 L0 300Z" fill="#c0eb75"/><path d="M0 260 Q200 200 400 230 L400 300 L0 300Z" fill="#94d82d"/>
<path d="M-20 300 Q150 220 260 200 T420 170" stroke="#e9c46a" stroke-width="40" fill="none"/>
<rect x="300" y="100" width="70" height="50" fill="#fff4e6"/><polygon points="292,102 335,74 378,102" fill="#c0392b"/><rect x="325" y="122" width="16" height="28" fill="#8b5a2b"/>`+emo(250,232,44,'🐴')+
`<g transform="rotate(-80 120 250)">${P(120,250,1.1,{robe:'#adb5bd',sash:'#868e96',beard:true,face:true,arms:'down'})}</g><rect x="58" y="226" width="14" height="5" rx="2" fill="#fff" transform="rotate(-10 65 228)"/>`+
P(170,262,1.25,{robe:'#e67700',sash:'#fff',beard:true,hair:'#3b2314',arms:'hold',kneel:true,skin:'#b07040'})+P(40,170,.45,{robe:'#fff',face:false})+P(70,165,.45,{robe:'#868e96',face:false}));},

zaqueu(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<path d="M0 230 Q200 215 400 232 L400 300 L0 300Z" fill="#e9c46a"/>`+
`<path d="M250 300 L262 140 Q240 120 210 125 M262 150 Q290 110 330 120 M262 180 Q230 170 205 180" stroke="#8d5524" stroke-width="14" fill="none" stroke-linecap="round"/><circle cx="265" cy="95" r="70" fill="#2f9e44"/><circle cx="205" cy="125" r="38" fill="#37b24d"/><circle cx="330" cy="115" r="40" fill="#40c057"/><circle cx="290" cy="60" r="40" fill="#51cf66"/>`+
P(225,152,.85,{robe:'#5f3dc4',sash:'#fcc419',beard:true,hair:'#3b2314',arms:'out'})+
P(130,280,1.35,Object.assign({arms:'up'},JESUS))+
(()=>{let s='';const sk=['#f1c27d','#e0ac69','#c68642','#8d5524'];for(let i=0;i<14;i++){const x=10+i*28+(i%2)*6,y=262+(i%3)*8;if(x>95&&x<165)continue;s+=`<rect x="${x-7}" y="${y}" width="14" height="22" rx="5" fill="${['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44'][i%5]}"/><circle cx="${x}" cy="${y-4}" r="6" fill="${sk[i%4]}"/>`;}return s;})());}
,
jaco(){return svg(sky('#0b1546','#3b5bdb')+stars(90,21,0,400,0,200)+`<polygon points="200,0 120,300 280,300" fill="#fff9db" opacity=".12"/>`+
`<g stroke="#e9c46a" stroke-width="5"><line x1="170" y1="250" x2="215" y2="0"/><line x1="225" y1="250" x2="265" y2="0"/></g><g stroke="#e9c46a" stroke-width="4">${Array.from({length:11},(_,i)=>{const y=240-i*23;const t=(250-y)/250;return `<line x1="${170+45*t}" y1="${y}" x2="${225+40*t}" y2="${y}"/>`}).join('')}</g>`+
P(225,120,.6,ANGEL)+P(250,60,.45,ANGEL)+`<path d="M0 250 Q200 230 400 255 L400 300 L0 300Z" fill="#2b3a67"/><ellipse cx="80" cy="262" rx="22" ry="10" fill="#868e96"/>`+
`<g transform="rotate(-88 110 262)">${P(110,262,1,{robe:'#8d6e63',sash:'#f1c40f',beard:true,hair:'#3b2314'})}</g>`+emo(340,250,18,'💤'));},

sarca(){return svg(sky('#ffd8a8','#fff4e6')+sun(330,50,22)+`<path d="M0 200 Q100 120 220 180 T400 170 L400 300 L0 300Z" fill="#e9c46a"/><path d="M180 300 L260 140 L360 300Z" fill="#c9a26b" opacity=".7"/>`+
`<g transform="translate(260 230)"><path d="M-40 10 Q-30 -30 0 -20 Q30 -40 40 10Z" fill="#5c940d"/><path d="M-30 0 Q-25 -60 -5 -40 Q0 -80 15 -45 Q35 -65 30 0Z" fill="#ff922b"/><path d="M-18 0 Q-12 -40 0 -28 Q10 -55 18 0Z" fill="#ffd43b"/></g>`+
P(110,272,1.35,{robe:'#a0522d',sash:'#ffd43b',beard:true,hair:'#3b2314',arms:'out',skin:'#c98b55'})+`<line x1="88" y1="240" x2="80" y2="275" stroke="#5c3a1a" stroke-width="4"/>`+emo(50,270,26,'🐑')+emo(30,255,20,'🐑')+`<g fill="#8b5a2b"><ellipse cx="150" cy="282" rx="8" ry="4"/><ellipse cx="165" cy="284" rx="8" ry="4"/></g>`);},

mana(){return svg(sky('#a5d8ff','#fff9db')+sun(330,45,20)+`<path d="M0 190 Q200 170 400 192 L400 300 L0 300Z" fill="#f4d58d"/>`+
`<g fill="#fff">${Array.from({length:120},(_,i)=>`<circle cx="${(i*37)%400}" cy="${(i*53)%300}" r="${1.5+(i%3)}" opacity="${i%2?.9:.6}"/>`).join('')}</g><path d="M300 190 L330 150 L360 190Z" fill="#c9a26b"/><path d="M350 195 L375 160 L400 195Z" fill="#a0703c"/>`+
P(120,272,1.25,{robe:'#1971c2',sash:'#fff',beard:true,arms:'hold'})+`<ellipse cx="120" cy="238" rx="18" ry="7" fill="#a0522d"/><g fill="#fff">${[112,120,128,116,124].map((x,i)=>`<circle cx="${x}" cy="${233-(i>2?3:0)}" r="3"/>`).join('')}</g>`+
P(210,275,.9,{robe:'#e64980',sash:'#fff',long:true,arms:'up'})+P(260,280,1.1,{robe:'#2f9e44',scarf:'#d3f9d8',sash:'#fff',arms:'out'}));},

balaao(){return svg(sky('#ffc078','#fff4e6')+sun(70,55,22,'#fff3bf')+`<path d="M0 220 L400 210 L400 300 L0 300Z" fill="#e9c46a"/><path d="M0 120 L60 220 L0 220Z" fill="#a1887f"/><path d="M400 110 L340 215 L400 215Z" fill="#8d6e63"/>`+
`<polygon points="260,40 360,300 160,300" fill="#fff9db" opacity=".35"/>`+P(270,250,1.3,Object.assign({arms:'out'},ANGEL))+emo(140,236,70,'🐴')+P(130,192,.85,{robe:'#7048e8',sash:'#ffd43b',beard:true,hair:'#495057',arms:'out'})+
`<g transform="translate(176 165)"><rect x="0" y="0" width="64" height="30" rx="10" fill="#fff"/><path d="M8 30 L4 40 L18 30Z" fill="#fff"/><text x="32" y="20" text-anchor="middle" font-size="16" font-weight="700" fill="#495057">?!</text></g>`);},

gideao(){return svg(sky('#0b1546','#1e2a5a')+stars(60,31,0,400,0,150)+`<circle cx="330" cy="50" r="18" fill="#fff6c9"/><path d="M0 220 Q200 190 400 220 L400 300 L0 300Z" fill="#1b2a4e"/>`+
`<g>${[[200,140],[240,150],[280,140],[160,150],[320,150]].map(([x,y])=>`<path d="M${x-14} ${y+8} L${x} ${y-12} L${x+14} ${y+8}Z" fill="#3b2c5e"/>`).join('')}</g>`+
[[50,260],[110,268],[170,262],[230,270],[290,262],[350,268]].map(([x,y],i)=>P(x,y,.85,{robe:['#c92a2a','#1971c2','#2b8a3e','#e67700','#7048e8','#0c8599'][i],beard:true,arms:'up'})+`<path d="M${x-16} ${y-74} q-4 -14 2 -20 q2 8 6 4 q-2 10 -8 16z" fill="#ffa94d"/><path d="M${x+14} ${y-75} l14 -6 l0 10z" fill="#f59f00"/>`).join('')+
`<g fill="#c9a26b">${[80,200,320].map(x=>`<path d="M${x} 290 l8 -10 l6 6 l-4 8z"/><path d="M${x+14} 292 l6 -8 l6 5z"/>`).join('')}</g>`);},

ungido(){return svg(sky('#74c0fc','#fff9db')+sun(330,45,20)+`<path d="M0 200 Q200 170 400 205 L400 300 L0 300Z" fill="#94d82d"/>`+tree(40,215,1)+`<rect x="300" y="130" width="80" height="70" fill="#f8f0e3"/><polygon points="292,132 340,100 388,132" fill="#c0392b"/><rect x="332" y="160" width="16" height="40" fill="#8b5a2b"/>`+
[[250,250],[280,252],[310,250],[340,254]].map(([x,y],i)=>P(x,y,.7+i*.03,{robe:['#495057','#5f3dc4','#1864ab','#2b8a3e'][i],beard:true,arms:'down'})).join('')+
P(170,270,1.2,{robe:'#1c7ed6',sash:'#fff',hair:'#a0522d',arms:'pray'})+P(110,272,1.35,{robe:'#f1f3f5',sash:'#5f3dc4',beard:true,hair:'#e9ecef',arms:'up'})+`<path d="M130 172 q14 -6 22 4 l-6 8 q-10 -4 -16 -2z" fill="#c9a227"/><g fill="#ffd43b">${[0,1,2].map(i=>`<ellipse cx="${166}" cy="${186+i*6}" rx="2" ry="3"/>`).join('')}</g>`+emo(40,272,24,'🐑')+emo(70,280,20,'🐑'));},

salomao(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#e9c46a"/>${[40,120,280,360].map(x=>`<rect x="${x-12}" y="30" width="24" height="200" fill="#f1e3c6"/><rect x="${x-18}" y="24" width="36" height="10" fill="#c9a227"/>`).join('')}<polygon points="0,30 200,0 400,30" fill="#c9a227"/>
<rect x="150" y="110" width="100" height="120" rx="12" fill="#c9a227"/><rect x="160" y="120" width="80" height="70" rx="10" fill="#5f3dc4"/>`+
P(200,225,1.35,{robe:'#7048e8',sash:'#ffd43b',beard:true,hair:'#3b2314',arms:'pray',skin:'#c98b55'})+`<path d="M184 127 L188 115 L194 123 L200 111 L206 123 L212 115 L216 127Z" fill="#fcc419"/><g fill="#ffe066" opacity=".8">${[[150,90],[250,90],[200,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`+emo(90,250,26,'📜')+emo(320,250,26,'🦁'));},

carro(){return svg(sky('#ff922b','#ffe8cc')+`<path d="M0 230 Q200 210 400 230 L400 300 L0 300Z" fill="#c9a26b"/><path d="M60 300 Q200 240 340 300" fill="#4dabf7"/>`+
`<g transform="translate(230 90)"><path d="M-60 20 Q-40 -40 30 -30 Q80 -20 70 30Z" fill="#fff3bf" opacity=".5"/><path d="M-50 20 L30 20 L40 0 L-40 0Z" fill="#ff6b6b"/><circle cx="-30" cy="24" r="12" fill="#ffd43b" stroke="#ff922b" stroke-width="4"/><circle cx="20" cy="24" r="12" fill="#ffd43b" stroke="#ff922b" stroke-width="4"/>${[-90,-70].map(x=>`<path d="M${x} 10 q10 -30 30 -20 l10 20 q-20 10 -40 0z" fill="#ff922b"/><path d="M${x+5} 8 q8 -20 22 -14" stroke="#ffd43b" stroke-width="4" fill="none"/>`).join('')}<path d="M-50 0 q10 -40 30 -20 q10 -30 30 -5 q20 -25 30 5" fill="#ffa94d" opacity=".8"/></g>`+
`<path d="M150 200 q30 -40 80 -90" stroke="#fff" stroke-width="10" fill="none" opacity=".6" stroke-dasharray="8 10"/>`+P(110,262,1.3,{robe:'#5c940d',sash:'#ffd43b',beard:true,hair:'#3b2314',arms:'up'})+`<path d="M180 150 q10 20 -6 40 l12 6 q12 -24 4 -48z" fill="#8d6e63"/>`);},

naama(){return svg(sky('#74c0fc','#e7f5ff')+sun(330,45,20)+`<path d="M0 170 Q200 150 400 170 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 210 Q200 180 400 215 L400 300 L0 300Z" fill="#1c7ed6"/>${waves(225,'#339af0',5,40)}`+
`<g fill="#fff" opacity=".9">${[[170,200],[200,190],[230,200]].map(([x,y])=>`<path d="M${x} ${y} l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z"/>`).join('')}</g>`+
`<circle cx="200" cy="225" r="12" fill="#e0ac69"/><path d="M188 240 Q200 230 212 240 L214 262 L186 262Z" fill="#e0ac69"/><circle cx="196" cy="223" r="1.5" fill="#222"/><circle cx="204" cy="223" r="1.5" fill="#222"/><path d="M196 229 Q200 232 204 229" stroke="#7a3e1d" fill="none"/>`+waves(240,'#4dabf7',6,50)+
P(330,180,1,{robe:'#c92a2a',sash:'#ffd43b',beard:true,hair:'#212529',arms:'down'})+P(60,182,.7,{robe:'#e64980',sash:'#fff',long:true,arms:'pray'})+emo(370,160,22,'🐎'));},

fornalha(){return svg(`<rect width="400" height="300" fill="#4a1c0f"/><rect x="40" y="40" width="320" height="230" rx="20" fill="#862e09"/><rect x="70" y="70" width="260" height="200" rx="14" fill="#ff6b00"/>`+
`<g>${Array.from({length:14},(_,i)=>{const x=80+i*18;return `<path d="M${x} 270 q8 -60 2 -100 q14 30 14 100z" fill="${i%2?'#ffd43b':'#ff922b'}" opacity=".9"/>`}).join('')}</g>`+
[[130,262],[180,262],[230,262]].map(([x,y],i)=>P(x,y,1.05,{robe:['#1c7ed6','#2f9e44','#9c36b5'][i],sash:'#fff',hair:'#212529',arms:i===1?'up':'pray'})).join('')+P(285,262,1.2,Object.assign({arms:'out'},ANGEL))+
`<g fill="#ffe066" opacity=".8">${Array.from({length:20},(_,i)=>`<circle cx="${70+(i*53)%260}" cy="${70+(i*37)%120}" r="2"/>`).join('')}</g>`);},

magos(){return svg(sky('#0b1546','#364fc7')+stars(70,41,0,400,0,180)+star5(300,45,20,'#ffe066')+`<polygon points="300,45 230,300 370,300" fill="#fff9db" opacity=".1"/><path d="M0 220 Q120 190 240 215 T400 205 L400 300 L0 300Z" fill="#c9a26b" opacity=".75"/><path d="M0 255 Q200 235 400 258 L400 300 L0 300Z" fill="#a0703c"/>`+
emo(70,240,46,'🐪')+[[140,270,'#c92a2a'],[200,272,'#2f9e44'],[260,270,'#7048e8']].map(([x,y,c],i)=>P(x,y,1.1,{robe:c,sash:'#fcc419',beard:true,hair:['#212529','#e9ecef','#5a3a22'][i],arms:'hold',skin:['#c68642','#e0ac69','#8d5524'][i]})+`<rect x="${x-7}" y="${y-44}" width="14" height="10" rx="2" fill="#fcc419"/>`).join('')+
`<g>${[140,200,260].map(x=>`<path d="M${x-9} 202 L${x} 192 L${x+9} 202Z" fill="#fcc419"/>`).join('')}</g>`);},

templo12(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="235" width="400" height="65" fill="#e9c46a"/>${[30,370].map(x=>`<rect x="${x-14}" y="30" width="28" height="205" fill="#f1e3c6"/><rect x="${x-20}" y="24" width="40" height="10" fill="#c9a227"/>`).join('')}<polygon points="0,30 200,4 400,30" fill="#d4a373"/>`+
[[90,262,'#495057'],[140,262,'#1864ab'],[270,262,'#5f3dc4'],[320,262,'#2b8a3e']].map(([x,y,c])=>P(x,y,1.1,{robe:c,sash:'#fff',beard:true,hair:'#e9ecef',arms:'down'})).join('')+
P(205,262,.85,{robe:'#fff',sash:'#c0392b',hair:'#5a3a22',arms:'out',skin:'#c68a56'})+`<rect x="180" y="250" width="50" height="8" rx="3" fill="#a0703c"/><g transform="translate(110 190)"><rect x="0" y="0" width="22" height="16" rx="3" fill="#fff9db" stroke="#c9a227"/></g>`+emo(205,140,24,'❓')+emo(140,150,18,'💬'));},

batismo(){return svg(sky('#a5d8ff','#e7f5ff')+`<polygon points="200,0 150,170 250,170" fill="#fff9db" opacity=".6"/>`+cloud(120,40,1)+cloud(290,45,1)+emo(200,85,40,'🕊️')+
`<path d="M0 180 Q200 150 400 180 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#1c7ed6"/>${waves(235,'#339af0',5,40)}`+
P(170,250,1.2,Object.assign({arms:'pray'},JESUS))+P(245,252,1.2,{robe:'#8d6e63',sash:'#5c3a1a',beard:true,hair:'#3b2314',arms:'out',skin:'#b07040'})+waves(255,'#4dabf7',6,50)+P(60,180,.6,{robe:'#e8590c',face:false})+P(340,182,.6,{robe:'#1971c2',face:false}));},

cana(){return svg(`<rect width="400" height="300" fill="#ffe8cc"/><rect y="230" width="400" height="70" fill="#d4a373"/><g fill="#ffd43b">${Array.from({length:9},(_,i)=>`<circle cx="${20+i*45}" cy="${30+(i%2)*10}" r="6"/>`).join('')}</g><path d="M0 30 Q100 50 200 30 T400 30" stroke="#f783ac" stroke-width="4" fill="none"/>`+
[60,110,160,240,290,340].map((x,i)=>`<path d="M${x-18} 270 Q${x-22} 220 ${x-12} 205 L${x+12} 205 Q${x+22} 220 ${x+18} 270Z" fill="#adb5bd" stroke="#868e96" stroke-width="2"/><ellipse cx="${x}" cy="206" rx="13" ry="4" fill="${i<3?'#4dabf7':'#9c1c4c'}"/>`).join('')+
P(200,200,1.1,Object.assign({arms:'out'},JESUS))+P(110,190,.8,{robe:'#4dabf7',scarf:'#d0ebff',sash:'#fff',arms:'pray'})+P(300,190,.8,{robe:'#e8590c',sash:'#fff',beard:true,arms:'hold'}));},

aguas(){return svg(sky('#1b2a4e','#495057')+cloud(80,40,1.2,'#343a40')+cloud(300,30,1.3,'#2b3035')+`<circle cx="330" cy="70" r="14" fill="#fff6c9" opacity=".7"/>`+
waves(170,'#0b7285',10,60)+`<path d="M230 175 L370 175 L350 205 L250 205Z" fill="#8b5a2b"/>`+[[260,175,'#e67700'],[300,175,'#7048e8'],[335,175,'#2f9e44']].map(([x,y,c])=>P(x,y,.55,{robe:c,beard:true,arms:'up'})).join('')+
P(110,215,1.2,Object.assign({arms:'out'},JESUS))+P(170,232,1,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'up'})+waves(225,'#1098ad',8,50));},

criancas(){return svg(sky('#74c0fc','#ebfbee')+sun(60,45,20)+`<path d="M0 180 Q200 150 400 185 L400 300 L0 300Z" fill="#8ce99a"/>`+tree(350,200,1.2)+tree(40,195,.9)+
P(200,270,1.45,Object.assign({arms:'hug'},JESUS))+[[140,272,'#f783ac','long'],[255,272,'#ffd43b',''],[110,276,'#4dabf7',''],[290,278,'#69db7c','long'],[175,280,'#ff922b','']].map(([x,y,c,l])=>P(x,y,.6,{robe:c,sash:'#fff',long:!!l,arms:'up',skin:['#f1c27d','#8d5524','#e0ac69','#c68642','#ffdbac'][Math.floor(x)%5]})).join('')+
`<g fill="#ff8fab">${[[120,140],[280,130],[200,95]].map(([x,y])=>`<path d="M${x} ${y} c-6 -8 -16 0 0 10 c16 -10 6 -18 0 -10z"/>`).join('')}</g>`);},

bartimeu(){return svg(sky('#ffd8a8','#fff4e6')+sun(330,45,22)+`<path d="M0 200 Q200 180 400 200 L400 300 L0 300Z" fill="#e9c46a"/><path d="M-10 300 Q180 220 420 230" stroke="#d4a373" stroke-width="44" fill="none"/>`+
`<g fill="#d4a373" opacity=".6">${[[300,150,40,50],[340,140,30,60],[270,160,26,40]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`+
P(250,250,1.25,Object.assign({arms:'out'},JESUS))+P(140,262,1.2,{robe:'#868e96',sash:'#495057',beard:true,hair:'#495057',arms:'up',kneel:true})+`<path d="M60 275 q20 -14 50 -4 l-6 10 q-22 -6 -44 2z" fill="#a0522d"/>`+
`<g fill="#ffe066">${[[140,165],[125,175],[155,175]].map(([x,y])=>`<path d="M${x} ${y} l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z"/>`).join('')}</g>`+P(330,240,.7,{robe:'#1971c2',face:false})+P(360,244,.7,{robe:'#e8590c',face:false}));},

ovelha(){return svg(sky('#74c0fc','#ebfbee')+sun(330,45,20)+`<path d="M0 140 L80 70 L170 150 L260 80 L400 150 L400 300 L0 300Z" fill="#a9e34b"/><path d="M0 200 Q200 170 400 205 L400 300 L0 300Z" fill="#74b816"/>`+
`<g>${Array.from({length:12},(_,i)=>emo(250+(i%4)*36,232+Math.floor(i/4)*20,22,'🐑')).join('')}</g>`+
P(130,272,1.45,{robe:'#e67700',sash:'#fff',beard:true,hair:'#3b2314',arms:'up',skin:'#c98b55'})+emo(130,148,34,'🐑')+`<line x1="88" y1="180" x2="80" y2="272" stroke="#5c3a1a" stroke-width="5"/><path d="M80 180 q-2 -18 12 -16" stroke="#5c3a1a" stroke-width="5" fill="none"/>`);},

lazaro(){return svg(sky('#ffd8a8','#fff9db')+`<path d="M180 270 Q190 110 290 100 Q400 100 400 200 L400 300 L180 300Z" fill="#adb5bd"/><ellipse cx="290" cy="210" rx="36" ry="46" fill="#212529"/><circle cx="380" cy="240" r="32" fill="#868e96"/><path d="M0 250 Q200 235 400 255 L400 300 L0 300Z" fill="#94d82d"/>`+
P(290,262,1.2,{robe:'#f8f9fa',sash:'#dee2e6',hair:'#3b2314',arms:'out',beard:true})+`<g stroke="#ced4da" stroke-width="1.5">${[0,8,16,24].map(d=>`<line x1="276" y1="${215+d}" x2="304" y2="${219+d}"/>`).join('')}</g>`+
P(140,262,1.35,Object.assign({arms:'up'},JESUS))+P(60,266,1,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'pray'})+P(95,268,1,{robe:'#4c6ef5',scarf:'#dbe4ff',sash:'#fff',arms:'out'}));},

entrada(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<g fill="#d4a373">${[[250,90,50,80],[300,70,40,100],[340,100,60,70]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g><rect x="230" y="160" width="170" height="20" fill="#c9a26b"/><path d="M0 210 Q200 190 400 210 L400 300 L0 300Z" fill="#e9c46a"/>`+
`<g>${[40,90,300,350].map((x,i)=>`<path d="M${x} 300 L${x+(i%2?10:-10)} 245" stroke="#c92a2a" stroke-width="16"/>`).join('')}</g>`+
emo(200,236,64,'🐴')+P(196,212,.95,Object.assign({arms:'out'},JESUS))+
[[60,262,'#1971c2'],[110,268,'#e64980'],[300,266,'#2f9e44'],[350,262,'#f08c00']].map(([x,y,c])=>P(x,y,.9,{robe:c,sash:'#fff',arms:'up'})+`<path d="M${x+19} ${y-70} q8 -14 0 -30 q-6 14 -4 30z" fill="#2f9e44"/>`).join('')+palm(20,215,.8)+palm(385,210,.8));},

lavapes(){return svg(`<rect width="400" height="300" fill="#5c4033"/><rect y="200" width="400" height="100" fill="#8d6e63"/><rect x="40" y="150" width="320" height="22" rx="6" fill="#a0703c"/><g fill="#e9c46a">${[80,150,240,310].map(x=>`<ellipse cx="${x}" cy="148" rx="14" ry="5"/>`).join('')}</g><g fill="#ffd43b" opacity=".85">${[120,280].map(x=>`<path d="M${x} 128 q-6 10 0 16 q6 -6 0 -16z"/>`).join('')}</g>`+
P(140,265,1.25,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'out'})+P(250,268,1.2,{robe:'#fff',sash:'#c0392b',hair:'#5a3a22',beard:true,arms:'hold',kneel:true,skin:'#c68a56'})+`<rect x="226" y="224" width="44" height="10" rx="4" fill="#f8f9fa"/>`+
`<ellipse cx="190" cy="282" rx="30" ry="10" fill="#868e96"/><ellipse cx="190" cy="279" rx="24" ry="6" fill="#74c0fc"/>`+P(330,262,1,{robe:'#e67700',beard:true,arms:'pray'})+P(60,262,1,{robe:'#2f9e44',beard:true,arms:'down'}));},

ascensao(){return svg(sky('#4dabf7','#fff9db')+`<g opacity=".5">${Array.from({length:9},(_,i)=>{const a=-Math.PI+i*Math.PI/8;return `<line x1="200" y1="90" x2="${200+Math.cos(a)*400}" y2="${90+Math.sin(a)*400}" stroke="#fff3bf" stroke-width="12"/>`}).join('')}</g>`+
cloud(185,120,1.5,'#fff')+P(200,110,1.05,Object.assign({arms:'up'},JESUS))+cloud(200,125,1.2,'#fff',.95)+
`<path d="M0 230 Q200 200 400 232 L400 300 L0 300Z" fill="#94d82d"/>`+[[60,268,'#1864ab'],[110,272,'#e67700'],[160,270,'#2f9e44'],[250,270,'#7048e8'],[300,272,'#c92a2a'],[350,268,'#0c8599']].map(([x,y,c])=>P(x,y,.8,{robe:c,beard:true,arms:'up'})).join('')+P(40,220,.7,ANGEL)+P(370,220,.7,ANGEL));},

damasco(){return svg(sky('#ffd8a8','#fff4e6')+`<polygon points="250,0 150,280 330,280" fill="#fff" opacity=".7"/><polygon points="250,0 190,280 290,280" fill="#fff9db" opacity=".9"/>`+
`<path d="M0 230 Q200 210 400 232 L400 300 L0 300Z" fill="#e9c46a"/><g fill="#d4a373">${[[20,170,40,60],[60,150,30,80],[340,160,50,70]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`+
`<g transform="rotate(-70 240 262)">${P(240,262,1.15,{robe:'#c92a2a',sash:'#ffd43b',beard:true,hair:'#212529',arms:'up'})}</g>`+P(110,262,1,{robe:'#495057',beard:true,arms:'out'})+P(350,262,1,{robe:'#5c940d',beard:true,arms:'out'})+emo(250,40,30,'✨'));},

cidade(){return svg(`<defs>${grad('ct','#fff3bf','#ffd8a8')}</defs><rect width="400" height="300" fill="url(#ct)"/><g opacity=".6">${Array.from({length:12},(_,i)=>{const a=Math.PI+i*Math.PI/11;return `<line x1="200" y1="150" x2="${200+Math.cos(a)*400}" y2="${150+Math.sin(a)*400}" stroke="#fff" stroke-width="10"/>`}).join('')}</g>`+
`<g fill="#fcc419" stroke="#e8a800" stroke-width="2">${[[80,110,50,120],[140,80,40,150],[190,50,30,180],[230,80,40,150],[280,110,50,120]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4"/>`).join('')}</g><g fill="#a5d8ff">${[[95,140],[150,110],[200,90],[245,110],[295,140],[150,160],[245,160]].map(([x,y])=>`<rect x="${x}" y="${y}" width="12" height="16" rx="6"/>`).join('')}</g>`+
`<path d="M180 230 L180 195 Q205 175 230 195 L230 230Z" fill="#fff" stroke="#dee2e6" stroke-width="3"/>`+cloud(40,240,1.4)+cloud(330,245,1.5)+cloud(190,262,1.6)+`<path d="M175 300 L195 232 L215 232 L235 300Z" fill="#ffe066"/>`+
`<g fill="#fff">${[[60,60],[340,50],[120,40],[300,90]].map(([x,y])=>`<path d="M${x} ${y} l3 -9 l3 9 l9 3 l-9 3 l-3 9 l-3 -9 l-9 -3z"/>`).join('')}</g>`+emo(110,215,26,'🌳')+emo(300,215,26,'🌳'));}
,
isaque(){return svg(sky('#ffc078','#fff4e6')+sun(330,60,24,'#fff3bf')+`<path d="M0 200 Q200 180 400 205 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(40,210,.9)+
`<ellipse cx="210" cy="250" rx="46" ry="14" fill="#868e96"/><rect x="164" y="218" width="92" height="32" fill="#adb5bd"/><ellipse cx="210" cy="218" rx="46" ry="12" fill="#495057"/><ellipse cx="210" cy="218" rx="38" ry="8" fill="#4dabf7"/>`+
P(150,272,1.3,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'hold',skin:'#c98b55'})+`<path d="M138 215 Q150 200 162 215 L160 238 L140 238Z" fill="#c9a26b"/><g fill="#74c0fc">${[0,1,2].map(i=>`<circle cx="${150+i*4-4}" cy="${242+i*8}" r="2.5"/>`).join('')}</g>`+
emo(300,240,46,'🐪')+emo(360,250,40,'🐪')+P(270,268,1,{robe:'#2b8a3e',sash:'#fff',beard:true,hair:'#e9ecef',arms:'pray'}));},

jo(){return svg(sky('#5c7cfa','#dbe4ff')+stars(30,61,0,400,0,120)+`<path d="M0 230 Q200 210 400 235 L400 300 L0 300Z" fill="#a9e34b"/>`+
P(140,272,1.4,{robe:'#868e96',sash:'#495057',beard:true,hair:'#e9ecef',arms:'up',kneel:true})+emo(300,140,40,'⭐')+emo(260,100,22,'✨')+emo(330,230,40,'🐑')+emo(375,240,34,'🐑')+emo(290,265,34,'🐪')+emo(250,262,30,'🐄')+cloud(80,50,1,'#fff',.8));},

espias(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<path d="M0 170 Q120 120 250 160 T400 150 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 230 Q200 210 400 235 L400 300 L0 300Z" fill="#82c91e"/>`+
`<g fill="#adb5bd">${[[290,90,20,70],[310,80,20,80],[330,95,24,65]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('')}</g>`+
P(120,272,1.2,{robe:'#1971c2',sash:'#fff',beard:true,arms:'up'})+P(250,272,1.2,{robe:'#e8590c',sash:'#fff',beard:true,arms:'up'})+`<line x1="96" y1="196" x2="276" y2="196" stroke="#8b5a2b" stroke-width="6"/><g fill="#7048e8">${Array.from({length:18},(_,i)=>`<circle cx="${172+(i%5)*8}" cy="${206+Math.floor(i/5)*9}" r="6"/>`).join('')}</g><path d="M186 196 L194 186 L202 196" fill="#2f9e44"/>`);},

debora(){return svg(sky('#74c0fc','#fff9db')+sun(340,45,20)+`<path d="M0 200 Q200 180 400 205 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(120,250,1.7)+
P(130,272,1.35,{robe:'#9c36b5',scarf:'#e599f7',sash:'#fcc419',arms:'out',skin:'#c98b55'})+[[240,272,'#2b8a3e'],[290,276,'#1971c2'],[340,272,'#e8590c']].map(([x,y,c])=>P(x,y,1,{robe:c,beard:true,arms:'pray'})).join('')+emo(40,270,24,'🌴'));},

jonatas(){return svg(sky('#74c0fc','#ebfbee')+sun(60,45,20)+`<path d="M0 190 Q200 160 400 195 L400 300 L0 300Z" fill="#8ce99a"/>`+tree(350,205,1.2)+
P(170,272,1.35,{robe:'#1c7ed6',sash:'#fff',hair:'#a0522d',arms:'hug'})+P(210,272,1.4,{robe:'#c92a2a',sash:'#fcc419',hair:'#212529',beard:true,arms:'hug'})+
`<g stroke="#5c3a1a" stroke-width="2.5"><line x1="300" y1="250" x2="340" y2="230"/><line x1="280" y1="270" x2="320" y2="258"/></g><path d="M340 230 l-8 -2 l4 7z" fill="#5c3a1a"/>`+emo(60,250,30,'🏹')+`<g fill="#ff8fab">${[[190,120],[160,140],[220,135]].map(([x,y])=>`<path d="M${x} ${y} c-6 -8 -16 0 0 10 c16 -10 6 -18 0 -10z"/>`).join('')}</g>`);},

isaias(){return svg(`<defs><radialGradient id="gl" cx=".5" cy=".3" r=".7"><stop offset="0" stop-color="#fff9db"/><stop offset=".5" stop-color="#ffe066"/><stop offset="1" stop-color="#e67700"/></radialGradient></defs><rect width="400" height="300" fill="url(#gl)"/>${[60,340].map(x=>`<rect x="${x-12}" y="30" width="24" height="220" fill="#fff4e6" opacity=".8"/>`).join('')}
<path d="M0 0 Q200 120 400 0" fill="#fff" opacity=".35"/>${cloud(200,90,2,'#fff',.85)}<rect x="160" y="100" width="80" height="40" rx="8" fill="#fcc419" opacity=".9"/><rect x="150" y="140" width="100" height="8" fill="#e8a800"/>`+
P(120,120,.8,ANGEL)+P(280,120,.8,ANGEL)+`<rect y="250" width="400" height="50" fill="#d4a373"/>`+P(200,275,1.3,{robe:'#5f3dc4',sash:'#fcc419',beard:true,hair:'#3b2314',arms:'up'})+emo(250,220,20,'🔥'));},

oleiro(){return svg(`<rect width="400" height="300" fill="#ffe8cc"/><rect y="230" width="400" height="70" fill="#d4a373"/><g fill="#c0703c">${[[40,160],[70,170],[330,160],[360,170]].map(([x,y])=>`<path d="M${x-14} ${y+40} Q${x-20} ${y+10} ${x-8} ${y} L${x+8} ${y} Q${x+20} ${y+10} ${x+14} ${y+40}Z"/>`).join('')}</g><rect x="20" y="200" width="380" height="8" fill="#a0703c"/>`+
`<ellipse cx="220" cy="232" rx="60" ry="10" fill="#495057"/><rect x="214" y="232" width="12" height="40" fill="#495057"/><path d="M196 230 Q188 190 206 180 L234 180 Q252 190 244 230Z" fill="#b5651d"/><ellipse cx="220" cy="180" rx="14" ry="4" fill="#8b4513"/>`+
P(150,272,1.3,{robe:'#868e96',sash:'#495057',beard:true,hair:'#3b2314',arms:'out',skin:'#b07040'})+P(330,272,1.1,{robe:'#1864ab',sash:'#fff',hair:'#a0522d',arms:'pray'}));},

neemias(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<rect x="0" y="120" width="400" height="120" fill="#d4a373"/>${Array.from({length:20},(_,i)=>`<rect x="${i*20}" y="108" width="12" height="14" fill="#d4a373"/>`).join('')}<g stroke="#a67c52" stroke-width="1.2">${Array.from({length:9},(_,k)=>`<line x1="0" y1="${132+k*12}" x2="400" y2="${132+k*12}"/>`).join('')}</g>
<rect x="150" y="100" width="100" height="40" fill="#74c0fc"/><path d="M0 240 L400 240 L400 300 L0 300Z" fill="#e9c46a"/>`+
[[60,262,'#e8590c','hold'],[120,262,'#2f9e44','up'],[200,262,'#c92a2a','staff'],[280,262,'#1971c2','up'],[340,262,'#7048e8','hold']].map(([x,y,c,a])=>P(x,y,1,{robe:c,beard:true,arms:a})).join('')+
`<g fill="#c97b4a" stroke="#7f4a24">${[[165,128],[180,128],[195,128],[210,128]].map(([x,y])=>`<rect x="${x}" y="${y}" width="14" height="9"/>`).join('')}</g>`);},

tentacao(){return svg(sky('#ffa94d','#fff4e6')+sun(330,55,24,'#fff3bf')+`<path d="M0 180 Q100 120 200 170 T400 160 L400 300 L0 300Z" fill="#e9b872"/><path d="M0 240 Q200 220 400 245 L400 300 L0 300Z" fill="#d4a373"/>`+
`<g fill="#868e96">${[[280,260,16],[310,270,12],[250,272,10],[330,255,9]].map(([x,y,r])=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r*.7}"/>`).join('')}</g>`+
P(170,272,1.45,Object.assign({arms:'out'},JESUS))+emo(60,250,26,'🌵')+emo(370,230,22,'🌵')+emo(220,130,26,'📖'));},

jairo(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#d4a373"/><rect x="40" y="40" width="70" height="80" rx="6" fill="#74c0fc"/><line x1="75" y1="40" x2="75" y2="120" stroke="#fff" stroke-width="4"/>
<rect x="180" y="190" width="160" height="40" rx="8" fill="#a0703c"/><rect x="186" y="178" width="148" height="16" rx="6" fill="#fff"/>`+
P(270,262,1,{robe:'#f783ac',sash:'#fff',long:true,arms:'up',skin:'#e0ac69'})+P(150,262,1.35,Object.assign({arms:'out'},JESUS))+P(360,262,1.2,{robe:'#1864ab',sash:'#fcc419',beard:true,arms:'pray'})+P(60,262,1.1,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'pray'})+emo(270,150,22,'✨'));},

painosso(){return svg(sky('#74c0fc','#ebfbee')+sun(70,45,22)+`<path d="M0 220 Q100 90 220 120 T400 200 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 260 Q200 230 400 262 L400 300 L0 300Z" fill="#74b816"/>`+
P(210,130,1.05,Object.assign({arms:'out'},JESUS))+
(()=>{let s='',r=7;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};const sk=['#f1c27d','#e0ac69','#c68642','#8d5524','#ffdbac'];for(let i=0;i<46;i++){const x=rnd()*400,y=170+rnd()*110;if(Math.abs(x-210)<30&&y<190)continue;s+=`<rect x="${x-5}" y="${y}" width="10" height="11" rx="4" fill="${['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44'][i%5]}"/><circle cx="${x}" cy="${y-3}" r="4.5" fill="${sk[i%5]}"/>`;}return s;})()+emo(330,80,22,'🐦')+emo(70,250,18,'🌸')+emo(370,270,18,'🌼'));},

rocha(){return svg(`<rect width="400" height="300" fill="#495057"/><rect width="200" height="300" fill="#74c0fc"/>`+sun(60,40,18)+`<g stroke="#a5d8ff" stroke-width="2" opacity=".7">${Array.from({length:20},(_,i)=>`<line x1="${210+(i*37)%190}" y1="${(i*53)%200}" x2="${200+(i*37)%190}" y2="${(i*53)%200+20}"/>`).join('')}</g>${cloud(300,40,1.3,'#343a40')}
<path d="M0 230 L200 230 L200 300 L0 300Z" fill="#868e96"/><path d="M20 230 Q100 200 180 230Z" fill="#adb5bd"/><rect x="50" y="160" width="100" height="70" fill="#f8f0e3"/><polygon points="40,162 100,120 160,162" fill="#c0392b"/><rect x="88" y="190" width="22" height="40" fill="#8b5a2b"/>
<path d="M200 250 L400 250 L400 300 L200 300Z" fill="#e9c46a"/><g transform="rotate(14 300 230)"><rect x="250" y="190" width="100" height="60" fill="#f8f0e3"/><polygon points="240,192 300,150 360,192" fill="#c0392b"/></g>${waves(262,'#1c7ed6',6,40)}`);},

semeador(){return svg(sky('#74c0fc','#fff9db')+sun(330,45,20)+`<path d="M0 150 L400 150 L400 300 L0 300Z" fill="#8d6e63"/><g stroke="#6d4c41" stroke-width="3">${Array.from({length:8},(_,i)=>`<line x1="0" y1="${160+i*18}" x2="400" y2="${165+i*18}"/>`).join('')}</g>`+
`<g fill="#2f9e44">${Array.from({length:22},(_,i)=>{const x=230+(i%6)*28,y=200+Math.floor(i/6)*24;return `<path d="M${x} ${y} q-6 -16 0 -26 q6 10 0 26z"/><path d="M${x} ${y-10} q10 -8 14 -2 q-6 6 -14 2z"/>`}).join('')}</g>`+emo(60,180,20,'🐦')+emo(90,170,16,'🐦')+emo(40,250,22,'🌵')+
P(150,272,1.4,{robe:'#e67700',sash:'#fff',beard:true,hair:'#3b2314',arms:'out',skin:'#c98b55'})+`<g fill="#c9a227">${Array.from({length:8},(_,i)=>`<circle cx="${182+i*6}" cy="${195+(i%3)*5}" r="2"/>`).join('')}</g>`);},

ceia(){return svg(`<rect width="400" height="300" fill="#5c4033"/><rect x="40" y="20" width="60" height="70" rx="30" fill="#1b2a4e"/>${stars(8,9,48,92,28,84)}<rect y="210" width="400" height="90" fill="#8d6e63"/>
<rect x="30" y="180" width="340" height="24" rx="6" fill="#a0703c"/>`+[60,110,160,240,290,340].map((x,i)=>P(x,180,.75,{robe:['#e8590c','#1864ab','#2f9e44','#7048e8','#c92a2a','#0c8599'][i],beard:true,arms:'hold'})).join('')+P(200,180,.85,Object.assign({arms:'hold'},JESUS))+
`<rect x="30" y="174" width="340" height="12" rx="4" fill="#c9a26b"/><ellipse cx="200" cy="172" rx="16" ry="6" fill="#e9b872"/><path d="M230 160 L238 160 L236 172 L232 172Z" fill="#c9a227"/><g fill="#ffd43b" opacity=".9">${[120,280].map(x=>`<path d="M${x} 150 q-5 10 0 14 q5 -4 0 -14z"/>`).join('')}</g>`);},

getsemani(){return svg(sky('#0b1546','#1e2a5a')+stars(50,71,0,400,0,150)+`<circle cx="320" cy="60" r="22" fill="#fff6c9"/><path d="M0 220 Q200 200 400 225 L400 300 L0 300Z" fill="#1b4332"/>`+
`<g>${[[50,215],[110,205],[330,210],[370,220]].map(([x,y])=>`<rect x="${x-4}" y="${y-30}" width="8" height="30" fill="#5c3a1a"/><circle cx="${x}" cy="${y-42}" r="22" fill="#2d6a4f"/><g fill="#adb5bd">${[0,1,2].map(i=>`<circle cx="${x-8+i*8}" cy="${y-44+i%2*6}" r="2.5"/>`).join('')}</g>`).join('')}</g>`+
`<ellipse cx="200" cy="258" rx="30" ry="12" fill="#6c757d"/>`+P(200,262,1.3,Object.assign({arms:'pray',kneel:true},JESUS))+P(260,140,.9,ANGEL)+
[[80,285],[320,288]].map(([x,y])=>`<g transform="rotate(-80 ${x} ${y})">${P(x,y,.8,{robe:'#495057',beard:true})}</g>`).join(''));},

cruz(){return svg(`<defs>${grad('cr','#343a40','#ffa94d')}</defs><rect width="400" height="300" fill="url(#cr)"/><g opacity=".45">${Array.from({length:9},(_,i)=>{const a=Math.PI+i*Math.PI/8;return `<line x1="200" y1="90" x2="${200+Math.cos(a)*400}" y2="${90+Math.sin(a)*400}" stroke="#fff3bf" stroke-width="8"/>`}).join('')}</g>
<path d="M0 260 Q200 150 400 260 L400 300 L0 300Z" fill="#3b2c2c"/><g fill="#2b1d16"><rect x="192" y="80" width="16" height="130"/><rect x="160" y="110" width="80" height="14"/><rect x="104" y="140" width="12" height="90"/><rect x="84" y="160" width="52" height="10"/><rect x="284" y="140" width="12" height="90"/><rect x="264" y="160" width="52" height="10"/></g>
<path d="M200 78 q-14 0 -14 -10" stroke="#2b8a3e" stroke-width="3" fill="none"/><g fill="#ff8fab">${[[60,80],[340,70],[200,40]].map(([x,y])=>`<path d="M${x} ${y} c-6 -8 -16 0 0 10 c16 -10 6 -18 0 -10z"/>`).join('')}</g>`);},

pentecostes(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#d4a373"/><rect x="40" y="30" width="80" height="80" rx="6" fill="#74c0fc"/><line x1="80" y1="30" x2="80" y2="110" stroke="#fff" stroke-width="4"/>
<g stroke="#a5d8ff" stroke-width="3" fill="none" opacity=".8"><path d="M140 40 q40 -20 80 0 t80 0"/><path d="M160 70 q40 -20 80 0 t60 0"/></g>`+
[[60,262,'#e8590c'],[110,266,'#1864ab'],[160,262,'#2f9e44'],[210,266,'#7048e8'],[260,262,'#c92a2a'],[310,266,'#0c8599'],[360,262,'#e64980']].map(([x,y,c])=>P(x,y,1,{robe:c,beard:x%100!==60,arms:'up'})+`<path d="M${x} ${y-84} q-6 -10 0 -18 q6 8 0 18z" fill="#ff922b"/><path d="M${x} ${y-84} q-3 -6 0 -10 q3 4 0 10z" fill="#ffd43b"/>`).join(''));},

paralitico(){return svg(sky('#74c0fc','#fff9db')+`<rect x="0" y="40" width="400" height="200" fill="#f1e3c6"/><path d="M130 240 L130 110 Q200 50 270 110 L270 240Z" fill="#fcc419" stroke="#e8a800" stroke-width="4"/><path d="M150 240 L150 120 Q200 75 250 120 L250 240Z" fill="#8b5a2b"/><rect y="240" width="400" height="60" fill="#e9c46a"/>`+
P(90,272,1.25,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'out'})+P(40,272,1.15,{robe:'#e67700',sash:'#fff',hair:'#a0522d',arms:'down'})+P(320,272,1.3,{robe:'#adb5bd',sash:'#495057',beard:true,arms:'up'})+`<g fill="#ffe066">${[[300,170],[340,165],[320,150]].map(([x,y])=>`<path d="M${x} ${y} l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z"/>`).join('')}</g>`+emo(360,286,18,'🪙'));},

prisao(){return svg(`<rect width="400" height="300" fill="#343a40"/><rect x="0" y="230" width="400" height="70" fill="#495057"/><g stroke="#6c757d" stroke-width="1.2">${Array.from({length:12},(_,k)=>`<line x1="0" y1="${20*k}" x2="400" y2="${20*k}"/>`).join('')}</g><rect x="160" y="30" width="80" height="50" fill="#0b1546"/>${stars(6,81,165,235,35,75)}<g stroke="#adb5bd" stroke-width="4">${[175,195,215].map(x=>`<line x1="${x}" y1="30" x2="${x}" y2="80"/>`).join('')}</g>
<path d="M280 230 L320 100 L380 100 L380 230Z" fill="#212529"/><path d="M300 230 L330 120 L370 120 L370 230Z" fill="#ffe066" opacity=".4"/>`+
P(120,262,1.25,{robe:'#c92a2a',sash:'#ffd43b',beard:true,hair:'#212529',arms:'up'})+P(190,262,1.2,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#5a3a22',arms:'up'})+emo(155,110,26,'🎶')+emo(230,140,20,'🎵')+`<g stroke="#adb5bd" stroke-width="3" fill="none">${[100,170].map(x=>`<path d="M${x} 262 q10 10 20 0"/>`).join('')}</g><path d="M20 250 l30 -10 l20 14 l30 -12" stroke="#ffd43b" stroke-width="3" fill="none"/>`);},

naufragio(){return svg(sky('#343a40','#868e96')+cloud(80,40,1.3,'#212529')+cloud(300,30,1.4,'#2b3035')+`<path d="M280 40 L268 70 L280 70 L262 105" stroke="#ffe066" stroke-width="4" fill="none"/>`+
waves(150,'#0b7285',12,60)+`<g transform="rotate(-14 160 170)"><path d="M60 170 L240 170 L215 210 L85 210Z" fill="#8b5a2b"/><line x1="150" y1="170" x2="150" y2="70" stroke="#5c3a1a" stroke-width="6"/><path d="M154 76 L210 150 L154 150Z" fill="#dee2e6"/></g>`+
`<path d="M300 300 Q330 220 400 225 L400 300Z" fill="#e9c46a"/>`+palm(370,240,.8)+waves(220,'#1098ad',8,50)+P(320,262,1,{robe:'#c92a2a',sash:'#ffd43b',beard:true,arms:'up'})+
`<rect x="200" y="238" width="60" height="8" rx="3" fill="#a0703c" transform="rotate(-8 230 242)"/>`+P(230,240,.6,{robe:'#1971c2',beard:true,arms:'up'}));}
,
zacarias(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="235" width="400" height="65" fill="#e9c46a"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="215" fill="#f1e3c6"/>`).join('')}<rect x="160" y="140" width="80" height="95" fill="#c9a227"/><path d="M190 140 q10 -30 20 0z" fill="#ff922b"/>`+
P(300,150,1,ANGEL)+P(130,262,1.3,{robe:'#f8f9fa',sash:'#4dabf7',beard:true,hair:'#ced4da',arms:'out'})+`<g transform="translate(220 230)"><rect x="0" y="0" width="34" height="24" rx="3" fill="#d4a373" stroke="#8b5a2b"/><text x="17" y="16" font-size="9" text-anchor="middle" font-weight="700" fill="#5c3a1a">JOÃO</text></g>`+emo(80,200,26,'👶'));},
simeao(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="235" width="400" height="65" fill="#e9c46a"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="215" fill="#f1e3c6"/>`).join('')}<polygon points="200,0 120,240 280,240" fill="#fff9db" opacity=".6"/>`+
P(200,262,1.4,{robe:'#f1f3f5',sash:'#5f3dc4',beard:true,hair:'#f8f9fa',arms:'hold'})+`<ellipse cx="200" cy="200" rx="16" ry="8" fill="#fff4e6"/><circle cx="188" cy="197" r="6" fill="#e0a370"/>`+P(110,262,1.2,{robe:'#4dabf7',scarf:'#d0ebff',sash:'#fff',arms:'pray'})+P(80,262,1.3,{robe:'#8d6e63',beard:true,arms:'down'})+P(310,262,1.15,{robe:'#9c36b5',scarf:'#dee2e6',sash:'#fff',arms:'up'})+emo(260,150,20,'🕊️'));},
fuga(){return svg(sky('#0b1546','#364fc7')+stars(60,91,0,400,0,170)+`<circle cx="330" cy="50" r="18" fill="#fff6c9"/><path d="M0 220 Q200 190 400 222 L400 300 L0 300Z" fill="#c9a26b" opacity=".8"/><path d="M0 255 Q200 240 400 260 L400 300 L0 300Z" fill="#a0703c"/>`+palm(360,240,.8)+
emo(190,236,64,'🐴')+P(188,210,.8,{robe:'#4dabf7',scarf:'#d0ebff',sash:'#fff',arms:'hold'})+P(110,262,1.25,{robe:'#8d6e63',beard:true,hair:'#3b2314',arms:'staff'})+`<line x1="134" y1="170" x2="138" y2="262" stroke="#5c3a1a" stroke-width="4"/>`);},
doze(){return svg(sky('#ffd8a8','#fff4e6')+sun(330,45,22)+`<path d="M0 200 Q200 120 400 200 L400 300 L0 300Z" fill="#94d82d"/>`+P(200,180,1.1,Object.assign({arms:'out'},JESUS))+
Array.from({length:12},(_,i)=>{const x=30+i*31,y=262+(i%2)*10;return P(x,y,.65,{robe:['#e8590c','#1864ab','#2f9e44','#7048e8','#c92a2a','#0c8599'][i%6],beard:i%3!==0,arms:i%2?'up':'pray'})}).join(''));},
mateus(){return svg(`<rect width="400" height="300" fill="#ffe8cc"/><rect y="230" width="400" height="70" fill="#d4a373"/><rect x="40" y="40" width="80" height="60" fill="#74c0fc"/>`+
`<rect x="200" y="190" width="150" height="16" fill="#a0703c"/><rect x="210" y="206" width="10" height="40" fill="#8b5a2b"/><rect x="330" y="206" width="10" height="40" fill="#8b5a2b"/>${[230,250,270,290].map((x,i)=>`<circle cx="${x}" cy="186" r="6" fill="#fcc419" stroke="#e8a800"/>`).join('')}`+
P(280,262,1.2,{robe:'#2b8a3e',sash:'#fcc419',beard:true,hair:'#212529',arms:'up'})+P(130,262,1.35,Object.assign({arms:'out'},JESUS))+emo(200,140,24,'👣'));},
centuriao(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#e9c46a"/><rect x="290" y="130" width="90" height="90" fill="#f1e3c6"/><polygon points="282,132 335,100 388,132" fill="#c0392b"/>`+
P(220,262,1.35,{robe:'#c92a2a',sash:'#adb5bd',hair:'#212529',arms:'pray',skin:'#e0ac69'})+`<path d="M204 194 Q220 178 236 194 L236 198 L204 198Z" fill="#adb5bd"/><path d="M220 178 q-4 -10 6 -14" stroke="#c92a2a" stroke-width="5" fill="none"/>`+P(110,262,1.35,Object.assign({arms:'out'},JESUS))+emo(330,190,22,'✨'));},
moeda(){return svg(sky('#74c0fc','#e7f5ff')+sun(330,45,20)+waves(170,'#1971c2',6,40)+`<path d="M0 230 Q100 215 200 232 L200 300 L0 300Z" fill="#e9c46a"/>`+
P(110,262,1.3,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'out'})+`<path d="M140 210 Q200 150 260 200" stroke="#5c3a1a" stroke-width="3" fill="none"/><line x1="260" y1="200" x2="262" y2="235" stroke="#868e96" stroke-width="1.5"/>`+
`<g transform="translate(275 250)"><path d="M-30 0 Q0 -22 30 0 Q0 22 -30 0Z" fill="#ff922b"/><path d="M30 0 L46 -12 L46 12Z" fill="#ff922b"/><circle cx="-14" cy="-4" r="3" fill="#222"/><circle cx="-32" cy="2" r="8" fill="#fcc419" stroke="#e8a800" stroke-width="2"/></g>`+waves(262,'#339af0',5,50));},
telhado(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<rect x="80" y="110" width="240" height="140" fill="#f8f0e3"/><rect x="70" y="100" width="260" height="14" fill="#d4a373"/><rect x="170" y="100" width="60" height="14" fill="#5c4033"/><rect y="250" width="400" height="50" fill="#e9c46a"/>`+
[[130,100],[270,100],[100,100],[300,100]].map(([x,y],i)=>P(x,y,.6,{robe:['#e8590c','#2f9e44','#1971c2','#7048e8'][i],beard:true,arms:'down'})).join('')+`<g stroke="#8b5a2b" stroke-width="2"><line x1="175" y1="110" x2="178" y2="170"/><line x1="225" y1="110" x2="222" y2="170"/></g><rect x="170" y="168" width="60" height="12" rx="3" fill="#a0703c"/>`+P(200,170,.6,{robe:'#adb5bd',beard:true,face:true,arms:'up',kneel:true})+
P(130,260,1,Object.assign({arms:'out'},JESUS))+`<g>${[230,260,290].map((x,i)=>`<circle cx="${x}" cy="${235-i%2*4}" r="7" fill="${['#f1c27d','#c68642','#e0ac69'][i]}"/>`).join('')}</g>`);},
dezleprosos(){return svg(sky('#ffd8a8','#fff4e6')+sun(330,45,22)+`<path d="M0 210 Q200 190 400 212 L400 300 L0 300Z" fill="#e9c46a"/><path d="M-10 300 Q200 220 420 230" stroke="#d4a373" stroke-width="36" fill="none"/>`+
Array.from({length:9},(_,i)=>P(250+i*16,215+(i%3)*4,.5,{robe:'#adb5bd',face:false})).join('')+P(90,262,1.3,Object.assign({arms:'out'},JESUS))+P(160,262,1.2,{robe:'#e8590c',sash:'#fff',beard:true,arms:'up',kneel:true})+`<g fill="#ffe066">${[[160,150],[140,165],[180,165]].map(([x,y])=>`<path d="M${x} ${y} l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z"/>`).join('')}</g>`);},
betesda(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,120,280,360].map(x=>`<rect x="${x-10}" y="40" width="20" height="160" fill="#f1e3c6"/>`).join('')}<rect x="0" y="30" width="400" height="14" fill="#d4a373"/><rect y="200" width="400" height="100" fill="#e9c46a"/>
<ellipse cx="200" cy="250" rx="140" ry="34" fill="#4dabf7"/><ellipse cx="200" cy="246" rx="120" ry="24" fill="#74c0fc"/>`+
`<g transform="rotate(-85 80 230)">${P(80,230,.8,{robe:'#adb5bd',beard:true})}</g>`+P(300,215,1.2,Object.assign({arms:'out'},JESUS))+P(160,215,1.1,{robe:'#868e96',sash:'#495057',beard:true,hair:'#495057',arms:'up'})+`<rect x="130" y="210" width="50" height="10" rx="3" fill="#a0703c" transform="rotate(-20 155 215)"/>`);},
mulherfluxo(){return svg(sky('#ffd8a8','#fff4e6')+`<path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#e9c46a"/>`+
(()=>{let s='',r=13;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<24;i++){const x=rnd()*400,y=150+rnd()*60;s+=`<rect x="${x-6}" y="${y}" width="12" height="16" rx="5" fill="${['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44'][i%5]}"/><circle cx="${x}" cy="${y-4}" r="5" fill="${['#f1c27d','#c68642','#e0ac69','#8d5524'][i%4]}"/>`;}return s;})()+
P(230,262,1.4,Object.assign({arms:'out'},JESUS))+`<path d="M210 262 Q190 250 200 200" stroke="#f8f9fa" stroke-width="10" fill="none"/>`+P(160,266,1.1,{robe:'#5f3dc4',scarf:'#d0bfff',sash:'#fff',arms:'out',kneel:true}));},
cego(){return svg(sky('#74c0fc','#fff9db')+sun(330,45,22)+`<path d="M0 230 Q200 215 400 232 L400 300 L0 300Z" fill="#e9c46a"/><ellipse cx="300" cy="262" rx="70" ry="18" fill="#4dabf7"/><rect x="230" y="240" width="140" height="8" fill="#adb5bd"/>`+
P(120,262,1.35,Object.assign({arms:'out'},JESUS))+P(300,250,1.15,{robe:'#e67700',sash:'#fff',beard:true,hair:'#3b2314',arms:'up'})+`<g fill="#ffe066">${[[300,140],[285,150],[315,150]].map(([x,y])=>`<path d="M${x} ${y} l2 -6 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2z"/>`).join('')}</g>`+emo(300,115,24,'👁️'));},
viuvanaim(){return svg(sky('#74c0fc','#fff9db')+`<rect x="280" y="90" width="120" height="140" fill="#d4a373"/><rect x="320" y="160" width="40" height="70" fill="#5c4033"/><path d="M0 230 L400 230 L400 300 L0 300Z" fill="#e9c46a"/>`+
`<rect x="170" y="215" width="80" height="16" rx="5" fill="#a0703c"/>`+P(210,222,.9,{robe:'#f1f3f5',hair:'#3b2314',arms:'out'})+P(100,262,1.35,Object.assign({arms:'out'},JESUS))+P(300,262,1.25,{robe:'#495057',scarf:'#868e96',sash:'#fff',arms:'up'})+emo(210,140,24,'✨'));},
nicodemos(){return svg(sky('#0b1546','#1e2a5a')+stars(70,101,0,400,0,180)+`<circle cx="80" cy="60" r="20" fill="#fff6c9"/><rect x="0" y="200" width="400" height="100" fill="#3b2c5e"/><rect x="40" y="160" width="320" height="42" fill="#5c4033"/>`+
`<path d="M300 130 q-6 10 0 16 q6 -6 0 -16z" fill="#ffd43b"/><rect x="296" y="146" width="8" height="12" fill="#c9a227"/>`+P(150,262,1.3,Object.assign({arms:'out'},JESUS))+P(260,262,1.3,{robe:'#5f3dc4',sash:'#fcc419',beard:true,hair:'#adb5bd',arms:'pray'})+`<g fill="#ff8fab">${[[200,120],[230,100]].map(([x,y])=>`<path d="M${x} ${y} c-6 -8 -16 0 0 10 c16 -10 6 -18 0 -10z"/>`).join('')}</g>`);},
samaritana(){return svg(sky('#ffc078','#fff4e6')+sun(320,50,26,'#fff3bf')+`<path d="M0 200 Q200 180 400 205 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(380,215,.8)+
`<ellipse cx="200" cy="250" rx="44" ry="13" fill="#868e96"/><rect x="156" y="218" width="88" height="32" fill="#adb5bd"/><ellipse cx="200" cy="218" rx="44" ry="11" fill="#495057"/><ellipse cx="200" cy="218" rx="36" ry="7" fill="#4dabf7"/>`+
P(120,262,1.3,Object.assign({arms:'out'},JESUS))+P(290,262,1.3,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'hold'})+`<path d="M278 207 Q290 192 302 207 L300 228 L280 228Z" fill="#c9a26b"/>`);},
martamaria(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="220" width="400" height="80" fill="#d4a373"/><rect x="290" y="40" width="80" height="70" fill="#74c0fc"/><rect x="20" y="150" width="90" height="20" fill="#a0703c"/>${[35,60,85].map(x=>`<circle cx="${x}" cy="145" r="8" fill="#e9b872"/>`).join('')}`+
P(220,250,1.3,Object.assign({arms:'out'},JESUS))+P(160,262,1,{robe:'#4c6ef5',scarf:'#dbe4ff',sash:'#fff',arms:'pray',kneel:true})+P(70,262,1.2,{robe:'#e67700',scarf:'#ffe8cc',sash:'#fff',arms:'hold'})+`<ellipse cx="70" cy="226" rx="14" ry="6" fill="#868e96"/>`);},
transfiguracao(){return svg(sky('#74c0fc','#e7f5ff')+`<path d="M0 300 L200 90 L400 300Z" fill="#8d6e63"/><path d="M200 90 L400 300 L260 300Z" fill="#6d4c41"/><g opacity=".7">${Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<line x1="200" y1="90" x2="${200+Math.cos(a)*140}" y2="${90+Math.sin(a)*140}" stroke="#fff3bf" stroke-width="8"/>`}).join('')}</g>`+cloud(200,60,1.6,'#fff',.85)+
P(200,140,1,{robe:'#ffffff',sash:'#ffffff',hair:'#5a3a22',beard:true,arms:'out',skin:'#f3d3a3'})+P(140,150,.8,{robe:'#a0522d',beard:true,hair:'#ced4da',arms:'pray'})+P(260,150,.8,{robe:'#795548',beard:true,hair:'#495057',arms:'pray'})+
[[110,280],[200,288],[290,280]].map(([x,y],i)=>P(x,y,.8,{robe:['#1864ab','#2f9e44','#e8590c'][i],beard:i!==2,arms:'up',kneel:true})).join(''));},
mostarda(){return svg(sky('#74c0fc','#ebfbee')+sun(60,45,20)+`<path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#94d82d"/>`+tree(110,230,1.6)+emo(90,150,16,'🐦')+emo(140,140,16,'🐦')+
`<g transform="translate(280 230)"><rect x="-30" y="-10" width="60" height="40" rx="6" fill="#8b5a2b"/><path d="M-30 -10 L0 -30 L30 -10Z" fill="#a0703c"/><circle cx="-10" cy="5" r="6" fill="#fcc419"/><circle cx="8" cy="8" r="6" fill="#fcc419"/><circle cx="0" cy="-2" r="5" fill="#fff" stroke="#dee2e6"/></g>`+emo(340,270,26,'💎')+emo(220,270,22,'🍞')+emo(30,275,18,'🌱'));},
talentos(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="220" width="400" height="80" fill="#d4a373"/>`+
P(80,262,1.2,{robe:'#2f9e44',sash:'#fcc419',beard:true,arms:'hold'})+P(200,262,1.2,{robe:'#1864ab',sash:'#fcc419',beard:true,arms:'hold'})+P(320,262,1.2,{robe:'#868e96',sash:'#495057',beard:true,arms:'down'})+
`<g fill="#fcc419" stroke="#e8a800">${Array.from({length:10},(_,i)=>`<circle cx="${60+(i%5)*10}" cy="${210-Math.floor(i/5)*10}" r="6"/>`).join('')}${Array.from({length:4},(_,i)=>`<circle cx="${190+(i%2)*14}" cy="${210-Math.floor(i/2)*10}" r="6"/>`).join('')}</g><ellipse cx="340" cy="285" rx="22" ry="7" fill="#5c4033"/><circle cx="340" cy="282" r="5" fill="#fcc419" opacity=".6"/>`+emo(80,150,24,'👏')+emo(200,150,24,'👏'));},
viuvaoferta(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="200" fill="#f1e3c6"/>`).join('')}<rect y="220" width="400" height="80" fill="#e9c46a"/><path d="M180 220 L180 180 Q200 165 220 180 L220 220Z" fill="#c9a227"/><rect x="190" y="182" width="20" height="4" fill="#5c3a1a"/>`+
P(120,262,1.3,{robe:'#7048e8',sash:'#fcc419',beard:true,arms:'hold'})+P(265,262,1.1,{robe:'#868e96',scarf:'#ced4da',sash:'#fff',arms:'out'})+`<circle cx="232" cy="208" r="4" fill="#adb5bd"/><circle cx="240" cy="212" r="4" fill="#adb5bd"/>`+P(340,262,1.2,Object.assign({arms:'pray'},JESUS))+`<g fill="#fcc419">${[95,105,115].map(x=>`<circle cx="${x}" cy="225" r="5"/>`).join('')}</g>`);},
perdao(){return svg(`<rect width="400" height="300" fill="#f3d9fa"/><rect y="220" width="400" height="80" fill="#c5a3e0"/><rect x="40" y="110" width="80" height="110" rx="10" fill="#c9a227"/>`+
P(80,215,1.2,{robe:'#7048e8',sash:'#fcc419',beard:true,hair:'#212529',arms:'out'})+`<path d="M64 147 L68 135 L74 143 L80 131 L86 143 L92 135 L96 147Z" fill="#fcc419"/>`+P(190,262,1.2,{robe:'#e8590c',sash:'#fff',beard:true,arms:'pray',kneel:true})+
P(290,262,1.25,{robe:'#1864ab',sash:'#fff',beard:true,arms:'hug'})+P(325,262,1.2,{robe:'#2f9e44',sash:'#fff',beard:true,arms:'hug'})+emo(310,150,28,'🤝'));},
bompastor(){return svg(sky('#74c0fc','#ebfbee')+sun(330,45,20)+`<path d="M0 170 Q200 120 400 175 L400 300 L0 300Z" fill="#94d82d"/><path d="M0 240 Q200 220 400 245 L400 300 L0 300Z" fill="#74b816"/>`+
`<g>${Array.from({length:9},(_,i)=>emo(220+(i%3)*45,220+Math.floor(i/3)*24,26,'🐑')).join('')}</g>`+emo(370,160,22,'🐺')+
P(120,262,1.45,Object.assign({arms:'staff'},JESUS))+`<line x1="148" y1="155" x2="150" y2="262" stroke="#5c3a1a" stroke-width="5"/><path d="M148 155 q-2 -16 12 -16" stroke="#5c3a1a" stroke-width="5" fill="none"/>`+emo(95,190,26,'🐑'));},
pedro(){return svg(sky('#0b1546','#1e2a5a')+stars(40,111,0,400,0,140)+`<rect y="210" width="400" height="90" fill="#495057"/><rect x="0" y="100" width="400" height="110" fill="#5c4033" opacity=".6"/>`+
`<g transform="translate(200 240)"><path d="M-30 20 L30 20 L20 30 L-20 30Z" fill="#5c3a1a"/><path d="M-16 20 q-6 -30 6 -44 q4 18 10 10 q6 20 0 34z" fill="#ff922b"/><path d="M-6 20 q-2 -16 6 -24 q4 12 6 24z" fill="#ffd43b"/></g>`+
P(120,262,1.25,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'pray'})+P(290,262,1.1,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'out'})+P(340,262,1.1,{robe:'#868e96',beard:true,arms:'out'})+emo(60,120,36,'🐓'));},
emaus(){return svg(sky('#ff922b','#ffe8cc')+sun(330,140,30,'#fff3bf')+`<path d="M0 200 Q200 170 400 205 L400 300 L0 300Z" fill="#c0eb75"/><path d="M150 300 Q220 230 330 200" stroke="#e9c46a" stroke-width="40" fill="none"/>`+
P(150,262,1.3,{robe:'#e8590c',sash:'#fff',beard:true,arms:'out'})+P(210,262,1.35,Object.assign({arms:'out'},JESUS))+P(270,262,1.3,{robe:'#2f9e44',sash:'#fff',beard:true,arms:'out'})+tree(60,220,1)+emo(210,140,22,'🔥'));},
tome(){return svg(`<rect width="400" height="300" fill="#5c4033"/><rect y="220" width="400" height="80" fill="#8d6e63"/><rect x="40" y="60" width="60" height="100" fill="#3b2c2c"/><polygon points="200,0 140,220 260,220" fill="#fff9db" opacity=".2"/>`+
P(200,262,1.4,Object.assign({arms:'out'},JESUS))+P(280,262,1.2,{robe:'#0c8599',sash:'#fff',beard:true,hair:'#3b2314',arms:'pray',kneel:true})+[[90,262,'#e8590c'],[130,262,'#7048e8'],[350,262,'#c92a2a']].map(([x,y,c])=>P(x,y,1,{robe:c,beard:true,arms:'up'})).join('')+emo(200,150,22,'🕊️'));},
cafepraia(){return svg(sky('#ff922b','#ffe8cc')+sun(80,150,26,'#fff3bf')+waves(160,'#1971c2',6,40)+`<path d="M0 300 Q100 200 400 210 L400 300Z" fill="#e9c46a"/>`+
`<path d="M220 150 L360 150 L345 175 L235 175Z" fill="#8b5a2b"/><g stroke="#e9ecef" stroke-width="1">${[260,280,300].map(x=>`<line x1="${x}" y1="175" x2="${x+5}" y2="205"/>`).join('')}</g>${[255,275,295,285].map((x,i)=>emo(x,195+i%2*6,12,'🐟')).join('')}`+
`<g transform="translate(150 262)"><path d="M-24 10 L24 10" stroke="#5c3a1a" stroke-width="6"/><path d="M-12 8 q-6 -24 4 -34 q4 14 8 8 q6 16 0 26z" fill="#ff922b"/></g><ellipse cx="110" cy="270" rx="12" ry="5" fill="#e9b872"/>`+
P(70,262,1.3,Object.assign({arms:'out'},JESUS))+P(220,240,1,{robe:'#1864ab',sash:'#fff',beard:true,arms:'up'})+P(300,145,.6,{robe:'#e8590c',beard:true,arms:'up'}));}
,
adao(){return svg(sky('#74c0fc','#ebfbee')+sun(330,45,20)+`<path d="M0 210 Q200 180 400 212 L400 300 L0 300Z" fill="#69db7c"/>`+tree(40,215,1.2)+tree(370,205,1)+
P(130,262,1.35,{robe:'#8d6e63',sash:'#74b816',hair:'#3b2314',arms:'out'})+emo(220,240,40,'🦁')+emo(280,232,44,'🦒')+emo(345,250,40,'🐘')+emo(250,280,26,'🐢')+emo(200,120,22,'🐦')+emo(320,160,30,'🦓'));},
arcoiris(){const c=['#ff6b6b','#ffa94d','#ffd43b','#69db7c','#4dabf7','#9775fa'];return svg(sky('#a5d8ff','#e7f5ff')+c.map((k,i)=>`<path d="M20 230 A180 180 0 0 1 380 230" stroke="${k}" stroke-width="12" fill="none" transform="translate(0 ${i*12}) scale(1 ${1-i*0.04})"/>`).join('')+
`<path d="M0 240 Q120 180 220 230 L400 220 L400 300 L0 300Z" fill="#8ce99a"/><path d="M40 200 Q90 180 140 200 L130 215 L50 215Z" fill="#8b5a2b"/><rect x="70" y="188" width="40" height="14" fill="#a0703c"/>`+P(220,262,1.25,{robe:'#e67700',sash:'#fff',beard:true,hair:'#e9ecef',arms:'up'})+`<rect x="280" y="244" width="40" height="18" fill="#adb5bd"/><path d="M296 244 q4 -16 8 0z" fill="#ff922b"/>`+emo(160,120,22,'🕊️'));},
escada(){return svg(sky('#0b1546','#364fc7')+stars(70,33,0,400,0,220)+`<polygon points="250,0 160,250 230,250" fill="#fff9db" opacity=".35"/>`+
Array.from({length:12},(_,i)=>{const y=250-i*21,x=200+i*4;return `<line x1="${x-18}" y1="${y}" x2="${x+18}" y2="${y}" stroke="#ffe066" stroke-width="4"/>`}).join('')+`<line x1="182" y1="250" x2="226" y2="0" stroke="#ffd43b" stroke-width="5"/><line x1="218" y1="250" x2="262" y2="0" stroke="#ffd43b" stroke-width="5"/>`+
P(225,120,.6,ANGEL)+P(240,60,.5,ANGEL)+`<rect y="250" width="400" height="50" fill="#5c4b8a"/><g transform="translate(110 262) rotate(-90)">${P(0,0,.9,{robe:'#e8590c',sash:'#fff',beard:true})}</g><ellipse cx="60" cy="262" rx="14" ry="8" fill="#868e96"/>`+emo(110,225,18,'💤'));},
perdaojose(){return svg(`<rect width="400" height="300" fill="#fff3bf"/><rect y="220" width="400" height="80" fill="#e9c46a"/>${[40,360].map(x=>`<rect x="${x-14}" y="30" width="28" height="190" fill="#f8f0e3"/>`).join('')}<rect x="0" y="20" width="400" height="16" fill="#fab005"/>`+
P(200,262,1.35,{robe:'#fcc419',sash:'#1971c2',hair:'#212529',arms:'hug'})+P(232,262,1.25,{robe:'#2f9e44',sash:'#fff',beard:true,arms:'hug'})+[[90,'#1864ab'],[130,'#c92a2a'],[300,'#7048e8'],[340,'#e8590c']].map(([x,c])=>P(x,262,1.1,{robe:c,beard:true,arms:'out'})).join('')+emo(60,280,22,'🌾')+emo(370,280,22,'🌾')+emo(215,150,24,'💞'));},
pragas(){return svg(sky('#5c3a1a','#e8590c')+`<rect y="200" width="400" height="100" fill="#c92a2a" opacity=".85"/>`+waves(210,'#a61e1e',5,40)+`<path d="M0 260 L400 260 L400 300 L0 300Z" fill="#d4a373"/><path d="M290 60 L310 40 L330 60 L330 200 L290 200Z" fill="#f1e3c6"/><polygon points="250,200 310,90 370,200" fill="#e9c46a"/>`+
P(80,262,1.3,{robe:'#8d6e63',beard:true,hair:'#ced4da',arms:'staff'})+`<line x1="104" y1="170" x2="106" y2="262" stroke="#5c3a1a" stroke-width="4"/>`+
[[160,280],[200,272],[240,284],[280,276],[330,282],[370,274]].map(([x,y])=>emo(x,y,22,'🐸')).join('')+[[150,60],[190,40],[230,70]].map(([x,y])=>emo(x,y,18,'🦗')).join(''));},
miriam(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+waves(150,'#1c7ed6',6,40)+`<path d="M0 200 Q200 180 400 205 L400 300 L0 300Z" fill="#e9c46a"/>`+
P(200,262,1.4,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'up'})+`<circle cx="180" cy="160" r="12" fill="#d4a373" stroke="#8b5a2b" stroke-width="3"/>`+[[90,'#7048e8','#e5dbff'],[140,'#f08c00','#fff3bf'],[270,'#0c8599','#c5f6fa'],[320,'#2f9e44','#d3f9d8']].map(([x,c,s])=>P(x,262,1.1,{robe:c,scarf:s,sash:'#fff',arms:'up'})).join('')+emo(240,120,22,'🎵')+emo(120,130,20,'🎶'));},
tabernaculo(){return svg(sky('#ffd8a8','#fff4e6')+`<path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#e9c46a"/>`+cloud(200,50,1.4,'#fff',.95)+`<polygon points="200,70 180,110 220,110" fill="#fff" opacity=".6"/>`+
`<rect x="60" y="160" width="280" height="80" fill="#f8f9fa" stroke="#dee2e6"/>${Array.from({length:15},(_,i)=>`<rect x="${60+i*19}" y="150" width="4" height="90" fill="#c9a227"/>`).join('')}<rect x="140" y="110" width="120" height="70" fill="#7048e8"/><polygon points="130,112 200,84 270,112" fill="#5f3dc4"/><rect x="185" y="140" width="30" height="40" fill="#c92a2a"/>`+
P(90,262,1.2,{robe:'#8d6e63',beard:true,hair:'#ced4da',arms:'out'})+P(310,262,1.2,{robe:'#1971c2',sash:'#fcc419',beard:true,arms:'hold'})+emo(310,215,18,'💎'));},
raabe(){return svg(sky('#74c0fc','#fff9db')+sun(330,45,20)+`<rect x="0" y="110" width="400" height="190" fill="#c9a26b"/>${Array.from({length:10},(_,i)=>`<rect x="${i*42}" y="96" width="26" height="16" fill="#c9a26b"/>`).join('')}<rect x="150" y="60" width="120" height="60" fill="#e9c46a"/><rect x="190" y="140" width="40" height="40" fill="#5c4033"/>`+
`<path d="M210 180 Q205 230 215 290" stroke="#e03131" stroke-width="5" fill="none"/>`+P(210,175,.8,{robe:'#c92a2a',scarf:'#ffc9c9',sash:'#fff',arms:'out'})+P(180,118,.6,{robe:'#495057',beard:true,arms:'down'})+P(240,118,.6,{robe:'#495057',beard:true,arms:'down'})+`<g fill="#d8f5a2">${[170,200,230,255].map(x=>`<rect x="${x}" y="100" width="14" height="20" rx="4"/>`).join('')}</g>`);},
sansao(){return svg(sky('#ffd8a8','#fff4e6')+sun(60,45,20)+`<path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(360,225,.9)+
P(170,262,1.5,{robe:'#e8590c',sash:'#fcc419',beard:true,hair:'#3b2314',long:true,arms:'up'})+`<path d="M155 168 Q148 200 152 220 M185 168 Q192 200 188 220" stroke="#3b2314" stroke-width="5" fill="none"/>`+emo(270,240,52,'🦁')+emo(170,110,28,'💪'));},
ana(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="200" fill="#f1e3c6"/>`).join('')}<rect y="220" width="400" height="80" fill="#e9c46a"/><polygon points="200,0 130,220 270,220" fill="#fff9db" opacity=".5"/>`+
P(200,262,1.3,{robe:'#4c6ef5',scarf:'#dbe4ff',sash:'#fff',arms:'pray',kneel:true})+P(320,262,1.25,{robe:'#f8f9fa',sash:'#5f3dc4',beard:true,hair:'#f1f3f5',arms:'out'})+P(90,262,1.2,{robe:'#4c6ef5',scarf:'#dbe4ff',sash:'#fff',arms:'hold'})+`<ellipse cx="90" cy="214" rx="14" ry="7" fill="#fff4e6"/><circle cx="80" cy="211" r="5" fill="#e0a370"/>`+emo(200,140,22,'💛'));},
mefibosete(){return svg(`<rect width="400" height="300" fill="#f3d9fa"/><rect y="220" width="400" height="80" fill="#c5a3e0"/><rect x="60" y="180" width="280" height="18" fill="#a0703c"/><rect x="70" y="198" width="10" height="40" fill="#8b5a2b"/><rect x="320" y="198" width="10" height="40" fill="#8b5a2b"/>`+
emo(130,170,22,'🍞')+emo(200,170,22,'🍇')+emo(260,170,22,'🍎')+emo(300,172,18,'🧀')+
P(90,262,1.3,{robe:'#7048e8',sash:'#fcc419',beard:true,arms:'out'})+`<path d="M74 194 L78 182 L84 190 L90 178 L96 190 L102 182 L106 194Z" fill="#fcc419"/>`+P(310,262,1.15,{robe:'#0c8599',sash:'#fff',beard:true,arms:'out'})+`<line x1="335" y1="215" x2="340" y2="262" stroke="#5c3a1a" stroke-width="4"/>`);},
saba(){return svg(sky('#ffc078','#fff4e6')+sun(330,50,24)+`<path d="M0 210 Q200 190 400 212 L400 300 L0 300Z" fill="#e9c46a"/><rect x="20" y="110" width="130" height="110" fill="#f8f0e3"/>${[40,80,120].map(x=>`<rect x="${x-6}" y="110" width="12" height="110" fill="#fcc419"/>`).join('')}<rect x="10" y="100" width="150" height="14" fill="#fab005"/>`+
P(120,262,1.25,{robe:'#7048e8',sash:'#fcc419',beard:true,arms:'out'})+`<path d="M104 194 L108 182 L114 190 L120 178 L126 190 L132 182 L136 194Z" fill="#fcc419"/>`+P(220,262,1.25,{robe:'#e64980',scarf:'#ffd43b',sash:'#fff',arms:'out',skin:'#8d5524'})+emo(300,230,46,'🐪')+emo(360,240,40,'🐪')+emo(250,200,18,'💎'));},
sarepta(){return svg(sky('#ffd8a8','#fff4e6')+sun(330,45,22)+`<path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#d4a373"/><rect x="250" y="120" width="130" height="110" fill="#e9c46a"/><rect x="295" y="170" width="36" height="60" fill="#5c4033"/>`+
P(110,262,1.3,{robe:'#8d6e63',beard:true,hair:'#3b2314',arms:'out'})+P(220,262,1.2,{robe:'#868e96',scarf:'#dee2e6',sash:'#fff',arms:'hold'})+`<g stroke="#8b5a2b" stroke-width="3">${[200,206,212].map(x=>`<line x1="${x}" y1="212" x2="${x+22}" y2="206"/>`).join('')}</g>`+P(260,262,.8,{robe:'#4dabf7',arms:'down'})+emo(170,280,26,'🏺')+emo(60,280,22,'🍞'));},
josias(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="200" fill="#f1e3c6"/>`).join('')}<rect y="220" width="400" height="80" fill="#e9c46a"/><rect x="300" y="160" width="40" height="60" fill="#adb5bd"/>${[0,1,2].map(i=>`<rect x="${300+i*8}" y="${150-i*12}" width="40" height="12" fill="#ced4da"/>`).join('')}`+
P(170,262,.95,{robe:'#7048e8',sash:'#fcc419',arms:'hold'})+`<path d="M157 213 L160 204 L165 210 L170 201 L175 210 L180 204 L183 213Z" fill="#fcc419"/>`+`<g transform="translate(170 214)"><rect x="-22" y="-6" width="44" height="12" fill="#f1e3c6"/><circle cx="-22" cy="0" r="7" fill="#d4a373"/><circle cx="22" cy="0" r="7" fill="#d4a373"/></g>`+
P(90,262,1.25,{robe:'#f8f9fa',sash:'#1971c2',beard:true,hair:'#adb5bd',arms:'out'})+P(260,262,1.2,{robe:'#e8590c',beard:true,arms:'up'})+emo(320,270,22,'🔨'));},
jeremenino(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#94d82d"/>`+
`<g transform="translate(300 220)"><path d="M0 0 Q-6 -50 10 -100" stroke="#8b5a2b" stroke-width="8" fill="none"/>${[[10,-100],[-10,-80],[20,-70],[0,-110],[25,-95],[-15,-100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="9" fill="#fcc2d7"/><circle cx="${x}" cy="${y}" r="3" fill="#fff"/>`).join('')}</g>`+
P(160,262,1.05,{robe:'#1c7ed6',sash:'#fff',arms:'out'})+`<polygon points="200,0 140,180 220,180" fill="#fff9db" opacity=".4"/>`+emo(165,130,22,'✨'));},
esdras(){return svg(sky('#74c0fc','#fff9db')+sun(330,45,20)+`<rect x="0" y="120" width="400" height="40" fill="#c9a26b"/>${Array.from({length:10},(_,i)=>`<rect x="${i*42}" y="108" width="26" height="14" fill="#c9a26b"/>`).join('')}<rect y="200" width="400" height="100" fill="#e9c46a"/><rect x="160" y="175" width="80" height="40" fill="#a0703c"/>`+
P(200,178,1,{robe:'#f8f9fa',sash:'#1971c2',beard:true,hair:'#adb5bd',arms:'hold'})+`<rect x="185" y="140" width="30" height="16" fill="#f1e3c6"/>`+
Array.from({length:14},(_,i)=>P(20+i*28,282+(i%2)*8,.55,{robe:['#e8590c','#1864ab','#2f9e44','#7048e8','#c92a2a','#0c8599','#e64980'][i%7],beard:i%2===0,arms:i%3?'up':'down'})).join('')+emo(60,190,22,'🌿')+emo(340,190,22,'🌿'));}
,
sogra(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="230" width="400" height="70" fill="#d4a373"/><rect x="300" y="40" width="70" height="60" fill="#ffa94d"/><rect x="40" y="200" width="150" height="30" rx="6" fill="#a0703c"/><rect x="40" y="190" width="40" height="16" rx="6" fill="#f1f3f5"/>`+
P(140,262,1.2,{robe:'#e64980',scarf:'#ffdeeb',sash:'#fff',arms:'out'})+P(210,262,1.35,Object.assign({arms:'out'},JESUS))+P(300,262,1.15,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'up'})+P(350,262,1.1,{robe:'#2f9e44',sash:'#fff',beard:true,arms:'up'})+emo(140,150,22,'✨'));},
oficial(){return svg(sky('#74c0fc','#fff9db')+sun(60,45,20)+`<path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#c0eb75"/><path d="M-10 300 Q200 230 420 240" stroke="#e9c46a" stroke-width="30" fill="none"/>`+
P(120,262,1.3,{robe:'#7048e8',sash:'#fcc419',beard:true,hair:'#212529',arms:'up'})+P(240,262,1.15,{robe:'#e8590c',sash:'#fff',arms:'out'})+P(290,262,1.15,{robe:'#0c8599',sash:'#fff',arms:'out'})+emo(340,240,40,'🐴')+emo(200,140,26,'💌'));},
maoseca(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,140,260,360].map(x=>`<rect x="${x-10}" y="40" width="20" height="180" fill="#f1e3c6"/>`).join('')}<rect y="220" width="400" height="80" fill="#e9c46a"/>`+
P(150,262,1.35,Object.assign({arms:'out'},JESUS))+P(240,262,1.3,{robe:'#e67700',sash:'#fff',beard:true,hair:'#3b2314',arms:'up'})+[[60,'#495057'],[340,'#495057'],[380,'#5f3dc4']].map(([x,c])=>P(x,262,1,{robe:c,beard:true,arms:'down'})).join('')+emo(258,150,24,'✋')+emo(220,140,16,'✨'));},
efata(){return svg(sky('#74c0fc','#ebfbee')+sun(330,45,20)+`<path d="M0 220 Q200 200 400 222 L400 300 L0 300Z" fill="#94d82d"/>`+tree(370,215,1)+
P(160,262,1.35,Object.assign({arms:'up'},JESUS))+P(240,262,1.3,{robe:'#1c7ed6',sash:'#fff',beard:true,arms:'out'})+emo(275,150,22,'🎵')+emo(300,125,18,'🎶')+emo(160,90,20,'☁️')+`<g opacity=".5">${Array.from({length:6},(_,i)=>P(20+i*14,250,.5,{robe:'#adb5bd',face:false})).join('')}</g>`);},
sirofenicia(){return svg(sky('#a5d8ff','#fff4e6')+waves(190,'#339af0',5,40)+`<path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#e9c46a"/>`+palm(30,225,.8)+
P(160,262,1.35,Object.assign({arms:'out'},JESUS))+P(240,262,1.2,{robe:'#c2255c',scarf:'#ffdeeb',sash:'#fcc419',arms:'pray',kneel:true})+[[320,'#1864ab'],[360,'#2f9e44']].map(([x,c])=>P(x,262,1.05,{robe:c,beard:true,arms:'out'})).join('')+emo(230,150,20,'⭐'));},
malco(){return svg(sky('#0b1546','#1e2a5a')+stars(40,91,0,400,0,140)+`<circle cx="340" cy="50" r="16" fill="#fff6c9"/><path d="M0 220 Q200 205 400 222 L400 300 L0 300Z" fill="#2b4d2f"/>`+tree(40,225,1.1)+tree(370,215,1)+
P(170,262,1.35,Object.assign({arms:'out'},JESUS))+P(240,262,1.15,{robe:'#868e96',sash:'#495057',beard:true,arms:'up',kneel:true})+P(100,262,1.15,{robe:'#1864ab',sash:'#fff',beard:true,hair:'#212529',arms:'down'})+
[[300,'#495057'],[340,'#495057']].map(([x,c])=>P(x,262,1,{robe:c,beard:true,arms:'up'})).join('')+emo(305,185,18,'🔥')+emo(345,185,18,'🔥')+emo(240,170,18,'✨'));},
quatromil(){return svg(sky('#74c0fc','#ebfbee')+sun(60,45,20)+`<path d="M0 180 Q200 130 400 185 L400 300 L0 300Z" fill="#94d82d"/>`+
(()=>{let s='',r=5;const rnd=()=>{r=(r*9301+49297)%233280;return r/233280};for(let i=0;i<34;i++){const x=rnd()*400,y=170+rnd()*40;s+=`<rect x="${x-5}" y="${y}" width="10" height="13" rx="4" fill="${['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44'][i%5]}"/><circle cx="${x}" cy="${y-3}" r="4" fill="${['#f1c27d','#c68642','#e0ac69','#8d5524'][i%4]}"/>`;}return s;})()+
P(200,262,1.35,Object.assign({arms:'up'},JESUS))+Array.from({length:7},(_,i)=>emo(40+i*50+(i>2?60:0),282,22,'🧺')).join('')+emo(170,195,18,'🍞')+emo(230,195,18,'🐟'));},
lirios(){return svg(sky('#74c0fc','#ebfbee')+sun(330,45,20)+`<path d="M0 200 Q200 170 400 205 L400 300 L0 300Z" fill="#94d82d"/>`+
Array.from({length:18},(_,i)=>emo(20+(i%9)*45,240+Math.floor(i/9)*30,24,i%3?'🌼':'🌸')).join('')+P(200,230,1.1,Object.assign({arms:'out'},JESUS))+emo(80,100,22,'🐦')+emo(120,80,18,'🐦')+emo(300,110,20,'🐦'));},
salluz(){return svg(sky('#0b1546','#3b5bdb')+stars(40,51,0,400,0,120)+`<path d="M0 220 Q200 120 400 220 L400 300 L0 300Z" fill="#2b4d2f"/><g>${[[160,170],[190,160],[220,165],[250,172],[205,145]].map(([x,y])=>`<rect x="${x-12}" y="${y-14}" width="24" height="22" fill="#f1e3c6"/><rect x="${x-4}" y="${y-8}" width="8" height="8" fill="#ffd43b"/>`).join('')}</g>`+
`<circle cx="205" cy="160" r="70" fill="#ffd43b" opacity=".15"/>`+P(90,262,1.3,Object.assign({arms:'out'},JESUS))+emo(310,250,36,'🪔')+emo(360,265,30,'🧂')+`<circle cx="310" cy="240" r="30" fill="#ffd43b" opacity=".25"/>`);},
dracma(){return svg(`<rect width="400" height="300" fill="#fff4e6"/><rect y="220" width="400" height="80" fill="#d4a373"/><rect x="300" y="50" width="70" height="60" fill="#5c7cfa"/><circle cx="90" cy="130" r="40" fill="#ffd43b" opacity=".25"/>`+emo(90,140,28,'🪔')+
P(200,262,1.35,{robe:'#c2255c',scarf:'#ffdeeb',sash:'#fff',arms:'out'})+`<line x1="225" y1="210" x2="270" y2="270" stroke="#8b5a2b" stroke-width="4"/><path d="M262 262 L286 276 L280 286 L258 272Z" fill="#e9c46a"/>`+`<circle cx="310" cy="280" r="8" fill="#ced4da" stroke="#868e96" stroke-width="2"/>`+emo(310,255,16,'✨')+
`<g fill="#ced4da" stroke="#868e96">${Array.from({length:9},(_,i)=>`<circle cx="${40+i*12}" cy="210" r="5"/>`).join('')}</g><rect x="30" y="214" width="120" height="8" fill="#8b5a2b"/>`);},
virgens(){return svg(sky('#0b1546','#1e2a5a')+stars(50,71,0,400,0,160)+`<circle cx="60" cy="50" r="18" fill="#fff6c9"/><rect y="220" width="400" height="80" fill="#3b2c5e"/><rect x="300" y="110" width="90" height="110" fill="#e9c46a"/><rect x="330" y="160" width="30" height="60" fill="#ffd43b"/>`+
Array.from({length:10},(_,i)=>{const x=30+i*28,lit=i<5;return P(x,262,.8,{robe:['#e64980','#7048e8','#1c7ed6','#f08c00','#2f9e44'][i%5],scarf:'#fff3bf',sash:'#fff',arms:'hold'})+(lit?`<circle cx="${x+4}" cy="220" r="9" fill="#ffd43b" opacity=".5"/><circle cx="${x+4}" cy="222" r="3" fill="#ff922b"/>`:`<circle cx="${x+4}" cy="222" r="3" fill="#495057"/>`)}).join(''));},
banquete(){return svg(`<rect width="400" height="300" fill="#fff3bf"/><rect y="230" width="400" height="70" fill="#e9c46a"/><rect x="40" y="180" width="320" height="16" fill="#a0703c"/>`+
['🍗','🍞','🍇','🍰','🍎','🧀','🍗'].map((e,i)=>emo(60+i*47,170,22,e)).join('')+
Array.from({length:8},(_,i)=>P(40+i*46,266,.85,{robe:['#e03131','#1c7ed6','#f08c00','#9c36b5','#2f9e44','#0c8599','#e64980','#868e96'][i],beard:i%2===0,arms:'up',skin:['#f1c27d','#c68642','#8d5524','#e0ac69'][i%4]})).join('')+emo(200,80,30,'🎉')+emo(80,70,22,'💌'));},
publicano(){return svg(`<rect width="400" height="300" fill="#fff4e6"/>${[40,360].map(x=>`<rect x="${x-14}" y="20" width="28" height="200" fill="#f1e3c6"/>`).join('')}<rect y="220" width="400" height="80" fill="#e9c46a"/><rect x="160" y="60" width="80" height="140" fill="#fcc419" opacity=".4"/>`+
P(170,262,1.35,{robe:'#5f3dc4',sash:'#fcc419',beard:true,hair:'#212529',arms:'up'})+`<rect x="156" y="164" width="28" height="8" fill="#fff"/>`+P(330,262,1.15,{robe:'#868e96',sash:'#495057',beard:true,arms:'pray',kneel:true})+emo(330,160,22,'💛'));},
ricoinsensato(){return svg(sky('#ffc078','#fff4e6')+sun(60,45,22)+`<path d="M0 210 Q200 190 400 212 L400 300 L0 300Z" fill="#fab005"/>`+
Array.from({length:12},(_,i)=>emo(20+i*33,262+(i%2)*12,18,'🌾')).join('')+`<rect x="230" y="120" width="70" height="90" fill="#a0522d"/><polygon points="222,122 265,92 308,122" fill="#7f3b14"/><rect x="310" y="90" width="80" height="120" fill="#c0392b"/><polygon points="302,92 350,58 398,92" fill="#922b21"/><rect x="335" y="150" width="30" height="60" fill="#5c3a1a"/>`+
P(140,262,1.35,{robe:'#7048e8',sash:'#fcc419',beard:true,arms:'out'})+emo(140,150,22,'💰'));}

};
const cache={};
return {svg:(k)=>S[k](), uri:(k)=>cache[k]||(cache[k]='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(S[k]()))};
})();
