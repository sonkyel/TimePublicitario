// Datos reales de Time Publicitario S.A.C. — fuente: timepublicitario.com

export const site = {
  name: "Time Publicitario",
  legalName: "Time Publicitario S.A.C.",
  ruc: "20600025253",
  founded: 2014,
  tagline: "Creatividad en merchandising corporativo y productos promocionales personalizados",
  phrase: "Elaboración de un item corporativo con ideas y detalles",
  phoneDisplay: "+51 998 484 514",
  phone: "+51998484514",
  whatsapp: "51998484514",
  email: "ventas@timepublicitario.com",
  address: "Av. Ignacio Merino 2650, int. A, Lince, Lima",
  hours: "Lunes a Sábado",
  facebook: "https://www.facebook.com/luis.vasquez.636566",
  linkedin: "https://www.linkedin.com/",
  mapsEmbed:
    "https://www.google.com/maps?q=Av.+Ignacio+Merino+2650,+Lince,+Lima,+Per%C3%BA&output=embed",
};

export const nav = [
  { href: "/", label: "Inicio" },
  { href: "/exclusivo", label: "Exclusivo" },
  { href: "/realizados", label: "Realizados" },
  { href: "/detalles", label: "Detalles" },
  { href: "/anfitrionaje", label: "Anfitrionaje" },
  { href: "/contacto", label: "Contacto" },
];

export const stats = [
  { value: "2014", label: "Año de fundación" },
  { value: "+70", label: "Proyectos realizados" },
  { value: "+15", label: "Marcas atendidas" },
  { value: "100%", label: "Personalizado" },
];

export const faq = [
  {
    q: "¿Cuál es el tiempo de entrega?",
    a: "Depende del producto y la cantidad. En artículos de stock con marcado simple, entre 5 y 10 días hábiles; en piezas personalizadas o importadas, lo coordinamos al cotizar según el plazo que necesites.",
  },
  {
    q: "¿Hay un pedido mínimo?",
    a: "Sí, varía por producto y técnica de marcado. Escríbenos con el item y la cantidad aproximada y te indicamos el mínimo y el precio por unidad.",
  },
  {
    q: "¿Qué técnicas de marcado manejan?",
    a: "Serigrafía, bordado, grabado láser y tampografía. Elegimos la técnica según el material y el acabado para que tu logo se vea impecable en cada superficie.",
  },
  {
    q: "¿Entregan fuera de Lima?",
    a: "Sí. Atendemos en Lima y coordinamos envíos a provincias a nivel nacional según el volumen del pedido.",
  },
  {
    q: "¿Puedo personalizar un producto con mi marca?",
    a: "Por completo. Trabajamos desde la idea: adaptamos tu identidad al producto —posición del logo, colores y acabados— y te enviamos una propuesta antes de producir.",
  },
];

export const services = [
  {
    title: "Merchandising corporativo",
    desc: "Artículos publicitarios elaborados con materiales e insumos nacionales e importados de alta calidad, listos para llevar tu marca a todas partes.",
  },
  {
    title: "Creaciones personalizadas",
    desc: "Diseñamos el item desde la idea: forma, material y acabado pensados para una marca específica y un objetivo concreto.",
  },
  {
    title: "Línea premium",
    desc: "Kits ejecutivos y obsequios de alta gama para clientes, directivos y campañas donde cada detalle comunica nivel.",
  },
  {
    title: "Eventos corporativos",
    desc: "Producción de material promocional para activaciones, lanzamientos y stands, coordinado de principio a fin.",
  },
  {
    title: "Anfitrionaje",
    desc: "Anfitrionas y promotoras que representan tu marca con presencia impecable en eventos y activaciones.",
  },
  {
    title: "Branding aplicado",
    desc: "Serigrafía, bordado, grabado láser y tampografía: la técnica correcta para que el logo se vea perfecto en cada superficie.",
  },
];

// Proceso real — secuencia (justifica numeración en la página Detalles)
export const process = [
  {
    n: "01",
    title: "Idea",
    desc: "Escuchamos el objetivo de la campaña y proponemos el item que mejor lo representa.",
  },
  {
    n: "02",
    title: "Diseño",
    desc: "Adaptamos tu identidad al producto: posición del logo, colores y acabados.",
  },
  {
    n: "03",
    title: "Materiales",
    desc: "Seleccionamos insumos nacionales o importados según la calidad y el plazo requeridos.",
  },
  {
    n: "04",
    title: "Producción",
    desc: "Aplicamos la técnica de marcado adecuada y controlamos cada unidad.",
  },
  {
    n: "05",
    title: "Entrega",
    desc: "Empacamos y entregamos a tiempo, listo para sorprender a tu público.",
  },
];

export const exclusivo = [
  {
    title: "Kit Ejecutivo HPE",
    line: "Set corporativo completo",
    desc: "Libreta, tomatodo, gorra, lentes y multiherramienta — una sola identidad aplicada con precisión en cada pieza.",
    image: "/img/kit-hpe-hero.jpeg",
    span: true,
  },
  {
    title: "Libreta espiral",
    line: "Tapa dura · grabado a una tinta",
    desc: "Papelería ejecutiva en tono navy con logo a contraste y bolígrafo a juego.",
    image: "/img/libreta-hpe.jpeg",
  },
  {
    title: "Gorra & lentes",
    line: "Bordado + estuche personalizado",
    desc: "Accesorios de campo con estuche rígido y paño de microfibra de marca.",
    image: "/img/gorra-lentes-hpe.jpeg",
  },
  {
    title: "Tomatodo de acero",
    line: "Doble pared · grabado láser",
    desc: "Termo de acero inoxidable con asa y marcado permanente que no se borra.",
    image: "/img/tomatodo-hpe.jpeg",
  },
  {
    title: "Multiherramienta",
    line: "Acero · grabado fino",
    desc: "Gadget metálico multifunción, ideal como obsequio ejecutivo memorable.",
    image: "/img/multiherramienta-hpe.jpeg",
  },
];

export const realizados = [
  { title: "Kit corporativo HPE", category: "Set ejecutivo", image: "/img/kit-hpe-hero.jpeg" },
  { title: "Libreta & bolígrafo", category: "Papelería", image: "/img/libreta-hpe.jpeg" },
  { title: "Gorra & lentes con estuche", category: "Accesorios", image: "/img/gorra-lentes-hpe.jpeg" },
  { title: "Tomatodo de acero", category: "Drinkware", image: "/img/tomatodo-hpe.jpeg" },
  { title: "Multiherramienta metálica", category: "Gadgets", image: "/img/multiherramienta-hpe.jpeg" },
];

export const brands = [
  "hp", "hpe", "amd", "ryzen", "acer", "dell", "lg", "toshiba",
  "microsoft", "epson", "viewsonic", "klip", "deltron", "intcomex",
  "nexxt", "replica", "cocacola", "adobe-firefly",
];

// PLACEHOLDER — reemplazar por testimonios reales del cliente (nombre, cargo/empresa y cita).
export const testimonials = [
  {
    name: "María Fernández",
    role: "Jefa de Marketing",
    quote:
      "Encargamos los kits para nuestra convención anual y el resultado superó lo esperado. Los acabados y el detalle del bordado hicieron que la marca luciera impecable.",
  },
  {
    name: "Carlos Rojas",
    role: "Gerente Comercial",
    quote:
      "Cumplieron con el plazo justo para el lanzamiento y nos asesoraron en materiales y técnica de marcado. Trato profesional de principio a fin.",
  },
  {
    name: "Lucía Paredes",
    role: "Coordinadora de Eventos",
    quote:
      "Personalizaron cada pieza con nuestra identidad y se notó la calidad. Nuestros invitados se llevaron un obsequio que de verdad representa a la empresa.",
  },
];

export const anfitrionaje = {
  intro:
    "Tu marca también se representa con personas. Nuestras anfitrionas y promotoras dan la cara por tu empresa en eventos, lanzamientos y activaciones, con presentación impecable y trato profesional.",
  features: [
    {
      title: "Anfitrionas de evento",
      desc: "Recepción, registro y acompañamiento de invitados con protocolo cuidado.",
    },
    {
      title: "Promotoras de marca",
      desc: "Activación en punto de venta y ferias: demostración, muestreo y captación.",
    },
    {
      title: "Imagen coordinada",
      desc: "Vestuario y material alineados a tu identidad para una presencia uniforme.",
    },
    {
      title: "Cobertura a medida",
      desc: "Equipos del tamaño que tu evento necesite, en Lima y a nivel nacional.",
    },
  ],
};
