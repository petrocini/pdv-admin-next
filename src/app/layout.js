import { Rubik, Pacifico } from 'next/font/google';
import './globals.css';
import Shell from '@/features/navigation/Shell';

const rubik = Rubik({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-rubik',
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-pacifico',
});

export const metadata = {
  title: 'PDV Admin',
  description: 'Seu sistema de PDV e Admin',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-br" className={`${rubik.variable} ${pacifico.variable}`}>
      <body>
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}