import { meta } from '@/lib/meta';
import { Episodes } from '@/components/ali/pages';

export const metadata = meta('/episodes/', 'شنو جوه النموذج؟ | حلقات علي موفق', 'حلقات قصيرة بالعراقي عن الذكاء الاصطناعي، وياها شرح كل حلقة ومصدرها.');

export default function Page() {
  return <Episodes />;
}
