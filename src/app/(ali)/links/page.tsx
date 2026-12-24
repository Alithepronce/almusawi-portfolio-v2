import { meta } from '@/lib/meta';
import { Links } from '@/components/ali/pages';

export const metadata = meta('/links/', 'كل روابط علي موفق', 'حسابات علي موفق، وحلقاته، وبرامج زمام بمكان واحد.');

export default function Page() {
  return <Links />;
}
