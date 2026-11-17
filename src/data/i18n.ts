export type Locale = "pl" | "en";

const i18n: Record<Locale, Record<string, string>> = {
  pl: {
    // Meta
    "site.title": "Dariusz Sułtanowski",
    "site.description": "Transformacja cyfrowa Twojej firmy tu i teraz.",
    "site.subtitle": "Design & Development",

    // Navigation
    "nav.devlog.title": "/dev/log",
    "nav.devlog.badge": "Wkrótce",
    "nav.devlog.aria": "Wkrótce dostępne",
    "nav.aria.main": "Główna nawigacja",
    "nav.aria.mobile": "Nawigacja mobilna",
    "nav.menu": "Menu",

    // Hero headline
    "hero.które": "które",
    "hero.actions.A1": "Projektuję",
    "hero.actions.A2": "Wdrażam",
    "hero.actions.A3": "Buduję",
    "hero.actions.A4": "Automatyzuję",
    "hero.actions.A5": "Optymalizuję",
    "hero.actions.A6": "Układam",
    "hero.objects.O1": "strony WWW",
    "hero.objects.O2": "aplikacje",
    "hero.objects.O3": "narzędzia",
    "hero.objects.O4": "systemy CRM",
    "hero.objects.O5": "procesy",
    "hero.objects.O6": "lejki",
    "hero.effects.E1": "przynoszą klientów.",
    "hero.effects.E2": "generują zapytania.",
    "hero.effects.E3": "zwiększają sprzedaż.",
    "hero.effects.E4": "usprawniają obsługę.",
    "hero.effects.E5": "oszczędzają czas.",
    "hero.effects.E6": "uwalniają Twój czas.",

    // Hero section
    "hero.section.aria": "Sekcja Hero i wybrane projekty",
    "hero.projects.aria": "Opisy projektów",
    "hero.images.aria": "Ilustracje projektów",
    "hero.prev": "poprzedni",
    "hero.next": "następny",
    "hero.prev.aria": "Poprzedni projekt",
    "hero.next.aria": "Następny projekt",
    "hero.preview": "Podgląd projektu",
    "hero.mobile.notice": "↓ sprawdź moje ostatnie projekty",

    // Contact form
    "contact.section.aria": "Sekcja kontaktowa",
    "contact.form.aria": "Formularz kontaktowy",
    "contact.sentence1.start": "Cześć! Mam na imię ",
    "contact.sentence1.name": "imię / nazwa",
    "contact.sentence1.namePlaceholder": "Jan Kowalski",
    "contact.sentence1.company": "firma",
    "contact.sentence1.companyPlaceholder": "Acme Sp. z o.o.",
    "contact.sentence1.interested": " i interesuje mnie ",
    "contact.topic.placeholder": "Wybierz tematy",
    "contact.topic.aria": "Wybierz tematy",
    "contact.topic.list.aria": "Lista tematów",
    "contact.topic.multiSelect": "wielokrotny wybór",
    "contact.topics.www": "strona WWW",
    "contact.topics.graphic": "projekt graficzny",
    "contact.topics.automation": "automatyzacja",
    "contact.topics.other": "coś innego",
    "contact.sentence2.start": "Zostawiam swój ",
    "contact.channel.aria": "Wybierz sposób kontaktu",
    "contact.channel.email": "e-mail",
    "contact.channel.phone": "telefon",
    "contact.emailLabel": "adres e-mail",
    "contact.emailPlaceholder": "jan@firma.pl",
    "contact.phoneLabel": "numer telefonu",
    "contact.phonePlaceholder": "+48 792 300 594",
    "contact.sentence2.end": " i proszę o kontakt!",
    "contact.submit": "Wyślij wiadomość →",
    "contact.hint": "Odpowiem w ciągu 24–48 godzin.",
    "contact.success": "Wiadomość wysłana! Odpowiem wkrótce.",
    "contact.error": "Coś poszło nie tak. Spróbuj ponownie.",

    // Footer
    "footer.call.aria": "Zadzwoń do mnie!",
    "footer.email.aria": "Napisz do mnie!",
    "footer.legal.heading": "Informacje prawne",
    "footer.privacy": "Polityka prywatności",
    "footer.terms": "Regulamin",

    // Devlog page
    "devlog.heading": "Tworzę własne projekty, z których korzystam na codzień.",
    "devlog.notice": "↓ sprawdź moje ostatnie projekty",
    "devlog.projects": "Projekty",
  },
  en: {
    // Meta
    "site.title": "Dariusz Sułtanowski",
    "site.description": "Digital transformation for your business, right now.",
    "site.subtitle": "Design & Development",

    // Navigation
    "nav.devlog.title": "/dev/log",
    "nav.devlog.badge": "Coming Soon",
    "nav.devlog.aria": "Coming soon",
    "nav.aria.main": "Main navigation",
    "nav.aria.mobile": "Mobile navigation",
    "nav.menu": "Menu",

    // Hero headline
    "hero.które": "that",
    "hero.actions.A1": "I design",
    "hero.actions.A2": "I implement",
    "hero.actions.A3": "I build",
    "hero.actions.A4": "I automate",
    "hero.actions.A5": "I optimize",
    "hero.actions.A6": "I structure",
    "hero.objects.O1": "websites",
    "hero.objects.O2": "applications",
    "hero.objects.O3": "tools",
    "hero.objects.O4": "CRM systems",
    "hero.objects.O5": "processes",
    "hero.objects.O6": "funnels",
    "hero.effects.E1": "bring in clients.",
    "hero.effects.E2": "generate inquiries.",
    "hero.effects.E3": "increase sales.",
    "hero.effects.E4": "streamline support.",
    "hero.effects.E5": "save time.",
    "hero.effects.E6": "free up your time.",

    // Hero section
    "hero.section.aria": "Hero section and selected projects",
    "hero.projects.aria": "Project descriptions",
    "hero.images.aria": "Project illustrations",
    "hero.prev": "previous",
    "hero.next": "next",
    "hero.prev.aria": "Previous project",
    "hero.next.aria": "Next project",
    "hero.preview": "Project preview",
    "hero.mobile.notice": "↓ check my latest projects",

    // Contact form
    "contact.section.aria": "Contact section",
    "contact.form.aria": "Contact form",
    "contact.sentence1.start": "Hi! My name is ",
    "contact.sentence1.name": "name",
    "contact.sentence1.namePlaceholder": "John Smith",
    "contact.sentence1.company": "company",
    "contact.sentence1.companyPlaceholder": "Acme Inc.",
    "contact.sentence1.interested": " and I'm interested in ",
    "contact.topic.placeholder": "Choose topics",
    "contact.topic.aria": "Choose topics",
    "contact.topic.list.aria": "Topic list",
    "contact.topic.multiSelect": "multiple choice",
    "contact.topics.www": "website",
    "contact.topics.graphic": "graphic design",
    "contact.topics.automation": "automation",
    "contact.topics.other": "something else",
    "contact.sentence2.start": "I'll leave my ",
    "contact.channel.aria": "Choose contact method",
    "contact.channel.email": "email",
    "contact.channel.phone": "phone",
    "contact.emailLabel": "email address",
    "contact.emailPlaceholder": "john@company.com",
    "contact.phoneLabel": "phone number",
    "contact.phonePlaceholder": "+48 792 300 594",
    "contact.sentence2.end": " and please get in touch!",
    "contact.submit": "Send message →",
    "contact.hint": "I'll reply within 24–48 hours.",
    "contact.success": "Message sent! I'll reply soon.",
    "contact.error": "Something went wrong. Please try again.",

    // Footer
    "footer.call.aria": "Call me!",
    "footer.email.aria": "Email me!",
    "footer.legal.heading": "Legal information",
    "footer.privacy": "Privacy Policy (Polish)",
    "footer.terms": "Terms of Service (Polish)",

    // Devlog page
    "devlog.heading": "I build my own projects that I use every day.",
    "devlog.notice": "↓ check my latest projects",
    "devlog.projects": "Projects",
  },
};

export default i18n;

/**
 * Get a translated string by key and locale.
 * Falls back to the key itself if not found.
 */
export function t(key: string, locale: Locale = "pl"): string {
  return i18n[locale]?.[key] ?? i18n.pl[key] ?? key;
}
