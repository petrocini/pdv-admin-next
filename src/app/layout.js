import { Rubik, Pacifico } from 'next/font/google'; // 1. Importe as fontes
import './globals.css';

// 2. Configure as fontes
const rubik = Rubik({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-rubik', // 3. Define a variável CSS
});

const pacifico = Pacifico({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
  variable: '--font-pacifico', // 3. Define a variável CSS
});

export const metadata = {
  title: 'PDV Admin',
  description: 'Seu sistema de PDV e Admin',
};

export default function RootLayout({ children }) {
  return (
    // 4. Aplica as variáveis na tag <html>
    <html lang="pt-br" className={`${rubik.variable} ${pacifico.variable}`}>
      <body>{children}</body>
    </html>
  );
}