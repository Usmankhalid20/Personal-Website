import { Schibsted_Grotesk } from 'next/font/google';
import MotionProvider from '../src/app/providers/MotionProvider';
import Header from '../src/components/layout/Header';
import Footer from '../src/components/layout/Footer';
import './globals.css';

const schibsted = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: '--font-schibsted',
  display: 'swap',
});

const title = 'Usman Khalid — Full-stack developer';
const description =
  'Full-stack developer building web products, from 360° property tours to AI tools. React, Next.js, Node.js, Three.js.';

export const metadata = {
  title,
  description,
  openGraph: {
    title,
    description,
    type: 'website',
    images: ['/img/viewspace-360.webp'],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/img/viewspace-360.webp'],
  },
};

// Applies the saved (or system) theme before first paint, so there is no light flash.
const themeScript = `(() => {
  try {
    const saved = localStorage.getItem('darkMode');
    const dark = saved !== null ? saved === 'true' : matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch (e) {}
})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={schibsted.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <MotionProvider>
          <Header />
          {children}
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
