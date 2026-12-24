import { meta } from '@/lib/meta';
import { Cv } from '@/components/ali/pages';

export const metadata = meta('/cv/', 'السيرة الذاتية | علي موفق', 'علي موفق: مؤسس زمام، وخريج فيزياء طبية من جامعة المستقبل.');

export default function Page() {
  return <Cv />;
}
