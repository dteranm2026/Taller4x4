// Contenido del sitio. Todo lo marcado con SUPUESTO es de ejemplo: reemplazar por los datos reales.
export const TALLER = {
  nombre: 'Emotor 4x4',
  eslogan: 'Especialistas en mantenimiento y preparación 4x4 para Jeep',
  telefono: '+51 930 211 263',
  whatsapp: '51930211263',                   // solo dígitos, con código de país
  correo: 'taller@emotor4x4.com',            // aquí llegan las cotizaciones
  // Envío directo de cotizaciones sin abrir el correo del cliente: crear un formulario gratis en
  // https://formspree.io con taller@emotor4x4.com y pegar aquí su URL (https://formspree.io/f/xxxx).
  // Si queda vacío, el botón abre el programa de correo del cliente con el mensaje listo.
  formulario: '',
  direccion: 'Ate, Lima, Perú',
  horario: [
    ['Lunes a viernes', '8:30 a 18:00'],
    ['Sábado', '8:30 a 14:00'],
    ['Domingo', 'Cerrado'],
  ],
  desde: '2020',
  ubicacion: { lat: -12.0244244, lng: -76.9367376, zoom: 17 }, // ubicación del taller en Google Maps
  resenasUrl: '',                            // SUPUESTO: enlace a las reseñas de Google
  facebook: '',                              // SUPUESTO
  instagram: '',                             // SUPUESTO
};

export const DESTACADOS = ['Diagnóstico con escáner', 'Mecánica original', 'Preparación off-road'];

export const MARCAS_VEHICULO = ['Jeep', 'Chrysler', 'Dodge', 'RAM']; // SUPUESTO: confirmar marcas que atienden
export const MARCAS_REPUESTOS = ['Mopar', 'Fox', 'Bilstein', 'ARB', 'Warn', 'Rough Country', 'BFGoodrich']; // SUPUESTO

export interface Servicio { titulo: string; descripcion: string; tipo: 'mecanica' | 'offroad'; }

export const SERVICIOS: Servicio[] = [
  { tipo: 'mecanica', titulo: 'Escáner y diagnóstico', descripcion: 'Lectura de fallas y diagnóstico computarizado del vehículo.' },
  { tipo: 'mecanica', titulo: 'Mantenimiento por kilometraje', descripcion: 'Aceite, filtros, bujías y revisión según el manual.' },
  { tipo: 'mecanica', titulo: 'Motor', descripcion: 'Reparación y puesta a punto del motor.' },
  { tipo: 'mecanica', titulo: 'Caja y transferencia', descripcion: 'Caja de cambios, caja de transferencia y diferenciales.' },
  { tipo: 'mecanica', titulo: 'Sistema eléctrico', descripcion: 'Baterías, luces, sensores y cableado.' },
  { tipo: 'mecanica', titulo: 'Enfriamiento', descripcion: 'Radiador, bomba de agua, termostato y mangueras.' },
  { tipo: 'mecanica', titulo: 'Frenos', descripcion: 'Pastillas, discos, líquido y revisión completa.' },
  { tipo: 'mecanica', titulo: 'Suspensión y dirección', descripcion: 'Amortiguadores, rótulas, terminales y alineamiento.' },
  { tipo: 'offroad', titulo: 'Kits de suspensión', descripcion: 'Instalación de lift kits y amortiguadores off-road.' },
  { tipo: 'offroad', titulo: 'Cambio de relación de diferenciales', descripcion: 'Relación de diferenciales adaptada a llantas más grandes y más fuerza en trocha.' },
  { tipo: 'offroad', titulo: 'Alineamiento 4x4', descripcion: 'Alineamiento para vehículos levantados y llantas grandes.' },
];

export const MODELOS = ['Wrangler TJ', 'Wrangler JK', 'Wrangler JL', 'Gladiator JT', 'Grand Cherokee', 'Cherokee', 'Compass', 'Renegade', 'Otro 4x4'];

export const FORTALEZAS = [
  { valor: '2020', titulo: 'Desde', texto: 'Año de fundación del taller.' },
  { valor: 'Jeep', titulo: 'Especialistas', texto: 'Trabajamos todos los modelos Jeep.' },
  { valor: 'Escáner', titulo: 'Diagnóstico preciso', texto: 'Encontramos la falla antes de cambiar piezas.' },
  { valor: '4x4', titulo: 'Preparación', texto: 'Dejamos tu Jeep listo para la trocha.' },
];

// Fotos reales del taller (archivos en public/taller/). forma: 'grande' ocupa 2x2, 'ancha' ocupa 2 columnas.
export const FOTOS_TALLER: { src: string; alt: string; pie: string; forma?: 'grande' | 'ancha' }[] = [
  { src: 'taller/taller-1.jpg', alt: 'Dos Jeep Wrangler sobre gatas en el taller', pie: 'Trabajo de suspensión', forma: 'grande' },
  { src: 'taller/taller-2.jpg', alt: 'Jeep Wrangler rojo en reparación', pie: 'Wrangler en servicio' },
  { src: 'taller/taller-5.jpg', alt: 'Mecánico armando un amortiguador', pie: 'Armado de amortiguadores' },
  { src: 'taller/taller-3.jpg', alt: 'Camionetas 4x4 dentro del taller', pie: 'Nuestro taller', forma: 'ancha' },
  { src: 'taller/taller-6.jpg', alt: 'Diferencial abierto sobre caballetes', pie: 'Diferenciales' },
  { src: 'taller/taller-7.jpg', alt: 'Cambio de frenos y suspensión delantera', pie: 'Frenos y suspensión' },
  { src: 'taller/taller-8.jpg', alt: 'Escáner de diagnóstico conectado a un Jeep', pie: 'Diagnóstico con escáner' },
  { src: 'taller/taller-4.jpg', alt: 'Jeep preparados con llanta de repuesto', pie: 'Jeeps preparados' },
];

// SUPUESTO: pegar aquí 3 opiniones reales de Google. No inventar.
export const OPINIONES: { nombre: string; texto: string }[] = [];

export interface MediaDunas { tipo: 'foto' | 'video'; src: string; poster?: string; alt: string; forma?: 'grande' | 'alta' | 'ancha'; }

export const PROYECTO_DUNAS = {
  titulo: 'Proyecto Dunas',
  descripcion: 'Salida a las dunas del desierto peruano con camionetas 4x4 preparadas. Así rinde un Jeep bien preparado en arena.',
  ficha: [ // SUPUESTO: completar con los componentes reales
    ['Vehículo', 'Jeep Wrangler JK'],
    ['Suspensión', 'Por confirmar'],
    ['Neumáticos', 'Por confirmar'],
    ['Equipamiento', 'Por confirmar'],
  ],
  media: [
    { tipo: 'foto', src: 'dunas/dunas-1.jpg', alt: 'Tres Jeep Wrangler bajando entre dunas', forma: 'grande' },
    { tipo: 'foto', src: 'dunas/dunas-2.jpg', alt: 'Jeep con bandera en la cima de una duna', forma: 'alta' },
    { tipo: 'foto', src: 'dunas/dunas-5.jpg', alt: 'Dos 4x4 recorriendo las dunas', forma: 'ancha' },
    { tipo: 'foto', src: 'dunas/dunas-3.jpg', alt: 'Jeep rojo y Jeep amarillo en la arena', forma: 'alta' },
    { tipo: 'foto', src: 'dunas/dunas-4.jpg', alt: 'Caravana de camionetas 4x4 en el desierto', forma: 'alta' },
    { tipo: 'foto', src: 'dunas/dunas-6.jpg', alt: 'Camionetas preparadas formadas al pie de una duna', forma: 'alta' },
    { tipo: 'video', src: 'dunas/video-1.mp4', poster: 'dunas/video-1-poster.jpg', alt: 'Jeep subiendo una duna' },
    { tipo: 'video', src: 'dunas/video-2.mp4', poster: 'dunas/video-2-poster.jpg', alt: 'Caravana 4x4 en las dunas' },
    { tipo: 'video', src: 'dunas/video-3.mp4', poster: 'dunas/video-3-poster.jpg', alt: 'Jeep en la cima de una duna' },
  ] as MediaDunas[],
};

export const NAV = [
  ['inicio', 'Inicio'], ['marcas', 'Marcas'], ['servicios', 'Servicios'], ['taller', 'Nuestro taller'],
  ['cotizacion', 'Cotizar'], ['ubicacion', 'Ubicación'], ['dunas', 'Proyectos'],
];
