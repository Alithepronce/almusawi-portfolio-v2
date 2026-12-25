'use client';

import { Legal } from '@/components/products/ui';

export default function ZemamTermsPage() {
  return <Legal doc={{
    ar: {
      product: 'زمام', title: 'شروط الاستخدام والخدمة', updated: 'منظومة مشروع زمام — علي موفق',
      sections: [
        { h: '1. القبول بالشروط', body: <p>باستخدامك لتطبيقات ومنتجات منظومة مشروع زمام، فإنك توافق على الالتزام بهذه الشروط والسياسات المعتمدة.</p> },
        { h: '2. الملكية الفكرية', body: <p>جميع حقوق الملكية الفكرية، التصاميم، والشعارات والعلامات التجارية لـ &quot;زمام&quot;، &quot;الوراق&quot;، &quot;ستور&quot;، و &quot;جلامورا&quot; محفوظة لصالح علي موفق (Ali Muwaffaq).</p> },
      ],
      links: [['زمام', '/zemam/'], ['سياسة الخصوصية', '/zemam/privacy/'], ['الدعم', '/zemam/support/']],
    },
    en: {
      product: 'Zmam', title: 'Terms & Conditions', updated: 'Project ZMAM Ecosystem — Ali Muwaffaq',
      sections: [
        { h: '1. Acceptance of Terms', body: <p>By using Project ZMAM applications and services, you agree to comply with these terms.</p> },
        { h: '2. Intellectual Property', body: <p>All intellectual property, code, trademarks, and design systems belong to Ali Muwaffaq.</p> },
      ],
      links: [['Zmam', '/zemam/'], ['Privacy policy', '/zemam/privacy/'], ['Support', '/zemam/support/']],
    },
  }} />;
}
