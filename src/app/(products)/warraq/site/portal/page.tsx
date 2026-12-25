import { meta } from '@/lib/meta';
import { Portal } from '@/components/products/warraq/Orders';

export const metadata = meta('/warraq/site/portal/', 'بوابة الزبون | الورّاق', 'كل طلباتك عند المكتبة وحالتها بمكان واحد.');

export default function Page() {
  return <Portal />;
}
