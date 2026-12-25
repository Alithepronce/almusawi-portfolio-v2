import { meta } from '@/lib/meta';
import { WarraqHome } from '@/components/products/warraq/pages';

export const metadata = meta('/warraq/', 'الورّاق | علي موفق', 'الورّاق ينظم طلبات المطبعة ومخزونها وفواتيرها، والزبون يطلب ويتابع من موبايله.');

export default function Page() {
  return <WarraqHome />;
}
