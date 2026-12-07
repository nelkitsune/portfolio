# Portfolio

Portfolio personal bilingüe (español / inglés) hecho con Next.js 16, TypeScript y Tailwind CSS.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:3000 (redirige a /es o /en según el navegador)
npm run build    # build de producción
npm run lint
```

## Qué editar

| Qué | Dónde |
| --- | --- |
| Nombre, ciudad, bio, email, GitHub, LinkedIn, educación, skills | `src/data/profile.ts` (buscá `TODO`) |
| Proyectos | `src/data/projects.ts` |
| Capturas de los proyectos | `public/projects/` y la propiedad `image` del proyecto, por ejemplo `"/projects/dojo.png"` |
| CV en PDF | Reemplazá `public/cv-es.pdf` y `public/cv-en.pdf` (mismo nombre) |
| Textos de la interfaz (botones, títulos) | `src/i18n/dictionaries/es.ts` y `en.ts` |
| Colores y tipografías | `src/app/globals.css` (`@theme`) y `src/app/[locale]/layout.tsx` |

## Formulario de contacto (Formspree)

1. Creá una cuenta en https://formspree.io y un formulario nuevo.
2. Copiá el ID (la parte final de `https://formspree.io/f/XXXXXXX`).
3. En local: creá `.env.local` con `NEXT_PUBLIC_FORMSPREE_ID=XXXXXXX`.
4. En Vercel: agregá la misma variable en *Settings → Environment Variables*.

Si la variable no está definida, el formulario muestra un aviso con tu email.

## Deploy en Vercel

1. Subí el proyecto a un repositorio de GitHub.
2. En https://vercel.com, *Add New → Project* e importá el repositorio.
3. Agregá `NEXT_PUBLIC_FORMSPREE_ID` y hacé *Deploy*.
