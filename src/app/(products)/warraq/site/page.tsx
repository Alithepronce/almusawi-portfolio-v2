import { meta } from '@/lib/meta';
import { Landing } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/site/', 'الورّاق | إدارة المطابع', 'تطبيق للمطابع والمكتبات: الطلبات والمخزون والزباين والتوصيل. نزّله للآيفون والأندرويد.');

export default function Page() {
  return <Landing />;
}
