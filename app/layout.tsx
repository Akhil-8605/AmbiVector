import type { Metadata, Viewport } from 'next'
import { Syne, Geist_Mono } from 'next/font/google'
import './globals.css'
import SmoothScrollProvider from '@/components/smooth-scroll-provider'
import Logo from "../Assets/Logo.png"

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://ambivector.vercel.app'),
  icons: {
    icon: '../Assets/Logo.png',
    shortcut: '../Assets/Logo.png',
    apple: '../Assets/Logo.png',
  },
  title: {
    default: 'AmbiVector | Digital Agency in Solapur — Web Development, SEO & Marketing',
    template: '%s | AmbiVector Digital Agency',
  },
  description:
    'AmbiVector is a premium digital agency in Solapur offering cutting-edge website development, web & mobile apps, SEO, Google Ads, social media marketing, and brand identity. We build digital experiences that grow businesses.',
  keywords: [
    'website builder in Solapur',
    'digital agency Solapur',
    'digital services in Solapur',
    'SEO services Solapur',
    'Google Ads agency Solapur',
    'web development Solapur',
    'digital marketing agency Maharashtra',
    'mobile app development Solapur',
    'branding agency Solapur',
    'social media marketing Solapur',
    'AmbiVector',
    'best digital agency Solapur',
  ],
  authors: [{ name: 'AmbiVector', url: 'https://ambivector.vercel.app' }],
  creator: 'AmbiVector',
  publisher: 'AmbiVector',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://ambivector.vercel.app',
    siteName: 'AmbiVector Digital Agency',
    title: 'AmbiVector | Premium Digital Agency in Solapur',
    description:
      'Transform your digital presence with AmbiVector — websites, apps, SEO & marketing in Solapur.',
    images: [{ url: '../Assets/Logo.png', width: 1200, height: 630, alt: 'AmbiVector Digital Agency' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AmbiVector | Digital Agency in Solapur',
    description: 'Premium digital solutions for modern businesses in Solapur & beyond.',
    images: ['../Assets/Logo.png'],
  },
  alternates: {
    canonical: 'https://ambivector.vercel.app',
  },
  verification: {
    google: 'add-your-google-verification-code',
  },
  category: 'technology',
}

export const viewport: Viewport = {
  themeColor: '#a855f7',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${geistMono.variable} bg-background`}>
      <head>
        {/* Local Business Structured Data */}
        <meta name="google-adsense-account" content="ca-pub-7550523212192939"></meta>
        <meta name="google-site-verification" content="0zP-nbZkWrAzLY-2Xt1dNndG_U504EKf0ccfl2ZRMrM" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'LocalBusiness',
              name: 'AmbiVector Digital Agency',
              url: 'https://ambivector.vercel.app',
              description:
                'Premium digital agency in Solapur offering web development, SEO, digital marketing and branding.',
              address: {
                '@type': 'PostalAddress',
                addressLocality: 'Solapur',
                addressRegion: 'Maharashtra',
                addressCountry: 'IN',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 17.6868,
                longitude: 75.9064,
              },
              telephone: '+91-8605050804',
              priceRange: '$$',
              sameAs: [
                'https://www.instagram.com/itz__your__akil',
                'https://www.linkedin.com/in/akhil-8605-adam',
              ],
              serviceArea: {
                '@type': 'GeoCircle',
                geoMidpoint: { '@type': 'GeoCoordinates', latitude: 17.6868, longitude: 75.9064 },
                geoRadius: '100000',
              },
            }),
          }}
        />
      </head>
      <body className="font-sans antialiased overflow-x-hidden">
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  )
}
