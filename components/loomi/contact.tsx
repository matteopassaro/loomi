"use client"

import { motion } from "framer-motion"
import { Instagram, Phone, MapPin, Clock, MessageCircle } from "lucide-react"

export function Contact() {
    return (
        <section id="prenota" className="py-16 md:py-32 bg-card relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 opacity-5">
                <div
                    className="absolute inset-0 bg-repeat"
                    style={{
                        backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
                        backgroundSize: '24px 24px',
                    }}
                />
            </div>

            <div className="max-w-4xl mx-auto px-4 md:px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10 md:mb-16"
                >
                    <p className="text-accent text-xs md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">Contatti</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mb-4 md:mb-6">
                        Vieni a Trovarci
                    </h2>
                    <p className="font-sans text-muted-foreground text-sm md:text-lg max-w-xl mx-auto">
                        Oggi, quella luce è tornata. Non tra i boulevard di Parigi,
                        ma nel cuore di Bari.
                    </p>
                </motion.div>

                {/* Mobile: Stacked Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-10 md:mb-16">
                    {/* Address */}
                    <motion.a
                        href="https://maps.google.com/?q=Via+Orfeo+Mazzitelli+106+Bari+Italia"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-4 p-4 md:p-6 border border-border/50 bg-background/50 active:bg-muted transition-colors md:flex-col md:text-center"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 border border-accent flex items-center justify-center">
                            <MapPin className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                        </div>
                        <div className="md:mt-4">
                            <h3 className="font-serif text-base md:text-lg text-foreground mb-1">Indirizzo</h3>
                            <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                                Via Orfeo Mazzitelli, 106<br />
                                Bari, Italia
                            </p>
                        </div>
                    </motion.a>

                    {/* Phone */}
                    <motion.a
                        href="tel:+393207824153"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex items-center gap-4 p-4 md:p-6 border border-border/50 bg-background/50 active:bg-muted transition-colors md:flex-col md:text-center"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 border border-accent flex items-center justify-center">
                            <Phone className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                        </div>
                        <div className="md:mt-4">
                            <h3 className="font-serif text-base md:text-lg text-foreground mb-1">Prenotazioni</h3>
                            <p className="font-sans text-muted-foreground text-sm">
                                +39 320 782 4153
                            </p>
                        </div>
                    </motion.a>

                    {/* Hours */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex items-center gap-4 p-4 md:p-6 border border-border/50 bg-background/50 md:flex-col md:text-center"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 border border-accent flex items-center justify-center">
                            <Clock className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                        </div>
                        <div className="md:mt-4">
                            <h3 className="font-serif text-base md:text-lg text-foreground mb-1">Orari</h3>
                            <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                                Mar - Dom<br />
                                18:00 - 02:00
                            </p>
                        </div>
                    </motion.div>

                    {/* Instagram */}
                    <motion.a
                        href="https://instagram.com/loomi_bari"
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="flex items-center gap-4 p-4 md:p-6 border border-border/50 bg-background/50 active:bg-muted transition-colors md:flex-col md:text-center"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 flex-shrink-0 border border-accent flex items-center justify-center">
                            <Instagram className="w-5 h-5 md:w-6 md:h-6 text-accent" />
                        </div>
                        <div className="md:mt-4">
                            <h3 className="font-serif text-base md:text-lg text-foreground mb-1">Seguici</h3>
                            <p className="font-sans text-muted-foreground text-sm">
                                @loomi_bari
                            </p>
                        </div>
                    </motion.a>
                </div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                    <a
                        href="tel:+393207824153"
                        className="flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-sans text-sm tracking-[0.15em] uppercase active:scale-[0.98] transition-transform"
                    >
                        <Phone className="w-4 h-4" />
                        Chiama Ora
                    </a>
                    <a
                        href="https://wa.me/393207824153?text=Ciao!%20Vorrei%20prenotare%20un%20tavolo%20da%20Loom%C3%AC."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2 px-8 py-4 border border-accent text-accent font-sans text-sm tracking-[0.15em] uppercase hover:bg-accent hover:text-accent-foreground active:scale-[0.98] transition-all"
                    >
                        <MessageCircle className="w-4 h-4" />
                        WhatsApp
                    </a>
                </motion.div>
            </div>
        </section>
    )
}
