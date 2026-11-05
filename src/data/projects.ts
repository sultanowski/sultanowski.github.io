import type { ImageMetadata } from "astro";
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

const projects: Project[] = [
  {
    title: "Piryt Nieruchomości",
    tags: ["Webflow", "API", "EstiCRM"],
    description:
      "Migracja strony z Wordpress, utworzenie dodatkowych widoków do istniejącego layoutu, połączenie z EstiCRM.",
    about:
      "<strong>Piryt Nieruchomości</strong> to biuro nieruchomości specjalizujące się w sprzedaży i wynajmie nieruchomości",
    img: pirytThumbnail,
    url: "https://www.piryt-nieruchomosci.pl/",
    colors: {
      primary: "",
      secondary: "",
      tertiary: "",
    },
  },
  {
    title: "Niepubliczne Przedszkole Calineczka",
    tags: ["UI Design"],
    description:
      "Strona internetowa utworzona w kolaboracji z Gravity Off. W tym projekcie byłem odpowiedzialny za UI Design.",
    about:
      "<strong>Niepubliczne Przedszkole Calineczka</strong> to nie tylko jedno miejsce, a sieć żłobków, przedszkoli i szkół prywatnych operujący w woj. pomorskim pod nazwą Edukacja Jutra.",
    img: calineczkaThumbnail,
    url: "https://edukacjajutra.eu/przedszkole-calineczka-gdansk/",
    colors: {
      primary: "",
      secondary: "",
      tertiary: "",
    },
  },
  {
    title: "No-Code Poland",
    tags: ["Branding", "UI Design", "Webflow", "Community building"],
    description:
      "Jestem pomysłodawcą i (ex) co-founderem konferencji skupiającej się na narzędziach No-Code/Low-Code, automatyzacji i AI. Utworzyłem branding, materiały SoMe oraz stronę WWW w klimacie retro dla pierwszej i drugiej edycji konferencji.",
    about:
      "<strong>No-Code Poland</strong> to most pomiędzy biznesem, nauką i nową technologią zrzeszającą ekspertów w branży IT oraz liderów biznesu.",
    img: noCodePolandThumbnail,
    url: "https://www.nocodepoland.com",
    colors: {
      primary: "",
      secondary: "",
      tertiary: "",
    },
  },
];

export default projects;
