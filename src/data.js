export const AREAS = [
  {
    id: 'area-estafas',
    num: '01',
    titulo: 'Estafas bancarias y digitales',
    frase: '«Me vaciaron la cuenta. El banco dice que la culpa es mía.»',
    detalle:
      'Transferencias no autorizadas, phishing, préstamos sacados a tu nombre, billeteras virtuales. Reclamo al banco, denuncia y recupero. La mayoría de los casos tiene camino de reclamo aunque el banco lo niegue.',
    plazo: 'cuanto antes se reclama, más se recupera. No dejes pasar semanas.',
  },
  {
    id: 'area-transito',
    num: '02',
    titulo: 'Accidentes de tránsito',
    frase: '«Chocué y la otra parte no se hace cargo.»',
    detalle:
      'Lesiones, daños al vehículo, peatones y motociclistas. Reclamo a la aseguradora del responsable, pericias y seguimiento hasta el cobro. Vos te ocupás de recuperarte; nosotros del resto.',
    plazo: 'el reclamo por lesiones prescribe. La fecha del accidente importa.',
  },
  {
    id: 'area-seguros',
    num: '03',
    titulo: 'Conflictos con aseguradoras',
    frase: '«Pagué el seguro años. Ahora no me responden.»',
    detalle:
      'Siniestros rechazados, demoras injustificadas, ofertas a la baja, pólizas que “no cubren”. Leemos tu póliza, te decimos qué corresponde y reclamamos lo que firmaron.',
    plazo: 'el rechazo del siniestro tiene plazos cortos para impugnar.',
  },
];

export const PASOS = [
  {
    num: '1',
    titulo: 'Contanos qué pasó',
    detalle:
      'Por WhatsApp o por el formulario. En tus palabras, sin formalidades. Con eso alcanza para empezar.',
  },
  {
    num: '2',
    titulo: 'Te decimos si hay caso',
    detalle:
      'En la primera conversación. Si no lo hay, te lo decimos ahí mismo y no perdés tiempo ni plata.',
  },
  {
    num: '3',
    titulo: 'Definimos la estrategia',
    detalle:
      'Qué se reclama, a quién, en qué plazo y qué necesitamos de vos. Todo por escrito y en lenguaje claro.',
  },
  {
    num: '4',
    titulo: 'Te mantenemos al tanto',
    detalle:
      'Sabés en qué está tu caso sin tener que perseguirnos. Cada avance te llega a vos.',
  },
];

export const POSTS = [
  {
    area: 'Estafas',
    clave: 'estafas',
    titulo: 'Te vaciaron la cuenta: qué hacer en las primeras 48 horas',
    copete:
      'Denuncia, aviso al banco y qué no borrar del teléfono. El orden de los pasos cambia cuánto se recupera.',
  },
  {
    area: 'Tránsito',
    clave: 'transito',
    titulo: 'Chocaste y no sabés si reclamar: la guía corta',
    copete:
      'Qué datos levantar en el momento, cuándo interviene tu seguro y cuándo el del otro, y qué plazos corren desde el día del accidente.',
  },
  {
    area: 'Seguros',
    clave: 'seguros',
    titulo: 'La aseguradora rechazó tu siniestro: no es la última palabra',
    copete:
      'Los rechazos más comunes, cuáles se caen con una carta documento y qué plazo tenés para impugnar.',
  },
  {
    area: 'Estafas',
    clave: 'estafas',
    titulo: 'Sacaron un préstamo a tu nombre: no lo pagues sin leer esto',
    copete:
      'Por qué el banco puede ser responsable aunque la operación haya salido “de tu cuenta”, y cómo se frena el descuento.',
  },
];

export const FILTROS = [
  { key: 'todas', label: 'Todas' },
  { key: 'estafas', label: 'Estafas' },
  { key: 'transito', label: 'Tránsito' },
  { key: 'seguros', label: 'Seguros' },
];
