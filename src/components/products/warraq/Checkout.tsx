'use client';

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import type { User } from '@supabase/supabase-js';
import { useLang } from '@/lib/i18n';
import { Check, Field, Hero, Points, TELEGRAM } from '../ui';
import { supabase } from './db';
import { iqd, Site } from './site';

/** الأسعار، وبريميوم الزبون، واشتراك المندوب: نفس الخطوات، وكل صفحة بجدولها. */
type Page = 'pricing' | 'premium' | 'delivery';
type Plan = { id: string; name: string; text?: string; price: number; annual?: number; days: number; features: string[]; type: 'shop' | 'customer' | 'driver' };
type Pay = 'zain_cash' | 'qi_card' | 'fib' | 'asia_hawala';

// The type decides the extension; the user's file name is never used in the path.
const RECEIPT_TYPES: Record<string, string> = { 'image/png': 'png', 'image/jpeg': 'jpg', 'image/webp': 'webp' };

const WALLETS: Record<'shop' | 'driver', Partial<Record<Pay, string>>> = {
  shop: { zain_cash: '07811699202', qi_card: '07811699202', fib: '+9647767625001' },
  driver: { zain_cash: '0780 123 4567', qi_card: '0750 555 1234', fib: '+964770 987 6543', asia_hawala: '0780 111 2233' },
};

const T = {
  ar: {
    pricing: ['أسعار', 'الورّاق.'], pricingLead: 'اختار الباقة على حجم شغلك. تحوّل المبلغ، وترفع الوصل، ونفعّلها إلك.',
    premium: ['الورّاق', 'بريميوم.'], premiumLead: 'أولوية بالطباعة، ونقاط أكثر على كل طلب، وثيمات للتطبيق.',
    delivery: ['تطبيق', 'التوصيل.'], deliveryLead: 'توصّل الكتب والمطبوعات للمناطق القريبة منك. تدفع اشتراك ثابت، وأجرة التوصيل كلها إلك.',
    seePlans: 'شوف الباقات', what: 'شنو بالتطبيق؟',
    points: [['الخريطة', 'تشوف الطلبات القريبة، والمسافة الي مشيتها تنحسب وحدها.'], ['الوقود', 'تسجل مصروف الوقود، وتعرف ربحك الصافي بكل يوم.'], ['ماكو عمولة', 'ما ناخذ شي من أجرة التوصيل.'], ['ليش اشتراك؟', 'يغطي كلفة الخرائط والخوادم.']],
    plans: ['اختار', 'باقتك.'], who: 'نوع الاشتراك', shop: 'للمكتبة', customer: 'للزبون', cycle: 'مدة الاشتراك', month: 'شهري', year: 'سنوي', perMonth: 'بالشهر', perYear: 'بالسنة', save: 'توفّر', free: 'مجاني',
    loading: 'دنجيب الباقات…', noPlans: 'ماكو باقات معروضة هسة.', offline: 'ما كدرنا نوصل للورّاق. شوف الإنترنت وجرّب مرة ثانية، أو اكتبلنا بتيليغرام.', retry: 'جرّب مرة ثانية', tg: 'تيليغرام',
    take: 'اشترك', start: 'ابدي مجاناً', as: 'داخل بحساب', logout: 'اطلع من الحساب', back: 'ارجع للباقات',
    auth: ['افتح', 'حسابك.'], authLead: { pricing: 'الباقة ترتبط بحسابك.', premium: 'استعمل نفس حسابك بالتطبيق، حتى توصل الباقة إله.', delivery: 'استعمل نفس حسابك بتطبيق التوصيل.' },
    login: 'عندي حساب', signup: 'حساب جديد', name: 'الاسم الكامل', phone: 'رقم الموبايل', email: 'البريد الإلكتروني', pass: 'كلمة المرور', enter: 'ادخل وكمّل', create: 'افتح الحساب وكمّل', wait: 'لحظة…',
    needName: 'اكتب اسمك الكامل.', needPhone: 'اكتب رقم موبايلك.', confirm: 'شوف بريدك وأكّد التسجيل، وبعدها ادخل.', wrong: 'البريد أو كلمة المرور غلط.',
    pay: ['حوّل', 'وارفع الوصل.'], shopName: 'اسم المكتبة أو المطبعة', yourName: 'الاسم الكامل', by: 'شلون تدفع؟', wallet: 'حوّل على هذا الرقم', copy: 'انسخ', copied: 'انتسخ',
    amount: 'المبلغ الي حوّلته', atLeast: 'أقل شي', ref: 'رقم المعاملة', optional: '(اختياري)', receipt: 'صورة الوصل', receiptHint: '(JPG أو PNG، لحد 5 ميغابايت)', preview: 'صورة الوصل الي اخترتها',
    needShop: 'اكتب اسم المكتبة أو المطبعة.', needAmount: 'اكتب المبلغ الي حوّلته.', low: 'المبلغ أقل من سعر الباقة:', needReceipt: 'ارفع صورة الوصل.', big: 'الصورة أكبر من 5 ميغابايت.', type: 'ارفع صورة JPG أو PNG أو WebP.', upload: 'ما كدرنا نرفع الوصل:', noDriver: 'ما لكينا حساب مندوب بهذا البريد.',
    send: 'دز الطلب', sum: 'الطلب', plan: 'الباقة', length: 'المدة', days: 'يوم', total: 'المبلغ',
    done: ['وصل', 'طلبك.'], doneLead: 'نراجع الوصل وبعدها نفعّل باقتك. من تتفعّل، تتبدل وحدها بالتطبيق.', freeDone: ['حسابك', 'جاهز.'], freeLead: 'افتح تطبيق التوصيل وابدي تستلم الطلبات القريبة. الباقة المجانية 3 طلبات باليوم.',
    ask: 'اسأل بتيليغرام', home: 'صفحة الورّاق',
    banks: { zain_cash: 'زين كاش', qi_card: 'كي كارد', fib: 'المصرف العراقي الأول (FIB)', asia_hawala: 'آسيا حوالة' },
    freePlan: 'الباقة المجانية', freeFeatures: ['3 طلبات باليوم', 'الخريطة والتتبع الأساسي'],
  },
  en: {
    pricing: ['Warraq', 'prices.'], pricingLead: 'Choose the plan that fits your work. Transfer the amount, upload the receipt, and we activate it for you.',
    premium: ['Warraq', 'premium.'], premiumLead: 'Printing priority, more points on every order, and app themes.',
    delivery: ['The delivery', 'app.'], deliveryLead: 'Deliver books and prints to areas near you. You pay a fixed subscription, and the whole delivery fee is yours.',
    seePlans: 'See the plans', what: 'What is in the app?',
    points: [['The map', 'See nearby orders, with the distance you travel counted for you.'], ['Fuel', 'Record what you spend on fuel and know your net profit each day.'], ['No commission', 'We take nothing from the delivery fee.'], ['Why a subscription?', 'It covers the cost of maps and servers.']],
    plans: ['Choose', 'your plan.'], who: 'Subscription type', shop: 'For the shop', customer: 'For the customer', cycle: 'Subscription length', month: 'Monthly', year: 'Yearly', perMonth: 'a month', perYear: 'a year', save: 'You save', free: 'Free',
    loading: 'Getting the plans…', noPlans: 'There are no plans on offer right now.', offline: 'We could not reach Warraq. Check your connection and try again, or write to us on Telegram.', retry: 'Try again', tg: 'Telegram',
    take: 'Subscribe', start: 'Start for free', as: 'Signed in as', logout: 'Sign out', back: 'Back to the plans',
    auth: ['Open', 'your account.'], authLead: { pricing: 'The plan is linked to your account.', premium: 'Use the same account as in the app, so the plan reaches it.', delivery: 'Use the same account as in the delivery app.' },
    login: 'I have an account', signup: 'New account', name: 'Full name', phone: 'Mobile number', email: 'Email', pass: 'Password', enter: 'Sign in and continue', create: 'Create account and continue', wait: 'One moment…',
    needName: 'Enter your full name.', needPhone: 'Enter your mobile number.', confirm: 'Check your email to confirm the account, then sign in.', wrong: 'The email or password is wrong.',
    pay: ['Transfer and', 'upload the receipt.'], shopName: 'Shop name', yourName: 'Full name', by: 'How will you pay?', wallet: 'Transfer to this number', copy: 'Copy', copied: 'Copied',
    amount: 'The amount you transferred', atLeast: 'At least', ref: 'Transaction number', optional: '(optional)', receipt: 'Photo of the receipt', receiptHint: '(JPG or PNG, up to 5 MB)', preview: 'The receipt photo you chose',
    needShop: 'Enter the shop name.', needAmount: 'Enter the amount you transferred.', low: 'The amount is less than the plan’s price:', needReceipt: 'Upload a photo of the receipt.', big: 'The photo is larger than 5 MB.', type: 'Upload a JPG, PNG or WebP photo.', upload: 'We could not upload the receipt:', noDriver: 'We found no driver account with this email.',
    send: 'Send the order', sum: 'Your order', plan: 'Plan', length: 'Length', days: 'days', total: 'Total',
    done: ['We have', 'your order.'], doneLead: 'We check the receipt and then activate your plan. Once it is active, the app switches by itself.', freeDone: ['Your account', 'is ready.'], freeLead: 'Open the delivery app and start taking nearby orders. The free plan covers 3 orders a day.',
    ask: 'Ask on Telegram', home: 'Warraq home',
    banks: { zain_cash: 'Zain Cash', qi_card: 'Qi Card', fib: 'First Iraqi Bank (FIB)', asia_hawala: 'Asia Hawala' },
    freePlan: 'Free plan', freeFeatures: ['3 orders a day', 'The map and basic tracking'],
  },
};

const num = (v: unknown) => Number(v) || 0;
const toPlan = (r: any, page: Page): Plan => (page === 'delivery'
  ? { id: r.id, name: r.name, price: num(r.price_iqd), days: num(r.duration_days), features: r.features || [], type: 'driver' }
  : { id: r.id, name: r.name_ar || r.name, text: r.description, price: num(r.price), annual: num(r.annual_price), days: num(r.duration_days), features: r.features || [], type: r.plan_type === 'customer' ? 'customer' : 'shop' });

async function fetchPlans(page: Page): Promise<Plan[]> {
  const q = page === 'delivery'
    ? supabase.from('driver_subscription_plans').select('*').order('price_iqd', { ascending: true })
    : page === 'premium'
      ? supabase.from('subscription_plans').select('*').eq('is_active', true).eq('plan_type', 'customer').order('sort_order', { ascending: true })
      : supabase.from('subscription_plans').select('*').eq('is_active', true).order('sort_order', { ascending: true });
  const { data, error } = await q;
  if (error) throw error;
  const plans = (data || []).map((r) => toPlan(r, page));
  if (page === 'pricing') return plans.filter((p) => p.price > 0);
  return page === 'delivery' ? [{ id: 'free', name: '', price: 0, days: 30, features: [], type: 'driver' }, ...plans] : plans;
}

export function Checkout({ page }: { page: Page }) {
  const { lang } = useLang(), t = T[lang];
  const [step, setStep] = useState<'plans' | 'auth' | 'pay' | 'done'>('plans');
  const [plans, setPlans] = useState<Plan[] | null>(null);
  const [down, setDown] = useState(false);
  const [type, setType] = useState<'shop' | 'customer'>('shop');
  const [annual, setAnnual] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [form, setForm] = useState({ email: '', password: '', full: '', phone: '', who: '', amount: '', ref: '' });
  const [method, setMethod] = useState<Pay>('zain_cash');
  const [receipt, setReceipt] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);

  const put = (k: keyof typeof form) => ({ value: form[k], onChange: (e: ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value })) });
  /** رسالة الخادم مثل ما هي، إلا انقطاع الاتصال وكلمة المرور الغلط */
  const why = (e: any) => { const m = String(e?.message || ''); return !m || /fetch|network|load failed/i.test(m) ? t.offline : /invalid login/i.test(m) ? t.wrong : m; };
  const load = () => { setDown(false); setPlans(null); fetchPlans(page).then(setPlans, () => { setPlans([]); setDown(true); }); };
  const go = (s: typeof step) => { setError(''); setStep(s); };

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user || null));
    const { data } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user || null));
    load();
    return () => data.subscription.unsubscribe();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  // كل خطوة تبدي من عنوانها
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo({ top: 0, behavior: 'instant' });
    head.current?.focus({ preventScroll: true });
  }, [step]);

  const yearly = (p: Plan) => annual && !!p.annual;
  const cost = (p: Plan) => (yearly(p) ? p.annual! : p.price);
  const label = (p: Plan) => p.name || t.freePlan;

  const pick = async (p: Plan) => {
    setPlan(p);
    if (!user) return go('auth');
    if (p.type !== 'driver' || p.price > 0) return go('pay');
    await supabase.from('delivery_drivers').update({ subscription_plan: 'free', is_active: true }).eq('user_id', user.id);
    go('done');
  };

  const enter = async (e: FormEvent) => {
    e.preventDefault();
    setError(''); setBusy(true);
    const free = page === 'delivery' && plan?.price === 0;
    try {
      if (tab === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({ email: form.email, password: form.password });
        if (error) throw error;
        setUser(data.user);
        if (free) await supabase.from('delivery_drivers').update({ subscription_plan: 'free', is_active: true }).eq('user_id', data.user.id);
      } else {
        if (!form.full.trim()) return setError(t.needName);
        if (page === 'delivery' && !form.phone.trim()) return setError(t.needPhone);
        const { data, error } = await supabase.auth.signUp({
          email: form.email, password: form.password,
          options: { data: page === 'delivery' ? { full_name: form.full, phone: form.phone } : { full_name: form.full } },
        });
        if (error) throw error;
        if (!data.user) return setError(t.confirm);
        if (page === 'delivery') await supabase.from('delivery_drivers').insert({
          user_id: data.user.id, full_name: form.full, phone_number: form.phone, is_active: free, subscription_plan: free ? 'free' : 'none',
        });
        setUser(data.user);
      }
      go(free ? 'done' : 'pay');
    } catch (err) { setError(why(err)); } finally { setBusy(false); }
  };

  const chooseReceipt = (e: ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    const bad = f.size > 5 * 1024 * 1024 ? t.big : !RECEIPT_TYPES[f.type] ? t.type : '';
    if (bad) e.target.value = '';
    setError(bad); setReceipt(bad ? null : f); setPreview(bad ? '' : URL.createObjectURL(f));
  };

  const pay = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!plan) return;
    if (!user) return go('auth');
    const paid = parseFloat(form.amount);
    if (plan.type !== 'driver' && !form.who.trim()) return setError(plan.type === 'shop' ? t.needShop : t.needName);
    if (!form.amount.trim()) return setError(t.needAmount);
    if (isNaN(paid) || paid < cost(plan)) return setError(`${t.low} ${iqd(cost(plan), lang)}`);
    if (!receipt) return setError(t.needReceipt);
    setBusy(true);
    try {
      let driver: { id: string } | null = null;
      if (plan.type === 'driver') {
        ({ data: driver } = await supabase.from('delivery_drivers').select('id').eq('user_id', user.id).single());
        if (!driver) throw new Error(t.noDriver);
      }
      const path = `receipts/${user.id}/${crypto.randomUUID()}.${RECEIPT_TYPES[receipt.type]}`;
      const up = await supabase.storage.from('order-files').upload(path, receipt, { cacheControl: '3600', contentType: receipt.type, upsert: false });
      if (up.error) throw new Error(`${t.upload} ${why(up.error)}`);
      const { error } = driver
        ? await supabase.from('driver_subscription_requests').insert({ driver_id: driver.id, plan_id: plan.id, status: 'pending', payment_method: method, transaction_number: form.ref.trim() || 'RECEIPT_UPLOADED' })
        // Receipts live in a private bucket: store the path; staff open it with a short-lived signed URL.
        : await supabase.from('subscriptions').insert({ owner_id: user.id, plan_id: plan.id, status: 'pending', payment_method: method, payment_reference: form.ref.trim() || null, amount_paid: paid, receipt_image: `order-files/${path}` });
      if (error) throw error;
      if (page === 'premium') await supabase.from('customer_accounts').update({ name: form.who.trim() }).eq('auth_user_id', user.id);
      go('done');
    } catch (err) { setError(why(err)); } finally { setBusy(false); }
  };

  const logout = async () => { await supabase.auth.signOut(); setUser(null); go('plans'); };
  const wallets = WALLETS[page === 'delivery' ? 'driver' : 'shop'], number = wallets[method]!;
  const copy = async () => { try { await navigator.clipboard.writeText(number); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* الرقم مكتوب، ينتسخ باليد */ } };

  const title = ([thin, bold]: string[], lead?: string) => (
    <section className="lead"><div className="wrap"><h1 ref={head} tabIndex={-1}><span className="thin">{thin} </span><span className="bold">{bold}</span></h1>{lead && <p>{lead}</p>}</div></section>
  );
  const account = user && <p className="who">{t.as} <bdi>{user.email}</bdi> <button type="button" className="link small" onClick={logout}>{t.logout}</button></p>;
  const oops = error && <p role="alert" className="say bad">{error}</p>;
  const shown = plans?.filter((p) => page !== 'pricing' || p.type === type) || [];

  if (step === 'auth') return (
    <Site>
      {title(t.auth, t.authLead[page])}
      <div className="block"><div className="wrap narrow">
        <div className="seg" role="group" aria-label={t.auth.join(' ')}>{(['login', 'signup'] as const).map((k) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => { setTab(k); setError(''); }}>{t[k]}</button>)}</div>
        <form className="form" onSubmit={enter}>
          {tab === 'signup' && <Field label={t.name} required autoComplete="name" {...put('full')} />}
          {tab === 'signup' && page === 'delivery' && <Field label={t.phone} type="tel" required autoComplete="tel" dir="ltr" placeholder="0770xxxxxxx" {...put('phone')} />}
          <Field label={t.email} type="email" required autoComplete="email" dir="ltr" placeholder="name@example.com" {...put('email')} />
          <Field label={t.pass} type="password" required autoComplete={tab === 'login' ? 'current-password' : 'new-password'} dir="ltr" {...put('password')} />
          {oops}
          <div className="acts"><button type="submit" className="btn" disabled={busy}>{busy ? t.wait : tab === 'login' ? t.enter : t.create}</button><button type="button" className="link" onClick={() => go('plans')}>{t.back}</button></div>
        </form>
      </div></div>
    </Site>
  );

  if (step === 'pay' && plan) return (
    <Site>
      {title(t.pay)}
      <div className="block"><div className="wrap checkout">
        <form className="form" onSubmit={pay}>
          {account}
          {plan.type !== 'driver' && <Field label={plan.type === 'shop' ? t.shopName : t.yourName} required {...put('who')} />}
          <fieldset><legend>{t.by}</legend><div className="seg">{(Object.keys(wallets) as Pay[]).map((k) => <button key={k} type="button" aria-pressed={method === k} onClick={() => { setMethod(k); setCopied(false); setError(''); }}>{t.banks[k]}</button>)}</div></fieldset>
          <p className="wallet">{t.wallet}<b className="num"><bdi dir="ltr">{number}</bdi></b><button type="button" className="link small" onClick={copy}><span aria-live="polite">{copied ? t.copied : t.copy}</span></button></p>
          <div className="pair">
            <Field label={t.amount} hint={`(${t.atLeast} ${iqd(cost(plan), lang)})`} type="number" inputMode="numeric" step="any" required dir="ltr" {...put('amount')} />
            <Field label={t.ref} hint={t.optional} dir="ltr" autoComplete="off" {...put('ref')} />
          </div>
          <Field label={t.receipt} hint={t.receiptHint} type="file" accept={Object.keys(RECEIPT_TYPES).join(',')} required onChange={chooseReceipt} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {preview && <img className="receipt" src={preview} alt={t.preview} />}
          {oops}
          <div className="acts"><button type="submit" className="btn" disabled={busy}>{busy ? t.wait : t.send}</button><button type="button" className="link" onClick={() => go('plans')}>{t.back}</button></div>
        </form>
        <aside><h2>{t.sum}</h2><dl className="facts">
          <div><dt>{t.plan}</dt><dd><bdi>{label(plan)}</bdi></dd></div>
          <div><dt>{t.length}</dt><dd>{yearly(plan) ? 365 : plan.type === 'driver' ? plan.days : 30} {t.days}</dd></div>
          <div><dt>{t.total}</dt><dd><b className="num">{iqd(cost(plan), lang)}</b></dd></div>
        </dl></aside>
      </div></div>
    </Site>
  );

  if (step === 'done' && plan) {
    const free = plan.type === 'driver' && plan.price === 0;
    return (
      <Site>
        {title(free ? t.freeDone : t.done, free ? t.freeLead : t.doneLead)}
        <div className="block"><div className="wrap acts"><a className="btn" href={TELEGRAM} target="_blank" rel="noopener noreferrer">{t.ask}</a><a className="link" href="/warraq/site/">{t.home}</a></div></div>
      </Site>
    );
  }

  return (
    <Site>
      {page === 'delivery'
        ? <><Hero thin={t.delivery[0]} bold={t.delivery[1]} lead={t.deliveryLead} img="paper"><a className="btn" href="#plans">{t.seePlans}</a></Hero><Points title={t.what} items={t.points as [string, string][]} /></>
        : title(t[page], t[`${page}Lead`])}
      <section id="plans" className="band"><div className="wrap">
        <h2><span className="thin">{t.plans[0]} </span><span className="bold">{t.plans[1]}</span></h2>
        {account}
        {page !== 'delivery' && <div className="segs">
          {page === 'pricing' && <div className="seg" role="group" aria-label={t.who}>{(['shop', 'customer'] as const).map((k) => <button key={k} type="button" aria-pressed={type === k} onClick={() => setType(k)}>{t[k]}</button>)}</div>}
          <div className="seg" role="group" aria-label={t.cycle}>{[false, true].map((y) => <button key={String(y)} type="button" aria-pressed={annual === y} onClick={() => setAnnual(y)}>{y ? t.year : t.month}</button>)}</div>
        </div>}
        <p role="status">{!plans ? t.loading : down ? t.offline : shown.length ? '' : t.noPlans}</p>
        {down && <div className="acts"><button type="button" className="btn" onClick={load}>{t.retry}</button><a className="link" href={TELEGRAM} target="_blank" rel="noopener noreferrer">{t.tg}</a></div>}
        {shown.length > 0 && <ul>{shown.map((p) => (
          <li key={p.id}>
            <h3><bdi>{label(p)}</bdi></h3>
            {p.text && <p><bdi>{p.text}</bdi></p>}
            <p className="price num">{cost(p) ? <>{cost(p).toLocaleString('en-US')} <small>{lang === 'ar' ? 'د.ع' : 'IQD'} {yearly(p) ? t.perYear : t.perMonth}</small></> : t.free}</p>
            {yearly(p) && p.price * 12 > p.annual! && <p>{t.save} {iqd(p.price * 12 - p.annual!, lang)}.</p>}
            <ul className="has">{(p.id === 'free' ? t.freeFeatures : p.features).map((f) => <li key={f}><Check /><bdi>{f}</bdi></li>)}</ul>
            <button type="button" className="btn" onClick={() => pick(p)}>{cost(p) ? t.take : t.start}</button>
          </li>
        ))}</ul>}
      </div></section>
    </Site>
  );
}
