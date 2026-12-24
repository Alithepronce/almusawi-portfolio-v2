import type { Metadata } from 'next';

export function meta(path: string, title: string, description: string): Metadata {
  return {
    metadataBase: new URL('https://alimuwaffaq.my'), title, description, alternates: { canonical: path }, icons: { icon: '/home/icon.svg', apple: '/home/apple-icon.png' },
    openGraph: { title, description, url: path, type: 'website', locale: 'ar_IQ', images: [{ url: '/home/share.jpg', width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image' },
  };
}
