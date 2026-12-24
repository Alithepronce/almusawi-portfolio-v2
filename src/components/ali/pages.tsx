'use client';

import { useLang } from '@/lib/i18n';
import { GITHUB, IG, TIKTOK, WHATSAPP, cv, episodes, products, projects } from '@/data/ali';
import Shell, { Arrow, Rows, out } from './Shell';

type Pic = { src: string; className?: string; alt?: string };
// eslint-disable-next-line @next/next/no-img-element
const Img = ({ src, className, alt = '' }: Pic) => <img src={`/home/${src}.webp`} width={640} height={640} className={className} alt={alt} />;
const ask = (text: string) => `${WHATSAPP}?text=${encodeURIComponent(text)}`;

const E = {
  ar: { h: ['شنو جوه', 'النموذج؟'], lead: 'كل حلقة تجاوب سؤال واحد عن الذكاء الاصطناعي. هنا شرحها مكتوب، وياه البحث الي اعتمدت عليه.', last: 'آخر حلقة', watch: 'شوف الحلقة', source: 'المصدر' },
  en: { h: ['What’s inside', 'the model?'], lead: 'Each episode answers one question about AI. The videos are in Iraqi Arabic; here is what each one says, with the paper behind it.', last: 'Latest episode', watch: 'Watch the episode', source: 'Source' },
} as const;

export function Episodes() {
  const { lang } = useLang(), t = E[lang];
  return (
    <Shell page={0} tone="red">
      <section className="lead red"><div className="wrap">
        <h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1><p>{t.lead}</p>
      </div></section>
      <section className="eps"><div className="wrap">
        {episodes.map((e) => (
          <article key={e.no}>
            <a className="pic" {...out(e.href)} aria-label={`${t.watch} ${e.no}`} tabIndex={-1}><span className="disc"><Img src={`ep-${e.no}`} /></span><span className="no">{e.no}</span></a>
            <div>
              <h2>{e.title[lang]}</h2>
              <p>{e.text[lang]}</p>
              {e.source && <p className="source">{t.source}: <a {...out(e.source.href)} lang="en" dir="ltr">{e.source.name}</a></p>}
              <a className="btn" {...out(e.href)}>{t.watch}</a>
            </div>
          </article>
        ))}
      </div></section>
    </Shell>
  );
}

const W = {
  ar: { h: ['برامج شغالة،', 'وتجارب من الصفر.'], now: 'شغالة هسة', before: 'نبنيها من الصفر' },
  en: { h: ['Software in use,', 'and experiments from scratch.'], now: 'In use now', before: 'Built from scratch' },
} as const;

export function Work() {
  const { lang } = useLang(), t = W[lang];
  return (
    <Shell page={1}>
      <section className="lead"><div className="wrap"><h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1></div></section>
      <section id="products" className="block"><div className="wrap">
        <h2>{t.now}</h2><Rows items={products.map((w) => ({ ...w, name: w.name[lang], desc: w.desc[lang] }))} />
      </div></section>
      <section id="projects" className="block"><div className="wrap">
        <h2>{t.before}</h2><Rows items={projects.map((w) => ({ id: w.id, href: `/work/${w.slug}/`, name: w.name[lang], desc: w.desc[lang] }))} />
      </div></section>
    </Shell>
  );
}

const C = {
  ar: { problem: 'المشكلة', answer: 'شنو سويت', result: 'النتيجة', tools: 'الأدوات', year: 'السنة', next: 'المشروع الي بعده' },
  en: { problem: 'The problem', answer: 'What I made', result: 'The result', tools: 'Tools', year: 'Year', next: 'Next project' },
} as const;

export function Case({ slug }: { slug: string }) {
  const { lang } = useLang(), t = C[lang];
  const i = projects.findIndex((x) => x.slug === slug), p = projects[i], next = projects[(i + 1) % projects.length];
  return (
    <Shell page={1}>
      <section className="case"><div className="wrap">
        <div><h1 className="bold">{p.name[lang]}</h1><p>{p.desc[lang]}</p></div>
        <Img src={p.id} />
      </div></section>
      <section className="block"><div className="wrap">
        <div className="story">
          <div><h2>{t.problem}</h2><p>{p.problem[lang]}</p></div>
          <div><h2>{t.answer}</h2><p>{p.answer[lang]}</p></div>
        </div>
        <dl className="facts">
          {p.fact && <div><dt>{t.result}</dt><dd>{p.fact[lang]}</dd></div>}
          <div><dt>{t.tools}</dt><dd lang="en" dir="ltr">{p.tools.join(', ')}</dd></div>
          <div><dt>{t.year}</dt><dd>{p.year}</dd></div>
        </dl>
      </div></section>
      <a className="next" href={`/work/${next.slug}/`}><span className="wrap"><span className="thin">{t.next} </span><b>{next.name[lang]}</b><Arrow /></span></a>
    </Shell>
  );
}

const V = {
  ar: { h: ['علي موفق.', 'أبني برامج وأديرها.'], lead: 'من بابل، العراق. خريج فيزياء طبية، ومؤسس زمام.', print: 'اطبعها أو احفظها PDF', jobs: 'الشغل', study: 'الدراسة', tools: 'الأدوات', site: 'alimuwaffaq.my' },
  en: { h: ['Ali Muwaffaq.', 'I build and run software.'], lead: 'From Babil, Iraq. Medical physics graduate and founder of Zmam.', print: 'Print or save as PDF', jobs: 'Work', study: 'Education', tools: 'Tools', site: 'alimuwaffaq.my' },
} as const;

export function Cv() {
  const { lang } = useLang(), t = V[lang];
  const list = (items: (typeof cv)['jobs']) => items.map((j) => (
    <article key={j.where.en}><p className="when">{j.when[lang]}</p><div><h3>{j.what[lang]}</h3><p className="where">{j.where[lang]}</p>{j.note && <p>{j.note[lang]}</p>}</div></article>
  ));
  return (
    <Shell page={2}>
      <section className="lead"><div className="wrap">
        <h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1><p>{t.lead}</p>
        <button type="button" className="btn" onClick={() => print()}>{t.print}</button>
        <p className="paper-only" dir="ltr">alimuwaffaq.my, instagram.com/5a_mr, github.com/Alithepronce</p>
      </div></section>
      <section className="cv"><div className="wrap">
        <div><h2>{t.jobs}</h2><div>{list(cv.jobs)}</div></div>
        <div><h2>{t.study}</h2><div>{list(cv.study)}</div></div>
        <div><h2>{t.tools}</h2><dl className="facts">{cv.tools.map((g) => <div key={g.name.en}><dt>{g.name[lang]}</dt><dd lang="en" dir="ltr">{g.list.join(', ')}</dd></div>)}</dl></div>
      </div></section>
    </Shell>
  );
}

const R = {
  ar: { h: ['شنو', 'براسك؟'], lead: 'اختار سبب، ويفتحلك الواتساب والرسالة مبدية. تكملها وتدزها.', rows: [['عندي مشروع', 'موقع، تطبيق، أو أتمتة لشغلك', 'هلو علي، عندي مشروع: '], ['سؤال عن حلقة', 'شي ما وضح، أو غلطة لكيتها', 'هلو علي، عندي سؤال عن الحلقة: '], ['تعاون', 'حلقة سوا، أو شغل وية زمام', 'هلو علي، عندي فكرة تعاون: ']], dm: 'أو راسلني بانستغرام' },
  en: { h: ['What’s', 'on your mind?'], lead: 'Pick a reason. WhatsApp opens with the first line written, and you finish it.', rows: [['I have a project', 'A website, an app, or automation for your work', 'Hi Ali, I have a project: '], ['An episode question', 'Something unclear, or a mistake you found', 'Hi Ali, a question about the episode: '], ['Work together', 'A joint episode, or a job with Zmam', 'Hi Ali, an idea for working together: ']], dm: 'Or message me on Instagram' },
} as const;

export function Contact() {
  const { lang } = useLang(), t = R[lang];
  return (
    <Shell page={3} contact={false}>
      <section className="case"><div className="wrap">
        <div><h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1><p>{t.lead}</p></div>
        <Img src="envelope" />
      </div></section>
      <section className="block"><div className="wrap">
        <ul className="rows plain">{t.rows.map(([n, d, text]) => <li key={n}><a {...out(ask(text))}><h2>{n}</h2><p>{d}</p><span className="sq"><Arrow /></span></a></li>)}</ul>
        <a className="link" {...out(IG)}>{t.dm}</a>
      </div></section>
    </Shell>
  );
}

const L = {
  ar: { name: 'علي موفق', lead: 'أبني زمام، وأشرح الذكاء الاصطناعي بالعراقي.', links: [['الحلقات وشرحها', '/episodes/'], ['انستغرام', IG], ['تيك توك', TIKTOK], ['زمام', 'https://zmam.dev'], ['زمام ستور', '/store/'], ['أخبار زمام', 'https://news.zmam.dev'], ['GitHub', GITHUB], ['واتساب', WHATSAPP]] },
  en: { name: 'Ali Muwaffaq', lead: 'I build Zmam, and explain AI in Iraqi Arabic.', links: [['Episodes, explained', '/episodes/'], ['Instagram', IG], ['TikTok', TIKTOK], ['Zmam', 'https://zmam.dev'], ['Zmam Store', '/store/'], ['Zmam News', 'https://news.zmam.dev'], ['GitHub', GITHUB], ['WhatsApp', WHATSAPP]] },
} as const;

export function Links() {
  const { lang } = useLang(), t = L[lang];
  return (
    <Shell tone="red" contact={false}>
      <section className="links"><div className="wrap">
        <div><span className="face"><Img src="ali" alt={t.name} /></span><h1 className="bold">{t.name}</h1><p>{t.lead}</p></div>
        <ul>{t.links.map(([n, h]) => <li key={h}><a {...out(h)}><span>{n}</span><Arrow /></a></li>)}</ul>
      </div></section>
    </Shell>
  );
}

const N = {
  ar: { h: ['هاي الصفحة', 'مو موجودة.'], lead: 'يجوز الرابط قديم، أو بيه حرف زايد.', go: 'للصفحة الأولى' },
  en: { h: ['This page', 'is not here.'], lead: 'The link may be old, or have a letter too many.', go: 'Go to the home page' },
} as const;

export function Missing() {
  const { lang } = useLang(), t = N[lang];
  return (
    <Shell>
      <section className="case"><div className="wrap">
        <div><h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1><p>{t.lead}</p><div className="acts"><a className="btn" href="/">{t.go}</a></div></div>
        <Img src="rein" />
      </div></section>
    </Shell>
  );
}
