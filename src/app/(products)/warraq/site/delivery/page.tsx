import { meta } from '@/lib/meta';
import { Checkout } from '@/components/products/warraq/Checkout';

export const metadata = meta('/warraq/site/delivery/', 'تطبيق التوصيل | الورّاق', 'توصّل الكتب والمطبوعات للمناطق القريبة منك باشتراك ثابت وبدون عمولة.');

export default function Page() {
  return <Checkout page="delivery" />;
}
