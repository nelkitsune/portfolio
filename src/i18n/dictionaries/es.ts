const es = {
  meta: {
    title: "Portfolio",
    description:
      "Desarrollador web junior. Proyectos, habilidades y contacto.",
  },
  nav: {
    about: "Sobre mí",
    skills: "Habilidades",
    projects: "Proyectos",
    education: "Educación",
    contact: "Contacto",
    menu: "Menú",
    close: "Cerrar menú",
    switchLanguage: "Ver en inglés",
  },
  hero: {
    viewProjects: "Ver proyectos",
    downloadCv: "Descargar CV",
  },
  about: { title: "Sobre mí" },
  skills: { title: "Habilidades" },
  projects: {
    title: "Proyectos",
    intro: "Lo que construí, de punta a punta.",
    demo: "Ver sitio",
    openImage: "abre la imagen en una pestaña nueva",
    stack: "Tecnologías",
    noImage: "Captura pendiente",
  },
  education: { title: "Educación y cursos" },
  contact: {
    title: "Contacto",
    intro:
      "Estoy buscando mi primera oportunidad como desarrollador. Si tenés un puesto, un proyecto o una pregunta, escribime.",
    name: "Nombre",
    email: "Email",
    message: "Mensaje",
    send: "Enviar mensaje",
    sending: "Enviando…",
    sent: "Mensaje enviado. Te respondo a la brevedad.",
    error:
      "No se pudo enviar el mensaje. Revisá tu conexión e intentá de nuevo, o escribime directamente por email.",
    notConfigured:
      "El formulario todavía no está conectado. Mientras tanto, escribime por email.",
    orWrite: "O escribime directamente:",
  },
  footer: {
    builtWith: "Hecho con Next.js",
  },
};

export default es;
export type Dictionary = typeof es;
