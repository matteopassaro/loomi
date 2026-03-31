import { Header } from "@/components/loomi/header"
import { Hero } from "@/components/loomi/hero"
import { Story } from "@/components/loomi/story"
import { Gallery } from "@/components/loomi/gallery"
import { Menu } from "@/components/loomi/menu"
import { Contact } from "@/components/loomi/contact"
import { Footer } from "@/components/loomi/footer"
import { FloatingCTA } from "@/components/loomi/floating-cta"
import { CookieConsent } from "@/components/loomi/cookie-consent"
import { BackToTop } from "@/components/loomi/back-to-top"
import { StructuredData } from "@/components/loomi/structured-data"
import { LoadingScreen } from "@/components/loomi/loading-screen"

export default function LoomiPage() {
    return (
        <>
            <LoadingScreen />
            <StructuredData />
            <Header />
            <main className="min-h-screen bg-background">
                <Hero />
                <Story />
                <Gallery />
                <Menu />
                <Contact />
            </main>
            <Footer />
            <FloatingCTA />
            <BackToTop />
            <CookieConsent />
        </>
    )
}
