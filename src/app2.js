// ===== Aventura na Bíblia — v2 (jogo) =====
// Tudo fica salvo apenas neste aparelho. Nenhum dado é enviado para servidor.
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const app = $('#app');
const KEY = 'aventura-biblia-v1';
const MAXH = 7, REGEN_MIN = 30; // 7 corações de energia
const BIG = { C: 7, R: 4 }; // quebra-cabeça grande: 28 peças
const AGE = {
 '4-6': { t: 30, nq: 3, ord: 70, vchunks: 4, vt: 70, bk: 60, nbk: 4, pairs: 4, catchMs: 1000, speed: 110, ws: 6, wn: 3, dirs: 2, jig: [3, 3], jt: 150, tf: 9, mt: 60 },
 '7-9': { t: 20, nq: 5, ord: 50, vchunks: 5, vt: 55, bk: 45, nbk: 5, pairs: 6, catchMs: 750, speed: 160, ws: 8, wn: 4, dirs: 3, jig: [4, 3], jt: 120, tf: 7, mt: 45 },
 '10-12': { t: 14, nq: 5, ord: 40, vchunks: 6, vt: 45, bk: 35, nbk: 6, pairs: 6, catchMs: 600, speed: 210, ws: 9, wn: 5, dirs: 4, jig: [4, 4], jt: 100, tf: 5, mt: 35 } };
STORIES.forEach(s => Object.assign(s, EXTRA[s.id]));

// ---------- armazenamento local ----------
let mem = null;
function load() { try { const r = localStorage.getItem(KEY); if (r) return JSON.parse(r); } catch (e) {} return mem; }
function save() { mem = st; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const dayNum = s => Math.floor(new Date(s + 'T12:00:00').getTime() / 864e5);
function fresh() { return { v: 2, name: '', avatar: '🦁', age: '7-9', hearts: MAXH, heartTs: Date.now(), pieces: 3, big: { i: 0, placed: [], n: 28 }, bigDone: [], stories: {}, best: {}, xp: 0, streak: 0, lastDay: '', verseDay: '', time: { d: '', s: 0, extra: 0 }, limit: 30, sound: true, voice: true, correct: 0, played: 0, coins: 50, owned: ['ovelha', 'leao'], char: 'ovelha', eq: {} }; }
let st = load() || fresh();

if (st.v === 2 && st.coins === undefined) { Object.assign(st, { coins: 50, owned: ['ovelha', 'leao'], char: 'ovelha', eq: {} }); save(); }
if (st.v !== 2) { st = Object.assign(fresh(), { name: st.name, avatar: st.avatar, age: st.age, xp: st.xp || 0, streak: st.streak || 0, lastDay: st.lastDay || '', stories: st.stories || {}, pieces: st.pieces || 3, limit: st.limit ?? 30, sound: st.sound ?? true }); save(); }
function ensure() {
if (st.big && st.big.n !== BIG.C * BIG.R) { st.big = { i: st.big.i || 0, placed: [], n: BIG.C * BIG.R }; }
 st.mem = st.mem || {}; st.vers = st.vers || {};
 st.ctl = Object.assign({ limitWd: st.limit ?? 30, limitWe: st.limit ?? 45, from: 7, to: 21, hours: false, pauseEvery: 0, pauseLen: 5, pin: null, rec: null, tamper: [], hist: {} }, st.ctl || {});
 st.day = st.day || {}; st.exam = st.exam || {}; st.learn = st.learn || {};
 if (!st.migJ) { const old = Object.keys(st.exam || {}).filter(k => /^i\d+$/.test(k)); if (old.length) { const best = Math.max(...old.map(k => +st.exam[k] || 0)); ISLANDS.forEach(isl => { if (isl.stories.every(id => st.stories[id] && st.stories[id].stars >= 1)) st.exam[isl.id] = Math.max(st.exam[isl.id] || 0, Math.min(best, 3) || 1); }); old.forEach(k => delete st.exam[k]); } st.migJ = 1; }
 for (const k in st.exam) { const v = +st.exam[k]; st.exam[k] = v >= 1 && v <= 3 ? Math.floor(v) : 0; if (!st.exam[k]) delete st.exam[k]; }
}
ensure();

// ---------- utilidades ----------
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const level = () => Math.floor(Math.sqrt(st.xp / 40)) + 1;
const lvlPct = () => { const l = level(), a = 40 * (l - 1) ** 2, b = 40 * l ** 2; return Math.round((st.xp - a) / (b - a) * 100); };
const bookName = code => (BOOKS.find(b => b[0] === code) || [0, code])[1];
const refLabel = r => { const [b, cv] = r.split(' '); return bookName(b) + ' ' + cv; };
const totalStars = () => Object.values(st.stories).reduce((a, b) => a + b.stars, 0);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function toast(t, ms = 2000) { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), ms); }
function confetti() { const c = ['#ffc93c', '#ff4d6d', '#2fbf71', '#4c6ef5', '#9775fa', '#fff']; for (let i = 0; i < 80; i++) { const e = document.createElement('i'); e.className = 'conf'; e.style.left = Math.random() * 100 + 'vw'; e.style.background = c[i % c.length]; e.style.animationDuration = 1.6 + Math.random() * 1.6 + 's'; e.style.animationDelay = Math.random() * .4 + 's'; e.style.borderRadius = i % 3 ? '2px' : '50%'; document.body.appendChild(e); setTimeout(() => e.remove(), 3800); } }
function floatText(x, y, t, c = '#2fbf71') { const d = document.createElement('div'); d.className = 'float'; d.textContent = t; d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.color = c; document.body.appendChild(d); setTimeout(() => d.remove(), 900); }

let ac = null;
function beep(type) { if (!st.sound) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); const seq = { ok: [[660, .08], [880, .12]], no: [[200, .16]], win: [[523, .1], [659, .1], [784, .1], [1046, .3]], tap: [[520, .035]], piece: [[740, .05], [988, .09]], flip: [[380, .04]], pop: [[900, .05]] }[type] || [[440, .1]]; let t = ac.currentTime; seq.forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type === 'no' ? 'square' : 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(type === 'no' ? .08 : .16, t); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d); t += d; }); } catch (e) {} }
function speak(text) { if (!('speechSynthesis' in window)) { toast('Este aparelho não tem leitura em voz alta.'); return; } speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(text); u.lang = 'pt-BR'; u.rate = .95; const vs = speechSynthesis.getVoices(); const v = vs.find(v => /pt[-_]BR/i.test(v.lang)) || vs.find(v => /^pt/i.test(v.lang)); if (v) u.voice = v; speechSynthesis.speak(u); }
function stopSpeak() { try { speechSynthesis.cancel(); } catch (e) {} }

// ---------- energia ----------
function regen() { if (st.hearts >= MAXH) { st.heartTs = Date.now(); return; } const per = REGEN_MIN * 60e3, n = Math.floor((Date.now() - st.heartTs) / per); if (n > 0) { st.hearts = Math.min(MAXH, st.hearts + n); st.heartTs += n * per; if (st.hearts >= MAXH) st.heartTs = Date.now(); save(); } }
function nextHeartIn() { const ms = REGEN_MIN * 60e3 - (Date.now() - st.heartTs); const m = Math.max(0, Math.floor(ms / 60e3)), s = Math.max(0, Math.floor(ms / 1e3) % 60); return m + ':' + String(s).padStart(2, '0'); }
function useHeart() { regen(); if (st.hearts <= 0) { modal(`<div class="big">💤</div><h2>Sem energia agora</h2><p>Um novo coração chega em <b>${nextHeartIn()}</b>.</p><p>Enquanto isso: monte o quebra-cabeça ou leia o versículo do dia para ganhar energia!</p><button class="btn" data-close>Entendi</button>`); beep('no'); return false; } if (st.hearts === MAXH) st.heartTs = Date.now(); st.hearts--; save(); return true; }
function addXP(n) { const l = level(); st.xp += n; save(); if (level() > l) setTimeout(() => { beep('win'); confetti(); modal(`<div class="big bounce">🏅</div><h2>Nível ${level()}!</h2><p>Você está crescendo na Palavra de Deus!</p><button class="btn" data-close>Oba!</button>`); }, 900); }

function addCoins(n, why) { st.coins += n; save(); renderTop(); if (why) toast(`🪙 +${n} moedas — ${why}`); }
const head = (sz = 44) => `<span class="hd" style="width:${sz}px;height:${sz}px">${avatarSVG(st.char, st.eq, 'head')}</span>`;
const body = () => avatarSVG(st.char, st.eq, 'full');

// ---------- tempo de tela, horários, pausas e proteção contra burlas ----------
let lockOn = null, tamperSession = false, sess = 0, pauseUntil = 0;
const isWeekend = () => [0, 6].includes(new Date().getDay());
const todayLimit = () => isWeekend() ? st.ctl.limitWe : st.ctl.limitWd;
const fmtMin = s => Math.floor(s / 60) + ' min';
function logTamper(tipo) { const t = st.ctl.tamper; t.unshift({ when: new Date().toLocaleString('pt-BR'), tipo }); t.length = Math.min(t.length, 20); save(); }
function lockReason() {
 const now = Date.now();
 if (pauseUntil > now) return 'pause';
 const lim = todayLimit(); if (lim && st.time.s >= (lim + st.time.extra) * 60) return 'limit';
 if (st.ctl.hours && !(st.ctl.hoursOk > now)) { const h = new Date().getHours(); if (h < st.ctl.from || h >= st.ctl.to) return 'hours'; }
 return null;
}
function showLock(r) {
 if (lockOn === r) { if (r === 'pause') { const e = $('#lkt'); if (e) { const s = Math.max(0, Math.ceil((pauseUntil - Date.now()) / 1000)); e.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } } return; }
 hideLock(); lockOn = r; stopGame(); stopSpeak(); closeModal();
 const M = { limit: ['🌙', 'Hora de descansar!', 'Você já jogou o tempo combinado para hoje. Que tal brincar lá fora, ajudar em casa ou contar a história de hoje para alguém? Volte amanhã! 😊'],
  hours: ['⏰', 'Fora do horário combinado', `O app pode ser usado das ${st.ctl.from}h às ${st.ctl.to}h. Até mais tarde! 😊`],
  pause: ['👀', 'Pausa para descansar', 'Descanse os olhos, beba água e se alongue um pouquinho! O jogo volta em <b id="lkt">5:00</b>.'] }[r];
 const d = document.createElement('div'); d.className = 'lockscr'; d.id = 'lock';
 d.innerHTML = `<div class="modal"><div class="big">${M[0]}</div><h2>${M[1]}</h2><p>${M[2]}</p><button class="btn ghost" id="lkp">🔒 Responsável: liberar</button></div>`;
 document.body.appendChild(d);
 $('#lkp').onclick = () => parentGate(() => {
  if (r === 'pause') { pauseUntil = 0; sess = 0; hideLock(); return; }
  modal(`<div class="big">🔓</div><h2>Liberar mais tempo</h2><div class="opts">${[15, 30, 60].map(m => `<button data-x="${m}">+${m} min</button>`).join('')}</div><button class="btn ghost" data-close>Cancelar</button>`);
  $$('[data-x]').forEach(b => b.onclick = () => { const m = +b.dataset.x; if (r === 'limit') st.time.extra += m; else st.ctl.hoursOk = Date.now() + m * 60e3; save(); closeModal(); hideLock(); mapScreen(); });
 });
}
function hideLock() { const e = $('#lock'); if (e) e.remove(); lockOn = null; }
function tick() {
 if (document.hidden || !st.name) return;
 const now = Date.now();
 if (st.lastTs) { const dl = now - st.lastTs; if (dl < -60e3) { logTamper('Relógio do aparelho voltou para trás'); tamperSession = true; st.heartTs = now; } else if (dl > 10 * 60e3) { logTamper('Relógio do aparelho foi adiantado'); tamperSession = true; st.heartTs = now; } }
 if (st.maxTs && now < st.maxTs - 5 * 60e3 && !tamperSession) { logTamper('Data/hora do aparelho mais antiga que o último uso'); tamperSession = true; }
 st.lastTs = now; st.maxTs = Math.max(st.maxTs || 0, now);
 const d = tamperSession && st.time.d ? st.time.d : today();
 if (st.time.d !== d) st.time = { d, s: 0, extra: 0 };
 if (!lockOn) { st.time.s++; sess++; }
 st.ctl.hist[d] = st.time.s; const ks = Object.keys(st.ctl.hist).sort(); while (ks.length > 14) delete st.ctl.hist[ks.shift()];
 if (st.ctl.pauseEvery && sess >= st.ctl.pauseEvery * 60 && !pauseUntil) { pauseUntil = now + st.ctl.pauseLen * 60e3; sess = 0; }
 if (pauseUntil && pauseUntil <= now) { pauseUntil = 0; if (lockOn === 'pause') { hideLock(); toast('Pausa terminada! Bom jogo! 🎉'); } }
 if (st.time.s % 10 === 0) save();
 if (st.time.s % 5 === 0) renderTop();
 const r = lockReason(); if (r) showLock(r); else if (lockOn) hideLock();
}
setInterval(tick, 1000);

// ---------- modais ----------
function modal(html, closable = true, cls = '') { closeModal(); const o = document.createElement('div'); o.className = 'ov'; o.id = 'ov'; o.innerHTML = `<div class="modal ${cls}">${html}</div>`; o.addEventListener('click', e => { if (e.target.closest('[data-close]') || (closable && e.target === o)) closeModal(); }); document.body.appendChild(o); return o; }
function closeModal() { const o = $('#ov'); if (o) o.remove(); }
function keypad(title, sub, len, onDone, extra = '') {
 let v = '';
 modal(`<div class="big">👨‍👩‍👧</div><h2>${title}</h2><p>${sub}</p><div class="pinbox" id="pb">${'<i></i>'.repeat(len)}</div><div class="keypad">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, 'OK'].map(k => `<button data-k="${k}">${k}</button>`).join('')}</div>${extra}<button class="btn ghost" data-close>Cancelar</button>`);
 const draw = () => $$('#pb i').forEach((e, i) => e.classList.toggle('on', i < v.length));
 $$('[data-k]').forEach(btn => btn.onclick = () => { const k = btn.dataset.k; if (k === '⌫') v = v.slice(0, -1); else if (k === 'OK') { if (v.length === len) { const x = v; v = ''; draw(); onDone(x); } } else if (v.length < len) { v += k; if (v.length === len) { draw(); const x = v; v = ''; setTimeout(() => { draw(); onDone(x); }, 120); return; } } draw(); });
}
const shakePin = () => { const e = $('#pb'); if (e) { e.classList.add('shake'); setTimeout(() => e && e.classList.remove('shake'), 400); } };
const QUESTIONS = ['Qual o nome do seu primeiro professor ou professora?', 'Em que cidade você nasceu?', 'Qual o nome da sua avó (mãe da sua mãe)?', 'Qual era o nome do seu primeiro animal de estimação?', 'Qual o nome da rua onde você morou na infância?', 'Qual a sua comida favorita?'];
const normAns = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
function setupQuestion(ok) {
 let q = st.ctl.q ?? 0;
 modal(`<div class="big">🔐</div><h2>Pergunta de segurança</h2><p>Se um dia esquecer o PIN, é só responder esta pergunta. Escolha uma que a criança <b>não saiba</b> a resposta.</p><div class="qlist">${QUESTIONS.map((t, k) => `<button data-q="${k}" class="${k === q ? 'on' : ''}">${t}</button>`).join('')}</div><input class="inp" id="qa" placeholder="Sua resposta" maxlength="40"><button class="btn green" id="qok">Salvar</button>`, false);
 $$('[data-q]').forEach(b => b.onclick = () => { q = +b.dataset.q; $$('[data-q]').forEach(x => x.classList.toggle('on', x === b)); });
 $('#qok').onclick = () => { const v = normAns($('#qa').value); if (v.length < 2) { toast('Escreva a resposta.'); return; } st.ctl.q = q; st.ctl.ans = v; delete st.ctl.rec; save(); closeModal(); toast('✅ PIN e pergunta de segurança salvos!'); ok && ok(); };
}
function setupPin(ok, change) {
 keypad(change ? 'Novo PIN' : 'Crie o PIN dos responsáveis', 'Escolha 4 números que só os adultos saibam. Ele protege o tempo de tela e as configurações.', 4, p1 => {
  keypad('Confirme o PIN', 'Digite os mesmos 4 números de novo.', 4, p2 => {
   if (p1 !== p2) { toast('Os PINs não são iguais. Tente de novo.'); setupPin(ok, change); return; }
   st.ctl.pin = p1; save();
   if (change && st.ctl.ans) { closeModal(); toast('✅ PIN trocado!'); ok && ok(); } else setupQuestion(ok);
  });
 });
}
function parentGate(ok) {
 if (!st.ctl.pin) return setupPin(ok);
 if ((st.ctl.lockUntil || 0) > Date.now()) { modal(`<div class="big">⏳</div><h2>Muitas tentativas</h2><p>Aguarde 1 minuto e tente de novo.</p><button class="btn" data-close>Ok</button>`); return; }
 keypad('Área dos responsáveis', 'Digite o PIN de 4 números.', 4, p => {
  if (p === st.ctl.pin) { st.ctl.fails = 0; save(); closeModal(); ok(); return; }
  st.ctl.fails = (st.ctl.fails || 0) + 1; beep('no'); shakePin();
  if (st.ctl.fails >= 5) { st.ctl.fails = 0; st.ctl.lockUntil = Date.now() + 60e3; logTamper('5 tentativas erradas de PIN'); save(); closeModal(); toast('Muitas tentativas. Aguarde 1 minuto.'); }
 }, `<button class="btn ghost" id="forgot">Esqueci o PIN</button>`);
 $('#forgot').onclick = () => { if (!st.ctl.ans) { modal(`<div class="big">🔑</div><h2>Recuperar o PIN</h2><p>Ainda não há pergunta de segurança cadastrada. Para recomeçar, apague os dados do app nas configurações do celular.</p><button class="btn" data-close>Ok</button>`); return; } modal(`<div class="big">🔑</div><h2>Recuperar o PIN</h2><p>${QUESTIONS[st.ctl.q || 0]}</p><input class="inp" id="rc" maxlength="40" placeholder="Sua resposta"><button class="btn green" id="rcok">Continuar</button><button class="btn ghost" data-close>Cancelar</button>`); $('#rcok').onclick = () => { if (normAns($('#rc').value) === st.ctl.ans) { closeModal(); setupPin(ok, true); } else { st.ctl.fails = (st.ctl.fails || 0) + 1; if (st.ctl.fails >= 5) { st.ctl.fails = 0; st.ctl.lockUntil = Date.now() + 60e3; logTamper('5 respostas erradas na pergunta de segurança'); closeModal(); } save(); toast('Resposta incorreta.'); beep('no'); } }; };
}

const hoje = () => { const s = new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); return s.charAt(0).toUpperCase() + s.slice(1); };
// ---------- estrutura de telas ----------
let tab = 'map';
function renderTop() { const t = $('#top'); if (!t) return; regen(); t.innerHTML = `<button class="me" id="me"><span class="av">${head(40)}</span><span class="lv">${level()}</span></button><div class="chip h">❤️ ${st.hearts}${st.hearts < MAXH ? `<small>${nextHeartIn()}</small>` : ''}</div><div class="chip p">🧩 ${st.pieces}</div><div class="chip c">🪙 ${st.coins}</div><button class="gear" id="gear">⚙️</button><div class="date">📅 ${hoje()}</div>`; $('#gear').onclick = () => parentGate(parents); $('#me').onclick = profile; }
function shell(html, cur) {
 stopGame(); stopSpeak(); tab = cur;
 app.innerHTML = `<div class="top" id="top"></div><main class="scr">${html}</main><nav class="nav">${[['map', '🗺️', 'Mapa'], ['games', '🎮', 'Jogos'], ['puzzle', '🧩', 'Quebra-cabeça'], ['shop', '🛍️', 'Loja'], ['verse', '✨', 'Versículo']].map(([k, i, l]) => `<button data-tab="${k}" class="${k === cur ? 'on' : ''}"><span>${i}</span>${l}${k === 'verse' && st.verseDay !== today() ? '<b class="dot"></b>' : ''}${k === 'puzzle' && st.pieces ? '<b class="dot"></b>' : ''}</button>`).join('')}</nav>`;
 renderTop(); $$('[data-tab]').forEach(b => b.onclick = () => { beep('tap'); go(b.dataset.tab); }); window.scrollTo(0, 0);
}
function go(t) { ({ map: mapScreen, games: gamesScreen, puzzle: puzzleScreen, shop: shopScreen, verse: verseScreen })[t](); }

// ---------- boas-vindas ----------
function onboarding() {
 let av = st.char, age = st.age;
 app.innerHTML = `<div class="onb"><div class="logo bounce">📖</div><h1>Aventura<br>na Bíblia</h1><div class="card">
 <p class="lbl">Como você quer ser chamado?</p><input class="inp" id="nm" maxlength="16" placeholder="Seu apelido">
 <p class="lbl">Escolha seu bichinho</p><div class="opts av">${Object.keys(CHARS).filter(k => !CHARS[k].price).map(k => `<button data-a="${k}" class="${k === av ? 'on' : ''}"><span class="hd big">${avatarSVG(k, {}, 'head')}</span><small>${CHARS[k].name}</small></button>`).join('')}</div><p class="note">Mais bichinhos e roupas na 🛍️ Loja!</p>
 <p class="lbl">Qual a sua idade?</p><div class="opts">${Object.keys(AGE).map(k => `<button data-g="${k}" class="${k === age ? 'on' : ''}">${k} anos</button>`).join('')}</div>
 <button class="btn green" id="go">▶ Começar a aventura!</button><p class="note" style="margin-top:12px;text-align:center">🔒 O apelido fica só neste aparelho. O app não coleta nenhum dado.</p></div></div>`;
 $$('[data-a]').forEach(b => b.onclick = () => { av = b.dataset.a; $$('[data-a]').forEach(x => x.classList.toggle('on', x === b)); beep('tap'); });
 $$('[data-g]').forEach(b => b.onclick = () => { age = b.dataset.g; $$('[data-g]').forEach(x => x.classList.toggle('on', x === b)); beep('tap'); });
 $('#go').onclick = () => { const n = $('#nm').value.trim(); if (!n) { $('#nm').classList.add('shake'); setTimeout(() => $('#nm').classList.remove('shake'), 400); return; } st.name = n; st.char = av; st.age = age; save(); mapScreen(); };
}

// ---------- baú diário ----------
const greet = () => { const h = new Date().getHours(); return h < 5 || h >= 18 ? 'Boa noite' : h < 12 ? 'Bom dia' : 'Boa tarde'; };
function daily() {
 const d = today(); if (st.lastDay === d) return;
 if (st.lastDay && d < st.lastDay) { logTamper('Data do aparelho anterior ao último baú'); return; }
 if (tamperSession) return;
 const y = today(new Date(Date.now() - 864e5));
 st.streak = st.lastDay === y ? st.streak + 1 : 1; st.lastDay = d; st.hearts = MAXH; st.heartTs = Date.now();
 const bonus = st.streak % 7 === 0 ? 10 : 0, n = 3 + bonus, cn = 20 + (bonus ? 50 : 0); st.pieces += n; st.coins += cn; save(); renderTop();
 const k = ((st.streak - 1) % 7) + 1;
 modal(`<h2>${greet()}, ${esc(st.name)}!</h2><p>Seu baú do dia chegou. Toque para abrir!</p><button class="chest" id="chest">🎁</button><div class="week">${[1, 2, 3, 4, 5, 6, 7].map(i => `<span class="${i <= k ? 'on' : ''}">${i === 7 ? '🎁' : i}</span>`).join('')}</div><p>🔥 ${st.streak} dia${st.streak > 1 ? 's' : ''} seguido${st.streak > 1 ? 's' : ''}! No 7º dia o baú vem com prêmio extra!</p>`, false);
 $('#chest').onclick = () => { beep('win'); confetti(); $('#chest').outerHTML = `<div class="reward pop">🧩 +${n} peças &nbsp; 🪙 +${cn} moedas<br>❤️ Energia cheia!</div><button class="btn" data-close>Vamos jogar!</button>`; };
}

// ---------- missões do dia ----------
const MISSIONS = [{ k: 'fase', n: 1, t: 'Complete 1 fase do mapa', i: '🗺️' }, { k: 'vers', n: 2, t: 'Monte 2 versículos (100 Versículos)', i: '📜' }, { k: 'catchPts', n: 15, t: 'Faça 15 pontos no Pega-Pega', i: '🧺' }, { k: 'memLv', n: 1, t: 'Passe 1 nível da Memória', i: '🃏' }, { k: 'verse', n: 1, t: 'Leia o versículo do dia', i: '✨' }, { k: 'piece', n: 3, t: 'Coloque 3 peças no quebra-cabeça', i: '🧩' }, { k: 'games', n: 3, t: 'Jogue 3 jogos rápidos', i: '🎮' }];
function dayData() { const d = today(); if (st.day.d !== d) st.day = { d, claimed: [] }; return st.day; }
function todayMissions() { const n = dayNum(today()), a = n % 7, b = (n * 3 + 1) % 7, c = (n * 5 + 3) % 7, s = [...new Set([a, b, c])]; for (let k = 0; s.length < 3; k++) if (!s.includes(k)) s.push(k); return s.map(i => MISSIONS[i]); }
function mission(k, v, max) { const d = dayData(); d[k] = max ? Math.max(d[k] || 0, v) : (d[k] || 0) + v; save(); const m = todayMissions().find(x => x.k === k); if (m && d[k] >= m.n && !d.claimed.includes(k) && !(d['tt' + k])) { d['tt' + k] = 1; setTimeout(() => toast(`🎯 Missão cumprida: ${m.t}! Resgate no mapa.`), 1500); } }
function missionsDone() { const d = dayData(); return todayMissions().filter(m => (d[m.k] || 0) >= m.n).length; }
function missionsModal() {
 const d = dayData(), ms = todayMissions();
 modal(`<div class="big">🎯</div><h2>Missões de hoje</h2><p>Cumpra as 3 e ganhe um bônus!</p><div class="mlist">${ms.map(m => { const v = Math.min(m.n, d[m.k] || 0), ok = v >= m.n, got = d.claimed.includes(m.k); return `<div class="mi ${ok ? 'ok' : ''}"><span class="mic">${m.i}</span><div><b>${m.t}</b><div class="mbar"><i style="width:${v / m.n * 100}%"></i></div><small>${v}/${m.n}</small></div>${got ? '<em>✓</em>' : ok ? `<button class="btn green sm" data-m="${m.k}">🪙 15</button>` : ''}</div>`; }).join('')}</div>${d.claimed.length === 3 ? '<p><b>🎉 Todas cumpridas! Volte amanhã para novas missões.</b></p>' : ''}<button class="btn" data-close>Fechar</button>`);
 $$('[data-m]').forEach(b => b.onclick = () => { d.claimed.push(b.dataset.m); st.coins += 15; let bonus = ''; if (d.claimed.length === 3) { st.coins += 20; st.pieces += 2; bonus = ' + bônus 🪙20 🧩2'; confetti(); } save(); beep('win'); toast('🪙 +15' + bonus); renderTop(); missionsModal(); const mb = $('#mbtn'); if (mb) mb.outerHTML = missionBtn(); bindMb(); });
}
const missionBtn = () => { const d = dayData(), n = missionsDone(), pend = todayMissions().some(m => (d[m.k] || 0) >= m.n && !d.claimed.includes(m.k)); return `<button class="mbtn ${pend ? 'pend' : ''}" id="mbtn">🎯 <b>${d.claimed.length}/3</b><small>Missões</small></button>`; };
function bindMb() { const b = $('#mbtn'); if (b) b.onclick = () => { beep('tap'); missionsModal(); }; }

// ---------- dificuldade crescente ----------
const tierOf = s => Math.min(4, Math.floor(ISLANDS.indexOf(islandOf(s.id)) / 3));
function harder(c0, t) { return Object.assign({}, c0, { t: Math.max(8, c0.t - t * 2), nq: Math.min(7, c0.nq + t), ord: Math.max(25, c0.ord - t * 5), vchunks: Math.min(8, c0.vchunks + Math.ceil(t / 2)), vt: Math.max(30, c0.vt - t * 3), pairs: Math.min(8, c0.pairs + (t >= 2 ? 2 : 0)), catchMs: c0.catchMs * (1 - t * .06), speed: c0.speed * (1 + t * .1), ws: Math.min(10, c0.ws + (t >= 3 ? 1 : 0)), wn: Math.min(6, c0.wn + (t >= 2 ? 1 : 0)), dirs: Math.min(6, c0.dirs + (t >= 3 ? 1 : 0)), jig: t >= 3 ? [c0.jig[0] + 1, c0.jig[1]] : c0.jig, tf: Math.max(4, c0.tf - t * .7), mt: Math.max(20, c0.mt - t * 3) }); }

// ---------- mapa ----------
function unlockedIdx() { return Math.max(1, STORIES.filter(s => st.stories[s.id]).length); }
// ---------- ilhas ----------
const islUnlocked = k => k === 0 || (st.exam[ISLANDS[k - 1].id] || 0) >= 1 || ISLANDS[k].stories.some(id => st.stories[id]);
const islStories = isl => isl.stories.map(id => STORIES.find(s => s.id === id));
const phaseOpen = (isl, j) => j === 0 || !!st.stories[isl.stories[j - 1]] || !!st.stories[isl.stories[j]];
const examOpen = isl => isl.stories.every(id => st.stories[id]);
function islPct(isl) { const got = isl.stories.reduce((p, id) => p + (st.stories[id] ? st.stories[id].stars : 0), 0) + (st.exam[isl.id] || 0); return Math.round(got / ((isl.stories.length + 1) * 3) * 100); }
const heavenOpen = () => (st.exam[ISLANDS[ISLANDS.length - 1].id] || 0) >= 1;
let curIsl = null;
function mapScreen() {
 if (!st.name) return onboarding();
 const n = ISLANDS.length, gap = 165, top = 330, H = top + n * gap + 100;
 const xs = [50, 26, 50, 74], pts = ISLANDS.map((_, i) => [xs[i % 4], H - 120 - i * gap]), goal = [50, 150], all = pts.concat([goal]);
 let d = `M${all[0][0]} ${all[0][1]}`; for (let i = 1; i < all.length; i++) { const [x0, y0] = all[i - 1], [x1, y1] = all[i], g = (y0 - y1) * .5; d += ` C${x0} ${y0 - g} ${x1} ${y1 + g} ${x1} ${y1}`; }
 let cur = 0; while (cur < n - 1 && islUnlocked(cur + 1)) cur++;
 const done = heavenOpen();
 shell(`<div class="map sea" style="height:${H}px"><div class="heaven"><span style="left:6%;top:40px">☁️</span><span style="left:76%;top:20px">☁️</span><span style="left:14%;top:210px">✨</span><span style="left:80%;top:200px">✨</span><span style="left:60%;top:260px">☁️</span><span style="left:20%;top:280px">☁️</span></div>
 <svg class="path" viewBox="0 0 100 ${H}" preserveAspectRatio="none"><path d="${d}" class="p1 boat"/><path d="${d}" class="p2"/></svg>
 ${Array.from({ length: 10 }, (_, k) => `<span class="deco wave" style="left:${(k * 37) % 90 + 3}%;top:${top + 40 + k * (H - top) / 10}px">🌊</span>`).join('')}
 <div class="nd goal ${done ? 'cur' : ''}" style="left:50%;top:${goal[1]}px">${done ? `<div class="pin bounce">${head(50)}</div>` : ''}<button class="ball gate" id="goal"><span>${done ? '🏰' : '✨'}</span></button><div class="nm">O Céu — a chegada!</div></div>
 ${ISLANDS.map((isl, i) => { const open = islUnlocked(i), p = islPct(isl), ex = st.exam[isl.id] || 0; return `<div class="nd isl ${open ? '' : 'lock'} ${i === cur && !done ? 'cur' : ''}" style="left:${pts[i][0]}%;top:${pts[i][1]}px;--ic:${isl.color}">${i === cur && !done ? `<div class="pin bounce">${head(50)}</div>` : ''}<button class="island" data-i="${i}"><span class="ie">${open ? isl.emoji : '🔒'}</span><svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="16" class="rb"/><circle cx="18" cy="18" r="16" class="rf" stroke-dasharray="${p} 100"/></svg></button><div class="nm">${i + 1}. ${isl.name}</div><div class="stars">${open ? `${p}%${ex ? ' · 🏆' + '★'.repeat(ex) : ''}` : ''}</div></div>`; }).join('')}
 <div class="start" style="top:${H - 36}px">🏁 Início da jornada</div></div>${missionBtn()}`, 'map'); bindMb();
 $$('.island').forEach(b => b.onclick = () => { const i = +b.dataset.i; if (!islUnlocked(i)) { toast(`🔒 Faça a prova final da ilha "${ISLANDS[i - 1].name}" para liberar!`); beep('no'); return; } beep('tap'); islandScreen(ISLANDS[i]); });
 $('#goal').onclick = () => { beep('tap');
  if (!done) { const left = ISLANDS.filter(isl => !(st.exam[isl.id] >= 1)).length; modal(`<div class="big">☁️✨</div><h2>O Céu</h2><p>Esse é o fim da jornada! Passe pela prova final de todas as ilhas para chegar lá.</p><p><b>Faltam ${left} ilha${left > 1 ? 's' : ''}.</b></p><div class="verse">“${esc(VERSES['JHN 14:2'])}”<cite>${refLabel('JHN 14:2')} · Bíblia Livre</cite></div><button class="btn" data-close>Vamos continuar!</button>`); return; }
  const first = !st.heaven; if (first) { st.heaven = 1; st.coins += 200; save(); renderTop(); }
  beep('win'); confetti(); modal(`<div class="stage">${body()}</div><h2>Você chegou ao Céu! 🏰</h2><p>Parabéns, ${esc(st.name)}! Você completou toda a jornada pela Bíblia, do Gênesis ao Apocalipse.</p>${first ? '<div class="reward pop">🪙 +200 moedas</div>' : ''}<div class="verse">“${esc(VERSES['REV 21:4'])}”<cite>${refLabel('REV 21:4')} · Bíblia Livre</cite></div><button class="btn" data-close>Amém! 🙌</button>`);
 };
 const c = $('.nd.cur'); if (c) setTimeout(() => c.scrollIntoView({ block: 'center' }), 30);
 daily();
}
function islandScreen(isl) {
 curIsl = isl; const ss = islStories(isl), p = islPct(isl), ex = st.exam[isl.id] || 0, eo = examOpen(isl), k = ISLANDS.indexOf(isl);
 shell(`<div class="ihead" style="--ic:${isl.color};background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55)),url('${SC.uri(ss[0].scene)}')"><button class="x" id="ib">◀</button><div><small>Ilha ${k + 1} de ${ISLANDS.length}</small><h2>${isl.emoji} ${isl.name}</h2><div class="bks">${[...new Set(isl.books)].map(b => bookName(b)).join(' · ')}</div></div></div>
 <div class="card iprog"><div class="row"><b>Aproveitamento da ilha</b><div class="sp"></div><b>${p}%</b></div><div class="mbar big"><i style="width:${p}%"></i></div><small>${ss.filter(s => st.stories[s.id]).length}/${ss.length} fases · prova final ${ex ? '★'.repeat(ex) + '☆'.repeat(3 - ex) : 'não feita'}</small></div>
 <button class="pcard learn" id="lrn"><span class="pe">📚</span><span><b>Aprender sobre a ilha</b><small>Livros, história e curiosidades</small></span><em>${st.learn[isl.id] ? '✓' : '🪙 20'}</em></button>
 ${ss.map((s, j) => { const r = st.stories[s.id], open = phaseOpen(isl, j); return `<button class="pcard ${open ? '' : 'lock'} ${r ? 'ok' : ''}" data-s="${s.id}"><span class="pe">${open ? s.emoji : '🔒'}</span><span><b>${j + 1}. ${s.title}</b><small>${s.ref}</small></span><em class="st">${r ? '★'.repeat(r.stars) + '☆'.repeat(3 - r.stars) : open ? '▶' : ''}</em></button>`; }).join('')}
 <button class="pcard exam ${eo ? '' : 'lock'}" id="exm"><span class="pe">${eo ? '🏆' : '🔒'}</span><span><b>Prova final da ilha</b><small>${eo ? '10 perguntas de todas as histórias da ilha' : 'Complete todas as fases para liberar'}</small></span><em class="st">${ex ? '★'.repeat(ex) + '☆'.repeat(3 - ex) : ''}</em></button>
 <p class="note center wnote">${k < ISLANDS.length - 1 ? `Ganhe pelo menos 1 estrela na prova final para liberar a <b>${ISLANDS[k + 1].name}</b>.` : 'Passe na prova final para chegar ao Céu! ☁️'}</p>`, 'map');
 $('#ib').onclick = mapScreen; $('#lrn').onclick = () => learnScreen(isl);
 $$('.pcard[data-s]').forEach(b => b.onclick = () => { const j = isl.stories.indexOf(b.dataset.s); if (!phaseOpen(isl, j)) { toast('🔒 Termine a fase anterior primeiro!'); beep('no'); return; } beep('tap'); levelSheet(STORIES.find(s => s.id === b.dataset.s)); });
 $('#exm').onclick = () => { if (!eo) { toast('🔒 Complete todas as fases da ilha primeiro!'); beep('no'); return; } examIntro(isl); };
}
function learnScreen(isl) {
 const ss = islStories(isl);
 shell(`<div class="ihead sm" style="--ic:${isl.color};background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.55)),url('${SC.uri(ss[Math.min(1, ss.length - 1)].scene)}')"><button class="x" id="ib">◀</button><div><small>Aprender</small><h2>${isl.emoji} ${isl.name}</h2></div></div>
 <div class="card"><p class="lead">${esc(isl.intro)}</p><button class="btn ghost" id="say">🔊 Ouvir</button></div>
 <div class="card"><h3>📚 Livros da Bíblia desta ilha</h3><p class="note">Toque num livro para saber do que ele fala.</p><div class="chips2">${[...new Set(isl.books)].map(b => `<button data-b="${b}">${bookName(b)}</button>`).join('')}</div></div>
 <div class="card"><h3>🗓️ Linha do tempo</h3><div class="tl">${ss.map((s, j) => `<div class="tli"><span>${s.emoji}</span><div><b>${s.title}</b><small>${s.ref}</small><p>${esc(s.lesson)}</p></div></div>`).join('')}</div></div>
 <div class="card"><h3>💡 Você sabia?</h3>${isl.facts.map(f => `<div class="fact">${esc(f)}</div>`).join('')}</div>
 <button class="btn green" id="ok">${st.learn[isl.id] ? '◀ Voltar à ilha' : 'Aprendi! Ganhar 🪙 20'}</button>`, 'map');
 $('#ib').onclick = () => islandScreen(isl);
 $('#say').onclick = () => speak(isl.intro + ' ' + isl.facts.join(' '));
 $$('.chips2 [data-b]').forEach(b => b.onclick = () => { const bk = BOOKS.find(x => x[0] === b.dataset.b); modal(`<div class="big">📖</div><h2>${bk[1]}</h2><p style="font-size:17px">${esc(bk[3])}</p><p class="note">${BOOKS.indexOf(bk) + 1}º livro da Bíblia · ${BOOKS.indexOf(bk) < 39 ? 'Antigo' : 'Novo'} Testamento</p><button class="btn" data-close>Fechar</button>`); });
 $('#ok').onclick = () => { if (!st.learn[isl.id]) { st.learn[isl.id] = 1; st.coins += 20; save(); beep('win'); toast('🪙 +20 moedas por aprender!'); } islandScreen(isl); };
}
function examIntro(isl) {
 const k = ISLANDS.indexOf(isl), ex = st.exam[isl.id] || 0;
 modal(`<div class="big">🏆</div><h2>Prova final</h2><p><b>${isl.name}</b></p><p>10 perguntas sobre todas as histórias desta ilha. Acerte pelo menos a metade para ganhar estrela${k < ISLANDS.length - 1 ? ' e liberar a próxima ilha' : ' e chegar ao Céu'}!</p>${ex ? `<p>Seu melhor resultado: ${'★'.repeat(ex)}${'☆'.repeat(3 - ex)}</p>` : ''}<button class="btn green" id="go2">Começar · ❤️ 1</button><button class="btn ghost" data-close>Agora não</button>`);
 $('#go2').onclick = () => { closeModal(); if (!useHeart()) return; const pool = shuffle(islStories(isl).flatMap(s => s.quiz)).slice(0, 10), fake = { id: isl.id, quiz: pool, emoji: '🏆', title: 'Prova final' }, c = harder(AGE[st.age], Math.min(4, Math.floor(k / 3))); c.nq = pool.length;
  G.quiz(fake, c, sc => examResult(isl, sc), () => islandScreen(isl)); };
}
function examResult(isl, sc) {
 const k = ISLANDS.indexOf(isl), stars = sc >= .9 ? 3 : sc >= .7 ? 2 : sc >= .5 ? 1 : 0, prev = st.exam[isl.id] || 0, first = stars && !prev;
 const coins = stars ? (first ? 50 + stars * 20 : 5 + Math.max(0, stars - prev) * 20) : 0, pieces = first ? 3 : 0, xp = 10 + stars * 10;
 if (stars) st.exam[isl.id] = Math.max(prev, stars); st.coins += coins; st.pieces += pieces; save();
 const next = ISLANDS[k + 1];
 rewardScreen({ stars, title: stars ? (first && next ? 'Nova ilha liberada! 🏝️' : first ? 'O Céu está aberto! ☁️' : 'Prova concluída!') : 'Ainda não foi dessa vez', msg: `Você acertou ${Math.round(sc * 100)}% da prova da ${isl.name}.${stars ? '' : ' Precisa de pelo menos 50%. Revise as histórias e tente de novo!'}`, pieces, xp, coins,
  again: stars && next ? [`🏝️ Ir para a ${next.name}`, () => islandScreen(next)] : stars ? ['☁️ Ver o mapa', mapScreen] : ['🔁 Tentar de novo', () => examIntro(isl)], back: () => islandScreen(isl), backLabel: '◀ Voltar à ilha' });
 addXP(xp);
}
function levelSheet(s) {
 const rr = st.stories[s.id];
 modal(`<img class="scene" src="${SC.uri(s.scene)}" alt=""><h2>${s.emoji} ${s.title}</h2><span class="ref">📍 ${s.ref}</span><div class="stars big">${rr ? '★'.repeat(rr.stars) + '☆'.repeat(3 - rr.stars) : '☆☆☆'}</div>
 <div class="diff">Dificuldade: ${'🔥'.repeat(tierOf(s) + 1)}${'▫️'.repeat(4 - tierOf(s))}</div><div class="gicons">${s.games.map(g => `<span style="background:${GAMES[g].color}" title="${GAMES[g].name}">${GAMES[g].icon}</span>`).join('')}</div><p class="note">4 desafios: ${s.games.map(g => GAMES[g].name).join(', ')}</p>
 <button class="btn blue" id="ls">📖 Ver a história</button><button class="btn green" id="lp">▶ Jogar · ❤️ 1</button>`, true, 'sheet');
 $('#ls').onclick = () => { closeModal(); storySlides(s); }; $('#lp').onclick = () => { closeModal(); if (useHeart()) runLevel(s); };
}

// ---------- história em cenas ----------
function storySlides(s, i = 0) {
 stopGame(); const n = s.text.length, last = i === n;
 app.innerHTML = `<div class="story-scr"><div class="gtop"><button class="x" id="gx">✕</button><div class="gt">${s.emoji} ${s.title}</div><button class="x" id="say">🔊</button></div>
 <div class="dots">${Array.from({ length: n + 1 }, (_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
 ${last ? `<div class="slide pop"><div class="verse">“${esc(VERSES[s.verse])}”<cite>${refLabel(s.verse)} · Bíblia Livre</cite></div><div class="lesson">💡 ${esc(s.lesson)}</div><div class="lesson pink">👨‍👩‍👧 Para conversar em família: ${esc(s.family)}</div><button class="btn green" id="lp">▶ Jogar a fase · ❤️ 1</button></div>`
 : `<div class="slide pop"><img class="scene" src="${SC.uri(s.scene)}" alt=""><div class="bubble">${esc(s.text[i])}</div></div>`}
 <div class="row nav2"><button class="btn ghost" id="pv" ${i ? '' : 'disabled'}>◀</button>${last ? '' : `<button class="btn" id="nx">Próximo ▶</button>`}</div><p class="note center">📍 ${s.ref}</p></div>`;
 $('#gx').onclick = () => { stopSpeak(); islandScreen(islandOf(s.id)); };
 $('#say').onclick = () => speak(last ? VERSES[s.verse] + '. ' + s.lesson : s.text[i]);
 if (st.voice && !last && st.age === '4-6') speak(s.text[i]);
 $('#pv').onclick = () => { beep('tap'); storySlides(s, i - 1); };
 const nx = $('#nx'); if (nx) nx.onclick = () => { beep('tap'); storySlides(s, i + 1); };
 const lp = $('#lp'); if (lp) lp.onclick = () => { if (useHeart()) runLevel(s); };
}

// ---------- motor de jogo ----------
let timerId = null, rafId = null, onLeave = null, cleanup = [];
function stopGame() { clearInterval(timerId); timerId = null; cancelAnimationFrame(rafId); rafId = null; onLeave = null; cleanup.forEach(f => f()); cleanup = []; }
function startTimer(sec, onEnd) { clearInterval(timerId); let left = sec * 4; const total = left; setBar(1); timerId = setInterval(() => { left--; setBar(left / total); if (left <= 0) { clearInterval(timerId); timerId = null; onEnd(); } }, 250); }
const setBar = p => { const b = $('#tb'); if (b) { b.style.width = (p * 100) + '%'; b.classList.toggle('low', p < .25); } };
document.addEventListener('visibilitychange', () => { if (document.hidden && onLeave) onLeave(); });
function gameShell(type, sub, body, quit) {
 stopGame(); const g = GAMES[type];
 app.innerHTML = `<div class="game" style="--gc:${g.color}"><div class="gtop"><button class="x" id="gx">✕</button><div class="gt">${g.icon} ${g.name}</div><div class="gs" id="gscore">${sub || ''}</div></div><div class="timer"><i id="tb"></i></div><div class="gbody">${body}</div></div>`;
 $('#gx').onclick = () => { modal(`<div class="big">🤔</div><h2>Sair do jogo?</h2><p>Você vai perder o progresso desta partida.</p><button class="btn" data-close>Continuar jogando</button><button class="btn ghost" id="q">Sair</button>`); $('#q').onclick = () => { closeModal(); stopGame(); quit(); }; };
 window.scrollTo(0, 0);
}
const score = t => { const e = $('#gscore'); if (e) e.textContent = t; };

// ===== MINIJOGOS ===== cada um: (story, cfg, done(0..1), quit)
const G = {};
G.quiz = (s, c, done, quit) => {
 const qs = shuffle(s.quiz).slice(0, c.nq); let i = 0, ok = 0;
 const next = () => {
  if (i >= qs.length) return done(ok / qs.length);
  const q = qs[i], opts = shuffle(q.slice(1)); let ans = false;
  gameShell('quiz', `${i + 1}/${qs.length}`, `<div class="qcard pop"><div class="q">${esc(q[0])}</div><button class="say" id="say">🔊</button></div><div class="optg">${opts.map((o, k) => `<button class="opt c${k}" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`, quit);
  $('#say').onclick = () => speak(q[0] + '. ' + opts.join('. ')); if (st.age === '4-6' && st.voice) speak(q[0]);
  const fin = (p, why) => { if (ans) return; ans = true; clearInterval(timerId); stopSpeak(); const r = p === q[1]; $$('.opt').forEach(b => { b.disabled = true; if (b.dataset.o === q[1]) b.classList.add('ok'); else if (b.dataset.o === p) b.classList.add('no'); }); beep(r ? 'ok' : 'no'); if (r) { ok++; st.correct++; } if (why) toast(why); i++; setTimeout(next, r ? 800 : 1500); };
  $$('.opt').forEach(b => b.onclick = () => fin(b.dataset.o));
  onLeave = () => fin(null, '⚠️ Você saiu do jogo: essa não valeu.');
  startTimer(c.t, () => fin(null, '⏰ Tempo esgotado!'));
 };
 next();
};
G.tf = (s, c, done, quit) => {
 const qs = shuffle(s.quiz).slice(0, 6).map(q => { const t = Math.random() < .5; return { q: q[0], a: t ? q[1] : pick(q.slice(2)), t }; }); let i = 0, ok = 0;
 const next = () => {
  if (i >= qs.length) return done(ok / qs.length);
  const x = qs[i]; let ans = false;
  gameShell('tf', `${i + 1}/${qs.length}`, `<div class="qcard pop"><div class="q small">${esc(x.q)}</div><div class="tfa">${esc(x.a)}</div></div><div class="tfb"><button class="tfx no2" data-v="0">❌<span>Errado</span></button><button class="tfx yes" data-v="1">✅<span>Certo</span></button></div>`, quit);
  const fin = v => { if (ans) return; ans = true; clearInterval(timerId); const r = v === x.t; beep(r ? 'ok' : 'no'); if (r) { ok++; st.correct++; } $('.qcard').classList.add(r ? 'good' : 'bad'); $('.tfa').insertAdjacentHTML('afterend', `<div class="tfr">${r ? 'Isso aí! 🎉' : 'Ops!'} ${x.t ? 'Está certo.' : 'A resposta certa é: ' + esc(s.quiz.find(q => q[0] === x.q)[1])}</div>`); i++; setTimeout(next, r ? 900 : 1700); };
  $$('.tfx').forEach(b => b.onclick = () => fin(b.dataset.v === '1'));
  onLeave = () => fin(null); startTimer(c.tf, () => fin(null));
 };
 next();
};
G.memory = (s, c, done, quit, opt) => {
 const pr = opt && opt.pairs ? opt.pairs : shuffle(s.pairs).slice(0, c.pairs), cols = pr.length > 8 ? 5 : 4, cards = shuffle(pr.concat(pr).map((p, k) => ({ e: p[0], n: p[1] })));
 let open = [], found = 0, moves = 0, lock = false;
 gameShell('memory', '0 pares', `<p class="hint">Vire duas cartas e encontre os pares!</p>${opt && opt.label ? `<div class="lvtag">${opt.label}</div>` : ''}<div class="mem ${pr.length > 6 ? 'many' : ''}" style="grid-template-columns:repeat(${cols},1fr)">${cards.map((x, k) => `<button class="mc" data-k="${k}"><div class="in"><div class="fr">✝</div><div class="bk"><b>${x.e}</b><small>${esc(x.n)}</small></div></div></button>`).join('')}</div>`, quit);
 const end = () => { clearInterval(timerId); const eff = Math.min(1, (pr.length * 1.6) / Math.max(1, moves)); setTimeout(() => done(found / pr.length * (.6 + .4 * eff)), 700); };
 $$('.mc').forEach(b => b.onclick = () => {
  if (lock || b.classList.contains('open')) return; b.classList.add('open'); beep('flip'); open.push(b);
  if (open.length === 2) { moves++; const [a, d] = open, ca = cards[+a.dataset.k], cd = cards[+d.dataset.k];
   if (ca.e === cd.e) { found++; open = []; setTimeout(() => { a.classList.add('got'); d.classList.add('got'); beep('ok'); }, 250); score(`${found} pares`); if (found === pr.length) { beep('win'); end(); } }
   else { lock = true; setTimeout(() => { a.classList.remove('open'); d.classList.remove('open'); open = []; lock = false; }, 850); } }
 });
 startTimer(opt && opt.time || 90, end);
};
G.catch = (s, c, done, quit) => {
 const k = s.catch, DUR = 49;
 gameShell('catch', '0 pts', `<p class="hint">${esc(k.title)}</p><div class="arena" id="ar" style="--bg:url('${SC.uri(s.scene)}')"><div class="lvl" id="lv">Nível 1</div><div class="combo" id="cb"></div><div class="basket" id="bs">${k.who}</div><div class="pad">👆 Arraste o dedo aqui embaixo</div></div>`, quit);
 const ar = $('#ar'), bs = $('#bs'); let W = ar.clientWidth, Hh = ar.clientHeight, bx = W / 2, items = [], pts = 0, combo = 0, lvl = 1, bad = 0, goodSpawn = 0, last = performance.now(), acc = 0, over = false;
 const top = Hh - 70 - 58; // topo da cesta
 const place = () => { bs.style.transform = `translateX(${bx - 32}px)`; }; place();
 const mv = e => { const r = ar.getBoundingClientRect(); bx = Math.max(30, Math.min(W - 30, (e.touches ? e.touches[0].clientX : e.clientX) - r.left)); place(); };
 ar.addEventListener('pointermove', mv); ar.addEventListener('pointerdown', mv); ar.addEventListener('touchmove', e => { e.preventDefault(); mv(e); }, { passive: false });
 const say = (t, cls) => { const e = $('#cb'); if (!e) return; e.textContent = t; e.className = 'combo show ' + (cls || ''); clearTimeout(say.t); say.t = setTimeout(() => e.className = 'combo', 1100); };
 const upd = () => score(`${pts} pts`);
 const loop = now => {
  if (over) return; const dt = Math.min(.05, (now - last) / 1000); last = now; acc += dt * 1000;
  if (acc > c.catchMs / (1 + (lvl - 1) * .12)) { acc = 0; const r = Math.random(), kind = r < .06 ? 'gold' : r < .74 ? 'good' : 'bad'; const el = document.createElement('div'); el.className = 'fall' + (kind === 'gold' ? ' gold' : ''); el.textContent = kind === 'gold' ? '🌟' : kind === 'good' ? pick(k.good) : pick(k.bad); const x = 24 + Math.random() * (W - 48); el.style.left = (x - 20) + 'px'; ar.appendChild(el); items.push({ el, x, y: -40, v: c.speed * (1 + (lvl - 1) * .15) * (.8 + Math.random() * .5), kind }); if (kind !== 'bad') goodSpawn++; }
  items = items.filter(it => { it.y += it.v * dt; it.el.style.transform = `translateY(${it.y}px)`;
   if (it.y + 36 > top && it.y < top + 40 && Math.abs(it.x - bx) < 44) { const rc = ar.getBoundingClientRect(), fx = rc.left + it.x, fy = rc.top + it.y;
    if (it.kind === 'bad') { bad++; combo = 0; pts = Math.max(0, pts - 1); beep('no'); floatText(fx, fy, '−1', '#ff4d6d'); bs.classList.add('shake'); setTimeout(() => bs.classList.remove('shake'), 350); }
    else { const v = it.kind === 'gold' ? 3 : 1; pts += v; combo++; beep(it.kind === 'gold' ? 'piece' : 'pop'); floatText(fx, fy, '+' + v, it.kind === 'gold' ? '#f59f00' : '#2fbf71'); if (it.kind === 'gold') say('🌟 Estrela dourada! +3', 'gold'); if (combo % 7 === 0) { pts += 3; beep('win'); say(`🔥 Combo de ${combo}! +3`); } }
    const nl = 1 + Math.floor(pts / 10); if (nl > lvl) { lvl = nl; $('#lv').textContent = 'Nível ' + lvl; say(`🚀 Nível ${lvl}! Mais rápido!`, 'lv'); }
    it.el.remove(); upd(); return false; }
   if (it.y > Hh) { if (it.kind !== 'bad') combo = 0; it.el.remove(); return false; } return true; });
  rafId = requestAnimationFrame(loop);
 };
 rafId = requestAnimationFrame(loop);
 startTimer(DUR, () => { over = true; cancelAnimationFrame(rafId); const sc = Math.max(0, Math.min(1, pts / Math.max(8, goodSpawn * .8))); toast(`🧺 ${pts} pontos! Nível ${lvl}`); mission('catchPts', pts, true); setTimeout(() => done(sc), 1000); });
};
const noAcc = w => w.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();
G.words = (s, c, done, quit) => {
 const N = c.ws, D = [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0]].slice(0, c.dirs);
 let words = shuffle(s.words.map(w => noAcc(w[0])).filter(w => w.length <= N)).slice(0, c.wn), grid, placed;
 for (let tries = 0; tries < 50; tries++) { grid = Array.from({ length: N }, () => Array(N).fill('')); placed = []; let okAll = true;
  for (const w of words) { let ok = false; for (let t = 0; t < 200 && !ok; t++) { const [dr, dc] = pick(D), r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N), cells = []; for (let k = 0; k < w.length; k++) { const r = r0 + dr * k, cc = c0 + dc * k; if (r < 0 || r >= N || cc < 0 || cc >= N || (grid[r][cc] && grid[r][cc] !== w[k])) { cells.length = 0; break; } cells.push([r, cc]); } if (cells.length === w.length) { cells.forEach(([r, cc], k) => grid[r][cc] = w[k]); placed.push({ w, cells }); ok = true; } } if (!ok) { okAll = false; break; } }
  if (okAll) break; }
 const L = 'ABCDEFGHIJLMNOPRSTUVZ'; grid.forEach(row => row.forEach((x, i) => { if (!x) row[i] = pick(L.split('')); }));
 let first = null, found = 0;
 gameShell('words', `0/${placed.length}`, `<p class="hint">Toque na primeira e na última letra da palavra.</p><div class="wl">${placed.map((p, i) => `<span id="w${i}">${p.w}</span>`).join('')}</div><div class="ws" style="--n:${N}">${grid.map((row, r) => row.map((x, cc) => `<button class="wc2" data-r="${r}" data-c="${cc}">${x}</button>`).join('')).join('')}</div>`, quit);
 const cell = (r, cc) => $(`.wc2[data-r="${r}"][data-c="${cc}"]`);
 const colors = ['#ffd43b', '#8ce99a', '#74c0fc', '#ffa8a8', '#d0bfff', '#ffc078'];
 $$('.wc2').forEach(b => b.onclick = () => {
  const r = +b.dataset.r, cc = +b.dataset.c;
  if (!first) { first = [r, cc]; b.classList.add('sel'); beep('tap'); return; }
  const [r0, c0] = first; cell(r0, c0).classList.remove('sel'); first = null;
  const hit = placed.findIndex(p => !p.done && ((p.cells[0][0] === r0 && p.cells[0][1] === c0 && p.cells.at(-1)[0] === r && p.cells.at(-1)[1] === cc) || (p.cells.at(-1)[0] === r0 && p.cells.at(-1)[1] === c0 && p.cells[0][0] === r && p.cells[0][1] === cc)));
  if (hit >= 0) { const p = placed[hit]; p.done = true; found++; p.cells.forEach(([a, d]) => { const e = cell(a, d); e.classList.add('got'); e.style.background = colors[hit % colors.length]; }); $('#w' + hit).classList.add('got'); beep('ok'); score(`${found}/${placed.length}`); if (found === placed.length) { clearInterval(timerId); beep('win'); setTimeout(() => done(1), 800); } }
  else { beep('no'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); }
 });
 startTimer(c.ws * 14, () => { toast('⏰ Tempo esgotado!'); placed.forEach(p => !p.done && p.cells.forEach(([a, d]) => cell(a, d).classList.add('miss'))); setTimeout(() => done(found / placed.length), 1400); });
};
G.hang = (s, c, done, quit) => {
 const [w0, hint] = pick(s.words), w = noAcc(w0); let lives = 6, shown = new Set(), over = false;
 gameShell('hang', '❤️'.repeat(lives), `<div class="qcard pop"><div class="step">💡 Dica</div><div class="q small">${esc(hint)}</div></div><div class="slots" id="sl"></div><div class="kb">${'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(l => `<button data-l="${l}">${l}</button>`).join('')}</div>`, quit);
 const draw = () => { $('#sl').innerHTML = w.split('').map(l => `<span class="${shown.has(l) ? 'on' : ''}">${shown.has(l) || over ? l : ''}</span>`).join(''); score('❤️'.repeat(lives) + '🤍'.repeat(6 - lives)); };
 const fin = win => { over = true; clearInterval(timerId); draw(); $$('.kb button').forEach(b => b.disabled = true); if (win) { beep('win'); toast('🎉 Você descobriu: ' + w0 + '!'); } else { beep('no'); toast('A palavra era: ' + w0); } setTimeout(() => done(win ? .5 + .5 * lives / 6 : .15), 1600); };
 draw();
 $$('.kb button').forEach(b => b.onclick = () => { if (over) return; const l = b.dataset.l; b.disabled = true; if (w.includes(l)) { shown.add(l); b.classList.add('ok'); beep('ok'); draw(); if (w.split('').every(x => shown.has(x))) fin(true); } else { lives--; b.classList.add('no'); beep('no'); draw(); if (lives <= 0) fin(false); } });
 startTimer(100, () => fin(false));
};
G.match = (s, c, done, quit) => {
 const pr = s.match, L = shuffle(pr.map((p, i) => ({ t: p[0], i }))), R = shuffle(pr.map((p, i) => ({ t: p[1], i })));
 let sel = null, found = 0, miss = 0; const colors = ['#ffd43b', '#8ce99a', '#74c0fc', '#ffa8a8'];
 gameShell('match', `0/${pr.length}`, `<p class="hint">Toque num item da esquerda e depois no par dele na direita.</p><div class="mt"><div>${L.map(x => `<button class="ml" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div>${R.map(x => `<button class="mr" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`, quit);
 $$('.ml').forEach(b => b.onclick = () => { if (b.disabled) return; sel = b; $$('.ml').forEach(x => x.classList.toggle('sel', x === b)); beep('tap'); });
 $$('.mr').forEach(b => b.onclick = () => { if (b.disabled) return; if (!sel) { toast('Escolha primeiro um item da esquerda 👈'); return; }
  if (sel.dataset.i === b.dataset.i) { const col = colors[found % 4]; [sel, b].forEach(x => { x.disabled = true; x.classList.add('got'); x.style.background = col; x.classList.remove('sel'); }); found++; sel = null; beep('ok'); score(`${found}/${pr.length}`); if (found === pr.length) { clearInterval(timerId); beep('win'); setTimeout(() => done(Math.max(.3, 1 - miss * .12)), 800); } }
  else { miss++; beep('no'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 350); } });
 startTimer(c.mt, () => { toast('⏰ Tempo esgotado!'); setTimeout(() => done(found / pr.length * .8), 900); });
};
function tapOrder(type, sub, { items, inline, sec, prompt }, done, quit) {
 const sh = shuffle(items.map((t, i) => ({ t, i }))); let pos = 0, miss = 0, over = false;
 gameShell(type, sub, `<div class="qcard pop"><div class="q small">${prompt}</div></div><div class="ans ${inline ? 'inline' : ''}" id="ans">${inline ? '' : items.map((_, k) => `<div class="slotn">${k + 1}</div>`).join('')}</div><div class="pool ${inline ? 'inline' : ''}" id="pool">${sh.map(o => `<button class="wc" data-i="${o.i}">${esc(o.t)}</button>`).join('')}</div>`, quit);
 const end = why => { if (over) return; over = true; clearInterval(timerId); if (why) toast(why); setTimeout(() => done(Math.max(0, (pos - miss * .5) / items.length)), 900); };
 $$('#pool .wc').forEach(b => b.onclick = () => { if (over) return;
  if (+b.dataset.i === pos) { beep('tap'); b.remove(); if (inline) { const d = document.createElement('div'); d.className = 'wc in pop'; d.textContent = items[pos]; $('#ans').appendChild(d); } else { const sl = $$('#ans .slotn')[pos]; sl.classList.add('fill', 'pop'); sl.innerHTML = `<b>${pos + 1}</b> ${esc(items[pos])}`; } pos++; if (pos === items.length) { beep('win'); end(); } }
  else { miss++; beep('no'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); } });
 onLeave = () => { miss += 2; toast('⚠️ Você saiu do jogo: perdeu pontos.'); };
 startTimer(sec, () => end('⏰ Tempo esgotado!'));
}
G.order = (s, c, done, quit) => tapOrder('order', '', { items: s.events, sec: c.ord, prompt: 'Toque nos acontecimentos na ordem em que aconteceram:' }, done, quit);
function chunkVerse(text, n) { const w = text.replace(/[“”"]/g, '').split(/\s+/).filter(Boolean); n = Math.min(n, w.length); const out = []; let k = 0; for (let i = 0; i < n; i++) { const take = Math.round((w.length - k) / (n - i)); out.push(w.slice(k, k + take).join(' ')); k += take; } return out; }
G.verse = (s, c, done, quit) => tapOrder('verse', refLabel(s.verse), { items: chunkVerse(VERSES[s.verse], c.vchunks), inline: true, sec: c.vt, prompt: `Monte o versículo de <b>${refLabel(s.verse)}</b>:` }, done, quit);
G.books = (s, c, done, quit) => {
 let round = 0, total = 0;
 const nx = () => { if (round >= 3) return done(total / 3); const st0 = Math.floor(Math.random() * (BOOKS.length - c.nbk)), items = BOOKS.slice(st0, st0 + c.nbk).map(b => b[1]); round++; tapOrder('books', `Rodada ${round}/3`, { items, inline: true, sec: c.bk, prompt: 'Toque nos livros na ordem em que aparecem na Bíblia:' }, sc => { total += sc; nx(); }, quit); };
 nx();
};

// ---------- quebra-cabeça com encaixe ----------
function jigsaw({ uri, C, R, seed, width, board, tray, placed, avail, onPlace }) {
 const W = width, H = width * .75, w = W / C, h = H / R, t = Math.min(w, h) * .24, r = rng(seed);
 const Hs = Array.from({ length: R }, () => Array.from({ length: C }, () => r() < .5 ? 1 : -1)), Vs = Array.from({ length: R }, () => Array.from({ length: C }, () => r() < .5 ? 1 : -1));
 const edge = (ax, ay, bx, by, nx, ny, s) => { if (!s) return `L${bx} ${by}`; const P = (u, v) => `${(ax + (bx - ax) * u + nx * v).toFixed(2)} ${(ay + (by - ay) * u + ny * v).toFixed(2)}`; s *= t; return `L${P(.36, 0)} C${P(.42, s * .3)} ${P(.18, s)} ${P(.5, s)} C${P(.82, s)} ${P(.58, s * .3)} ${P(.64, 0)} L${bx} ${by}`; };
 const path = (rr, cc) => { const top = rr > 0 ? -Vs[rr - 1][cc] : 0, bot = rr < R - 1 ? Vs[rr][cc] : 0, rgt = cc < C - 1 ? Hs[rr][cc] : 0, lft = cc > 0 ? -Hs[rr][cc - 1] : 0; return `M0 0 ${edge(0, 0, w, 0, 0, -1, top)} ${edge(w, 0, w, h, 1, 0, rgt)} ${edge(w, h, 0, h, 0, 1, bot)} ${edge(0, h, 0, 0, -1, 0, lft)} Z`; };
 let uid = Math.random().toString(36).slice(2, 7);
 const svgPiece = k => { const rr = Math.floor(k / C), cc = k % C, d = path(rr, cc); return `<svg width="${w + 2 * t}" height="${h + 2 * t}" viewBox="${-t} ${-t} ${w + 2 * t} ${h + 2 * t}"><defs><clipPath id="c${uid}${k}"><path d="${d}"/></clipPath></defs><image href="${uri}" x="${-cc * w}" y="${-rr * h}" width="${W}" height="${H}" preserveAspectRatio="none" clip-path="url(#c${uid}${k})"/><path d="${d}" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6"/></svg>`; };
 board.style.width = W + 'px'; board.style.height = H + 'px';
 board.innerHTML = `<img class="ghost" src="${uri}" alt=""><svg class="grid" width="${W}" height="${H}">${Array.from({ length: R * C }, (_, k) => `<path transform="translate(${(k % C) * w} ${Math.floor(k / C) * h})" d="${path(Math.floor(k / C), k % C)}" fill="none" stroke="rgba(30,36,64,.18)" stroke-width="1.2" stroke-dasharray="4 3"/>`).join('')}</svg>`;
 const put = k => { const el = document.createElement('div'); el.className = 'pc placed'; el.innerHTML = svgPiece(k); el.style.left = ((k % C) * w - t) + 'px'; el.style.top = (Math.floor(k / C) * h - t) + 'px'; board.appendChild(el); return el; };
 placed.forEach(put);
 tray.innerHTML = '';
 avail.forEach(k => {
  const el = document.createElement('div'); el.className = 'pc tr'; el.innerHTML = svgPiece(k); el.style.setProperty('--rot', ((k * 37) % 17 - 8) + 'deg'); tray.appendChild(el);
  let sx, sy, ox, oy, drag = false;
  el.addEventListener('pointerdown', e => { e.preventDefault(); el.setPointerCapture(e.pointerId); const rc = el.getBoundingClientRect(); ox = e.clientX - rc.left; oy = e.clientY - rc.top; drag = true; el.classList.add('drag'); el.style.position = 'fixed'; el.style.left = rc.left + 'px'; el.style.top = rc.top + 'px'; beep('tap'); });
  el.addEventListener('pointermove', e => { if (!drag) return; el.style.left = (e.clientX - ox) + 'px'; el.style.top = (e.clientY - oy) + 'px'; });
  const up = e => { if (!drag) return; drag = false; el.classList.remove('drag'); const br = board.getBoundingClientRect(), rc = el.getBoundingClientRect(); const cx = rc.left + t + w / 2, cy = rc.top + t + h / 2, tx = br.left + (k % C) * w + w / 2, ty = br.top + Math.floor(k / C) * h + h / 2;
   if (Math.hypot(cx - tx, cy - ty) < Math.max(w, h) * .45) { el.remove(); const p = put(k); p.classList.add('snap'); beep('piece'); onPlace(k); }
   else { el.style.position = ''; el.style.left = ''; el.style.top = ''; if (rc.top < br.bottom && rc.bottom > br.top) { beep('no'); el.classList.add('shake'); setTimeout(() => el.classList.remove('shake'), 350); } } };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
 });
}
G.jigsaw = (s, c, done, quit) => {
 const [C, R] = c.jig, N = C * R; let n = 0;
 gameShell('jigsaw', `0/${N}`, `<p class="hint">Arraste cada peça até o lugar dela!</p><div class="jb" id="jb"></div><div class="jt" id="jt"></div>`, quit);
 const width = Math.min($('.gbody').clientWidth, 460);
 jigsaw({ uri: SC.uri(s.scene), C, R, seed: s.id.length * 101 + C, width, board: $('#jb'), tray: $('#jt'), placed: [], avail: shuffle([...Array(N).keys()]), onPlace: () => { n++; score(`${n}/${N}`); if (n === N) { clearInterval(timerId); beep('win'); confetti(); setTimeout(() => done(1), 1100); } } });
 startTimer(c.jt, () => { toast('⏰ Tempo esgotado!'); setTimeout(() => done(n / N * .8), 900); });
};

// ---------- fase (4 desafios) ----------
function runLevel(s) {
 const c = harder(AGE[st.age], tierOf(s)), list = s.games, scores = []; let i = 0;
 const next = () => {
  if (i >= list.length) return levelResult(s, scores);
  const g = GAMES[list[i]];
  app.innerHTML = `<div class="intro" style="--gc:${g.color}"><div class="step">Desafio ${i + 1} de ${list.length}</div><div class="ibig pop">${g.icon}</div><h1>${g.name}</h1><p>${g.desc}</p><div class="gicons">${list.map((x, k) => `<span style="background:${GAMES[x].color};opacity:${k < i ? .45 : 1}" class="${k === i ? 'now' : ''}">${k < i ? '✓' : GAMES[x].icon}</span>`).join('')}</div><button class="btn" id="gogo">Vamos lá! ▶</button></div>`;
  beep('pop'); $('#gogo').onclick = () => { beep('tap'); G[list[i]](s, c, sc => { scores.push(sc); i++; next(); }, () => islandScreen(islandOf(s.id))); };
 };
 next();
}
function rewardScreen({ stars, title, msg, pieces, xp, coins = 0, again, back, backLabel }) {
 stopGame();
 app.innerHTML = `<div class="intro res"><div class="rchar pop ${stars ? 'jump' : ''}">${body()}</div><h1>${title}</h1><div class="bstars">${[0, 1, 2].map(k => `<span class="${k < stars ? 'on' : ''}" style="animation-delay:${.3 + k * .25}s">★</span>`).join('')}</div><p>${msg}</p>${pieces || xp ? `<div class="reward pop">🪙 +${coins} &nbsp; 🧩 +${pieces} &nbsp; ⭐ +${xp} XP</div>` : ''}<button class="btn green" id="ra">${again[0]}</button><button class="btn ghost" id="rb">${backLabel}</button></div>`;
 if (stars) { beep('win'); if (stars === 3) confetti(); }
 $('#ra').onclick = again[1]; $('#rb').onclick = back;
}
function levelResult(s, scores) {
 const pct = scores.reduce((a, b) => a + b, 0) / scores.length, stars = pct >= .85 ? 3 : pct >= .6 ? 2 : pct >= .3 ? 1 : 0;
 const prev = st.stories[s.id]; let pieces = 0, xp = 0, coins = stars * 5;
 if (stars) { if (!prev) { pieces = 3 + stars; xp = 20 + stars * 10; coins = 30 + stars * 10; } else { pieces = 1 + Math.max(0, stars - prev.stars); xp = 5 + Math.max(0, stars - prev.stars) * 10; } st.stories[s.id] = { stars: Math.max(stars, prev ? prev.stars : 0) }; st.pieces += pieces; }
 st.coins += coins; st.played++; save(); if (stars) mission('fase', 1);
 rewardScreen({ stars, title: stars === 3 ? 'Perfeito!' : stars ? 'Fase completa!' : 'Quase lá!', msg: stars ? `Você acertou ${Math.round(pct * 100)}% dos desafios de "${s.title}".` : 'Veja a história de novo e tente outra vez. Você consegue!', pieces, xp, coins, again: stars ? ['🧩 Montar o quebra-cabeça', puzzleScreen] : ['📖 Ver a história', () => storySlides(s)], back: () => islandScreen(islandOf(s.id)), backLabel: '🏝️ Voltar à ilha' });
 if (xp) addXP(xp);
}

// ---------- jogos livres ----------
const MEM_LV = 49;
const ALLPAIRS = (() => { const m = new Map(); STORIES.forEach(s => (s.pairs || []).forEach(p => { if (!m.has(p[0])) m.set(p[0], p); })); return [...m.values()]; })();
const memLevel = n => ({ pairs: Math.min(3 + Math.floor((n - 1) / 5), 10), time: Math.round(40 + Math.min(3 + Math.floor((n - 1) / 5), 10) * 9 - Math.floor((n - 1) / 7) * 3) });
const ladderNext = (obj, max) => { let n = 1; while (n <= max && obj[n]) n++; return n; };
function gamesScreen() {
 const u = Math.max(1, unlockedIdx()), mn = ladderNext(st.mem, MEM_LV), vn = ladderNext(st.vers, VERSE100.length);
 shell(`<h2 class="title">🎮 Jogos</h2><p class="sub">Cada partida usa ❤️ 1.</p>
 <div class="big2"><button class="gcard wide" data-l="vers" style="--gc:#d6336c"><span class="gi">📜</span><span><b>100 Versículos</b><small>Monte os versículos mais conhecidos da Bíblia</small></span><em>Nível ${Math.min(vn, VERSE100.length)}/${VERSE100.length}</em></button>
 <button class="gcard wide" data-l="mem" style="--gc:#e64980"><span class="gi">🃏</span><span><b>Memória com Níveis</b><small>Cada nível tem mais cartas!</small></span><em>Nível ${Math.min(mn, MEM_LV)}/${MEM_LV}</em></button></div>
 <h3 class="title sm">Jogos rápidos</h3><div class="gg">${Object.entries(GAMES).map(([k, g]) => `<button class="gcard pop" data-g="${k}" style="--gc:${g.color}"><span class="gi">${g.icon}</span><b>${g.name}</b><small>${g.desc}</small>${st.best[k] ? `<em>⭐ ${st.best[k]}%</em>` : ''}</button>`).join('')}</div>`, 'games');
 $$('.gcard[data-g]').forEach(b => b.onclick = () => { beep('tap'); playFree(b.dataset.g, u); });
 $$('.gcard[data-l]').forEach(b => b.onclick = () => { beep('tap'); ladder(b.dataset.l); });
}
function ladder(kind) {
 const isV = kind === 'vers', obj = isV ? st.vers : st.mem, max = isV ? VERSE100.length : MEM_LV, nx = ladderNext(obj, max);
 shell(`<h2 class="title">${isV ? '📜 100 Versículos' : '🃏 Memória com Níveis'}</h2><p class="sub">${isV ? 'Monte cada versículo antes do tempo acabar.' : 'A cada 5 níveis aparecem mais cartas.'} Toque no nível para jogar.</p>
 <div class="lad ${isV ? 'v' : ''}">${Array.from({ length: max }, (_, i) => { const n = i + 1, sObj = obj[n], lock = n > nx; return `<button class="lb ${sObj ? 'ok' : ''} ${n === nx ? 'now' : ''} ${lock ? 'lock' : ''}" data-n="${n}"><b>${lock ? '🔒' : n}</b>${isV && sObj ? `<small>${esc(refLabel(VERSE100[i]).replace(/ \d+:\d+$/, ''))}</small>` : ''}<i>${sObj ? '★'.repeat(sObj) : ''}</i></button>`; }).join('')}</div>
 <button class="btn ghost" id="lbk">◀ Voltar aos jogos</button>`, 'games');
 $('#lbk').onclick = gamesScreen;
 $$('.lb').forEach(b => b.onclick = () => { const n = +b.dataset.n; if (n > nx) { toast('🔒 Passe o nível anterior primeiro!'); beep('no'); return; } playLadder(kind, n); });
 const cur = $('.lb.now'); if (cur) setTimeout(() => cur.scrollIntoView({ block: 'center' }), 30);
}
function playLadder(kind, n) {
 if (!useHeart()) return;
 const isV = kind === 'vers', c = AGE[st.age], obj = isV ? st.vers : st.mem, max = isV ? VERSE100.length : MEM_LV;
 const fin = sc => {
  const stars = sc >= .85 ? 3 : sc >= .6 ? 2 : sc >= .3 ? 1 : 0, prev = obj[n] || 0, coins = stars ? 4 + stars * 4 + (prev ? 0 : 6) : 0, pieces = stars >= 2 && !prev ? 1 : 0, xp = 4 + stars * 3;
  if (stars) { obj[n] = Math.max(prev, stars); mission(isV ? 'vers' : 'memLv', 1); } st.coins += coins; st.pieces += pieces; st.played++; save();
  rewardScreen({ stars, title: stars ? `Nível ${n} completo!` : 'Quase lá!', msg: isV ? `“${esc(VERSES[VERSE100[n - 1]])}”<br><b>${refLabel(VERSE100[n - 1])}</b>` : `Memória · nível ${n}`, pieces, xp, coins,
   again: stars && n < max ? [`▶ Nível ${n + 1} · ❤️ 1`, () => playLadder(kind, n + 1)] : ['🔁 Tentar de novo · ❤️ 1', () => playLadder(kind, n)], back: () => ladder(kind), backLabel: '🗂️ Ver os níveis' });
  addXP(xp);
 };
 const quit = () => ladder(kind);
 if (isV) { const ref = VERSE100[n - 1], t = VERSES[ref], w = t.split(/\s+/).length; tapOrder('verse', `Nível ${n}`, { items: chunkVerse(t, Math.min(c.vchunks + Math.floor(w / 12), 8)), inline: true, sec: Math.round(c.vt + w * 1.5), prompt: `Monte o versículo de <b>${refLabel(ref)}</b>:` }, fin, quit); }
 else { const L = memLevel(n); G.memory(pick(STORIES), c, fin, quit, { pairs: shuffle(ALLPAIRS).slice(0, L.pairs), time: L.time, label: `Nível ${n} · ${L.pairs} pares` }); }
}
function playFree(type, u) {
 if (!useHeart()) return;
 const done = STORIES.filter(s => st.stories[s.id]), pool = done.length ? done : STORIES.slice(0, 1), s = pick(pool), c = AGE[st.age];
 G[type](s, c, sc => {
  const stars = sc >= .85 ? 3 : sc >= .6 ? 2 : sc >= .3 ? 1 : 0, pieces = stars, xp = 5 + stars * 3, coins = 2 + stars * 5; st.pieces += pieces; st.coins += coins; st.best[type] = Math.max(st.best[type] || 0, Math.round(sc * 100)); st.played++; save(); mission('games', 1);
  rewardScreen({ stars, title: stars ? 'Muito bem!' : 'Boa tentativa!', msg: `${GAMES[type].name}${type === 'books' ? '' : ' · ' + s.title}: ${Math.round(sc * 100)}%`, pieces, xp, coins, again: ['🔁 Jogar de novo · ❤️ 1', () => playFree(type, u)], back: gamesScreen, backLabel: '🎮 Outros jogos' });
  addXP(xp);
 }, gamesScreen);
}

// ---------- quebra-cabeça grande (peças ganhas) ----------
function puzzleScreen() {
 const all = st.big.i >= PUZZLES.length;
 if (all) { shell(`<h2 class="title">🧩 Quebra-cabeças</h2><div class="card center"><div class="ibig">🏆</div><h2>Você completou todos!</h2><p class="note">Novos quebra-cabeças chegam nas próximas versões.</p></div>${album()}`, 'puzzle'); return; }
 const key = PUZZLES[st.big.i], s = STORIES.find(x => x.scene === key), N = BIG.C * BIG.R, placed = st.big.placed;
 const rem = [...Array(N).keys()].filter(k => !placed.includes(k)).sort((a, b) => ((a * 11 + 3) % N) - ((b * 11 + 3) % N));
 const avail = rem.slice(0, Math.min(st.pieces, rem.length, 8));
 shell(`<h2 class="title">🧩 ${s.title}</h2><div class="prog"><i style="width:${placed.length / N * 100}%"></i><span>${placed.length}/${N} peças</span></div><div class="jb big" id="jb"></div>
 <div class="card mini">${st.pieces ? `Arraste as peças até o lugar certo! Você tem <b>${st.pieces}</b> peça${st.pieces > 1 ? 's' : ''}.` : `<b>Sem peças agora.</b> Ganhe peças abrindo o baú diário, vencendo fases, jogando e lendo o versículo do dia!`}</div>
 <div class="jt" id="jt"></div><h3 class="title sm">🏅 Meu álbum</h3>${album()}`, 'puzzle');
 const width = Math.min($('.scr').clientWidth - 28, 480);
 jigsaw({ uri: SC.uri(key), C: BIG.C, R: BIG.R, seed: 777 + st.big.i, width, board: $('#jb'), tray: $('#jt'), placed, avail, onPlace: k => {
  st.big.placed.push(k); st.pieces--; save(); renderTop(); mission('piece', 1);
  if (st.big.placed.length >= N) { st.bigDone.push(key); st.big = { i: st.big.i + 1, placed: [], n: BIG.C * BIG.R }; st.coins += 50; save(); beep('win'); confetti(); addXP(50); setTimeout(() => { puzzleScreen(); modal(`<img class="scene" src="${SC.uri(key)}"><h2>Quebra-cabeça completo!</h2><p>"${s.title}" entrou no seu álbum. 🪙 +50 moedas!</p><div class="verse">“${esc(VERSES[s.verse])}”<cite>${refLabel(s.verse)}</cite></div><button class="btn" data-close>Amém! 🙌</button>`); }, 900); }
  else { const p = $('.prog'); if (p) { p.querySelector('i').style.width = (st.big.placed.length / N * 100) + '%'; p.querySelector('span').textContent = `${st.big.placed.length}/${N} peças`; } if (!$('#jt').children.length) setTimeout(puzzleScreen, 500); }
 } });
}
function album() { return `<div class="album">${PUZZLES.map((k, i) => st.bigDone.includes(k) ? `<div style="background-image:url('${SC.uri(k)}')"></div>` : `<div>${i === st.big.i ? '🧩' : '🔒'}</div>`).join('')}</div>`; }

// ---------- versículo do dia ----------
function verseScreen() {
 const r = DAILY[dayNum(today()) % DAILY.length], got = st.verseDay === today();
 shell(`<h2 class="title">✨ Versículo do dia</h2><div class="card"><div class="verse big">“${esc(VERSES[r])}”<cite>${refLabel(r)} · Bíblia Livre</cite></div><button class="btn ghost" id="sv">🔊 Ouvir</button>${got ? `<p class="note center">✅ Você já ganhou o prêmio de hoje. Volte amanhã para um novo versículo!</p>` : `<button class="btn green" id="gv">Li e vou guardar no coração! ❤️+1 🧩+1 🪙+10</button>`}</div>`, 'verse');
 $('#sv').onclick = () => speak(VERSES[r] + '. ' + refLabel(r));
 const g = $('#gv'); if (g) g.onclick = () => { st.verseDay = today(); mission('verse', 1); regen(); st.hearts = Math.min(MAXH + 2, st.hearts + 1); st.pieces++; st.coins += 10; save(); beep('win'); confetti(); addXP(5); verseScreen(); toast('❤️ +1 · 🧩 +1 · 🪙 +10'); };
}

// ---------- perfil ----------
function profile() {
 modal(`<div class="stage">${body()}</div><h2>${esc(st.name)}</h2><p>${CHARS[st.char].name} · Nível ${level()}</p><div class="xpbar"><i style="width:${lvlPct()}%"></i></div><div class="statg"><div><b>${Object.keys(st.stories).length}</b>fases</div><div><b>${totalStars()}</b>estrelas</div><div><b>${st.coins}</b>moedas</div><div><b>${st.streak}</b>dias seguidos</div></div><button class="btn" id="tos">🛍️ Ir à loja</button><button class="btn ghost" data-close>Fechar</button>`);
 $('#tos').onclick = () => { closeModal(); shopScreen(); };
}

// ---------- loja ----------
let shopCat = 'char', tryOn = null;
function shopScreen() {
 const items = shopCat === 'char' ? Object.entries(CHARS).map(([k, c]) => ({ id: k, cat: 'char', name: c.name, price: c.price })) : ITEMS.filter(i => i.cat === shopCat);
 const prevChar = tryOn && tryOn.cat === 'char' ? tryOn.id : st.char, prevEq = Object.assign({}, st.eq); if (tryOn && tryOn.cat !== 'char') prevEq[tryOn.cat] = tryOn.id;
 const owns = id => st.owned.includes(id), wearing = it => it.cat === 'char' ? st.char === it.id : st.eq[it.cat] === it.id;
 const sel = tryOn || null;
 shell(`<h2 class="title">🛍️ Loja</h2><div class="shopstage"><div class="stage">${avatarSVG(prevChar, prevEq, 'full')}</div><div class="coinbig">🪙 ${st.coins}<small>moedas</small></div>
 ${sel ? `<div class="selbox"><b>${esc(sel.name)}</b>${owns(sel.id) ? (wearing(sel) ? `<button class="btn ghost" id="off">${sel.cat === 'char' ? 'Você está usando' : 'Tirar'}</button>` : `<button class="btn green" id="wear">Usar</button>`) : `<button class="btn" id="buy">Comprar · 🪙 ${sel.price}</button>`}</div>` : `<p class="note2">Toque num item para experimentar!</p>`}</div>
 <div class="cats">${CATS.map(([k, i, l]) => `<button data-c="${k}" class="${k === shopCat ? 'on' : ''}"><span>${i}</span>${l}</button>`).join('')}</div>
 <div class="items">${items.map(it => { const eq = Object.assign({}, st.eq); if (it.cat !== 'char') eq[it.cat] = it.id; const pv = avatarSVG(it.cat === 'char' ? it.id : st.char, it.cat === 'char' ? {} : eq, it.cat === 'char' || it.cat === 'hat' ? 'head' : 'full'); return `<button class="it ${sel && sel.id === it.id ? 'sel' : ''} ${wearing(it) ? 'wear' : ''}" data-i="${it.id}"><span class="pv">${pv}</span><b>${esc(it.name)}</b><em>${wearing(it) ? '✓ Usando' : owns(it.id) ? 'Seu' : (it.price ? '🪙 ' + it.price : 'Grátis')}</em></button>`; }).join('')}</div>
 <p class="note center" style="color:#fff">Ganhe moedas vencendo fases, jogando, abrindo o baú e lendo o versículo do dia.</p>`, 'shop');
 $$('.cats button').forEach(b => b.onclick = () => { shopCat = b.dataset.c; tryOn = null; beep('tap'); shopScreen(); });
 $$('.it').forEach(b => b.onclick = () => { const id = b.dataset.i; tryOn = items.find(x => x.id === id); beep('tap'); const y = scrollY; shopScreen(); window.scrollTo(0, y); });
 const by = $('#buy'); if (by) by.onclick = () => {
  if (st.coins < sel.price) { beep('no'); modal(`<div class="big">🪙</div><h2>Faltam moedas</h2><p>Você precisa de mais <b>${sel.price - st.coins}</b> moedas. Jogue as fases e os jogos para ganhar!</p><button class="btn" data-close>Vou jogar!</button>`); return; }
  modal(`<div class="stage sm">${avatarSVG(sel.cat === 'char' ? sel.id : st.char, sel.cat === 'char' ? st.eq : Object.assign({}, st.eq, { [sel.cat]: sel.id }), 'full')}</div><h2>Comprar ${esc(sel.name)}?</h2><p>Custa 🪙 ${sel.price}. Você tem 🪙 ${st.coins}.</p><button class="btn green" id="ok">Comprar!</button><button class="btn ghost" data-close>Agora não</button>`);
  $('#ok').onclick = () => { st.coins -= sel.price; st.owned.push(sel.id); if (sel.cat === 'char') st.char = sel.id; else st.eq[sel.cat] = sel.id; save(); closeModal(); beep('win'); confetti(); toast('🎉 Comprado e vestido!'); tryOn = null; shopScreen(); };
 };
 const wr = $('#wear'); if (wr) wr.onclick = () => { if (sel.cat === 'char') st.char = sel.id; else st.eq[sel.cat] = sel.id; save(); beep('ok'); tryOn = null; shopScreen(); };
 const of = $('#off'); if (of) of.onclick = () => { if (sel.cat !== 'char') { delete st.eq[sel.cat]; save(); beep('tap'); } tryOn = null; shopScreen(); };
}

// ---------- área dos responsáveis ----------
let ptab = 'rel';
function parents() {
 const c = st.ctl, mins = Math.floor((st.time.d === today() ? st.time.s : 0) / 60), lim = todayLimit();
 const days = Array.from({ length: 7 }, (_, k) => { const dt = new Date(Date.now() - (6 - k) * 864e5), key = today(dt); return { lbl: dt.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', ''), s: c.hist[key] || 0 }; });
 const maxS = Math.max(60, ...days.map(x => x.s)), avg = Math.round(days.reduce((p, x) => p + x.s, 0) / 7 / 60);
 const done = STORIES.filter(s => st.stories[s.id]);
 const tabs = `<div class="ptabs">${[['rel', '📊 Relatório'], ['ctl', '🔒 Controles'], ['inf', 'ℹ️ Informações']].map(([k, l]) => `<button data-t="${k}" class="${ptab === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
 const opt = (id, vals, cur, fmt) => `<div class="opts" id="${id}">${vals.map(v => `<button data-v="${v}" class="${cur === v ? 'on' : ''}">${fmt(v)}</button>`).join('')}</div>`;
 const hourSel = (id, from, to, cur) => `<select class="sel" id="${id}">${Array.from({ length: to - from + 1 }, (_, k) => from + k).map(h => `<option value="${h}" ${h === cur ? 'selected' : ''}>${h}h</option>`).join('')}</select>`;
 let body = '';
 if (ptab === 'rel') body = `
 <div class="card"><h3>⏳ Hoje</h3><div class="big3">${mins} min<small>${lim ? `de ${lim} min combinados` : 'sem limite definido'}</small></div><div class="mbar big"><i style="width:${lim ? Math.min(100, mins / lim * 100) : 0}%"></i></div></div>
 <div class="card"><h3>📅 Últimos 7 dias</h3><div class="bars">${days.map(x => `<div class="bar"><span>${x.lbl}</span><div><i style="width:${x.s / maxS * 100}%"></i></div><b>${Math.round(x.s / 60)} min</b></div>`).join('')}</div><p class="note">Média: ${avg} min por dia.</p></div>
 <div class="card"><h3>📈 Aprendizado de ${esc(st.name)}</h3><div class="statg">
  <div><b>${done.length}/${STORIES.length}</b>fases (histórias)</div><div><b>${totalStars()}</b>estrelas</div>
  <div><b>${Object.keys(st.vers).length}/${VERSE100.length}</b>versículos montados</div><div><b>${Object.keys(st.mem).length}/49</b>níveis da memória</div>
  <div><b>${st.correct}</b>respostas certas</div><div><b>${st.bigDone.length}</b>quebra-cabeças</div>
  <div><b>${st.played}</b>partidas</div><div><b>${st.streak}</b>dias seguidos</div></div></div>
 <div class="card"><h3>💬 Para conversar em família</h3>${done.length ? done.slice(-5).reverse().map(s => `<div class="lrn"><b>${s.emoji} ${s.title}</b><small>${s.ref}</small><p>💡 ${esc(s.lesson)}</p><p>❓ ${esc(s.family)}</p></div>`).join('') : '<p class="note">Assim que a criança completar fases, as lições e perguntas para conversar aparecem aqui.</p>'}</div>
 <div class="card"><h3>⚠️ Avisos de segurança</h3>${c.tamper.length ? `<p class="note">O app registra quando percebe algo estranho, como a data do celular sendo mudada para ganhar mais tempo ou prêmios.</p>${c.tamper.slice(0, 8).map(t => `<div class="lrow warn"><span>${esc(t.tipo)}</span><small>${esc(t.when)}</small></div>`).join('')}<button class="btn ghost" id="clrw">Limpar avisos</button>` : '<p class="note">✅ Nenhum aviso. Ninguém tentou mudar o relógio ou adivinhar o PIN.</p>'}</div>`;
 else if (ptab === 'ctl') body = `
 <div class="card"><h3>⏳ Tempo por dia — segunda a sexta</h3>${opt('lwd', [15, 30, 45, 60, 90, 120, 0], c.limitWd, v => v ? v + ' min' : 'Sem limite')}</div>
 <div class="card"><h3>🎉 Tempo por dia — sábado e domingo</h3>${opt('lwe', [15, 30, 45, 60, 90, 120, 0], c.limitWe, v => v ? v + ' min' : 'Sem limite')}<p class="note">Quando o tempo acaba, o app fecha o jogo e só abre de novo com o PIN.</p></div>
 <div class="card"><h3>⏰ Horário permitido</h3><div class="opts"><button id="hrs" class="${c.hours ? 'on' : ''}">${c.hours ? 'Ligado' : 'Desligado'}</button></div>${c.hours ? `<div class="row hsel">Das ${hourSel('hf', 5, 12, c.from)} às ${hourSel('ht', 15, 23, c.to)}</div>` : ''}<p class="note">Fora desse horário (por exemplo, na hora de dormir ou da escola), o app fica bloqueado.</p></div>
 <div class="card"><h3>👀 Pausa para descansar os olhos</h3>${opt('pse', [0, 15, 20, 30], c.pauseEvery, v => v ? 'A cada ' + v + ' min' : 'Desligada')}<p class="note">A cada período, o app pede uma pausa de ${c.pauseLen} minutos.</p></div>
 <div class="card"><h3>🎂 Faixa de idade</h3>${opt('age', Object.keys(AGE), st.age, v => v + ' anos')}<p class="note">Muda o tempo e o tamanho dos jogos. Além disso, as fases ficam mais difíceis conforme a criança avança no mapa.</p></div>
 <div class="card"><h3>🔊 Som e voz</h3><div class="opts"><button id="snd" class="${st.sound ? 'on' : ''}">Efeitos: ${st.sound ? 'ligados' : 'desligados'}</button><button id="vc" class="${st.voice ? 'on' : ''}">Leitura automática: ${st.voice ? 'ligada' : 'desligada'}</button></div></div>
 <div class="card"><h3>🔑 PIN e pergunta de segurança</h3><button class="btn ghost" id="chpin">Trocar o PIN</button><button class="btn ghost" id="chq">Trocar a pergunta de segurança</button><p class="note">Pergunta atual: <b>${c.ans ? QUESTIONS[c.q || 0] : 'nenhuma'}</b></p></div>
 <div class="card"><h3>📲 Levar o progresso para outro celular</h3><p class="note">Não precisa decorar nada! Toque no botão, o código é copiado sozinho. Mande para você mesmo (por WhatsApp, por exemplo) e, no outro celular, cole na caixa e toque em Restaurar.</p><button class="btn ghost" id="exp">Copiar meu progresso</button><textarea id="bk" placeholder="Cole aqui um código de backup para restaurar"></textarea><button class="btn ghost" id="imp">Restaurar a partir do código</button></div>
 <div class="card"><button class="btn ghost red" id="rst">Apagar todo o progresso</button></div>`;
 else body = `
 <div class="card"><h3>👩‍⚕️ Quanto tempo de tela?</h3><p class="note">A Sociedade Brasileira de Pediatria (documento #MenosTelas #MaisSaúde, atualização de 2024) recomenda:</p><div class="list"><div class="lrow"><span>Menores de 2 anos</span><b>Sem telas</b></div><div class="lrow"><span>2 a 5 anos</span><b>Até 1 hora por dia, com supervisão</b></div><div class="lrow"><span>6 a 10 anos</span><b>1 a 2 horas por dia, no máximo, com supervisão</b></div></div><p class="note">Esse tempo inclui TV, celular, tablet e videogame somados. Quanto menos, melhor.</p></div>
 <div class="card"><h3>🛡️ Como o app evita burlas</h3><ul class="ul"><li>As configurações e o desbloqueio só funcionam com o <b>PIN</b> dos responsáveis. Errar 5 vezes bloqueia por 1 minuto.</li><li>Quando o tempo acaba, o jogo <b>fecha</b> e não dá para continuar sem o PIN.</li><li>Se alguém <b>mudar a data ou a hora</b> do celular, o app percebe, não dá prêmios extras, não zera o tempo e mostra um aviso no Relatório.</li><li>Sair do jogo no meio de uma pergunta faz perder a pergunta, para não pesquisar a resposta.</li></ul></div>
 <div class="card"><h3>📱 Proteção extra do celular</h3><p class="note">Desinstalar o app ou apagar os dados dele zera tudo, e nenhum app consegue impedir isso sozinho. Para impedir, use o controle parental do próprio celular:</p><ul class="ul"><li><b>Android:</b> app <b>Google Family Link</b>. Com ele você aprova instalações, limita o tempo total do celular e impede a criança de desinstalar apps.</li><li><b>iPhone:</b> Ajustes → <b>Tempo de Uso</b>. Lá dá para definir limites, horários de descanso e bloquear a exclusão de apps.</li></ul></div>
 <div class="card"><h3>💡 Dicas para os pais</h3><ul class="ul"><li>Jogue junto de vez em quando e pergunte o que a criança aprendeu.</li><li>Use as perguntas da aba <b>Relatório</b> na hora da refeição ou antes de dormir.</li><li>Leia a história completa na Bíblia junto com a criança.</li><li>Elogie o esforço, não só as estrelas.</li></ul></div>
 <div class="card"><h3>🔒 Privacidade</h3><p class="note">Este app não coleta, não envia e não vende nenhum dado. Não tem anúncios, chat nem compras com dinheiro de verdade. Tudo fica salvo só neste aparelho.</p></div>
 <div class="card"><h3>📖 Sobre o conteúdo</h3><p class="note">${STORIES.length} histórias contadas para crianças, fiéis ao texto bíblico, sem doutrinas de uma igreja específica. Versículos da Bíblia Livre (BLIVRE), © Diego Santos, Mario Sérgio e Marco Teles, licença Creative Commons Atribuição 4.0. Histórias, jogos, personagens e ilustrações: conteúdo original.</p><p class="note">Versão do app: ${BUILD === '__BUILD__' ? 'teste local' : BUILD}</p></div>`;
 shell(`<h2 class="title">⚙️ Área dos responsáveis</h2>${tabs}${body}<button class="btn" id="back">◀ Voltar ao jogo</button>`, '');
 $$('.ptabs button').forEach(b => b.onclick = () => { ptab = b.dataset.t; parents(); });
 $('#back').onclick = () => { ptab = 'rel'; mapScreen(); };
 const on = (sel, f) => $$(sel + ' [data-v]').forEach(b => b.onclick = () => { f(b.dataset.v); save(); parents(); });
 if (ptab === 'rel') { const cw = $('#clrw'); if (cw) cw.onclick = () => { c.tamper = []; save(); parents(); }; }
 if (ptab === 'ctl') {
  on('#lwd', v => c.limitWd = +v); on('#lwe', v => c.limitWe = +v); on('#pse', v => { c.pauseEvery = +v; sess = 0; }); on('#age', v => st.age = v);
  $('#hrs').onclick = () => { c.hours = !c.hours; save(); parents(); };
  const hf = $('#hf'), ht = $('#ht'); if (hf) { hf.onchange = () => { c.from = +hf.value; save(); }; ht.onchange = () => { c.to = +ht.value; save(); }; }
  $('#snd').onclick = () => { st.sound = !st.sound; save(); parents(); }; $('#vc').onclick = () => { st.voice = !st.voice; save(); parents(); };
  $('#chpin').onclick = () => setupPin(parents, true); $('#chq').onclick = () => setupQuestion(parents);
  $('#exp').onclick = () => { const code = btoa(unescape(encodeURIComponent(JSON.stringify(st)))); $('#bk').value = code; $('#bk').select(); try { navigator.clipboard.writeText(code).then(() => toast('Código copiado!'), () => toast('Copie o código da caixa.')); } catch (e) { toast('Copie o código da caixa.'); } };
  $('#imp').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob($('#bk').value.trim())))); if (!o || o.v !== 2) throw 0; st = Object.assign(fresh(), o); ensure(); save(); toast('Progresso restaurado!'); mapScreen(); } catch (e) { toast('Código inválido.'); } };
  $('#rst').onclick = () => { modal(`<div class="big">⚠️</div><h2>Apagar tudo?</h2><p>Todo o progresso deste aparelho será apagado. Isso não pode ser desfeito.</p><button class="btn red2" id="yes">Sim, apagar</button><button class="btn ghost" data-close>Cancelar</button>`); $('#yes').onclick = () => { const keep = st.ctl; st = fresh(); st.ctl = keep; ensure(); save(); closeModal(); onboarding(); }; };
 }
}

// ---------- atualização automática pela internet (o progresso fica sempre no mesmo lugar) ----------
const SITE = 'https://rodriguesleandro539-prog.github.io/aventura-na-biblia/';
function checkUpdate() {
 try { localStorage.setItem('ab-ok', localStorage.getItem('ab-boot') || ''); } catch (e) {}
 if (location.hostname !== 'localhost' || !navigator.onLine) return;
 fetch(SITE + 'versao.json?t=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : null).then(v => {
  const have = Math.max(STAMP, +localStorage.getItem('ab-ver') || 0);
  if (!v || !(v.stamp > have)) return;
  return fetch(SITE + 'jogo.html?t=' + v.stamp, { cache: 'no-store' }).then(r => r.ok ? r.text() : null).then(h => {
   if (!h || h.indexOf('const BUILD') < 0 || h.indexOf('STAMP = ' + v.stamp) < 0) return;
   try { localStorage.setItem('ab-code', h); localStorage.setItem('ab-ver', String(v.stamp)); } catch (e) { return; }
   const t = document.createElement('div'); t.className = 'updbar'; t.innerHTML = '✨ Nova versão do jogo baixada! <button>Atualizar agora</button>'; document.body.appendChild(t);
   t.querySelector('button').onclick = () => location.reload();
  });
 }).catch(() => {});
}
setTimeout(checkUpdate, 4000);

if ('speechSynthesis' in window) speechSynthesis.getVoices();
mapScreen();
