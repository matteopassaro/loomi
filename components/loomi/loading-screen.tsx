"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        // Ensure minimum loading time for brand impression
        const minLoadTime = setTimeout(() => {
            setIsLoading(false)
        }, 1500)

        // Also listen for page load
        const handleLoad = () => {
            setTimeout(() => setIsLoading(false), 800)
        }

        if (document.readyState === "complete") {
            setTimeout(() => setIsLoading(false), 800)
        } else {
            window.addEventListener("load", handleLoad)
        }

        return () => {
            clearTimeout(minLoadTime)
            window.removeEventListener("load", handleLoad)
        }
    }, [])

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeInOut" }}
                    className="fixed inset-0 z-[100] bg-background flex items-center justify-center"
                >
                    <div className="text-center">
                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-2"
                        >
                            Loomì
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="text-accent text-xs md:text-sm tracking-[0.3em] uppercase"
                        >
                            Musique & Plaisirs
                        </motion.p>

                        {/* Loading indicator */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 1.2, ease: "easeInOut" }}
                            className="mt-8 w-32 h-px bg-accent mx-auto origin-left"
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
