"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Phone, X, MessageCircle, MapPin } from "lucide-react"

export function FloatingCTA() {
    const [isVisible, setIsVisible] = useState(false)
    const [isExpanded, setIsExpanded] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            // Show FAB after scrolling past hero section
            setIsVisible(window.scrollY > window.innerHeight * 0.5)
        }

        window.addEventListener("scroll", handleScroll, { passive: true })
        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    // Close expanded menu when clicking outside
    useEffect(() => {
        if (isExpanded) {
            const handleClick = () => setIsExpanded(false)
            document.addEventListener("click", handleClick)
            return () => document.removeEventListener("click", handleClick)
        }
    }, [isExpanded])

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-6 right-4 z-40 md:hidden"
                >
                    {/* Expanded Options */}
                    <AnimatePresence>
                        {isExpanded && (
                            <motion.div
                                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                                transition={{ duration: 0.2 }}
                                className="absolute bottom-16 right-0 flex flex-col gap-3 mb-2"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <a
                                    href="tel:+393207824153"
                                    className="flex items-center gap-3 px-4 py-3 bg-primary text-primary-foreground shadow-lg active:scale-95 transition-transform"
                                >
                                    <Phone className="w-5 h-5" />
                                    <span className="font-sans text-sm whitespace-nowrap">Chiama</span>
                                </a>
                                <a
                                    href="https://wa.me/393207824153?text=Ciao!%20Vorrei%20prenotare%20un%20tavolo%20da%20Loom%C3%AC."
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 bg-[#25D366] text-foreground shadow-lg active:scale-95 transition-transform"
                                >
                                    <MessageCircle className="w-5 h-5" />
                                    <span className="font-sans text-sm whitespace-nowrap">WhatsApp</span>
                                </a>
                                <a
                                    href="https://maps.google.com/?q=Via+Orfeo+Mazzitelli+106+Bari"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-4 py-3 bg-card text-foreground border border-border shadow-lg active:scale-95 transition-transform"
                                >
                                    <MapPin className="w-5 h-5" />
                                    <span className="font-sans text-sm whitespace-nowrap">Indicazioni</span>
                                </a>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Main FAB Button */}
                    <button
                        onClick={(e) => {
                            e.stopPropagation()
                            setIsExpanded(!isExpanded)
                        }}
                        className={`w-14 h-14 flex items-center justify-center shadow-lg active:scale-95 transition-all ${isExpanded
                                ? "bg-muted text-foreground"
                                : "bg-primary text-primary-foreground"
                            }`}
                        aria-label={isExpanded ? "Chiudi opzioni" : "Prenota ora"}
                    >
                        {isExpanded ? (
                            <X className="w-6 h-6" />
                        ) : (
                            <Phone className="w-6 h-6" />
                        )}
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
