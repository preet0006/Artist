import { Montserrat, PT_Serif, Prata } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['100','200','300','400','500','600','700','800','900'],
  style: ['normal', 'italic'],
  variable: '--font-montserrat',
});
const ptSerif = PT_Serif({
  subsets: ['latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-pt-serif',
});
const prata = Prata({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-prata',
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${ptSerif.variable} ${prata.variable}`}>
      <body>{children}</body>
    </html>
  );
}