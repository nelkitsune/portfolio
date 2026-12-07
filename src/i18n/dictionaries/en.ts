import type { Dictionary } from "./es";

const en: Dictionary = {
  meta: {
    title: "Portfolio",
    description: "Junior web developer. Projects, skills and contact.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    menu: "Menu",
    close: "Close menu",
    switchLanguage: "Ver en español",
  },
  hero: {
    viewProjects: "See projects",
    downloadCv: "Download CV",
  },
  about: { title: "About me" },
  skills: { title: "Skills" },
  projects: {
    title: "Projects",
    intro: "Things I built, end to end.",
    demo: "Visit site",
    openImage: "opens the image in a new tab",
    stack: "Technologies",
    noImage: "Screenshot coming soon",
  },
  education: { title: "Education and courses" },
  contact: {
    title: "Contact",
    intro:
      "I'm looking for my first role as a developer. If you have a position, a project or a question, send me a message.",
    name: "Name",
    email: "Email",
    message: "Message",
    send: "Send message",
    sending: "Sending…",
    sent: "Message sent. I'll get back to you soon.",
    error:
      "The message couldn't be sent. Check your connection and try again, or email me directly.",
    notConfigured:
      "The form isn't connected yet. In the meantime, email me directly.",
    orWrite: "Or email me directly:",
  },
  footer: {
    builtWith: "Built with Next.js",
  },
};

export default en;
