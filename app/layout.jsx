import './globals.css';
import Navbar from '@/components/layout/Navbar';

export const metadata = {
  title: 'Pixels & Pedals — Creative Digital Studio',
  description: 'A creative digital studio for the web, built around curiosity and exploration.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
