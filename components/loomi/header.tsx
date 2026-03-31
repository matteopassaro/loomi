"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone, MapPin, Instagram } from "lucide-react"

const navItems = [
    { href: "#storia", label: "La Storia" },
    { href: "#galleria", label: "Galleria" },
    { href: "#menu", label: "Menu" },
    { href: "#prenota", label: "Prenota" },
]

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }
        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [isMobileMenuOpen])

    const handleNavClick = useCallback((e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault()
        setIsMobileMenuOpen(false)

        // Small delay to allow menu to close before scrolling
        setTimeout(() => {
            const element = document.querySelector(href)
            if (element) {
                const headerOffset = 80
                const elementPosition = element.getBoundingClientRect().top
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                })
            }
        }, 100)
    }, [])

    return (
        <>
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/95 backdrop-blur-md py-3 shadow-lg shadow-black/10" : "bg-transparent py-4 md:py-6"
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between">
                    {/* Logo */}
                    <a
                        href="#"
                        onClick={(e) => {
                            e.preventDefault()
                            window.scrollTo({ top: 0, behavior: "smooth" })
                        }}
                        className="font-serif text-xl md:text-3xl font-bold text-foreground"
                    >
                        Loomì
                    </a>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-8">
                        {navItems.map((item) => (
                            <a
                                key={item.href}
                                href={item.href}
                                onClick={(e) => handleNavClick(e, item.href)}
                                className="font-sans text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
                            >
                                {item.label}
                            </a>
                        ))}
                        <a
                            href="tel:+393207824153"
                            className="px-5 py-2.5 bg-primary text-primary-foreground font-sans text-xs tracking-[0.15em] uppercase hover:bg-primary/90 transition-colors"
                        >
                            Prenota
                        </a>
                    </nav>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="md:hidden text-foreground p-2 -mr-2 active:scale-95 transition-transform"
                        aria-label="Apri menu"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-50 bg-background"
                    >
                        <div className="flex flex-col h-full p-4 safe-area-inset">
                            <div className="flex items-center justify-between mb-8">
                                <span className="font-serif text-xl font-bold text-foreground">Loomì</span>
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="text-foreground p-2 -mr-2 active:scale-95 transition-transform"
                                    aria-label="Chiudi menu"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <nav className="flex flex-col gap-1 flex-1">
                                {navItems.map((item, index) => (
                                    <motion.a
                                        key={item.href}
                                        href={item.href}
                                        onClick={(e) => handleNavClick(e, item.href)}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.08 }}
                                        className="font-serif text-2xl text-foreground py-4 border-b border-border/30 active:text-accent transition-colors"
                                    >
                                        {item.label}
                                    </motion.a>
                                ))}
                            </nav>

                            {/* Quick Actions */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.4, delay: 0.3 }}
                                className="mt-auto space-y-3 pb-4"
                            >
                                <a
                                    href="tel:+393207824153"
                                    className="flex items-center justify-center gap-3 w-full py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.15em] uppercase active:scale-[0.98] transition-transform"
                                >
                                    <Phone className="w-4 h-4" />
                                    Chiama per Prenotare
                                </a>

                                <div className="flex gap-3">
                                    <a
                                        href="https://maps.google.com/?q=Via+Orfeo+Mazzitelli+106+Bari"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 py-3 border border-border text-muted-foreground font-sans text-xs tracking-[0.1em] uppercase active:bg-muted transition-colors"
                                    >
                                        <MapPin className="w-4 h-4" />
                                        Mappa
                                    </a>
                                    <a
                                        href="https://instagram.com/loomi_bari"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex-1 flex items-center justify-center gap-2 py-3 border border-border text-muted-foreground font-sans text-xs tracking-[0.1em] uppercase active:bg-muted transition-colors"
                                    >
                                        <Instagram className="w-4 h-4" />
                                        Instagram
                                    </a>
                                </div>

                                <p className="text-muted-foreground text-xs text-center tracking-[0.15em] uppercase pt-2">
                                    Musique & Plaisirs
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
