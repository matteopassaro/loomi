"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function Story() {
    return (
        <section id="storia" className="py-16 md:py-32 bg-background">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10 md:mb-16"
                >
                    <p className="text-accent text-xs md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">La Nostra Storia</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-foreground">
                        Parigi, 1936
                    </h2>
                </motion.div>

                {/* Story Content */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center mb-16 md:mb-24">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src="/image5.jpg"
                                alt="Loomì atmosphere"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4 md:space-y-6"
                    >
                        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed">
                            Una nebbia densa avvolgeva il Boulevard Saint-Germain, la pioggia cadeva lenta
                            riflettendo le luci tremolanti dei lampioni e il fumo dei caffè.
                        </p>
                        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed">
                            Tra i vicoli freddi e misteriosi compariva una porta senza insegna.
                            Solo una piccola luce, come una lucciola nella notte.
                        </p>
                        <p className="font-sans text-foreground text-lg md:text-xl leading-relaxed italic">
                            {"\"Chi la trovava, non la dimenticava più.\""}
                        </p>
                        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed">
                            Dietro quella porta si nascondeva Loomì — non un locale, ma un mondo segreto.
                            Si diceva che fosse stato aperto da una donna misteriosa, fuggita da un atelier
                            di Montmartre dopo un incendio di cui nessuno parlava apertamente.
                        </p>
                    </motion.div>
                </div>

                {/* Mademoiselle Section */}
                <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-4 md:space-y-6 order-2 md:order-2"
                    >
                        <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground">
                            Mademoiselle Loomì
                        </h3>
                        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed">
                            Era una pittrice, o forse una spia, o forse una musa che aveva deciso di ribellarsi
                            al suo artista. Nessuno sapeva davvero chi fosse, ma tutti ricordavano i suoi occhi:
                            due fiamme dietro un sorriso gentile.
                        </p>
                        <p className="font-sans text-muted-foreground text-base md:text-lg leading-relaxed">
                            Si racconta che mescolasse i suoi cocktail come se dipingesse: un tocco d&apos;amaro,
                            una sfumatura di luce, una goccia di desiderio. Ogni bicchiere era un quadro,
                            ogni cena uno spettacolo di vita e malinconia.
                        </p>
                        <p className="font-sans text-foreground text-lg md:text-xl leading-relaxed italic">
                            Dentro, il tempo si fermava.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="order-1 md:order-1"
                    >
                        <div className="relative aspect-[4/5] overflow-hidden">
                            <Image
                                src="/image8.jpg"
                                alt="Mademoiselle Loomì"
                                fill
                                className="object-cover"
                                sizes="(max-width: 768px) 100vw, 50vw"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                        </div>
                    </motion.div>
                </div>

                {/* Quote */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mt-16 md:mt-24 max-w-3xl mx-auto"
                >
                    <blockquote className="font-serif text-xl sm:text-2xl md:text-3xl text-foreground italic leading-relaxed">
                        {"\"Loomì – lumière dans la nuit.\""}
                    </blockquote>
                    <p className="text-accent mt-3 md:mt-4 tracking-[0.2em] uppercase text-xs md:text-sm">
                        La luce nella notte
                    </p>
                </motion.div>
            </div>
        </section>
    )
}
