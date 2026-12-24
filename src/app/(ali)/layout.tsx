import type { ReactNode } from 'react';
import type { Viewport } from 'next';
import localFont from 'next/font/local';
import LangProvider from '@/components/providers/LangProvider';

const alanSans = localFont({ src: '../../fonts/AlanSans.woff2', weight: '300 900', variable: '--font-alan' });

export const viewport: Viewport = { themeColor: '#f4eee1' };

/** جذر صفحات علي. صفحات المنتجات إلها جذرها بـ(products)، فلا الخط ولا الألوان تعبر بيناتهن. */
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="ar" dir="rtl" suppressHydrationWarning className={alanSans.variable}><body><LangProvider>{children}</LangProvider></body></html>;
}
