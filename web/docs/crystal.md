# B de cristal de la portada

El código editable está en `src/crystal.js` y la distribución para el navegador en `static/assets/crystal/`. El sitio carga estos recursos solo en las dos portadas. Si WebGL 2 no está disponible, utiliza los 72 fotogramas de spin.webp en una cuadrícula de 9 × 8. Sin JavaScript se conserva front.webp.

Para cambiar el código del visor, desde web con las dependencias del generador ya instaladas:

```sh
npm install --no-save --package-lock=false three@0.170.0 esbuild@0.28.2
npx esbuild src/crystal.js --bundle --minify --outfile=static/assets/crystal/glass.js
npm run build
```

Comprueba las rutas / y /en/ con ratón, teclado y gesto horizontal. Verifica el giro, la pausa, la vuelta al frente y el enlace al catálogo. Conserva la licencia de Three.js junto al paquete.
