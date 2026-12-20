# Web de Berceon (berceon.es)

Generador estático propio, sin framework. La salida se escribe en `../berceon/`, que es la carpeta que publica Render. **La carpeta `berceon/` no se edita a mano**: se regenera con `npm run build` y se confirma en git (Render no ejecuta ninguna compilación).

## Uso

```bash
npm install
npm run build      # genera ../berceon (sin borradores)
npm run preview    # genera .preview con los borradores del Journal (no se publica)
node tests/serve.mjs ../berceon 4173   # servidor local
node tests/check.cjs http://localhost:4173 ../../berceon   # pruebas (Playwright + axe)
```

## Estructura

| Ruta | Qué contiene |
| --- | --- |
| `src/styles.css` | Sistema de diseño: tokens (color, tipografía, espacio, forma) y componentes |
| `src/components.mjs` | Componentes reutilizables: logotipo, monogramas, etiquetas de estado, botones y visuales propios |
| `src/layout.mjs` | Cabecera, menú de productos, pie, metadatos, Open Graph, hreflang y datos estructurados |
| `src/pages.mjs` | Plantillas de cada página |
| `src/i18n/es.mjs`, `en.mjs` | Todos los textos. Añadir `pt.mjs` y el código en `LANGS` (build.mjs) activa el portugués |
| `content/journal/<idioma>/*.md` | Artículos del Journal en Markdown con cabecera YAML |
| `static/` | Tipografías Inter y Plus Jakarta Sans (SIL OFL), iconos, imagen social y capturas |
| `tests/` | Servidor local, pruebas automáticas, capturas y generación de iconos |

## Journal

Cada artículo es un archivo Markdown con esta cabecera:

```yaml
---
title: "Título"
description: "Resumen para buscadores (140–160 caracteres)"
date: 2027-01-12
category: negocio   # negocio, finanzas-operaciones, fintech, ia, automatizacion, productividad, producto-tecnologia, ideas
tags: [uno, dos]
draft: true          # mientras sea true NO se publica
lead: "Entradilla"
sources:
  - { title: "Documento", publisher: "Organismo", url: "https://…", accessed: 2026-12-16 }
---
```

Las referencias `[1]`, `[2]` del texto enlazan con la lista de fuentes. **Para publicar un artículo**: revisarlo, cambiar `draft: false`, ejecutar `npm run build` y confirmar. Mientras `draft` sea `true` solo aparece en la vista previa (`npm run preview`), marcada como borrador y sin indexar. El generador crea la portada, las páginas de categoría y etiqueta, el buscador, los artículos relacionados, el RSS (`/journal/feed.xml`) y el sitemap.

## Principios

- Sin cookies, sin analítica y sin recursos de terceros (la tipografía se sirve desde el propio dominio).
- Tres estados de producto y solo tres: Funcional, Prototipo, Línea futura.
- Las únicas demostraciones enlazadas son las públicas (`core.berceon.es`, `flow.berceon.es`, `desk-demo.berceon.es`), que solo contienen datos ficticios. El estado de cada línea y las URL de las demos están en `src/components.mjs` (`STATUS`, `DEMOS`).
- Objetivos medidos en cada cambio: Lighthouse ≥ 95, sin incidencias de axe, sin desbordamiento horizontal a 390, 768 y 1440 px.

## Demo de Berceon Desk (`desk-demo/`)

`desk-demo/` contiene la demostración pública de Berceon Desk ya compilada: datos ficticios y un servidor simulado en el navegador, sin cuentas ni conexiones. **No se edita a mano** y berceon.es no la publica, porque Render publica solo `berceon/`. Se sirve en `https://desk-demo.berceon.es/`, como un segundo sitio estático de Render con directorio de publicación `desk-demo`.

Para regenerarla desde el repositorio de Desk (rama del modo demostración):

```bash
npm run test:demo                       # compila y prueba (incluye la búsqueda de nombres reales)
rm -rf ../antonioberce/desk-demo && cp -r dist-demo ../antonioberce/desk-demo
```
