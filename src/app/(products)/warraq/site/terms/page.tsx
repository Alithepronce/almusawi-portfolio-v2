import { meta } from '@/lib/meta';
import { Legal } from '@/components/products/ui';

export const metadata = meta('/warraq/site/terms/', 'شروط الاستخدام | الورّاق', 'شروط استخدام تطبيق ورّاق: حقوقك والتزاماتك عند استخدام التطبيق.');

const list = (items: string[]) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const telegram = (name: string) => <a href="https://t.me/Jormunghandr" target="_blank" rel="noopener noreferrer">{name}</a>;
const mail = <a href="mailto:gamegdeo@gmail.com">gamegdeo@gmail.com</a>;

export default function Page() {
  return <Legal doc={{
    ar: {
      product: 'الورّاق', title: 'شروط الاستخدام', updated: 'آخر تحديث: مارس 2026',
      sections: [
        { h: '1. القبول بالشروط', body: <p>باستخدامك لتطبيق ورّاق، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي من هذه الشروط، يرجى عدم استخدام التطبيق.</p> },
        { h: '2. وصف الخدمة', body: <p>ورّاق هو تطبيق يربط الزبائن بمكتبات الطباعة والتصوير. يتيح للزبائن إرسال طلبات الطباعة والتصوير والتجليد وغيرها من الخدمات إلى المكتبات القريبة، مع إمكانية تتبع الطلبات والتوصيل.</p> },
        { h: '3. حساب المستخدم', body: list(['يجب أن تكون المعلومات المقدمة عند التسجيل صحيحة ودقيقة', 'أنت مسؤول عن الحفاظ على سرية بيانات حسابك', 'يجب إبلاغنا فوراً في حال الاشتباه بأي استخدام غير مصرح به', 'يحق لنا تعليق أو إلغاء الحسابات المخالفة']) },
        { h: '4. الطلبات والدفع', body: list(['الأسعار المعروضة تقديرية وقد تختلف حسب المكتبة', 'السعر النهائي يُحدد من قبل صاحب المكتبة بعد مراجعة الطلب', 'الدفع يتم مباشرة بين الزبون والمكتبة', 'يمكنك إلغاء الطلب قبل بدء التنفيذ']) },
        { h: '5. الملفات المرفوعة', body: <p>أنت تتحمل المسؤولية الكاملة عن المحتوى الذي ترفعه عبر التطبيق. يجب ألا يحتوي على مواد غير قانونية أو تنتهك حقوق الملكية الفكرية للآخرين. نحتفظ بالحق في رفض أي محتوى مخالف.</p> },
        { h: '6. التقييمات والمراجعات', body: list(['يجب أن تكون التقييمات صادقة وتعكس تجربتك الحقيقية', 'يُمنع نشر محتوى مسيء أو تشهيري', 'نحتفظ بحق إزالة التقييمات المخالفة']) },
        { h: '7. المسؤولية', body: <p>ورّاق هو منصة وسيطة بين الزبائن والمكتبات. لا نتحمل المسؤولية عن جودة الخدمات المقدمة من المكتبات أو أي نزاعات تنشأ بين الأطراف. نسعى دائماً لحل أي مشكلة عبر فريق الدعم.</p> },
        { h: '8. التعديلات', body: <p>نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر التطبيق. استمرارك في استخدام التطبيق بعد التعديل يعني موافقتك على الشروط المحدّثة.</p> },
        { h: '9. إنهاء الخدمة', body: list(['يمكنك حذف حسابك في أي وقت من إعدادات التطبيق', 'يحق لنا إنهاء أو تقييد وصولك في حال مخالفة هذه الشروط', 'عند حذف الحساب، يتم حذف جميع بياناتك نهائياً']) },
        { h: '10. التواصل', body: <p>لأي استفسارات حول شروط الاستخدام، تواصل معنا عبر: {telegram('تيليغرام')} أو البريد: {mail}</p> },
      ],
      links: [['الورّاق', '/warraq/site/'], ['سياسة الخصوصية', '/warraq/site/privacy/'], ['الدعم', '/warraq/site/support/']],
    },
    en: {
      product: 'Warraq', title: 'Terms of use', updated: 'Last updated: March 2026',
      sections: [
        { h: '1. Accepting the terms', body: <p>By using the Warraq app you agree to follow these terms and conditions. If you do not agree to any of them, please do not use the app.</p> },
        { h: '2. The service', body: <p>Warraq is an app that connects customers with printing and copying shops. It lets customers send printing, copying, binding and other orders to nearby shops, with order tracking and delivery.</p> },
        { h: '3. User account', body: list(['The information you give when registering must be true and accurate', 'You are responsible for keeping your account details confidential', 'You must tell us immediately if you suspect any unauthorised use', 'We may suspend or cancel accounts that break the rules']) },
        { h: '4. Orders and payment', body: list(['The prices shown are estimates and may differ from shop to shop', 'The final price is set by the shop owner after reviewing the order', 'Payment is made directly between the customer and the shop', 'You can cancel the order before work on it starts']) },
        { h: '5. Uploaded files', body: <p>You bear full responsibility for the content you upload through the app. It must not contain illegal material or infringe the intellectual property rights of others. We reserve the right to refuse any content that breaks these rules.</p> },
        { h: '6. Ratings and reviews', body: list(['Ratings must be honest and reflect your real experience', 'Publishing abusive or defamatory content is forbidden', 'We reserve the right to remove ratings that break the rules']) },
        { h: '7. Liability', body: <p>Warraq is an intermediary platform between customers and shops. We are not responsible for the quality of the services the shops provide or for any disputes between the parties. We always try to solve any problem through the support team.</p> },
        { h: '8. Changes', body: <p>We reserve the right to change these terms at any time. You will be notified of any material changes through the app. Continuing to use the app after a change means you accept the updated terms.</p> },
        { h: '9. Ending the service', body: list(['You can delete your account at any time from the app’s settings', 'We may end or restrict your access if you break these terms', 'When an account is deleted, all your data is permanently deleted']) },
        { h: '10. Contact', body: <p>For any questions about the terms of use, contact us on {telegram('Telegram')} or by email: {mail}</p> },
      ],
      links: [['Warraq', '/warraq/site/'], ['Privacy policy', '/warraq/site/privacy/'], ['Support', '/warraq/site/support/']],
    },
  }} />;
}
