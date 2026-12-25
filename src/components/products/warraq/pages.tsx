'use client';

import { useEffect, useState } from 'react';
import { useLang } from '@/lib/i18n';
import { Arrow, Hero, Points, Shell, Split, TELEGRAM } from '../ui';
import { supabase } from './db';
import { Download, Site } from './site';

/* ---------------------------------------------------------------- /warraq/ */
const HOME = {
  ar: {
    h: ['منصة', 'الورّاق.'], lead: 'المطبعة تنظم طلباتها ومخزونها وفواتيرها، والزبون يطلب ويتابع من موبايله.', open: 'ادخل موقع الورّاق', join: 'اربط مطبعتك',
    title: 'شنو ينظم بالمطبعة؟',
    items: [
      ['الطلبات', 'كل طلب بمكانه: جديد، قيد العمل، جاهز، وتسلّم. وياه نوع الورق والتجليد.'],
      ['السعر', 'يحسب صفحات ملف الـPDF ونوع الورق وجهة الطباعة، ويطلّع الفاتورة.'],
      ['الملفات الرسمية', 'تنتقل مشفّرة بين الجامعة والطالب والمطبعة.'],
      ['الوصل والإشعار', 'وصل برقم تسلسلي، وإشعار للزبون من يجهز طلبه.'],
    ],
  },
  en: {
    h: ['The Warraq', 'platform.'], lead: 'The print shop keeps its orders, stock and invoices in order, and customers order and follow up from their phone.', open: 'Open the Warraq site', join: 'Add your print shop',
    title: 'What does it organise?',
    items: [
      ['Orders', 'Every order in its place: new, in progress, ready and delivered, with its paper and binding.'],
      ['Price', 'Counts the PDF’s pages, reads the paper type and print sides, and makes the invoice.'],
      ['Official documents', 'Move encrypted between the university, the student and the print shop.'],
      ['Receipts and alerts', 'A numbered receipt, and an alert to the customer when the order is ready.'],
    ],
  },
} as const;

export function WarraqHome() {
  const { lang } = useLang(), t = HOME[lang];
  return (
    <Shell page={1}>
      <Hero thin={t.h[0]} bold={t.h[1]} lead={t.lead} img="paper">
        <a className="btn" href="/warraq/site/">{t.open}</a>
        <a className="link" href="/contact/">{t.join}</a>
      </Hero>
      <Points title={t.title} items={t.items} />
    </Shell>
  );
}

/* ----------------------------------------------------------- /warraq/site/ */
const LANDING = {
  ar: {
    h: ['إدارة', 'المطابع.'], lead: 'الزبون يطلب من موبايله، والطلب يوصل للمكتبة وياه ملفه ونوع الورق.', get: 'نزّل التطبيق', prices: 'الأسعار',
    apps: 'ثلاث تطبيقات.',
    rows: [
      ['/warraq/site/admin/', 'المكتبة', 'الطلبات والمخزون والموظفين والأرباح'],
      ['/warraq/site/customer/', 'الزبون', 'يطلب الطباعة ويتابع طلبه'],
      ['/warraq/site/delivery/', 'التوصيل', 'المندوب يستلم الطلبات القريبة ويوصلها'],
    ],
    live: 'الورّاق بالأرقام.', stats: ['طلب', 'مكتبة ومطبعة', 'زبون', 'مندوب توصيل'],
  },
  en: {
    h: ['Print shop', 'management.'], lead: 'The customer orders from their phone, and the order reaches the shop with its file and paper type.', get: 'Get the app', prices: 'Prices',
    apps: 'Three apps.',
    rows: [
      ['/warraq/site/admin/', 'Shop', 'Orders, stock, staff and profit'],
      ['/warraq/site/customer/', 'Customer', 'Orders printing and follows it'],
      ['/warraq/site/delivery/', 'Delivery', 'The driver picks up nearby orders and delivers them'],
    ],
    live: 'Warraq in numbers.', stats: ['orders', 'print shops', 'customers', 'drivers'],
  },
} as const;

export function Landing() {
  const { lang } = useLang(), t = LANDING[lang];
  const [live, setLive] = useState<number[] | null>(null);
  useEffect(() => {
    // Counts only, from one function. No made-up fallback numbers: nothing shows until real data arrives.
    supabase.rpc('warraq_public_stats').then(({ data }) => {
      if (data) setLive([data.orders, data.shops, data.customers, data.drivers].map((n) => Number(n) || 0));
    });
  }, []);
  return (
    <Site>
      <Hero thin={t.h[0]} bold={t.h[1]} lead={t.lead} img="paper">
        <a className="btn" href="#download">{t.get}</a>
        <a className="link" href="/warraq/site/pricing/">{t.prices}</a>
      </Hero>
      <section className="block"><div className="wrap"><h2>{t.apps}</h2>
        <ul className="rows plain">{t.rows.map(([href, name, desc]) => (
          <li key={href}><a href={href}><h3>{name}</h3><p>{desc}</p><span className="sq"><Arrow /></span></a></li>
        ))}</ul>
      </div></section>
      {live && (
        <section className="block"><div className="wrap"><h2>{t.live}</h2>
          <dl className="facts">{live.map((n, i) => <div key={i}><dt className="num">{n.toLocaleString('en-US')}</dt><dd>{t.stats[i]}</dd></div>)}</dl>
        </div></section>
      )}
      <Download />
    </Site>
  );
}

/* ------------------------------------------------- تطبيق المكتبة والزبون */
type Copy = { h: readonly [string, string]; lead: string; title: string; items: readonly (readonly [string, string])[]; more: string };

const ADMIN: Record<'ar' | 'en', Copy> = {
  ar: {
    h: ['تطبيق', 'المكتبة.'], lead: 'طلبات مكتبتك ومخزونها ومصاريفها بتطبيق واحد.', title: 'كل يوم بالمكتبة', more: 'كل التفاصيل',
    items: [
      ['الطلبات', 'تشوف كل طلب من يوصل لحد ما يتسلم.'], ['الأرقام', 'إيراد اليوم، والطلبات المعلقة، وأكثر خدمة تنطلب.'], ['المخزون', 'الورق والحبر، وتنبيه قبل ما يخلصن.'],
      ['الزباين', 'سجل كل زبون، ونقاط تنحسبله وية كل طلب.'], ['المصاريف', 'تسجل الي يطلع، وتعرف الربح الصافي.'], ['التوصيل', 'تعرف الطلب وية منو، ووين وصل.'],
    ],
  },
  en: {
    h: ['The shop', 'app.'], lead: 'Your shop’s orders, stock and expenses in one app.', title: 'Every day in the shop', more: 'All the details',
    items: [
      ['Orders', 'See every order from the moment it arrives until it is handed over.'], ['Numbers', 'Today’s income, pending orders and the most requested service.'], ['Stock', 'Paper and ink, with an alert before they run out.'],
      ['Customers', 'A record for each customer, with points added on every order.'], ['Expenses', 'Record what goes out and know the net profit.'], ['Delivery', 'Know who has the order and where it is.'],
    ],
  },
};
const ADMIN_MORE: Record<'ar' | 'en', Copy> = {
  ar: {
    h: ['شنو', 'بتطبيق المكتبة؟'], lead: 'لأصحاب المطابع والمكتبات، من أول طلب لتقرير نهاية الشهر.', title: 'بالتفصيل', more: 'ارجع لتطبيق المكتبة',
    items: [
      ['الطلبات بشاشة وحدة', 'تسحب الطلب من «جديد» إلى «قيد العمل» إلى «جاهز».'], ['بدون إنترنت', 'تكمل تسجيل الطلبات، وتتزامن من يرجع الإنترنت.'], ['الموظفين', 'تحدد منو يشوف الإيرادات، ومنو بس يغيّر حالة الطلب.'],
      ['المعدات', 'تسجل صيانة الطابعات، وتنتبه قبل ما يخلص الحبر.'], ['الفواتير', 'فاتورة للزبون بضغطة.'], ['التقارير', 'تقرير يومي وشهري بملف PDF أو Excel.'],
    ],
  },
  en: {
    h: ['What is in', 'the shop app?'], lead: 'For print shop and bookshop owners, from the first order to the month-end report.', title: 'In detail', more: 'Back to the shop app',
    items: [
      ['Orders on one screen', 'Drag an order from “new” to “in progress” to “ready”.'], ['Without internet', 'Keep recording orders, and they sync when the internet is back.'], ['Staff', 'Choose who sees the income and who only changes an order’s status.'],
      ['Equipment', 'Log printer maintenance, and get a warning before the ink runs out.'], ['Invoices', 'An invoice for the customer in one tap.'], ['Reports', 'Daily and monthly reports as PDF or Excel.'],
    ],
  },
};
const CUSTOMER: Record<'ar' | 'en', Copy> = {
  ar: {
    h: ['تطبيق', 'الزبون.'], lead: 'اطلب الطباعة أو التصوير أو التجليد من مكتبة قريبة، وتابع طلبك من موبايلك.', title: 'شلون يفيدك؟', more: 'كل التفاصيل',
    items: [
      ['المكتبات القريبة', 'تشوف المكتبات الي حواليك وتختار وحدة.'], ['الطلب', 'ترفع ملفك، وتختار الورق والتجليد.'], ['المتابعة', 'يوصلك إشعار من تتغير حالة طلبك.'],
      ['التوصيل', 'لبيتك أو لجامعتك.'], ['إعداداتك', 'تنحفظ، وما تختارها من جديد كل مرة.'], ['التقييم', 'تكتب رأيك بالمكتبة حتى يستفيد غيرك.'],
    ],
  },
  en: {
    h: ['The customer', 'app.'], lead: 'Order printing, copying or binding from a nearby shop, and follow it from your phone.', title: 'How does it help?', more: 'All the details',
    items: [
      ['Nearby shops', 'See the shops around you and choose one.'], ['Ordering', 'Upload your file and choose the paper and binding.'], ['Following up', 'Get an alert when your order’s status changes.'],
      ['Delivery', 'To your home or your university.'], ['Your settings', 'Are saved, so you do not choose them again each time.'], ['Rating', 'Write what you think of the shop so others benefit.'],
    ],
  },
};
const CUSTOMER_MORE: Record<'ar' | 'en', Copy> = {
  ar: {
    h: ['شنو', 'بتطبيق الزبون؟'], lead: 'من ترفع الملف لحد ما يوصل بيدك.', title: 'بالتفصيل', more: 'ارجع لتطبيق الزبون',
    items: [
      ['الخريطة', 'تعرض أقرب المكتبات، وتقييماتها، وأوقات دوامها.'], ['الطلب المتكرر', 'التطبيق يحفظ اختياراتك، فالملزمة الثانية أسرع.'], ['حالة الطلب', 'جديد، قيد العمل، جاهز، وتسلّم.'],
      ['النقاط', 'تتجمع وية كل طلب، وتبدلها بخصم أو طباعة.'],
    ],
  },
  en: {
    h: ['What is in', 'the customer app?'], lead: 'From uploading the file until it is in your hand.', title: 'In detail', more: 'Back to the customer app',
    items: [
      ['The map', 'Shows the nearest shops, their ratings and opening hours.'], ['Ordering again', 'The app remembers your choices, so the next booklet is quicker.'], ['Order status', 'New, in progress, ready and delivered.'],
      ['Points', 'Add up with every order, and you trade them for a discount or printing.'],
    ],
  },
};

function AppPage({ copy, more, customer }: { copy: Record<'ar' | 'en', Copy>; more: string; customer?: boolean }) {
  const { lang } = useLang(), t = copy[lang];
  return (
    <Site>
      <Hero thin={t.h[0]} bold={t.h[1]} lead={t.lead} img="paper">
        <a className="btn" href="#download">{lang === 'ar' ? 'نزّل التطبيق' : 'Get the app'}</a>
        <a className="link" href={more}>{t.more}</a>
      </Hero>
      <Points title={t.title} items={t.items} />
      <Download customer={customer} />
    </Site>
  );
}
export const Admin = () => <AppPage copy={ADMIN} more="/warraq/site/admin/features/" />;
export const AdminMore = () => <AppPage copy={ADMIN_MORE} more="/warraq/site/admin/" />;
export const Customer = () => <AppPage copy={CUSTOMER} more="/warraq/site/customer/features/" customer />;
export const CustomerMore = () => <AppPage copy={CUSTOMER_MORE} more="/warraq/site/customer/" customer />;

/* --------------------------------------------------------------- الدعم */
const HELP = {
  ar: {
    h: ['دعم', 'الورّاق.'], lead: 'أجوبة أكثر الأسئلة، وإذا ما لكيت سؤالك اكتبلنا.', ask: 'ما لكيت جوابك؟', askLead: 'اكتبلنا بتيليغرام.', tg: 'تيليغرام', mail: 'البريد',
    qa: [
      ['شنو هو الورّاق؟', 'تطبيق للمطابع والمكتبات ومحلات القرطاسية: الطلبات والمخزون والفواتير والزباين والموظفين بمكان واحد.'],
      ['هل التطبيق مجاني؟', 'بيه فترة تجريبية مجانية، وبعدها تختار باقة من صفحة الأسعار.'],
      ['شلون أنزّله؟', 'تطبيق المكتبة على App Store للآيفون والآيباد. وللأندرويد ملف APK من هذا الموقع.'],
      ['بياناتي محمية؟', 'نعم. تتشفّر وهي تنتقل وهي مخزونة، وما نبيع بياناتك الشخصية ولا نشاركها.'],
      ['شلون الزبون يتتبع طلبه؟', 'تطلّع رمز QR للطلب، وتدزه واتساب أو تطبعه. الزبون يمسحه ويشوف حالة طلبه بدون ما ينزّل التطبيق.'],
      ['شنو هي بوابة الزبون؟', 'رابط خاص لكل زبون، يشوف بيه كل طلباته وحالتها. تطلّعه من التطبيق وتدزه إله.'],
      ['يدعم الوضع الداكن؟', 'نعم، وتبدله من الإعدادات.'],
      ['يدعم الإنكليزية؟', 'نعم، التطبيق عربي وإنكليزي.'],
    ],
  },
  en: {
    h: ['Warraq', 'support.'], lead: 'Answers to the most common questions. If yours is not here, write to us.', ask: 'Did not find your answer?', askLead: 'Write to us on Telegram.', tg: 'Telegram', mail: 'Email',
    qa: [
      ['What is Warraq?', 'An app for print shops, bookshops and stationers: orders, stock, invoices, customers and staff in one place.'],
      ['Is the app free?', 'There is a free trial, then you choose a plan from the prices page.'],
      ['How do I get it?', 'The shop app is on the App Store for iPhone and iPad. For Android there is an APK file on this site.'],
      ['Is my data protected?', 'Yes. It is encrypted while it travels and while it is stored, and we do not sell or share your personal data.'],
      ['How does a customer track an order?', 'You create a QR code for the order and send it on WhatsApp or print it. The customer scans it and sees the status without installing the app.'],
      ['What is the customer portal?', 'A private link for each customer that shows all their orders and their status. You create it in the app and send it to them.'],
      ['Is there a dark mode?', 'Yes, you switch it in the settings.'],
      ['Is there an English version?', 'Yes, the app is in Arabic and English.'],
    ],
  },
} as const;

export function Support() {
  const { lang } = useLang(), t = HELP[lang];
  return (
    <Site>
      <section className="lead"><div className="wrap"><h1><span className="thin">{t.h[0]} </span><span className="bold">{t.h[1]}</span></h1><p>{t.lead}</p></div></section>
      <section className="block"><div className="wrap faq">{t.qa.map(([q, a]) => <details key={q} name="faq"><summary>{q}</summary><p>{a}</p></details>)}</div></section>
      <Split title={t.ask} lead={t.askLead}>
        <div className="acts"><a className="btn" href={TELEGRAM} target="_blank" rel="noopener noreferrer">{t.tg}</a><a className="link" href="mailto:gamegdeo@gmail.com">{t.mail}</a></div>
      </Split>
      <Download />
    </Site>
  );
}
