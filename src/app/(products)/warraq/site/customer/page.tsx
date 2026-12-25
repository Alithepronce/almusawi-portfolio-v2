import { meta } from '@/lib/meta';
import { Customer } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/site/customer/', 'تطبيق الزبون | الورّاق', 'اطلب الطباعة أو التصوير أو التجليد من مكتبة قريبة، وتابع طلبك من موبايلك.');

export default function Page() {
  return <Customer />;
}
