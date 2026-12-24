'use client';

import { useEffect, useRef } from 'react';
import { useLang } from '@/lib/i18n';
import { IG, episodes, products, projects } from '@/data/ali';
import Shell, { Rows, out } from './Shell';
import { opening } from './opening';

const T = {
  ar: {
    h1: ['أبني زمام،', 'وأشرح الذكاء', 'الاصطناعي من جوّه.'],
    lead: 'من بابل. مؤسس مشروع زمام، وصاحب سلسلة «شنو جوه النموذج؟».',
    watch: 'شوف الحلقات', enter: 'ادخل زمام',
    series: ['شنو جوه', 'النموذج؟'], seriesLead: 'حلقات قصيرة بالعراقي. كل وحدة تجاوب سؤال واحد عن الذكاء الاصطناعي.',
    all: 'كل الحلقات وشرحها', ig: 'تابعها على انستغرام', work: 'شغلي', apps: 'كل الأعمال',
    about: ['درست فيزياء طبية،', 'وهسة أبني برامج.'],
    bio: ['تخرجت من جامعة المستقبل سنة 2025، وسويت روبوت يتبع خط على الأرض وينقل الأدوية جوّه المستشفى.', 'وبين شغل وشغل، أفتح نماذج الذكاء الاصطناعي وأشرح شنو يصير بيها.'],
    roles: [['زمام', 'المؤسس والمدير التنفيذي'], ['MK LAB', 'Builder']],
    cv: 'اقرا السيرة الذاتية', portrait: 'علي موفق',
    letter: 'حرف العين مجسم أسود، وجوّاه مربع أحمر',
  },
  en: {
    h1: ['I build Zmam,', 'and explain AI', 'from the inside.'],
    lead: 'From Babil, Iraq. Founder of Project Zmam and maker of the series “What’s inside the model?”',
    watch: 'Watch the episodes', enter: 'Enter Zmam',
    series: ['What’s inside', 'the model?'], seriesLead: 'Short episodes in Iraqi Arabic. Each one answers a single question about AI.',
    all: 'All episodes, explained', ig: 'Follow on Instagram', work: 'My work', apps: 'All my work',
    about: ['I studied medical physics.', 'Now I build software.'],
    bio: ['I graduated from Al-Mustaqbal University in 2025, and built a robot that follows a line on the floor to carry medicine around a hospital.', 'Between projects I open up AI models and explain what happens in there.'],
    roles: [['Zmam', 'Founder and CEO'], ['MK LAB', 'Builder']],
    cv: 'Read my CV', portrait: 'Ali Muwaffaq',
    letter: 'The Arabic letter ain as a black sculpture with a red square inside it',
  },
} as const;
const made = projects.map((p) => ({ ...p, href: `/work/${p.slug}/` }));
const featured = [products[0], products[1], made[0], made[1], products[2]];

export default function Home() {
  const { lang } = useLang();
  const t = T[lang], root = useRef<HTMLDivElement>(null);
  useEffect(() => opening(root.current!), []);

  return (
    <Shell home rootRef={root}>
      <div className="opening">
        <span id="episodes" className="anchor" />
        <div className="stage">
          <section className="hero" data-tone="ivory">
            <div className="letter">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/home/ain.webp" width={2400} height={1500} alt={t.letter} fetchPriority="high" />
              <canvas width={1600} height={1000} aria-hidden="true" />
            </div>
            <div className="wrap">
              <div className="words">
                <h1>{t.h1.map((l, i) => <span key={l} className={i ? 'bold' : 'thin'}>{l} </span>)}</h1>
                <p>{t.lead}</p>
                <div className="acts"><a className="btn" href="#episodes">{t.watch}</a><a className="link" {...out('https://zmam.dev')}>{t.enter}</a></div>
              </div>
            </div>
          </section>
          <section className="episodes" data-tone="red" aria-labelledby="series">
            <div className="wrap">
              <div className="head">
                <h2 id="series"><span className="thin">{t.series[0]} </span><span className="bold">{t.series[1]}</span></h2>
                <p>{t.seriesLead}</p>
              </div>
              <ul>{episodes.slice(0, 4).map((e) => (
                <li key={e.no}><a {...out(e.href)}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <span className="pic"><span className="disc"><img src={`/home/ep-${e.no}.webp`} width={640} height={640} alt="" loading="lazy" /></span><span className="no">{e.no}</span></span>
                  <h3>{e.title[lang]}</h3>
                </a></li>
              ))}</ul>
              <div className="acts"><a className="btn dark" href="/episodes/">{t.all}</a><a className="link" {...out(IG)}>{t.ig}</a></div>
            </div>
          </section>
        </div>
      </div>

      <section id="work" className="work" data-tone="ivory">
        <div className="wrap">
          <h2 className="bold">{t.work}</h2>
          <Rows items={featured.map((w) => ({ ...w, name: w.name[lang], desc: w.desc[lang] }))} />
          <a className="link" href="/work/">{t.apps}</a>
        </div>
      </section>

      <section id="about" className="about" data-tone="ivory">
        <div className="wrap">
          <div className="text">
            <h2><span className="thin">{t.about[0]} </span><span className="bold">{t.about[1]}</span></h2>
            {t.bio.map((b) => <p key={b}>{b}</p>)}
            <dl>{t.roles.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <a className="link" href="/cv/">{t.cv}</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="face"><img src="/home/ali.webp" width={900} height={900} alt={t.portrait} loading="lazy" /></div>
        </div>
      </section>
    </Shell>
  );
}
