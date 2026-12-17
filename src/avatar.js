// ===== Personagens (animais) e roupas — arte original em SVG =====
const CHARS = {
 ovelha: { name: 'Ovelha', fur: '#fff4e8', dark: '#e9d3bf', top: 20, price: 0 },
 leao: { name: 'Leão', fur: '#f4c06a', dark: '#d99a3d', top: 16, price: 0 },
 camelo: { name: 'Camelo', fur: '#d9a066', dark: '#b97f45', top: 24, price: 120 },
 urso: { name: 'Urso', fur: '#9a6342', dark: '#7a4a2e', top: 24, price: 120 },
 coelho: { name: 'Coelho', fur: '#f1f3f5', dark: '#d5d9de', top: 26, price: 150 },
 jumento: { name: 'Jumentinho', fur: '#a3a9b0', dark: '#80868d', top: 24, price: 150 },
 elefante: { name: 'Elefante', fur: '#b8c2cf', dark: '#94a0b0', top: 26, price: 200 },
 girafa: { name: 'Girafa', fur: '#f6c453', dark: '#d9a52b', top: 22, price: 200 } };
// cat: shirt, pants, shoes, hat, acc
const ITEMS = [
 { id: 'cam-azul', cat: 'shirt', name: 'Camiseta azul', price: 40, k: 'cam', c: '#4c6ef5' },
 { id: 'cam-verm', cat: 'shirt', name: 'Camiseta vermelha', price: 40, k: 'cam', c: '#fa5252' },
 { id: 'cam-verde', cat: 'shirt', name: 'Camiseta verde', price: 40, k: 'cam', c: '#40c057' },
 { id: 'cam-amar', cat: 'shirt', name: 'Camiseta amarela', price: 50, k: 'cam', c: '#fcc419' },
 { id: 'tun-bran', cat: 'shirt', name: 'Túnica branca', price: 80, k: 'tun', c: '#f8f9fa', c2: '#4dabf7' },
 { id: 'tun-past', cat: 'shirt', name: 'Túnica de pastor', price: 90, k: 'tun', c: '#a0703c', c2: '#5c3a1a' },
 { id: 'tun-jose', cat: 'shirt', name: 'Túnica colorida de José', price: 150, k: 'jose', c: '#fff', c2: '#ffd43b' },
 { id: 'cal-jeans', cat: 'pants', name: 'Calça jeans', price: 40, k: 'cal', c: '#3b5bdb' },
 { id: 'cal-preta', cat: 'pants', name: 'Calça preta', price: 40, k: 'cal', c: '#343a40' },
 { id: 'ber-verde', cat: 'pants', name: 'Bermuda verde', price: 35, k: 'ber', c: '#2f9e44' },
 { id: 'ber-lar', cat: 'pants', name: 'Bermuda laranja', price: 35, k: 'ber', c: '#f76707' },
 { id: 'ten-bran', cat: 'shoes', name: 'Tênis branco', price: 50, k: 'ten', c: '#ffffff', c2: '#fa5252' },
 { id: 'ten-azul', cat: 'shoes', name: 'Tênis azul', price: 50, k: 'ten', c: '#4dabf7', c2: '#fff' },
 { id: 'sandalia', cat: 'shoes', name: 'Sandália de couro', price: 30, k: 'san', c: '#8b5a2b' },
 { id: 'bota', cat: 'shoes', name: 'Bota de aventura', price: 70, k: 'bot', c: '#7a4a1f' },
 { id: 'bone', cat: 'hat', name: 'Boné', price: 45, k: 'bone', c: '#e03131' },
 { id: 'lenco', cat: 'hat', name: 'Lenço de pastor', price: 60, k: 'lenco', c: '#f1e3c6', c2: '#a0703c' },
 { id: 'laco', cat: 'hat', name: 'Laço', price: 40, k: 'laco', c: '#f06595' },
 { id: 'gorro', cat: 'hat', name: 'Gorro de lã', price: 55, k: 'gorro', c: '#7950f2' },
 { id: 'coroa', cat: 'hat', name: 'Coroa do rei Davi', price: 250, k: 'coroa', c: '#fcc419' },
 { id: 'cajado', cat: 'acc', name: 'Cajado de pastor', price: 60, k: 'cajado' },
 { id: 'harpa', cat: 'acc', name: 'Harpa de Davi', price: 120, k: 'harpa' },
 { id: 'mochila', cat: 'acc', name: 'Mochila', price: 70, k: 'mochila', c: '#12b886' },
 { id: 'oliveira', cat: 'acc', name: 'Ramo de oliveira', price: 50, k: 'oliveira' },
 { id: 'estrela', cat: 'acc', name: 'Estrela de Belém', price: 90, k: 'estrela' } ];
const CATS = [['char', '🐾', 'Bichos'], ['shirt', '👕', 'Blusas'], ['pants', '👖', 'Calças'], ['shoes', '👟', 'Sapatos'], ['hat', '🧢', 'Chapéus'], ['acc', '🎒', 'Itens']];
const itemById = id => ITEMS.find(i => i.id === id);
let _avid = 0;
function avatarSVG(ch, eq = {}, mode = 'full') {
 const C = CHARS[ch] || CHARS.ovelha, f = C.fur, dk = C.dark, u = 'a' + (++_avid);
 const I = k => eq[k] ? itemById(eq[k]) : null; const sh = I('shirt'), pa = I('pants'), so = I('shoes'), ha = I('hat'), ac = I('acc');
 const eyes = `<circle cx="50" cy="50" r="4" fill="#222"/><circle cx="70" cy="50" r="4" fill="#222"/><circle cx="51.3" cy="48.6" r="1.4" fill="#fff"/><circle cx="71.3" cy="48.6" r="1.4" fill="#fff"/><circle cx="43" cy="60" r="4" fill="#ff8fab" opacity=".55"/><circle cx="77" cy="60" r="4" fill="#ff8fab" opacity=".55"/>`;
 const smile = `<path d="M55 64 Q60 68 65 64" stroke="#5a2d0c" stroke-width="2" fill="none" stroke-linecap="round"/>`;
 const H = {
  ovelha: `<g fill="#fff">${[[34, 40], [40, 26], [52, 20], [66, 20], [78, 26], [86, 40], [86, 56], [80, 70], [40, 70], [34, 56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/>`).join('')}</g><ellipse cx="34" cy="50" rx="10" ry="5" fill="${dk}" transform="rotate(-20 34 50)"/><ellipse cx="86" cy="50" rx="10" ry="5" fill="${dk}" transform="rotate(20 86 50)"/><ellipse cx="60" cy="53" rx="20" ry="22" fill="${f}"/>${eyes}<ellipse cx="60" cy="60" rx="4" ry="3" fill="#ff8fab"/>${smile}`,
  leao: `<g fill="#c8742b">${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<circle cx="${60 + Math.cos(a) * 26}" cy="${50 + Math.sin(a) * 26}" r="12"/>`; }).join('')}</g><circle cx="60" cy="50" r="26" fill="#c8742b"/><circle cx="40" cy="32" r="7" fill="${f}"/><circle cx="80" cy="32" r="7" fill="${f}"/><circle cx="60" cy="52" r="23" fill="${f}"/>${eyes}<path d="M56 57 L64 57 L60 62Z" fill="#7a3e1d"/>${smile}`,
  camelo: `<path d="M50 24 Q56 14 62 22 Q66 14 70 24" fill="${dk}"/><ellipse cx="42" cy="34" rx="5" ry="8" fill="${dk}"/><ellipse cx="78" cy="34" rx="5" ry="8" fill="${dk}"/><ellipse cx="60" cy="48" rx="24" ry="25" fill="${f}"/><ellipse cx="60" cy="63" rx="15" ry="11" fill="#ecc497"/>${eyes}<circle cx="55" cy="61" r="1.8" fill="#5a2d0c"/><circle cx="65" cy="61" r="1.8" fill="#5a2d0c"/><path d="M55 67 Q60 70 65 67" stroke="#5a2d0c" stroke-width="2" fill="none"/>`,
  urso: `<circle cx="38" cy="28" r="10" fill="${f}"/><circle cx="82" cy="28" r="10" fill="${f}"/><circle cx="38" cy="28" r="5" fill="${dk}"/><circle cx="82" cy="28" r="5" fill="${dk}"/><circle cx="60" cy="50" r="26" fill="${f}"/><ellipse cx="60" cy="60" rx="12" ry="9" fill="#d2a679"/>${eyes}<ellipse cx="60" cy="56" rx="4.5" ry="3.2" fill="#222"/>${smile}`,
  coelho: `<ellipse cx="48" cy="16" rx="7" ry="22" fill="${f}"/><ellipse cx="72" cy="16" rx="7" ry="22" fill="${f}"/><ellipse cx="48" cy="17" rx="3.5" ry="16" fill="#ffc9d6"/><ellipse cx="72" cy="17" rx="3.5" ry="16" fill="#ffc9d6"/><circle cx="60" cy="50" r="24" fill="${f}"/>${eyes}<ellipse cx="60" cy="58" rx="3.5" ry="2.6" fill="#ff8fab"/><rect x="57" y="63" width="6" height="6" rx="1.5" fill="#fff" stroke="#ccc"/>${smile}`,
  jumento: `<ellipse cx="44" cy="22" rx="6" ry="16" fill="${f}" transform="rotate(-18 44 22)"/><ellipse cx="76" cy="22" rx="6" ry="16" fill="${f}" transform="rotate(18 76 22)"/><ellipse cx="44" cy="22" rx="3" ry="11" fill="${dk}" transform="rotate(-18 44 22)"/><ellipse cx="76" cy="22" rx="3" ry="11" fill="${dk}" transform="rotate(18 76 22)"/><ellipse cx="60" cy="49" rx="23" ry="26" fill="${f}"/><path d="M52 24 Q60 18 68 24 L64 32 L56 32Z" fill="#495057"/><ellipse cx="60" cy="64" rx="15" ry="11" fill="#e9ecef"/>${eyes}<circle cx="55" cy="63" r="1.8" fill="#495057"/><circle cx="65" cy="63" r="1.8" fill="#495057"/><path d="M55 69 Q60 72 65 69" stroke="#495057" stroke-width="2" fill="none"/>`,
  elefante: `<ellipse cx="30" cy="50" rx="18" ry="22" fill="${f}"/><ellipse cx="90" cy="50" rx="18" ry="22" fill="${f}"/><ellipse cx="30" cy="50" rx="11" ry="15" fill="#ffc9d6"/><ellipse cx="90" cy="50" rx="11" ry="15" fill="#ffc9d6"/><circle cx="60" cy="50" r="25" fill="${f}"/><path d="M55 58 Q53 76 62 84 Q68 86 68 80 Q61 74 65 58Z" fill="${f}" stroke="${dk}" stroke-width="1.5"/>${eyes}`,
  girafa: `<line x1="50" y1="26" x2="47" y2="12" stroke="${dk}" stroke-width="4" stroke-linecap="round"/><line x1="70" y1="26" x2="73" y2="12" stroke="${dk}" stroke-width="4" stroke-linecap="round"/><circle cx="47" cy="11" r="4.5" fill="#8d5524"/><circle cx="73" cy="11" r="4.5" fill="#8d5524"/><ellipse cx="38" cy="34" rx="9" ry="4.5" fill="${f}" transform="rotate(-25 38 34)"/><ellipse cx="82" cy="34" rx="9" ry="4.5" fill="${f}" transform="rotate(25 82 34)"/><ellipse cx="60" cy="48" rx="22" ry="25" fill="${f}"/><g fill="#c47a1a" opacity=".7"><circle cx="46" cy="36" r="4"/><circle cx="74" cy="38" r="5"/><circle cx="72" cy="56" r="3"/><circle cx="45" cy="58" r="3"/></g><ellipse cx="60" cy="64" rx="14" ry="10" fill="#fbe0a0"/>${eyes}<circle cx="55" cy="63" r="1.6" fill="#5a2d0c"/><circle cx="65" cy="63" r="1.6" fill="#5a2d0c"/>${smile}` };
 const head = H[ch] || H.ovelha;
 if (mode === 'head') return `<svg viewBox="22 2 76 78" xmlns="http://www.w3.org/2000/svg">${head}${hat(ha, C.top, u)}</svg>`;
 // corpo
 let back = '', body = '', front = '';
 if (ac && ac.k === 'mochila') back = `<rect x="34" y="80" width="52" height="40" rx="12" fill="${ac.c}"/><rect x="38" y="84" width="44" height="10" rx="5" fill="#0ca678"/>`;
 body += `<rect x="44" y="114" width="13" height="32" rx="6" fill="${f}"/><rect x="63" y="114" width="13" height="32" rx="6" fill="${f}"/>`;
 if (pa) { const hgt = pa.k === 'ber' ? 18 : 30; body += `<rect x="41" y="106" width="38" height="14" rx="5" fill="${pa.c}"/><rect x="42" y="110" width="16" height="${hgt}" rx="5" fill="${pa.c}"/><rect x="62" y="110" width="16" height="${hgt}" rx="5" fill="${pa.c}"/><line x1="60" y1="110" x2="60" y2="${110 + hgt - 6}" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>`; }
 body += shoes(so, dk);
 body += `<rect x="28" y="82" width="13" height="34" rx="6.5" fill="${f}"/><rect x="79" y="82" width="13" height="34" rx="6.5" fill="${f}"/><rect x="40" y="76" width="40" height="44" rx="14" fill="${f}"/>`;
 if (sh) {
  if (sh.k === 'cam') body += `<rect x="38" y="76" width="44" height="36" rx="13" fill="${sh.c}"/><rect x="27" y="80" width="15" height="17" rx="6" fill="${sh.c}"/><rect x="78" y="80" width="15" height="17" rx="6" fill="${sh.c}"/><path d="M52 77 Q60 84 68 77" fill="${f}"/>`;
  else if (sh.k === 'real') body += `<path d="M30 80 Q60 70 90 80 L100 146 L20 146Z" fill="#c92a2a"/><path d="M20 146 L100 146" stroke="${sh.c2}" stroke-width="4"/><path d="M40 78 Q60 72 80 78 L87 138 L33 138Z" fill="${sh.c}"/><path d="M33 138 L87 138 M60 80 L60 138" stroke="${sh.c2}" stroke-width="3"/><rect x="26" y="80" width="16" height="32" rx="7" fill="${sh.c}"/><rect x="78" y="80" width="16" height="32" rx="7" fill="${sh.c}"/><rect x="26" y="104" width="16" height="5" fill="${sh.c2}"/><rect x="78" y="104" width="16" height="5" fill="${sh.c2}"/><path d="M42 80 Q60 92 78 80 L78 86 Q60 98 42 86Z" fill="#f8f9fa"/>${[48, 60, 72].map(x => `<circle cx="${x}" cy="92" r="2.2" fill="#e03131"/>`).join('')}<path d="M52 77 Q60 84 68 77" fill="${f}"/>`;
  else if (sh.k === 'jesus') body += `<path d="M40 78 Q60 72 80 78 L88 146 L32 146Z" fill="${sh.c}" stroke="#e9ecef" stroke-width="1"/><rect x="26" y="80" width="16" height="32" rx="7" fill="${sh.c}" stroke="#e9ecef"/><rect x="78" y="80" width="16" height="32" rx="7" fill="${sh.c}" stroke="#e9ecef"/><path d="M72 78 L44 128 L54 130 L80 84Z" fill="${sh.c2}"/><path d="M52 77 Q60 84 68 77" fill="${f}"/>`;
  else { const fill = sh.k === 'jose' ? `url(#${u}s)` : sh.c; const def = sh.k === 'jose' ? `<defs><pattern id="${u}s" width="40" height="60" patternUnits="userSpaceOnUse"><rect width="40" height="60" fill="#e03131"/><rect x="8" width="8" height="60" fill="#fcc419"/><rect x="16" width="8" height="60" fill="#37b24d"/><rect x="24" width="8" height="60" fill="#1c7ed6"/><rect x="32" width="8" height="60" fill="#9c36b5"/></pattern></defs>` : '';
   body += `${def}<path d="M40 78 Q60 72 80 78 L87 136 L33 136Z" fill="${fill}"/><rect x="26" y="80" width="16" height="30" rx="7" fill="${fill}"/><rect x="78" y="80" width="16" height="30" rx="7" fill="${fill}"/><rect x="37" y="104" width="46" height="6" rx="3" fill="${sh.c2}"/><path d="M52 77 Q60 84 68 77" fill="${f}"/>`; }
 }
 body += `<circle cx="34.5" cy="117" r="6.5" fill="${dk}"/><circle cx="85.5" cy="117" r="6.5" fill="${dk}"/>`;
 if (ac) front = accFront(ac);
 return `<svg viewBox="0 0 120 160" xmlns="http://www.w3.org/2000/svg"><ellipse cx="60" cy="153" rx="34" ry="6" fill="rgba(0,0,0,.15)"/>${back}${body}${ac && ac.k === 'cajado' ? front : ''}${head}${hat(ha, C.top, u)}${ac && ac.k !== 'cajado' ? front : ''}</svg>`;
}
function shoes(so, dk) {
 if (!so) return `<ellipse cx="50" cy="147" rx="10" ry="5.5" fill="${dk}"/><ellipse cx="70" cy="147" rx="10" ry="5.5" fill="${dk}"/>`;
 if (so.k === 'ten') return [48, 72].map(x => `<path d="M${x - 11} 150 Q${x - 11} 140 ${x - 2} 140 L${x + 6} 142 Q${x + 12} 145 ${x + 12} 150Z" fill="${so.c}" stroke="#adb5bd" stroke-width="1"/><path d="M${x - 6} 146 L${x + 6} 146" stroke="${so.c2}" stroke-width="2.5"/>`).join('');
 if (so.k === 'bot') return [50, 70].map(x => `<rect x="${x - 8}" y="132" width="16" height="16" rx="4" fill="${so.c}"/><ellipse cx="${x + 1}" cy="148" rx="11" ry="5" fill="${so.c}"/><rect x="${x - 8}" y="132" width="16" height="4" fill="#5c3a1a"/>`).join('');
 return [50, 70].map(x => `<ellipse cx="${x}" cy="147" rx="10" ry="5.5" fill="${dk}"/><path d="M${x - 8} 145 L${x + 8} 145 M${x} 140 L${x} 149" stroke="${so.c}" stroke-width="3" stroke-linecap="round"/><ellipse cx="${x}" cy="151" rx="11" ry="2.5" fill="${so.c}"/>`).join('');
}
function hat(h, top, u) {
 if (!h) return ''; const y = top;
 if (h.k === 'bone') return `<path d="M36 ${y + 16} Q36 ${y - 4} 60 ${y - 4} Q84 ${y - 4} 84 ${y + 16}Z" fill="${h.c}"/><path d="M60 ${y + 12} Q86 ${y + 10} 98 ${y + 18} Q84 ${y + 20} 64 ${y + 18}Z" fill="#c92a2a"/><circle cx="60" cy="${y - 3}" r="3" fill="#c92a2a"/>`;
 if (h.k === 'lenco') return `<path d="M32 ${y + 22} Q30 ${y - 6} 60 ${y - 6} Q90 ${y - 6} 88 ${y + 22} L92 ${y + 44} L84 ${y + 40} L82 ${y + 18} Q60 ${y + 10} 38 ${y + 18} L36 ${y + 40} L28 ${y + 44}Z" fill="${h.c}"/><rect x="34" y="${y + 12}" width="52" height="6" rx="3" fill="${h.c2}"/>`;
 if (h.k === 'laco') return `<g transform="translate(78 ${y + 4})"><path d="M0 0 L-14 -9 L-14 9Z" fill="${h.c}"/><path d="M0 0 L14 -9 L14 9Z" fill="${h.c}"/><circle r="4.5" fill="#d6336c"/></g>`;
 if (h.k === 'gorro') return `<path d="M36 ${y + 16} Q36 ${y - 10} 60 ${y - 10} Q84 ${y - 10} 84 ${y + 16}Z" fill="${h.c}"/><rect x="34" y="${y + 10}" width="52" height="9" rx="4.5" fill="#5f3dc4"/><circle cx="60" cy="${y - 12}" r="7" fill="#fff"/>`;
 if (h.k === 'tiara') return `<path d="M42 ${y + 10} Q60 ${y - 4} 78 ${y + 10} L74 ${y + 12} Q60 ${y + 2} 46 ${y + 12}Z" fill="${h.c}" stroke="#e8a800"/><path d="M52 ${y + 4} L56 ${y - 6} L60 ${y + 2} L64 ${y - 6} L68 ${y + 4}" fill="${h.c}" stroke="#e8a800"/><circle cx="60" cy="${y - 1}" r="2.6" fill="#be4bdb"/>`;
 if (h.k === 'coroa2') return `<path d="M36 ${y + 14} L34 ${y - 10} L44 ${y + 2} L52 ${y - 16} L60 ${y} L68 ${y - 16} L76 ${y + 2} L86 ${y - 10} L84 ${y + 14}Z" fill="${h.c}" stroke="#e8a800" stroke-width="1.5"/><rect x="35" y="${y + 8}" width="50" height="7" fill="#e8a800"/>${[[44, '#e03131'], [52, '#4dabf7'], [60, '#40c057'], [68, '#be4bdb'], [76, '#e03131']].map(([x, c]) => `<circle cx="${x}" cy="${y + 11.5}" r="2.4" fill="${c}"/>`).join('')}${[34, 52, 68, 86].map(x => `<circle cx="${x}" cy="${y - (x === 52 || x === 68 ? 17 : 11)}" r="2.6" fill="#fff3bf"/>`).join('')}`;
 if (h.k === 'coroa') return `<path d="M40 ${y + 12} L40 ${y - 6} L50 ${y + 4} L60 ${y - 10} L70 ${y + 4} L80 ${y - 6} L80 ${y + 12}Z" fill="${h.c}" stroke="#e8a800" stroke-width="1.5"/><circle cx="60" cy="${y + 5}" r="3" fill="#e03131"/><circle cx="48" cy="${y + 7}" r="2.4" fill="#4dabf7"/><circle cx="72" cy="${y + 7}" r="2.4" fill="#40c057"/>`;
 return '';
}
function accFront(a) {
 if (a.k === 'cajado') return `<path d="M88 150 L88 66 Q88 52 100 52 Q110 52 110 62" stroke="#8b5a2b" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if (a.k === 'harpa') return `<g transform="translate(19 98)"><path d="M0 30 L0 0 Q14 2 22 20 Q20 28 0 30Z" fill="none" stroke="#e8a800" stroke-width="4"/>${[4, 8, 12, 16].map(x => `<line x1="${x}" y1="${2 + x * .4}" x2="${x}" y2="28" stroke="#fff3bf" stroke-width="1.2"/>`).join('')}</g>`;
 if (a.k === 'oliveira') return `<g transform="translate(86 92) rotate(-25)"><line x1="0" y1="30" x2="0" y2="-4" stroke="#5c940d" stroke-width="2.5"/>${[0, 8, 16, 24].map((y, i) => `<ellipse cx="${i % 2 ? 6 : -6}" cy="${y}" rx="6" ry="3" fill="#82c91e" transform="rotate(${i % 2 ? 30 : -30} ${i % 2 ? 6 : -6} ${y})"/>`).join('')}</g>`;
 if (a.k === 'estrela') { let p = ''; for (let i = 0; i < 10; i++) { const an = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 6 : 14; p += `${96 + Math.cos(an) * r},${100 + Math.sin(an) * r} `; } return `<polygon points="${p}" fill="#ffd43b" stroke="#f59f00" stroke-width="1.5"/>`; }
 if (a.k === 'cetro') return `<line x1="90" y1="148" x2="96" y2="70" stroke="#fcc419" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="66" r="8" fill="#fcc419" stroke="#e8a800" stroke-width="2"/><circle cx="96" cy="66" r="3" fill="#e03131"/>`;
 if (a.k === 'rede') return `<g transform="translate(70 96)"><path d="M0 0 Q18 30 40 10 L36 40 Q16 52 0 30Z" fill="rgba(222,226,230,.6)" stroke="#adb5bd" stroke-width="1.5"/><path d="M6 8 L34 36 M14 4 L38 28 M0 20 L22 44 M20 10 L8 40 M30 12 L18 44" stroke="#adb5bd" stroke-width="1"/><text x="20" y="30" font-size="12">🐟</text></g>`;
 if (a.k === 'mochila') return `<path d="M44 80 L42 112 M76 80 L78 112" stroke="#087f5b" stroke-width="4"/>`;
 return '';
}
