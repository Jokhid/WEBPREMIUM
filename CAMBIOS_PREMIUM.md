# Cambios aplicados

Se ha convertido la web en una versión orientada a interacción premium:

- Migración de `motion/react` a `framer-motion`.
- Integración de Lenis para scroll suave con inercia.
- Sistema de animación global con física de muelle.
- Reveals de sección tipo telón mediante máscaras, evitando fades genéricos.
- Microinteracciones en navegación, botones, tarjetas, enlaces, acordeón FAQ y formulario.
- Eliminación de gradientes decorativos, ruido y texturas. Solo se mantiene degradado funcional a negro sobre imágenes para legibilidad.
- Reorganización visual con más espacio en blanco, sombras limpias, bordes suaves y ritmo editorial.
- Validado con `npm run lint` y `npm run build`.

## Comandos

```bash
npm install
npm run dev
npm run build
```

## Dependencias añadidas

- `framer-motion`
- `lenis`

## Archivos principales modificados

- `src/App.tsx`
- `src/index.css`
- `package.json`
- `package-lock.json`
