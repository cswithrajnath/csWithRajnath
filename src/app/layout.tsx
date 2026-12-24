import type { Metadata, Viewport } from 'next'
import { Caveat, JetBrains_Mono, Poppins } from 'next/font/google'
import BookmarkScrollbar from '@/components/BookmarkScrollbar'
import DebugCursor from '@/components/DebugCursor'
import NotebookPattern from '@/components/NotebookPattern'
import SiteFooter from '@/components/SiteFooter'
import SiteHeader from '@/components/SiteHeader'
import {
  AUTHOR_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  THEME_STORAGE_KEY,
  YOUTUBE_URL,
} from '@/lib/site'
import './globals.css'

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-poppins',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
})

const caveat = Caveat({
  subsets: ['latin'],
  weight: '700',
  variable: '--font-caveat',
  display: 'swap',
})

const themeInitScript = `(function () {
  let theme = "light";
  try {
    if (localStorage.getItem("${THEME_STORAGE_KEY}") === "dark") theme = "dark";
  } catch {}
  document.documentElement.dataset.theme = theme;
})();`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | Computer Science by ${AUTHOR_NAME}`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: AUTHOR_NAME, url: YOUTUBE_URL }],
  creator: AUTHOR_NAME,
  publisher: SITE_NAME,
  keywords: [
    'CSwithRajnath',
    'Rajnath Prasad',
    'Computer Science',
    'CBSE Class 11 Computer Science',
    'CBSE Class 12 Computer Science',
    'Python',
    'SQL',
    'Computer Networks',
    'Break That Loop',
  ],
  icons: {
    icon: [
      {
        url: '/favicon.svg?v=cwr106',
        type: 'image/svg+xml',
        sizes: 'any',
      },
      {
        url: '/favicon.ico?v=cwr106',
        sizes: '16x16 32x32 48x48 64x64 128x128 256x256',
      },
      {
        url: '/icon-192.png?v=cwr106',
        type: 'image/png',
        sizes: '192x192',
      },
    ],
    shortcut: [{ url: '/favicon.ico?v=cwr106' }],
    apple: [{ url: '/apple-touch-icon.png?v=cwr106', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: `${SITE_NAME} | Computer Science by ${AUTHOR_NAME}`,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} | Computer Science by ${AUTHOR_NAME}`,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FFFAEE' },
    { media: '(prefers-color-scheme: dark)', color: '#12151F' },
  ],
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${poppins.variable} ${jetbrainsMono.variable} ${caveat.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-page font-sans text-primary">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-contrast"
        >
          Skip to main content
        </a>
        <DebugCursor />
        <BookmarkScrollbar />
        <NotebookPattern />
        <SiteHeader />
        <div className="relative z-10 flex flex-1 flex-col">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
