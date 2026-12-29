import type { Metadata } from 'next';
import { Archivo } from 'next/font/google';
import '@/app/globals.css';
import Providers from '@/components/Providers';
import Shell from '@/components/Shell';
import Nav from '@/components/Nav';
import Folio from '@/components/Folio';
import Analytics from '@/components/Analytics';
import { content } from '@/lib/content';
import type { Locale } from '@/lib/i18n';

const archivo = Archivo({
  subsets: ['latin'],
  variable: '--font-archivo',
  display: 'swap',
});

export const baseMetadata = (locale: Locale): Metadata => ({
  title: { default: 'Diana Vitória de Araújo — QA Analyst & Designer', template: '%s — Diana Vitória de Araújo' },
  description: content[locale].meta.description,
  authors: [{ name: 'Diana Vitória de Araújo' }],
  metadataBase: new URL('https://d-vitoria.github.io'),
  openGraph: {
    type: 'website',
    siteName: 'Diana Vitória de Araújo',
  },
  twitter: { card: 'summary_large_image' },
});

/** Estrutura comum às páginas em português e em inglês; o idioma sai certo já no HTML. */
export default function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return (
    <html lang={content[locale].htmlLang} className={archivo.variable} suppressHydrationWarning>
      <body>
        <Providers>
          <Shell>
            <a href="#main" className="skip-link">Ir para conteúdo principal / Skip to main content</a>
            <Nav />
            <main id="main" className="stage">{children}</main>
            <Folio />
          </Shell>
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
