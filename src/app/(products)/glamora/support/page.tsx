'use client';

import { WHATSAPP } from '@/data/ali';
import { Legal } from '@/components/products/ui';

const reach = (wa: string, mail: string) => [
  { h: wa, body: <p><a href={WHATSAPP} target="_blank" rel="noreferrer"><bdi dir="ltr">+964 776 762 5001</bdi></a></p> },
  { h: mail, body: <p><a href="mailto:gamegdeo@gmail.com">gamegdeo@gmail.com</a></p> },
];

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
