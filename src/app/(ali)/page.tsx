import { meta } from '@/lib/meta';
import Home from '@/components/ali/Home';

export const metadata = meta('/', 'علي موفق | أبني زمام وأشرح الذكاء الاصطناعي من جوّه', 'علي موفق من بابل، مؤسس مشروع زمام وصاحب سلسلة «شنو جوه النموذج؟» الي تشرح الذكاء الاصطناعي بالعراقي.');

export default function Page() {
  return <Home />;
}
