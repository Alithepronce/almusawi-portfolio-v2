import { meta } from '@/lib/meta';

export const metadata = meta('/store/privacy/', 'سياسة الخصوصية | زمام ستور', 'شنو نجمع عن جهازك، وشلون نحميه.');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
