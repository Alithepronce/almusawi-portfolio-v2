import { meta } from '@/lib/meta';
import { Checkout } from '@/components/products/warraq/Checkout';

export const metadata = meta('/warraq/site/pricing/', 'أسعار الورّاق', 'باقات الورّاق للمكتبات والزباين.');

export default function Page() {
  return <Checkout page="pricing" />;
}
