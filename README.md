# Portafolio de Juan Pablo Quintero

Sitio estático hecho con [Astro](https://astro.build), sin frameworks adicionales. La estructura visual se inspira en [yan-holtz.com](https://www.yan-holtz.com); el código, los textos y las imágenes son propios.

```bash
npm install      # solo la primera vez
npm run dev      # abre el sitio en http://localhost:4321
npm run build    # genera la versión final en dist/
```

| Qué quieres cambiar | Dónde |
|---|---|
| Correo, LinkedIn, GitHub y menú | `src/data/perfil.js` |
| Colores y tipografía | `src/styles/global.css` |
| Texto del inicio | `src/data/inicio.js` |
| Textos y cifras de las secciones | `src/data/contenido.js` |
| Mi historia | `src/components/Historia.astro` |
| Proyectos interactivos | `src/components/Walmart.astro`, `BetaBank.astro`, `Nova.astro` |
| Foto y CV | `public/` |

## Publicación

Cada cambio que llega a `main` construye el sitio y lo publica en GitHub Pages con el flujo de `.github/workflows/publicar.yml`.

## Datos de las piezas interactivas

Los JSON de `src/data/` y las portadas salen de los repositorios de cada proyecto. Para regenerarlos se necesita Python con pandas y scikit-learn 1.9.1:

```bash
python datos/exportar_beta_bank.py "<ruta>/tripleten-data-science/Sprint 11 - Proyecto 11"
python datos/exportar_nova.py "<ruta>/nova-analytics-project"
python datos/exportar_miniaturas.py "<ruta>/tripleten-data-science"
bash datos/exportar_commits.sh     # actualiza el mapa de GitHub
```

Los dos primeros se detienen si las cifras no coinciden con las publicadas en cada proyecto.
