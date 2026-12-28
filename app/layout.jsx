import './globals.css';
import SiteShell from '@/components/layout/SiteShell';

export const metadata = {
  title: 'Pixels & Pedals — Creative Digital Studio',
  description: 'A creative digital studio for the web, built around curiosity and exploration.',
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
