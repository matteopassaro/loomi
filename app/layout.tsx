import type { Metadata, Viewport } from 'next'
import { Playfair_Display, Cormorant_Garamond } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: '--font-playfair',
    display: 'swap',
})

const cormorant = Cormorant_Garamond({
    subsets: ["latin"],
    weight: ['300', '400', '500', '600', '700'],
    variable: '--font-cormorant',
    display: 'swap',
})

export const viewport: Viewport = {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    themeColor: '#1a0a0a',
}

export const metadata: Metadata = {
    title: 'Loomì - Musique & Plaisirs | Aperibar di Lusso a Bari',
    description: 'Loomì - Un aperibar di lusso nel cuore di Bari. Cocktail d\'autore, cucina raffinata e atmosfera unica ispirata alla Parigi degli anni \'30. Prenota ora!',
    keywords: ['aperibar Bari', 'cocktail bar Bari', 'aperitivo Bari', 'ristorante lusso Bari', 'Loomì', 'lounge bar', 'drink', 'cena romantica'],
    authors: [{ name: 'Loomì Bari' }],
    creator: 'Loomì - Lotus s.r.l.',
    publisher: 'Loomì Bari',
    formatDetection: {
        telephone: true,
        email: true,
        address: true,
    },
    openGraph: {
        title: 'Loomì - Musique & Plaisirs | Bari',
        description: 'Un aperibar di lusso nel cuore di Bari. Cocktail d\'autore e cucina raffinata.',
        locale: 'it_IT',
        type: 'website',
        siteName: 'Loomì Bari',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Loomì - Musique & Plaisirs | Bari',
        description: 'Un aperibar di lusso nel cuore di Bari. Cocktail d\'autore e cucina raffinata.',
    },
    robots: {
        index: true,
        follow: true,
    },
    alternates: {
        canonical: '/',
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="it">
            <body className={`${playfair.variable} ${cormorant.variable} font-serif antialiased`}>
                {children}
                <Analytics />
            </body>
        </html>
    )
}
