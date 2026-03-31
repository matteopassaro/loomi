"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Cookie, X } from "lucide-react"

export function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        // Check if user has already made a choice
        const consent = localStorage.getItem("loomi-cookie-consent")
        if (!consent) {
            // Show banner after a short delay
            const timer = setTimeout(() => setIsVisible(true), 2000)
            return () => clearTimeout(timer)
        }
    }, [])

    const acceptCookies = () => {
        localStorage.setItem("loomi-cookie-consent", "accepted")
        setIsVisible(false)
    }

    const declineCookies = () => {
        localStorage.setItem("loomi-cookie-consent", "declined")
        setIsVisible(false)
    }

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="fixed bottom-0 left-0 right-0 z-50 p-4 md:p-6"
                >
                    <div className="max-w-4xl mx-auto bg-card border border-border shadow-xl">
                        <div className="p-4 md:p-6">
                            <div className="flex items-start gap-4">
                                <div className="hidden sm:flex w-10 h-10 flex-shrink-0 items-center justify-center border border-accent">
                                    <Cookie className="w-5 h-5 text-accent" />
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-serif text-lg text-foreground mb-2">
                                        Utilizziamo i cookie
                                    </h3>
                                    <p className="font-sans text-muted-foreground text-sm leading-relaxed mb-4">
                                        Questo sito utilizza cookie tecnici e di terze parti per migliorare la tua esperienza.
                                        Continuando a navigare, accetti l&apos;utilizzo dei cookie.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                        <button
                                            onClick={acceptCookies}
                                            className="px-6 py-2.5 bg-primary text-primary-foreground font-sans text-sm tracking-[0.1em] uppercase active:scale-[0.98] transition-transform"
                                        >
                                            Accetta tutti
                                        </button>
                                        <button
                                            onClick={declineCookies}
                                            className="px-6 py-2.5 border border-border text-muted-foreground font-sans text-sm tracking-[0.1em] uppercase hover:text-foreground active:scale-[0.98] transition-all"
                                        >
                                            Solo necessari
                                        </button>
                                    </div>
                                </div>
                                <button
                                    onClick={declineCookies}
                                    className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                                    aria-label="Chiudi"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
