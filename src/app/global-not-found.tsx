import type { Metadata } from 'next';
import Layout from './(ali)/layout';
import { Missing } from '@/components/ali/pages';

export const metadata: Metadata = { title: 'الصفحة مو موجودة | علي موفق', robots: { index: false }, icons: { icon: '/home/icon.svg' } };

export default function NotFound() {
  return <Layout><Missing /></Layout>;
}
