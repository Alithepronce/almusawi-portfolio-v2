'use client';

import { useEffect, useId, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { useLang, type Lang } from '@/lib/i18n';
import { WHATSAPP } from '@/data/ali';
import Shell, { out } from '@/components/ali/Shell';
import './products.css';

export { Shell, out };
export { Arrow } from '@/components/ali/Shell';

export const TELEGRAM = 'https://t.me/Jormunghandr';
export const Check = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12.5 5.5 5.5L20 6.5" fill="none" stroke="currentColor" strokeWidth="3" /></svg>;
const Cross = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>;

export function Close({ onClick }: { onClick: () => void }) {
  const { lang } = useLang();
  return <button type="button" className="shut" onClick={onClick} aria-label={lang === 'ar' ? 'سد' : 'Close'}><Cross /></button>;
}

/** أول الصفحة: كلمة خفيفة وكلمة ثخينة، وغرض المنتج */
export function Hero({ thin, bold, lead, img, children }: { thin: string; bold: string; lead: string; img: string; children?: ReactNode }) {
  return (
    <section className="case"><div className="wrap">
      <div><h1><span className="thin">{thin} </span><span className="bold">{bold}</span></h1><p>{lead}</p>{children && <div className="acts">{children}</div>}</div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/home/${img}.webp`} width={640} height={640} alt="" />
    </div></section>
  );
}

/** نقاط قصيرة: عنوان وجملة */
export function Points({ title, items }: { title: string; items: readonly (readonly [string, string])[] }) {
  return <section className="block"><div className="wrap"><h2>{title}</h2><ul className="points">{items.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ul></div></section>;
}

/** كلام بجهة، وفعله بالجهة الثانية */
export function Split({ id, title, lead, children }: { id?: string; title: string; lead: string; children: ReactNode }) {
  return <section id={id} className="block split"><div className="wrap"><div><h2>{title}</h2><p>{lead}</p></div>{children}</div></section>;
}

export function Field({ label, hint, ...input }: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return <label className="field"><span>{label}{hint && <small> {hint}</small>}</span><input {...input} /></label>;
}

/** نافذة المتصفح نفسها: تمسك التركيز، وEsc يسدها، والتركيز يرجع لمكانه. */
export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), id = useId();
  useEffect(() => {
    const d = ref.current!;
    if (open && !d.open) d.showModal();
    else if (!open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} className="sheet" aria-labelledby={id} onClose={onClose} onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {open && <div><h2 id={id}>{title}</h2>{children}<Close onClick={onClose} /></div>}
    </dialog>
  );
}

type Doc = { product: string; title: string; updated: string; note?: string; sections: { h?: string; body: ReactNode }[]; links: [string, string][] };

/** الخصوصية والشروط والدعم: نفس الترتيب لكل المنتجات */
export function Legal({ doc }: { doc: Record<Lang, Doc> }) {
  const { lang } = useLang(), d = doc[lang];
  return (
    <Shell page={1} contact={false}>
      <section className="lead"><div className="wrap"><h1 className="doc-title"><span className="thin">{d.product} </span><span className="bold">{d.title}</span></h1><p>{d.updated}{d.note && <><br />{d.note}</>}</p></div></section>
      <div className="doc"><div className="wrap">
        {d.sections.map((s, i) => <section key={i}>{s.h && <h2>{s.h}</h2>}<div>{s.body}</div></section>)}
        <div className="acts">{d.links.map(([n, h]) => <a key={h} className="link" {...out(h)}>{n}</a>)}</div>
      </div></div>
    </Shell>
  );
}

/** طرق الوصول، لصفحات الدعم */
export const reach = (wa: string, mail: string) => [
  { h: wa, body: <p><a href={WHATSAPP} target="_blank" rel="noreferrer"><bdi dir="ltr">+964 776 762 5001</bdi></a></p> },
  { h: mail, body: <p><a href="mailto:gamegdeo@gmail.com">gamegdeo@gmail.com</a></p> },
];
