'use client';

import { Legal } from '@/components/products/ui';

const mail = <p><a href="mailto:gamegdeo@gmail.com">gamegdeo@gmail.com</a></p>;

export default function ZemamPrivacyPage() {
  return <Legal doc={{
    ar: {
      product: 'زمام', title: 'سياسة الخصوصية الرسمية', updated: 'منظومة مشروع زمام — علي موفق', note: 'آخر تحديث: 2026',
      sections: [
        { h: '1. المبدأ الأساسي: الخصوصية المطلقة', body: <p>تلتزم منظومة مشروع زمام بحماية خصوصية وأمان بياناتك الشخصية. جميع تطبيقاتنا تعمل بأسلوب المحافظة المحلية على البيانات (Local-First Architecture) ولا يتم جمع أو مشاركة أي بيانات شخصية أو حركية خارج جهازك.</p> },
        { h: '2. نوع البيانات وتخزينها', body: <><p>تُخزن جميع التفضيلات والإعدادات والسجلات محلياً على جهاز المستخدم مباشرة دون إرسالها إلى أي سيرفر خارجي.</p><ul><li>المصادقة الحيوية (Face ID / Touch ID) تتم محلياً 100% عبر أطر عمل Apple.</li><li>لا توجد أي أدوات تتبع (Trackers) أو إعلانات.</li></ul></> },
        { h: '3. التواصل والتواصل المباشر', body: <><p>لأي استفسار حول سياسة الخصوصية أو معايير الأمان، يمكنك التواصل مباشرة مع مؤسس ومعمار المنظومة (علي موفق) عبر البريد الإلكتروني:</p>{mail}</> },
      ],
      links: [['زمام', '/zemam/'], ['شروط الاستخدام', '/zemam/terms/'], ['الدعم', '/zemam/support/']],
    },
    en: {
      product: 'Zmam', title: 'Official privacy policy', updated: 'Project ZMAM Ecosystem — Ali Muwaffaq', note: 'Last updated: 2026',
      sections: [
        { h: '1. Core Principle: Absolute Privacy', body: <p>Project ZMAM Ecosystem is built on local-first architecture. We do not collect, monetize, or transmit user data to external servers.</p> },
        { h: '2. Data Types & Storage', body: <><p>All settings, logs, and preferences are saved locally on the user device sandbox.</p><ul><li>Biometric authentication runs 100% locally via Apple Secure Enclave.</li><li>No analytics, trackers, or advertising SDKs are present.</li></ul></> },
        { h: '3. Direct Contact', body: <><p>For privacy inquiries, contact the architecture team directly at:</p>{mail}</> },
      ],
      links: [['Zmam', '/zemam/'], ['Terms of use', '/zemam/terms/'], ['Support', '/zemam/support/']],
    },
  }} />;
}
