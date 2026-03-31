"use client"

import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"

const menuCategories = [
    { id: "entree", name: "Entrée" },
    { id: "primi", name: "Primi" },
    { id: "secondi", name: "Secondi" },
    { id: "dolci", name: "Dolci" },
    { id: "cocktail", name: "Cocktail" },
    { id: "bevande", name: "Bevande" },
    { id: "vini", name: "Vini" },
]

const menuItems: Record<string, { name: string; description?: string; price: number | string }[]> = {
    entree: [
        { name: "Tris di Carpacci di Mare", description: "Tonno, pesce spada e ricciola con teriyaki leggero e ponzu agrumata", price: 15 },
        { name: "Salmone Sashimi Semi-Dry", description: "Alla barbabietola, maionese agrumata, cipolla agrodolce marinata e zeste di lime", price: 12 },
        { name: "Melanzana Arrostita", description: "Con salsa di pomodoro fresco, olio al basilico, sardine mediterranee e cipolla caramellata", price: 7 },
        { name: "Polpo CBT", description: "Adagiato su velouté fumé di patate, con funghi selvatici e lamelle ai sapori di tartufo nero", price: 14 },
        { name: "Cheesecake Salata", description: "Al pomodoro confit e crumble aromatico", price: 7 },
        { name: "Caciocavallo Pastellato", description: "In tempura leggera con riduzione agrodolce", price: 6 },
        { name: "Polpettine di Manzo Cacio e Pepe", description: "", price: 7 },
        { name: "Polpettine di Manzo Pistacchio", description: "", price: 8 },
        { name: "Selezione di Salumi e Formaggi", description: "Accompagnato da grissini artigianali", price: 20 },
        { name: "Apéritif", description: "6 petite portion a fantasia dello chef con consumazione alcolica o analcolica", price: 20 },
    ],
    primi: [
        { name: "Tagliolino all'Aragostella", description: "Tagliolino al basilico mantecato in vellutata di datterino giallo con aragostella scottata a vista", price: 23 },
        { name: "Pacchero al Gambero", description: "Pacchero su letto di vellutata aromatica, gambero argentino, crema di pistacchio di Bronte, polvere di olive nere e basilico fresco", price: 15 },
        { name: "Risotto al Profumo di Mare", description: "Risotto al profumo di mare, con selezione mediterranea e zeste di lime", price: 16 },
        { name: "Tagliolino", description: "Tagliolino al basilico con guanciale, gorgonzola dolce, fiori di zucca, lardo di Colonnata e polvere di olive nere", price: 14 },
        { name: "Tortellone Ripieno", description: "Tortellone ripieno di zucca, mantecato al burro, funghi porcini e lamelle di tartufo nero", price: 18 },
        { name: "Risotto su Fonduta di Caciocavallo", description: "Risotto su fonduta di caciocavallo di Cammarata e zafferano, salsa al vino rosso ridotto e chips di capocollo di Martina Franca", price: 16 },
    ],
    secondi: [
        { name: "Entrecôte", description: "Con fonduta delicata e glassa al cioccolato fondente", price: 20 },
        { name: "Filetto di Orata", description: "In crosta di pane di Altamura, crema di zucchine e fonduta di parmigiano", price: 14 },
        { name: "Frittura Mista di Mare", description: "Calamari e gamberi in pastella leggera", price: 18 },
        { name: "Calamaro Sporcato al Nero di Seppia", description: "Adagiato su melanzana arrostita con salsa di pomodoro e crostino dorato al basilico", price: 16 },
        { name: "Roll di Capocollo", description: "Farciti con mortadella IGP e caciocavallo su purée di patate e cipolla agrodolce", price: 12 },
        { name: "Rack di Maialino CBD", description: "Impanato al pistacchio e servito con parmentier di patate mantecata al burro e glassa al fondo bruno", price: 15 },
    ],
    dolci: [
        { name: "Tiramisù", description: "", price: 6 },
        { name: "Soufflé", description: "", price: 5 },
        { name: "Dolce dello Chef", description: "", price: 7 },
    ],
    cocktail: [
        { name: "Bruschetta", description: "Gin, sciroppo di pomodoro e basilico, salamoia olive, olio al basilico", price: 12 },
        { name: "Soleil", description: "Aperol, Pisco, lime, St Germain, bitter all'arancia", price: 12 },
        { name: "Secret", description: "Gin, Venturo, lime, zucchero, spuma di sale e erbe del mediterraneo", price: 12 },
        { name: "Guernica", description: "Gran Marnier, lime, zucchero, Martini bitter, orange, spuma di vino rosso", price: 12 },
        { name: "Monna Lisa", description: "Rum agricole, banana flambè, limone, zucchero, latte di cocco", price: 12 },
        { name: "Le Moulin Rouge", description: "Martini bitter, lime, sciroppo zucchero, soda pompelmo", price: 12 },
        { name: "Inferno Dantesco", description: "Campari al peperoncino, Mezcal, Vermouth bianco", price: 12 },
        { name: "Sorso Velato", description: "Rum vaniglia e caffè, Snake oil, limone, zucchero, menta, prosecco", price: 12 },
        { name: "Ultima Cena", description: "Saké, grappa barricata, lime, zucchero, tabasco, soda wasaby", price: 12 },
        { name: "L'Urlo", description: "Tequila Patron, lime, miele, soda mandarino e bergamotto", price: 12 },
        { name: "Belle Époque", description: "Liquore al chinotto, sciroppo d'acero, soda, spuma alla cola", price: 12 },
        { name: "Mademoiselle Loomì", description: "Pere fresche, rum scuro, limone, zucchero, anice stellato, bitter cacao, angostura", price: 12 },
        { name: "La Fiesta", description: "Cointreau, liquore alla nocciola, angostura, bitter orange, bitter cacao", price: 12 },
        { name: "Mex Express", description: "Tequila Patron XO caffè, caffè liquor, sciroppo d'agave", price: 12 },
        { name: "Drink Internazionali", description: "Tutti i classici a partire da", price: 10 },
    ],
    bevande: [
        { name: "Rubino", description: "Cordiale melograno e orzata, lime, soda", price: 8 },
        { name: "No-Jito", description: "Cordiale alla menta, Seedlip Garden 108, soda", price: 8 },
        { name: "Stella Artois", description: "cl.33 - 5,2%", price: 4 },
        { name: "Leffe Rouge", description: "cl.33 - 6,6%", price: 5 },
        { name: "Estrella Galicia", description: "cl.33 - 5,5%", price: 4 },
        { name: "Estrella Galicia 0,0%", description: "cl.33 - Analcolica", price: 6 },
        { name: "Soft Drink", description: "", price: 5 },
        { name: "Digestivi e Distillati", description: "A partire da", price: 5 },
    ],
    vini: [
        { name: "Valdobbiadene Prosecco Superiore DOCG", description: "Cantine Marsuret - 11,5% - Spumante da uve Glera, metodo Charmat", price: 30 },
        { name: "Pas Dosé", description: "Cantine D'Araprì - 12,5% - Metodo classico, 70% Bombino Bianco e 30% Pinot Nero", price: 45 },
        { name: "Brut Rosé", description: "Cantine D'Araprì - 13% - 50% Montepulciano e 50% Pinot Nero", price: 55 },
        { name: "Franciacorta DOCG Extra Brut", description: "Barone Pizzini Animante - 12% - Elegante, minerale, sapido", price: 55 },
        { name: "Franciacorta Rosé DOCG Extra Brut", description: "Barone Pizzini - 12% - Biologico, note di ribes e lamponi", price: 70 },
        { name: "Champagne Ruinart Brut", description: "12,5% - La più antica maison di Champagne, fondata nel 1729", price: 120 },
        { name: "Champagne Ruinart Rosé", description: "12,5% - 55% Pinot Noir e 45% Chardonnay", price: 150 },
        { name: "Ad Mira Chardonnay", description: "Cantine Ferri - Puglia IGP - 14%", price: 25 },
        { name: "Verdeca Valle d'Itria", description: "Puglia Pop - Puglia IGP - 12,5%", price: 30 },
        { name: "Bianco D'Alessano", description: "Cantine Maccone - Puglia IGP - 13,5%", price: 35 },
        { name: "Assina Rosato", description: "Cantina San Donaci - Puglia IGP - 13,5%", price: 25 },
        { name: "Tre Cuori Rosato", description: "Cantine Feudi Salentini - Puglia IGP - 13%", price: 28 },
        { name: "Negroamaro Rosato", description: "Puglia Pop - Puglia IGP - 12,5%", price: 30 },
        { name: "Cerasuolo d'Abruzzo DOP", description: "Tenuta Ulisse - 13%", price: 35 },
        { name: "Susumaniello Rosso", description: "F.lli Cardone - 13,5%", price: 25 },
        { name: "Roccamora Negroamaro IGT", description: "Schola Sarmenti - 13,5%", price: 28 },
        { name: "Fico Susumaniello", description: "Puglia Pop - 13,5%", price: 30 },
        { name: "Chicca Primitivo di Manduria", description: "Varvaglione - 15+4% DOCG", price: 30 },
        { name: "Chianti Classico DOCG", description: "Cantine Carpineto - 13%", price: 35 },
    ],
}

export function Menu() {
    const [activeCategory, setActiveCategory] = useState("entree")
    const scrollContainerRef = useRef<HTMLDivElement>(null)
    const [canScrollLeft, setCanScrollLeft] = useState(false)
    const [canScrollRight, setCanScrollRight] = useState(true)

    const checkScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
            setCanScrollLeft(scrollLeft > 0)
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
        }
    }

    useEffect(() => {
        checkScroll()
        const container = scrollContainerRef.current
        if (container) {
            container.addEventListener("scroll", checkScroll, { passive: true })
            return () => container.removeEventListener("scroll", checkScroll)
        }
    }, [])

    const scrollCategories = (direction: "left" | "right") => {
        if (scrollContainerRef.current) {
            const scrollAmount = 150
            scrollContainerRef.current.scrollBy({
                left: direction === "left" ? -scrollAmount : scrollAmount,
                behavior: "smooth"
            })
        }
    }

    const handleCategoryClick = (categoryId: string) => {
        setActiveCategory(categoryId)
        // Scroll the active category into view
        const button = document.getElementById(`category-${categoryId}`)
        button?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" })
    }

    return (
        <section id="menu" className="py-16 md:py-32 bg-background">
            <div className="max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-10 md:mb-16 px-4"
                >
                    <p className="text-accent text-xs md:text-sm tracking-[0.3em] uppercase mb-3 md:mb-4">Il Menu</p>
                    <h2 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-foreground mb-3 md:mb-4">
                        Sapori d&apos;Autore
                    </h2>
                    <p className="font-sans text-muted-foreground italic text-sm md:text-base">
                        {"\"Ognuno di noi ha un segreto. Dicci il tuo!\""}
                    </p>
                </motion.div>

                {/* Category Navigation - Horizontal Scroll on Mobile */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="relative mb-8 md:mb-12"
                >
                    {/* Scroll Buttons - Desktop Only */}
                    <button
                        onClick={() => scrollCategories("left")}
                        className={`hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center bg-background/90 border border-border text-foreground transition-opacity ${canScrollLeft ? "opacity-100" : "opacity-0 pointer-events-none"
                            }`}
                        aria-label="Scorri categorie a sinistra"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </button>

                    <button
                        onClick={() => scrollCategories("right")}
                        className={`hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 w-10 h-10 items-center justify-center bg-background/90 border border-border text-foreground transition-opacity ${canScrollRight ? "opacity-100" : "opacity-0 pointer-events-none"
                            }`}
                        aria-label="Scorri categorie a destra"
                    >
                        <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Scrollable Categories */}
                    <div
                        ref={scrollContainerRef}
                        className="flex gap-2 md:gap-3 overflow-x-auto scrollbar-hide px-4 md:px-12 pb-2 -mx-0 md:mx-0 snap-x snap-mandatory"
                        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                    >
                        {menuCategories.map((category) => (
                            <button
                                key={category.id}
                                id={`category-${category.id}`}
                                onClick={() => handleCategoryClick(category.id)}
                                className={`flex-shrink-0 snap-center px-4 md:px-6 py-2.5 md:py-3 font-sans text-xs md:text-sm tracking-[0.1em] md:tracking-[0.15em] uppercase transition-all duration-300 whitespace-nowrap ${activeCategory === category.id
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-transparent text-muted-foreground border border-border active:bg-muted"
                                    }`}
                            >
                                {category.name}
                            </button>
                        ))}
                    </div>

                    {/* Gradient Fades */}
                    <div className="absolute left-0 top-0 bottom-2 w-4 bg-gradient-to-r from-background to-transparent pointer-events-none md:hidden" />
                    <div className="absolute right-0 top-0 bottom-2 w-4 bg-gradient-to-l from-background to-transparent pointer-events-none md:hidden" />
                </motion.div>

                {/* Menu Items */}
                <div className="px-4 md:px-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.4 }}
                            className="space-y-0"
                        >
                            {menuItems[activeCategory]?.map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: index * 0.03 }}
                                    className="group py-4 md:py-6 border-b border-border/30"
                                >
                                    <div className="flex justify-between items-start gap-3 md:gap-4">
                                        <div className="flex-1 min-w-0">
                                            <h3 className="font-serif text-lg md:text-2xl text-foreground group-hover:text-accent transition-colors leading-tight">
                                                {item.name}
                                            </h3>
                                            {item.description && (
                                                <p className="font-sans text-muted-foreground text-xs md:text-base mt-1.5 md:mt-2 leading-relaxed">
                                                    {item.description}
                                                </p>
                                            )}
                                        </div>
                                        <span className="font-serif text-lg md:text-2xl text-accent whitespace-nowrap flex-shrink-0">
                                            €{item.price}
                                        </span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {/* Coperto Note */}
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center text-muted-foreground text-xs md:text-sm mt-8 md:mt-12"
                    >
                        Coperto €2 | Servizio non incluso
                    </motion.p>
                </div>
            </div>
        </section>
    )
}
