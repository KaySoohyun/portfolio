# Plan: Portafolio Astro — 6 pantallas con transición de slider

**Stack:** Astro (SSG) + View Transitions API + Content Collections (Markdown) + CSS vanilla. Sin backend ni base de datos, cero JS custom.

## 1. Scaffold
- Inicializar Astro en `/home/kona/portafolio` (scaffold manual, respetando `cat.png` y usando el HTML actual como referencia de diseño).
- Mover `cat.png` → `public/`.
- Crear `package.json`, `astro.config.mjs`, `tsconfig.json`.

## 2. Estructura
```
src/
  styles/global.css             # CSS actual extraído + estilos de las 5 pantallas nuevas + animación de transición
  layouts/BaseLayout.astro      # <head> (fuentes) + <ClientRouter/> + Nav + Sidebar + <main transition:name="page">
  components/
    Nav.astro                   # brand (→ home) + CTA "Escribime" (→ /contact)
    Sidebar.astro               # SOLO links externos (GitHub, LinkedIn, Twitter, IG, mailto)
    Card.astro                  # card reutilizable (icono, título, desc, color, href)
    Hero.astro                  # hero del home
  data/skills.ts                # lista de habilidades
  content/config.ts             # schemas de collections "projects" y "blog"
  content/projects/*.md         # 2-3 proyectos de ejemplo
  content/blog/*.md             # 2-3 posts de ejemplo
  pages/
    index.astro                 # hero + 5 cards
    about.astro
    skills.astro
    contact.astro
    projects.astro              # grid desde collection
    blog.astro                  # lista desde collection
    projects/[slug].astro       # detalle de proyecto
    blog/[slug].astro           # detalle de post
```

## 3. Navegación y transición
- Cards del home → rutas reales: `/about`, `/skills`, `/projects`, `/blog`, `/contact`.
- `<ClientRouter />` en el layout; en `global.css` animación de **slide horizontal** (dirección según navegación) sobre el `main` con `transition:name`.
- Sidebar solo redes externas (se quitan anchors internos `#home`, `#contact`).
- CTA "Ver Mi Trabajo" → `/projects`; "Descargar CV" queda como placeholder externo.

## 4. Contenido
- Blog/Proyectos en Markdown vía Content Collections (título, descripción, fecha, tags).
- Contacto sin backend: `mailto:`.

## 5. Extras
- Corregir `<title>` → Julieta Wiesztort.
- Mantener paleta rosa, fuentes Fredoka/Quicksand y breakpoints responsive actuales.

## 6. Verificación
- `npm run build` sin errores.
- `npm run preview` para probar transiciones, links y detalle de proyectos/blog.
