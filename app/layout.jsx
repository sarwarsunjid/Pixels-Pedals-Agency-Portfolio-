import './globals.css';
import SiteShell from '@/components/layout/SiteShell';

export const metadata = {
  title: {
    default: 'Pixels & Pedals — Creative Digital Studio',
    template: '%s | Pixels & Pedals',
  },
  description:
    'A creative digital studio building thoughtful websites, digital experiences, and web applications.',
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
