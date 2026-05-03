// ============================================
// SECTION CONTENT CONFIGURATION
// ============================================
// Edit this file to update the content of each section.
// Each section can have either an image OR a video (not both).
// Set the mediaType to "image" or "video" accordingly.

export interface Section {
    id: string
    title: string
    subtitle?: string
    description: string
    mediaType: "image" | "video"
    mediaSrc: string
    mediaAlt?: string
    // Optional: for video sections
    videoPoster?: string
}

export const sections: Section[] = [
    {
        id: "intro",
        title: "Lernforschritte meiner Tochter",
        subtitle: "2026",
        description:
            "Sehr geehrte Frau Mackowiak,\n" +
            "Schule: Kastanienschule Jüterbog\n" +
            "Adresse: Ziegelstraße 20, 14913 Jüterbog\n" +
            "Klasse: 1 (erstes Schuljahr an dieser Schule).\n\n" +
            "Diese Seite dient der wöchentlichen Begleitung der Entwicklung meiner Tochter Fatime Migo während meiner Besuche (jeden Samstag).\n" +
            "Ich danke Ihnen herzlich für die regelmäßigen Informationen über die Fortschritte meiner Tochter sowie über die Bereiche, an denen ich mit ihr weiter arbeiten soll.\n" +
            "Diese Rückmeldungen helfen mir sehr, sie gezielt zu unterstützen, insbesondere beim Lernen von Buchstaben und Zahlen sowie durch Aktivitäten zur Stärkung ihres Selbstvertrauens.\n" +
            "Mit freundlichen Grüßen \n\n " + " Abdelalim Migo",
        mediaType: "image",
        mediaSrc: "/images/Bild1.jpg",
        mediaAlt: "",
    },

    {
        id: "section1",
        title: "Übung - Zahlen schreiben",
        subtitle: "25. April 2026",
        description:
            "",
        mediaType: "video",
        mediaSrc: "/images/Schul1.MP4",
        mediaAlt: "",
    },

    {
        id: "section2",
        title: "Geschenke von meiner Tochter",
        subtitle: "2026",
        description:
            "Jedes Mal überrascht mich meine Tochter mit etwas Neuem aus ihren kreativen Arbeiten. Dabei empfinde ich große Freude und einen unbeschreiblichen Stolz – als wäre es ein Geschenk aus ihrem Herzen, das direkt mein Herz erreicht.\n\n" +
            "Ich bin jedes Mal glücklich, wenn ich diese Werke von ihr bekomme, und sehe darin, wie sich ihre Liebe und ihre Mühe in Farben und Freude verwandeln.\n" +
            "Noch glücklicher bin ich, weil sie Tag für Tag wächst und dazulernt – dank der Anleitung und Fürsorge der geschätzten Lehrerin Frau Mackowiak.\n\n" +
            "Mein aufrichtiger Dank und meine große Anerkennung gelten Frau Mackowiak für ihre wertvolle Arbeit mit meiner Tochter und den anderen Kindern sowie für ihre wichtige Rolle dabei, die Freude am Lernen und an der Kreativität in ihnen zu fördern.\n\n" +
            "Vielen Dank von Herzen ",
        mediaType: "image",
        mediaSrc: "/images/Bilder123.jpeg",
        mediaAlt: "",
    },

    {
        id: "section3",
        title: "Das Selbstvertrauen meiner Tochter",
        subtitle: "11. April 2026",
        description:
            "Die Ermutigung meiner Tochter zum Aufbau ihres Selbstvertrauens",
        mediaType: "video",
        mediaSrc: "/images/Film 7.mp4",
        mediaAlt: "",
    },

    {
        id: "section 4",
        title: "Übung - Zahlen lernen",
        subtitle: "2. Mai 2026",
        description:   "",
        mediaType: "video",
        mediaSrc: "/images/FilmLern.mp4",
        mediaAlt: "",
    },

    {
        id: "section 5",
        title: "Das Selbstvertrauen meiner Tochter",
        subtitle: "2. Mai 2026",
        description: "Die Ermutigung meiner Tochter zum Aufbau ihres Selbstvertrauens",
        mediaType: "video",
        mediaSrc: "/images/filmparkour.mp4",
        mediaAlt: "",
    },


]

// ============================================
// LOGIN CONFIGURATION
// ============================================
// Simple password protection (frontend only)
// Change this password as needed
