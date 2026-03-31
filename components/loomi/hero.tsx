"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Hero() {
    return (
        <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src="/image2.jpg"
                    alt="Loomì - Atmosfera elegante"
                    fill
                    priority
                    className="object-cover object-center"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/50 to-background" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 md:px-6 max-w-4xl mx-auto pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <h1 className="font-serif text-5xl sm:text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight text-foreground mb-3 md:mb-4">
                        Loomì
                    </h1>
                    <p className="text-accent text-sm sm:text-base md:text-xl tracking-[0.25em] md:tracking-[0.3em] uppercase mb-6 md:mb-8">
                        Musique & Plaisirs
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <p className="font-sans text-muted-foreground text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-8 md:mb-12 italic px-2">
                        {"\"Chi la trovava, non la dimenticava più.\""}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4"
                >
                    <a
                        href="#menu"
                        onClick={(e) => {
                            e.preventDefault()
                            document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth", block: "start" })
                        }}
                        className="px-6 sm:px-8 py-3.5 sm:py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.2em] uppercase hover:bg-primary/90 active:scale-[0.98] transition-all"
                    >
                        Scopri il Menu
                    </a>
                    <a
                        href="tel:+393207824153"
                        className="px-6 sm:px-8 py-3.5 sm:py-4 border border-accent text-accent font-sans text-sm tracking-[0.2em] uppercase hover:bg-accent hover:text-accent-foreground active:scale-[0.98] transition-all"
                    >
                        Prenota Ora
                    </a>
                </motion.div>

                {/* Opening Hours Badge */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.2 }}
                    className="mt-10 md:mt-16"
                >
                    <div className="inline-flex flex-col items-center px-6 py-3 border border-border/50 bg-background/30 backdrop-blur-sm">
                        <span className="text-accent text-xs tracking-[0.2em] uppercase mb-1">Aperti</span>
                        <span className="text-foreground/90 text-sm">Mar - Dom | 18:00 - 02:00</span>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator - Hidden on mobile for cleaner look */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.5 }}
                className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 hidden sm:block"
            >
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    className="w-5 h-8 md:w-6 md:h-10 border border-accent/50 rounded-full flex items-start justify-center p-1.5 md:p-2"
                >
                    <div className="w-0.5 md:w-1 h-1.5 md:h-2 bg-accent rounded-full" />
                </motion.div>
            </motion.div>
        </section>
    )
}
