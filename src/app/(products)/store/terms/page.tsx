'use client';

import { Legal, TELEGRAM } from '@/components/products/ui';

export default function StoreTermsPage() {
  return <Legal doc={{
    ar: {
      product: 'متجر زمام', title: 'شروط الاستخدام والضمان', updated: 'متجر زمام ستور · تاريخ التحديث: أغسطس 2026',
      sections: [
        { h: '1. بنود الاشتراكات والضمان', body: <p>يمنح كل كود اشتراك صلاحية تثبيت وتوقيع التطبيقات لجهاز واحد محدد بالـ UDID طوال فترة الباقة المحددة (30 أو 60 أو 150 أو 365 يوماً).</p> },
        { h: '2. سياسة التعويض واستبدال الشهادات', body: <p>في حال إغلاق أو تعطيل الشهادة التوقيعية من قبل شركة Apple قبل انتهاء فترة الضمان المقررة في باقتك، يلتزم متجر زمام بتعويضك بشهادة جديدة وتفعيل جهازك دون أي رسوم إضافية.</p> },
        { h: '3. الدعم والتواصل الرسمي', body: <p>يتم تقديم الدعم الفني وتحديثات التطبيقات حصرياً عبر قناة وحساب التليغرام الرسمي للمطور (<bdi>@Jormunghandr</bdi>).</p> },
      ],
      links: [['زمام ستور', '/store/'], ['سياسة الخصوصية', '/store/privacy/'], ['تيليغرام', TELEGRAM]],
    },
    en: {
      product: 'Zmam Store', title: 'Terms of use and warranty', updated: 'Zmam Store · Updated August 2026',
      sections: [
        { h: '1. Subscriptions and warranty', body: <p>Each subscription code gives the right to install and sign apps for one device, identified by its UDID, for the whole period of the chosen plan (30, 60, 150 or 365 days).</p> },
        { h: '2. Compensation and certificate replacement', body: <p>If Apple closes or disables the signing certificate before the warranty period set in your plan ends, Zmam Store undertakes to compensate you with a new certificate and activate your device at no extra charge.</p> },
        { h: '3. Official support and contact', body: <p>Technical support and app updates are provided only through the developer’s official Telegram channel and account (<bdi>@Jormunghandr</bdi>).</p> },
      ],
      links: [['Zmam Store', '/store/'], ['Privacy policy', '/store/privacy/'], ['Telegram', TELEGRAM]],
    },
  }} />;
}
