import type { ImageMetadata } from "astro";
import { type Locale } from "./i18n";
import pirytThumbnail from "../assets/images/ds_project-thumbnail-2.jpeg";
import calineczkaThumbnail from "../assets/images/ds_project-thumbnail-1.jpeg";
import noCodePolandThumbnail from "../assets/images/ds_project-thumbnail-3.jpeg";

export interface Project {
  title: string;
  tags: string[];
  description: string;
  about: string;
  img: ImageMetadata;
  url: string;
  colors: {
    primary: string;
    secondary: string;
    tertiary: string;
  };
}

const projectsData: Record<Locale, Omit<Project, "img" | "url" | "colors">[]> = {
  pl: [
    {
      title: "Piryt Nieruchomości",
      tags: ["Webflow", "API", "EstiCRM"],
      description:
        "Migracja strony z Wordpress, utworzenie dodatkowych widoków do istniejącego layoutu, połączenie z EstiCRM.",
      about:
        "<strong>Piryt Nieruchomości</strong> to biuro nieruchomości specjalizujące się w sprzedaży i wynajmie nieruchomości",
    },
    {
      title: "Niepubliczne Przedszkole Calineczka",
      tags: ["UI Design"],
      description:
        "Strona internetowa utworzona w kolaboracji z Gravity Off. W tym projekcie byłem odpowiedzialny za UI Design.",
      about:
        "<strong>Niepubliczne Przedszkole Calineczka</strong> to nie tylko jedno miejsce, a sieć żłobków, przedszkoli i szkół prywatnych operujący w woj. pomorskim pod nazwą Edukacja Jutra.",
    },
    {
      title: "No-Code Poland",
      tags: ["Branding", "UI Design", "Webflow", "Community building"],
      description:
        "Jestem pomysłodawcą i (ex) co-founderem konferencji skupiającej się na narzędziach No-Code/Low-Code, automatyzacji i AI. Utworzyłem branding, materiały SoMe oraz stronę WWW w klimacie retro dla pierwszej i drugiej edycji konferencji.",
      about:
        "<strong>No-Code Poland</strong> to most pomiędzy biznesem, nauką i nową technologią zrzeszającą ekspertów w branży IT oraz liderów biznesu.",
    },
  ],
  en: [
    {
      title: "Piryt Real Estate",
      tags: ["Webflow", "API", "EstiCRM"],
      description:
        "Migrated the website from WordPress, created additional views for the existing layout, and integrated with EstiCRM.",
      about:
        "<strong>Piryt Real Estate</strong> is a real estate agency specializing in property sales and rentals.",
    },
    {
      title: "Calineczka Private Kindergarten",
      tags: ["UI Design"],
      description:
        "Website created in collaboration with Gravity Off. I was responsible for UI Design on this project.",
      about:
        "<strong>Calineczka Private Kindergarten</strong> is not just one place, but a network of nurseries, kindergartens, and private schools operating in the Pomeranian region under the name Edukacja Jutra.",
    },
    {
      title: "No-Code Poland",
      tags: ["Branding", "UI Design", "Webflow", "Community building"],
      description:
        "I am the founder and (ex) co-founder of a conference focused on No-Code/Low-Code tools, automation, and AI. I created the branding, social media materials, and a retro-styled website for the first and second editions of the conference.",
      about:
        "<strong>No-Code Poland</strong> is a bridge between business, academia, and new technology, bringing together IT experts and business leaders.",
    },
  ],
};

const assets = [
  { img: pirytThumbnail, url: "https://www.piryt-nieruchomosci.pl/", colors: { primary: "", secondary: "", tertiary: "" } },
  { img: calineczkaThumbnail, url: "https://edukacjajutra.eu/przedszkole-calineczka-gdansk/", colors: { primary: "", secondary: "", tertiary: "" } },
  { img: noCodePolandThumbnail, url: "https://www.nocodepoland.com", colors: { primary: "", secondary: "", tertiary: "" } },
];

export function getProjects(locale: Locale = "pl"): Project[] {
  return projectsData[locale].map((p, i) => ({ ...p, ...assets[i] }));
}

// Default export for backward compatibility (PL)
const projects = getProjects("pl");
export default projects;
