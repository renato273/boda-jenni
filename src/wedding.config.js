// ============================================================
//  CONTENIDO DE LA INVITACIÓN
//  Edita este archivo para cambiar nombres, fechas, lugares, etc.
//  No necesitas tocar los componentes.
// ============================================================

export const wedding = {
  couple: {
    bride: 'Jennifer',
    groom: 'Aldo',
    initials: 'A & J ♡',
  },

  date: {
    // Fecha/hora objetivo para la cuenta regresiva (zona Paraguay -03:00)
    iso: '2027-01-16T19:30:00-03:00',
    display: '16 · 01 · 2027',
    place: 'Asunción · Paraguay',
  },

  verse: {
    text: 'El amor todo lo cree, todo lo espera, todo lo soporta.',
    ref: '1 CORINTIOS 13:7',
  },

  blessing: {
    title: 'Con la bendición de Dios y la de nuestros padres',
    brideParentsLabel: 'Padres de la novia',
    brideParents: ['Arsenio Ferreira', 'María Mora'],
    groomParentsLabel: 'Padres del novio',
    groomParents: ['Pedro Fariña', 'Margarita Valdez'],
  },

  ceremony: {
    icon: '⛪',
    title: 'Ceremonia Religiosa',
    place: 'Parroquia Virgen del Loreto',
    address: 'Asunción · Paraguay',
    time: '19:30 hs',
    maps: 'https://www.google.com/maps/search/?api=1&query=Parroquia%20Virgen%20del%20Loreto',
  },

  reception: {
    icon: '🥂',
    title: 'Recepción de la Fiesta',
    place: 'Cooperativa Aviadores del Chaco',
    address: 'Ruta Luque, camino a San Bernardino',
    time: '21:00 hs',
    maps: 'https://maps.app.goo.gl/T3NACtSyRKBsYSPt8',
  },

  dressCode: {
    title: 'Elegante',
    note: 'Nos encantará verte con un look elegante para acompañar la armonía de nuestra celebración.',
  },

  rsvp: {
    whatsapp: 'https://wa.me/595982779577',
    phoneDisplay: '+595 982 779 577',
    message:
      'Para nosotros será una alegría enorme compartir este día contigo. Ayúdanos confirmando tu asistencia.',
  },

  gift: {
    title: 'Nuestro mejor regalo eres tú',
    line1:
      'Nuestro mejor regalo es tu presencia. Solo queremos que nos acompañes y celebres con nosotros.',
    line2: 'Gracias por ser parte de este momento tan especial. ♡',
  },

  song: {
    title: 'Perfect',
    artist: 'Ed Sheeran',
    // Coloca el archivo en public/music/perfect.mp3
    src: '/music/perfect.mp3',
    youtube: 'https://youtu.be/2Vv-BfVoq4g',
  },

  // Foto principal del hero. Ej: '/photos/hero.jpg'. null => skeleton.
  heroPhoto: '/photos/hero.jpeg',

  // Galería "Nuestra historia". Déjalo vacío para mostrar skeletons.
  // Cuando tengas las fotos, colócalas en public/photos/ y agrega rutas:
  // ['/photos/1.jpg', '/photos/2.jpg', ...]
  photos: ['/photos/novios-1.jpeg'],

  galleryCaptions: [
    'Un pequeño detalle de un amor que elegimos cuidar para siempre.',
  ],
}

export default wedding
