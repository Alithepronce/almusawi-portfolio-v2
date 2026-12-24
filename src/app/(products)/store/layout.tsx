import { meta } from '@/lib/meta';

export const metadata = meta('/store/', 'زمام ستور | Zmam Store', 'تطبيقات لآيفونك بدون جلبريك. افتح حساب، اربط جهازك، اختار باقة، وثبّت المتجر.');

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return children;
}
