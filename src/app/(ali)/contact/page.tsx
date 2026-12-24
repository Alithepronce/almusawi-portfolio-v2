import { meta } from '@/lib/meta';
import { Contact } from '@/components/ali/pages';

export const metadata = meta('/contact/', 'راسل علي موفق', 'راسل علي موفق بالواتساب أو انستغرام عن مشروع، حلقة، أو تعاون.');

export default function Page() {
  return <Contact />;
}
