import { TandaBahasa } from '@/components/PilihBahasa';
import type { Metadata, Viewport } from 'next';
import { Barlow, Barlow_Condensed } from 'next/font/google';
import type { ReactNode } from 'react';
import { PengingatIstirahat } from '@/components/Istirahat';
import Lapisan from '@/components/Lapisan';
import Menu from '@/components/Menu';
import { GarisMuat, Pembuka } from '@/components/Pemuat';
import './globals.css';

const isi = Barlow({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-body' });
const judul = Barlow_Condensed({ subsets: ['latin'], weight: ['700'], variable: '--font-hd' });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3200'),
  title: { default: 'Angkat: panduan gerakan gym dalam 3D', template: '%s | Angkat' },
  description:
    'Lihat cara benar dan salah 680 gerakan gym dalam 3D, ikuti program siap pakai, dan catat bebanmu tiap latihan.',
  openGraph: { siteName: 'Angkat', locale: 'id_ID', type: 'website' },
  appleWebApp: { title: 'Angkat', statusBarStyle: 'black' },
};
export const viewport: Viewport = { themeColor: '#121418', viewportFit: 'cover' };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning className={`${isi.variable} ${judul.variable}`}>
      <body>
        <Pembuka />
        <GarisMuat />
        <TandaBahasa />
        <Menu />
        <main id="app">{children}</main>
        <Lapisan />
        <PengingatIstirahat />
      </body>
    </html>
  );
}
