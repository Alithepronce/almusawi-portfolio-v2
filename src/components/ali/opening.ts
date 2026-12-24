import quads from './turn.json';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * الـ«ع» تلف وية التمرير، والمربع الأحمر الي جوّاها ينفتح لحد ما يصير هو قسم الحلقات.
 * turn.json: زوايا وجه المربع بكل لقطة من رندر Blender (AliStudio/shared/brand/site/data/render.py).
 * near: قطع مقربة من آخر لقطة، حتى التكبير يبقى حاد. at: مكان القطعة من الصورة الكاملة (يسار، يمين، فوك، جوه).
 */
const near = [{ src: 'a', at: [0.11, 0.43, 0.08, 0.6] }, { src: 'b', at: [0.205, 0.385, 0.235, 0.395] }];

export function opening(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const header = $('.top'), track = $('.opening'), stage = $('.stage'), letter = $('.letter');
  const canvas = $<HTMLCanvasElement>('.hero canvas');
  const words = $('.words'), inside = $('.episodes'), body = $('.episodes .wrap');
  const toned = Array.from(root.querySelectorAll<HTMLElement>('[data-tone]')).filter((e) => e !== header);
  const calm = matchMedia('(prefers-reduced-motion: no-preference)');
  const live = { matches: false };
  const ctx = canvas.getContext('2d')!;
  const frames: HTMLImageElement[] = [];
  const close: { im: HTMLImageElement; at: number[] }[] = [];
  let ticking = 0;

  const get = (name: string, done: (im: HTMLImageElement) => void) => {
    const im = new Image();
    im.src = `/home/turn/${name}.webp`;
    im.decode().then(() => { done(im); tick(); }, () => {});
  };
  const load = () => {
    quads.forEach((_, i) => i && get(String(i).padStart(2, '0'), (im) => { frames[i] = im; }));
    near.forEach(({ src, at }, i) => get(`near-${src}`, (im) => { close[i] = { im, at }; }));
  };

  // يرسم الـ«ع» على قد الشاشة بالضبط، مو صورة تتمطط
  const draw = (f: number, x: number, y: number, w: number, h: number, vw: number, vh: number) => {
    const d = Math.min(2, devicePixelRatio || 1), W = Math.round(vw * d), H = Math.round(vh * d);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, vw, vh); ctx.imageSmoothingQuality = 'high';
    const put = (im: HTMLImageElement, [l, r, t, b]: number[], cut = 0) => {   // cut: نقص حافة القطعة، حتى ما يبين خط حولها
      const X = x + l * w, Y = y + t * h, kx = im.naturalWidth / ((r - l) * w), ky = im.naturalHeight / ((b - t) * h);
      const px = (v: number) => Math.round(v * d) / d;
      const x0 = px(Math.max(0, X + cut)), y0 = px(Math.max(0, Y + cut)), x1 = px(Math.min(vw, x + r * w - cut)), y1 = px(Math.min(vh, y + b * h - cut));
      if (x1 <= x0 || y1 <= y0) return;
      ctx.clearRect(x0, y0, x1 - x0, y1 - y0);
      ctx.drawImage(im, (x0 - X) * kx, (y0 - Y) * ky, (x1 - x0) * kx, (y1 - y0) * ky, x0, y0, x1 - x0, y1 - y0);
    };
    put(frames[f], [0, 1, 0, 1]);
    if (f === quads.length - 1) close.forEach((c) => c && put(c.im, c.at, 3));
  };

  const paint = () => {
    ticking = 0;
    let covered = false, going = false;
    if (live.matches) {
      const vw = stage.clientWidth, vh = stage.clientHeight;
      const p = clamp(-track.getBoundingClientRect().top / (track.offsetHeight - vh));

      let f = Math.round(seg(p, 0, 0.3) * (quads.length - 1));   // تكمل اللفّة، وبعدها ندخل
      while (f && !frames[f]) f--;

      const { offsetLeft: l, offsetTop: t, offsetWidth: w, offsetHeight: h } = letter;
      const q = quads[f].map(([x, y]) => [l + x * w, t + y * h]);
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const z = seg(p, 0.24, 0.84), e = z * z * (3 - 2 * z);
      const s = Math.exp(z * Math.log(1.3 * Math.max(vw / (q[1][0] - q[0][0]), vh / (q[3][1] - q[0][1]))));
      const X = mix(cx, vw / 2, e), Y = mix(cy, vh / 2, e);
      const poly = q.map(([x, y]) => [X + (x - cx) * s, Y + (y - cy) * s]);
      covered = poly[0][0] <= 0 && poly[3][0] <= 0 && poly[1][0] >= vw && poly[2][0] >= vw && poly[0][1] <= 0 && poly[1][1] <= 0 && poly[2][1] >= vh && poly[3][1] >= vh;

      inside.style.clipPath = covered ? 'none' : `polygon(${poly.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
      inside.style.opacity = String(seg(p, 0.1, 0.22));
      inside.style.pointerEvents = p > 0.6 ? 'auto' : 'none';
      // قسم الحلقات كله ينشاف مصغّر على وجه المربع، ويكبر وياه لحد ما يصير بحجمه
      const k = Math.min(1, (poly[1][0] - poly[0][0]) / vw, (poly[3][1] - poly[0][1]) / vh);
      body.style.opacity = String(seg(p, 0.2, 0.34));
      body.style.transformOrigin = `${vw / 2 - body.offsetLeft}px ${vh / 2 - body.offsetTop}px`;
      body.style.transform = k < 1 ? `translate(${X - vw / 2}px, ${Y - vh / 2}px) scale(${k})` : 'none';
      canvas.style.visibility = f && !covered ? 'visible' : 'hidden'; letter.style.visibility = f || covered ? 'hidden' : 'visible';
      letter.style.transformOrigin = `${cx - l}px ${cy - t}px`; letter.style.transform = z ? `translate(${X - cx}px, ${Y - cy}px) scale(${s})` : 'none';   // بس إذا اللقطات بعدها ما نزلت
      if (f && !covered) draw(f, X + (l - cx) * s, Y + (t - cy) * s, w * s, h * s, vw, vh);
      const gone = seg(p, 0.05, 0.28);
      words.style.opacity = String(1 - gone); words.style.transform = `translateY(${-40 * gone}px)`; words.style.visibility = gone === 1 ? 'hidden' : 'visible';
      going = p > 0.2 && !covered;   // داخلين للمربع: الشريط يختفي ويرجع على الأحمر
    } else {
      [inside, body, words, letter, canvas].forEach((e) => e.removeAttribute('style'));
    }
    const line = header.offsetHeight / 2;
    const under = toned.filter((e) => e.getBoundingClientRect().top <= line).pop();
    header.toggleAttribute('data-inside', going);
    header.dataset.tone = under && !(under === inside && live.matches && !covered) ? under.dataset.tone : 'none';
  };
  const tick = () => { ticking ||= requestAnimationFrame(paint); };

  // التثبيت بس إذا قسم الحلقات كله يسعه الشاشة؛ غيرها الصفحة تنزل عادي وما ينقص شي
  const mode = () => {
    track.classList.add('live');
    live.matches = calm.matches && body.scrollHeight <= body.clientHeight + 1;
    track.classList.toggle('live', live.matches); tick();
  };
  // لوحة المفاتيح: رابط مغطى ياخذ التركيز، فالصفحة تروح لمكانه
  const focus = (ev: FocusEvent) => {
    if (!live.matches) return;
    const to = ev.target as Node, end = track.offsetTop + track.offsetHeight - stage.clientHeight;
    if (inside.contains(to) && scrollY < end - 2) scrollTo({ top: end, behavior: 'instant' });
    if (words.contains(to) && scrollY > 2) scrollTo({ top: 0, behavior: 'instant' });
  };

  mode(); paint();
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  if (live.matches) { if (document.readyState === 'complete') load(); else addEventListener('load', load, { once: true }); }
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', mode); calm.addEventListener('change', mode); document.fonts.ready.then(mode); root.addEventListener('focusin', focus);
  const tongue = new MutationObserver(mode); tongue.observe(root, { attributes: true, attributeFilter: ['lang'] });   // الكلام يتغير طوله وية اللغة
  return () => {
    tongue.disconnect(); cancelAnimationFrame(ticking); removeEventListener('load', load); removeEventListener('scroll', tick); removeEventListener('resize', mode);
    calm.removeEventListener('change', mode); root.removeEventListener('focusin', focus);
  };
}
