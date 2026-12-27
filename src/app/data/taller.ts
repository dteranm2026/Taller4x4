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
  direccion: 'Lima, Perú',                   // SUPUESTO: dirección exacta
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

// SUPUESTO: reemplazar por fotos reales del local (en public/taller/)
export const FOTOS_TALLER: { src: string; alt: string; pie: string }[] = [];

// SUPUESTO: pegar aquí 3 opiniones reales de Google. No inventar.
export const OPINIONES: { nombre: string; texto: string }[] = [];

export interface MediaDunas { tipo: 'foto' | 'video'; src: string; poster?: string; alt: string; }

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
    { tipo: 'foto', src: 'dunas/foto-1.jpg', alt: 'Jeep sobre la cima de una duna' },
    { tipo: 'foto', src: 'dunas/foto-2.jpg', alt: 'Caravana de camionetas 4x4 al pie de las dunas' },
    { tipo: 'foto', src: 'dunas/foto-4.jpg', alt: 'Dos 4x4 recorriendo las dunas' },
    { tipo: 'video', src: 'dunas/video-1.mp4', poster: 'dunas/video-1-poster.jpg', alt: 'Video del recorrido en dunas 1' },
    { tipo: 'video', src: 'dunas/video-2.mp4', poster: 'dunas/video-2-poster.jpg', alt: 'Video del recorrido en dunas 2' },
    { tipo: 'video', src: 'dunas/video-3.mp4', poster: 'dunas/video-3-poster.jpg', alt: 'Video del recorrido en dunas 3' },
  ] as MediaDunas[],
};

export const NAV = [
  ['inicio', 'Inicio'], ['marcas', 'Marcas'], ['servicios', 'Servicios'], ['taller', 'Nuestro taller'],
  ['cotizacion', 'Cotizar'], ['ubicacion', 'Ubicación'], ['dunas', 'Proyectos'],
];
