/* 겨울 연출: 내리는 눈(캔버스 한 장), 정답 반짝임, 위쪽 꼬마전구 반짝임
 *  - 눈송이 수는 config.js의 effects.snowflakes
 *  - 문제 칸·키패드·카드 위에는 눈을 그리지 않음(가리지 않게)
 *  - 멈춤 화면·숨겨진 탭에서는 멈추고, '움직임 줄이기' 설정 기기에서는 켜지 않음 */
const Snow = (() => {
  const C = window.GAME_CONFIG || {};
  const ENABLED = C.season === 'winter';
  const COUNT = (C.effects && C.effects.snowflakes) || 40;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  const reduced = () => !!(reduce && reduce.matches);
  // 눈이 그려지지 않는 곳(보이는 것만)
  const KEEP_CLEAR = '.question, .keypad, .start-card, .level-card, .card, .pause-card, .ending-msg, .result-head h2';

  let canvas = null, ctx = null, W = 0, H = 0, dpr = 1;
  let flakes = [];
  let raf = 0, last = 0, held = false, clearRects = [], lastRects = 0;

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);   // 저사양 태블릿을 위해 해상도를 낮게
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastRects = 0;
  }
  function makeFlake(top) {
    const r = 1.4 + Math.random() * 2.4;
    return {
      x: Math.random() * W, y: top ? -10 - Math.random() * 40 : Math.random() * H, r,
      vy: 16 + r * 9 + Math.random() * 10,          // 큰 눈송이가 조금 더 빨리
      sway: 8 + Math.random() * 18, phase: Math.random() * Math.PI * 2, spin: 0.6 + Math.random() * 0.8,
      a: 0.55 + Math.random() * 0.4,
    };
  }
  function updateRects(now) {
    if (now - lastRects < 400) return;
    lastRects = now;
    clearRects = [];
    document.querySelectorAll('.screen.active ' + KEEP_CLEAR.split(', ').join(', .screen.active ')).forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width && b.height) clearRects.push([b.left - 4, b.top - 4, b.right + 4, b.bottom + 4]);
    });
  }
  const covered = (x, y) => clearRects.some((q) => x > q[0] && x < q[2] && y > q[1] && y < q[3]);

  function frame(now) {
    raf = 0;
    if (held || document.hidden) return;
    const dt = Math.min(0.05, (now - (last || now)) / 1000);
    last = now;
    updateRects(now);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = '#fff';
    for (const f of flakes) {
      f.y += f.vy * dt;
      f.phase += f.spin * dt;
      const x = f.x + Math.sin(f.phase) * f.sway;
      if (f.y > H + 10) Object.assign(f, makeFlake(true));
      if (covered(x, f.y)) continue;
      ctx.globalAlpha = f.a;
      ctx.beginPath();
      ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  }
  function start() {
    if (!canvas || raf || held || document.hidden || reduced()) return;
    last = 0;
    raf = requestAnimationFrame(frame);
  }
  function stop() {
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }

  function init() {
    if (!ENABLED) return;
    canvas = document.createElement('canvas');
    canvas.className = 'snow-layer';
    canvas.setAttribute('aria-hidden', 'true');
    document.getElementById('app').appendChild(canvas);
    ctx = canvas.getContext('2d');
    resize();
    flakes = Array.from({ length: COUNT }, () => makeFlake(false));
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
    if (reduce && reduce.addEventListener) reduce.addEventListener('change', () => { if (reduced()) { stop(); ctx.clearRect(0, 0, W, H); } else start(); });
    start();
  }

  /* 정답일 때 입력칸 둘레에 작은 별·눈꽃이 반짝 */
  function sparkle(el, n = 7) {
    if (!ENABLED || reduced() || !el) return;
    const b = el.getBoundingClientRect();
    const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + Math.random() * 0.5;
      const d = Math.max(b.width, b.height) * (0.75 + Math.random() * 0.35);
      const s = document.createElement('span');
      s.className = 'sparkle' + (i % 2 ? ' flake' : '');
      s.style.left = `${cx}px`;
      s.style.top = `${cy}px`;
      s.style.setProperty('--dx', `${Math.cos(a) * d}px`);
      s.style.setProperty('--dy', `${Math.sin(a) * d * 0.7}px`);
      s.style.animationDelay = `${(Math.random() * 0.08).toFixed(2)}s`;
      frag.appendChild(s);
      setTimeout(() => s.remove(), 800);
    }
    document.body.appendChild(frag);
  }

  /* 명소 도착 때 위쪽 꼬마전구가 한 번 촤르르 켜짐 */
  function flashLights() {
    if (!ENABLED) return;
    document.querySelectorAll('.screen.active .lights').forEach((el) => {
      el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
    });
  }

  return {
    init,
    pause() { held = true; stop(); },
    resume() { held = false; start(); },
    refresh() { lastRects = 0; },
    sparkle,
    flashLights,
    enabled: ENABLED,
  };
})();
