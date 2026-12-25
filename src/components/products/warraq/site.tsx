'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { useLang, type Lang } from '@/lib/i18n';
import { Shell, Split } from '../ui';

export const APP_STORE = 'https://apps.apple.com/iq/app/%D9%88%D8%B1-%D8%A7%D9%82-%D8%A5%D8%AF%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%85%D9%83%D8%AA%D8%A8%D8%A9/id6784043417?l=ar';
export const APK = 'https://www.mediafire.com/file/h9xrm2oy2h87v3h/warraq.apk/file';
const S = '/warraq/site/';

export const iqd = (n: unknown, lang: Lang) => `${Number(n).toLocaleString('en-US')} ${lang === 'ar' ? 'د.ع' : 'IQD'}`;

const PAGES: [string, string, string][] = [
  [S, 'الورّاق', 'Warraq'], [`${S}admin/`, 'تطبيق المكتبة', 'Shop app'], [`${S}customer/`, 'تطبيق الزبون', 'Customer app'], [`${S}delivery/`, 'تطبيق التوصيل', 'Driver app'],
  [`${S}pricing/`, 'الأسعار', 'Prices'], [`${S}track/`, 'تتبع الطلب', 'Track an order'], [`${S}support/`, 'الدعم', 'Support'], [`${S}privacy/`, 'الخصوصية', 'Privacy'], [`${S}terms/`, 'الشروط', 'Terms'],
];

/** صفحات الورّاق: نفس الشريط والتذييل، وقبل التذييل باقي صفحاته */
export function Site({ children }: { children: ReactNode }) {
  const { lang } = useLang(), here = usePathname();
  return (
    <Shell page={1} contact={false}>
      {children}
      <nav className="sub" aria-label={lang === 'ar' ? 'صفحات الورّاق' : 'Warraq pages'}><div className="wrap">
        {PAGES.map(([href, ar, en]) => <a key={href} className="link small" href={href} aria-current={here === href ? 'page' : undefined}>{lang === 'ar' ? ar : en}</a>)}
      </div></nav>
    </Shell>
  );
}

const G = {
  ar: { title: 'نزّل الورّاق.', shop: 'تطبيق المكتبة على App Store للآيفون والآيباد، وملف APK للأندرويد.', customer: 'ملف APK للأندرويد.', ios: 'نزّله من App Store', apk: 'ملف APK للأندرويد' },
  en: { title: 'Get Warraq.', shop: 'The shop app is on the App Store for iPhone and iPad, with an APK file for Android.', customer: 'An APK file for Android.', ios: 'Get it on the App Store', apk: 'APK for Android' },
};

export function Download({ customer = false }: { customer?: boolean }) {
  const { lang } = useLang(), t = G[lang];
  return (
    <Split id="download" title={t.title} lead={customer ? t.customer : t.shop}>
      <div className="acts">
        {!customer && <a className="btn" href={APP_STORE} target="_blank" rel="noopener noreferrer">{t.ios}</a>}
        <a className={customer ? 'btn' : 'link'} href={APK} target="_blank" rel="noopener noreferrer">{t.apk}</a>
      </div>
    </Split>
  );
}
