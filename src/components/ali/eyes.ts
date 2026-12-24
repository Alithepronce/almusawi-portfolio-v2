/** «ع» عين: المربع الأحمر بؤبؤها. يباوع على المؤشر، ويتقلب وية التمرير، ومن تهدا الصفحة يتلفت ويرمش كم مرة ويسكت. */
export function eyes(root: HTMLElement) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const pupils = Array.from(root.querySelectorAll<SVGElement>('.mark .pupil'));
  let x = 0, y = 0, down = 0, last = scrollY, calm = 0, idle = 0, ticking = 0;

  const paint = () => {
    ticking = 0;
    const roll = Math.round(scrollY / 420) * 90;
    pupils.forEach((p) => {
      const b = p.ownerSVGElement!.getBoundingClientRect(), dx = x - b.left - b.width * .52, dy = y - b.top - b.height * .24;
      const far = Math.hypot(dx, dy) || 1, k = x || y ? 13 * Math.min(1, far / 160) / far : 0;
      p.style.transform = `translate(${(dx * k).toFixed(1)}px, ${(dy * k + down * 10).toFixed(1)}px) rotate(${roll}deg)`;
    });
  };
  const tick = () => { ticking ||= requestAnimationFrame(paint); };
  const glance = () => pupils.forEach((p) => p.animate([
    { transform: 'none' }, { transform: 'translate(13px, -3px)', offset: .16 }, { transform: 'translate(13px, -3px)', offset: .38 },
    { transform: 'translate(-13px, 3px)', offset: .54 }, { transform: 'translate(-13px, 3px)', offset: .74 }, { transform: 'rotate(90deg)', offset: .9 },
    { transform: 'rotate(90deg) scaleX(.12)', offset: .95 }, { transform: 'rotate(90deg)' },
  ], { duration: 1900, easing: 'cubic-bezier(.77, 0, .175, 1)' }));
  const wait = (ms: number) => { clearTimeout(idle); idle = window.setTimeout(() => { if (calm++ < 4 && !document.hidden) { x = y = 0; tick(); glance(); wait(5200); } }, ms); };

  const move = (e: PointerEvent) => { if (e.pointerType === 'mouse') { x = e.clientX; y = e.clientY; tick(); calm = 0; wait(3500); } };
  const scroll = () => { down = Math.sign(scrollY - last); last = scrollY; tick(); calm = 0; wait(1600); };
  const settle = () => { down = 0; tick(); };
  addEventListener('pointermove', move, { passive: true }); addEventListener('scroll', scroll, { passive: true }); addEventListener('scrollend', settle);
  wait(1500);
  return () => { clearTimeout(idle); cancelAnimationFrame(ticking); removeEventListener('pointermove', move); removeEventListener('scroll', scroll); removeEventListener('scrollend', settle); };
}
