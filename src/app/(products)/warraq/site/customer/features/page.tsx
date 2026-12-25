import { meta } from '@/lib/meta';
import { CustomerMore } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/site/customer/features/', 'شنو بتطبيق الزبون؟ | الورّاق', 'من ترفع الملف لحد ما يوصل بيدك: الخريطة، الطلب، المتابعة، والنقاط.');

export default function Page() {
  return <CustomerMore />;
}
