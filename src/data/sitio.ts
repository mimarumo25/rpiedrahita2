import imagenEquipo from '../assets/equipo-rpiedrahita.jpg';

/** Constante global única para el WhatsApp corporativo (cambiar aquí actualiza todo el sitio). */
export const WHATSAPP_INDICATIVO = '57';
export const WHATSAPP_NUMERO = '3217295599';
export const WHATSAPP_TELEFONO_SCHEMA = `+${WHATSAPP_INDICATIVO}-${WHATSAPP_NUMERO.slice(0, 3)}-${WHATSAPP_NUMERO.slice(3)}`;
export const WHATSAPP_FORMATEADO = `+${WHATSAPP_INDICATIVO} ${WHATSAPP_NUMERO.slice(0, 3)} ${WHATSAPP_NUMERO.slice(3, 6)} ${WHATSAPP_NUMERO.slice(6, 8)} ${WHATSAPP_NUMERO.slice(8)}`;
export const WHATSAPP_HREF = `https://wa.me/${WHATSAPP_INDICATIVO}${WHATSAPP_NUMERO}`;

export const temporadaNavidad = {
  activa: true,
  etiquetaHero: 'Feliz Navidad - Próspero Año 2027',
  tituloSaludo: 'Nuestros mejores deseos en esta Navidad y un próspero 2027',
  mensajeSaludo:
    'En RPIEDRAHÍTA AUDITORES & ASOCIADOS S.A.S. agradecemos profundamente la confianza de nuestros clientes, aliados y equipo humano durante este 2026. Que esta época fortalezca sus proyectos y que el 2027 llegue lleno de bienestar, unión y grandes decisiones.',
} as const;

export const firma = {
  nombre: 'RPiedrahíta',
  nombreCompleto: 'RPIEDRAHÍTA AUDITORES & ASOCIADOS S.A.S.',
  anosExperiencia: 42,
  /** Fotografía oficial del equipo humano de la firma. */
  imagenNosotros: {
    src: imagenEquipo,
    alt: 'Equipo profesional y directivo de la firma RPIEDRAHÍTA AUDITORES & ASOCIADOS S.A.S.',
  },
  presentacion: [
    'Con más de cuarenta y dos (42) años de trayectoria profesional en la firma RPIEDRAHÍTA AUDITORES & ASOCIADOS S.A.S., acompañamos a las administraciones de las empresas en el Procesamiento Integral de la Contabilidad, Gestión de los Impuestos, BPO de Nómina, Revisoría Fiscal, Debida Diligencia, Auditoría Externa e Interna, con independencia, rigor técnico y visión estratégica.',
    'Con nuestra experiencia aportamos conocimiento especializado para suministrar a los clientes y grupos de interés información financiera, contable y fiscal confiable, fortalecer el control interno y apoyar las decisiones empresariales, fundamentadas en el cumplimiento de las disposiciones legales y normativas aplicables en Colombia.',
    'Somos un aliado fiable y estratégico para la transparencia, gestión responsable y la sostenibilidad empresarial.',
  ],
  asociacion: 'RPIEDRAHÍTA es miembro de la Asociación de Firmas Multinacionales de Servicios Profesionales LEA GLOBAL, fundada en el año 1999, la cual cuenta con más de doscientos cincuenta (250) miembros en todo el mundo.',
  contacto: {
    direccionLinea1: 'Edificio Bermora, Oficina 501',
    direccionLinea2: 'Carrera 50 N° 52 – 22, Pasaje Astoria',
    ciudad: 'Medellín, Colombia',
    telefonoFijo: '(+57) 604 448 93 90',
    telefonoFijoHref: 'tel:+576044489390',
    whatsapp: WHATSAPP_FORMATEADO,
    whatsappHref: WHATSAPP_HREF,
    whatsappMensaje: 'Hola, quisiera conocer más sobre los servicios de la firma RPiedrahíta para mi empresa.',
    email: 'contaduria@rpiedrahita.co',
    emailHref: 'mailto:contaduria@rpiedrahita.co',
    mapsEmbed: 'https://www.google.com/maps?q=Pasaje+Astoria+Carrera+50+52+Medellin&output=embed',
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=Pasaje+Astoria+Carrera+50+52+Medellin',
    redesSociales: [
      {
        nombre: 'Instagram',
        href: 'https://www.instagram.com/p/C7kjm7dRlBs/',
        icono: 'ph:instagram-logo-fill',
      },
      {
        nombre: 'Facebook',
        href: 'https://www.facebook.com/rpiedrahitacontadores',
        icono: 'ph:facebook-logo-fill',
      },
    ],
  },
} as const;

export const whatsappLink = `${firma.contacto.whatsappHref}?text=${encodeURIComponent(firma.contacto.whatsappMensaje)}`;

export const recursosTributarios = [
  {
    titulo: 'Calendario Tributario 2026',
    descripcion: 'Consulte y descargue las fechas clave y plazos de vencimiento de las obligaciones tributarias nacionales para el año 2026 en Colombia.',
    norma: 'Decreto 2229 del 22 de diciembre de 2023 (DUR 1625 de 2016)',
    href: '/CALENDARIO_rp.pdf',
    archivo: 'CALENDARIO_rp.pdf',
    icono: 'ph:calendar-check-duotone',
    acento: '#0070C0',
    etiqueta: 'PDF Descargable · Año 2026',
  },
  {
    titulo: 'Cartilla Tributaria 2026',
    descripcion: 'Guía práctica descargable de actualización tributaria y laboral para el año gravable 2026: UVT, renta, retenciones, sanciones y seguridad social.',
    norma: 'Res. DIAN 000238 de 2025 · Decretos 0572, 1469 y 1470 de 2025',
    href: '/CARTILLA_RP.pdf',
    archivo: 'CARTILLA_RP.pdf',
    icono: 'ph:book-open-text-duotone',
    acento: '#E66C2C',
    etiqueta: 'PDF Descargable · Año 2026',
  },
] as const;

export const indicadoresTributarios = {
  anioVigente: 2026,
  anioAnterior: 2025,
  uvt2026: 52374,
  normaUvt2026: 'Resolución DIAN 000238 del 15 de diciembre de 2025',
  uvt2025: 49799,
  normaUvt2025: 'Resolución DIAN 000193 del 4 de diciembre de 2024',
  smlmv2026: 1750905,
  normaSmlmv2026: 'Decreto 1469 del 29 de diciembre de 2025',
  auxilioTransporte2026: 249095,
  normaAuxilio2026: 'Decreto 1470 del 29 de diciembre de 2025',
  smlmv2025: 1423500,
  normaSmlmv2025: 'Decreto 1572 del 24 de diciembre de 2024',
  normaRevisoriaTopes: 'Ley 43 de 1990, Art. 13, Parágrafo 2°',
  normaRevisoriaSociedades: 'Código de Comercio, Art. 203',
  normaRetencionBases: 'Decreto 0572 del 28 de mayo de 2025',
  topeActivosRevisoriaSmlmv: 5000,
  topeIngresosRevisoriaSmlmv: 3000,
  topesRentaPN: {
    patrimonioUvt: 4500,
    ingresosUvt: 1400,
    tarjetasUvt: 1400,
    consignacionesUvt: 1400,
  },
} as const;

export const navegacion = [
  { label: 'Inicio', href: '#inicio' },
  { label: '¿Quiénes somos?', href: '#nosotros' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Clientes', href: '#clientes' },
  { label: 'Herramientas', href: '/herramientas' },
  { label: 'Contacto', href: '#contacto' },
];
