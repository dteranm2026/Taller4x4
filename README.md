# Taller 4x4 Jeep · Sitio web

Página de una sola vista para un taller especializado en Jeep y 4x4 en Lima: servicios, marcas,
nuestro taller, opiniones, cotizador en 3 pasos, ubicación con mapa y galería del **Proyecto Dunas**.

Hecho con **Angular 22** (componentes standalone, signals y control flow `@if`/`@for`), SCSS y fuentes
autoalojadas con Fontsource (Big Shoulders Display, Barlow, IBM Plex Mono).

## Requisitos

- Node.js 20.19 o superior (probado con Node 22)
- npm

## Uso

```bash
npm install
npm start          # servidor local en http://localhost:4200
npm run build      # versión de producción en dist/taller-web/browser
```

Para publicar en una subcarpeta (por ejemplo GitHub Pages) compila con rutas relativas:

```bash
npx ng build --base-href ./
```

## Dónde editar el contenido

Todo el texto y los datos están en **`src/app/data/taller.ts`**:

| Qué | Constante |
|---|---|
| Nombre, teléfono, WhatsApp, correo, dirección, horario, año de fundación, mapa, redes | `TALLER` |
| Servicios (mecánica y off-road) | `SERVICIOS` |
| Marcas de vehículos y de repuestos | `MARCAS_VEHICULO`, `MARCAS_REPUESTOS` |
| Modelos del cotizador | `MODELOS` |
| Cifras de "Nuestro taller" | `FORTALEZAS` |
| Fotos del local | `FOTOS_TALLER` (archivos en `public/taller/`) |
| Opiniones de Google | `OPINIONES` |
| Proyecto Dunas (ficha, fotos y videos) | `PROYECTO_DUNAS` (archivos en `public/dunas/`) |

> ⚠️ Los valores marcados con `SUPUESTO` son de ejemplo y deben reemplazarse antes de publicar.
> Mientras `FOTOS_TALLER` y `OPINIONES` estén vacíos, la página muestra espacios marcados como pendientes.

## Estructura

```
src/app/
├── data/taller.ts            # contenido editable
└── components/
    ├── header/               # menú y teléfono
    ├── hero/                 # portada con video, WhatsApp y llamada
    ├── marcas/               # marcas atendidas + cinta de repuestos
    ├── servicios/            # tarjetas de servicios y nota de cotización
    ├── experiencia/          # franja "desde"
    ├── nuestro-taller/       # fotos del local y fortalezas
    ├── opiniones/            # reseñas de Google
    ├── cotizacion/           # cotizador en 3 pasos (WhatsApp o correo)
    ├── ubicacion/            # dirección, horario y mapa
    ├── cta-final/            # llamado a agendar
    ├── galeria-dunas/        # Proyecto Dunas
    └── footer/               # pie y botón flotante de WhatsApp
```

El cotizador no necesita servidor: arma el mensaje y abre WhatsApp (`wa.me`) o el correo del cliente.
