import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource-variable/dm-sans';
import '@/styles/base.css';
import '@/styles/header-footer.css';
import '@/styles/home.css';
import '@/styles/exhibitions.css';
import '@/styles/bar.css';
import '@/styles/music.css';
import '@/styles/membership.css';
import '@/styles/find-us.css';
import type { Metadata } from 'next';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { details } from '@/lib/content';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.the-visit.com'),
  title: { default: 'Visit, a gallery in Newburgh, NY', template: '%s | Visit' },
  description: details.intro,
  openGraph: { siteName: 'Visit', images: ['/photos/snack.jpg'] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
