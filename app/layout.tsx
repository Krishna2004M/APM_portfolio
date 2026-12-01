import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import type { ReactNode } from 'react'
import { Geist, Geist_Mono, Newsreader } from 'next/font/google'
import './globals.css'
import { DockNav } from '@/components/site/dock-nav'
import { SiteSparks } from '@/components/site/site-sparks'
import { SiteCursor } from '@/components/site/site-cursor'
import { SiteFooter } from '@/components/site/site-footer'
import { ThemeProvider } from '@/components/theme-provider'
import { SmoothScroll } from '@/components/smooth-scroll'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const newsreader = Newsreader({
  variable: '--font-newsreader',
  subsets: ['latin'],
  style: ['italic'],
})

const siteUrl = 'https://krishna-apm-portfolio-olive.vercel.app'
const title = 'M Krishna — Associate Product Manager'
const description =
  'Product portfolio of M Krishna: product operations at Airlearn (Unacademy Group), Emoline live on Google Play, Clearance for AI-agent builders, AI safety and research.'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: '%s — M Krishna' },
  description,
  openGraph: { title, description, url: siteUrl, siteName: 'M Krishna', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f5f1' },
    { media: '(prefers-color-scheme: dark)', color: '#0e0f11' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable}`}
    >
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (() => {
                try {
                  const theme = localStorage.getItem('theme') || 'light';
                  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  const resolved = theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme;
                  document.documentElement.classList.toggle('dark', resolved === 'dark');
                  document.documentElement.style.colorScheme = resolved;
                } catch (_) {}
              })();
            `,
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-foreground"
        >
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Person',
              name: 'M Krishna',
              jobTitle: 'Associate Product Manager',
              url: siteUrl,
              image: `${siteUrl}/opengraph-image`,
              email: 'mailto:krishbabu2004@gmail.com',
              address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
              worksFor: { '@type': 'Organization', name: 'Airlearn (Unacademy Group)' },
              alumniOf: { '@type': 'CollegeOrUniversity', name: 'Lovely Professional University' },
              sameAs: [
                'https://linkedin.com/in/m-krishna-krishna',
                'https://github.com/Krishna2004M',
              ],
            }),
          }}
        />
        <ThemeProvider>
          <SmoothScroll />
          <SiteCursor />
          <DockNav />
          <div id="main-content" tabIndex={-1} className="outline-none">
            <SiteSparks>{children}</SiteSparks>
          </div>
          <SiteFooter />
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
