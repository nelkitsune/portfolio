/**
 * PROYECTOS
 * ---------
 * Para agregar un proyecto, sumá un objeto a la lista.
 * - images: capturas dentro de /public. La primera se muestra grande y el resto debajo.
 * - demo: link al sitio publicado (opcional; si falta, el botón no aparece).
 * - repos: uno o más repositorios.
 */
import type { Localized } from "@/i18n/config";

export type ProjectImage = { src: string; alt: Localized };
export type ProjectLink = { label: Localized; url: string };

export type Project = {
  slug: string;
  title: string;
  summary: Localized;
  description: Localized;
  highlights: Localized<string[]>;
  tags: string[];
  images: ProjectImage[];
  demo?: string;
  repos: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: "goblin-master",
    title: "Goblin Master",
    summary: {
      es: "Asistente web para directores de juego y jugadores de Pathfinder.",
      en: "A web assistant for Pathfinder game masters and players.",
    },
    description: {
      es: "Reúne en un solo lugar lo que el director de juego necesita durante la partida, con la estética de un manual de rol. Lo desarrollé completo: un frontend en Next.js y una API REST en Spring Boot, los dos en español e inglés.",
      en: "It brings together everything a game master needs during a session, styled like a game manual. I built it end to end: a Next.js frontend and a Spring Boot REST API, both in Spanish and English.",
    },
    highlights: {
      es: [
        "Gestor de iniciativa con turnos, rondas y puntos de golpe, pensado para usar en la mesa durante el combate.",
        "Compendio con 1683 conjuros, 227 dotes y 151 reglas oficiales, importados y unidos desde dos fuentes con un script en Python.",
        "Campañas con código de invitación, personajes, registro de experiencia y contenido casero propio.",
        "Sesión con JWT en cookie HttpOnly, protección CSRF, límite de intentos de login y Content-Security-Policy.",
        "Tests unitarios, de integración con Testcontainers y E2E con Playwright y axe. Lighthouse 100 en las cuatro categorías.",
      ],
      en: [
        "Initiative tracker with turns, rounds and hit points, designed to be used at the table during combat.",
        "Compendium of 1,683 spells, 227 feats and 151 official rules, imported and merged from two sources with a Python script.",
        "Campaigns with invite codes, characters, experience tracking and custom homebrew content.",
        "Sessions with JWT in an HttpOnly cookie, CSRF protection, login rate limiting and a Content-Security-Policy.",
        "Unit tests, integration tests with Testcontainers and E2E tests with Playwright and axe. Lighthouse 100 in all four categories.",
      ],
    },
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Zustand",
      "next-intl",
      "Java 21",
      "Spring Boot",
      "Spring Security",
      "MySQL",
      "Flyway",
      "Docker",
      "Playwright",
      "Vitest",
    ],
    images: [
      {
        src: "/projects/goblin-master-1.png",
        alt: {
          es: "Página de inicio de Goblin Master con un ejemplo de combate y las herramientas disponibles",
          en: "Goblin Master home page with a sample combat and the available tools",
        },
      },
      {
        src: "/projects/goblin-master-2.png",
        alt: {
          es: "Gestor de iniciativa con los combatientes ordenados y sus puntos de golpe",
          en: "Initiative tracker with combatants in order and their hit points",
        },
      },
      {
        src: "/projects/goblin-master-3.png",
        alt: {
          es: "Detalle de una campaña con portada, código de invitación y pestañas",
          en: "Campaign detail with cover image, invite code and tabs",
        },
      },
    ],
    repos: [
      {
        label: { es: "Código del frontend", en: "Frontend code" },
        url: "https://github.com/nelkitsune/globinMasterFront",
      },
      {
        label: { es: "Código del backend", en: "Backend code" },
        url: "https://github.com/nelkitsune/GoblinMaster",
      },
    ],
  },
  {
    slug: "jikishinkan",
    title: "Jikishinkan",
    summary: {
      es: "Sitio web del dojo de Kendo e Iaido donde entreno, en Mendoza.",
      en: "Website for the Kendo and Iaido dojo where I train, in Mendoza.",
    },
    description: {
      es: "Presenta el dojo, sus dos disciplinas, las actividades y los horarios a quien quiere empezar desde cero. El contenido está separado de los componentes para poder pasarlo más adelante a un CMS sin reescribir la interfaz.",
      en: "It introduces the dojo, its two disciplines, activities and schedule to anyone who wants to start from scratch. Content is kept separate from the components so it can move to a CMS later without rewriting the interface.",
    },
    highlights: {
      es: [
        "Páginas del dojo, Kendo, Iaido, actividades, galería y contacto.",
        "Botón de WhatsApp que abre la conversación con el mensaje ya escrito.",
        "Tipografía japonesa con un subconjunto de kanji generado por script, para que la fuente pese menos.",
        "Pruebas E2E con Playwright y accesibilidad verificada con axe.",
      ],
      en: [
        "Pages for the dojo, Kendo, Iaido, activities, gallery and contact.",
        "WhatsApp button that opens the conversation with the message already written.",
        "Japanese typography with a script-generated kanji subset, to keep the font file small.",
        "E2E tests with Playwright and accessibility checked with axe.",
      ],
    },
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Playwright", "axe"],
    images: [
      {
        src: "/projects/jikishinkan-1.png",
        alt: {
          es: "Portada del sitio Jikishinkan: «El camino de la espada, en Mendoza»",
          en: "Jikishinkan home page: “The way of the sword, in Mendoza”",
        },
      },
      {
        src: "/projects/jikishinkan-2.png",
        alt: {
          es: "Sección de disciplinas con tarjetas de Kendo e Iaido",
          en: "Disciplines section with Kendo and Iaido cards",
        },
      },
      {
        src: "/projects/jikishinkan-3.png",
        alt: {
          es: "Página de contacto con el botón de WhatsApp y los horarios",
          en: "Contact page with the WhatsApp button and the schedule",
        },
      },
    ],
    repos: [
      {
        label: { es: "Ver código", en: "View code" },
        url: "https://github.com/nelkitsune/kendoWeb",
      },
    ],
  },
];
