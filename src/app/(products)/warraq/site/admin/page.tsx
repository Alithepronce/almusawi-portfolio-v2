import { meta } from '@/lib/meta';
import { Admin } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/site/admin/', 'تطبيق المكتبة | الورّاق', 'طلبات مكتبتك ومخزونها ومصاريفها بتطبيق واحد.');

export default function Page() {
  return <Admin />;
}
