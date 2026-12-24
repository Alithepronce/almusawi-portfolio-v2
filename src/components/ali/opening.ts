import quads from './turn.json';

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * الـ«ع» تلف وية التمرير، والمربع الأحمر الي جوّاها ينفتح لحد ما يصير هو قسم الحلقات.
 * turn.json: زوايا وجه المربع بكل لقطة من رندر Blender (AliStudio/shared/brand/site/data/render.py).
 */
export function opening(root: HTMLElement) {
  const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const header = $('.top'), track = $('.opening'), stage = $('.stage'), letter = $('.letter');
  const still = $<HTMLImageElement>('.letter img'), canvas = $<HTMLCanvasElement>('.letter canvas');
  const words = $('.words'), inside = $('.episodes'), body = $('.episodes .wrap');
  const toned = Array.from(root.querySelectorAll<HTMLElement>('[data-tone]')).filter((e) => e !== header);
  const live = matchMedia('(min-height: 540px) and (prefers-reduced-motion: no-preference)');
  const ctx = canvas.getContext('2d')!;
  const frames: HTMLImageElement[] = [];
  let drawn = 0, ticking = 0;

  const load = () => quads.forEach((_, i) => {
    if (!i) return;
    const im = new Image();
    im.src = `/home/turn/${String(i).padStart(2, '0')}.webp`;
    im.decode().then(() => { frames[i] = im; tick(); }, () => {});
  });

  const paint = () => {
    ticking = 0;
    let covered = false, going = false;
    if (live.matches) {
      const vw = stage.clientWidth, vh = stage.clientHeight;
      const p = clamp(-track.getBoundingClientRect().top / (track.offsetHeight - vh));

      let f = Math.round(seg(p, 0, 0.4) * (quads.length - 1));
      while (f && !frames[f]) f--;
      if (f !== drawn) {
        if (f) { ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.drawImage(frames[f], 0, 0, canvas.width, canvas.height); }
        canvas.style.opacity = f ? '1' : '0'; still.style.opacity = f ? '0' : '1'; drawn = f;
      }

      const { offsetLeft: l, offsetTop: t, offsetWidth: w, offsetHeight: h } = letter;
      const q = quads[f].map(([x, y]) => [l + x * w, t + y * h]);
      const cx = (q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, cy = (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4;
      const z = seg(p, 0.16, 0.8), e = z * z * (3 - 2 * z);
      const s = Math.exp(z * Math.log(1.3 * Math.max(vw / (q[1][0] - q[0][0]), vh / (q[3][1] - q[0][1]))));
      const X = mix(cx, vw / 2, e), Y = mix(cy, vh / 2, e);
      const poly = q.map(([x, y]) => [X + (x - cx) * s, Y + (y - cy) * s]);
      covered = poly[0][0] <= 0 && poly[3][0] <= 0 && poly[1][0] >= vw && poly[2][0] >= vw && poly[0][1] <= 0 && poly[1][1] <= 0 && poly[2][1] >= vh && poly[3][1] >= vh;

      inside.style.clipPath = covered ? 'none' : `polygon(${poly.map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(',')})`;
      inside.style.opacity = String(seg(p, 0.1, 0.22));
      inside.style.pointerEvents = p > 0.6 ? 'auto' : 'none';
      const o = seg(p, 0.5, 0.74);
      body.style.opacity = String(o); body.style.transform = `scale(${mix(0.86, 1, 1 - (1 - o) ** 3)})`;
      letter.style.transformOrigin = `${cx - l}px ${cy - t}px`;
      letter.style.transform = `translate(${X - cx}px, ${Y - cy}px) scale(${s})`;
      letter.style.visibility = covered ? 'hidden' : 'visible';
      const gone = seg(p, 0.05, 0.28);
      words.style.opacity = String(1 - gone); words.style.transform = `translateY(${-40 * gone}px)`; words.style.visibility = gone === 1 ? 'hidden' : 'visible';
      going = p > 0.2 && !covered;   // داخلين للمربع: الشريط يختفي ويرجع على الأحمر
    } else {
      [inside, body, letter, words, still].forEach((e) => e.removeAttribute('style'));
      canvas.style.opacity = '0'; drawn = 0;
    }
    const line = header.offsetHeight / 2;
    const under = toned.filter((e) => e.getBoundingClientRect().top <= line).pop();
    header.toggleAttribute('data-inside', going);
    header.dataset.tone = under && !(under === inside && live.matches && !covered) ? under.dataset.tone : 'none';
  };
  const tick = () => { ticking ||= requestAnimationFrame(paint); };

  const mode = () => { track.classList.toggle('live', live.matches); tick(); };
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
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); live.addEventListener('change', mode); root.addEventListener('focusin', focus);
  return () => {
    cancelAnimationFrame(ticking); removeEventListener('load', load); removeEventListener('scroll', tick); removeEventListener('resize', tick);
    live.removeEventListener('change', mode); root.removeEventListener('focusin', focus);
  };
}
