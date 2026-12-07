<div align="center">

# 💼 Ramiro Ferrari · Portfolio

**Mi portfolio personal como desarrollador de software junior.**
Proyectos, habilidades, formación y contacto, en español y en inglés.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Web3Forms](https://img.shields.io/badge/Web3Forms-contacto-E2B25B?style=for-the-badge)
![Vercel](https://img.shields.io/badge/Vercel-deploy-000000?style=for-the-badge&logo=vercel&logoColor=white)

<br>

<img src="docs/inicio.png" width="100%" alt="Inicio del portfolio con el nombre en tipografía grande sobre fondo oscuro">

</div>

---

## ✨ Qué incluye

| | |
|---|---|
| 🌐 **Bilingüe** | Español e inglés con rutas propias (`/es`, `/en`). La primera visita se redirige según el idioma del navegador y el selector conserva la sección en la que estás |
| 🗂️ **Proyectos** | Cada proyecto con capturas, descripción, puntos destacados, tecnologías y links al código |
| 🛠️ **Habilidades** | Agrupadas en Frontend, Backend, Bases de datos y Testing y herramientas |
| 🎓 **Formación** | Línea de tiempo con estudios y cursos |
| 📄 **CV descargable** | El botón entrega el PDF del idioma que se está viendo |
| ✉️ **Contacto** | Formulario conectado a Web3Forms, con filtro antispam. Los mensajes llegan por email |
| ♿ **Accesible** | Responsive desde 375 px, foco visible con teclado y animaciones desactivadas con `prefers-reduced-motion` |

## 🗃️ Proyectos destacados

<img src="docs/proyectos.png" width="100%" alt="Sección de proyectos con las capturas de Goblin Master">

| Proyecto | Qué es | Código |
|---|---|---|
| 🎲 **Goblin Master** | Asistente web para directores de juego de Pathfinder: iniciativa, compendio de conjuros, dotes y reglas, campañas y contenido casero | [Frontend](https://github.com/nelkitsune/globinMasterFront) · [Backend](https://github.com/nelkitsune/GoblinMaster) |
| ⚔️ **Jikishinkan** | Sitio institucional del dojo de Kendo e Iaido donde entreno, en Mendoza | [Repositorio](https://github.com/nelkitsune/kendoWeb) |

## 🚀 Puesta en marcha

> **Requisitos:** Node.js 20 o superior.

```bash
npm install
cp .env.example .env.local   # y completá la key de Web3Forms
npm run dev
```

✅ El sitio queda en **http://localhost:3000** y redirige a `/es` o `/en`.

| Script | Acción |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build de producción |
| `npm run lint` | ESLint |

| Variable | Uso |
|---|---|
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Access key de [Web3Forms](https://web3forms.com). Sin ella, el formulario muestra un aviso con el email de contacto |

## ✏️ Cómo actualizar el contenido

Todo el contenido está separado de los componentes: para cambiar textos no hace falta tocar la interfaz.

| Qué | Dónde |
|---|---|
| Nombre, bio, contacto, habilidades y formación | `src/data/profile.ts` |
| Proyectos | `src/data/projects.ts` |
| Capturas de los proyectos | `public/projects/` |
| CV en PDF | `public/cv-es.pdf` y `public/cv-en.pdf` (se reemplazan manteniendo el nombre) |
| Textos de la interfaz (botones, títulos, mensajes) | `src/i18n/dictionaries/es.ts` y `en.ts` |
| Colores y tipografías | `src/app/globals.css` (bloque `@theme`) y `src/app/[locale]/layout.tsx` |

Los textos que cambian según el idioma se escriben como `{ es: "…", en: "…" }`.

<details>
<summary><b>➕ Agregar un proyecto</b></summary>

<br>

1. Guardá las capturas en `public/projects/`.
2. Sumá un objeto a la lista de `src/data/projects.ts`:

```ts
{
  slug: "mi-proyecto",
  title: "Mi proyecto",
  summary: { es: "Una línea que lo resume.", en: "A one-line summary." },
  description: { es: "Qué es y para quién.", en: "What it is and who it's for." },
  highlights: { es: ["Lo más importante."], en: ["The most important part."] },
  tags: ["Next.js", "TypeScript"],
  images: [
    { src: "/projects/mi-proyecto-1.png", alt: { es: "Qué muestra", en: "What it shows" } },
  ],
  demo: "https://mi-proyecto.vercel.app", // opcional
  repos: [{ label: { es: "Ver código", en: "View code" }, url: "https://github.com/…" }],
}
```

La primera imagen se muestra grande y las demás debajo. Si no hay `demo`, el botón "Ver sitio" no aparece.

</details>

## 🏗️ Estructura

```
src
├── app/
│   ├── [locale]/        layout (fuentes, metadata por idioma) y página única
│   ├── globals.css      tokens de color y tipografía (@theme)
│   └── icon.svg         favicon
├── components/          una sección por archivo: Hero, About, Projects, Skills,
│                        Education, Contact, más Navbar, Footer y LanguageSwitcher
├── data/                profile.ts y projects.ts: todo el contenido
├── i18n/                idiomas disponibles y diccionarios de la interfaz
└── proxy.ts             redirige las rutas sin idioma a /es o /en
```

## 🎨 Diseño

Minimalista y oscuro, con un único acento de color latón.

![ground](https://img.shields.io/badge/ground-%2314161b-14161b?style=flat-square)
![surface](https://img.shields.io/badge/surface-%231c1f26-1c1f26?style=flat-square)
![line](https://img.shields.io/badge/line-%232c3039-2c3039?style=flat-square)
![bone](https://img.shields.io/badge/bone-%23ece8e1-ece8e1?style=flat-square)
![muted](https://img.shields.io/badge/muted-%239a9ca5-9a9ca5?style=flat-square)
![brass](https://img.shields.io/badge/brass-%23e2b25b-e2b25b?style=flat-square)

- **Tipografía:** *Bricolage Grotesque* en los títulos y *Figtree* en el texto, cargadas con `next/font`.
- **Movimiento:** una sola animación, la entrada del nombre en el inicio.

## ☁️ Deploy en Vercel

1. Importá el repositorio en [vercel.com](https://vercel.com) → *Add New → Project*.
2. En *Environment Variables*, agregá `NEXT_PUBLIC_WEB3FORMS_KEY`.
3. Hacé clic en *Deploy*. Cada push a `main` publica una versión nueva.

---

<div align="center">

**Ramiro Ferrari** · Mendoza, Argentina

[LinkedIn](https://www.linkedin.com/in/ramiro-ferrari-a83792250/) · [GitHub](https://github.com/nelkitsune) · [ramiroferrariadrian@gmail.com](mailto:ramiroferrariadrian@gmail.com)

</div>
