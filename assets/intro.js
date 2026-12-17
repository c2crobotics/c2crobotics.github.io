/* Home-page intro: a short "coast to coast" animation while the page loads.
   - A line draws from one coast to the other with a little robot riding it, then the C2C
     logo, name and tagline appear; the panel lifts away once the page has loaded.
   - Shown once per browser visit (sessionStorage), never with "reduce motion", never to
     automated browsers. Click, tap or any key skips it. Add ?intro=1 to the address to see it again.
   - The page underneath is already rendered, so search engines and screen readers get it as usual.
   Load it as the first thing inside <body>. */
(() => {
  const q = new URLSearchParams(location.search);
  const force = q.has('intro');
  let seen = false;
  try { seen = sessionStorage.getItem('c2c-intro') === '1'; } catch (e) {}
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!force && (seen || reduce || navigator.webdriver)) return;
  try { sessionStorage.setItem('c2c-intro', '1'); } catch (e) {}

  let zh = false;
  try { zh = localStorage.getItem('c2c-lang') === 'zh'; } catch (e) {}
  const T = zh
    ? { name: 'Coast 2 Coast Robotics', tag: '让好奇的孩子成长为工程师', skip: '跳过' }
    : { name: 'Coast 2 Coast Robotics', tag: 'Where curious kids become engineers.', skip: 'Skip' };

  const PATH = 'M30 150 C 120 60, 210 190, 300 120 S 480 50, 570 110';
  const css = `
#c2cIntro{position:fixed;inset:0;z-index:2147483000;background:#f4f7fd;display:grid;place-items:center;overflow:hidden;
  border-radius:0 0 0 0;transition:transform .75s cubic-bezier(.7,0,.2,1),border-radius .75s cubic-bezier(.7,0,.2,1);cursor:pointer;
  font-family:"Inter",system-ui,sans-serif;color:#14203a}
#c2cIntro.out{transform:translateY(-102%);border-radius:0 0 48px 48px}
#c2cIntro .ci-glow{position:absolute;width:70vmax;height:70vmax;border-radius:50%;background:radial-gradient(closest-side,#dfe9ff,rgba(244,247,253,0));
  top:50%;left:50%;transform:translate(-50%,-50%) scale(.6);opacity:0;animation:ciGlow 1.4s ease-out .1s forwards}
#c2cIntro .ci-in{position:relative;display:grid;justify-items:center;gap:6px;width:min(600px,90vw);transition:transform .75s cubic-bezier(.7,0,.2,1),opacity .5s}
#c2cIntro.out .ci-in{transform:translateY(40px);opacity:0}
#c2cIntro .ci-logo{width:min(520px,82vw,54vh);height:min(520px,82vw,54vh);border-radius:50%;background:#fff;box-shadow:0 18px 40px -18px rgba(31,63,214,.55);display:grid;place-items:center;
  transform:scale(.4) rotate(-20deg);opacity:0;animation:ciPop .7s cubic-bezier(.3,1.6,.5,1) .75s forwards}
#c2cIntro .ci-logo img{width:88%;height:88%;border-radius:50%}
#c2cIntro svg{width:100%;height:auto;margin-top:-6px;overflow:visible}
#c2cIntro .ci-base{fill:none;stroke:#d6e3ff;stroke-width:4;stroke-linecap:round;stroke-dasharray:2 12}
#c2cIntro .ci-line{fill:none;stroke:#1f3fd6;stroke-width:5;stroke-linecap:round;stroke-dasharray:var(--len);stroke-dashoffset:var(--len)}
#c2cIntro .ci-pin{fill:#fff;stroke:#1f3fd6;stroke-width:4;transform-box:fill-box;transform-origin:center;transform:scale(0)}
#c2cIntro .ci-pin.a{animation:ciPin .35s cubic-bezier(.3,1.6,.5,1) .1s forwards}
#c2cIntro .ci-pin.b{animation:ciPin .35s cubic-bezier(.3,1.6,.5,1) 1.25s forwards;fill:#1f3fd6}
#c2cIntro .ci-name{font-family:"Fraunces",Georgia,serif;font-variation-settings:"SOFT" 100;font-weight:600;font-size:clamp(1.6rem,5vw,2.4rem);
  letter-spacing:-.01em;margin-top:-18px;display:flex;flex-wrap:wrap;justify-content:center}
#c2cIntro .ci-name span{display:inline-block;opacity:0;transform:translateY(.5em);animation:ciRise .5s cubic-bezier(.2,.8,.2,1) forwards}
#c2cIntro .ci-tag{color:#5b6478;font-size:clamp(.9rem,2.6vw,1.05rem);opacity:0;animation:ciFade .6s ease 1.55s forwards}
#c2cIntro .ci-bar{width:120px;height:4px;border-radius:4px;background:#e1e9fa;overflow:hidden;margin-top:18px;opacity:0;animation:ciFade .4s ease 1.7s forwards}
#c2cIntro .ci-bar i{display:block;height:100%;width:40%;border-radius:4px;background:#8ec1ff;animation:ciLoad 1s ease-in-out infinite}
#c2cIntro .ci-skip{position:absolute;right:18px;bottom:18px;font:600 .78rem/1 "Inter",system-ui,sans-serif;color:#5b6478;background:#fff;border:0;
  padding:9px 14px;border-radius:999px;box-shadow:0 6px 18px -12px rgba(20,32,58,.4);cursor:pointer;opacity:0;animation:ciFade .4s ease .6s forwards}
#c2cIntro .ci-skip:focus-visible{outline:2px solid #1f3fd6;outline-offset:2px}
@keyframes ciPin{to{transform:scale(1)}}
@keyframes ciPop{to{transform:none;opacity:1}}
@keyframes ciRise{to{opacity:1;transform:none}}
@keyframes ciFade{to{opacity:1}}
@keyframes ciGlow{to{opacity:1;transform:translate(-50%,-50%) scale(1)}}
@keyframes ciLoad{0%{transform:translateX(-100%)}100%{transform:translateX(250%)}}
html.ci-lock,html.ci-lock body{overflow:hidden}`;
  const st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);

  const letters = [...T.name].map((c, i) => `<span style="animation-delay:${(1.0 + i * 0.025).toFixed(3)}s">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  const el = document.createElement('div');
  el.id = 'c2cIntro';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="ci-glow"></div><div class="ci-in">
    <div class="ci-logo"><img src="assets/img/logo.png" alt=""></div>
    <svg viewBox="0 0 600 200" aria-hidden="true">
      <path class="ci-base" d="${PATH}"/>
      <path class="ci-line" d="${PATH}"/>
      <circle class="ci-pin a" cx="30" cy="150" r="9"/><circle class="ci-pin b" cx="570" cy="110" r="9"/>
      <g class="ci-bot" transform="translate(30 150)">
        <g transform="translate(-15,-34)">
          <line x1="15" y1="2" x2="15" y2="8" stroke="#14203a" stroke-width="2.5" stroke-linecap="round"/>
          <circle cx="15" cy="2" r="3" fill="#8ec1ff"/>
          <rect x="2" y="8" width="26" height="20" rx="7" fill="#14203a"/>
          <circle cx="10" cy="18" r="3.2" fill="#8ec1ff"/><circle cx="20" cy="18" r="3.2" fill="#8ec1ff"/>
          <rect x="6" y="28" width="18" height="6" rx="3" fill="#1f3fd6"/>
        </g>
      </g>
    </svg>
    <div class="ci-name" aria-hidden="true">${letters}</div>
    <div class="ci-tag">${T.tag}</div>
    <div class="ci-bar"><i></i></div>
  </div><button type="button" class="ci-skip" tabindex="-1">${T.skip} →</button>`;
  const line = el.querySelector('.ci-line');
  document.documentElement.classList.add('ci-lock');
  (document.body || document.documentElement).prepend(el);
  /* the line and the robot run off one clock so the robot always sits at the tip of the line */
  const bot = el.querySelector('.ci-bot');
  let len = 700;
  try { len = line.getTotalLength(); } catch (e) {}
  line.style.setProperty('--len', len);
  const ease = x => {                         // cubic-bezier(.6,0,.25,1)
    const bx = t => 3 * (1 - t) * (1 - t) * t * .6 + 3 * (1 - t) * t * t * .25 + t * t * t;
    const by = t => 3 * (1 - t) * t * t + t * t * t;
    let lo = 0, hi = 1, t = x;
    for (let i = 0; i < 20; i++) { t = (lo + hi) / 2; if (bx(t) < x) lo = t; else hi = t; }
    return by(t);
  };
  const start = performance.now() + 150, DUR = 1150;
  const step = now => {
    const p = Math.min(1, Math.max(0, (now - start) / DUR)), d = ease(p) * len;
    line.style.strokeDashoffset = len - d;
    try { const pt = line.getPointAtLength(d); bot.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${pt.y.toFixed(1)})`); } catch (e) {}
    if (p < 1 && el.isConnected) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);

  /* leave once the page has loaded and the animation has played (at least 2.7s, at most 4.5s) */
  const t0 = performance.now();
  let gone = false;
  const leave = () => {
    if (gone) return; gone = true;
    el.classList.add('out');
    document.documentElement.classList.remove('ci-lock');
    setTimeout(() => { el.remove(); st.remove(); }, 800);
    removeEventListener('keydown', leave);
  };
  const ready = () => setTimeout(leave, Math.max(0, 2700 - (performance.now() - t0)));
  if (document.readyState === 'complete') ready(); else addEventListener('load', ready, { once: true });
  setTimeout(leave, 4500);
  el.addEventListener('click', leave);
  addEventListener('keydown', leave);
})();
