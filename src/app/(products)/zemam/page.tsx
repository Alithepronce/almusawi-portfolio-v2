'use client';

import { useLang } from '@/lib/i18n';
import { Hero, Points, Shell, Split } from '@/components/products/ui';

const T = {
  ar: {
    h: ['قواعد', 'زمام.'], lead: 'ست قواعد تمشي عليها كل منتجات زمام، من المتجر للكاشير للمطبعة.', site: 'افتح zmam.dev', work: 'شوف الأعمال',
    title: 'شنو نلتزم بيه؟',
    items: [
      ['الإنسان أول', 'التقنية تخدم الي يستعملها، وما تستغل انتباهه.'],
      ['بياناتك إلك', 'ما تنباع، وما تطلع من جهازك بدون إذنك.'],
      ['تشتغل بجهازك', 'نبني البرنامج حتى يكمل شغله إذا انقطع الإنترنت.'],
      ['بدون حيل', 'ماكو أبواب خلفية، ولا أزرار تخدع، ولا إشعارات وهمية.'],
      ['كل زر إله فايدة', 'الي ما يفيد المستخدم ينشال من الشاشة.'],
      ['الجودة قبل السرعة', 'نبني حتى يدوم، ونحدّثه بانتظام.'],
    ],
    quote: '«التكنولوجيا لا تكتسب قيمتها لمجرد استعراض القدرة الهندسية؛ بل تبدأ قيمتها عندما تحسّن حياة الإنسان بهدوء وبلا تشتيت.»', by: 'علي موفق',
    ask: 'عندك سؤال؟', askLead: 'عن زمام أو أي منتج من منتجاته.', support: 'الدعم والتواصل', privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام',
  },
  en: {
    h: ['Zmam', 'rules.'], lead: 'Six rules every Zmam product follows, from the store to the till to the print shop.', site: 'Open zmam.dev', work: 'See the work',
    title: 'What do we hold to?',
    items: [
      ['People first', 'Technology serves the person using it and does not exploit their attention.'],
      ['Your data is yours', 'It is not sold, and it does not leave your device without your permission.'],
      ['Works on your device', 'We build programs to keep going when the internet drops.'],
      ['No tricks', 'No back doors, no misleading buttons, no fake notifications.'],
      ['Every button earns its place', 'What does not help the user comes off the screen.'],
      ['Quality before speed', 'We build things to last, and update them regularly.'],
    ],
    quote: '“Technology has no value when it exists merely to demonstrate technical capability. Its purpose begins only when it quietly improves human life.”', by: 'Ali Muwaffaq',
    ask: 'Have a question?', askLead: 'About Zmam or any of its products.', support: 'Support and contact', privacy: 'Privacy policy', terms: 'Terms of use',
  },
} as const;

export default function ZemamPage() {
  const { lang } = useLang(), t = T[lang];
  return (
    <Shell page={1} contact={false}>
      <Hero thin={t.h[0]} bold={t.h[1]} lead={t.lead} img="rein">
        <a className="btn" href="https://zmam.dev" target="_blank" rel="noreferrer">{t.site}</a>
        <a className="link" href="/work/">{t.work}</a>
      </Hero>
      <Points title={t.title} items={t.items} />
      <section className="band"><div className="wrap"><blockquote>{t.quote}</blockquote><cite>{t.by}</cite></div></section>
      <Split title={t.ask} lead={t.askLead}>
        <div className="acts">
          <a className="btn" href="/zemam/support/">{t.support}</a>
          <a className="link" href="/zemam/terms/">{t.terms}</a>
          <a className="link" href="/zemam/privacy/">{t.privacy}</a>
        </div>
      </Split>
    </Shell>
  );
}
