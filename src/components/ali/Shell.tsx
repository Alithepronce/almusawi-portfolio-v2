'use client';

import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { useLang } from '@/lib/i18n';
import { GITHUB, IG, TIKTOK, WHATSAPP } from '@/data/ali';
import { eyes } from './eyes';
import './ali.css';

const T = {
  ar: {
    skip: 'روح للمحتوى', name: 'علي موفق', nav: ['الحلقات', 'الأعمال', 'عني', 'تواصل'], navLabel: 'أقسام الموقع',
    close: ['عندك فكرة؟', 'راسلني.'], wa: 'راسلني بالواتساب',
    links: [['انستغرام', IG], ['تيك توك', TIKTOK], ['GitHub', GITHUB], ['أخبار زمام', 'https://news.zmam.dev'], ['الحلقات', '/episodes/'], ['الأعمال', '/work/'], ['السيرة الذاتية', '/cv/'], ['كل الروابط', '/links/']],
  },
  en: {
    skip: 'Skip to content', name: 'Ali Muwaffaq', nav: ['Episodes', 'Work', 'About', 'Contact'], navLabel: 'Site sections',
    close: ['Got an idea?', 'Write to me.'], wa: 'Message me on WhatsApp',
    links: [['Instagram', IG], ['TikTok', TIKTOK], ['GitHub', GITHUB], ['Zmam News', 'https://news.zmam.dev'], ['Episodes', '/episodes/'], ['Work', '/work/'], ['CV', '/cv/'], ['All links', '/links/']],
  },
} as const;
const ANCHORS = ['#episodes', '#work', '#about', '#contact'], PAGES = ['/episodes/', '/work/', '/cv/', '/contact/'];

export const out = (href: string) => (href.startsWith('http') ? { href, target: '_blank', rel: 'noreferrer' } : { href });
export const Arrow = () => <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>;
/** نفس العلامة المعتمدة (AliStudio/shared/brand/data/mark.svg) بخطين حتى تنكتب. */
export const Mark = ({ write }: { write?: boolean }) => (
  <svg className={write ? 'mark write' : 'mark'} viewBox="18 0 158 270" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="30" strokeLinejoin="round">
      <path pathLength="1" d="M146 48A48 48 0 1 0 100 112L158 112" /><path pathLength="1" d="M158 112C92 112 36 142 36 194C36 234 72 252 118 252L172 252" />
    </g>
    <rect className="pupil" x="87" y="51" width="26" height="26" />
  </svg>
);

/** قائمة الأعمال: اسم، سطر، غرض مجسم، ومربع ينفتح بسهم */
export function Rows({ items, level = 3 }: { items: { id: string; href: string; name: string; desc: string }[]; level?: 2 | 3 }) {
  const H = `h${level}` as const;
  return (
    <ul className="rows">{items.map((w) => (
      <li key={w.href}><a {...out(w.href)}>
        <H>{w.name}</H><p>{w.desc}</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/home/${w.id}.webp`} width={640} height={640} alt="" loading="lazy" />
        <span className="sq"><Arrow /></span>
      </a></li>
    ))}</ul>
  );
}

/** الشريط والتذييل لكل صفحات علي. page: رقم الصفحة بالشريط؛ بالصفحة الأولى الروابط تنزل لأقسامها. */
export default function Shell({ children, home, page, tone = 'ivory', contact = true, rootRef }: { children: ReactNode; home?: boolean; page?: number; tone?: 'ivory' | 'red'; contact?: boolean; rootRef?: RefObject<HTMLDivElement | null> }) {
  const { lang, setLang, dir } = useLang();
  const own = useRef<HTMLDivElement>(null), ref = rootRef ?? own;
  useEffect(() => eyes(ref.current!), [ref]);
  const t = T[lang], other = lang === 'ar' ? 'en' : 'ar';
  return (
    <div ref={ref} className="ali" lang={lang} dir={dir}>
      <a className="skip" href={home ? '#work' : '#top'}>{t.skip}</a>
      <header className="top" data-tone={home ? 'none' : tone}>
        <div className="wrap">
          <a className="logo" href={home ? '#top' : '/'} aria-label={t.name}><Mark write={home} /><b>{t.name}</b></a>
          <nav aria-label={t.navLabel}>{t.nav.map((n, i) => <a key={n} href={(home ? ANCHORS : PAGES)[i]} aria-current={page === i ? 'page' : undefined}>{n}</a>)}</nav>
          <button type="button" className="lang" lang={other} onClick={() => setLang(other)}>{other === 'en' ? 'English' : 'عربي'}</button>
        </div>
      </header>
      <main id="top">{children}</main>
      <footer id="contact" className={home ? 'closing full' : 'closing'} data-tone="ink">
        <div className="wrap">
          {contact && <><h2><span className="thin">{t.close[0]} </span><span className="bold">{t.close[1]}</span></h2><a className="btn" {...out(WHATSAPP)}>{t.wa}</a></>}
          <ul>{t.links.map(([n, h]) => <li key={h}><a {...out(h)}>{n}</a></li>)}</ul>
          <small>© {new Date().getFullYear()} {t.name}</small>
        </div>
        <Mark />
      </footer>
    </div>
  );
}
