import { meta } from '@/lib/meta';
import { Legal } from '@/components/products/ui';

export const metadata = meta('/warraq/site/privacy/', 'سياسة الخصوصية | الورّاق', 'سياسة خصوصية تطبيق ورّاق: كيف نحمي بياناتك ونتعامل معها.');

const list = (items: string[]) => <ul>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
const telegram = (name: string) => <a href="https://t.me/Jormunghandr" target="_blank" rel="noopener noreferrer">{name}</a>;
const mail = <a href="mailto:gamegdeo@gmail.com">gamegdeo@gmail.com</a>;

export default function Page() {
  return <Legal doc={{
    ar: {
      product: 'الورّاق', title: 'سياسة الخصوصية', updated: 'آخر تحديث: مارس 2026',
      sections: [
        { h: '1. مقدمة', body: <p>نحن في تطبيق ورّاق نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية جمع واستخدام وحماية المعلومات التي نحصل عليها من خلال استخدامك للتطبيق.</p> },
        { h: '2. البيانات التي نجمعها', body: list(['معلومات الحساب: البريد الإلكتروني وكلمة المرور عند التسجيل', 'بيانات العمل: الطلبات والعملاء والمخزون والفواتير التي تدخلها', 'بيانات الاستخدام: كيفية تفاعلك مع التطبيق لتحسين التجربة', 'معلومات الجهاز: نوع الجهاز ونظام التشغيل للدعم الفني']) },
        { h: '3. كيف نستخدم بياناتك', body: list(['تشغيل التطبيق وتقديم الخدمات المطلوبة', 'تحسين أداء التطبيق وتطوير ميزات جديدة', 'إرسال إشعارات مهمة متعلقة بحسابك', 'تقديم الدعم الفني عند الحاجة']) },
        { h: '4. تخزين البيانات وحمايتها', body: <p>نستخدم خوادم Supabase المحمية بمعايير أمان عالية. جميع البيانات مشفرة أثناء النقل والتخزين. نحتفظ ببياناتك طالما حسابك نشط، ويمكنك طلب حذفها في أي وقت.</p> },
        { h: '5. مشاركة البيانات', body: <p>لا نبيع أو نشارك بياناتك الشخصية مع أطراف ثالثة. قد نشارك بيانات مجهّلة لأغراض إحصائية فقط.</p> },
        { h: '6. حقوقك', body: list(['الوصول إلى بياناتك المخزنة', 'تعديل أو تصحيح بياناتك', 'طلب حذف حسابك وجميع بياناتك', 'الانسحاب من الإشعارات التسويقية']) },
        { h: '7. بوابة الزبائن وتتبع الطلبات', body: <p>عند مشاركة رابط تتبع أو بوابة زبون، يتم عرض معلومات الطلب فقط (العنوان، الحالة، السعر) دون الكشف عن بيانات حساسة أخرى. روابط التتبع تعمل عبر رموز فريدة ولا تتطلب تسجيل دخول.</p> },
        { h: '8. التواصل', body: <p>للاستفسارات المتعلقة بالخصوصية، تواصل معنا عبر: {telegram('تيليغرام')} أو البريد: {mail}</p> },
      ],
      links: [['الورّاق', '/warraq/site/'], ['شروط الاستخدام', '/warraq/site/terms/'], ['الدعم', '/warraq/site/support/']],
    },
    en: {
      product: 'Warraq', title: 'Privacy policy', updated: 'Last updated: March 2026',
      sections: [
        { h: '1. Introduction', body: <p>At Warraq we respect your privacy and are committed to protecting your personal data. This policy explains how we collect, use and protect the information we receive through your use of the app.</p> },
        { h: '2. Data we collect', body: list(['Account information: your email and password when you register', 'Work data: the orders, customers, stock and invoices you enter', 'Usage data: how you interact with the app, to improve the experience', 'Device information: the device type and operating system, for technical support']) },
        { h: '3. How we use your data', body: list(['Running the app and providing the services you ask for', 'Improving the app’s performance and developing new features', 'Sending important notifications about your account', 'Providing technical support when needed']) },
        { h: '4. Storing and protecting data', body: <p>We use Supabase servers protected to high security standards. All data is encrypted in transit and at rest. We keep your data as long as your account is active, and you can ask for it to be deleted at any time.</p> },
        { h: '5. Sharing data', body: <p>We do not sell or share your personal data with third parties. We may share anonymised data for statistical purposes only.</p> },
        { h: '6. Your rights', body: list(['Access your stored data', 'Change or correct your data', 'Ask for your account and all your data to be deleted', 'Opt out of marketing notifications']) },
        { h: '7. Customer portal and order tracking', body: <p>When a tracking link or a customer portal is shared, only the order’s information is shown (title, status, price), without revealing other sensitive data. Tracking links work with unique codes and do not require signing in.</p> },
        { h: '8. Contact', body: <p>For questions about privacy, contact us on {telegram('Telegram')} or by email: {mail}</p> },
      ],
      links: [['Warraq', '/warraq/site/'], ['Terms of use', '/warraq/site/terms/'], ['Support', '/warraq/site/support/']],
    },
  }} />;
}
