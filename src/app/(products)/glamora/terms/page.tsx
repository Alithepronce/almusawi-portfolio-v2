'use client';

import { Legal } from '@/components/products/ui';

export default function GlamoraTermsPage() {
  return <Legal doc={{
    ar: {
      product: 'جلامورا', title: 'شروط وأحكام الاستخدام', updated: 'منظومة مشروع زمام · تاريخ التحديث: أغسطس 2026',
      sections: [
        { body: <p>باستخدامك لنظام <strong>جلامورا (Glamora POS)</strong>، فإنك توافق على الالتزام بالشروط والأحكام التالية المنظمة لاستخدام النظام في المتاجر.</p> },
        { h: '1. الترخيص والاستخدام', body: <p>يُمنح متجرك ترخيصاً تشغيلياً مخصصاً لاستخدام نظام الكاشير وإدارة المخزون والرواتب على الأجهزة المصرح لها باقتران QR Code الخاص بمتجرك.</p> },
        { h: '2. حماية بصمة الوجه ورمز PIN التنفيذي', body: <p>يتحمل مدير المتجر المسؤولية الكاملة عن تعيين وتأمين بصمة الوجه (Face ID) أو رمز PIN التنفيذي لمنع وصول الموظفين غير المصرح لهم للتقارير المالية الحساسة.</p> },
        { h: '3. مفتاح الطوارئ (Kill Switch)', body: <p>يتضمن النظام خاصية تجميد الأجهزة عن بعد (Kill Switch) لحماية بيانتك في الحالات الطارئة، ويخضع استخدام هذه الخاصية لسلطة مدير المتجر المسجل فقط.</p> },
      ],
      links: [['جلامورا', '/glamora/'], ['سياسة الخصوصية', '/glamora/privacy/'], ['الدعم', '/glamora/support/']],
    },
    en: {
      product: 'Glamora', title: 'Terms of use', updated: 'Zmam project · Updated August 2026',
      sections: [
        { body: <p>By using <strong>Glamora POS</strong> you agree to the following terms and conditions, which govern use of the system in shops.</p> },
        { h: '1. Licence and use', body: <p>Your shop is given an operating licence to use the till, stock and payroll system on the devices authorised by pairing with your shop’s QR code.</p> },
        { h: '2. Protecting Face ID and the executive PIN', body: <p>The shop manager is fully responsible for setting and securing Face ID or the executive PIN, so that unauthorised staff cannot reach sensitive financial reports.</p> },
        { h: '3. Emergency switch (Kill Switch)', body: <p>The system includes a remote freeze (Kill Switch) to protect your data in an emergency. Only the registered shop manager has the authority to use it.</p> },
      ],
      links: [['Glamora', '/glamora/'], ['Privacy policy', '/glamora/privacy/'], ['Support', '/glamora/support/']],
    },
  }} />;
}
