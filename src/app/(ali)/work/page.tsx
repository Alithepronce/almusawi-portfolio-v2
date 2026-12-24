import { meta } from '@/lib/meta';
import { Work } from '@/components/ali/pages';

export const metadata = meta('/work/', 'أعمال علي موفق | زمام وكيرنل و111 موقع وأداة', 'زمام و111 موقع وأداة، ومحرك كيرنل، وأبحاث ذكاء، وروبوت ينقل الأدوية.');

export default function Page() {
  return <Work />;
}
