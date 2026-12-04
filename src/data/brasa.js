// Contenido de BRASA — Burgers & Smoke. Todo el texto comercial vive acá.

export const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`

export const BUSINESS = {
  name: 'BRASA',
  tagline: 'Burgers & Smoke',
  address: 'Av. Warnes 1188',
  area: 'Villa Crespo, CABA',
  mapsQuery: 'Av. Warnes 1188, Villa Crespo, Buenos Aires',
  phone: '+54 11 4855-1188',
  phoneHref: 'tel:+541148551188',
  whatsapp: '5491155501188',
  email: 'hola@brasaburgers.com.ar',
  instagram: 'https://instagram.com/brasa.burgers',
  tiktok: 'https://tiktok.com/@brasa.burgers',
  facebook: 'https://facebook.com/brasa.burgers',
  youtube: 'https://youtube.com/@brasa.burgers',
  freeDeliveryFrom: 30000,
  deliveryFee: 2500,
  // El ahumador se enciende todos los días a las 5:30
  smokerLitAt: { h: 5, m: 30 },
}

export const NAV_LINKS = [
  { href: '#destacadas', label: 'Destacadas' },
  { href: '#menu', label: 'Menú' },
  { href: '#ahumados', label: 'Ahumados' },
  { href: '#historia', label: 'Historia' },
  { href: '#opiniones', label: 'Opiniones' },
  { href: '#visitanos', label: 'Visitanos' },
]

export const PRODUCTS = [
  // Smash
  {
    id: 'la-brasa',
    category: 'smash',
    name: 'La Brasa',
    description:
      'Doble smash de 90 g con costra crocante, cheddar fundido, cebolla caramelizada al bourbon, pepinos de la casa y salsa Brasa.',
    price: 14900,
    image: '1607013251379-e6eecfffe234',
    tag: 'La de la casa',
  },
  {
    id: 'doble-humo',
    category: 'smash',
    name: 'Doble Humo',
    description:
      'Dos medallones smash, panceta ahumada por nosotros, pastrami de 10 horas, provoleta y mostaza de miel quemada.',
    price: 17500,
    image: '1553979459-d2229ba7433b',
    tag: 'La más pedida',
  },
  {
    id: 'cheese-smash',
    category: 'smash',
    name: 'Cheese Smash',
    description:
      'Un medallón de 120 g aplastado en plancha a 280 °C, doble cheddar, cebolla cruda, ketchup y mostaza. La de siempre.',
    price: 11900,
    image: '1572802419224-296b0aeee0d9',
  },
  {
    id: 'fuego-verde',
    category: 'smash',
    name: 'Fuego Verde',
    description:
      'Smash doble, jalapeños asados a la leña, pepper jack, guacamole con chipotle y lechuga crocante.',
    price: 15200,
    image: '1568901346375-23c9450c58cd',
    spicy: true,
    tag: 'Pica en serio',
  },
  {
    id: 'la-criolla',
    category: 'smash',
    name: 'La Criolla',
    description:
      'Smash doble con provoleta a la plancha, chimichurri de la casa, morrón asado y huevo frito de yema blanda.',
    price: 15800,
    image: '1586190848861-99aa4a171e90',
  },
  // Ahumados
  {
    id: 'pulled-pork',
    category: 'ahumados',
    name: 'Pulled Pork',
    description:
      'Bondiola ahumada 12 horas y deshilachada a mano, coleslaw de repollo morado y barbacoa de quebracho en pan brioche.',
    price: 15500,
    image: '1606755962773-d324e0a13086',
    focus: 'object-[50%_70%]',
    tag: '12 h de humo',
  },
  {
    id: 'brisket-melt',
    category: 'ahumados',
    name: 'Brisket Melt',
    description:
      'Brisket de 14 horas en láminas gruesas, cheddar ahumado y pickles de cebolla morada en pan de masa madre tostado.',
    price: 18900,
    image: '1594212699903-ec8a3eca50f5',
    tag: 'Hasta agotar',
  },
  {
    id: 'costillas',
    category: 'ahumados',
    name: 'Costillas de cerdo',
    description:
      'Media costillar ahumado 6 horas en leña de manzano, glaseado de miel y chipotle. Con papas Brasa.',
    price: 19500,
    image: '1544025162-d76694265947',
  },
  {
    id: 'tabla-humo',
    category: 'ahumados',
    name: 'Tabla Humo para dos',
    description:
      'Brisket, costillas, pulled pork, chorizo ahumado, pickles, pan de campo y dos guarniciones a elección.',
    price: 42000,
    image: '1555939594-58d7cb561ad1',
    tag: 'Para compartir',
  },
  // Para acompañar
  {
    id: 'papas-brasa',
    category: 'acompañar',
    name: 'Papas Brasa',
    description: 'Bastón cortado a mano, doble cocción, sal de humo y alioli de ajo asado.',
    price: 6200,
    image: '1541592106381-b31e9677c0e5',
  },
  {
    id: 'papas-dirty',
    category: 'acompañar',
    name: 'Papas Dirty',
    description: 'Papas Brasa con salsa de cheddar, panceta crocante, verdeo y pulled pork por encima.',
    price: 8900,
    image: '1573080496219-bb080dd4f877',
  },
  {
    id: 'aros',
    category: 'acompañar',
    name: 'Aros de cebolla',
    description: 'Rebozados en cerveza stout, con mayonesa de chipotle.',
    price: 7400,
  },
  {
    id: 'mac',
    category: 'acompañar',
    name: 'Mac & cheese ahumado',
    description: 'Tres quesos, gratinado al fuego y crocante de panko con manteca de humo.',
    price: 8200,
  },
  {
    id: 'coleslaw',
    category: 'acompañar',
    name: 'Coleslaw de la casa',
    description: 'Repollo blanco y morado, zanahoria, mayonesa de limón y semillas de mostaza.',
    price: 4500,
  },
  // Bebidas
  {
    id: 'ipa',
    category: 'bebidas',
    name: 'IPA Brasa tirada',
    description: 'Pinta de IPA de una cervecería de Chacarita, hecha para nosotros. Cítrica y amarga.',
    price: 6500,
  },
  {
    id: 'stout',
    category: 'bebidas',
    name: 'Stout de humo',
    description: 'Pinta. Notas de café, cacao y malta ahumada en nuestro propio ahumador.',
    price: 6800,
  },
  {
    id: 'limonada',
    category: 'bebidas',
    name: 'Limonada de jengibre',
    description: 'Limón exprimido, jengibre fresco y romero quemado. 500 ml.',
    price: 4800,
  },
  {
    id: 'gaseosa',
    category: 'bebidas',
    name: 'Gaseosa',
    description: 'Línea Coca-Cola, lata de 354 ml.',
    price: 3500,
  },
  // Postres
  {
    id: 'brownie',
    category: 'postres',
    name: 'Brownie a las brasas',
    description: 'Tibio, sellado en la parrilla, con helado de dulce de leche y sal en escamas.',
    price: 7200,
  },
  {
    id: 'banana',
    category: 'postres',
    name: 'Banana flambeada',
    description: 'Caramelizada con ron, crumble de avena y crema batida.',
    price: 6900,
  },
]

export const CATEGORIES = [
  { id: 'smash', label: 'Smash burgers', note: 'Pan brioche de masa madre, horneado cada mañana. Sumá un medallón extra por $3.200.' },
  { id: 'ahumados', label: 'Ahumados', note: 'Salen del ahumador a las 12:00. Cuando se terminan, se terminan.' },
  { id: 'acompañar', label: 'Para acompañar', note: 'Todas las guarniciones son aptas para compartir.' },
  { id: 'bebidas', label: 'Bebidas', note: 'Las pintas tiradas están disponibles solo para consumo en el local y retiro.' },
  { id: 'postres', label: 'Postres', note: 'Se terminan en el fuego, igual que todo lo demás.' },
]

export const FEATURED_IDS = ['doble-humo', 'fuego-verde', 'pulled-pork']

export const CUTS = [
  {
    id: 'brisket',
    name: 'Brisket',
    hours: 14,
    temp: 110,
    wood: 'Quebracho blanco',
    image: '1529692236671-f1f6cf9683ba',
    description:
      'Pecho de novillo de 6 kg con rub de pimienta negra gruesa y sal parrillera. Entra al ahumador a las 22 h, descansa envuelto en papel de carnicero y se corta a cuchillo frente a vos.',
    productId: 'brisket-melt',
  },
  {
    id: 'pulled-pork',
    name: 'Pulled pork',
    hours: 12,
    temp: 115,
    wood: 'Quebracho y manzano',
    image: '1558030006-450675393462',
    description:
      'Bondiola entera, untada con mostaza y nuestro rub de pimentón ahumado y azúcar mascabo. Se rocía con sidra cada dos horas hasta que se deshace con un tenedor.',
    productId: 'pulled-pork',
  },
  {
    id: 'costillas',
    name: 'Costillas',
    hours: 6,
    temp: 120,
    wood: 'Manzano',
    image: '1544025162-d76694265947',
    description:
      'Costillar de cerdo de corte St. Louis. Tres horas de humo limpio, dos envueltas con manteca y miel, y una última hora para que el glaseado de chipotle se pegue.',
    productId: 'costillas',
  },
  {
    id: 'chorizo',
    name: 'Chorizo ahumado',
    hours: 3,
    temp: 90,
    wood: 'Quebracho colorado',
    image: '1555939594-58d7cb561ad1',
    description:
      'Lo hace para nosotros un carnicero de Mataderos con 40 años de oficio: cerdo y vaca, ajo y pimentón. Lo ahumamos en frío y lo terminamos sobre la brasa.',
    productId: 'tabla-humo',
  },
]

export const TIMELINE = [
  { year: '2016', text: 'Una parrilla prestada y un gazebo en la feria de San Telmo. Vendíamos 40 hamburguesas por domingo.' },
  { year: '2018', text: 'Compramos un food truck usado y lo bautizamos La Brasita. Recorrimos festivales de Buenos Aires a Rosario.' },
  { year: '2021', text: 'Abrimos el local de Villa Crespo, en un ex taller mecánico con techo de chapa y paredes de ladrillo.' },
  { year: '2024', text: 'Llegó La Negra, un ahumador offset de 1.000 litros soldado a mano en Avellaneda. Desde entonces no se apagó.' },
]

export const REVIEWS = [
  {
    name: 'Lucía Fernández',
    source: 'Google',
    rating: 5,
    text: 'El brisket es de otro planeta. Se corta con la mirada, tiene un anillo de humo rosado perfecto y la costra de pimienta le da todo. Volví tres viernes seguidos.',
    featured: true,
  },
  {
    name: 'Tomás Riquelme',
    source: 'Instagram',
    rating: 5,
    text: 'La Doble Humo es la mejor smash que comí en Buenos Aires. Bordes crocantes, jugosa al medio, y esa mostaza de miel quemada…',
  },
  {
    name: 'Carolina Paz',
    source: 'Google',
    rating: 5,
    text: 'Pedimos la Tabla Humo para dos y comimos tres. Atención cálida, música buena y el patio con el ahumador a la vista es un show.',
  },
  {
    name: 'Martín Gómez',
    source: 'PedidosYa',
    rating: 4,
    text: 'Llegó caliente y bien armada, cosa rara con las smash. Las papas dirty son una locura. Le resto una estrella porque el brisket ya estaba agotado a las 21.',
  },
  {
    name: 'Sofía Herrera',
    source: 'Google',
    rating: 5,
    text: 'Fuimos por el pulled pork y terminamos pidiendo el brownie a las brasas dos veces. El lugar tiene una onda única.',
  },
]

// 0 = domingo
export const HOURS = [
  { day: 'Lunes', dow: 1, slots: [] },
  { day: 'Martes', dow: 2, slots: [['19:00', '24:00']] },
  { day: 'Miércoles', dow: 3, slots: [['19:00', '24:00']] },
  { day: 'Jueves', dow: 4, slots: [['19:00', '24:00']] },
  { day: 'Viernes', dow: 5, slots: [['12:00', '15:30'], ['19:00', '25:00']] },
  { day: 'Sábado', dow: 6, slots: [['12:00', '15:30'], ['19:00', '25:00']] },
  { day: 'Domingo', dow: 0, slots: [['12:00', '17:00']] },
]

export const PROMOS = [
  'Martes de doble: la smash doble al precio de la simple',
  'Jueves de brisket: 20% off en la Tabla Humo',
  'Envío gratis en Villa Crespo, Palermo y Almagro desde $30.000',
  'Domingo al mediodía: costillas + pinta por $24.000',
]

export const formatPrice = (n) =>
  new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(n)

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id)
