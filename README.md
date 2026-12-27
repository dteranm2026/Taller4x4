# Emotor 4x4 · Sitio web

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
| Nombre, teléfono, WhatsApp, correo, dirección, horario, año de fundación, redes | `TALLER` |
| Ubicación del mapa (latitud y longitud) | `TALLER.ubicacion` |
| Envío directo de cotizaciones al correo (Formspree, opcional) | `TALLER.formulario` |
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

## Cotizaciones por correo

Las cotizaciones van a `taller@emotor4x4.com`. Sin configuración, el botón **Enviar por correo** abre el programa
de correo del cliente con el mensaje listo. Para que lleguen directo desde la página:

1. Crea una cuenta gratis en [Formspree](https://formspree.io) con `taller@emotor4x4.com`.
2. Crea un formulario y copia su URL (`https://formspree.io/f/xxxx`).
3. Pégala en `TALLER.formulario` dentro de `src/app/data/taller.ts`.

## Ícono

`public/icono.svg` es un dibujo original de una camioneta 4x4 (no usa el logo de ninguna marca).
También hay `favicon.ico`, `apple-touch-icon.png` (180 px) e `icono-512.png`.
