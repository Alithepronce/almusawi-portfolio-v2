'use client';

import { Legal, reach } from '@/components/products/ui';

export default function GlamoraSupportPage() {
  return <Legal doc={{
    ar: {
      product: 'جلامورا', title: 'الدعم', updated: 'نساعدك تجهّز الكاشير والطابعة الحرارية، وتربط أجهزة الموظفين.',
      sections: reach('واتساب', 'البريد الإلكتروني'),
      links: [['جلامورا', '/glamora/'], ['سياسة الخصوصية', '/glamora/privacy/'], ['شروط الاستخدام', '/glamora/terms/']],
    },
    en: {
      product: 'Glamora', title: 'support', updated: 'We help you set up the till and the thermal printer, and pair your staff’s devices.',
      sections: reach('WhatsApp', 'Email'),
      links: [['Glamora', '/glamora/'], ['Privacy policy', '/glamora/privacy/'], ['Terms of use', '/glamora/terms/']],
    },
  }} />;
}
