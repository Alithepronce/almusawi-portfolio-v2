'use client';

import { useState, useEffect, useCallback } from 'react';
import { useLang } from '@/lib/i18n';
import { WHATSAPP } from '@/data/ali';
import { Close, Field, Hero, Modal, Shell, TELEGRAM } from '@/components/products/ui';
import { useEnrollment } from './_enrollment/useEnrollment';
import { JourneyRail, journeyStages, type StageKey } from './_enrollment/JourneyRail';

// URLs from API responses decide where the browser goes; only expected schemes are followed,
// so a compromised or spoofed response can never run javascript: on this origin.
function safeNavigate(url: unknown, schemes: string[] = ['https:']): boolean {
  try {
    const parsed = new URL(String(url));
    if (!schemes.includes(parsed.protocol)) return false;
    window.location.href = parsed.href;
    return true;
  } catch {
    return false;
  }
}

const API_BASE_URL = 'https://ios-store-production.up.railway.app';

// days تُطابق `duration_days` في جدول plans، فلا معرّفات مثبّتة. swap: كم يوم نبدّل الشهادة إذا وكفت.
const PLANS = [
  { id: 'basic', days: 30, price: '7,500', swap: 0, name: { ar: 'الباقة الأساسية', en: 'Basic' } },
  { id: 'silver', days: 60, price: '13,500', swap: 60, name: { ar: 'الباقة الفضية', en: 'Silver' } },
  { id: 'gold', days: 150, price: '19,500', swap: 150, name: { ar: 'الباقة الذهبية', en: 'Gold' } },
  { id: 'diamond', days: 365, price: '28,500', swap: 300, name: { ar: 'الباقة الماسّية', en: 'Diamond' } },
];
type Plan = (typeof PLANS)[number];

const T = {
  ar: {
    h: ['زمام', 'ستور.'], lead: 'تطبيقات لآيفونك بدون جلبريك. أربع خطوات، وبعدها تتصفح وتثبت من داخل المتجر نفسه.', hello: 'هلا', login: 'عندي حساب', logout: 'اطلع من الحساب',
    steps: 'أربع خطوات.', orders: 'طلباتك', paid: 'وصل الدفع، ودنفعّل اشتراكك', wait: 'ننتظر تأكيد الدفع', ordersNote: 'دز رقم الطلب وإثبات الدفع بتيليغرام. من يتأكد الدفع يتفعل اشتراكك، وما تحتاج كود.',
    plans: ['اختار', 'باقتك.'], plansLead: 'كل باقة لآيفون واحد. اطلبها من هنا، ونوصلك للدفع.', iqd: 'د.ع', days: (n: number) => (n === 365 ? 'سنة كاملة' : `${n} يوم`),
    swap: (n: number) => (n ? `إذا أبل وكفت الشهادة خلال ${n} يوم، نبدلها بدون فلوس.` : 'آيفون واحد طول المدة.'), order: 'اطلب الباقة', ordering: 'دنسجل طلبك…',
    code: 'عندك كود تفعيل؟', codeLead: 'اكتبه هنا، ويتفعل الاشتراك على حسابك.', codeLabel: 'كود التفعيل', activate: 'فعّل', checking: 'دنتأكد…',
    help: 'محتاج مساعدة؟', helpLead: 'اكتبلنا، ونكمل وياك الخطوة الي وكفت عندها.', tg: 'تيليغرام', wa: 'واتساب', privacy: 'سياسة الخصوصية', terms: 'الشروط والضمان',
    register: 'افتح حساب', registerLead: 'ما تحتاج كود تفعيل.', name: 'الاسم الكامل', user: 'اسم المستخدم', optional: '(اختياري)', phone: 'رقم الهاتف', email: 'البريد الإلكتروني', pass: 'كلمة المرور', min: '(8 أحرف أو أكثر)', again: 'كلمة المرور مرة ثانية',
    agree: 'أوافق على', and: 'و', create: 'افتح الحساب', creating: 'دنفتح حسابك…', have: 'عندي حساب، أدخل',
    loginTitle: 'سجل دخولك', identifier: 'البريد أو اسم المستخدم', enter: 'ادخل', entering: 'دندخلك…', none: 'ما عندي حساب، افتح واحد',
    done: 'انفتح حسابك.', doneLead: 'هسة اختار باقة. ينفتحلك تيليغرام وبيه الطلب مكتوب، وبعد الدفع نفعّل اشتراكك.', udid: 'رقم جهازك (UDID)', copy: 'انسخ', copied: 'انتسخ',
    active: 'تفعّل اشتراكك.', bound: 'جهازك مربوط. هسة ثبّت المتجر.', unbound: 'بقت خطوة: تربط جهازك. ينزل ملف من Safari، وبعدها تثبته من الإعدادات.', install: 'جهّز التثبيت', open: 'افتح المتجر إذا مثبت', link: 'اربط جهازي', device: 'ثبّت على الجهاز',
  },
  en: {
    h: ['Zmam', 'Store.'], lead: 'Apps for your iPhone with no jailbreak. Four steps, then you browse and install from the store itself.', hello: 'Hi', login: 'I have an account', logout: 'Log out',
    steps: 'Four steps.', orders: 'Your orders', paid: 'Payment received, activating now', wait: 'Waiting for payment confirmation', ordersNote: 'Send the order number and proof of payment on Telegram. Once the payment is confirmed your subscription starts, with no code to enter.',
    plans: ['Pick', 'your plan.'], plansLead: 'Each plan covers one iPhone. Order it here and we take you to payment.', iqd: 'IQD', days: (n: number) => (n === 365 ? 'One full year' : `${n} days`),
    swap: (n: number) => (n ? `If Apple stops the certificate within ${n} days, we replace it for free.` : 'One iPhone for the whole period.'), order: 'Order this plan', ordering: 'Recording your order…',
    code: 'Have an activation code?', codeLead: 'Enter it here and the subscription starts on your account.', codeLabel: 'Activation code', activate: 'Activate', checking: 'Checking…',
    help: 'Need help?', helpLead: 'Write to us and we will finish the step you are stuck on together.', tg: 'Telegram', wa: 'WhatsApp', privacy: 'Privacy policy', terms: 'Terms and warranty',
    register: 'Create an account', registerLead: 'You do not need an activation code.', name: 'Full name', user: 'Username', optional: '(optional)', phone: 'Phone number', email: 'Email', pass: 'Password', min: '(8 characters or more)', again: 'Password again',
    agree: 'I agree to the', and: 'and the', create: 'Create account', creating: 'Creating your account…', have: 'I have an account, log in',
    loginTitle: 'Log in', identifier: 'Email or username', enter: 'Log in', entering: 'Logging in…', none: 'No account yet? Create one',
    done: 'Your account is ready.', doneLead: 'Now pick a plan. Telegram opens with the order already written, and we activate your subscription after payment.', udid: 'Your device ID (UDID)', copy: 'Copy', copied: 'Copied',
    active: 'Your subscription is active.', bound: 'Your iPhone is linked. Install the store now.', unbound: 'One step left: link your iPhone. A file downloads in Safari, then you install it from Settings.', install: 'Prepare install', open: 'Open the store if installed', link: 'Link my iPhone', device: 'Install on this iPhone',
  },
};

export default function StorePage() {
  const { lang } = useLang(), t = T[lang];
  const isRtl = lang === 'ar';
  const [voucherCode, setVoucherCode] = useState('');
  const [voucherStatus, setVoucherStatus] = useState<string | null>(null);
  const [loadingVoucher, setLoadingVoucher] = useState(false);

  // كلام الخادم ينعرض مثل ما هو. خطأ المتصفح الخام (انقطاع، أو رد مو JSON) ينكال بلغة الزبون.
  const reason = (err: unknown) => (err instanceof Error && err.constructor === Error && err.message ? err.message : isRtl
    ? 'ما كدرنا نوصل للمتجر. شوف الإنترنت وجرّب مرة ثانية.'
    : 'We could not reach the store. Check your connection and try again.');

  // Auth & UDID States
  const [capturedUdid, setCapturedUdid] = useState('');
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isActivationModalOpen, setIsActivationModalOpen] = useState(false);
  const [activationResult, setActivationResult] = useState<{ isBound: boolean; tier?: string; message?: string }>({ isBound: false });

  // User state
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [userDevice, setUserDevice] = useState<any>(null);
  const [userSubscription, setUserSubscription] = useState<any>(null);
  const [isCertifiedUser, setIsCertifiedUser] = useState(false);

  // PHASE-12: مرحلة المستخدم تأتي من الخادم (`/api/auth/me` → `journey`) — لا تُشتقّ هنا.
  // الاشتقاق المحلي (فحص بادئة `00008101-` وغيره) كان يسبّب انحرافاً بين الشاشة والواقع.
  const [journey, setJourney] = useState<any>(null);
  const [serverPlans, setServerPlans] = useState<any[]>([]);
  const [myOrders, setMyOrders] = useState<any[]>([]);
  const [orderPending, setOrderPending] = useState<string | null>(null);
  const [authToken, setAuthToken] = useState<string | null>(null);
  const { enrollment, start: startEnrollment, starting: enrollmentStarting } = useEnrollment(API_BASE_URL, authToken);

  // الجهاز موثّق إن أكّد الخادم ذلك، أو إن أنهت جلسة التوثيق الحالية الربط للتو.
  const hasRealDevice = Boolean(journey?.device_registered ?? journey?.device_enrolled) || enrollment.status === 'bound';

  const isSubActive = Boolean(
    currentUser &&
    (currentUser.status === 'active' || userSubscription?.status === 'active')
  );

  // Registration form
  const [regFullName, setRegFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regTerms, setRegTerms] = useState(true);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);

  // Login form
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Copy helper
  const [copiedUdid, setCopiedUdid] = useState(false);

  // مصدر الحقيقة: /api/auth/me. يُستدعى عند التحميل، وعند انتهاء ربط الجهاز، وبعد كل تغيير.
  const loadAccount = useCallback(async (token: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/me`, { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 401) {
        // جلسة منتهية/مُبطلة فعلاً: ننظّف بدل ترك واجهة "مسجّل" وهمية
        localStorage.removeItem('zmam_store_user');
        localStorage.removeItem('zmam_store_token');
        localStorage.removeItem('zmam_store_certified');
        setAuthToken(null);
        setCurrentUser(null);
        return;
      }
      if (!res.ok) return;
      const data = await res.json();
      if (!data?.user) return;
      setCurrentUser(data.user);
      setUserDevice(data.device);
      setUserSubscription(data.subscription);
      setJourney(data.journey || null);
      const isAct = Boolean(data.is_certified);
      setIsCertifiedUser(isAct);
      localStorage.setItem('zmam_store_user', JSON.stringify(data.user));
      localStorage.setItem('zmam_store_certified', String(isAct));
    } catch {
      /* الشبكة متقطعة: نُبقي الجلسة المحفوظة كما هي */
    }
  }, []);

  // Parse URL search params on mount
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    // Only the modal to open comes from the URL. Device, name and "certified" state come from the
    // server (/api/auth/me and the enrollment session) so a crafted link cannot fake them.
    const urlAction = params.get('action') || '';

    if (urlAction === 'register') {
      setIsRegisterOpen(true);
    } else if (urlAction === 'login') {
      setIsLoginOpen(true);
    }

    // Check stored user session & verify with server
    const savedUser = localStorage.getItem('zmam_store_user');
    const savedToken = localStorage.getItem('zmam_store_token');
    const savedCertified = localStorage.getItem('zmam_store_certified');
    if (savedUser && savedToken) {
      try {
        setCurrentUser(JSON.parse(savedUser));
        setIsCertifiedUser(savedCertified === 'true');
      } catch (e) {}
    }

    if (savedToken) setAuthToken(savedToken);

    // باقات الخادم (لمطابقة plan_id) — لا نثبّت المعرّفات في الواجهة
    fetch(`${API_BASE_URL}/api/subscriptions/plans`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d) setServerPlans(Array.isArray(d) ? d : d.plans || []); })
      .catch(() => {});

    if (savedToken) {
      fetch(`${API_BASE_URL}/api/subscriptions/orders/mine`, {
        headers: { Authorization: `Bearer ${savedToken}` }
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => { if (d?.orders) setMyOrders(d.orders); })
        .catch(() => {});
    }

    if (savedToken) loadAccount(savedToken);
  }, [loadAccount]);

  // انتهى ربط الجهاز (من الـ callback أو بالمطالبة): اجلب حالة الحساب فوراً بدل بقاء الواجهة على لقطة قديمة.
  useEffect(() => {
    if (authToken && enrollment.status === 'bound') loadAccount(authToken);
  }, [authToken, enrollment.status, loadAccount]);

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      setCopiedUdid(true);
      setTimeout(() => setCopiedUdid(false), 2000);
    });
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError(null);

    if (!regFullName.trim()) {
      setRegError(isRtl ? 'اكتب اسمك الكامل.' : 'Enter your full name.');
      return;
    }
    if (!regPhone.trim()) {
      setRegError(isRtl ? 'اكتب رقم هاتفك.' : 'Enter your phone number.');
      return;
    }
    if (!regEmail.trim()) {
      setRegError(isRtl ? 'اكتب بريدك الإلكتروني.' : 'Enter your email.');
      return;
    }
    if (regPassword.length < 8) {
      setRegError(isRtl ? 'كلمة المرور لازم 8 أحرف أو أكثر.' : 'The password needs 8 characters or more.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError(isRtl ? 'كلمتا المرور مو نفس الشي.' : 'The two passwords do not match.');
      return;
    }
    if (!regTerms) {
      setRegError(isRtl ? 'لازم توافق على الشروط وسياسة الخصوصية.' : 'Please agree to the terms and privacy policy.');
      return;
    }

    setRegLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: regFullName,
          username: regUsername || undefined,
          phone: regPhone,
          email: regEmail,
          password: regPassword,
        })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || (isRtl ? 'ما كدرنا نفتح الحساب. شوف معلوماتك وجرّب مرة ثانية.' : 'We could not create the account. Check your details and try again.'));

      if (!data.user || !data.token) throw new Error(isRtl ? 'انفتح حسابك، بس ما كملت الجلسة. سجّل دخولك من زر الدخول.' : 'Your account was created, but the session did not arrive. Please log in.');
      localStorage.setItem('zmam_store_user', JSON.stringify(data.user));
      localStorage.setItem('zmam_store_token', data.token);
      setAuthToken(data.token); // يُمكّن الربط التلقائي لجلسة توثيق سابقة (claim)
      setCurrentUser(data.user);

      setIsRegisterOpen(false);
      setIsSuccessModalOpen(true);
    } catch (err: any) {
      setRegError(reason(err));
    } finally {
      setRegLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    if (!loginIdentifier.trim() || !loginPassword) {
      setLoginError(isRtl ? 'اكتب بريدك أو اسم المستخدم، وكلمة المرور.' : 'Enter your email or username, and your password.');
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginIdentifier, password: loginPassword, client: 'store-web' })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || (isRtl ? 'ما كدرنا ندخلك. شوف البريد وكلمة المرور.' : 'We could not log you in. Check your email and password.'));
      // ردّ ناجح بلا توكن (تحدّي 2FA أو غيره) لا يُعدّ دخولاً — كان يُخزَّن "undefined" ويبقى الزائر خارج الحساب.
      if (!data.token || !data.user) throw new Error(data.message || (isRtl ? 'ما كمل الدخول. جرّب مرة ثانية.' : 'Login did not complete. Try again.'));

      localStorage.setItem('zmam_store_user', JSON.stringify(data.user));
      localStorage.setItem('zmam_store_token', data.token);
      setAuthToken(data.token); // يُمكّن الربط التلقائي لجلسة توثيق سابقة (claim)

      setCurrentUser(data.user);
      setUserDevice(data.device);
      setUserSubscription(data.subscription);
      setJourney(data.journey || null);

      // مصدر الحقيقة الواحد — الخادم يقرّر، والعميل يعرض
      const hasRealDev = Boolean(data.has_real_device ?? data.journey?.device_enrolled);
      const isAct = Boolean(data.is_certified);

      setIsCertifiedUser(isAct);
      localStorage.setItem('zmam_store_certified', String(isAct));

      if (hasRealDev && data.device?.udid) {
        setCapturedUdid(data.device.udid);
      }
      setIsLoginOpen(false);
    } catch (err: any) {
      setLoginError(reason(err));
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('zmam_store_user');
    localStorage.removeItem('zmam_store_token');
    setAuthToken(null);
    setJourney(null);
    setFlowNotice(null);
    localStorage.removeItem('zmam_store_certified');
    setCurrentUser(null);
    setUserDevice(null);
    setUserSubscription(null);
    setIsCertifiedUser(false);
  };

  const generateTelegramUrl = (planName: string, planPrice: string) => {
    const name = currentUser?.full_name || regFullName || 'مشترك زمام ستور';
    const username = currentUser?.username || regUsername || '—';
    const email = currentUser?.email || regEmail || '—';
    const phone = currentUser?.phone || regPhone || '—';
    const udid = capturedUdid || 'بانتظار التوثيق';

    const msg = `السلام عليكم
أرغب في الاشتراك في ${planName} لمتجر زمام ستور (${planPrice}).

بيانات المشترك:
- الاسم الكامل: ${name}
- اسم المستخدم: ${username}
- البريد الإلكتروني: ${email}
- رقم الهاتف: ${phone}
- معرّف الجهاز (UDID): ${udid}`;

    return `https://t.me/Jormunghandr?text=${encodeURIComponent(msg)}`;
  };

  // إشعار المسار: بديل `alert()` — يحمل دائماً سبباً وخطوة إنقاذ قابلة للنقر.
  const [flowNotice, setFlowNotice] = useState<{
    tone: 'info' | 'warn' | 'error' | 'success';
    text: string;
    action?: { label: string; run: () => void };
    installUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (flowNotice?.installUrl) document.getElementById('prepared-store-install')?.focus();
  }, [flowNotice?.installUrl]);

  const [installingStore, setInstallingStore] = useState(false);

  const goPlans = () => {
    setFlowNotice(null);
    document.getElementById('pricing-section')?.scrollIntoView();
  };

  const handleInstallStoreApp = async () => {
    // معرّف الجهاز يأتي من مصدر موثوق فقط: جلسة التوثيق المكتملة أو الجهاز الذي أكّده الخادم.
    const realUdid = enrollment.status === 'bound' && enrollment.udid
      ? enrollment.udid
      : (journey?.device_enrolled && userDevice?.udid ? userDevice.udid : '');

    if (!isCertifiedUser || !hasRealDevice || !realUdid) {
      // PHASE-12: صفر طرق مسدودة — السبب يأتي من الخادم، ومعه دائماً خطوة إنقاذ.
      const blocked = journey?.blocked_reason
        || (isRtl
          ? 'لازم تربط جهازك أول، وبعدها تثبت المتجر.'
          : 'Link your iPhone first, then install the store.');
      const needsSubscription = Boolean(journey?.device_enrolled) && !journey?.subscription_active;
      setFlowNotice({
        tone: 'warn',
        text: blocked,
        action: needsSubscription
          ? { label: isRtl ? 'اختار باقة' : 'Pick a plan', run: goPlans }
          : { label: isRtl ? 'اربط جهازي' : 'Link my iPhone', run: () => triggerAutoUDIDEnrollment() }
      });
      return;
    }

    setFlowNotice(null);
    setInstallingStore(true);
    try {
      const token = localStorage.getItem('zmam_store_token') || '';
      // PHASE-11: تذكرة تثبيت عمرها 10 دقائق بدل وضع توكن الجلسة (30 يوماً) في الرابط.
      // التوكن في الـ URL يُسجَّل في سجلات الوكيل وسجل المتصفح وترويسة Referer.
      let ticket = '';
      try {
        const tRes = await fetch(`${API_BASE_URL}/api/ota/install-ticket`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` }
        });
        if (tRes.ok) ticket = (await tRes.json()).ticket || '';
      } catch {
        /* نكمل بترويسة Authorization أدناه */
      }

      const queryParams = new URLSearchParams();
      if (ticket) queryParams.set('ticket', ticket);
      if (realUdid) queryParams.set('udid', realUdid);
      // Bust Safari browser cache with t without forcing server re-signing
      queryParams.set('t', Date.now().toString());

      const url = `${API_BASE_URL}/api/ota/install-latest?${queryParams.toString()}`;

      // Try fetching manifest JSON first (الهوية بالترويسة، والتذكرة للانتقال المباشر)
      const res = await fetch(url, {
        headers: { Accept: 'application/json', Authorization: `Bearer ${token}` }
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || typeof data?.install_url !== 'string' || !data.install_url.startsWith('itms-services://?')) {
        const serverMessage = data?.message || data?.error;
        throw new Error(typeof serverMessage === 'string' ? serverMessage : (isRtl
          ? 'ما كدرنا نجهّز رابط التثبيت. جرّب مرة ثانية.'
          : 'Could not prepare the install link. Try again.'));
      }
      setFlowNotice({
        tone: 'success',
        text: isRtl ? 'رابط التثبيت جاهز. افتحه من Safari على الآيفون المربوط.' : 'Your install link is ready. Open it in Safari on the iPhone you linked.',
        installUrl: data.install_url,
      });
    } catch (err) {
      setFlowNotice({
        tone: 'error',
        text: reason(err),
        action: { label: isRtl ? 'جرّب مرة ثانية' : 'Try again', run: () => handleInstallStoreApp() }
      });
    } finally {
      setInstallingStore(false);
    }
  };

  // PHASE-09: كل نية شراء تُسجَّل كطلب برقم مرجعي **قبل** فتح تيليجرام.
  // سابقاً كان الزر يفتح محادثة برسالة مُعبّأة ولا يترك أي أثر في النظام،
  // فتبقى الفجوة بين "دفع" و"تفعيل" معتمدة على الذاكرة البشرية.
  const handlePlanCheckout = async (plan: Plan) => {
    if (!authToken) {
      setIsRegisterOpen(true);
      setFlowNotice({ tone: 'info', text: isRtl ? 'افتح حسابك أول، حتى ينربط الدفع والجهاز بيه.' : 'Create your account first, so the payment and your iPhone are linked to it.' });
      return;
    }
    const matched = serverPlans.find((item: any) => Number(item.duration_days) === plan.days);
    if (!matched?.id) {
      setFlowNotice({ tone: 'error', text: isRtl ? 'هاي الباقة مو متوفرة هسة.' : 'This plan is not available right now.' });
      return;
    }
    setOrderPending(plan.id);
    try {
      const response = await fetch(`${API_BASE_URL}/api/checkout/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${authToken}` },
        body: JSON.stringify({ plan_id: matched.id })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || (isRtl ? 'ما كدرنا نسجل طلبك.' : 'Could not create your order.'));
      const serviceCase = data.case;
      setMyOrders((prev) => [{ id: serviceCase.order_id, ref: serviceCase.order_ref, status: 'pending', plan_name: plan.name[lang] }, ...prev.filter((item: any) => item?.id !== serviceCase.order_id)]);
      if (data.payment?.checkout_url) {
        setFlowNotice({
          tone: 'success',
          text: isRtl ? `تسجل طلبك ${serviceCase.case_ref}. كمّل الدفع، وبعدها تربط جهازك.` : `Order ${serviceCase.case_ref} is recorded. Complete the payment, then link your iPhone.`,
          action: { label: isRtl ? 'ادفع هسة' : 'Pay now', run: () => safeNavigate(data.payment.checkout_url) }
        });
        safeNavigate(data.payment.checkout_url);
        return;
      }
      const linkResponse = await fetch(`${API_BASE_URL}/api/telegram/link-code`, { method: 'POST', headers: { Authorization: `Bearer ${authToken}` } });
      const linkData = await linkResponse.json().catch(() => ({}));
      const botLink = linkResponse.ok && linkData.code ? `https://t.me/Jormunghandr?start=link_${encodeURIComponent(linkData.code)}` : 'https://t.me/Jormunghandr';
      setFlowNotice({
        tone: 'info',
        text: isRtl ? `تسجل طلبك ${serviceCase.case_ref}. افتح بوت زمام بتيليغرام، دز تفاصيل الدفع وتابع طلبك.` : `Order ${serviceCase.case_ref} is recorded. Open the Zmam bot on Telegram to send your payment details and follow the order.`,
        action: { label: isRtl ? 'افتح البوت' : 'Open the bot', run: () => window.open(botLink, '_blank', 'noopener') }
      });
    } catch (error: any) {
      setFlowNotice({ tone: 'error', text: reason(error), action: { label: isRtl ? 'جرّب مرة ثانية' : 'Try again', run: () => handlePlanCheckout(plan) } });
    } finally { setOrderPending(null); }
  };

  // PHASE-08: التوثيق يبدأ بجلسة عمرها 24 ساعة — الضيف مسموح له أيضاً،
  // فالـ UDID يُحفظ في الجلسة ويُربط بحسابه تلقائياً فور تسجيله (بلا إعادة إدخال).
  const triggerAutoUDIDEnrollment = async () => {
    setFlowNotice(null);
    const url = await startEnrollment();
    if (url && safeNavigate(url)) return;
    setFlowNotice({
      tone: 'error',
      text: reason(null),
      action: { label: isRtl ? 'جرّب مرة ثانية' : 'Try again', run: () => triggerAutoUDIDEnrollment() }
    });
  };

  const handleRedeemVoucher = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = voucherCode.trim();
    if (!code) {
      setVoucherStatus(isRtl ? 'اكتب كود التفعيل أول.' : 'Enter your activation code first.');
      return;
    }

    const token = localStorage.getItem('zmam_store_token');
    if (!token) {
      setIsLoginOpen(true);
      setVoucherStatus(
        isRtl
          ? 'سجل دخولك أو افتح حساب أول، حتى يتفعل الكود على حسابك.'
          : 'Log in or create an account first, so the code is linked to it.'
      );
      return;
    }

    setLoadingVoucher(true);
    setVoucherStatus(isRtl ? 'دنتأكد من الكود…' : 'Checking the code…');

    try {
      const res = await fetch(`${API_BASE_URL}/api/subscriptions/redeem`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || (isRtl ? 'الكود مو صحيح.' : 'This code is not valid.'));

      // Fetch fresh /auth/me
      let isRealBound = false;
      try {
        const meRes = await fetch(`${API_BASE_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (meRes.ok) {
          const meData = await meRes.json();
          setCurrentUser(meData.user);
          setUserDevice(meData.device);
          setUserSubscription(meData.subscription);
          setJourney(meData.journey || null);
          isRealBound = Boolean(meData.has_real_device ?? meData.journey?.device_enrolled);
          setIsCertifiedUser(isRealBound);
          localStorage.setItem('zmam_store_certified', String(isRealBound));
          localStorage.setItem('zmam_store_user', JSON.stringify(meData.user));
        }
      } catch (err) {
        setIsCertifiedUser(false);
        isRealBound = false;
      }

      setActivationResult({
        isBound: isRealBound,
        tier: data.tier || 'VIP',
        message: data.message
      });
      setIsActivationModalOpen(true);
      setVoucherCode('');
      setVoucherStatus(isRtl ? 'تفعّل اشتراكك.' : 'Your subscription is active.');
    } catch (err: any) {
      setVoucherStatus(reason(err));
    } finally {
      setLoadingVoucher(false);
    }
  };

  const stages = journeyStages({
    lang, signedIn: Boolean(currentUser), deviceEnrolled: hasRealDevice, enrollmentStatus: enrollment.status, blockedReason: journey?.blocked_reason,
    subscriptionActive: Boolean(journey?.subscription_active ?? isSubActive),
    canInstall: Boolean(journey?.can_install ?? isCertifiedUser) || (isCertifiedUser && hasRealDevice),
  });
  const next = stages.find((s) => s.state === 'active' || s.state === 'blocked');
  const busy: StageKey | null = enrollmentStarting ? 'device' : installingStore ? 'install' : null;
  const act = (stage: StageKey) => {
    if (stage === 'account') setIsRegisterOpen(true);
    else if (stage === 'device') triggerAutoUDIDEnrollment();
    else if (stage === 'subscription') goPlans();
    else handleInstallStoreApp();
  };
  const orders = myOrders.filter((o: any) => o && ['pending', 'paid'].includes(o.status));
  const udid: string | null = enrollment.udid || capturedUdid || (hasRealDevice && userDevice?.udid) || null;
  const cost = (p: Plan) => `${p.price} ${t.iqd}`;

  return (
    <Shell page={1} contact={false}>
      <Hero thin={t.h[0]} bold={t.h[1]} img="phone" lead={currentUser ? `${t.hello} ${currentUser.full_name || currentUser.username || currentUser.email}. ${next?.hint ?? ''}` : t.lead}>
        {next && <button type="button" className="btn" disabled={busy === next.key} onClick={() => act(next.key)}>{next.action}</button>}
        {currentUser
          ? <button type="button" className="link" onClick={handleLogout}>{t.logout}</button>
          : <button type="button" className="link" onClick={() => setIsLoginOpen(true)}>{t.login}</button>}
      </Hero>

      <section id="steps" className="block"><div className="wrap">
        <h2>{t.steps}</h2>
        <JourneyRail lang={lang} stages={stages} udid={udid} busy={busy} onStageAction={act}
          telegram={isSubActive && !hasRealDevice ? generateTelegramUrl('تفعيل الشهادة للـ UDID', 'مشترك مفعل') : null} />
      </div></section>

      {/* PHASE-09: حالة الطلب مرئية للمستخدم، لا انتظار في الظلام */}
      {orders.length > 0 && (
        <section id="orders" className="block"><div className="wrap">
          <h2>{t.orders}</h2>
          <p>{t.ordersNote}</p>
          <dl className="facts orders">{orders.map((o: any) => (
            <div key={o.id}><dt className="num"><bdi>{o.ref || `#${o.id}`}</bdi></dt><dd>{o.plan_name && `${o.plan_name}: `}{o.status_label || (o.status === 'paid' ? t.paid : t.wait)}</dd></div>
          ))}</dl>
        </div></section>
      )}

      <section id="pricing-section" className="plans"><div className="wrap">
        <h2><span className="thin">{t.plans[0]} </span><span className="bold">{t.plans[1]}</span></h2>
        <p>{t.plansLead}</p>
        <ul>{PLANS.map((p) => (
          <li key={p.id}>
            <h3>{p.name[lang]}</h3>
            <p className="price num">{p.price} <small>{t.iqd}</small></p>
            <p><b>{t.days(p.days)}.</b> {t.swap(p.swap)}</p>
            <button type="button" className="btn" disabled={orderPending === p.id} onClick={() => handlePlanCheckout(p)}>{orderPending === p.id ? t.ordering : t.order}</button>
          </li>
        ))}</ul>
      </div></section>

      <section id="voucher-section" className="block split"><div className="wrap">
        <div><h2>{t.code}</h2><p>{t.codeLead}</p></div>
        <form className="form" onSubmit={handleRedeemVoucher}>
          <Field label={t.codeLabel} value={voucherCode} onChange={(e) => setVoucherCode(e.target.value.toUpperCase())} placeholder="ZMAM-XXXX-XXXX" dir="ltr" autoComplete="off" autoCapitalize="characters" spellCheck={false} />
          <button type="submit" className="btn dark" disabled={loadingVoucher}>{loadingVoucher ? t.checking : t.activate}</button>
          <p role="status" className={voucherStatus ? 'say' : undefined}>{voucherStatus}</p>
        </form>
      </div></section>

      <section id="help" className="block split"><div className="wrap">
        <div><h2>{t.help}</h2><p>{t.helpLead}</p></div>
        <div className="acts">
          <a className="btn" href={TELEGRAM} target="_blank" rel="noreferrer">{t.tg}</a>
          <a className="link" href={WHATSAPP} target="_blank" rel="noreferrer">{t.wa}</a>
          <a className="link" href="/store/terms/">{t.terms}</a>
          <a className="link" href="/store/privacy/">{t.privacy}</a>
        </div>
      </div></section>

      {/* إشعار المسار: سبب صريح، وخطوة إنقاذ */}
      <div role="status" aria-live="polite">{flowNotice && (
        <div className={`notice ${flowNotice.tone}`}><div className="wrap">
          <p>{flowNotice.text}</p>
          <div className="acts">
            {flowNotice.installUrl && <a id="prepared-store-install" className="btn" href={flowNotice.installUrl}>{t.device}</a>}
            {flowNotice.action && <button type="button" className="btn" disabled={enrollmentStarting} onClick={() => flowNotice.action?.run()}>{flowNotice.action.label}</button>}
            <Close onClick={() => setFlowNotice(null)} />
          </div>
        </div></div>
      )}</div>

      <Modal open={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} title={t.register}>
        <p>{flowNotice?.tone === 'info' ? flowNotice.text : t.registerLead}</p>
        <form className="form" onSubmit={handleRegisterSubmit}>
          <div className="pair">
            <Field label={t.name} required autoComplete="name" value={regFullName} onChange={(e) => setRegFullName(e.target.value)} />
            <Field label={t.user} hint={t.optional} autoComplete="username" dir="ltr" autoCapitalize="none" value={regUsername} onChange={(e) => setRegUsername(e.target.value)} />
            <Field label={t.phone} type="tel" required autoComplete="tel" dir="ltr" placeholder="0770xxxxxxx" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} />
            <Field label={t.email} type="email" required autoComplete="email" dir="ltr" placeholder="name@example.com" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} />
            <Field label={t.pass} hint={t.min} type="password" required minLength={8} autoComplete="new-password" dir="ltr" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} />
            <Field label={t.again} type="password" required minLength={8} autoComplete="new-password" dir="ltr" value={regConfirmPassword} onChange={(e) => setRegConfirmPassword(e.target.value)} />
          </div>
          {/* The device is linked only through the verified enrollment profile, never a typed UDID. */}
          <label className="check">
            <input type="checkbox" checked={regTerms} onChange={(e) => setRegTerms(e.target.checked)} />
            <span>{t.agree} <a href="/store/terms/" target="_blank">{t.terms}</a> {t.and} <a href="/store/privacy/" target="_blank">{t.privacy}</a></span>
          </label>
          {regError && <p role="alert" className="say bad">{regError}</p>}
          <button type="submit" className="btn" disabled={regLoading}>{regLoading ? t.creating : t.create}</button>
        </form>
        <button type="button" className="link small" onClick={() => { setIsRegisterOpen(false); setIsLoginOpen(true); }}>{t.have}</button>
      </Modal>

      <Modal open={isLoginOpen} onClose={() => setIsLoginOpen(false)} title={t.loginTitle}>
        <form className="form" onSubmit={handleLoginSubmit}>
          <Field label={t.identifier} required autoComplete="username" dir="ltr" autoCapitalize="none" placeholder="name@example.com" value={loginIdentifier} onChange={(e) => setLoginIdentifier(e.target.value)} />
          <Field label={t.pass} type="password" required autoComplete="current-password" dir="ltr" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} />
          {loginError && <p role="alert" className="say bad">{loginError}</p>}
          <button type="submit" className="btn" disabled={loginLoading}>{loginLoading ? t.entering : t.enter}</button>
        </form>
        <button type="button" className="link small" onClick={() => { setIsLoginOpen(false); setIsRegisterOpen(true); }}>{t.none}</button>
      </Modal>

      <Modal open={isSuccessModalOpen} onClose={() => setIsSuccessModalOpen(false)} title={t.done}>
        <p>{t.doneLead}</p>
        <ul className="picks">{PLANS.map((p) => (
          <li key={p.id}><a href={generateTelegramUrl(p.name[lang], cost(p))} target="_blank" rel="noreferrer"><b>{p.name[lang]}</b><span>{t.days(p.days)}</span><span className="num">{cost(p)}</span></a></li>
        ))}</ul>
        {udid && <div className="udid"><p>{t.udid}<code>{udid}</code></p><button type="button" className="link small" onClick={() => copyToClipboard(udid)}>{copiedUdid ? t.copied : t.copy}</button></div>}
      </Modal>

      <Modal open={isActivationModalOpen} onClose={() => setIsActivationModalOpen(false)} title={t.active}>
        <p>{activationResult.isBound ? t.bound : t.unbound}</p>
        <button type="button" className="btn" onClick={() => { setIsActivationModalOpen(false); act(activationResult.isBound ? 'install' : 'device'); }}>{activationResult.isBound ? t.install : t.link}</button>
        {activationResult.isBound && <a className="link small" href="storeapp://">{t.open}</a>}
      </Modal>
    </Shell>
  );
}
