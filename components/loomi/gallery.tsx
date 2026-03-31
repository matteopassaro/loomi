"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const images = [
    {
        src: "/image1.jpg",
        alt: "Piatto gourmet - Calamaro al nero di seppia",
    },
    {
        src: "/image3.jpg",
        alt: "Gamberi fritti con cocktail",
    },
    {
        src: "/image7.jpg",
        alt: "Autentica eccellenza - Formaggi",
    },
    {
        src: "/image6.jpg",
        alt: "Eleganza al bar",
    },
    {
        src: "/image4.jpg",
        alt: "New Menu - Cocktail",
    },
    {
        src: "/image5.jpg",
        alt: "Atmosfera Loomì con ospiti",
    },
]

export function Gallery() {
    return (
        <section id="galleria" className="py-16 md:py-32 bg-card">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10 md:mb-16"
                >
                    <p className="text-accent text-xs md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">Galleria</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-foreground">
                        Autentica Eccellenza
                    </h2>
                </motion.div>

                {/* Mobile: Horizontal Scroll Gallery */}
                <div className="md:hidden -mx-4">
                    <div
                        className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-4 pb-4"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {images.map((image, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5 }}
                                className="flex-shrink-0 snap-center first:pl-0 last:pr-4"
                            >
                                <div className="relative w-72 aspect-[4/5] overflow-hidden">
                                    <Image
                                        src={image.src}
                                        alt={image.alt}
                                        fill
                                        className="object-cover"
                                        sizes="288px"
                                    />
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    {/* Scroll hint */}
                    <p className="text-center text-muted-foreground/60 text-xs mt-2">
                        Scorri per vedere di più
                    </p>
                </div>

                {/* Desktop: Grid Gallery */}
                <div className="hidden md:grid grid-cols-3 gap-4">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`relative overflow-hidden group ${index === 0 ? "row-span-2" : ""
                                }`}
                        >
                            <div className={`relative ${index === 0 ? "aspect-[3/4] h-full" : "aspect-square"}`}>
                                <Image
                                    src={image.src}
                                    alt={image.alt}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
