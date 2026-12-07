/**
 * DATOS PERSONALES
 * ----------------
 * Los textos con { es, en } se muestran según el idioma elegido en la página.
 */
import type { Localized } from "@/i18n/config";

export type EducationItem = {
  title: Localized;
  place: string;
  period: string;
  description?: Localized;
};

export type SkillGroup = {
  name: Localized;
  items: string[];
};

export const profile = {
  name: "Ramiro Adrian Ferrari",
  // Versión corta para la barra de navegación.
  shortName: "Ramiro Ferrari",
  role: {
    es: "Desarrollador web junior",
    en: "Junior web developer",
  } satisfies Localized,
  location: "Mendoza, Argentina",
  // Frase corta que aparece debajo del nombre.
  tagline: {
    es: "Construyo aplicaciones web con React, Next.js y Spring Boot. Busco mi primer equipo para seguir aprendiendo y aportar desde el primer día.",
    en: "I build web applications with React, Next.js and Spring Boot. I'm looking for my first team, to keep learning and contribute from day one.",
  } satisfies Localized,

  // Bio: cada elemento del array es un párrafo.
  about: {
    es: [
      "Soy desarrollador de software graduado de la Tecnicatura Universitaria en Programación de la UTN. Mi interés por la programación nació de la curiosidad por entender cómo funcionan las aplicaciones y de las posibilidades que ofrece crear soluciones a través del código. Disfruto especialmente desarrollar aplicaciones web, trabajar tanto en el frontend como en el backend y transformar ideas en proyectos funcionales.",
      "Fuera de la programación, practico artes marciales y disfruto de los juegos de rol de mesa. Estos intereses también influyen en mi forma de desarrollar: me gusta resolver problemas, prestar atención a los detalles y crear herramientas que mejoren la experiencia de otras personas. Uno de mis proyectos personales, Goblin Master, nació precisamente de combinar mi interés por la programación con los juegos de rol.",
      "Actualmente busco mi primera oportunidad profesional como desarrollador de software, especialmente en áreas de frontend o full-stack. Me interesa formar parte de un equipo donde pueda aportar mis conocimientos, aprender de otros desarrolladores y seguir creciendo profesionalmente, participando en proyectos reales y desafíos que me permitan mejorar continuamente."
    ],
    en: [
      "I'm a software developer with a degree in Programming from UTN (National Technological University). My interest in programming started with a curiosity about how applications work and the possibilities of building solutions through code. I particularly enjoy web development, working on both frontend and backend, and turning ideas into functional projects.",
      "Outside of programming, I practice martial arts and enjoy tabletop role-playing games. These interests also influence my approach to development: I enjoy solving problems, paying attention to detail, and creating tools that improve other people's experiences. One of my personal projects, Goblin Master, was born from combining my interest in programming with tabletop RPGs.",
      "I'm currently looking for my first professional opportunity as a software developer, particularly in frontend or full-stack development. I'm interested in joining a team where I can contribute my skills, learn from other developers, and continue growing professionally while working on real-world projects and challenging problems."
    ],
  } satisfies Localized<string[]>,

  email: "ramiroferrariadrian@gmail.com",
  github: "https://github.com/nelkitsune",
  linkedin: "https://www.linkedin.com/in/ramiro-ferrari-a83792250/",

  // CV en PDF dentro de /public. Reemplazá los archivos manteniendo el nombre.
  cv: {
    es: "/cv-es.pdf",
    en: "/cv-en.pdf",
  } satisfies Localized,

  skills: [
    {
      name: { es: "Frontend", en: "Frontend" },
      items: [
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "Tailwind CSS",
        "Zustand",
      ],
    },
    {
      name: { es: "Backend", en: "Backend" },
      items: ["Java", "Spring Boot", "Spring Security", "Python"],
    },
    {
      name: { es: "Bases de datos", en: "Databases" },
      items: ["SQL", "MySQL", "Flyway"],
    },
    {
      name: { es: "Testing y herramientas", en: "Testing and tools" },
      items: ["Playwright", "Vitest", "Testcontainers", "Docker", "Git"],
    },
  ] satisfies SkillGroup[],

  // Estudios y cursos, del más reciente al más antiguo.
  education: [
    {
      title: {
        es: "Tecnicatura Universitaria en Programación",
        en: "University Technician Degree in Programming",
      },
      place: "Universidad Tecnológica Nacional (UTN)",
      period: "2023 – 2025",
      description: {
        es: "Estudié principalmente desarrollo full stack y lógica de programación.",
        en: "Focused mainly on full-stack development and programming logic.",
      },
    },
  ] satisfies EducationItem[],
};
