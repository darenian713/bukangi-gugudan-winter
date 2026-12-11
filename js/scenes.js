/* 명소 배경·엔딩 배경·임시 부캉이(아기 상어)를 SVG로 그림 (인터넷 사진 사용 안 함)
 * 여름(원래) 그림과 겨울 그림이 함께 있음. 인자 없이 부르면 원래 그림 그대로 */
const Scenes = (() => {
  let uidN = 0;
  const uid = () => 'sc' + (++uidN);

  function rng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  function wrap(inner, defs = '') {
    return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>${defs}</defs>${inner}</svg>`;
  }
  function grad(id, stops) {
    return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  }
  function cloud(x, y, s = 1, fill = '#fff') {
    return `<g fill="${fill}" opacity=".92" transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="20" ry="9"/><ellipse cx="13" cy="-6" rx="13" ry="10"/><ellipse cx="-11" cy="-3" rx="10" ry="7"/></g>`;
  }
  function wavy(y, amp, len, color, width, opacity = 1) {
    let d = `M-10 ${y}`;
    for (let x = -10; x < 410; x += len) d += ` q${len / 4} ${-amp} ${len / 2} 0 t${len / 2} 0`;
    return `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" opacity="${opacity}"/>`;
  }
  function gull(x, y, s = 1) {
    return `<path d="M${x} ${y} q${4 * s} ${-4 * s} ${8 * s} 0 q${4 * s} ${-4 * s} ${8 * s} 0" fill="none" stroke="#37474F" stroke-width="1.4" stroke-linecap="round"/>`;
  }

  /* 1. 감천문화마을 */
  function gamcheon() {
    const id = uid(), r = rng(11);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(70, 26, 1) + cloud(310, 20, 0.8) + cloud(215, 40, 0.6);
    s += `<rect y="66" width="400" height="26" fill="#4FC3F7"/>`;
    s += wavy(76, 1.5, 24, '#B3E5FC', 1.2, 0.8);
    s += `<path d="M0 220 V86 Q90 62 200 72 T400 80 V220Z" fill="#8BC34A"/>`;
    const colors = ['#FF8A80', '#FFD54F', '#81D4FA', '#CE93D8', '#A5D6A7', '#FFAB91', '#80CBC4', '#F48FB1', '#FFF59D', '#9FA8DA'];
    for (let row = 0; row < 7; row++) {
      const base = 90 + row * 20;
      for (let x = -12 + (row % 2) * 13; x < 412; x += 27) {
        if (x > 156 && x < 222) continue;
        const w = 20 + Math.floor(r() * 6), h = 14 + Math.floor(r() * 8);
        const c = colors[Math.floor(r() * colors.length)];
        const y = base - h;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h + 10}" fill="${c}"/>`;
        s += `<rect x="${x - 1}" y="${y - 2}" width="${w + 2}" height="3" fill="#fff" opacity=".75"/>`;
        s += `<rect x="${x + 4}" y="${y + 4}" width="5" height="5" fill="#fff" opacity=".85"/>`;
        if (w > 22) s += `<rect x="${x + w - 9}" y="${y + 4}" width="5" height="5" fill="#fff" opacity=".85"/>`;
      }
    }
    for (let i = 0; i < 14; i++) {
      const y = 80 + i * 10, x = 186 - i * 1.4, w = 28 + i * 2.8;
      s += `<rect x="${x}" y="${y}" width="${w}" height="6" fill="#ECEFF1"/><rect x="${x}" y="${y + 6}" width="${w}" height="4" fill="#B0BEC5"/>`;
    }
    return wrap(s, grad(id, [[0, '#4FC3F7'], [1, '#E1F5FE']]));
  }

  /* 2. 자갈치시장 */
  function jagalchi() {
    const id = uid();
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(60, 22, 0.9) + cloud(180, 30, 0.7);
    s += `<rect y="58" width="400" height="56" fill="#29B6F6"/>` + wavy(80, 2, 26, '#E1F5FE', 1.4, 0.7) + wavy(96, 2, 30, '#E1F5FE', 1.4, 0.5);
    s += `<g transform="translate(40 70)"><path d="M0 8 H46 L40 18 H6Z" fill="#E53935"/><rect x="14" y="-4" width="16" height="12" fill="#fff"/><rect x="20" y="-12" width="3" height="8" fill="#455A64"/></g>`;
    s += gull(120, 40) + gull(140, 30, 0.8) + gull(100, 52, 0.7);
    s += `<rect x="205" y="72" width="190" height="42" fill="#B3E5FC" stroke="#90A4AE"/>`;
    for (let x = 212; x < 392; x += 14) s += `<rect x="${x}" y="80" width="8" height="26" fill="#81D4FA"/>`;
    s += `<path d="M196 78 Q232 36 268 72 Q304 36 340 72 Q372 44 404 70 V80 H196Z" fill="#fff" stroke="#B0BEC5" stroke-width="1.5"/>`;
    s += `<text x="300" y="100" font-size="13" text-anchor="middle" fill="#0D47A1" font-weight="bold" font-family="sans-serif">자갈치시장</text>`;
    s += `<rect y="112" width="400" height="108" fill="#B0BEC5"/><path d="M150 220 L185 112 H215 L250 220Z" fill="#CFD8DC"/>`;
    const awn = ['#E53935', '#1E88E5', '#FB8C00', '#43A047'];
    const fishC = ['#90A4AE', '#4FC3F7', '#FF8A65', '#B0BEC5'];
    [-6, 96, 236, 330].forEach((x, i) => {
      const c = awn[i];
      s += `<rect x="${x + 4}" y="134" width="4" height="46" fill="#5D4037"/><rect x="${x + 80}" y="134" width="4" height="46" fill="#5D4037"/>`;
      for (let j = 0; j < 8; j++) s += `<rect x="${x + j * 11}" y="118" width="11" height="18" fill="${j % 2 ? '#fff' : c}"/>`;
      for (let j = 0; j < 8; j++) s += `<circle cx="${x + 5.5 + j * 11}" cy="136" r="5.5" fill="${j % 2 ? '#fff' : c}"/>`;
      s += `<rect x="${x}" y="164" width="88" height="12" rx="2" fill="#8D6E63"/>`;
      for (let k = 0; k < 4; k++) {
        const fc = fishC[(i + k) % fishC.length];
        s += `<g transform="translate(${x + 14 + k * 20} 160)"><ellipse rx="9" ry="4" fill="${fc}"/><path d="M8 0 L14 -4 L14 4Z" fill="${fc}"/><circle cx="-5" cy="-1" r="1.2" fill="#263238"/></g>`;
      }
      s += `<ellipse cx="${x + 44}" cy="196" rx="20" ry="7" fill="#E53935"/><ellipse cx="${x + 44}" cy="194" rx="16" ry="4" fill="#4FC3F7"/>`;
    });
    return wrap(s, grad(id, [[0, '#64B5F6'], [1, '#E3F2FD']]));
  }

  /* 3. 용두산공원·부산타워 */
  function tower() {
    const id = uid(), r = rng(5);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(80, 30, 1) + cloud(200, 18, 0.7);
    s += `<path d="M0 104 Q60 80 120 98 Q180 78 240 100 V110 H0Z" fill="#90A4AE"/>`;
    s += `<rect y="104" width="400" height="50" fill="#1E88E5"/>` + wavy(120, 1.5, 22, '#BBDEFB', 1, 0.7);
    s += `<g transform="translate(60 114)"><rect width="40" height="8" fill="#FF7043"/><rect x="8" y="-8" width="20" height="8" fill="#ECEFF1"/></g>`;
    s += `<g transform="translate(150 126)"><rect width="28" height="6" fill="#26A69A"/><rect x="6" y="-6" width="12" height="6" fill="#fff"/></g>`;
    for (let x = -4; x < 404; x += 16) {
      const h = 14 + Math.floor(r() * 26);
      s += `<rect x="${x}" y="${152 - h}" width="14" height="${h + 6}" fill="${['#ECEFF1', '#CFD8DC', '#FFE0B2', '#B0BEC5'][Math.floor(r() * 4)]}"/>`;
    }
    s += `<path d="M0 220 V170 Q120 140 260 150 Q340 156 400 170 V220Z" fill="#66BB6A"/>`;
    const trees = [[30, 170, '#43A047'], [70, 160, '#F8BBD0'], [120, 156, '#2E7D32'], [330, 162, '#F48FB1'], [372, 172, '#43A047']];
    trees.forEach(([x, y, c]) => { s += `<rect x="${x - 2}" y="${y}" width="4" height="12" fill="#6D4C41"/><circle cx="${x}" cy="${y - 4}" r="12" fill="${c}"/>`; });
    s += `<path d="M252 158 Q270 140 288 158Z" fill="#ECEFF1"/>`;
    s += `<rect x="266" y="44" width="9" height="114" fill="#FAFAFA" stroke="#CFD8DC"/>`;
    s += `<rect x="252" y="34" width="37" height="14" rx="5" fill="#ECEFF1" stroke="#B0BEC5"/><rect x="254" y="39" width="33" height="4" fill="#4FC3F7"/>`;
    s += `<rect x="261" y="24" width="19" height="11" rx="3" fill="#FAFAFA" stroke="#B0BEC5"/><rect x="269.5" y="6" width="2" height="18" fill="#90A4AE"/><circle cx="270.5" cy="6" r="2" fill="#E53935"/>`;
    return wrap(s, grad(id, [[0, '#4FC3F7'], [1, '#E3F2FD']]));
  }

  /* 4. 광안리·광안대교(밤) */
  function gwangan() {
    const id = uid(), r = rng(23);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    for (let i = 0; i < 45; i++) s += `<circle cx="${(r() * 400).toFixed(1)}" cy="${(r() * 70).toFixed(1)}" r="${(0.5 + r() * 1.1).toFixed(2)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    s += `<circle cx="345" cy="34" r="20" fill="#FFF59D" opacity=".18"/><circle cx="345" cy="34" r="12" fill="#FFF9C4"/>`;
    for (let x = -4; x < 404; x += 14) {
      const h = 14 + Math.floor(r() * 34);
      s += `<rect x="${x}" y="${118 - h}" width="12" height="${h}" fill="#1E2550"/>`;
      for (let wy = 118 - h + 4; wy < 114; wy += 6) if (r() > 0.55) s += `<rect x="${x + 3}" y="${wy}" width="2" height="2" fill="#FFE082"/>`;
    }
    s += `<rect y="116" width="400" height="104" fill="#0D1B4A"/>`;
    const colors = ['#FF5252', '#FFD740', '#69F0AE', '#40C4FF', '#E040FB'];
    const curves = [[[0, 106], [90, 100], [138, 62]], [[138, 62], [200, 158], [262, 62]], [[262, 62], [310, 100], [400, 106]]];
    let lights = '', hangers = '', refl = '';
    curves.forEach(([p0, p1, p2], ci) => {
      s += `<path d="M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}" fill="none" stroke="#CFD8DC" stroke-width="1.4"/>`;
      const n = 18;
      for (let i = 1; i < n; i++) {
        const t = i / n, u = 1 - t;
        const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
        const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
        const c = colors[(i + ci * 3) % colors.length];
        hangers += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x.toFixed(1)}" y2="110" stroke="#90A4AE" stroke-width=".5" opacity=".6"/>`;
        lights += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4" fill="${c}" opacity=".3"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="1.5" fill="${c}"/>`;
        if (i % 3 === 0) refl += `<rect x="${(x - 1).toFixed(1)}" y="${124 + (i % 4) * 3}" width="2" height="${30 + (i % 5) * 8}" fill="${c}" opacity=".22"/>`;
      }
    });
    s += refl + hangers;
    s += `<rect x="135" y="60" width="6" height="78" fill="#ECEFF1"/><rect x="259" y="60" width="6" height="78" fill="#ECEFF1"/>`;
    s += `<rect y="108" width="400" height="5" fill="#CFD8DC"/><rect y="113" width="400" height="3" fill="#78909C"/>`;
    for (let x = 4; x < 400; x += 10) s += `<circle cx="${x}" cy="110.5" r="1" fill="#FFF59D"/>`;
    s += lights;
    s += wavy(150, 1.5, 28, '#3F51B5', 1.2, 0.8) + wavy(168, 1.5, 34, '#3F51B5', 1.2, 0.6);
    s += `<path d="M0 220 V190 Q200 178 400 192 V220Z" fill="#4A3F6B"/>`;
    return wrap(s, grad(id, [[0, '#0B1437'], [0.6, '#1A237E'], [1, '#3949AB']]));
  }

  /* 5. 해운대 해수욕장 (sunset: 엔딩용 노을) */
  function haeundae(opts = {}) {
    const sunset = !!opts.sunset;
    const id = uid(), sid = uid(), r = rng(3);
    const defs = grad(id, sunset ? [[0, '#7E57C2'], [0.45, '#FF8A65'], [1, '#FFD180']] : [[0, '#29B6F6'], [1, '#E1F5FE']])
      + grad(sid, sunset ? [[0, '#FF8A65'], [1, '#5C6BC0']] : [[0, '#0288D1'], [1, '#4FC3F7']]);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    if (sunset) s += `<circle cx="260" cy="100" r="40" fill="#FFE082" opacity=".35"/><circle cx="260" cy="100" r="24" fill="#FFCA28"/>`;
    else s += `<circle cx="335" cy="36" r="26" fill="#FFF59D" opacity=".45"/><circle cx="335" cy="36" r="16" fill="#FFEB3B"/>`;
    const cf = sunset ? '#FFCCBC' : '#fff';
    s += cloud(70, 30, 1, cf) + cloud(190, 20, 0.7, cf);
    for (let x = 0; x < 120; x += 15) {
      const h = 30 + Math.floor(r() * 40);
      s += `<rect x="${x}" y="${102 - h}" width="12" height="${h}" fill="${sunset ? '#8D6E9E' : '#90A4AE'}"/>`;
      for (let wy = 102 - h + 5; wy < 98; wy += 7) s += `<rect x="${x + 3}" y="${wy}" width="6" height="2" fill="${sunset ? '#FFE082' : '#E3F2FD'}" opacity=".8"/>`;
    }
    s += `<path d="M320 102 Q360 76 410 96 V104 H320Z" fill="${sunset ? '#6D4C41' : '#558B2F'}"/>`;
    s += `<rect y="100" width="400" height="64" fill="url(#${sid})"/>`;
    if (sunset) for (let i = 0; i < 6; i++) s += `<rect x="${248 - i * 3}" y="${106 + i * 8}" width="${24 + i * 6}" height="2" rx="1" fill="#FFE082" opacity=".45"/>`;
    s += wavy(118, 2, 30, '#fff', 1.6, 0.55) + wavy(134, 2.5, 36, '#fff', 1.8, 0.7) + wavy(150, 3, 42, '#fff', 2.2, 0.85);
    s += `<path d="M0 164 Q25 156 50 162 T100 162 T150 162 T200 162 T250 162 T300 162 T350 162 T400 162 V220 H0Z" fill="${sunset ? '#FFCC80' : '#FFE0B2'}"/>`;
    s += `<path d="M0 162 Q25 154 50 160 T100 160 T150 160 T200 160 T250 160 T300 160 T350 160 T400 160" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>`;
    const parasols = sunset ? [[50, 186, '#E53935'], [360, 194, '#1E88E5']] : [[40, 184, '#E53935'], [118, 200, '#FDD835'], [318, 190, '#1E88E5'], [384, 206, '#43A047']];
    parasols.forEach(([x, y, c]) => {
      s += `<rect x="${x - 1}" y="${y}" width="2" height="26" fill="#6D4C41"/>`;
      s += `<path d="M${x - 20} ${y + 2} A20 13 0 0 1 ${x + 20} ${y + 2} Z" fill="${c}"/><path d="M${x - 7} ${y + 2} A7 13 0 0 1 ${x + 7} ${y + 2} Z" fill="#fff" opacity=".7"/>`;
    });
    if (!sunset) s += `<circle cx="260" cy="205" r="7" fill="#fff"/><path d="M253 205 A7 7 0 0 1 260 198 V205Z" fill="#E53935"/><path d="M260 212 A7 7 0 0 0 267 205 H260Z" fill="#1E88E5"/>`;
    s += `<path d="M90 210 l3 -7 l3 7 l-7 -4 h8z" fill="#FF7043"/>`;
    return wrap(s, defs);
  }

  function generic() {
    const id = uid();
    return wrap(`<rect width="400" height="220" fill="url(#${id})"/>${cloud(80, 30)}${cloud(300, 40, 0.8)}<path d="M0 220 V150 Q200 120 400 150 V220Z" fill="#9CCC65"/>`, grad(id, [[0, '#4FC3F7'], [1, '#E1F5FE']]));
  }

  const SCENES = { gamcheon, jagalchi, tower, gwangan, haeundae };

  /* ═════════════ 겨울판(season: 'winter') ═════════════
   *  모두 맑은 파란 하늘 + 눈. 뒤로 갈수록 노을빛이 들고 꼬마전구가 많아짐.
   *  opts.christmas가 false면 트리·꼬마전구·리스 같은 크리스마스 장식을 뺌. */
  const INK = '#15245A';
  const BULBS = ['#FF4D5E', '#FFD43B', '#3DDC84', '#3BA7FF', '#FF7AC8'];
  const f1 = (n) => n.toFixed(1);

  /* 하늘에 흩어진 눈송이(멈춘 그림. 움직이는 눈은 snow.js가 그림) */
  function flakes(r, n, y1 = 160, op = 0.9) {
    let s = '';
    for (let i = 0; i < n; i++) s += `<circle cx="${f1(r() * 400)}" cy="${f1(r() * y1)}" r="${f1(0.7 + r() * 1.3)}" fill="#fff" opacity="${(op * (0.55 + r() * 0.45)).toFixed(2)}"/>`;
    return s;
  }
  /* 지붕·천막 위에 소복이 쌓인 눈 */
  function snowCap(x, y, w) {
    return `<rect x="${f1(x - 1)}" y="${f1(y - 2.6)}" width="${f1(w + 2)}" height="4.6" rx="2.3" fill="#fff"/>`
      + `<circle cx="${f1(x + w * 0.28)}" cy="${f1(y + 2)}" r="1.5" fill="#fff"/><circle cx="${f1(x + w * 0.72)}" cy="${f1(y + 2.3)}" r="1.2" fill="#fff"/>`;
  }
  /* 눈 쌓인 소나무(밑동 가운데가 x, y) */
  function pine(x, y, s = 1, dark = false) {
    const g = dark ? '#1F6E56' : '#2E8C6F', g2 = dark ? '#185A47' : '#247A60';
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" stroke="${INK}" stroke-width="1.3" stroke-linejoin="round">
<rect x="-3" y="-8" width="6" height="8" fill="#8A5A3B"/>
<path d="M0 -32 L21 -6 H-21Z" fill="${g2}"/><path d="M0 -46 L17 -21 H-17Z" fill="${g}"/><path d="M0 -58 L12 -36 H-12Z" fill="${g}"/>
<g fill="#fff" stroke-width="1"><path d="M0 -58 L5 -49 q-2.5 1.5 -5 0 q-2.5 1.5 -5 0Z"/><path d="M-17 -21 q4 -4 8 -2 q4 -3 9 -1 q4 -3 8 0 q3 -1 9 3Z"/><path d="M-21 -6 q5 -4 10 -2 q5 -3 10 -1 q5 -3 10 0 q4 -1 12 3Z"/></g></g>`;
  }
  /* 크리스마스 트리 = 소나무 + 별 + 전구 */
  function xmasTree(x, y, s = 1) {
    let b = '';
    [[-8, -14], [7, -12], [-1, -27], [-10, -29], [9, -31], [4, -42], [-5, -44], [0, -36]].forEach(([dx, dy], i) => {
      b += `<circle cx="${dx}" cy="${dy}" r="3.6" fill="${BULBS[i % 5]}" opacity=".35"/><circle cx="${dx}" cy="${dy}" r="1.9" fill="${BULBS[i % 5]}" stroke="${INK}" stroke-width=".6"/>`;
    });
    return pine(x, y, s) + `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})">${b}
<path d="M0 -67 l2.6 5.3 5.8 .8 -4.2 4 1 5.8 -5.2 -2.8 -5.2 2.8 1 -5.8 -4.2 -4 5.8 -.8z" fill="#FFD43B" stroke="${INK}" stroke-width="1.1" stroke-linejoin="round"/></g>`;
  }
  /* 눈사람 */
  function snowman(x, y, s = 1) {
    return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round">
<ellipse cx="0" cy="1" rx="17" ry="3" fill="#15245A" opacity=".15" stroke="none"/>
<circle cx="0" cy="-12" r="13" fill="#fff"/><circle cx="0" cy="-32" r="9.5" fill="#fff"/><circle cx="0" cy="-47" r="7" fill="#fff"/>
<path d="M-7 -40.5 q7 3 14 0 v3.5 q-7 3 -14 0z" fill="#E5333F"/><path d="M3 -38 l2 9 h-4.5z" fill="#E5333F"/>
<path d="M-6 -52 h12 v-2.5 h-3 v-8 h-6 v8 h-3z" fill="${INK}"/>
<circle cx="-2.5" cy="-48.5" r=".9" fill="${INK}" stroke="none"/><circle cx="2.5" cy="-48.5" r=".9" fill="${INK}" stroke="none"/>
<path d="M0 -46.5 l6 1.6 -6 1.2z" fill="#FF8A3D" stroke-width=".8"/>
<circle cx="0" cy="-34" r="1" fill="${INK}" stroke="none"/><circle cx="0" cy="-29" r="1" fill="${INK}" stroke="none"/>
<path d="M-9 -33 l-10 -7 M9 -33 l10 -7 M-16 -38 l-2 -4 M16 -38 l2 -4" fill="none" stroke="#8A5A3B" stroke-width="1.5" stroke-linecap="round"/></g>`;
  }
  /* 꼬마전구 줄(두 점 사이로 처지는 전선 + 전구 n개) */
  function lightString(x0, y0, x1, y1, sag, n, shift = 0) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + sag;
    let s = `<path d="M${x0} ${y0} Q${f1(cx)} ${f1(cy)} ${x1} ${y1}" fill="none" stroke="${INK}" stroke-width=".9"/>`;
    for (let i = 1; i <= n; i++) {
      const t = i / (n + 1), u = 1 - t;
      const x = u * u * x0 + 2 * u * t * cx + t * t * x1, y = u * u * y0 + 2 * u * t * cy + t * t * y1 + 2.4;
      const c = BULBS[(i + shift) % 5];
      s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="4" fill="${c}" opacity=".3"/><ellipse cx="${f1(x)}" cy="${f1(y)}" rx="1.7" ry="2.3" fill="${c}" stroke="${INK}" stroke-width=".5"/>`;
    }
    return s;
  }
  /* 불꽃(가운데 x, y, 반지름) */
  function firework(x, y, rad, color, cls = '') {
    let s = `<g class="fw ${cls}" style="transform-origin:${x}px ${y}px"><circle cx="${x}" cy="${y}" r="${f1(rad * 0.9)}" fill="${color}" opacity=".12"/>`;
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const xa = x + Math.cos(a) * rad * 0.35, ya = y + Math.sin(a) * rad * 0.35;
      const xb = x + Math.cos(a) * rad, yb = y + Math.sin(a) * rad;
      s += `<line x1="${f1(xa)}" y1="${f1(ya)}" x2="${f1(xb)}" y2="${f1(yb)}" stroke="${color}" stroke-width="1.6" stroke-linecap="round"/><circle cx="${f1(xb + Math.cos(a) * 3)}" cy="${f1(yb + Math.sin(a) * 3)}" r="1.2" fill="#fff"/>`;
    }
    return s + `<circle cx="${x}" cy="${y}" r="2.2" fill="#fff"/></g>`;
  }
  function snowHill(d, shade) {
    return `<path d="${d}" fill="#F4F9FF"/>` + (shade ? `<path d="${shade}" fill="#D9E8F7"/>` : '');
  }

  /* 1. 감천문화마을: 알록달록 지붕에 하얀 눈, 계단에 발자국 */
  function gamcheonW(o) {
    const id = uid(), r = rng(11);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(70, 26, 1) + cloud(310, 20, 0.8) + cloud(215, 40, 0.6);
    s += `<rect y="66" width="400" height="26" fill="#3D9BE0"/>` + wavy(76, 1.5, 24, '#CFEAFF', 1.2, 0.8);
    s += snowHill('M0 220 V86 Q90 62 200 72 T400 80 V220Z', 'M0 220 V100 Q120 86 200 92 T400 98 V220Z');
    const colors = ['#FF8A80', '#FFD54F', '#81D4FA', '#CE93D8', '#A5D6A7', '#FFAB91', '#80CBC4', '#F48FB1', '#FFF59D', '#9FA8DA'];
    const roofs = [];
    for (let row = 0; row < 7; row++) {
      const base = 90 + row * 20;
      for (let x = -12 + (row % 2) * 13; x < 412; x += 27) {
        if (x > 156 && x < 222) continue;
        const w = 20 + Math.floor(r() * 6), h = 14 + Math.floor(r() * 8);
        const c = colors[Math.floor(r() * colors.length)];
        const y = base - h;
        s += `<rect x="${x}" y="${y}" width="${w}" height="${h + 10}" fill="${c}" stroke="${INK}" stroke-width=".5" stroke-opacity=".35"/>`;
        s += snowCap(x, y, w);
        s += `<rect x="${x + 4}" y="${y + 5}" width="5" height="5" fill="#FFF6D5" opacity=".95"/>`;
        if (w > 22) s += `<rect x="${x + w - 9}" y="${y + 5}" width="5" height="5" fill="#FFF6D5" opacity=".95"/>`;
        if (row === 1) roofs.push([x, y]);
      }
    }
    for (let i = 0; i < 14; i++) {
      const y = 80 + i * 10, x = 186 - i * 1.4, w = 28 + i * 2.8;
      s += `<rect x="${f1(x)}" y="${y}" width="${f1(w)}" height="6" fill="#FFFFFF"/><rect x="${f1(x)}" y="${y + 6}" width="${f1(w)}" height="4" fill="#C9DCEF"/>`;
      const fx = 200 + (i % 2 ? 3.5 : -3.5) + Math.sin(i * 0.9) * 3;
      s += `<ellipse cx="${f1(fx)}" cy="${y + 3}" rx="${f1(1.4 + i * 0.08)}" ry="${f1(0.9 + i * 0.05)}" fill="#8FA9CC"/>`;
    }
    if (o.christmas) s += lightString(0, 70, 150, 74, 10, 7) + lightString(250, 74, 400, 70, 10, 7, 2);
    s += flakes(r, 40, 120);
    return wrap(s, grad(id, [[0, '#4FAEEA'], [1, '#DDF1FF']]));
  }

  /* 2. 자갈치시장: 천막 위 눈, 어묵 꼬치에서 피어오르는 김 */
  function jagalchiW(o) {
    const id = uid(), r = rng(7);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(60, 22, 0.9) + cloud(180, 30, 0.7);
    s += `<rect y="58" width="400" height="56" fill="#2F8FDB"/>` + wavy(80, 2, 26, '#E1F5FE', 1.4, 0.7) + wavy(96, 2, 30, '#E1F5FE', 1.4, 0.5);
    s += `<g transform="translate(40 70)" stroke="${INK}" stroke-width=".8"><path d="M0 8 H46 L40 18 H6Z" fill="#E5333F"/><rect x="14" y="-4" width="16" height="12" fill="#fff"/><rect x="20" y="-12" width="3" height="8" fill="#455A64"/></g>`;
    s += snowCap(52, 66, 18);
    s += gull(120, 40) + gull(140, 30, 0.8) + gull(100, 52, 0.7);
    s += `<rect x="205" y="72" width="190" height="42" fill="#CFE8FA" stroke="${INK}" stroke-width=".8"/>`;
    for (let x = 212; x < 392; x += 14) s += `<rect x="${x}" y="80" width="8" height="26" fill="#8CCBF5"/>`;
    s += `<path d="M196 78 Q232 36 268 72 Q304 36 340 72 Q372 44 404 70 V80 H196Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`;
    s += `<path d="M200 74 Q232 40 264 70 M272 70 Q304 40 336 70 M344 70 Q372 48 402 68" fill="none" stroke="#D9E8F7" stroke-width="3"/>`;
    s += `<text x="300" y="100" font-size="13" text-anchor="middle" fill="${INK}" font-weight="bold" font-family="sans-serif">자갈치시장</text>`;
    if (o.christmas) s += `<g transform="translate(300 60)" stroke="${INK}" stroke-width=".8"><circle r="7" fill="none" stroke="#2E8C6F" stroke-width="3.6"/><circle r="7" fill="none" stroke="${INK}" stroke-width=".5"/><path d="M-3 6 l3 -3 3 3 -3 4z" fill="#E5333F"/></g>`;
    s += `<rect y="112" width="400" height="108" fill="#DCE7F2"/><path d="M150 220 L185 112 H215 L250 220Z" fill="#F4F9FF"/>`;
    for (let i = 0; i < 9; i++) s += `<ellipse cx="${f1(196 + (i % 2 ? 5 : -5) + i * 0.5)}" cy="${f1(120 + i * 11)}" rx="${f1(1.5 + i * 0.25)}" ry="${f1(1 + i * 0.15)}" fill="#A9BCD6"/>`;
    const awn = ['#E5333F', '#2F80D6', '#FF8A3D', '#E5333F'];
    const fishC = ['#90A4AE', '#4FC3F7', '#FF8A65', '#B0BEC5'];
    [-6, 96, 236, 330].forEach((x, i) => {
      const c = awn[i];
      s += `<rect x="${x + 4}" y="134" width="4" height="46" fill="#5D4037"/><rect x="${x + 80}" y="134" width="4" height="46" fill="#5D4037"/>`;
      for (let j = 0; j < 8; j++) s += `<rect x="${x + j * 11}" y="118" width="11" height="18" fill="${j % 2 ? '#fff' : c}"/>`;
      for (let j = 0; j < 8; j++) s += `<circle cx="${x + 5.5 + j * 11}" cy="136" r="5.5" fill="${j % 2 ? '#fff' : c}"/>`;
      s += `<path d="M${x - 1} 119 q4 -6 11 -4 q6 -4 13 -1 q7 -4 14 0 q7 -4 14 -1 q7 -3 14 0 q7 -4 14 0 q5 -2 9 3 Z" fill="#fff" stroke="${INK}" stroke-width=".7"/>`;
      if (o.christmas && i % 2 === 0) s += lightString(x + 2, 141, x + 86, 141, 6, 5, i);
      s += `<rect x="${x}" y="164" width="88" height="12" rx="2" fill="#8D6E63" stroke="${INK}" stroke-width=".6"/>`;
      if (i === 2) {
        /* 어묵 꼬치 냄비 + 김 */
        s += `<rect x="${x + 18}" y="150" width="52" height="16" rx="3" fill="#B0BEC5" stroke="${INK}" stroke-width=".7"/><rect x="${x + 21}" y="152" width="46" height="5" fill="#C98B4E"/>`;
        for (let k = 0; k < 5; k++) s += `<line x1="${x + 26 + k * 9}" y1="153" x2="${x + 28 + k * 9}" y2="136" stroke="#C9A27A" stroke-width="1.2"/><rect x="${x + 24 + k * 9}" y="140" width="7" height="9" rx="2" fill="#E3A65F" stroke="${INK}" stroke-width=".5"/>`;
        for (let k = 0; k < 3; k++) s += `<path class="steam" d="M${x + 30 + k * 14} 136 q-5 -7 0 -13 t0 -13" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".85"/>`;
      } else {
        for (let k = 0; k < 4; k++) {
          const fc = fishC[(i + k) % fishC.length];
          s += `<g transform="translate(${x + 14 + k * 20} 160)"><ellipse rx="9" ry="4" fill="${fc}"/><path d="M8 0 L14 -4 L14 4Z" fill="${fc}"/><circle cx="-5" cy="-1" r="1.2" fill="#263238"/></g>`;
        }
      }
      s += `<ellipse cx="${x + 44}" cy="196" rx="20" ry="7" fill="#E5333F"/><ellipse cx="${x + 44}" cy="194" rx="16" ry="4" fill="#4FC3F7"/>`;
    });
    s += flakes(r, 36, 110);
    return wrap(s, grad(id, [[0, '#4FAEEA'], [1, '#DDF1FF']]));
  }

  /* 3. 용두산공원·부산타워: 눈 덮인 소나무와 하얀 타워 */
  function towerW(o) {
    const id = uid(), r = rng(5);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += cloud(80, 30, 1) + cloud(200, 18, 0.7);
    s += `<path d="M0 104 Q60 78 120 98 Q180 76 240 100 V110 H0Z" fill="#9FB8D6"/><path d="M40 88 Q60 80 78 86 L70 90 Q60 86 50 92Z M150 86 Q170 78 190 86 L182 90 Q170 85 160 90Z" fill="#fff"/>`;
    s += `<rect y="104" width="400" height="50" fill="#5DB4EE"/>` + wavy(120, 1.5, 22, '#E3F3FF', 1, 0.8);
    s += `<g transform="translate(60 114)"><rect width="40" height="8" fill="#FF8A3D"/><rect x="8" y="-8" width="20" height="8" fill="#fff"/></g>`;
    for (let x = -4; x < 404; x += 16) {
      const h = 14 + Math.floor(r() * 26);
      s += `<rect x="${x}" y="${152 - h}" width="14" height="${h + 6}" fill="${['#F2F6FA', '#D6E2EE', '#FFE7C4', '#C3D3E3'][Math.floor(r() * 4)]}"/>`;
      s += snowCap(x, 152 - h, 14);
    }
    s += snowHill('M0 220 V170 Q120 140 260 150 Q340 156 400 170 V220Z', 'M0 220 V188 Q140 168 260 176 Q340 180 400 190 V220Z');
    s += pine(26, 182, 0.75) + pine(66, 168, 0.62) + pine(112, 164, 0.55, true) + pine(338, 172, 0.62) + pine(378, 186, 0.78, true);
    s += `<path d="M250 160 Q270 140 290 160Z" fill="#fff" stroke="${INK}" stroke-width="1"/>`;
    s += `<g stroke="${INK}" stroke-width="1.1" stroke-linejoin="round">`;
    s += `<rect x="266" y="44" width="9" height="114" fill="#FFFFFF"/>`;
    s += `<rect x="252" y="34" width="37" height="14" rx="5" fill="#FFFFFF"/><rect x="255" y="39" width="31" height="4" fill="#7FC6F2" stroke="none"/>`;
    s += `<rect x="261" y="24" width="19" height="11" rx="3" fill="#FFFFFF"/><rect x="269.5" y="6" width="2" height="18" fill="#B0BEC5"/><circle cx="270.5" cy="6" r="2" fill="#E5333F"/></g>`;
    s += snowCap(252, 34, 37);
    if (o.christmas) {
      s += lightString(270, 26, 228, 160, -6, 8) + lightString(271, 26, 312, 160, -6, 8, 2);
      s += lightString(0, 150, 120, 152, 8, 5, 1) + lightString(300, 152, 400, 150, 8, 4, 3);
    }
    s += flakes(r, 40, 140);
    return wrap(s, grad(id, [[0, '#6BBDF0'], [1, '#E6F4FF']]));
  }

  /* 4. 광안리·광안대교: 복숭아빛 노을, 다리에 불이 하나둘 켜짐 */
  function gwanganW(o) {
    const id = uid(), sid = uid(), r = rng(23);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += `<circle cx="330" cy="92" r="30" fill="#FFE3B0" opacity=".45"/><circle cx="330" cy="96" r="15" fill="#FFD27A"/>`;
    s += cloud(80, 30, 1, '#FFE6DA') + cloud(210, 22, 0.7, '#FFE6DA');
    for (let x = -4; x < 404; x += 14) {
      const h = 14 + Math.floor(r() * 34);
      s += `<rect x="${x}" y="${118 - h}" width="12" height="${h}" fill="#5E5A92"/>` + snowCap(x, 118 - h, 12);
      for (let wy = 118 - h + 5; wy < 114; wy += 6) if (r() > 0.5) s += `<rect x="${x + 3}" y="${wy}" width="2.2" height="2.2" fill="#FFE082"/>`;
    }
    s += `<rect y="116" width="400" height="104" fill="url(#${sid})"/>`;
    const curves = [[[0, 106], [90, 100], [138, 62]], [[138, 62], [200, 158], [262, 62]], [[262, 62], [310, 100], [400, 106]]];
    let lights = '', hangers = '', refl = '';
    curves.forEach(([p0, p1, p2], ci) => {
      s += `<path d="M${p0[0]} ${p0[1]} Q${p1[0]} ${p1[1]} ${p2[0]} ${p2[1]}" fill="none" stroke="#fff" stroke-width="1.6"/>`;
      const n = 18;
      for (let i = 1; i < n; i++) {
        const t = i / n, u = 1 - t;
        const x = u * u * p0[0] + 2 * u * t * p1[0] + t * t * p2[0];
        const y = u * u * p0[1] + 2 * u * t * p1[1] + t * t * p2[1];
        const c = BULBS[(i + ci * 3) % 5];
        const on = ((i * 7 + ci * 5) % 10) < 6; /* 하나둘 켜지는 중: 일부만 켜짐 */
        hangers += `<line x1="${f1(x)}" y1="${f1(y)}" x2="${f1(x)}" y2="110" stroke="#fff" stroke-width=".5" opacity=".7"/>`;
        lights += on ? `<circle cx="${f1(x)}" cy="${f1(y)}" r="3.6" fill="${c}" opacity=".35"/><circle cx="${f1(x)}" cy="${f1(y)}" r="1.6" fill="${c}"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="1.3" fill="#fff" opacity=".8"/>`;
        if (on && i % 3 === 0) refl += `<rect x="${f1(x - 1)}" y="${124 + (i % 4) * 3}" width="2" height="${30 + (i % 5) * 8}" fill="${c}" opacity=".3"/>`;
      }
    });
    s += refl + hangers;
    s += `<g stroke="${INK}" stroke-width=".9"><rect x="135" y="60" width="6" height="78" fill="#fff"/><rect x="259" y="60" width="6" height="78" fill="#fff"/></g>`;
    s += snowCap(135, 60, 6) + snowCap(259, 60, 6);
    s += `<rect y="108" width="400" height="5" fill="#F4F9FF" stroke="${INK}" stroke-width=".6"/><rect y="113" width="400" height="3" fill="#8C8FB8"/>`;
    for (let x = 4; x < 400; x += 10) s += `<circle cx="${x}" cy="110.5" r="1" fill="#FFD43B"/>`;
    s += lights;
    for (let i = 0; i < 6; i++) s += `<rect x="${318 - i * 3}" y="${122 + i * 8}" width="${24 + i * 6}" height="2" rx="1" fill="#FFD27A" opacity=".5"/>`;
    s += wavy(150, 1.5, 28, '#8FA6E0', 1.2, 0.8) + wavy(168, 1.5, 34, '#8FA6E0', 1.2, 0.6);
    s += snowHill('M0 220 V190 Q200 176 400 192 V220Z', 'M0 220 V204 Q200 194 400 206 V220Z');
    if (o.christmas) s += lightString(0, 190, 130, 186, 9, 6) + lightString(270, 186, 400, 192, 9, 6, 3);
    s += flakes(r, 30, 100, 0.8);
    return wrap(s, grad(id, [[0, '#5A8FD8'], [0.55, '#F4AFA0'], [1, '#FFD7B0']]) + grad(sid, [[0, '#6E7FC9'], [1, '#3B4C9A']]));
  }

  /* 5. 해운대 해수욕장: 해 질 녘, 눈 쌓인 모래사장, 트리와 눈사람 */
  function haeundaeW(o) {
    const id = uid(), sid = uid(), r = rng(3);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    s += `<circle cx="260" cy="100" r="40" fill="#FFE082" opacity=".35"/><circle cx="260" cy="100" r="22" fill="#FFC857"/>`;
    s += cloud(70, 30, 1, '#FFD9CF') + cloud(190, 20, 0.7, '#FFD9CF');
    for (let x = 0; x < 120; x += 15) {
      const h = 30 + Math.floor(r() * 40);
      s += `<rect x="${x}" y="${102 - h}" width="12" height="${h}" fill="#6F6AA6"/>` + snowCap(x, 102 - h, 12);
      for (let wy = 102 - h + 6; wy < 98; wy += 7) s += `<rect x="${x + 3}" y="${wy}" width="6" height="2" fill="#FFE082" opacity=".9"/>`;
    }
    s += `<path d="M320 102 Q360 76 410 96 V104 H320Z" fill="#5B5E8E"/><path d="M340 90 Q360 80 380 86 L372 90 Q360 86 350 92Z" fill="#fff"/>`;
    s += `<rect y="100" width="400" height="64" fill="url(#${sid})"/>`;
    for (let i = 0; i < 6; i++) s += `<rect x="${248 - i * 3}" y="${106 + i * 8}" width="${24 + i * 6}" height="2" rx="1" fill="#FFE082" opacity=".5"/>`;
    s += wavy(118, 2, 30, '#fff', 1.6, 0.55) + wavy(134, 2.5, 36, '#fff', 1.8, 0.7) + wavy(150, 3, 42, '#fff', 2.2, 0.85);
    s += `<path d="M0 164 Q25 156 50 162 T100 162 T150 162 T200 162 T250 162 T300 162 T350 162 T400 162 V220 H0Z" fill="#FFE9D2"/>`;
    s += `<path d="M0 170 Q60 160 120 168 T240 166 T400 170 V220 H0Z" fill="#FBFDFF"/><path d="M0 196 Q100 186 200 194 T400 198 V220 H0Z" fill="#E4EEF8"/>`;
    s += `<path d="M0 162 Q25 154 50 160 T100 160 T150 160 T200 160 T250 160 T300 160 T350 160 T400 160" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>`;
    if (o.christmas) {
      s += lightString(0, 106, 70, 110, 12, 5) + lightString(70, 110, 130, 104, 10, 4, 2);
      s += xmasTree(70, 206, 1.15);
      for (let i = 0; i < 3; i++) s += `<g stroke="${INK}" stroke-width=".7"><rect x="${88 + i * 11}" y="${198 - (i % 2) * 2}" width="9" height="8" fill="${['#E5333F', '#FFD43B', '#3BA7FF'][i]}"/><path d="M${92.5 + i * 11} ${198 - (i % 2) * 2} v8" stroke="#fff" stroke-width="1.4"/></g>`;
    } else {
      s += pine(70, 206, 1.1);
    }
    s += snowman(338, 208, 1);
    s += flakes(r, 30, 96, 0.85);
    return wrap(s, grad(id, [[0, '#4A6FBF'], [0.5, '#F39C8E'], [1, '#FFD3A0']]) + grad(sid, [[0, '#F7A88E'], [1, '#5B6BB8']]));
  }

  /* 엔딩: 눈 내리는 푸른 밤바다 위 불꽃놀이와 반짝이는 전구 (중요한 그림은 가운데에) */
  function endingW(o) {
    const id = uid(), sid = uid(), r = rng(31);
    let s = `<rect width="400" height="220" fill="url(#${id})"/>`;
    for (let i = 0; i < 50; i++) s += `<circle cx="${f1(r() * 400)}" cy="${f1(r() * 90)}" r="${f1(0.4 + r() * 0.9)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`;
    s += `<circle cx="142" cy="20" r="11" fill="#FFF6D5" opacity=".25"/><circle cx="142" cy="20" r="6.5" fill="#FFF3C4"/><circle cx="145" cy="18.4" r="5.4" fill="#152F6E"/>`;
    s += firework(200, 40, 24, '#FFD43B', 'fw1') + firework(160, 64, 14, '#FF7AC8', 'fw2') + firework(244, 66, 16, '#3DDC84', 'fw3');
    s += firework(52, 50, 18, '#3BA7FF', 'fw4') + firework(350, 44, 20, '#FF4D5E', 'fw5');
    for (let x = 0; x < 110; x += 15) {
      const h = 22 + Math.floor(r() * 34);
      s += `<rect x="${x}" y="${104 - h}" width="12" height="${h}" fill="#26326E"/>` + snowCap(x, 104 - h, 12);
      for (let wy = 104 - h + 6; wy < 100; wy += 7) if (r() > 0.35) s += `<rect x="${x + 3}" y="${wy}" width="6" height="2" fill="#FFE082"/>`;
    }
    s += `<path d="M300 104 Q350 80 410 98 V106 H300Z" fill="#22306A"/>`;
    s += `<rect y="102" width="400" height="70" fill="url(#${sid})"/>`;
    [[200, '#FFD43B'], [160, '#FF7AC8'], [244, '#3DDC84'], [52, '#3BA7FF'], [350, '#FF4D5E']].forEach(([x, c], i) => {
      for (let k = 0; k < 4; k++) s += `<rect x="${x - 6 + k * 3}" y="${108 + k * 9 + (i % 2) * 3}" width="${12 - k * 2}" height="2" rx="1" fill="${c}" opacity="${(0.45 - k * 0.08).toFixed(2)}"/>`;
    });
    s += wavy(124, 2, 30, '#9CB8F2', 1.4, 0.5) + wavy(142, 2.5, 36, '#9CB8F2', 1.6, 0.6) + wavy(160, 3, 42, '#C9DAFF', 2, 0.7);
    s += `<path d="M0 172 Q50 162 100 170 T200 168 T300 170 T400 168 V220 H0Z" fill="#E9F1FB"/><path d="M0 198 Q100 188 200 196 T400 198 V220 H0Z" fill="#CFDDF0"/>`;
    if (o.christmas) {
      s += lightString(0, 168, 100, 172, 10, 6) + lightString(100, 172, 200, 168, 10, 6, 2) + lightString(200, 168, 300, 172, 10, 6, 4) + lightString(300, 172, 400, 168, 10, 6, 1);
      s += xmasTree(36, 210, 0.9);
    }
    s += snowman(372, 212, 0.85);
    s += flakes(r, 45, 200, 0.8);
    return wrap(s, grad(id, [[0, '#0B1640'], [0.6, '#1C3A7A'], [1, '#3A63B0']]) + grad(sid, [[0, '#2C4E9E'], [1, '#14245E']]));
  }

  const WINTER = { gamcheon: gamcheonW, jagalchi: jagalchiW, tower: towerW, gwangan: gwanganW, haeundae: haeundaeW, ending: endingW };

  /* 코드로 그린 부캉이(아기 상어). 그림 파일(characterImage)이 있으면 그 이미지를 먼저 씀
   *  colors: (선택) 실시간 대결에서 학생마다 몸 색을 다르게 할 때 { body, dark, mid, light }
   *          비우면 원래 파란 부캉이 그대로 */
  /* 겨울판 크리스마스(config season 'winter' + christmas)면 산타 모자를 씌움. 실시간 대결 학생 부캉이도 같이 바뀜 */
  const SANTA_HAT = `<path d="M29 32 Q34 8 58 6 Q76 6 84 20 Q78 16 72 18 Q70 26 71 31Z" fill="#E5333F"/>
<path d="M58 6 Q70 7 76 14 Q68 12 62 16Z" fill="#B81F2C" opacity=".55"/>
<circle cx="85" cy="21" r="7" fill="#fff" stroke="#DCE7F2" stroke-width="1.2"/>
<path d="M25 33 Q50 22 75 31 Q77 36 74 40 Q50 31 27 41 Q22 38 25 33Z" fill="#fff" stroke="#DCE7F2" stroke-width="1.2"/>`;
  function wantsHat() {
    const C = typeof GAME_CONFIG !== 'undefined' ? GAME_CONFIG : {};
    return C.season === 'winter' && C.christmas !== false;
  }

  function character(colors = {}) {
    const hat = wantsHat() ? SANTA_HAT : '';
    const body = colors.body || '#4FA8EC', dark = colors.dark || '#2F7FC9';
    const mid = colors.mid || '#3B93DC', light = colors.light || '#6CBBF3';
    return `<svg viewBox="0 0 100 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="부캉이">
<ellipse cx="50" cy="107" rx="28" ry="4.5" fill="#000" opacity=".15"/>
<path d="M70 92 Q90 92 97 74 Q95 92 99 106 Q84 98 68 100Z" fill="${dark}"/>
<path d="M40 24 Q50 -2 66 20 Q56 18 52 26Z" fill="${dark}"/>
<ellipse cx="50" cy="62" rx="37" ry="42" fill="${body}"/>
<ellipse cx="50" cy="50" rx="30" ry="22" fill="${light}" opacity=".55"/>
<ellipse cx="13" cy="76" rx="8" ry="15" fill="${mid}" transform="rotate(35 13 76)"/>
<ellipse cx="87" cy="76" rx="8" ry="15" fill="${mid}" transform="rotate(-35 87 76)"/>
<path d="M22 70 Q50 58 78 70 Q78 100 50 102 Q22 100 22 70Z" fill="#EAF6FF"/>
<path d="M19 52 q-3 4 0 8 M23 50 q-3 5 0 10 M81 52 q3 4 0 8 M77 50 q3 5 0 10" fill="none" stroke="${dark}" stroke-width="1.6" stroke-linecap="round"/>
<circle cx="37" cy="49" r="7.2" fill="#1B2A3A"/><circle cx="63" cy="49" r="7.2" fill="#1B2A3A"/>
<circle cx="39.4" cy="46.2" r="2.7" fill="#fff"/><circle cx="65.4" cy="46.2" r="2.7" fill="#fff"/>
<circle cx="35" cy="51.6" r="1.2" fill="#fff" opacity=".8"/><circle cx="61" cy="51.6" r="1.2" fill="#fff" opacity=".8"/>
<ellipse cx="25" cy="62" rx="6" ry="3.5" fill="#FF8FA3" opacity=".75"/><ellipse cx="75" cy="62" rx="6" ry="3.5" fill="#FF8FA3" opacity=".75"/>
<path d="M38 62 Q50 64 62 62 Q60 76 50 77 Q40 76 38 62Z" fill="#E8596E"/>
<path d="M45 75 Q50 71 55 75 Q50 77.5 45 75Z" fill="#FF9AAA"/>
<path d="M39 62.2 l2.6 4 l2.6 -3.6 l2.6 4 l2.6 -3.8 l2.6 3.8 l2.6 -4 l2.6 3.6 l2.6 -4 Z" fill="#fff"/>
<ellipse cx="50" cy="88" rx="9" ry="4" fill="#fff" opacity=".6"/>
${hat}</svg>`;
  }

  return {
    /* render(key): 원래(여름) 그림. 실시간 대결도 이렇게 부름
     * render(key, { season: 'winter', christmas: true }): 겨울 그림('ending' = 엔딩 밤바다) */
    render(key, opts) {
      const o = opts || {};
      if (o.season === 'winter' && WINTER[key]) return WINTER[key]({ christmas: o.christmas !== false });
      if (key === 'ending') return haeundae({ sunset: true });
      return (SCENES[key] || generic)(opts);
    },
    character,
  };
})();
