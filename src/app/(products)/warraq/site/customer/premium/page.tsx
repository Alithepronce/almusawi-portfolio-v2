import { meta } from '@/lib/meta';
import { Checkout } from '@/components/products/warraq/Checkout';

export const metadata = meta('/warraq/site/customer/premium/', 'الورّاق بريميوم', 'اشتراك الزبون: أولوية بالطباعة ونقاط أكثر على كل طلب.');

export default function Page() {
  return <Checkout page="premium" />;
}
