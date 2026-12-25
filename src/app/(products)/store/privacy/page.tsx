'use client';

import { Legal, TELEGRAM } from '@/components/products/ui';

export default function StorePrivacyPage() {
  return <Legal doc={{
    ar: {
      product: 'متجر زمام', title: 'سياسة الخصوصية وأمان الأجهزة', updated: 'منظومة مشروع زمام · تاريخ التحديث: أغسطس 2026',
      sections: [
        { body: <p>نحن في <strong>متجر زمام ستور (ZMAM Store)</strong> نلتزم بأعلى معايير الحماية والسرية التامة لبيانات المستخدمين ومعرفات الأجهزة.</p> },
        { h: '1. جمع معرف الجهاز (UDID)', body: <p>يُجمع معرّف الجهاز الفريد (UDID) ونوع الجهاز حصرياً لتسجيل الجهاز ضمن شهادات Apple التوقيعية المعتمدة للمطورين وتمكين تثبيت التطبيقات بصيغة OTA. لا يتم جمع أو مشاركة أي بيانات شخصية، جهات اتصال، أو ملفات خاصة بك.</p> },
        { h: '2. حماية الروابط وحزم الـ IPA', body: <p>تُخزّن حزم التطبيقات الموقعة في مستودعات Cloudflare R2 السحابية المشفّرة، وتُولّد روابط التثبيت المباشرة بـ Tokens موقعة ومحمية ببروتوكول JWT آمن.</p> },
        { h: '3. الشفافية ومنع الأبواب الخلفية', body: <p>تخلو كافة التطبيقات والأدوات الموقعة عبر متجر زمام من أي برمجيات خبيثة أو فخاخ إعلانية، وتخضع للفحص المستمر وفق مبادئ ودستور منظومة زمام الرقمية.</p> },
      ],
      links: [['زمام ستور', '/store/'], ['الشروط والضمان', '/store/terms/'], ['تيليغرام', TELEGRAM]],
    },
    en: {
      product: 'Zmam Store', title: 'Privacy and device security', updated: 'Zmam project · Updated August 2026',
      sections: [
        { body: <p>At <strong>Zmam Store</strong> we are committed to the highest standards of protection and full confidentiality for user data and device identifiers.</p> },
        { h: '1. Collecting the device identifier (UDID)', body: <p>The unique device identifier (UDID) and device type are collected only to register the device under Apple developer signing certificates and to allow apps to be installed over the air (OTA). No personal data, contacts or private files of yours are collected or shared.</p> },
        { h: '2. Protecting links and IPA packages', body: <p>Signed app packages are stored in encrypted Cloudflare R2 cloud storage, and direct install links are generated with signed tokens protected by the secure JWT protocol.</p> },
        { h: '3. Transparency and no back doors', body: <p>All apps and tools signed through Zmam Store are free of malware and advertising traps, and are checked continuously under the principles and constitution of the Zmam digital system.</p> },
      ],
      links: [['Zmam Store', '/store/'], ['Terms and warranty', '/store/terms/'], ['Telegram', TELEGRAM]],
    },
  }} />;
}
