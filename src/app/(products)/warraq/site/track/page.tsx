import { meta } from '@/lib/meta';
import { Track } from '@/components/products/warraq/Orders';

export const metadata = meta('/warraq/site/track/', 'تتبع طلبك | الورّاق', 'اكتب الرمز الموجود بوصل الطلب وشوف وين وصل.');

export default function Page() {
  return <Track />;
}
