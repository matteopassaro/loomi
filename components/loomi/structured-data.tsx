export function StructuredData() {
    const structuredData = {
        "@context": "https://schema.org",
        "@type": "Restaurant",
        "name": "Loomì - Musique & Plaisirs",
        "image": "https://loomi-bari.com/image2.jpg",
        "url": "https://loomi-bari.com",
        "@id": "https://loomi-bari.com",
        "telephone": "+393207824153",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "Via Orfeo Mazzitelli, 106",
            "addressLocality": "Bari",
            "addressRegion": "Puglia",
            "postalCode": "70124",
            "addressCountry": "IT"
        },
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 41.1171,
            "longitude": 16.8719
        },
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                "opens": "18:00",
                "closes": "02:00"
            }
        ],
        "servesCuisine": ["Italian", "Mediterranean", "Cocktail Bar"],
        "priceRange": "€€€",
        "acceptsReservations": "True",
        "description": "Un aperibar di lusso nel cuore di Bari. Cocktail d'autore, cucina raffinata e atmosfera unica ispirata alla Parigi degli anni '30.",
        "sameAs": [
            "https://instagram.com/loomi_bari"
        ],
        "hasMenu": {
            "@type": "Menu",
            "name": "Menu Loomì",
            "description": "Sapori d'autore - Entrée, Primi, Secondi, Dolci, Cocktail e Vini"
        }
    }

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    )
}
