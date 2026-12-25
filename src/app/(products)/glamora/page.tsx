'use client';

import { useLang } from '@/lib/i18n';
import { WHATSAPP } from '@/data/ali';
import { Hero, Points, Shell, Split } from '@/components/products/ui';

const T = {
  ar: {
    h: ['كاشير', 'جلامورا.'], lead: 'بيع ومخزون ورواتب لمحلات التجميل، على الماك والآيفون والآيباد.', order: 'اطلبه لمحلك', support: 'الدعم',
    title: 'شنو يسوي بالمحل؟',
    items: [
      ['البيع', 'يقرا الباركود بالكاميرا أو بالقارئ، ويعلّق الفاتورة إذا زبون ثاني مستعجل.'],
      ['المخزون', 'كل بيعة تنقص من المخزون على كل أجهزة المحل. إذا انقطع الإنترنت يكمل البيع، ويتزامن من يرجع.'],
      ['صاحب المحل', 'الأرباح وتقرير نهاية الدوام ما تنفتح إلا ببصمة وجهك أو برمزك.'],
      ['الموظفين', 'الراتب ينحسب من الحضور والتأخير ونسبة المبيعات.'],
      ['الوصل', 'تطبعه على طابعة حرارية بالبلوتوث أو الواي فاي، أو تدزه واتساب أو PDF.'],
      ['القفل من بعيد', 'إذا ضاع جهاز أو شكيت بشي، تقفل أجهزة البيع كلها من مكانك.'],
    ],
    ask: 'عندك محل تجميل؟', askLead: 'اكتبلنا شكد عندك أجهزة وشنو تبيع، ونجهزه لمحلك.', wa: 'اكتبلنا واتساب', privacy: 'سياسة الخصوصية', terms: 'شروط الاستخدام',
  },
  en: {
    h: ['Glamora', 'till.'], lead: 'Sales, stock and payroll for beauty shops, on Mac, iPhone and iPad.', order: 'Get it for your shop', support: 'Support',
    title: 'What does it do in the shop?',
    items: [
      ['Selling', 'Reads barcodes with the camera or a scanner, and holds a bill while you serve someone in a hurry.'],
      ['Stock', 'Every sale comes off the stock on all the shop’s devices. If the internet drops you keep selling, and it syncs when it is back.'],
      ['The owner', 'Profit and the end-of-shift report open only with your face or your PIN.'],
      ['Staff', 'Pay is worked out from attendance, lateness and sales commission.'],
      ['Receipts', 'Print on a thermal printer over Bluetooth or Wi-Fi, or send by WhatsApp or PDF.'],
      ['Remote lock', 'If a device is lost or something looks wrong, lock every till from where you are.'],
    ],
    ask: 'Do you run a beauty shop?', askLead: 'Tell us how many devices you have and what you sell, and we will set it up for your shop.', wa: 'Write on WhatsApp', privacy: 'Privacy policy', terms: 'Terms of use',
  },
} as const;

export default function GlamoraPage() {
  const { lang } = useLang(), t = T[lang];
  return (
    <Shell page={1} contact={false}>
      <Hero thin={t.h[0]} bold={t.h[1]} lead={t.lead} img="lipstick">
        <a className="btn" href="/contact/">{t.order}</a>
        <a className="link" href="/glamora/support/">{t.support}</a>
      </Hero>
      <Points title={t.title} items={t.items} />
      <Split title={t.ask} lead={t.askLead}>
        <div className="acts">
          <a className="btn" href={WHATSAPP} target="_blank" rel="noreferrer">{t.wa}</a>
          <a className="link" href="/glamora/terms/">{t.terms}</a>
          <a className="link" href="/glamora/privacy/">{t.privacy}</a>
        </div>
      </Split>
    </Shell>
  );
}
