'use client';

import { Legal, reach } from '@/components/products/ui';

export default function ZemamSupportPage() {
  return <Legal doc={{
    ar: {
      product: 'زمام', title: 'الدعم', updated: 'لأي سؤال أو مشكلة بمنتجات زمام.',
      sections: reach('واتساب', 'البريد الإلكتروني'),
      links: [['زمام', '/zemam/'], ['سياسة الخصوصية', '/zemam/privacy/'], ['شروط الاستخدام', '/zemam/terms/']],
    },
    en: {
      product: 'Zmam', title: 'support', updated: 'For any question or problem with a Zmam product.',
      sections: reach('WhatsApp', 'Email'),
      links: [['Zmam', '/zemam/'], ['Privacy policy', '/zemam/privacy/'], ['Terms of use', '/zemam/terms/']],
    },
  }} />;
}
