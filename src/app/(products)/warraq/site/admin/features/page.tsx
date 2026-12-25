import { meta } from '@/lib/meta';
import { AdminMore } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/site/admin/features/', 'شنو بتطبيق المكتبة؟ | الورّاق', 'تفاصيل تطبيق المكتبة: الطلبات، الموظفين، المعدات، الفواتير، والتقارير.');

export default function Page() {
  return <AdminMore />;
}
