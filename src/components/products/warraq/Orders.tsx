'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useLang, type Lang } from '@/lib/i18n';
import { Check, Field, TELEGRAM } from '../ui';
import { supabase } from './db';
import { iqd, Site } from './site';

const STEPS = ['new', 'in_progress', 'ready', 'delivered'];
const STATUS: Record<string, Record<Lang, string>> = {
  new: { ar: 'جديد', en: 'New' }, in_progress: { ar: 'قيد العمل', en: 'In progress' }, ready: { ar: 'جاهز', en: 'Ready' }, delivered: { ar: 'تسلّم', en: 'Delivered' }, cancelled: { ar: 'ملغي', en: 'Cancelled' },
};
const status = (s: string, lang: Lang) => (STATUS[s] || STATUS.new)[lang];
const day = (d: string, lang: Lang) => new Date(d).toLocaleDateString(lang === 'ar' ? 'ar-IQ-u-nu-latn' : 'en-GB');
const list = (v: any): any[] => (Array.isArray(v) ? v : v ? [v] : []);

type Found = 'loading' | 'no-token' | 'missing' | 'offline' | 'ok';

/** يقرا ?t= من الرابط ويسأل عنه بدالة وحدة بالخادم: الجداول نفسها ما تنقرا بدون تسجيل. */
function useByToken(fn: string) {
  const [r, setR] = useState<{ state: Found; token: string; data: any }>({ state: 'loading', token: '', data: null });
  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get('t') || '';
    if (!token) { setR({ state: 'no-token', token, data: null }); return; }
    supabase.rpc(fn, { p_token: token }).then(
      ({ data, error }) => setR({ state: error ? 'offline' : data ? 'ok' : 'missing', token, data }),
      () => setR({ state: 'offline', token, data: null }),
    );
  }, [fn]);
  return r;
}

const T = {
  ar: {
    sep: '، ',
    portal: ['بوابة', 'الزبون.'], track: ['تتبع', 'طلبك.'], loading: 'دنجيب المعلومات…', offline: 'ما كدرنا نوصل للورّاق. جرّب بعد شوية، أو اكتبلنا بتيليغرام.', tg: 'تيليغرام', retry: 'جرّب مرة ثانية',
    noPortal: 'تحتاج رابط البوابة. اطلبه من المكتبة الي طلبت منها.', badPortal: 'البوابة مو موجودة أو مو مفعّلة. اطلب رابط جديد من المكتبة.', badTrack: 'ما لكينا طلب بهذا الرمز. تأكد منه وجرّب مرة ثانية.',
    enter: 'اكتب الرمز الموجود جوه وصل الطلب.', code: 'رمز التتبع', find: 'شوف طلبي', orders: 'طلباتك', none: 'ماكو طلبات هسة.', order: 'طلب', path: 'وين وصل؟', sum: 'تفاصيل الطلب', name: 'الزبون', total: 'المبلغ', date: 'التاريخ', services: 'الخدمات',
  },
  en: {
    sep: ', ',
    portal: ['Customer', 'portal.'], track: ['Track', 'your order.'], loading: 'Getting the details…', offline: 'We could not reach Warraq. Try again in a while, or write to us on Telegram.', tg: 'Telegram', retry: 'Try again',
    noPortal: 'You need your portal link. Ask the shop you ordered from.', badPortal: 'This portal does not exist or is not active. Ask the shop for a new link.', badTrack: 'We found no order with this code. Check it and try again.',
    enter: 'Enter the code at the bottom of your order receipt.', code: 'Tracking code', find: 'Find my order', orders: 'Your orders', none: 'No orders yet.', order: 'Order', path: 'Where is it?', sum: 'Order details', name: 'Customer', total: 'Total', date: 'Date', services: 'Services',
  },
};

function Page({ h, lead, children }: { h: string[]; lead?: string; children?: ReactNode }) {
  return <Site><section className="lead"><div className="wrap"><h1><span className="thin">{h[0]} </span><span className="bold">{h[1]}</span></h1><p role="status">{lead}</p></div></section>{children}</Site>;
}
function Offline({ t }: { t: (typeof T)['ar'] }) {
  return <div className="block"><div className="wrap acts"><button type="button" className="btn" onClick={() => window.location.reload()}>{t.retry}</button><a className="link" href={TELEGRAM} target="_blank" rel="noopener noreferrer">{t.tg}</a></div></div>;
}

export function Portal() {
  const { lang } = useLang(), t = T[lang], { state, data } = useByToken('warraq_portal_by_token');
  const c = data?.customer, orders = list(data?.orders);
  const s: Found = state === 'ok' && !c ? 'missing' : state;
  return (
    <Page h={t.portal} lead={{ loading: t.loading, 'no-token': t.noPortal, missing: t.badPortal, offline: t.offline, ok: [c?.name, c?.phone].filter(Boolean).join(t.sep) }[s]}>
      {s === 'offline' && <Offline t={t} />}
      {s === 'ok' && (
        <section className="block"><div className="wrap"><h2>{t.orders}</h2>{orders.length === 0 && <p>{t.none}</p>}
          <dl className="facts orders">{orders.map((o, i) => (
            <div key={o.id || i}><dt><bdi>{o.title || `${t.order} ${i + 1}`}</bdi></dt><dd><b>{status(o.status, lang)}</b>{[o.total_price != null && iqd(o.total_price, lang), o.created_at && day(o.created_at, lang), list(o.services).map((x) => x.name).join(t.sep)].filter(Boolean).map((x) => <bdi key={String(x)}>{x}</bdi>)}</dd></div>
          ))}</dl>
        </div></section>
      )}
    </Page>
  );
}

export function Track() {
  const { lang } = useLang(), t = T[lang], { state, token, data: o } = useByToken('warraq_track_by_token');
  const at = STEPS.indexOf(o?.status || 'new'), services = list(o?.services);
  return (
    <Page h={t.track} lead={{ loading: t.loading, 'no-token': t.enter, missing: t.badTrack, offline: t.offline, ok: o ? `${o.title || `${t.order} ${token}`}: ${status(o.status, lang)}` : '' }[state]}>
      {state === 'offline' && <Offline t={t} />}
      {(state === 'no-token' || state === 'missing') && (
        <div className="block"><div className="wrap"><form className="form narrow" action="/warraq/site/track/">
          <Field label={t.code} name="t" required dir="ltr" defaultValue={token} autoComplete="off" autoCapitalize="none" spellCheck={false} />
          <button type="submit" className="btn">{t.find}</button>
        </form></div></div>
      )}
      {state === 'ok' && <>
        {at >= 0 && <section className="block"><div className="wrap"><h2>{t.path}</h2>
          <ol className="steps short">{STEPS.map((s, i) => (
            <li key={s} data-state={i < at || o.status === 'delivered' ? 'done' : i === at ? 'active' : 'pending'} aria-current={i === at ? 'step' : undefined}><span className="at" aria-hidden="true">{i < at || o.status === 'delivered' ? <Check /> : i + 1}</span><h3>{STATUS[s][lang]}</h3></li>
          ))}</ol>
        </div></section>}
        <section className="block"><div className="wrap"><h2>{t.sum}</h2><dl className="facts">
          {o.customers?.name && <div><dt>{t.name}</dt><dd>{o.customers.name}</dd></div>}
          {o.total_price != null && <div><dt>{t.total}</dt><dd>{iqd(o.total_price, lang)}</dd></div>}
          {o.created_at && <div><dt>{t.date}</dt><dd>{day(o.created_at, lang)}</dd></div>}
          {services.length > 0 && <div><dt>{t.services}</dt><dd>{services.map((x, i) => <span key={i} className="line"><bdi>{x.name}</bdi>{x.price != null && `: ${iqd(x.price, lang)}`}</span>)}</dd></div>}
        </dl></div></section>
      </>}
    </Page>
  );
}
