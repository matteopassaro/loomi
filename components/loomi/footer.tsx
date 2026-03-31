"use client"

import { motion } from "framer-motion"
import { Instagram, Phone, MapPin } from "lucide-react"

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="py-12 md:py-16 bg-background border-t border-border">
            <div className="max-w-7xl mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 md:col-span-1">
                        <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-1 md:mb-2">Loomì</h3>
                        <p className="text-accent text-xs md:text-sm tracking-[0.2em] uppercase mb-3 md:mb-4">Musique & Plaisirs</p>
                        <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                            La luce nella notte, nel cuore di Bari.
                        </p>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-serif text-base md:text-lg text-foreground mb-3 md:mb-4">Contatti</h4>
                        <div className="space-y-2 font-sans text-muted-foreground text-sm">
                            <a
                                href="https://maps.google.com/?q=Via+Orfeo+Mazzitelli+106+Bari"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-start gap-2 hover:text-accent transition-colors"
                            >
                                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                <span>Via Orfeo Mazzitelli, 106<br />Bari, Italia</span>
                            </a>
                            <a href="tel:+393207824153" className="flex items-center gap-2 hover:text-accent transition-colors">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                +39 320 782 4153
                            </a>
                        </div>
                    </div>

                    {/* Hours */}
                    <div>
                        <h4 className="font-serif text-base md:text-lg text-foreground mb-3 md:mb-4">Orari</h4>
                        <div className="space-y-1 font-sans text-muted-foreground text-sm">
                            <p>Martedì - Domenica</p>
                            <p className="text-foreground">18:00 - 02:00</p>
                            <p className="text-muted-foreground/70 mt-2">Lunedì chiuso</p>
                        </div>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="font-serif text-base md:text-lg text-foreground mb-3 md:mb-4">Seguici</h4>
                        <a
                            href="https://instagram.com/loomi_bari"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-accent transition-colors"
                        >
                            <Instagram className="w-5 h-5" />
                            <span className="font-sans text-sm">@loomi_bari</span>
                        </a>
                    </div>
                </div>

                {/* Bottom */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="pt-8 border-t border-border/50 space-y-4 md:space-y-0 md:flex md:justify-between md:items-center"
                >
                    <p className="font-sans text-muted-foreground text-xs text-center md:text-left">
                        © {currentYear} Loomì - Lotus s.r.l. Tutti i diritti riservati.
                    </p>
                    <p className="font-sans text-muted-foreground text-xs text-center md:text-right">
                        Legale rappresentante: CILLI Diego Antonio
                    </p>
                </motion.div>

                {/* Allergen Notice */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="mt-6 md:mt-8 pt-6 md:pt-8 border-t border-border/30"
                >
                    <p className="font-sans text-muted-foreground/70 text-xs leading-relaxed text-center md:text-left">
                        Si avvisano i gentili clienti che negli alimenti e nelle bevande preparati e/o commercializzati
                        in questo esercizio, possono essere contenuti ingredienti o coadiuvanti considerati ALLERGENI.
                        Per informazioni dettagliate, rivolgersi al personale.
                    </p>
                </motion.div>
            </div>
        </footer>
    )
}
