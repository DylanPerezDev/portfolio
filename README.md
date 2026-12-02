# Portafolio · Dylan Pérez

Mi sitio personal: desarrollador backend en PHP y Symfony, APIs e integraciones.
La portada es una consola de API de ejemplo: cada endpoint (`GET /perfil`, `GET /proyectos`, `GET /stack`, `GET /contacto`) responde con información real en JSON.

*EN — Personal site of Dylan Pérez, backend developer. The hero is a small API console that answers with real data about me. Spanish and English.*

## Tecnologías

React 19 · TypeScript · Vite · Tailwind CSS 4 · Space Grotesk y JetBrains Mono (fuentes incluidas en el proyecto)

## Cambiar el contenido

Todo el texto está en **`src/content.ts`**, en español e inglés. No hace falta tocar nada más.

- Proyectos: arreglo `projects`. Para mostrar los botones "Ver código" o "Ver demo", agrega `repo` o `demo`.
- Tecnologías: arreglo `stack`.
- Experiencia y formación: arreglo `timeline`.
- CV: los PDF están en `public/` (`Dylan-Perez-CV-Backend.pdf` en español y `Dylan-Perez-Resume-Backend.pdf` en inglés). Para actualizarlos, sube uno nuevo con el mismo nombre. El botón descarga el del idioma activo.
- La consola de la portada usa estos mismos datos.

Busca `PENDIENTE` en `src/content.ts` para ver lo que falta completar.

## Correrlo en tu computador

```bash
npm install
npm run dev
```

Abre la dirección que muestra la terminal (normalmente http://localhost:5173).

## Publicarlo en Vercel

1. Sube esta carpeta a un repositorio nuevo de GitHub, por ejemplo `DylanPerezDev/portfolio`.
2. Entra a [vercel.com/new](https://vercel.com/new), importa el repositorio y deja la configuración que detecta (Vite, comando `npm run build`, carpeta `dist`).
3. Pulsa **Deploy**. Cada vez que hagas push a `main`, Vercel lo vuelve a publicar.

## Otros comandos

- `npm run build`: revisa los tipos y genera el sitio en `dist/`.
- `npm run build:single`: genera una versión de un solo archivo en `dist-single/index.html`, útil para compartir una vista previa.
