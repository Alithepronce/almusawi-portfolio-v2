'use client';

/**
 * PHASE-12: «مسار واحد مرئي». لا شاشة بلا جواب عن ثلاثة أسئلة: وين آني؟ شنو التالي؟ وشسوي إذا تعثّرت؟
 * الحالة كلها من الخادم (`journey` + جلسة التوثيق)، وماكو اشتقاق محلي.
 */

import { Check } from '@/components/products/ui';
import type { Lang } from '@/lib/i18n';
import type { EnrollmentStatus } from './useEnrollment';

export type StageKey = 'account' | 'device' | 'subscription' | 'install';
export type Stage = { key: StageKey; state: 'done' | 'active' | 'pending' | 'blocked'; name: string; hint: string; action: string };

const T = {
  ar: {
    label: 'خطوات تشغيل المتجر', states: { done: 'تمت', active: 'هاي خطوتك', pending: 'بعدها', blocked: 'توقفت هنا' },
    names: ['الحساب', 'جهازك', 'الاشتراك', 'التثبيت'],
    actions: ['افتح حساب', 'اربط جهازي', 'اختار باقة', 'جهّز التثبيت'],
    account: ['اسمك ورقمك وبريدك، بدون كود.', 'حسابك جاهز.'],
    device: 'افتح الصفحة من Safari على الآيفون نفسه، ونزّل ملف يقرا رقم جهازك (UDID).', deviceDone: 'جهازك مربوط.', received: 'وصل رقم جهازك، ودنربطه هسة.',
    downloaded: 'نزل الملف. افتح الإعدادات وكمّل تثبيته.', failed: 'ما كدرنا نربط الجهاز. جرّب مرة ثانية.', expired: 'انتهى وقت الربط. ابدي من جديد.', again: 'حدّث ملف الجهاز',
    subscription: 'اختار باقة، أو اكتب كود التفعيل.', subscriptionDone: 'اشتراكك شغال.',
    install: 'ينفتح من تكمل الخطوات الي قبله.', installReady: 'كلشي جاهز. ثبّت المتجر على جهازك.', open: 'افتح المتجر إذا مثبت', busy: 'دنجهّز…', send: 'دز رقم الجهاز بتيليغرام',
  },
  en: {
    label: 'Steps to get the store running', states: { done: 'Done', active: 'Your next step', pending: 'Later', blocked: 'Stopped here' },
    names: ['Account', 'Your iPhone', 'Subscription', 'Install'],
    actions: ['Create account', 'Link my iPhone', 'Pick a plan', 'Prepare install'],
    account: ['Your name, phone and email. No code needed.', 'Your account is ready.'],
    device: 'Open this page in Safari on the iPhone itself, and download a file that reads its device ID (UDID).', deviceDone: 'Your iPhone is linked.', received: 'We have your device ID and are linking it now.',
    downloaded: 'The file is downloaded. Open Settings and finish installing it.', failed: 'We could not link this iPhone. Try again.', expired: 'The link expired. Start again.', again: 'Refresh the device file',
    subscription: 'Pick a plan, or enter your activation code.', subscriptionDone: 'Your subscription is active.',
    install: 'Opens once the steps before it are done.', installReady: 'Everything is ready. Install the store on your iPhone.', open: 'Open the store if installed', busy: 'Preparing…', send: 'Send the device ID on Telegram',
  },
} as const;

export interface Journey {
  lang: Lang;
  signedIn: boolean;
  deviceEnrolled: boolean;
  subscriptionActive: boolean;
  canInstall: boolean;
  /** حالة جلسة التوثيق الجارية: تجعل المحطة الثانية حيّة بدل ساكنة */
  enrollmentStatus: EnrollmentStatus;
  blockedReason?: string | null;
}

export function journeyStages({ lang, signedIn, deviceEnrolled, subscriptionActive, canInstall, enrollmentStatus: s, blockedReason }: Journey): Stage[] {
  const t = T[lang];
  const inFlight = s === 'created' || s === 'profile_downloaded' || s === 'udid_received';
  const failed = s === 'bind_failed' || s === 'expired';
  const rows: [StageKey, Stage['state'], string][] = [
    ['account', signedIn ? 'done' : 'active', t.account[signedIn ? 1 : 0]],
    ['device', deviceEnrolled ? 'done' : failed ? 'blocked' : signedIn || inFlight ? 'active' : 'pending',
      deviceEnrolled ? t.deviceDone : s === 'udid_received' ? t.received : s === 'profile_downloaded' ? t.downloaded : s === 'bind_failed' ? t.failed : s === 'expired' ? t.expired : t.device],
    ['subscription', subscriptionActive ? 'done' : deviceEnrolled ? 'active' : 'pending', subscriptionActive ? t.subscriptionDone : t.subscription],
    ['install', canInstall ? 'active' : 'pending', canInstall ? t.installReady : blockedReason || t.install],
  ];
  return rows.map(([key, state, hint], i) => ({ key, state, hint, name: t.names[i], action: t.actions[i] }));
}

export function JourneyRail({ lang, stages, udid, busy, telegram, onStageAction }: { lang: Lang; stages: Stage[]; udid: string | null; busy: StageKey | null; telegram: string | null; onStageAction: (stage: StageKey) => void }) {
  const t = T[lang];
  return (
    <ol className="steps" aria-label={t.label}>{stages.map(({ key, state, name, hint, action }, i) => {
      const live = state === 'active' || state === 'blocked';
      return (
        <li key={key} data-state={state} aria-current={live ? 'step' : undefined}>
          <span className="at" role="img" aria-label={`${i + 1}, ${t.states[state]}`}>{state === 'done' ? <Check /> : i + 1}</span>
          <h3>{name}</h3>
          <p aria-live={key === 'device' ? 'polite' : undefined}>{hint}{key === 'device' && udid && <code>{udid}</code>}</p>
          <div className="do">
            {live && <button type="button" className="btn" disabled={busy === key} onClick={() => onStageAction(key)}>{busy === key ? t.busy : action}</button>}
            {/* الضيف يكدر يربط جهازه قبل الحساب، والمربوط يكدر يحدّث ملفه */}
            {key === 'device' && !live && <button type="button" className="link small" disabled={busy === key} onClick={() => onStageAction(key)}>{busy === key ? t.busy : state === 'done' ? t.again : action}</button>}
            {key === 'device' && telegram && <a className="link small" href={telegram} target="_blank" rel="noreferrer">{t.send}</a>}
            {key === 'subscription' && state === 'pending' && <button type="button" className="link small" onClick={() => onStageAction(key)}>{action}</button>}
            {key === 'install' && live && <a className="link small" href="storeapp://">{t.open}</a>}
          </div>
        </li>
      );
    })}</ol>
  );
}
