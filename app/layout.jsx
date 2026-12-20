import './globals.css';

export const metadata = {
  title: 'Pixels & Pedals — Creative Digital Studio',
  description: 'A creative digital studio for the web, built around curiosity and exploration.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
