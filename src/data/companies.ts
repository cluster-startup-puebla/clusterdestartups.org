import { routing } from "@/modules/cores/i18n/src/config/routing";
import type { Locale } from "@/modules/cores/i18n/src/interfaces/i18n.interface";

/**
 * Padrón de empresas del clúster.
 *
 * ÚNICA fuente de verdad del directorio: las páginas leen de aquí y no
 * conocen ninguna empresa por su nombre.
 *
 * Los campos de ficha son afirmaciones sobre empresas reales: se llenan
 * con lo que la empresa confirma y nunca se inventan. Mientras un campo
 * esté vacío la ficha muestra "Pendiente de confirmar"; en cuanto se
 * rellena aquí aparece en el listado y en la ficha sin tocar ninguna
 * página.
 *
 * Verificar también la grafía exacta de cada nombre (mayúsculas,
 * acentos, sufijos legales) antes de publicar.
 */

/**
 * Texto de ficha en los dos idiomas del sitio.
 *
 * El sitio se sirve en `es` y `en`, así que el contenido de empresa
 * viaja en ambos: dejar solo español haría que /companies mezclara
 * encabezados en inglés con párrafos en español. Al ser `Record<Locale,
 * string>`, añadir un idioma en `routing` rompe la compilación hasta
 * traducir todas las fichas — que es justo lo que queremos.
 */
export type LocalizedText = Record<Locale, string>;

/**
 * Verticales de startup. El id es estable y viaja en la URL del filtro;
 * la etiqueta se traduce al pintar.
 *
 * Catálogo cerrado a propósito: cada empresa elige de aquí, en vez de
 * inventar una etiqueta nueva que parta el directorio en filtros de un
 * solo uso.
 */
export const STARTUP_INDUSTRIES = {
  agtech: { es: "Agtech", en: "Agtech" },
  climatech: { es: "Climatech", en: "Climatech" },
  edtech: { es: "Edtech", en: "Edtech" },
  eventtech: { es: "Eventtech", en: "Eventtech" },
  gametech: { es: "Gametech", en: "Gametech" },
  healthtech: { es: "Healthtech", en: "Healthtech" },
  hrtech: { es: "HR Tech", en: "HR Tech" },
  industry40: { es: "Industria 4.0", en: "Industry 4.0" },
  legaltech: { es: "Legaltech", en: "Legaltech" },
  logistics: { es: "Logística", en: "Logistics" },
  martech: { es: "Martech", en: "Martech" },
  mobility: { es: "Movilidad", en: "Mobility" },
  proptech: { es: "Proptech", en: "Proptech" },
  retailtech: { es: "Retailtech", en: "Retailtech" },
  software: { es: "Software", en: "Software" },
  sportstech: { es: "Sportstech", en: "Sportstech" },
  taxtech: { es: "Taxtech", en: "Taxtech" },
  traveltech: { es: "Traveltech", en: "Traveltech" },
} as const satisfies Record<string, LocalizedText>;

export type StartupIndustry = keyof typeof STARTUP_INDUSTRIES;

export type CatalogItem = {
  name: LocalizedText;
  description?: LocalizedText;
  image?: string;
};

export type Company = {
  /** Segmento de URL. En inglés la ruta es /companies/<slug>. */
  slug: string;
  /**
   * La empresa confirmó la ficha. `true` muestra el sello.
   * Una ficha de captación entra en `false` hasta que acepten la revisión.
   */
  verified: boolean;
  /**
   * `apoyo` pone una capacidad al servicio del ecosistema y no es una
   * startup nativa digital. Sin este campo, la ficha es del padrón de startups.
   */
  kind?: "startup" | "apoyo";
  name: string;
  /**
   * Ruta del logo dentro de `public/`, p. ej. `/empresas/radek.webp`.
   * Sin logo, la ficha cae en un recurso tipográfico con el nombre.
   * Conviene subirlos monocromos o con fondo transparente: el mundo es
   * oscuro y un PNG con fondo blanco se ve como recuadro pegado.
   * Recortar al ras de la tinta: un wordmark centrado en un lienzo
   * cuadrado se ve chico en la fila del directorio.
   */
  logo?: string;
  /**
   * Símbolo sin la placa de color, para el banner del fundador.
   * Hace falta cuando `logo` es un ícono relleno: la silueta si no pinta el recuadro entero.
   */
  logoMark?: string;
  /** Si el logo es claro/transparente, aplicar filter en modo claro para que sea visible. */
  logoDark?: boolean;
  /**
   * Wordmark en tinta oscura sobre transparente. En modo oscuro se invierte
   * conservando el color de marca, para que la palabra no desaparezca.
   */
  logoInk?: boolean;
  /** Lote de ingreso al clúster. "early" = fundacionales. */
  batch?: string;
  /** Ubicación de la empresa (localized). */
  region?: LocalizedText;
  /**
   * Punto del mapa del directorio. Calle publicada o lugar asignado.
   * Sin este campo la empresa no se pinta.
   */
  location?: {
    address: string;
    lat: number;
    lng: number;
  };
  /** Slug anterior. Sigue abriendo esta ficha y muestra el aviso hacia `slug`. */
  previousSlug?: string;
  /**
   * Universidad que incubó la startup. Slug de `universities`.
   * No se infiere porque un founder haya estudiado ahí: hace falta
   * marcarlo. Sin este campo la ficha de la universidad no la lista
   * como incubada.
   */
  incubatedAt?: string;
  /** Descripción corta de una línea para el listado. */
  shortDescription?: LocalizedText;
  /** Verticales de `STARTUP_INDUSTRIES`. Una o dos, nunca una frase. */
  industries?: readonly StartupIndustry[];
  /** Problema que resuelve. */
  problem?: LocalizedText;
  /** Solución o servicio que provee. */
  solution?: LocalizedText;
  /** Productos o servicios concretos que ofrece la empresa. */
  catalog?: readonly CatalogItem[];
  contact?: {
    /** Persona con la que se habla, no un buzón genérico. */
    person?: string;
    /**
     * Cargo. Va sin traducir porque hasta ahora todos son siglas que no
     * se traducen (CEO, CTO); el día que una empresa dé un cargo en
     * español, este campo pasa a `LocalizedText`.
     */
    role?: string;
    /** Página de la empresa. */
    website?: string;
    /**
     * Producto corriendo: tablero en vivo, sandbox, recorrido grabado.
     * Va aparte del sitio porque para este público pesa más ver la
     * herramienta funcionando que leer la página institucional.
     */
    demo?: string;
    email?: string;
    phone?: string;
  };
};

/** Variante del idioma activo, con el idioma por defecto como respaldo. */
export function localize<T>(value: Record<Locale, T>, locale: string): T {
  return value[locale as Locale] ?? value[routing.defaultLocale];
}

/** Orden alfabético por nombre. */
const TEC_PUEBLA = {
  address: "Tecnológico de Monterrey Campus Puebla, Blvd. Vía Atlixcáyotl 5718, Puebla",
  lat: 19.020559,
  lng: -98.244652,
};

export const companies: readonly Company[] = [
  {
    slug: 'casecore',
    verified: true,
    name: 'CaseCore',
    logo: '/empresas/casecore.webp',
    logoInk: true,
    shortDescription: {
      es: 'Sistema para despachos jurídicos: plan procesal, plazos y cotización fundamentados en la ley mexicana.',
      en: 'System for law firms: a procedural plan, deadlines and a quote grounded in Mexican law.'
    },
    industries: ['legaltech'],
    problem: {
      es: 'El despacho prepara cada caso con hojas de cálculo, plantillas genéricas y la memoria del socio. Las plataformas globales están hechas para el derecho anglosajón, y las herramientas locales se quedan en CRM, facturación o documentos.',
      en: 'The firm prepares each case with spreadsheets, generic templates and the partner memory. Global platforms are built for common law, and local tools stop at CRM, billing or documents.'
    },
    solution: {
      es: 'CaseCore, desarrollado por Grupo SLOV, deja en la ficha del caso el plan procesal, los plazos en días hábiles con el calendario del tribunal y una cotización desglosada. El abogado revisa y firma. Durante el beta no se cobra.',
      en: 'CaseCore, built by Grupo SLOV, puts the procedural plan, the deadlines in business days using the court calendar, and an itemized quote on the case file. The lawyer reviews and signs. The beta is free of charge.'
    },
    catalog: [
      {
        name: { es: 'Plan procesal y plazos', en: 'Procedural plan and deadlines' },
        description: {
          es: 'La vía, lo que sigue y cada término en días hábiles. Los plazos se sugieren y entran a la agenda cuando el abogado los agrega. El aviso llega por correo, con el fundamento y el documento que hay que presentar.',
          en: 'The path, what comes next and each deadline in business days. Deadlines are suggested and enter the calendar when the lawyer adds them. The notice arrives by email, with the legal basis and the document to file.'
        }
      },
      {
        name: { es: 'Cotización', en: 'Quote' },
        description: {
          es: 'El precio sale de la materia, la complejidad, el riesgo procesal y el perfil del cliente, sin bajar del arancel donde la ley lo fija. Honorarios y gastos van por separado, en la hoja membretada del despacho.',
          en: 'The price comes from the subject matter, the complexity, the procedural risk and the client profile, and it does not go below the fee schedule where the law sets one. Fees and expenses are listed separately, on the firm letterhead.'
        }
      },
      {
        name: { es: 'Vault y documentos', en: 'Vault and documents' },
        description: {
          es: 'Los escritos del despacho, anonimizados, sirven de ejemplo al redactar. El borrador sale en Word, marcado como borrador, para que el abogado revise cada cita y firme. Esos documentos no se usan para entrenar modelos de inteligencia artificial.',
          en: 'The firm filings, anonymized, are the example when drafting. The draft comes out in Word, marked as a draft, so the lawyer can check each citation and sign. Those documents are not used to train artificial intelligence models.'
        }
      },
      {
        name: { es: 'Suscripción', en: 'Subscription' },
        description: {
          es: 'Durante el beta no se cobra. Los planes publicados, para cuando empiece el cobro, son Litigation a $1,499 MXN al mes más IVA y Chambers a $3,999 MXN al mes más IVA. El despacho grande va a medida. Avisan 30 días antes y no cobran sin aceptación.',
          en: 'The beta is free of charge. The published plans, for when billing starts, are Litigation at $1,499 MXN a month plus tax and Chambers at $3,999 MXN a month plus tax. A large firm is quoted separately. They give 30 days notice and do not charge without acceptance.'
        }
      }
    ],
    contact: {
      website: 'https://casecore.work/',
      email: 'hola@casecore.work'
    }
  },
  {
    slug: 'celunova',
    verified: false,
    name: 'CeluNova',
    logo: '/empresas/celunova.webp',
    logoDark: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Startup de tecnología climática de México que transforma residuos de piña en celulosa y almidón.',
      en: 'Climate-tech startup from Mexico that turns pineapple waste into cellulose and starch.'
    },
    industries: ['climatech'],
    problem: {
      es: 'Cada año se desperdician 88 millones de toneladas de residuos de piña y la mayoría se quema, liberando CO₂. La celulosa tradicional tala hasta 17 árboles por tonelada, y el almidón de maíz compite con la producción de alimentos.',
      en: 'Every year, 88 million tons of pineapple waste are wasted and most of it is burned, releasing CO₂. Traditional cellulose production cuts down 17 trees per ton, and corn starch competes with food production.'
    },
    solution: {
      es: 'Con química verde y procesos biotecnológicos extrae celulosa de la hoja de la piña y almidón del tallo y la cáscara, y los convierte en materias primas de alto valor. Por cada tonelada de producto evita la tala de 17 árboles, reduce cerca de 66% el uso de agua y químicos, valoriza 7 toneladas de residuos de piña y recorta 5.5 toneladas de CO₂.',
      en: 'With green chemistry and biotechnological processes, it extracts cellulose from pineapple leaves and starch from the stem and skin, and turns them into high-value raw materials. Per ton of product, it saves 17 trees from deforestation, cuts water and chemical use by about 66%, valorizes 7 tons of pineapple waste and cuts 5.5 tons of CO₂.'
    },
    catalog: [
      {
        name: {
          es: 'Celulosa',
          en: 'Cellulose'
        },
        description: {
          es: 'Fibra suave, parecida al algodón, obtenida de la hoja de la piña. Sirve para papel, pañales, aislamiento y textiles.',
          en: 'Soft, cotton-like fiber from pineapple leaves. Used for paper, diapers, insulation and textiles.'
        }
      },
      {
        name: {
          es: 'Almidón',
          en: 'Starch'
        },
        description: {
          es: 'Base biodegradable extraída del tallo y la cáscara de la piña, para bioplásticos, cerámica y más.',
          en: 'Biodegradable base extracted from the pineapple stem and skin, for bioplastics, ceramics and more.'
        }
      }
    ],
    contact: {
      website: 'https://celunova.com.mx',
      email: 'contacto@celunova.com.mx',
      phone: '+52 993 2024 320'
    }
  },
  {
    slug: 'concora',
    verified: true,
    name: 'Concora',
    logo: '/empresas/concora.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Plataforma que conecta juventudes con oportunidades y empresas con talento junior mediante retos.',
      en: 'Platform connecting young people with opportunities and companies with junior talent through challenges.'
    },
    industries: ['edtech', 'hrtech'],
    problem: {
      es: 'Contratar talento junior con un currículum no dice si la persona puede hacer el trabajo. Del otro lado, becas, empleos y convocatorias están regados: hay que enterarse de cada una por separado y postularse sin saber si el perfil encaja.',
      en: 'Hiring junior talent from a résumé does not show whether the person can do the work. On the other side, scholarships, jobs and open calls are scattered: each one has to be found separately, with no way to tell whether the profile fits.'
    },
    solution: {
      es: 'Una plataforma que junta educación, tecnología y experiencia laboral. La Ruta Brújula evalúa competencias e intereses, detecta brechas de empleabilidad y forma en las habilidades que pide el mercado. Los retos de reclutamiento ponen a resolver un problema real de la empresa y dejan experiencia validada, con acceso a becas, trabajo o capital semilla. Las becas, empleos y convocatorias llegan con recomendación personalizada.',
      en: 'A platform that brings education, technology and work experience together. The Brújula path assesses skills and interests, finds employability gaps and trains the skills the market asks for. Recruitment challenges have people solve a real company problem and leave validated experience, with access to scholarships, jobs or seed capital. Scholarships, jobs and open calls arrive with a personalized recommendation.'
    },
    catalog: [
      {
        name: {
          es: 'Ruta Brújula',
          en: 'Brújula path'
        },
        description: {
          es: 'Evalúa competencias e intereses, detecta brechas de empleabilidad y forma en las habilidades que más pide el mercado.',
          en: 'Assesses skills and interests, finds employability gaps and trains the skills the market asks for most.'
        }
      },
      {
        name: {
          es: 'Retos de reclutamiento',
          en: 'Recruitment challenges'
        },
        description: {
          es: 'La persona resuelve un problema real de la empresa, deja experiencia profesional validada y puede acceder a becas, trabajo o capital semilla.',
          en: 'The person solves a real company problem, leaves validated professional experience and can access scholarships, a job or seed capital.'
        }
      },
      {
        name: {
          es: 'Oportunidades',
          en: 'Opportunities'
        },
        description: {
          es: 'Becas, empleos y convocatorias de emprendimiento, con recomendaciones personalizadas.',
          en: 'Scholarships, jobs and entrepreneurship calls, with personalized recommendations.'
        }
      }
    ],
    contact: {
      person: 'Fátima Gaytán',
      role: 'CEO',
      website: 'https://www.concora.mx/',
      email: 'hola@concora.mx'
    }
  },
  {
    slug: 'cravely',
    verified: false,
    name: 'Cravely',
    logo: '/empresas/cravely.webp',
    logoInk: true,
    location: {
      address: 'Jacarandas 3922, Ánimas, 72400 Puebla, Pue.',
      lat: 19.042271,
      lng: -98.234675,
    },
    shortDescription: {
      es: 'Marketplace donde las marcas publican campañas y los creadores aplican, y centraliza las reseñas de restaurantes.',
      en: 'Marketplace where brands publish campaigns and creators apply, and it centralizes restaurant reviews.'
    },
    industries: ['martech'],
    problem: {
      es: 'Las marcas pierden horas en cada campaña de creadores: revisan perfiles de Instagram uno por uno, cierran por DM o WhatsApp sin contrato y después no siguen entregables ni fechas. En restaurantes, las opiniones llegan a la vez por Google, TripAdvisor, Uber Eats, Instagram y delivery, y el equipo de operación no alcanza a leerlas.',
      en: 'Brands lose hours on every creator campaign: they review Instagram profiles one by one, close deals over DM or WhatsApp with no contract, and then do not track deliverables or dates. At restaurants, opinions arrive at once from Google, TripAdvisor, Uber Eats, Instagram and delivery, and the operations team cannot get through them.'
    },
    solution: {
      es: 'El Marketplace publica la campaña de la marca y recibe postulaciones de creadores. La negociación, el contrato, las entregas, las aprobaciones y el pago quedan en la plataforma. La cuenta no tiene mensualidad: el cobro es al aceptar la colaboración. Las agencias asignan campañas y revisan los entregables de su roster. Para restaurantes, Cravely centraliza reseñas de Google, TripAdvisor, Yelp y más, detecta patrones con IA y alerta cuando llega algo grave. En el inicio, esa escucha social figura como próximamente.',
      en: 'The Marketplace publishes the brand campaign and takes applications from creators. Negotiation, the contract, deliverables, approvals and payment stay on the platform. The account has no monthly fee: the charge comes when the collaboration is accepted. Agencies assign campaigns and review deliverables for their roster. For restaurants, Cravely centralizes reviews from Google, TripAdvisor, Yelp and more, finds patterns with AI and alerts when something serious arrives. On the homepage, that social listening is listed as coming soon.'
    },
    catalog: [
      {
        name: { es: 'Marketplace', en: 'Marketplace' },
        description: {
          es: 'Campañas ilimitadas, postulaciones de creadores, contratos, entregas y pagos en la misma plataforma. Sin suscripción mensual: se cobra al aceptar la colaboración. Las agencias asignan campañas y dan seguimiento a los entregables de su roster.',
          en: 'Unlimited campaigns, creator applications, contracts, deliverables and payments on the same platform. No monthly subscription: the charge comes when the collaboration is accepted. Agencies assign campaigns and track deliverables for their roster.'
        }
      },
      {
        name: { es: 'Social Listening', en: 'Social Listening' },
        description: {
          es: 'Centraliza reseñas de Google, TripAdvisor y apps de delivery, con análisis de reputación por IA, alertas de reseñas negativas y comparativa de sucursales. En los precios del inicio aparece como próximamente. La propuesta cobra $29 USD al mes a restaurantes individuales y $79 USD al mes a grupos; el plan de grupos incluye el Marketplace. El plan de agencias de marketing está como próximamente.',
          en: 'Centralizes reviews from Google, TripAdvisor and delivery apps, with AI reputation analysis, negative-review alerts and branch comparison. On the homepage pricing it is listed as coming soon. The proposal charges $29 USD per month for individual restaurants and $79 USD per month for groups; the group plan includes the Marketplace. The marketing-agency plan is listed as coming soon.'
        }
      },
      {
        name: { es: 'Programa Restaurantes Fundadores', en: 'Founding Restaurants program' },
        description: {
          es: 'Acceso anticipado antes del lanzamiento público, precio preferencial de por vida y participación en el desarrollo con el equipo fundador. Pago único de $100 USD y 20 cupos.',
          en: 'Early access before the public launch, a preferential price for life and a part in development with the founding team. One-time payment of $100 USD and 20 spots.'
        }
      }
    ],
    contact: {
      website: 'https://cravely.io',
      email: 'privacidad@cravely.io'
    }
  },
  {
    slug: 'cuponerapp',
    verified: false,
    name: 'Cuponerapp',
    logo: '/empresas/cuponerapp.webp',
    logoDark: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Calzada Zavaleta 1108 Int. 1104, Santa Cruz Buenavista, 72150 Puebla',
      lat: 19.067006,
      lng: -98.249838,
    },
    shortDescription: {
      es: 'Plataforma digital de cupones, promociones y beneficios publicados por comercios y anunciantes.',
      en: 'Digital platform for coupons, promotions and benefits published by merchants and advertisers.'
    },
    industries: ['retailtech'],
    solution: {
      es: 'Cuponerapp reúne cupones, promociones y beneficios de comercios y anunciantes en una app para iOS y Android y en el sitio web. En Shop el cupón se compra en línea, con tarjeta o efectivo, y se canjea en tienda dictando el folio. En la modalidad presencial se muestra el folio al pedir la cuenta. La app cubre las dos modalidades y avisa de ofertas exclusivas cerca de la ubicación; el sitio web solo permite Shop. Cuponerapp PRO es la suscripción con cupones exclusivos y acceso anticipado a ofertas. Integra lleva ese catálogo a empresas, para colaboradores o clientes. Viajes Cuponerapp vende paquetes todo incluido a 12 meses sin intereses.',
      en: 'Cuponerapp brings together coupons, promotions and benefits from merchants and advertisers in an iOS and Android app and on the website. In Shop the coupon is bought online, with a card or cash, and redeemed in store by giving the code. In person, the code is shown when asking for the check. The app covers both modes and sends alerts for exclusive offers nearby; the website only supports Shop. Cuponerapp PRO is the subscription with exclusive coupons and early access to offers. Integra takes that catalog to companies, for employees or customers. Viajes Cuponerapp sells all-inclusive packages at 12 months with no interest.'
    },
    catalog: [
      {
        name: { es: 'Shop', en: 'Shop' },
        description: {
          es: 'Compra el cupón en línea con tarjeta de crédito, débito o efectivo y canjéalo en el establecimiento dictando el folio.',
          en: 'Buy the coupon online with a credit card, debit card or cash and redeem it at the venue by giving the code.'
        }
      },
      {
        name: { es: 'Cupón presencial', en: 'In-person coupon' },
        description: {
          es: 'En el local se ordena y, al pedir la cuenta, se muestra el folio al cajero o al encargado.',
          en: 'At the venue you order and, when asking for the check, show the code to the cashier or the person in charge.'
        }
      },
      {
        name: { es: 'Cuponerapp PRO', en: 'Cuponerapp PRO' },
        description: {
          es: 'Suscripción con cupones exclusivos y acceso anticipado a ofertas. El plan mensual cuesta $99 y se puede cancelar cuando se quiera; el anual cuesta $949, incluye dos meses y tiene garantía de devolución de 30 días.',
          en: 'A subscription with exclusive coupons and early access to offers. The monthly plan costs $99 and can be canceled at any time; the annual plan costs $949, includes two months and has a 30-day refund guarantee.'
        }
      },
      {
        name: { es: 'Integra', en: 'Integra' },
        description: {
          es: 'Beneficios digitales para colaboradores o clientes: cupones, promociones, tarjetas de regalo, experiencias y rewards, por la app, en marca blanca o por API. Cubre México y da servicio en Perú.',
          en: 'Digital benefits for employees or customers: coupons, promotions, gift cards, experiences and rewards, through the app, white label or an API. It covers Mexico and also serves Peru.'
        }
      },
      {
        name: { es: 'Viajes Cuponerapp', en: 'Viajes Cuponerapp' },
        description: {
          es: 'Paquetes de viaje todo incluido a 12 meses sin intereses.',
          en: 'All-inclusive travel packages at 12 months with no interest.'
        }
      },
      {
        name: { es: 'Reservas', en: 'Reservations' },
        description: {
          es: 'Reservaciones de restaurante en tiempo real desde la app, sin llamadas y sin comisión por cubierto.',
          en: 'Real-time restaurant reservations from the app, with no phone calls and no per-cover fee.'
        }
      },
      {
        name: { es: 'Para tu marca', en: 'For your brand' },
        description: {
          es: 'El comercio publica promociones en la red. No hay inversión inicial ni pagos recurrentes: se paga por resultados, y el panel administra, activa y mide los cupones.',
          en: 'The business publishes promotions on the network. There is no setup fee and no recurring payments: it pays for results, and the dashboard manages, activates and measures the coupons.'
        }
      }
    ],
    contact: {
      website: 'https://www.cuponerapp.com',
      email: 'cuponerapp.media@gmail.com',
      phone: '+52 222 277 0955'
    }
  },
  {
    slug: 'cultivos-yoltic',
    verified: false,
    name: 'Cultivos YōlTic',
    logo: '/empresas/cultivos-yoltic.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Agricultura de precisión nacida en Puebla: salud y agua del cultivo, diagnóstico de plagas y alertas de clima.',
      en: 'Precision agriculture born in Puebla: crop health and water, pest diagnosis and climate alerts.'
    },
    industries: ['agtech'],
    problem: {
      es: 'El productor necesita ver a tiempo si el cultivo está sano, si le falta agua o si viene una helada o una sequía. Sin esa lectura, la plaga y el clima pegan cuando ya hay poco margen para actuar.',
      en: 'The grower needs to see in time whether the crop is healthy, short of water, or facing frost or drought. Without that reading, pests and weather hit when there is little room left to act.'
    },
    solution: {
      es: 'Cultivos YōlTic se presenta como una iniciativa nacida en Puebla para democratizar la agricultura de precisión. El sitio describe monitoreo semanal de la salud y el agua del cultivo, diagnóstico de plagas a partir de una foto, alertas de heladas o sequías, una bitácora de tareas y una herramienta de tendencia a 30 días. El sitio también reporta el Premio a la Innovación Mexicana en InnovaFest Mérida.',
      en: 'Cultivos YōlTic presents itself as an initiative born in Puebla to make precision agriculture more accessible. The site describes weekly monitoring of crop health and water, pest diagnosis from a photo, frost or drought alerts, a task log and a 30-day trend tool. The site also reports the Mexican Innovation Award at InnovaFest Mérida.'
    },
    catalog: [
      {
        name: { es: 'Monitoreo de salud y agua', en: 'Health and water monitoring' },
        description: {
          es: 'Revisión semanal de la salud y el agua de los cultivos, con consejos sencillos para proteger la cosecha.',
          en: 'Weekly review of crop health and water, with plain advice to protect the harvest.'
        }
      },
      {
        name: { es: 'Diagnóstico de plagas', en: 'Pest diagnosis' },
        description: {
          es: 'El productor toma una foto de la planta y recibe un diagnóstico. El sitio indica que la IA también mide la severidad en la parcela.',
          en: 'The grower takes a photo of the plant and receives a diagnosis. The site says the AI also measures severity in the plot.'
        }
      },
      {
        name: { es: 'Alertas de clima', en: 'Climate alerts' },
        description: {
          es: 'Avisos personalizados de heladas o sequías antes de que golpeen el cultivo.',
          en: 'Personalized frost or drought alerts before they hit the crop.'
        }
      },
      {
        name: { es: 'Bitácora y tendencia', en: 'Log and trend' },
        description: {
          es: 'La IA organiza las tareas del campo. La herramienta Tendencia proyecta la parcela a 30 días y la compara con años anteriores.',
          en: 'The AI organizes field tasks. The Tendencia tool projects the plot 30 days ahead and compares it with previous years.'
        }
      }
    ],
    contact: {
      website: 'https://cultivosyoltic.com/',
      phone: '+52 221 227 0045'
    }
  },
  {
    slug: 'deep-axiom',
    verified: true,
    name: 'Deep Axiom',
    logo: '/empresas/deep-axiom.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'AURA, runtime de código abierto para IA en tiempo real: pide permiso antes de actuar y deja cada acción sellada.',
      en: 'AURA, an open-source runtime for real-time AI: it asks permission before acting and seals every action.'
    },
    industries: ['software'],
    problem: {
      es: 'La IA ya puede actuar sobre los sistemas de una empresa. Lo difícil es confiar en lo que hizo cuando nadie estaba mirando, y responder por cada acción importante.',
      en: 'AI can already act on a company’s systems. The hard part is trusting what it did while nobody was watching, and answering for every important action.'
    },
    solution: {
      es: 'Deep Axiom construye y mantiene AURA, un runtime de código abierto para IA en tiempo real. AURA conecta la IA con la API, la base de datos o los servidores MCP que la organización ya usa, responde en tiempo real y detiene las acciones importantes hasta que una persona las aprueba. Cada acción queda en un registro encadenado que se puede verificar sin la empresa. El sitio indica que está hecho en Puebla, que el motor es gratis y que la versión publicada es la 0.3.0, todavía pre-1.0.',
      en: 'Deep Axiom builds and maintains AURA, an open-source runtime for real-time AI. AURA connects AI to the API, database or MCP servers an organization already uses, answers in real time and stops important actions until a person approves them. Every action goes into a chained record that can be verified without the company. The site says it is built in Puebla, that the engine is free and that the published version is 0.3.0, still pre-1.0.'
    },
    catalog: [
      {
        name: { es: 'AURA', en: 'AURA' },
        description: {
          es: 'Un archivo de 18.6 MB con motor, panel y registro. Corre en Linux, macOS y Windows, sin cuenta ni nube. El motor es AGPL-3.0; la especificación y los SDKs de Python y Node son Apache-2.0.',
          en: 'An 18.6 MB file with the engine, control plane and ledger. It runs on Linux, macOS and Windows, with no account or cloud. The engine is AGPL-3.0; the spec and the Python and Node SDKs are Apache-2.0.'
        }
      },
      {
        name: { es: 'Studio', en: 'Studio' },
        description: {
          es: 'Viene dentro del mismo archivo. Permite armar un flujo en un lienzo o describirlo, verlo correr en vivo, aprobar lo que importa y verificar lo que hizo.',
          en: 'It ships inside the same file. A flow can be built on a canvas or described, watched live, approved where it matters and checked after it runs.'
        }
      },
      {
        name: { es: 'Licencia comercial', en: 'Commercial license' },
        description: {
          es: 'Para quien necesita términos distintos a la AGPL: modificar el motor sin publicar el código, integrarlo en un producto y acompañamiento del equipo.',
          en: 'For anyone who needs terms other than the AGPL: modify the engine without publishing the code, embed it in a product and get support from the team.'
        }
      },
      {
        name: { es: 'Servicios', en: 'Services' },
        description: {
          es: 'El equipo que escribió el motor lleva un proyecto del levantamiento a producción: plataformas web, apps móviles, logística en vivo e IA sobre los sistemas que ya existen. El sitio indica que la primera conversación es gratis.',
          en: 'The team that wrote the engine takes a project from discovery to production: web platforms, mobile apps, live logistics and AI over existing systems. The site says the first conversation is free.'
        }
      }
    ],
    contact: {
      website: 'https://deepaxiom.com/es/',
      email: 'info@deepaxiom.com'
    }
  },

  {
    slug: 'empowershe',
    verified: true,
    name: 'EmpowerShe',
    logo: '/empresas/empowershe.webp',
    region: {
      es: 'México',
      en: 'Mexico'
    },
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Educación STEAM para niñas y jóvenes, con una app que funciona sin internet y talleres presenciales.',
      en: 'STEAM education for girls and young women, with an app that works offline and in-person workshops.'
    },
    industries: ['edtech'],
    problem: {
      es: 'En México, solo el 36% de quienes estudian ingeniería son mujeres. El 65% de las escuelas públicas no tiene computadoras ni internet, así que muchas niñas no llegan a la ciencia desde la primaria.',
      en: 'In Mexico, only 36% of engineering students are women. 65% of public schools have neither computers nor internet, so many girls never reach science in primary school.'
    },
    solution: {
      es: 'EmpowerShe es una asociación civil que diseña educación STEAM para niñas y jóvenes, sobre todo en comunidades en situación de vulnerabilidad. La app funciona sin conexión. Los talleres los imparten embajadoras y hay mentoría. EmpowerShe Raíces lleva el programa, gratuito y adaptado al idioma local, a comunidades rurales e indígenas.',
      en: 'EmpowerShe is a civil association that designs STEAM education for girls and young women, especially in vulnerable communities. The app works offline. Ambassadors teach the workshops and there is mentoring. EmpowerShe Raíces takes the program, free and adapted to the local language, to rural and indigenous communities.'
    },
    catalog: [
      {
        name: {
          es: 'EmpowerHer',
          en: 'EmpowerHer'
        },
        description: {
          es: 'App STEAM que funciona sin internet, con cursos, experimentos, videos e historias de mujeres en ciencia, más mentorías virtuales.',
          en: 'An offline STEAM app with courses, experiments, videos and stories of women in science, plus virtual mentoring.'
        }
      },
      {
        name: {
          es: 'EmpowerLab',
          en: 'EmpowerLab'
        },
        description: {
          es: 'La app más talleres presenciales de STEAM y habilidades blandas, impartidos por embajadoras.',
          en: 'The app plus in-person STEAM and soft-skills workshops, taught by ambassadors.'
        }
      },
      {
        name: {
          es: 'EmpowerShe Raíces',
          en: 'EmpowerShe Raíces'
        },
        description: {
          es: 'Programa gratuito para comunidades rurales e indígenas, con contenidos adaptados al idioma y al contexto local.',
          en: 'A free program for rural and indigenous communities, with content adapted to the local language and context.'
        }
      },
      {
        name: {
          es: 'Empowering Futures',
          en: 'Empowering Futures'
        },
        description: {
          es: 'Donación de dispositivos para llevar la app a comunidades sin acceso a internet.',
          en: 'Device donations so the app can reach communities without internet access.'
        }
      }
    ],
    contact: {
      person: 'Ximena Ortiz Gómez',
      role: 'CEO',
      website: 'https://empowershe.org/',
      email: 'empower.shee@gmail.com'
    }
  },
  {
    slug: 'earth-iot',
    verified: false,
    name: 'EARTH IoT',
    logo: '/empresas/earth-iot.webp',
    logoDark: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Estaciones de monitoreo de suelo y clima para que productores, asesores y comunidades rieguen y manejen el cultivo a tiempo.',
      en: 'Soil and climate monitoring stations so growers, advisors and communities can irrigate and manage the crop on time.'
    },
    industries: ['agtech'],
    problem: {
      es: 'Sin ver la humedad del suelo ni el clima de la parcela, el riego y el manejo se deciden a destiempo. El exceso de agua lava nutrientes, y una helada o un golpe de calor se anticipan tarde.',
      en: 'Without seeing soil moisture or the climate of the plot, irrigation and crop management are decided late. Excess water washes nutrients away, and frost or heat is noticed too late.'
    },
    solution: {
      es: 'EARTH IoT instala estaciones con sensores de suelo y clima y envía los datos a Don Asesor, donde se convierten en recomendaciones de riego, fertilización y alertas. El sitio reporta más de 3,800 productores atendidos, presencia en 8 estados y 10 años en tecnología agrícola. También abre la convocatoria Tierra Digna para expandir una red de monitoreo agronómico comunitario.',
      en: 'EARTH IoT installs stations with soil and climate sensors and sends the data to Don Asesor, where it becomes irrigation advice, fertilization guidance and alerts. The site reports more than 3,800 growers served, a presence in 8 states and 10 years in agricultural technology. It also opens the Tierra Digna call to expand a community agronomic monitoring network.'
    },
    catalog: [
      {
        name: { es: 'Estación Básica', en: 'Basic station' },
        description: {
          es: 'Uso general en campo o bajo cubierta. Mide temperatura, humedad, luz y presión.',
          en: 'General use in the field or under cover. It measures temperature, humidity, light and pressure.'
        }
      },
      {
        name: { es: 'Estación Profesional de invernadero', en: 'Professional greenhouse station' },
        description: {
          es: 'Ambiente, planta y suelo para manejar ventilas, riego y enfermedades. Incluye CO₂, humedad en hoja y humedad del suelo.',
          en: 'Air, plant and soil readings to manage vents, irrigation and disease. It includes CO₂, leaf wetness and soil moisture.'
        }
      },
      {
        name: { es: 'Estación Profesional de campo abierto', en: 'Professional open-field station' },
        description: {
          es: 'Clima completo de la parcela y demanda de agua del cultivo. Incluye viento, lluvia, radiación y ETo.',
          en: 'Full plot climate and crop water demand. It includes wind, rain, radiation and ETo.'
        }
      },
      {
        name: { es: 'Don Asesor', en: 'Don Asesor' },
        description: {
          es: 'Los datos de la estación llegan ordenados por día y variable, con acompañamiento para leerlos y relacionarlos con el riego y el manejo.',
          en: 'Station data arrives organized by day and variable, with support to read it and relate it to irrigation and crop management.'
        }
      }
    ],
    contact: {
      person: 'Ángeles Marcial Mejía',
      role: 'Cofundadora',
      website: 'https://www.earth-iot.com/',
      email: 'contacto@earth-iot.com',
      phone: '+52 228 860 1113'
    }
  },

  {
    slug: 'eter',
    verified: true,
    name: 'ETER',
    logo: '/empresas/eter.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Tehuacán Norte 21, Col. La Paz, Puebla, Puebla. C.P. 72160',
      lat: 19.055538,
      lng: -98.222400,
    },
    shortDescription: {
      es: 'Expediente clínico longitudinal e interoperable, con el paciente como eje de hospitales, clínicas y laboratorios.',
      en: 'Longitudinal, interoperable clinical record, with the patient as the hub for hospitals, clinics and laboratories.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'Sin antecedentes, medicación activa ni alergias documentadas, la anamnesis se reconstruye de memoria y sube el riesgo de eventos adversos e interacciones. Los resultados de laboratorio e imagen no acompañan al paciente entre instituciones: se repiten estudios, se retrasa el diagnóstico y crece el costo.',
      en: 'Without history, active medication or documented allergies, the anamnesis is rebuilt from memory and the risk of adverse events and interactions rises. Lab and imaging results do not follow the patient between institutions: studies are repeated, diagnosis is delayed and cost grows.'
    },
    solution: {
      es: 'ETER es un expediente clínico electrónico primario, no una capa sobre otro sistema. Reúne diagnósticos, medicación, laboratorio, imagen y notas en una historia longitudinal, estructurada y trazable. Cada institución conserva la autoría de lo que genera; el paciente es el punto donde converge la información. La arquitectura usa HL7 FHIR R4 e intercambia datos con LIS, PACS, farmacias y sistemas externos por API. Incluye conciliación medicamentosa, alertas de interacción y tamizaje de riesgo y adherencia. El médico entra desde el navegador, sin instalación; el sitio indica que para él el expediente es gratuito. ETER forma parte de NVIDIA Inception y fue acelerada por Emprelatam.',
      en: 'ETER is a primary electronic health record, not a layer on top of another system. It brings diagnoses, medication, labs, imaging and notes into a longitudinal, structured and traceable history. Each institution keeps authorship of what it generates; the patient is the point where the information converges. The architecture uses HL7 FHIR R4 and exchanges data with LIS, PACS, pharmacies and external systems through an API. It includes medication reconciliation, interaction alerts, and risk and adherence screening. The physician signs in from the browser, with no install; the site says the record is free for them. ETER is part of NVIDIA Inception and was accelerated by Emprelatam.'
    },
    catalog: [
      {
        name: { es: 'Expediente clínico longitudinal', en: 'Longitudinal clinical record' },
        description: {
          es: 'Diagnósticos, medicación, laboratorio, imagen y notas en una sola vista, actualizada en cada punto de atención. Incluye notas clínicas, agenda, cobros y la opción de compartir el expediente.',
          en: 'Diagnoses, medication, labs, imaging and notes in a single view, updated at each point of care. It includes clinical notes, scheduling, billing and the option to share the record.'
        }
      },
      {
        name: { es: 'Interoperabilidad FHIR', en: 'FHIR interoperability' },
        description: {
          es: 'HL7 FHIR R4 desde el origen, con API REST en JSON. Recursos como Patient, Observation, Condition, MedicationRequest, DiagnosticReport, Encounter, AllergyIntolerance y Procedure.',
          en: 'HL7 FHIR R4 from the start, with a REST API in JSON. Resources include Patient, Observation, Condition, MedicationRequest, DiagnosticReport, Encounter, AllergyIntolerance and Procedure.'
        }
      },
      {
        name: { es: 'Soporte a la decisión clínica', en: 'Clinical decision support' },
        description: {
          es: 'Conciliación medicamentosa, alertas de interacción farmacológica y tamizaje de riesgo y adherencia.',
          en: 'Medication reconciliation, drug-interaction alerts, and risk and adherence screening.'
        }
      },
      {
        name: { es: 'Laboratorio, imagen y farmacia', en: 'Labs, imaging and pharmacy' },
        description: {
          es: 'Los resultados llegan al expediente del paciente, con trazabilidad de cada entrega y menos estudios repetidos.',
          en: 'Results land in the patient record, with traceability of each delivery and fewer repeated studies.'
        }
      },
      {
        name: { es: 'Interfaces de médico y paciente', en: 'Physician and patient interfaces' },
        description: {
          es: 'El médico entra en pro.eterapp.com y el paciente en mi.eterapp.com, con huella, rostro o PIN del dispositivo. El paciente consulta expediente, estudios, prescripciones y citas, y gestiona quién puede verlos.',
          en: 'The physician signs in at pro.eterapp.com and the patient at mi.eterapp.com, with the device fingerprint, face or PIN. The patient views the record, studies, prescriptions and appointments, and manages who can see them.'
        }
      }
    ],
    contact: {
      person: 'Germán González',
      role: 'CEO',
      website: 'https://eterapp.com/',
      email: 'founders@eterapp.com',
      phone: '+52 222 142 8367'
    }
  },
  {
    slug: 'fifty-fifty-card',
    verified: true,
    name: 'Fifty Fifty Card',
    logo: '/empresas/fifty-fifty-card.webp',
    logoInk: true,
    location: {
      address: 'Av. Teziutlán Sur 71, La Paz, 72160 Puebla',
      lat: 19.053511,
      lng: -98.228862,
    },
    shortDescription: {
      es: 'Membresía para reservar en restaurantes de Puebla y la Ciudad de México con 50% de descuento en alimentos.',
      en: 'Membership to book restaurants in Puebla and Mexico City with 50% off food.'
    },
    industries: ['retailtech'],
    problem: {
      es: 'En horarios de menor demanda las mesas se quedan vacías y el restaurante sigue cargando sus gastos fijos. Prefiere una mesa ocupada que una vacía.',
      en: 'In lower-demand hours tables stay empty while the restaurant still carries its fixed costs. It would rather have an occupied table than an empty one.'
    },
    solution: {
      es: 'Quien reserva desde la app obtiene 50% de descuento en alimentos en más de 200 restaurantes de Puebla y la Ciudad de México. El restaurante no paga comisión ni mensualidad: elige días, horarios y mesas, y el descuento no incluye bebidas ni propina.',
      en: 'Booking in the app gets 50% off food at more than 200 restaurants in Puebla and Mexico City. The restaurant pays no commission and no monthly fee: it chooses the days, hours and tables, and the discount does not include drinks or tip.'
    },
    catalog: [
      {
        name: { es: 'Membresía', en: 'Membership' },
        description: {
          es: 'La primera reservación es gratis, sin membresía. Después, el plan mensual cuesta $150 MXN al mes, IVA incluido, y se puede cancelar antes de que termine el periodo. Los términos contemplan además un plan anual y reservaciones ilimitadas.',
          en: 'The first reservation is free, without a membership. After that, the monthly plan is $150 MXN a month, tax included, and it can be cancelled before the period ends. The terms also include an annual plan and unlimited reservations.'
        }
      },
      {
        name: { es: 'Reserva con 50% en alimentos', en: 'Reservation with 50% off food' },
        description: {
          es: 'El 50% aplica solo a alimentos, en los días y horarios que publica el restaurante, y cubre a 2 personas. Hay que pedir al menos una bebida por persona, consumir en el lugar y no juntarlo con otra promoción. Bebidas y propina van aparte.',
          en: 'The 50% applies only to food, on the days and hours the restaurant publishes, and covers 2 people. Each person must order at least one drink, the meal is dine-in, and it cannot be combined with another promotion. Drinks and tip are separate.'
        }
      },
      {
        name: { es: 'Alta de restaurante', en: 'Restaurant listing' },
        description: {
          es: 'El restaurante se afilia gratis y recibe reservas confirmadas en su app, sin comisión por venta. Decide cuántas mesas ofrece y cuándo cierra la disponibilidad. El descuento no cubre bebidas ni propina, y el costo del alimento queda por debajo del 50% del precio de venta.',
          en: 'The restaurant joins for free and receives confirmed reservations in its app, with no commission on the sale. It decides how many tables to offer and when to close availability. The discount does not cover drinks or tip, and the food cost stays under 50% of the sale price.'
        }
      }
    ],
    contact: {
      website: 'https://www.fiftyfiftycard.mx',
      email: 'info@fiftyfiftycard.mx',
      phone: '+52 221 256 6699'
    }
  },
  {
    slug: 'evolution-360',
    verified: true,
    name: 'Evolution 360',
    logo: '/empresas/evolution-360.webp',
    logoDark: true,
    region: { es: 'Puebla, México', en: 'Puebla, Mexico' },
    shortDescription: {
      es: 'Consultoría, capacitación, eventos, software y comunidad para clubes, gimnasios y academias.',
      en: 'Consulting, training, events, software, and community for clubs, gyms, and academies.'
    },
    industries: ['sportstech'],
    problem: {
      es: 'La mayoría de los clubes se administran desde la pasión por el deporte, no desde la gestión. Se van los socios, las ventas dependen del boca a boca y casi todo el ingreso sale de la cuota mensual.',
      en: 'Most clubs are run from a love of the sport, not from management. Members leave, sales depend on word of mouth, and almost all the income comes from the monthly fee.'
    },
    solution: {
      es: 'Evolution 360 junta consultoría, capacitación, eventos, software y comunidad para clubes deportivos, gimnasios y academias. La Metodología 360 parte de un diagnóstico con los datos del club y cierra con un plan de 90 días y cinco indicadores.',
      en: 'Evolution 360 brings consulting, training, events, software, and community together for sports clubs, gyms, and academies. The 360 Method starts from a diagnosis built on the club’s own data and ends with a 90-day plan and five indicators.'
    },
    catalog: [
      {
        name: { es: 'Consultoría', en: 'Consulting' },
        description: {
          es: 'Diagnóstico de captación, retención, ventas, marketing, finanzas y experiencia del cliente, y un plan de 90 días con metas. La consultoría presencial cubre Puebla y su zona metropolitana; la remota, el resto de México.',
          en: 'A diagnosis of acquisition, retention, sales, marketing, finance, and customer experience, plus a 90-day plan with targets. In-person consulting covers Puebla and its metro area; remote consulting covers the rest of Mexico.'
        }
      },
      {
        name: { es: 'Academy', en: 'Academy' },
        description: {
          es: 'Certificaciones propias para coaches y para el personal de servicio y ventas, con rúbrica de evidencia y vigencia de dos años. El folio se puede verificar en el sitio.',
          en: 'Its own certifications for coaches and for service and sales staff, with an evidence rubric and a two-year term. The folio can be checked on the site.'
        }
      },
      {
        name: { es: 'Club 360', en: 'Club 360' },
        description: {
          es: 'Software de gestión de club orientado a retención: socios, cobranza, acceso, alertas de deserción y el tablero del diagnóstico. Está en lista de espera, con beta prevista para 2027.',
          en: 'Club management software built around retention: members, billing, access, churn alerts, and the diagnosis dashboard. It is on a waitlist, with a beta planned for 2027.'
        }
      },
      {
        name: { es: 'INTELLIGENCE', en: 'INTELLIGENCE' },
        description: {
          es: 'App para entrenadores de baloncesto que captura la estadística del partido con reglamento FIBA, funciona sin conexión y se instala desde el navegador. Licencia de un solo pago.',
          en: 'An app for basketball coaches that captures the game’s stats under FIBA rules, works offline, and installs from the browser. One-time license.'
        }
      }
    ],
    contact: {
      person: 'Leonel De Aquino',
      role: 'CEO',
      website: 'https://evolution360.mx/',
      demo: 'https://evolution360.mx/estadistica/index.html',
      email: 'info@evolution360.mx',
      phone: '+52 222 299 4241'
    }
  },
  {
    slug: 'figgo',
    verified: false,
    name: 'Figgo',
    logo: '/empresas/figgo.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Venustiano Carranza 205, San Baltazar Campeche, 72550 Puebla',
      lat: 19.023535,
      lng: -98.204740,
    },
    shortDescription: {
      es: 'Virtech ofrece Figgo Enterprise, plataforma de logística para empresas de mensajería y paquetería.',
      en: 'Virtech offers Figgo Enterprise, a logistics platform for courier and parcel companies.'
    },
    industries: ['logistics'],
    problem: {
      es: 'Cuesta coordinar con repartidores y equipos, planear las rutas a mano consume horas y el cliente no ve el estado de su envío. Los procesos manuales dejan guías incorrectas y paquetes perdidos.',
      en: 'It is hard to coordinate with couriers and teams, planning routes by hand takes hours, and the customer cannot see the status of the shipment. Manual processes leave incorrect guides and lost packages.'
    },
    solution: {
      es: 'Figgo Enterprise, de Virtech SA de CV, genera guías masivas desde Excel, el panel o la API, y guías impresas con la marca del cliente. Rastrea el paquete en tiempo real, calcula la ruta con la distancia, el tráfico y las ventanas horarias, y guarda la evidencia con código QR, fotografía y geolocalización. Incluye una app para repartidores y avisos automáticos al cliente. Virtech fue fundada hace 8 años y tiene presencia en 8 países.',
      en: 'Figgo Enterprise, from Virtech SA de CV, creates waybills in bulk from Excel, the admin panel or the API, and printed waybills with the customer brand. It tracks the parcel in real time, calculates the route from distance, traffic and delivery time windows, and stores proof with a QR code, a photo and geolocation. It includes a courier app and automatic updates for the customer. Virtech was founded 8 years ago and has a presence in 8 countries.'
    },
    catalog: [
      {
        name: { es: 'Integración con los sistemas de tus clientes', en: 'Integration with customer systems' },
        description: {
          es: 'Conecta la plataforma con los sistemas que el cliente ya usa, como su tienda en línea o su sistema de almacén.',
          en: 'Connects the platform to the systems the customer already uses, such as their online store or warehouse system.'
        }
      },
      {
        name: { es: 'Subusuarios para tus clientes', en: 'Sub-users for your customers' },
        description: {
          es: 'Cuentas secundarias para que cada cliente gestione solo sus entregas.',
          en: 'Secondary accounts so each customer manages only their own deliveries.'
        }
      },
      {
        name: { es: 'Creación masiva de guías', en: 'Bulk waybill creation' },
        description: {
          es: 'Genera guías desde Excel, el panel administrativo o la API.',
          en: 'Creates waybills from Excel, the admin panel or the API.'
        }
      },
      {
        name: { es: 'Guías impresas personalizadas', en: 'Custom printed waybills' },
        description: {
          es: 'La guía lleva el logo, los datos y las instrucciones de la empresa, y puede incluir un campo para que el cliente firme al recibir.',
          en: 'The waybill carries the company logo, details and instructions, and can include a field for the customer to sign on delivery.'
        }
      },
      {
        name: { es: 'Rastreo de paquetes', en: 'Parcel tracking' },
        description: {
          es: 'Seguimiento en tiempo real para que el cliente sepa dónde va su envío.',
          en: 'Real-time tracking so the customer knows where the shipment is.'
        }
      },
      {
        name: { es: 'Optimización de rutas dinámicas', en: 'Dynamic route optimization' },
        description: {
          es: 'Calcula la ruta con la distancia, el tráfico y las ventanas horarias de entrega.',
          en: 'Calculates the route from distance, traffic and the delivery time windows.'
        }
      },
      {
        name: { es: 'Evidencias de recolección y entrega', en: 'Pickup and delivery proof' },
        description: {
          es: 'Registra cada recolección o entrega con código QR, fotografía y geolocalización.',
          en: 'Records each pickup or delivery with a QR code, a photo and geolocation.'
        }
      },
      {
        name: { es: 'Generación de reportes', en: 'Reports' },
        description: {
          es: 'Reportes personalizados y exportables de la operación.',
          en: 'Custom operational reports that can be exported.'
        }
      },
      {
        name: { es: 'Notificaciones al cliente final', en: 'End-customer notifications' },
        description: {
          es: 'Avisos automáticos del estado del envío.',
          en: 'Automatic updates on the shipment status.'
        }
      }
    ],
    contact: {
      website: 'https://virtech.mx'
    }
  },
  {
    slug: 'franki',
    verified: true,
    name: 'Franki',
    logo: '/empresas/franki.webp',
    region: {
      es: 'Bogotá, Colombia',
      en: 'Bogotá, Colombia'
    },
    location: {
      address: 'Calle 127 #58-45, Bogotá D.C., Colombia',
      lat: 4.706723,
      lng: -74.053969,
    },
    shortDescription: {
      es: 'Asistencia, turnos, capacitación y reportes de nómina para el personal operativo de cafeterías, restaurantes y hoteles.',
      en: 'Attendance, shifts, training and payroll reports for frontline staff at cafés, restaurants and hotels.'
    },
    industries: ['hrtech'],
    problem: {
      es: 'Las empresas con equipos de primera línea pierden miles de dólares cada mes por una mala planificación de turnos, ausentismo, novedades de nómina y alta rotación de personal. Reemplazar a un solo trabajador operativo cuesta entre 3,000 y 6,000 dólares al año, mientras que los gerentes pierden entre 6 y 12 horas semanales dando seguimiento a los empleados, cubriendo faltantes de personal y repitiendo procesos de capacitación. Estas ineficiencias incrementan los costos laborales, reducen la productividad y dificultan la continuidad de las operaciones diarias.',
      en: 'Companies with frontline teams lose thousands of dollars each month because of poor shift planning, absenteeism, payroll changes and high staff turnover. Replacing a single operational worker costs between 3,000 and 6,000 dollars a year, while managers lose between 6 and 12 hours a week following up with employees, covering staff shortages and repeating training. These inefficiencies raise labor costs, reduce productivity and make daily operations harder to keep running.'
    },
    solution: {
      es: 'Franki es un agente de recursos humanos impulsado por IA que automatiza la gestión de equipos de primera línea, incluyendo la programación de turnos, el control de asistencia, la incorporación de personal, la capacitación, la nómina y el soporte a los empleados. Identifica problemas operativos de manera proactiva y ejecuta procesos, reduciendo el trabajo manual y optimizando los costos laborales.',
      en: 'Franki is an AI-powered human resources agent that automates frontline team management, including shift scheduling, attendance tracking, onboarding, training, payroll and employee support. It identifies operational problems proactively and runs processes, reducing manual work and optimizing labor costs.'
    },
    catalog: [
      {
        name: {
          es: 'Plan Pro',
          en: 'Pro plan'
        },
        description: {
          es: 'Control de asistencia con reconocimiento facial y georreferenciación, turnos con IA, cálculo de horas extra y ausencias, reportes exportables y encuesta de satisfacción al marcar la salida. Desde $120.000 COP al mes para un equipo de 10 colaboradores.',
          en: 'Attendance with facial recognition and geolocation, AI shifts, overtime and absence calculation, exportable reports and a satisfaction survey at clock-out. From $120,000 COP a month for a team of 10 people.'
        }
      },
      {
        name: {
          es: 'Plan Premium',
          en: 'Premium plan'
        },
        description: {
          es: 'Todo lo de Pro, más academia virtual con cursos y evaluaciones en la app, y encuestas de satisfacción del cliente por QR o en una tablet de la sede. Desde $180.000 COP al mes para un equipo de 10 colaboradores.',
          en: 'Everything in Pro, plus a virtual academy with courses and assessments in the app, and customer satisfaction surveys by QR or on a tablet at the site. From $180,000 COP a month for a team of 10 people.'
        }
      },
      {
        name: {
          es: 'Plan Franki',
          en: 'Franki plan'
        },
        description: {
          es: 'Todo lo de Premium, más checklists de apertura y cierre, inspecciones y formularios a la medida, con evidencia fotográfica. Desde $200.000 COP al mes para un equipo de 10 colaboradores. El soporte es ilimitado y gratuito en todos los planes.',
          en: 'Everything in Premium, plus opening and closing checklists, inspections and custom forms, with photo evidence. From $200,000 COP a month for a team of 10 people. Support is unlimited and free on every plan.'
        }
      }
    ],
    contact: {
      website: 'https://franki.ai/',
      email: 'juan@franki.ai'
    }
  },
  {
    slug: 'fytic',
    verified: true,
    name: 'FyTic',
    logo: '/empresas/fytic-lockup.webp',
    logoInk: true,
    region: {
      es: 'Monterrey y Ciudad de México, México',
      en: 'Monterrey and Mexico City, Mexico'
    },
    shortDescription: {
      es: 'Sistema operativo LegalOps para equipos legales: expedientes, biblioteca jurídica, agentes y plazos en una memoria compartida.',
      en: 'LegalOps operating system for legal teams: case files, a legal library, agents and deadlines in shared memory.'
    },
    industries: ['legaltech'],
    problem: {
      es: 'En Latinoamérica, la adopción de inteligencia artificial en los equipos legales se triplicó, pero al utilizar herramientas genéricas a ciegas y sin control operativo, los errores legales crecieron un 700% en solo un año. Esta operación fragmentada deja el contexto, los criterios y los plazos atrapados en chats individuales o en la mente de cada abogado. Como resultado, los despachos y áreas jurídicas operan con nula transparencia sobre sus procesos: cuando un abogado se marcha o cambia de área, el conocimiento se pierde con él; las reformas pasan desapercibidas, el talento senior desperdicia tiempo en tareas operativas y una sola falla de seguimiento en un expediente puede detonar multas regulatorias superiores a los $70,000 MXN.',
      en: 'In Latin America, AI adoption in legal teams tripled, but using generic tools blindly and without operational control, legal errors grew 700% in just one year. This fragmented operation leaves context, criteria and deadlines trapped in individual chats or in each lawyer’s head. As a result, firms and legal departments operate with no transparency over their processes: when a lawyer leaves or changes area, the knowledge leaves with them; reforms go unnoticed, senior talent wastes time on operational tasks, and a single follow-up failure on a file can trigger regulatory fines above $70,000 MXN.'
    },
    solution: {
      es: 'FyTic es el sistema operativo para equipos legales en Latinoamérica que combina tecnología con la metodología de LegalOps para acompañar a las organizaciones en la eliminación de sus cuellos de botella. En un espacio seguro con cifrado bancario, centraliza los expedientes, una biblioteca legal con más de 50,000 documentos actualizados, agentes configurables y el control de plazos en una sola memoria contextual compartida. Así, el equipo conserva la estrategia mientras FyTic automatiza la operación con trazabilidad total: cuando un abogado se va, el conocimiento permanece, las fallas operativas desaparecen y cada organización gana entre un 10% y 25% de tiempo por expediente.',
      en: 'FyTic is the operating system for legal teams in Latin America that combines technology with the LegalOps methodology to help organizations eliminate their bottlenecks. In a secure space with bank-grade encryption, it centralizes case files, a legal library with more than 50,000 updated documents, configurable agents and deadline control in a single shared contextual memory. The team keeps the strategy while FyTic automates operations with full traceability: when a lawyer leaves, the knowledge stays, operational failures disappear, and each organization gains between 10% and 25% of time per file.'
    },
    catalog: [
      {
        name: {
          es: 'Plataforma SaaS de Operaciones Legales (LegalTech)',
          en: 'Legal Operations SaaS Platform (LegalTech)'
        },
        description: {
          es: 'Suscripción mensual por usuario (en planes Practice, Pro y Firm) a un sistema operativo integral para despachos y áreas jurídicas que centraliza expedientes, automatización con IA, firmas electrónicas y control de plazos.',
          en: 'Monthly per-user subscription (Practice, Pro and Firm plans) to an end-to-end operating system for firms and legal departments that centralizes case files, AI automation, electronic signatures and deadline control.'
        }
      },
      {
        name: {
          es: 'Implementación y Acompañamiento LegalOps',
          en: 'LegalOps Implementation and Support'
        },
        description: {
          es: 'Servicio de consultoría y despliegue estratégico en el que FyTic acompaña directamente a los equipos legales para mapear sus procesos, eliminar cuellos de botella y adoptar la metodología LegalOps sin frenar su operación diaria.',
          en: 'Consulting and strategic rollout in which FyTic works directly with legal teams to map their processes, eliminate bottlenecks and adopt the LegalOps methodology without stopping daily operations.'
        }
      },
      {
        name: {
          es: 'Certificación y Educación Ejecutiva (FyTic Legal Ops Certification)',
          en: 'Certification and Executive Education (FyTic Legal Ops Certification)'
        },
        description: {
          es: 'Programas de capacitación intensiva, cursos y clases magistrales enfocados en enseñar a abogados y líderes jurídicos a estructurar operaciones rentables, gestionar riesgos y aplicar inteligencia artificial con estándares institucionales.',
          en: 'Intensive training programs, courses and masterclasses focused on teaching lawyers and legal leaders to structure profitable operations, manage risk and apply artificial intelligence with institutional standards.'
        }
      },
      {
        name: {
          es: 'Comunidad y Red de Abogados FyTic',
          en: 'FyTic Lawyer Community and Network'
        },
        description: {
          es: 'Membresía y ecosistema profesional de más de 250 abogados con acceso a ponencias mensuales, foros prácticos, directorio de firmas y alianzas estratégicas con consultores LegalOps y organizaciones del sector.',
          en: 'Membership and professional ecosystem of more than 250 lawyers with access to monthly talks, practical forums, a firm directory and strategic alliances with LegalOps consultants and sector organizations.'
        }
      }
    ],
    contact: {
      website: 'https://www.fytic.com.mx/',
      demo: 'https://app.fytic.tech',
      email: 'contacto@fytic.com.mx'
    }
  },
  {
    slug: 'gogotrack',
    verified: true,
    name: 'GoGoTrack',
    logo: '/empresas/gogotrack.webp',
    logoInk: true,
    location: {
      address: 'Calle 3 Sur, Centro Histórico de Puebla, 72530',
      lat: 19.041271,
      lng: -98.202416,
    },
    shortDescription: {
      es: 'GPS, checadores y conteo de pasajeros para flotillas de transporte público.',
      en: 'GPS, checkers and passenger counts for public transport fleets.'
    },
    industries: ['mobility'],
    problem: {
      es: 'El concesionario no ve en un solo lugar dónde va cada unidad, si cumplió los tiempos de la ruta ni cuántos pasajeros subieron de verdad. El recaudo queda en lo que reporte el chofer o el checador.',
      en: 'The concession holder cannot see, in one place, where each vehicle is, whether it kept the route times, or how many passengers actually boarded. Fare collection depends on what the driver or the checker reports.'
    },
    solution: {
      es: 'GoGoTrack conecta el GPS, los sensores y el video de la unidad con una plataforma para transporte público, privado o de carga. El concesionario rastrea la flotilla, registra entradas y salidas en puntos de checado, cuenta subidas y bajadas, y compara ese conteo con el recaudo. GoGoPay cobra a bordo con tarjeta, Google Pay y Apple Pay.',
      en: 'GoGoTrack connects the vehicle GPS, sensors and video to one platform for public, private or freight transport. The concession holder tracks the fleet, records arrivals and departures at check points, counts boardings and alightings, and compares that count with fare collection. GoGoPay takes cards, Google Pay and Apple Pay on board.'
    },
    catalog: [
      {
        name: {
          es: 'GPS',
          en: 'GPS'
        },
        description: {
          es: 'Ubicación de la flotilla en tiempo real, con rutas, paradas, geocercas, alertas y reportes, en web y en app.',
          en: 'Real-time fleet location, with routes, stops, geofences, alerts and reports, on the web and in the app.'
        }
      },
      {
        name: {
          es: 'Checadores virtuales',
          en: 'Virtual checkers'
        },
        description: {
          es: 'Puntos de checado por ruta, con registro de entradas, salidas y tiempos de recorrido.',
          en: 'Check points along the route, with a record of arrivals, departures and trip times.'
        }
      },
      {
        name: {
          es: 'Contador de pasajeros',
          en: 'Passenger counter'
        },
        description: {
          es: 'Subidas y bajadas por unidad, con sensor, barras o cámara, para comparar el conteo con el recaudo.',
          en: 'Boardings and alightings per vehicle, by sensor, bars or camera, so the count can be compared with fare collection.'
        }
      },
      {
        name: {
          es: 'GoGoPay',
          en: 'GoGoPay'
        },
        description: {
          es: 'Terminal a bordo para cobrar con tarjeta de crédito o débito, Google Pay y Apple Pay.',
          en: 'An onboard terminal for credit and debit cards, Google Pay and Apple Pay.'
        }
      }
    ],
    contact: {
      person: 'Lenin Pérez',
      role: 'Fundador',
      website: 'https://gogotrack.mx/',
      email: 'gogotrackmx@gmail.com',
      phone: '+52 222 177 0159'
    }
  },
  {
    slug: 'happia',
    verified: true,
    name: 'HappIA',
    logo: '/empresas/happia.webp',
    logoInk: true,
    shortDescription: {
      es: 'Plataforma de felicidad laboral que toma el pulso del equipo por WhatsApp y anticipa el burnout.',
      en: 'Workplace happiness platform that takes the team pulse over WhatsApp and flags burnout early.'
    },
    industries: ['hrtech'],
    problem: {
      es: 'La rotación duele en cualquier industria. La encuesta anual de clima se queda en un cajón y el burnout aparece cuando la gente ya se está yendo.',
      en: 'Turnover hurts in any industry. The yearly climate survey sits in a drawer, and burnout shows up once people are already leaving.'
    },
    solution: {
      es: 'HappIA es una plataforma de Happiness as a Service. Toma el pulso del equipo en 5 segundos con check-ins anónimos por WhatsApp, agrupa las respuestas de al menos 4 personas para que un líder no las ate a alguien, señala el burnout antes de que se vuelva rotación y lo convierte en micro-acciones con el modelo SMILE.',
      en: 'HappIA is a Happiness as a Service platform. It takes the team pulse in 5 seconds with anonymous WhatsApp check-ins, groups answers in blocks of at least 4 people so a leader cannot tie them to someone, flags burnout before it becomes turnover, and turns that pulse into micro-actions with the SMILE model.'
    },
    catalog: [
      {
        name: {
          es: 'Check-ins por WhatsApp',
          en: 'WhatsApp check-ins'
        },
        description: {
          es: 'Micro-interacciones de pocos segundos, sin descargar una app, para escuchar al equipo antes de que el estrés sea un problema.',
          en: 'Check-ins of a few seconds, with no app to download, to hear the team before stress becomes a problem.'
        }
      },
      {
        name: {
          es: 'Alertas y tableros',
          en: 'Alerts and dashboards'
        },
        description: {
          es: 'Tableros predictivos y alertas tempranas de burnout y fricción, para decidir con el pulso del equipo.',
          en: 'Predictive dashboards and early alerts for burnout and friction, so decisions follow the team pulse.'
        }
      },
      {
        name: {
          es: 'Modelo SMILE',
          en: 'SMILE model'
        },
        description: {
          es: 'Ciclo Sense, Mobilize, Inspire, Lead with Data y Evaluate: del pulso a propuestas de acción para los líderes.',
          en: 'The Sense, Mobilize, Inspire, Lead with Data and Evaluate cycle: from the pulse to actions for leaders.'
        }
      }
    ],
    contact: {
      website: 'https://happia.lat/'
    }
  },
  {
    slug: 'help-ai',
    verified: false,
    name: 'Help AI',
    logo: '/empresas/help-ai.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Calzada Zavaleta #1108, Torre Alfa, Int. 1302-B, Santa Cruz Buena Vista, Puebla, Pue. 72150',
      lat: 19.062850,
      lng: -98.250369,
    },
    shortDescription: {
      es: 'Agentes de IA para lo legal y lo fiscal de México, con legislación federal y de los 32 estados.',
      en: 'AI agents for Mexican legal and tax work, covering federal law and the laws of all 32 states.'
    },
    industries: ['legaltech', 'taxtech'],
    problem: {
      es: 'Abogados, contadores y fiscalistas pierden semanas en investigar y preparar asuntos con la legislación federal y estatal. Una herramienta genérica no cita el fundamento mexicano que el asunto necesita.',
      en: 'Lawyers, accountants and tax advisors spend weeks researching and preparing matters under federal and state law. A generic tool does not cite the Mexican basis the matter needs.'
    },
    solution: {
      es: 'Help AI ofrece más de 30 agentes especializados, cada uno enfocado en una materia legal o fiscal de México. El usuario recibe una base de trabajo con su fundamento para revisarla. El sitio describe planes desde $499 + IVA al mes, una prueba de 3 días y operación pensada para confidencialidad, con buenas prácticas de ISO 42001.',
      en: 'Help AI offers more than 30 specialized agents, each focused on a Mexican legal or tax subject. The user receives a working draft with its basis to review. The site describes plans from $499 + VAT a month, a 3-day trial and an operation designed for confidentiality, following ISO 42001 practices.'
    },
    catalog: [
      {
        name: { es: 'Agentes especializados', en: 'Specialized agents' },
        description: {
          es: 'Más de 30 agentes para materias como jurídico, fiscal, aduanero, notarial, laboral y civil. Cada uno consulta legislación federal y estatal.',
          en: 'More than 30 agents for subjects such as legal, tax, customs, notarial, labor and civil matters. Each one consults federal and state law.'
        }
      },
      {
        name: { es: 'Plan Estándar', en: 'Standard plan' },
        description: {
          es: '$499 MXN al mes + IVA, con 4.5 millones de tokens, un usuario y acceso a agentes especializados. Incluye prueba de 3 días.',
          en: '$499 MXN a month + VAT, with 4.5 million tokens, one user and access to specialized agents. It includes a 3-day trial.'
        }
      },
      {
        name: { es: 'Plan Plus', en: 'Plus plan' },
        description: {
          es: '$999 MXN al mes + IVA, con 21 millones de tokens y acceso a agentes especializados y avanzados.',
          en: '$999 MXN a month + VAT, with 21 million tokens and access to specialized and advanced agents.'
        }
      },
      {
        name: { es: 'Plan Premium', en: 'Premium plan' },
        description: {
          es: '$1,999 MXN al mes + IVA, con 52.5 millones de tokens y acceso a todos los agentes disponibles.',
          en: '$1,999 MXN a month + VAT, with 52.5 million tokens and access to every available agent.'
        }
      }
    ],
    contact: {
      website: 'https://www.help-ai.mx/',
      email: 'soporte@help-ai.mx'
    }
  },

  {
    slug: 'hexa-group',
    verified: true,
    name: 'Hexa Group',
    logo: '/empresas/hexa-group.webp',
    logoDark: true,
    region: {
      es: 'Playa del Carmen, Quintana Roo, México',
      en: 'Playa del Carmen, Quintana Roo, Mexico'
    },
    location: {
      address: 'Playa del Carmen, Quintana Roo',
      lat: 20.646285,
      lng: -87.080787,
    },
    shortDescription: {
      es: 'Biotecnología que convierte plásticos en proteína para alimento de animales acuáticos.',
      en: 'Biotechnology that turns plastics into protein for aquatic animal feed.'
    },
    industries: ['agtech'],
    problem: {
      es: 'El plástico sigue acumulándose y, al mismo tiempo, la piscicultura y los animales acuáticos exóticos necesitan proteína de alto rendimiento a un costo que puedan pagar.',
      en: 'Plastic keeps piling up and, at the same time, fish farming and exotic aquatic animals need high-performance protein at a cost they can pay.'
    },
    solution: {
      es: 'Hexa Group usa insectos para digerir plásticos y convertirlos en bio-proteínas. Con eso produce alimento de alta proteína, de costo competitivo y alto rendimiento, para animales acuáticos exóticos y piscicultura.',
      en: 'Hexa Group uses insects to digest plastics and turn them into bio-proteins. From that it produces high-protein feed, at a competitive cost and with high performance, for exotic aquatic animals and fish farming.'
    },
    catalog: [
      {
        name: {
          es: 'Bio-procesamiento ecológico',
          en: 'Ecological bioprocessing'
        },
        description: {
          es: 'Insectos digieren plásticos y los convierten en proteína de alta calidad para la industria animal.',
          en: 'Insects digest plastics and turn them into high-quality protein for the animal industry.'
        }
      },
      {
        name: {
          es: 'Alimento de alta proteína',
          en: 'High-protein feed'
        },
        description: {
          es: 'Alimento para animales acuáticos exóticos y piscicultura, de costo competitivo y alto rendimiento.',
          en: 'Feed for exotic aquatic animals and fish farming, at a competitive cost and with high performance.'
        }
      },
      {
        name: {
          es: 'Consultoría en biotecnología',
          en: 'Biotechnology consulting'
        },
        description: {
          es: 'Asesoría para empresas que quieren implementar tecnologías sostenibles de bio-procesamiento.',
          en: 'Advice for companies that want to implement sustainable bioprocessing technologies.'
        }
      }
    ],
    contact: {
      person: 'Isaac de la Rosa',
      role: 'Director General',
      website: 'https://hexagroup.lat/',
      email: 'direccion@hexagroup.lat'
    }
  },
  {
    slug: 'hueyas',
    verified: true,
    name: 'Hueyas',
    logo: '/empresas/hueyas.webp',
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'App para coordinar los paseos del perro en casa. Hoy se puede crear la photo card; la app de paseos abre después.',
      en: 'App to coordinate dog walks at home. The photo card can be created now; the walk app opens later.'
    },
    industries: ['software'],
    problem: {
      es: 'En una casa con perro se repite la misma pregunta: quién lo sacó hoy, cuánto caminó y si ya cumplió su meta. Esos avisos suelen vivir en el chat familiar.',
      en: 'In a home with a dog the same question keeps coming back: who walked them today, how far they went and whether the daily goal is done. Those updates usually live in the family chat.'
    },
    solution: {
      es: 'Hueyas se presenta como la app para coordinar los paseos de casa. Cada perro tiene perfil, meta diaria y racha; al salir, la casa puede seguir el recorrido en vivo. Hoy el sitio permite crear una photo card en pixel art. La app de paseos todavía no está abierta: el sitio dice que abrirá después, en grupos pequeños. El mapa en vivo queda solo para quienes forman parte del hogar.',
      en: 'Hueyas presents itself as the app to coordinate walks at home. Each dog has a profile, a daily goal and a streak; when someone leaves, the household can follow the route live. Today the site lets people create a pixel-art photo card. The walk app is not open yet: the site says it will open later, in small groups. The live map stays visible only to people in the household.'
    },
    catalog: [
      {
        name: { es: 'Photo card', en: 'Photo card' },
        description: {
          es: 'Quiz de 7 preguntas para personalizar al perro y guardar una photo card en pixel art. El sitio indica que no tiene costo.',
          en: 'A 7-question quiz to personalize the dog and save a pixel-art photo card. The site says it has no cost.'
        }
      },
      {
        name: { es: 'Casa y paseos', en: 'Home and walks' },
        description: {
          es: 'Cuando abra la app: registrar a la jauría, avisar al salir, seguir el mapa en vivo y guardar kilómetros, racha e historial.',
          en: 'When the app opens: register the pack, notify the home when a walk starts, follow the live map and keep kilometers, streak and history.'
        }
      },
      {
        name: { es: 'Comunidad', en: 'Community' },
        description: {
          es: 'Tabla opcional con foto, nombre y kilómetros. El sitio aclara que no muestra rutas ni ubicación.',
          en: 'Optional board with photo, name and kilometers. The site states that it does not show routes or location.'
        }
      }
    ],
    contact: {
      website: 'https://hueyas.com/'
    }
  },
  {
    slug: 'kairon',
    verified: false,
    name: 'KAIRON',
    logo: '/empresas/kairon.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Laboratorio de inteligencia aplicada en Puebla: software a la medida que se construye, se mide y se ajusta con evidencia.',
      en: 'Applied-intelligence lab in Puebla: custom software that is built, measured and adjusted with evidence.'
    },
    industries: ['software'],
    problem: {
      es: 'La empresa tiene un problema operativo que ya cuesta tiempo o dinero, y el software de catálogo no parte de cómo funciona esa operación. A veces ni siquiera hace falta un sistema nuevo.',
      en: 'The company has an operational problem that already costs time or money, and catalog software does not start from how that operation actually works. Sometimes a new system is not even the answer.'
    },
    solution: {
      es: 'KAIRON se describe como un laboratorio, no una fábrica. Estudia la operación, construye lo mínimo para probar una hipótesis y mide el cambio en el negocio. El sitio dice que trabaja con pocos clientes a la vez y que la inteligencia artificial amplifica el juicio humano, sin sustituirlo. El primer paso publicado es un diagnóstico de la operación.',
      en: 'KAIRON describes itself as a lab, not a factory. It studies the operation, builds the smallest piece needed to test a hypothesis and measures the change in the business. The site says it works with few clients at a time and that artificial intelligence amplifies human judgment without replacing it. The published first step is a diagnosis of the operation.'
    },
    catalog: [
      {
        name: { es: 'Diagnóstico', en: 'Diagnosis' },
        description: {
          es: 'Primera conversación sobre la operación, con un agente en línea o por WhatsApp y correo. El sitio indica que lo que se cuenta se usa solo para preparar esa conversación.',
          en: 'A first conversation about the operation, with an online agent or by WhatsApp and email. The site says what is shared is used only to prepare that conversation.'
        }
      },
      {
        name: { es: 'Software a la medida', en: 'Custom software' },
        description: {
          es: 'Sistemas construidos dentro de la operación real, sin demos de catálogo ni módulos que nadie pidió.',
          en: 'Systems built inside the real operation, without catalog demos or modules nobody asked for.'
        }
      },
      {
        name: { es: 'Medición y ajuste', en: 'Measurement and adjustment' },
        description: {
          es: 'Se mide qué cambió en el negocio y se ajusta hasta que los números lo confirmen.',
          en: 'The team measures what changed in the business and adjusts until the numbers confirm it.'
        }
      }
    ],
    contact: {
      website: 'https://kairon.mx/',
      email: 'hola@kairon.mx',
      phone: '+52 55 2103 5366'
    }
  },

  {
    slug: 'karggu',
    verified: true,
    name: 'Karggu',
    logo: '/empresas/karggu.webp',
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Puebla, Puebla',
      lat: 19.043798,
      lng: -98.198151,
    },
    shortDescription: {
      es: 'Plataforma que conecta paquetería, cliente y destinatario con tracking, Carta Porte y control de saldos.',
      en: 'Platform connecting carriers, customers and recipients with tracking, Carta Porte and balance control.'
    },
    industries: ['logistics'],
    problem: {
      es: 'La paquetería genera las guías a mano, una por una, y la información de facturación vive repartida entre archivos y personas. El cliente no tiene visibilidad del status de sus entregas, así que llama para preguntar; los sobrecargos se documentan tarde y buena parte nunca se cobra. Y sin un lugar donde vivan los precios y acuerdos de cada cliente, cada cotización se negocia de nuevo.',
      en: 'The carrier issues waybills by hand, one at a time, and billing information sits scattered across files and people. The customer has no visibility into delivery status, so they call to ask; surcharges get documented late and a good share is never billed. And with no single place holding each customer’s prices and agreements, every quote is renegotiated from scratch.'
    },
    solution: {
      es: 'Una plataforma que conecta a los tres actores del envío. La paquetería vincula ventas y operación en un solo lugar; el cliente genera, visualiza y sigue sus envíos y controla su gasto logístico en autoservicio; el destinatario rastrea su paquete, recibe la notificación de entrega y reporta incidencias por daño. Trae tracking, Carta Porte, control de saldos por cliente y báscula inteligente, con usuarios, almacenes, vehículos, rutas y operadores ilimitados. Se cobra por guía generada.',
      en: 'A platform that connects the three parties in a shipment. The carrier links sales and operations in one place; the customer creates, views and tracks shipments and controls logistics spend through self-service; the recipient tracks the parcel, gets the delivery notification and reports damage incidents. It includes tracking, Carta Porte, per-customer balance control and a smart scale, with unlimited users, warehouses, vehicles, routes and operators. Billing is per waybill generated.'
    },
    contact: {
      website: 'https://karggu.com/',
      email: 'admin@karggu.com'
    }
  },
  {
    slug: 'keeui',
    verified: false,
    name: 'KeeUI Solar',
    logo: '/empresas/keeui.webp',
    logoDark: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Plataforma para profesionales de energía: catálogo, diseño de proyectos solares, irradiancia y capacitación.',
      en: 'Platform for energy professionals: catalog, solar project design, irradiance and training.'
    },
    industries: ['climatech'],
    problem: {
      es: 'El integrador pierde tiempo pidiendo catálogos, precios y fichas técnicas en varios lugares, y armar un diseño o una propuesta solar se vuelve un trabajo aparte.',
      en: 'The installer loses time requesting catalogs, prices and datasheets in several places, and putting together a solar design or proposal becomes a separate job.'
    },
    solution: {
      es: 'KeeUI Solar reúne un catálogo de paneles, inversores, estructura, monitoreo y cargadores para vehículos eléctricos, con precios en tiempo real. La app arma diseños y propuestas con datos técnicos, precios e irradiancia, y la plataforma ofrece training y consultoría para profesionales de energía.',
      en: 'KeeUI Solar brings together a catalog of panels, inverters, mounting, monitoring and EV chargers, with real-time prices. The app builds designs and proposals from technical data, prices and irradiance, and the platform offers training and consulting for energy professionals.'
    },
    catalog: [
      {
        name: { es: 'Catálogo de equipo', en: 'Equipment catalog' },
        description: {
          es: 'Paneles, inversores, estructuras, monitoreo IoT, cargadores para vehículos eléctricos y seguimiento solar, con precios de distribución y fichas técnicas.',
          en: 'Panels, inverters, mounting, IoT monitoring, EV chargers and solar tracking, with distributor prices and datasheets.'
        }
      },
      {
        name: { es: 'Diseño y propuestas', en: 'Design and proposals' },
        description: {
          es: 'La app crea diseños y propuestas con datos técnicos, precios e irradiancia solar, y puede generar un reporte automático.',
          en: 'The app creates designs and proposals with technical data, prices and solar irradiance, and can generate an automatic report.'
        }
      },
      {
        name: { es: 'Training y consultoría', en: 'Training and consulting' },
        description: {
          es: 'Cursos del mercado y consultoría ambiental y de economía circular para proyectos de energía.',
          en: 'Market courses and environmental and circular-economy consulting for energy projects.'
        }
      }
    ],
    contact: {
      website: 'https://keeui.com/',
      email: 'hola@keeui.com',
      phone: '+52 222 577 8114'
    }
  },

  {
    slug: 'kigo',
    verified: true,
    name: 'Kigo',
    logo: '/empresas/kigo.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Calle Villa Juárez 6, La Paz, 72160 Puebla',
      lat: 19.051956,
      lng: -98.226905,
    },
    shortDescription: {
      es: 'Plataforma de accesos, identidad y pagos para estacionamientos, residencias, escuelas y corporativos.',
      en: 'Platform for access, identity and payments across parking, residential, school and corporate sites.'
    },
    industries: ['mobility'],
    problem: {
      es: 'Entrar, pagar y salir de un estacionamiento, un fraccionamiento o un colegio sigue dependiendo de filas, efectivo y registros que no se hablan. La operación no puede mostrar con evidencia quién entró, cuándo y bajo qué regla, y cada sede resuelve el acceso con un sistema distinto.',
      en: 'Getting in, paying and leaving a parking lot, a gated community or a school still depends on queues, cash and records that do not talk to each other. Operations cannot show, with evidence, who entered, when and under which rule, and each site solves access with a different system.'
    },
    solution: {
      es: 'Una sola plataforma para el control de accesos, la identidad y los pagos, conectada a la infraestructura que ya existe: barreras, puertas, torniquetes, elevadores y parquímetros. Identifica a la persona, valida las reglas y abre el acceso, y deja registro de quién, cuándo, dónde y bajo qué regla. Funciona con app, QR, placa, NFC/RFID o biometría. Nació en 2010 como parquímetro virtual y hoy opera en más de 75 ciudades.',
      en: 'One platform for access control, identity and payments, plugged into infrastructure that is already there: barriers, doors, turnstiles, elevators and parking meters. It identifies the person, checks the rules and opens the access, and records who, when, where and under which rule. It works with the app, QR, a license plate, NFC/RFID or biometrics. It started in 2010 as a virtual parking meter and now operates in more than 75 cities.'
    },
    catalog: [
      {
        name: {
          es: 'Parquímetro virtual Parkimovil',
          en: 'Parkimovil virtual parking meter'
        },
        description: {
          es: 'Cobro de estacionamiento en vía pública desde el celular, sin monedas.',
          en: 'On-street parking payment from the phone, with no coins.'
        }
      },
      {
        name: {
          es: 'Estacionamiento digital',
          en: 'Digital parking'
        },
        description: {
          es: 'Pago de estacionamiento desde la app, sin fila ni efectivo.',
          en: 'Parking payment from the app, with no queue and no cash.'
        }
      },
      {
        name: {
          es: 'Kigo Residencial',
          en: 'Kigo Residential'
        },
        description: {
          es: 'Accesos de fraccionamientos y edificios con app, QR o placa.',
          en: 'Access for gated communities and buildings with the app, QR or a license plate.'
        }
      },
      {
        name: {
          es: 'Kigo Corporativo',
          en: 'Kigo Corporate'
        },
        description: {
          es: 'Accesos, visitas y permisos de oficinas en una sola consola.',
          en: 'Office access, visitors and permissions in a single console.'
        }
      },
      {
        name: {
          es: 'Kigo Universidades',
          en: 'Kigo Universities'
        },
        description: {
          es: 'Accesos de campus con la misma identidad y trazabilidad.',
          en: 'Campus access under the same identity and traceability.'
        }
      },
      {
        name: {
          es: 'Kigo Colegios',
          en: 'Kigo Schools'
        },
        description: {
          es: 'Entradas y salidas escolares, con aviso cuando el estudiante entra o sale.',
          en: 'School entry and exit, with a notice when the student comes in or leaves.'
        }
      }
    ],
    contact: {
      website: 'https://kigo.pro/',
      email: 'ventas@kigo.pro',
      phone: '+52 222 790 0170'
    }
  },
  {
    slug: 'komuni',
    verified: true,
    name: 'Komuni',
    logo: '/empresas/komuni.webp',
    logoDark: true,
    shortDescription: {
      es: 'Traveltech de turismo rural y comunitario: marketplace de experiencias, comercialización y marketing, y una academia para profesionalizar al prestador.',
      en: 'Rural and community tourism traveltech: an experiences marketplace, commercialization and marketing, and an academy to professionalize the provider.'
    },
    industries: ['traveltech'],
    problem: {
      es: 'Los negocios de turismo rural dependen del boca a boca. El propio sitio señala que hoy más del 60% de las reservas turísticas se hacen en línea, y que un negocio sin presencia digital pierde clientes cada día. Las experiencias ya existen; lo que falta es visibilidad, herramientas digitales y un canal de venta.',
      en: 'Rural tourism businesses depend on word of mouth. The site itself says that today more than 60% of tourist bookings are made online, and that a business with no digital presence loses customers every day. The experiences already exist; what is missing is visibility, digital tools, and a sales channel.'
    },
    solution: {
      es: 'Komuni conecta viajeros con comunidades, guías y proyectos de naturaleza, cultura y aventura, y acompaña a ejidos, pymes y emprendedores rurales con tres piezas: el marketplace, la comercialización y el marketing, y la academia. La fundaron Aline Noyola de la Llave y Pep Albalat. Nació en Barcelona a partir de una investigación doctoral y hoy opera desde México. En su sitio aparecen el Premio u-GOB 2025 a la Innovación Pública, los XX Premios Emprendedores del CETT y el Premio a la Excelencia Turística Miguel Alemán.',
      en: 'Komuni connects travelers with communities, guides, and nature, culture, and adventure projects, and supports ejidos, small businesses, and rural entrepreneurs with three pieces: the marketplace, commercialization and marketing, and the academy. Aline Noyola de la Llave and Pep Albalat founded it. It started in Barcelona from doctoral research and now operates from Mexico. Its site lists the 2025 u-GOB Public Innovation Award, the 20th CETT Entrepreneur Awards, and the Miguel Alemán Tourism Excellence Award.'
    },
    catalog: [
      {
        name: {
          es: 'Marketplace',
          en: 'Marketplace'
        },
        description: {
          es: 'Venta de experiencias, alojamientos y servicios en komuni.mx. El plan gratuito ya incluye aparecer en la plataforma. Entre los destinos publicados están Teotihuacán, Hidalgo, Michoacán, Ciudad de México, Quintana Roo, Yucatán, Puebla, Oaxaca y Baja California Sur.',
          en: 'Sale of experiences, lodging, and services on komuni.mx. The free plan already includes a listing on the platform. Published destinations include Teotihuacan, Hidalgo, Michoacán, Mexico City, Quintana Roo, Yucatán, Puebla, Oaxaca, and Baja California Sur.'
        }
      },
      {
        name: {
          es: 'Comercialización y marketing',
          en: 'Commercialization and marketing'
        },
        description: {
          es: 'Marketing digital para el prestador: redes, campañas en Meta y Google, foto y video, y respuesta a mensajes y reseñas. El plan publicado arranca en $2,500 MXN al mes, se puede cancelar cuando quieran y no tiene permanencia. El plan gratuito no incluye estas piezas.',
          en: 'Digital marketing for the provider: social networks, Meta and Google campaigns, photo and video, and replies to messages and reviews. The published plan starts at $2,500 MXN a month, can be cancelled at any time, and has no minimum term. The free plan does not include these pieces.'
        }
      },
      {
        name: {
          es: 'Academia',
          en: 'Academy'
        },
        description: {
          es: 'Academia virtual de turismo y capacitaciones para profesionalizar el negocio, el marketing y la venta en línea. Viene incluida en el plan gratuito y en el de pago.',
          en: 'A virtual tourism academy and training to professionalize the business, its marketing, and online sales. It is included in both the free plan and the paid plan.'
        }
      }
    ],
    contact: {
      website: 'https://komuni.mx/',
      email: 'info@komuni.mx',
      phone: '+52 1 775 182 4160'
    }
  },
  {
    slug: 'kotemah',
    verified: true,
    name: 'Kotemah',
    logo: '/empresas/kotemah.webp',
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Priv. 25 Poniente 4306, Belisario Domínguez, 72180 Puebla',
      lat: 19.049929,
      lng: -98.234400,
    },
    shortDescription: {
      es: 'Equipos de manipulación de carga en gravedad cero y exoesqueletos para la industria.',
      en: 'Zero-gravity load handling equipment and exoskeletons for industry.'
    },
    industries: ['industry40'],
    problem: {
      es: 'Levantar, empujar y transportar carga desgasta al operador, y a la planta le cuesta en incapacidades, rotación y ritmo perdido. Además es obligación normativa: la NOM-036-1-STPS-2018 exige identificar, analizar, prevenir y controlar el riesgo ergonómico en toda tarea que maneje cargas desde 3 kg, y sostenerlo con evidencia documentada. La mayoría de las plantas no tiene con qué demostrarlo.',
      en: 'Lifting, pushing and carrying loads wears the operator down, and it costs the plant in sick leave, turnover and lost pace. It is also a legal obligation: Mexico’s NOM-036-1-STPS-2018 requires identifying, analyzing, preventing and controlling ergonomic risk in every task handling loads of 3 kg or more, backed by documented evidence. Most plants have no way to prove it.'
    },
    solution: {
      es: 'Un ecosistema que cuida el cuerpo del operador y sostiene el expediente. Equipos de manipulación de carga en gravedad cero y exoesqueletos que quitan el esfuerzo de la tarea sin rediseñar la línea, más ErgoSoft para levantar la evaluación ergonómica, documentar los controles y llevar el seguimiento que pide la norma.',
      en: 'An ecosystem that protects the operator’s body and keeps the records straight. Zero-gravity load handling equipment and exoskeletons take the strain out of the task without redesigning the line, plus ErgoSoft to run the ergonomic assessment, document controls and keep the follow-up the standard requires.'
    },
    catalog: [
      {
        name: {
          es: 'Dronebox',
          en: 'Dronebox'
        },
        description: {
          es: 'Asistente robótico de transporte de carga que identifica escalones, escaleras rectas y caracol para asistir en el traslado. Capacidad de hasta 500 kg.',
          en: 'Robotic load transport assistant that identifies steps, straight and spiral staircases to assist in load carrying. Capacity up to 500 kg.'
        },
        image: '/empresas/kotemah/dronebox.webp'
      },
      {
        name: {
          es: 'LEXA WS UBF',
          en: 'LEXA WS UBF'
        },
        description: {
          es: 'Esqueleto artificial portátil que asiste al operador en tareas repetitivas de carga. Asistencia de 1.5 a 16 kg.',
          en: 'Wearable artificial skeleton that assists the operator in repetitive load-bearing tasks. Load assistance of 1.5 to 16 kg.'
        },
        image: '/empresas/kotemah/lexa-ws-ubf.webp'
      },
      {
        name: {
          es: 'COBHAN',
          en: 'COBHAN'
        },
        description: {
          es: 'Equipo neumático o eléctrico que asiste en la carga de materiales pesados, eliminando el riesgo de lesiones lumbares. Capacidad de 20 a 250 kg.',
          en: 'Pneumatic or electric equipment that assists in loading heavy materials, eliminating the risk of lower back injuries. Capacity from 20 to 250 kg.'
        },
        image: '/empresas/kotemah/cobhan.webp'
      },
      {
        name: {
          es: 'CORI',
          en: 'CORI'
        },
        description: {
          es: 'Equipo de asistencia de carga para tareas de transferencia en líneas de producción. Capacidad de 20 a 50 kg.',
          en: 'Load assistance equipment for transfer tasks on production lines. Capacity from 20 to 50 kg.'
        },
        image: '/empresas/kotemah/cori.webp'
      }
    ],
    contact: {
      person: 'Rodrigo Ruiz',
      email: 'ventas.koteos@gmail.com',
      phone: '+52 222 190 1740'
    }
  },
  {
    slug: 'lenmi',
    verified: false,
    name: 'LenMi',
    logo: '/empresas/lenmi.webp',
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Adelanto de nómina y beneficios para colaboradores, operados por WhatsApp y sin carga administrativa para la empresa.',
      en: 'Salary advances and employee benefits, run over WhatsApp and without an administrative load for the company.'
    },
    industries: ['hrtech'],
    problem: {
      es: 'El colaborador necesita liquidez antes de la quincena, y la empresa no quiere administrar préstamos internos ni cargar con el trámite.',
      en: 'The employee needs cash before payday, and the company does not want to run internal loans or take on the paperwork.'
    },
    solution: {
      es: 'LenMi ofrece a las empresas un beneficio de adelanto de nómina. El sitio indica que la empresa no asume costos ni pone dinero: LenMi firma convenio, activa a los colaboradores y ejecuta la operación por WhatsApp. Publica tasa desde 6% + IVA, comisión por apertura desde 3.5% + IVA y costo por uso de $129 + IVA, sujeto a revisión. El sitio reporta más de 7 años, más de 50 clientes y más de 30 mil colaboradores registrados.',
      en: 'LenMi offers companies a salary-advance benefit. The site says the company takes on no cost and puts up no money: LenMi signs an agreement, activates employees and runs the operation over WhatsApp. It publishes a rate from 6% + VAT, an opening fee from 3.5% + VAT and a usage cost of $129 + VAT, subject to review. The site reports more than 7 years, more than 50 clients and more than 30,000 registered employees.'
    },
    catalog: [
      {
        name: { es: 'Convenio con la empresa', en: 'Company agreement' },
        description: {
          es: 'LenMi y la empresa firman convenio, los colaboradores se activan y LenMi ejecuta la carga administrativa.',
          en: 'LenMi and the company sign an agreement, employees are activated and LenMi runs the administrative work.'
        }
      },
      {
        name: { es: 'Operación por WhatsApp', en: 'WhatsApp operation' },
        description: {
          es: 'El colaborador arma su expediente por WhatsApp para acceder al adelanto, en el canal que ya usa.',
          en: 'The employee builds their file over WhatsApp to access the advance, on the channel they already use.'
        }
      },
      {
        name: { es: 'Condiciones publicadas', en: 'Published terms' },
        description: {
          es: 'Tasa desde 6% + IVA, comisión por apertura desde 3.5% + IVA y costo por uso de $129 + IVA. El sitio indica que está sujeto a revisión.',
          en: 'Rate from 6% + VAT, opening fee from 3.5% + VAT and usage cost of $129 + VAT. The site says this is subject to review.'
        }
      }
    ],
    contact: {
      website: 'https://lenmi.com.mx/',
      phone: '+52 221 113 1203'
    }
  },
  {
    slug: 'lombris',
    verified: false,
    name: 'Lombris',
    logo: '/empresas/lombris.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Lombricompostaje para hogar o comercio: transforma residuos orgánicos, recolecta la lombricomposta y la destina a regenerar suelo.',
      en: 'Vermicomposting for homes or businesses: it transforms organic waste, collects the compost and uses it to regenerate soil.'
    },
    industries: ['climatech'],
    problem: {
      es: 'Los residuos orgánicos del hogar o del comercio suelen irse a la basura. Separarlos y compostarlos en poco espacio no es evidente, y el suelo en erosión necesita abono.',
      en: 'Organic waste from a home or a business usually goes out with the trash. Separating and composting it in a small space is not obvious, and eroded soil needs compost.'
    },
    solution: {
      es: 'Lombris ofrece un servicio de transformación de residuos orgánicos con lombricompostaje. El sitio indica que remunera por cada kilo de lombricomposta, la recolecta cada quince días y la prepara para regenerar suelos en erosión, con el objetivo de ayudar a mitigar el cambio climático. El contacto publicado está en Puebla.',
      en: 'Lombris offers a service that transforms organic waste through vermicomposting. The site says it pays for each kilo of compost, collects it every two weeks and prepares it to regenerate eroded soils, with the aim of helping mitigate climate change. The published contact is in Puebla.'
    },
    catalog: [
      {
        name: { es: 'Lombrigranja', en: 'Worm farm' },
        description: {
          es: 'Sistema para hacer lombricomposta en casa o comercio, incluso en un espacio reducido y sin jardín.',
          en: 'A system to make vermicompost at home or in a business, including in a small space and without a garden.'
        }
      },
      {
        name: { es: 'Recolección quincenal', en: 'Biweekly collection' },
        description: {
          es: 'Lombris recolecta la lombricomposta cada quince días para prepararla y destinarla a la regeneración de suelos.',
          en: 'Lombris collects the vermicompost every two weeks to prepare it and use it for soil regeneration.'
        }
      },
      {
        name: { es: 'Incentivos e impacto', en: 'Incentives and impact' },
        description: {
          es: 'El sitio describe una remuneración por kilo producido y una plataforma de incentivos e impacto.',
          en: 'The site describes payment per kilo produced and an incentives and impact platform.'
        }
      }
    ],
    contact: {
      website: 'https://lombrisweb.zentro.com.mx/',
      email: 'contact@lombris.com',
      phone: '+52 221 647 5907'
    }
  },

  {
    slug: 'luyoa',
    verified: true,
    name: 'Luyoa',
    logo: '/empresas/luyoa.webp',
    logoDark: true,
    region: {
      es: 'Ciudad de México, México',
      en: 'Mexico City, Mexico'
    },
    location: {
      address: 'Cda. Augusto Rodin 498, Insurgentes Mixcoac, Benito Juárez, 03920 Ciudad de México',
      lat: 19.378823,
      lng: -99.182320,
    },
    shortDescription: {
      es: 'Tarjeta de lealtad digital para cafeterías, restaurantes y cadenas: el cliente la guarda en Apple Wallet o Google Wallet, sin descargar una app.',
      en: 'Digital loyalty card for cafés, restaurants and chains: the customer keeps it in Apple Wallet or Google Wallet, with no app to download.'
    },
    industries: ['retailtech'],
    problem: {
      es: 'La tarjeta de papel se pierde o llega llena de sellos que nadie registró. Una app de puntos pide una descarga que casi nadie hace. El negocio no sabe quién dejó de venir, y las promociones salen sin medir si alguien regresó por ellas.',
      en: 'A paper card gets lost or comes back full of stamps nobody recorded. A points app asks for a download almost nobody makes. The business does not know who stopped coming, and promotions go out without measuring whether anyone came back for them.'
    },
    solution: {
      es: 'Luyoa es una tarjeta de lealtad digital para cafeterías, restaurantes y cadenas en México. El cliente escanea un QR y la guarda en Apple Wallet o Google Wallet, con el logo y los colores del negocio. Cada visita suma un sello, puntos o cashback, en cualquier sucursal y en la misma tarjeta. El negocio ve visitas, clientes que regresan y recompensas de cada sucursal en un solo panel, y le escribe al cliente cuando deja de venir. Se conecta con Odoo, Soft Restaurant, Wansoft y Loyverse; sin integración, el equipo suma el sello desde un celular o una tablet en caja. Los datos de los clientes son del negocio.',
      en: 'Luyoa is a digital loyalty card for cafés, restaurants and chains in Mexico. The customer scans a QR code and saves it in Apple Wallet or Google Wallet, with the business logo and colors. Each visit adds a stamp, points or cashback, at any branch and on the same card. The business sees visits, returning customers and rewards for each branch in one panel, and writes to the customer when they stop coming. It connects with Odoo, Soft Restaurant, Wansoft and Loyverse; without an integration, the team adds the stamp from a phone or a tablet at the till. Customer data belongs to the business.'
    },
    catalog: [
      {
        name: {
          es: 'Starter',
          en: 'Starter'
        },
        description: {
          es: 'Hasta 250 tarjetas, sellos digitales, 10 notificaciones push al mes, push de cumpleaños y un dashboard de visitas y retención básica. $699 MXN al mes por sucursal más IVA; el plan anual baja a $594 MXN al mes por sucursal más IVA.',
          en: 'Up to 250 cards, digital stamps, 10 push notifications a month, a birthday push and a dashboard of visits and basic retention. $699 MXN a month per branch plus tax; the annual plan drops to $594 MXN a month per branch plus tax.'
        }
      },
      {
        name: {
          es: 'Core',
          en: 'Core'
        },
        description: {
          es: 'Hasta 600 tarjetas, CRM, segmentación, reseñas en Google, notificaciones por geolocalización e ilimitadas, Método LUYOA y un experto en fidelización. $999 MXN al mes por sucursal más IVA; el anual, $849 MXN.',
          en: 'Up to 600 cards, CRM, segmentation, Google reviews, geolocation and unlimited notifications, the LUYOA Method and a loyalty specialist. $999 MXN a month per branch plus tax; the annual plan, $849 MXN.'
        }
      },
      {
        name: {
          es: 'Grow',
          en: 'Grow'
        },
        description: {
          es: 'Para negocios con 2 sucursales: tarjetas ilimitadas, recompensas en todo el grupo, campañas automáticas, conexión al punto de venta y analítica entre sucursales. $1,429 MXN al mes por sucursal más IVA; el anual, $1,215 MXN.',
          en: 'For businesses with 2 branches: unlimited cards, rewards across the group, automatic campaigns, point-of-sale connection and analytics across branches. $1,429 MXN a month per branch plus tax; the annual plan, $1,215 MXN.'
        }
      },
      {
        name: {
          es: 'Enterprise',
          en: 'Enterprise'
        },
        description: {
          es: 'Para 3 sucursales o más: franquicias, cadenas y grupos. Cotización por grupo, con integraciones a medida, reglas y reportes por sucursal, y arranque por etapas.',
          en: 'For 3 branches or more: franchises, chains and groups. A quote per group, with custom integrations, rules and reports by branch, and a staged rollout.'
        }
      }
    ],
    contact: {
      person: 'Gabriela Soria Marroquín',
      role: 'COO',
      website: 'https://luyoa.com/',
      email: 'hello@luyoa.com',
      phone: '+52 55 1837 1026'
    }
  },
  {
    slug: 'mileva-dynamics',
    verified: true,
    name: 'Mileva Dynamics',
    logo: '/empresas/mileva-dynamics.webp',
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Av. Roble, Sanctorum, Cuautlancingo, 72710',
      lat: 19.113969,
      lng: -98.246631,
    },
    shortDescription: {
      es: 'Sistema Andon de control de presencia y productividad por reconocimiento facial en planta.',
      en: 'Andon system for presence and productivity control via facial recognition on the shop floor.'
    },
    industries: ['industry40'],
    problem: {
      es: 'Saber quién está trabajando, en qué estación y por cuánto tiempo resulta caro y poco confiable. El registro manual o por credencial se presta a errores y a que alguien marque por otro, así que no hay certeza del tiempo real en estación; sin ese dato no se ven los cuellos de botella, las ausencias ni los desbalances de línea. La visión industrial tradicional lo resuelve, pero pide servidores, GPU dedicada y cableado que muchas plantas no pueden pagar.',
      en: 'Knowing who is working, at which station and for how long turns out to be expensive and unreliable. Manual or badge check-in invites errors and buddy punching, so there is no certainty about real time at the station; without that figure, bottlenecks, absences and line imbalances stay invisible. Traditional machine vision solves it, but it demands servers, a dedicated GPU and cabling many plants cannot afford.'
    },
    solution: {
      es: 'Sistema Andon de control de presencia y productividad por reconocimiento facial. Corre en el borde, en el nodo de la propia estación: sin nube, sin infraestructura pesada y con los datos biométricos dentro del sitio. Mide intervalos verificables de inicio y fin —no acumulados estimados— y estructura la operación en una plataforma central: gerencia da de alta líneas y supervisores, y cada supervisor arma su equipo, asigna operadores a estaciones y sigue rendimientos, ausencias y desbalances.',
      en: 'An Andon system for presence and productivity control through facial recognition. It runs at the edge, on the station’s own node: no cloud, no heavy infrastructure, and biometric data never leaves the site. It measures verifiable start and end intervals — not estimated totals — and structures the operation in a central platform: management registers lines and supervisors, and each supervisor builds their team, assigns operators to stations and tracks output, absences and imbalances.'
    },
    contact: {
      person: 'Daniel Martínez',
      role: 'CEO',
      website: 'https://www.milevadynamics.com',
      demo: 'https://andon.milevadynamics.com/tablero',
      email: 'Josedaniel.martinez@milevadynamics.com',
      phone: '222 954 3666'
    }
  },
  {
    slug: 'microin',
    verified: true,
    name: 'MicroIN',
    logo: '/empresas/microin.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Plataforma de protección celular y microencapsulación para que los bioinsumos resistan almacenamiento, transporte y campo.',
      en: 'Cell-protection and microencapsulation platform so bioinputs can withstand storage, transport and the field.'
    },
    industries: ['agtech'],
    problem: {
      es: 'Muchos microorganismos y otros insumos biológicos son sensibles al estrés: temperatura, almacenamiento, transporte y condiciones de aplicación. Sin una formulación que preserve su viabilidad, el bioinsumo pierde efectividad antes de llegar al cultivo.',
      en: 'Many microorganisms and other biological inputs are sensitive to stress: temperature, storage, transport and application conditions. Without a formulation that preserves their viability, the bioinput loses effectiveness before it reaches the crop.'
    },
    solution: {
      es: 'MicroIN replica a escala el mecanismo con el que microorganismos resistentes forman capas y biomateriales de protección. Su plataforma combina protección celular, encapsulación y bioinformática para transformar bioinsumos sensibles en resistentes, en distintos formatos de aplicación. No compite con los bioinsumos: desarrolla la tecnología para potenciarlos. El sitio reporta más de 40 años de experiencia conjunta.',
      en: 'MicroIN replicates at scale the mechanism by which resilient microorganisms form protective layers and biomaterials. Its platform combines cell protection, encapsulation and bioinformatics to turn sensitive bioinputs into resilient ones, across different application formats. It does not compete with bioinputs: it builds the technology to strengthen them. The site reports more than 40 years of combined experience.'
    },
    catalog: [
      {
        name: {
          es: 'Plataforma de protección celular',
          en: 'Cell-protection platform'
        },
        description: {
          es: 'Diseña estrategias de protección y formulación a partir de datos: microencapsulación avanzada y bioinformática, con validación por etapas. El sitio reporta 60% menos ensayos de prueba y error.',
          en: 'Designs protection and formulation strategies from data: advanced microencapsulation and bioinformatics, with staged validation. The site reports 60% fewer trial-and-error assays.'
        }
      },
      {
        name: {
          es: 'PoC pagada',
          en: 'Paid proof of concept'
        },
        description: {
          es: 'Validación inicial con métricas de éxito acordadas, para que el cliente compruebe la tecnología y el caso de negocio antes de invertir en planta.',
          en: 'Initial validation with agreed success metrics, so the client can check the technology and the business case before investing in a plant.'
        }
      },
      {
        name: {
          es: 'Validación extendida',
          en: 'Extended validation'
        },
        description: {
          es: 'Pruebas de robustez y estabilidad, y preparación de la transferencia.',
          en: 'Robustness and stability testing, and preparation for transfer.'
        }
      },
      {
        name: {
          es: 'Transfer-Ready',
          en: 'Transfer-Ready'
        },
        description: {
          es: 'Paquete con protocolo, parámetros de calidad y lineamientos de implementación para llevar la formulación a escala industrial.',
          en: 'A package with the protocol, quality parameters and implementation guidelines to take the formulation to industrial scale.'
        }
      }
    ],
    contact: {
      person: 'Victoria Conde',
      role: 'CEO y cofundadora',
      website: 'https://microinbio.com/home/',
      email: 'victoriaconde@microinbio.com'
    }
  },
  {
    slug: 'mrfactura',
    verified: false,
    name: 'MrFactura',
    logo: '/empresas/mrfactura.webp',
    logoInk: true,
    region: {
      es: 'Puebla y Ciudad de México, México',
      en: 'Puebla and Mexico City, Mexico'
    },
    shortDescription: {
      es: 'Software de facturación electrónica CFDI 4.0 con múltiples razones sociales, autofacturación y conciliación de pagos por SPEI.',
      en: 'Electronic invoicing software for CFDI 4.0 with multiple legal entities, self-invoicing and SPEI payment reconciliation.'
    },
    industries: ['taxtech'],
    problem: {
      es: 'Una empresa mexicana debe emitir CFDI 4.0 ante el SAT para ingresos, honorarios, arrendamiento, Carta Porte, notas de crédito y complementos de pago. Cuando operan varias razones sociales o hay cobros recurrentes, la facturación se reparte entre capturas manuales, hojas de cálculo y una cobranza que no se concilia con los pagos que llegan.',
      en: 'A Mexican company must issue CFDI 4.0 to the SAT for income, fees, rent, Carta Porte, credit notes and payment complements. With several legal entities or recurring charges, invoicing gets split across manual entry, spreadsheets and collections that are not reconciled with incoming payments.'
    },
    solution: {
      es: 'MrFactura es una plataforma web de facturación electrónica para empresas mexicanas. Emite CFDI 4.0 timbrados por FacturaHoy, PAC autorizado por el SAT (55708), y reúne varias razones sociales y sucursales en una cuenta con un pool común de timbres. Incluye autofacturación para clientes, cotizaciones que se convierten en factura, agente de IA, conexión con el SAT, integraciones con Shopify, WooCommerce, Amazon, Odoo, Cloudbeds, Poster POS, CONTPAQi, Aspel SAE y Microsip, API abierta y un servidor MCP para facturar desde Claude, ChatGPT y otros asistentes. También gestiona cobranza y facturación automática con conciliación de pagos por SPEI.',
      en: 'MrFactura is a web-based electronic invoicing platform for Mexican companies. It issues CFDI 4.0 stamped by FacturaHoy, a SAT-authorized PAC (55708), and brings several legal entities and branches into one account with a shared pool of stamps. It includes self-invoicing for customers, quotes that turn into invoices, an AI agent, a SAT connection, integrations with Shopify, WooCommerce, Amazon, Odoo, Cloudbeds, Poster POS, CONTPAQi, Aspel SAE and Microsip, an open API and an MCP server to invoice from Claude, ChatGPT and other assistants. It also manages collections and automatic invoicing with SPEI payment reconciliation.'
    },
    catalog: [
      {
        name: { es: 'Facturación CFDI 4.0', en: 'CFDI 4.0 invoicing' },
        description: {
          es: 'Factura de ingreso, recibo de honorarios, recibo de arrendamiento, Carta Porte, nota de crédito y complemento de pago, con PDF y XML válidos ante el SAT. El sitio promete la primera factura en menos de 3 minutos y ofrece 14 días gratis con 20 timbres sin tarjeta.',
          en: 'Income invoices, fee receipts, rent receipts, Carta Porte, credit notes and payment complements, with PDF and XML valid before the SAT. The site promises the first invoice in under 3 minutes and offers 14 days free with 20 stamps and no card.'
        }
      },
      {
        name: { es: 'Multi razón social', en: 'Multiple legal entities' },
        description: {
          es: 'Varias razones sociales y sucursales en una misma cuenta, con usuarios ilimitados y un pool compartido de timbres. La cantidad de empresas y timbres disponibles depende del plan contratado.',
          en: 'Several legal entities and branches in one account, with unlimited users and a shared pool of stamps. The number of companies and stamps available depends on the plan.'
        }
      },
      {
        name: { es: 'Autofacturación', en: 'Self-invoicing' },
        description: {
          es: 'Portal de autofacturación conectado a pedidos para que los clientes generen sus propias facturas, personalizable con logo, colores, datos de contacto y URL propia; incluye un QR imprimible. Está disponible en todos los planes.',
          en: 'A self-invoicing portal tied to orders so customers can generate their own invoices, customizable with a logo, colors, contact details and its own URL; it includes a printable QR. Available on all plans.'
        }
      },
      {
        name: { es: 'Cobranza y facturación automática', en: 'Collections and automatic invoicing' },
        description: {
          es: 'Programación semanal, quincenal, mensual o bimestral de facturas y cobros, con calendario y recordatorios. La conciliación automática SPEI se cobra por cada transferencia recibida ($10 + IVA más el timbre) y requiere contratación especial.',
          en: 'Weekly, biweekly, monthly or bimonthly scheduling of invoices and collections, with a calendar and reminders. Automatic SPEI reconciliation is charged per incoming transfer ($10 MXN plus VAT plus the stamp) and requires a separate agreement.'
        }
      },
      {
        name: { es: 'MCP y API', en: 'MCP and API' },
        description: {
          es: 'Servidor MCP oficial para consultar, emitir y cancelar CFDI desde Claude, ChatGPT, Cursor, VS Code y otros asistentes compatibles, y API REST para conectar un ERP, una tienda en línea o un desarrollo propio.',
          en: 'An official MCP server to query, issue and cancel CFDIs from Claude, ChatGPT, Cursor, VS Code and other compatible assistants, plus a REST API to connect an ERP, an online store or custom software.'
        }
      },
      {
        name: { es: 'Planes', en: 'Plans' },
        description: {
          es: 'Planes mensuales o anuales con IVA incluido: Mister, Master, Sir y Lord. Los anuales van de $499 a $1,899 MXN y los mensuales de $80 a $316 MXN. Los timbres comprados aparte no vencen y son acumulables.',
          en: 'Monthly or annual plans with VAT included: Mister, Master, Sir and Lord. Annual plans range from $499 to $1,899 MXN and monthly ones from $80 to $316 MXN. Stamps bought separately do not expire and accumulate.'
        }
      }
    ],
    contact: {
      website: 'https://mrfactura.com/',
      email: 'soporte@mrfactura.com',
      phone: '+52 222 277 2967'
    }
  },
  {
    slug: 'naaleens',
    verified: true,
    name: 'Naaleens',
    logo: '/empresas/naaleens.webp',
    logoDark: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Naaleens es la red social de salud donde los profesionales de la salud y pacientes se conocen, conversan y se atienden, todo en el mismo lugar.',
      en: 'Naaleens is the health social network where health professionals and patients meet, talk, and connect for care, all in the same place.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'Antes de pagar una consulta, el paciente no sabe cómo atiende el profesional que eligió. Lo conoció en redes, lo buscó en otro sitio, agendó por teléfono y después le escribe por WhatsApp; la receta y las indicaciones quedan en papel.',
      en: 'Before paying for a consultation, the patient doesn’t know how the professional they chose provides care. They found them on social media, looked them up on another site, booked by phone and then message them on WhatsApp; the prescription and instructions end up on paper.'
    },
    solution: {
      es: 'El paciente ve a profesionales de la salud explicar en video y en vivo, revisa su perfil, la cédula que respalda su título y las estrellas de quienes de verdad atendió. Le escribe sin pedirle su número, agenda la consulta presencial o por videollamada y recibe en su teléfono la receta, las indicaciones y la próxima cita. El profesional, por su parte, tiene ahí mismo y sin costo sus herramientas para atender: agenda, expediente, receta, cobro y teleconsulta.',
      en: 'The patient watches health professionals explain on video and live, checks their profile, the professional license (cédula) that backs their degree, and the stars from the people they actually treated. They message the professional without asking for their number, book an in-person or video consultation, and receive the prescription, instructions and next appointment on their phone. The professional, for their part, has their tools for providing care right there, free of charge: calendar, medical records, prescriptions, payments and teleconsultation.'
    },
    catalog: [
      {
        name: { es: 'Red social de salud', en: 'Health social network' },
        description: {
          es: 'Videos y transmisiones en vivo donde los profesionales de la salud explican lo que saben; junto a cada nombre, la cédula que respalda su título.',
          en: 'Videos and live streams where health professionals explain what they know; next to each name, the professional license (cédula) that backs their degree.'
        }
      },
      {
        name: { es: 'Mi Profesión', en: 'My Profession' },
        description: {
          es: 'Las herramientas del profesional para atender, sin costo: mensajes con sus pacientes, agenda, expediente, receta, cobro y teleconsulta.',
          en: 'The professional’s tools for providing care, free of charge: messages with their patients, calendar, medical records, prescriptions, payments and teleconsultation.'
        }
      },
      {
        name: { es: 'Mi Salud', en: 'My Health' },
        description: {
          es: 'El portal personal del paciente: sus citas, sus medicinas con recordatorio, los profesionales que lo atienden, su expediente y quién puede verlo, siempre en su teléfono.',
          en: 'The patient’s personal portal: their appointments, their medications with reminders, the professionals who treat them, their medical record and who can see it, always on their phone.'
        }
      },
      {
        name: { es: 'Pregúntale a Naaleens', en: 'Ask Naaleens' },
        description: {
          es: 'Un asistente de investigación que responde preguntas de salud con evidencia científica y cita la fuente de cada respuesta.',
          en: 'A research assistant that answers health questions with scientific evidence and cites the source of each answer.'
        }
      }
    ],
    contact: {
      person: 'Diego Alberto Juárez Salazar',
      role: 'Founder',
      website: 'https://naaleens.com/',
      demo: 'https://demo.naaleens.com/',
      email: 'diego.js132@gmail.com',
      phone: '+52 221 527 2508'
    }
  },
  {
    slug: 'nemiki',
    verified: true,
    name: 'Nemiki',
    logo: '/empresas/nemiki.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Juego indie mexicano de pixel art donde jugar regenera el hábitat del axolote.',
      en: 'Mexican indie pixel-art game where playing regenerates the axolotl habitat.'
    },
    industries: ['gametech'],
    problem: {
      es: 'La basura y la contaminación dañaron el hábitat del axolote y de muchas más especies. Acercar a más jóvenes a la naturaleza y financiar la conservación de ese bosque siguen siendo dos tareas distintas.',
      en: 'Trash and pollution have damaged the habitat of the axolotl and of many other species. Bringing more young people closer to nature and funding the conservation of that forest are still two separate tasks.'
    },
    solution: {
      es: 'Nemiki es un juego indie mexicano de pixel art, todavía en desarrollo, donde jugar es regenerar. Exploras un mundo herido, devuelves la vida al agua y al bosque, y acompañas a los axolotes de vuelta a su hábitat. El bosque del juego es real: está en Puebla, y parte de los ingresos financia su restauración. Lo co-crean con Villa Atl, que gestiona ese bosque con jóvenes, y con Xolokali, el refugio donde los axolotes se reproducen y se estudian. La mayor parte de los ingresos va a ese trabajo.',
      en: 'Nemiki is a Mexican indie pixel-art game, still in development, where playing is regenerating. You explore a wounded world, bring life back to the water and the forest, and accompany the axolotls back to their habitat. The forest in the game is real: it is in Puebla, and part of the revenue funds its restoration. They co-create it with Villa Atl, which manages that forest with young people, and with Xolokali, the refuge where axolotls reproduce and are studied. Most of the revenue goes to that work.'
    },
    catalog: [
      {
        name: {
          es: 'Restaura hábitats reales',
          en: 'Restore real habitats'
        },
        description: {
          es: 'Limpias ecosistemas, recuperas suelo y plantas donde ya no había nada. Cada misión nace de una acción de restauración en el mundo real.',
          en: 'You clean ecosystems, recover soil and plant where there was nothing. Each mission comes from a restoration action in the real world.'
        }
      },
      {
        name: {
          es: 'Axolote del altiplano',
          en: 'Plateau axolotl'
        },
        description: {
          es: 'La especie que resiste en el altiplano mexicano: cómo vive, qué la amenaza y qué necesita para volver.',
          en: 'The species that holds on in the Mexican plateau: how it lives, what threatens it and what it needs to return.'
        }
      },
      {
        name: {
          es: 'Co-creación scout',
          en: 'Scout co-creation'
        },
        description: {
          es: 'Los retos ambientales y las enseñanzas scout inspiran el juego. Los jugadores comparten sus experiencias.',
          en: 'Environmental challenges and scout teachings inspire the game. Players share their experiences.'
        }
      }
    ],
    contact: {
      website: 'https://www.nemiki.com.mx/',
      email: 'nemiki.game@gmail.com'
    }
  },
  {
    slug: 'neo-talent-academy',
    verified: true,
    name: 'Neo Talent Academy',
    logo: '/empresas/neo-talent-academy.webp',
    logoDark: true,
    region: {
      es: 'Ciudad de México, México',
      en: 'Mexico City, Mexico'
    },
    location: {
      address: 'Lago Alberto 300, Anáhuac I Secc, Miguel Hidalgo, 11320 Ciudad de México',
      lat: 19.439838,
      lng: -99.182307,
    },
    shortDescription: {
      es: 'Orientación vocacional y profesional con evaluaciones psicométricas, para secundaria, bachillerato y reorientación de carrera.',
      en: 'Vocational and career guidance with psychometric assessments, for middle school, high school and a career change.'
    },
    industries: ['edtech'],
    problem: {
      es: 'En México, una mala elección académica cuesta más de 4,000 USD por semestre. El 40% de quienes entran a la universidad abandonan o cambian de carrera en los primeros semestres, y 8 de cada 10 alumnos no concluyen por falta de claridad vocacional. Un test escolar que solo mide intereses no alcanza para elegir bachillerato, carrera o un cambio de rumbo.',
      en: 'In Mexico, a poor academic choice costs more than 4,000 USD a semester. 40% of people who enter university drop out or change majors in the first semesters, and 8 in 10 students do not finish for lack of vocational clarity. A school test that only measures interests is not enough to choose high school, a degree or a change of path.'
    },
    solution: {
      es: 'Neo Talent Academy es un hub de orientación vocacional y profesional. La batería psicométrica digital evalúa aptitudes, inteligencias múltiples y rasgos de personalidad. Un motor de recomendación con machine learning cruza ese perfil con datos del mercado laboral y propone carreras, universidades o puestos. Hay tres rutas: prevocacional para secundaria (12 a 14 años), vocacional para bachillerato (15 años en adelante) y reorientación para egresados y profesionales (21 años en adelante). El checklist gratuito manda el diagnóstico al correo. Para colegios y equipos de recursos humanos arman talleres, evaluaciones y vinculación con universidades.',
      en: 'Neo Talent Academy is a vocational and career guidance hub. The digital psychometric battery assesses aptitudes, multiple intelligences and personality traits. A machine-learning recommendation engine crosses that profile with labor-market data and proposes degrees, universities or roles. There are three paths: pre-vocational for middle school (ages 12 to 14), vocational for high school (15 and up) and reorientation for graduates and professionals (21 and up). The free checklist sends the diagnosis by email. For schools and human-resources teams they run workshops, assessments and university placement.'
    },
    catalog: [
      {
        name: {
          es: 'Orientación Prevocacional',
          en: 'Pre-vocational guidance'
        },
        description: {
          es: 'Middle School Test para 12 a 14 años. Ayuda a elegir el área propedéutica y el formato de bachillerato. El plan gratuito abre la exploración. Prevocacional Esencial cuesta 250 USD: batería psicométrica, reporte en la plataforma y recomendación de modelos educativos y summer camps. Pro, a 350 USD, suma hoja de ruta y sesión de feedback. Mentoría, a 450 USD, incluye 6 sesiones de autoconocimiento.',
          en: 'Middle School Test for ages 12 to 14. It helps choose the preparatory track and the high-school format. The free plan opens the exploration. Prevocacional Esencial costs 250 USD: a psychometric battery, a report on the platform and a recommendation of education models and summer camps. Pro, at 350 USD, adds a roadmap and a feedback session. Mentoría, at 450 USD, includes 6 self-knowledge sessions.'
        }
      },
      {
        name: {
          es: 'Orientación Vocacional',
          en: 'Vocational guidance'
        },
        description: {
          es: 'Para bachillerato, de 15 años en adelante. Identifica carreras y universidades compatibles con el perfil. Explorer Free es gratuito. Explorer Pagado cuesta 250 USD: batería premium, sesión de resultados con el alumno y sus padres, y lista de carreras y universidades. Profesional, a 350 USD, suma mentoría de aplicaciones. Elite, a 450 USD, suma counseling universitario, exámenes de admisión y estrategia de becas.',
          en: 'For high school, from age 15. It identifies degrees and universities that fit the profile. Explorer Free is free. Explorer Pagado costs 250 USD: a premium battery, a results session with the student and their parents, and a list of degrees and universities. Profesional, at 350 USD, adds application mentoring. Elite, at 450 USD, adds university counseling, admission exams and a scholarship strategy.'
        }
      },
      {
        name: {
          es: 'Reorientación Profesional',
          en: 'Career reorientation'
        },
        description: {
          es: 'Career Guidance Assessment para 21 años en adelante. Ayuda a elegir industria, puestos y posgrado. Strategic Mapping Free es un mapeo self-service. El plan de pago cuesta 350 USD: batería avanzada, auditoría de perfil con enfoque de market fit y los 3 sectores con mayor potencial. Career Pivot, a 450 USD, suma plan de posgrados y brechas de habilidades. Executive Path, a 550 USD, suma counseling de liderazgo, headhunters y networking.',
          en: 'Career Guidance Assessment for ages 21 and up. It helps choose an industry, roles and a graduate program. Strategic Mapping Free is a self-service map. The paid plan costs 350 USD: an advanced battery, a profile audit with a market-fit focus and the 3 sectors with the most potential. Career Pivot, at 450 USD, adds a graduate-program plan and skill gaps. Executive Path, at 550 USD, adds leadership counseling, headhunters and networking.'
        }
      },
      {
        name: {
          es: 'Neo Summer Finlandia 2027',
          en: 'Neo Summer Finland 2027'
        },
        description: {
          es: 'Dos semanas en Aalto University, del 16 al 31 de julio de 2027, para alumnos de 16 y 17 años que quieren descubrir qué carrera estudiar. Programa con Aalto University Summer School: 35 lugares, todo incluido.',
          en: 'Two weeks at Aalto University, from 16 to 31 July 2027, for students aged 16 and 17 who want to find out which degree to study. A program with Aalto University Summer School: 35 places, all inclusive.'
        }
      }
    ],
    contact: {
      website: 'https://neotalentacademy.com/',
      email: 'hola@neotalentacademy.com',
      phone: '+52 993 148 3325'
    }
  },
  {
    slug: 'netv',
    verified: true,
    name: 'NETV',
    logo: '/empresas/netv.webp',
    logoMark: '/empresas/netv-mark.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Puebla',
      lat: 19.043798,
      lng: -98.198151,
    },
    shortDescription: {
      es: 'Ecosistema phygital donde las empresas se conectan, venden, compran y aprenden después del evento.',
      en: 'Phygital ecosystem where companies connect, sell, buy and learn after the event ends.'
    },
    industries: ['eventtech'],
    problem: {
      es: 'El siguiente cliente, proveedor o socio ya está en el mercado, pero el contacto vive en tarjetas, grupos de WhatsApp y cafés pendientes. Un congreso dura unos días y lo que se habló ahí se pierde cuando termina.',
      en: 'The next customer, supplier or partner is already in the market, but the contact lives on business cards, WhatsApp groups and coffees that never happen. A congress lasts a few days, and what was discussed there is lost when it ends.'
    },
    solution: {
      es: 'NETV Business Global Community, comunidad empresarial nacida en Puebla, junta eso en un solo ecosistema. La inteligencia artificial detecta quién le sirve a quién, y los eventos y las herramientas comerciales convierten esa conexión en contrato. El Recinto Digital mantiene lobby, auditorios, expo y sala de negocios junto a lo presencial, y lo que pasa en el evento queda registrado para seguir vendiendo después.',
      en: 'NETV Business Global Community, a business community born in Puebla, brings that into one ecosystem. Artificial intelligence finds who is useful to whom, and events plus commercial tools turn that connection into a contract. The Digital Venue keeps the lobby, auditoriums, expo and deal room alongside the in-person event, and what happens there stays on record so selling can continue afterward.'
    },
    catalog: [
      {
        name: {
          es: 'Eventos y Recinto Digital',
          en: 'Events and Digital Venue'
        },
        description: {
          es: 'Congresos, ferias y ruedas de negocio con lobby, auditorios, expo y sala de negocios. Lo presencial y lo digital viven en el mismo lugar.',
          en: 'Congresses, fairs and business matchmaking with a lobby, auditoriums, an expo and a deal room. In-person and digital live in the same place.'
        }
      },
      {
        name: {
          es: 'Hub Comercial',
          en: 'Commercial Hub'
        },
        description: {
          es: 'Marketplace, promociones con cupón, cotizaciones, pool de compras, trueque y foro empresarial.',
          en: 'Marketplace, coupon promotions, quotes, a buying pool, barter and a business forum.'
        }
      },
      {
        name: {
          es: 'Conexión',
          en: 'Connection'
        },
        description: {
          es: 'Redes de aliados, clientes y proveedores, con match por objetivo, giro y ciudad, más oportunidades, mesas de negociación y círculos.',
          en: 'Networks of allies, customers and suppliers, with matching by goal, industry and city, plus opportunities, negotiation tables and circles.'
        }
      },
      {
        name: {
          es: 'Academia',
          en: 'Academy'
        },
        description: {
          es: 'Cursos en vivo o grabados, evaluaciones, constancias verificables, mentoría y las memorias de cada congreso.',
          en: 'Live or recorded courses, assessments, verifiable certificates, mentoring and the recordings of each congress.'
        }
      }
    ],
    contact: {
      person: 'Francisco Vara',
      role: 'CEO',
      website: 'https://netv.app/'
    }
  },
  {
    slug: 'nubix',
    verified: false,
    name: 'Nubix',
    logo: '/empresas/nubix.webp',
    region: {
      es: 'San Andrés Cholula, Puebla, México',
      en: 'San Andrés Cholula, Puebla, Mexico'
    },
    location: {
      address: 'Torre Inxignia, Blvd. Vía Atlixcáyotl 2210, 72197 San Andrés Cholula',
      lat: 19.022389,
      lng: -98.244806,
    },
    shortDescription: {
      es: 'Procesamiento, diagnóstico y entrega de resultados en la nube para laboratorios, hospitales y consultorios.',
      en: 'Cloud processing, diagnosis and delivery of results for labs, hospitals and medical offices.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'El diagnóstico tardaba días: faltaban radiólogos accesibles y el resultado quedaba lejos del paciente por la distancia, los servidores locales y el papel. En laboratorio e imagen, el expediente se imprimía, se transcribía a mano y había que recogerlo en sucursal.',
      en: 'Diagnosis took days: radiologists were hard to reach, and the result stayed far from the patient because of distance, local servers and paper. In the lab and in imaging, the record was printed, transcribed by hand and had to be picked up at the branch.'
    },
    solution: {
      es: 'Nubix digitaliza el laboratorio, el hospital y el consultorio con procesamiento, diagnóstico y entrega de resultados en la nube. La plataforma guarda el estudio, lo muestra en el navegador y lo envía al paciente; la interpretación remota cubre imagenología, radiología y cardiología, y el tiempo de respuesta pasa de días a horas.',
      en: 'Nubix digitizes the lab, the hospital and the medical office with cloud processing, diagnosis and delivery of results. The platform stores the study, shows it in the browser and sends it to the patient; remote interpretation covers imaging, radiology and cardiology, and turnaround goes from days to hours.'
    },
    catalog: [
      {
        name: { es: 'NUBIX RIS/PACS', en: 'NUBIX RIS/PACS' },
        description: {
          es: 'PACS y RIS en la nube para agendar, ver y compartir estudios desde el navegador. Las imágenes se guardan 10 años y el paciente y el médico referente entran por un portal.',
          en: 'Cloud PACS and RIS to schedule, view and share studies from the browser. Images are stored for 10 years, and the patient and the referring physician open them through a portal.'
        }
      },
      {
        name: { es: 'NUBIX Lab', en: 'NUBIX Lab' },
        description: {
          es: 'Une recepción, análisis y validación bioquímica en una pantalla, desde la orden hasta el diagnóstico. El reporte sale por enlace cifrado en WhatsApp o correo, y la muestra se rastrea con etiqueta.',
          en: 'Joins reception, analysis and biochemical validation on one screen, from the order to the diagnosis. The report goes out by encrypted link on WhatsApp or email, and the sample is tracked with a label.'
        }
      },
      {
        name: { es: 'scanx', en: 'scanx' },
        description: {
          es: 'Interpretación remota de imagenología, radiología y cardiología por especialistas certificados, integrada a la plataforma. El estudio se asigna a distancia y el reporte queda en la nube.',
          en: 'Remote interpretation of imaging, radiology and cardiology by certified specialists, built into the platform. The study is assigned at a distance and the report stays in the cloud.'
        }
      },
      {
        name: { es: 'proxa', en: 'proxa' },
        description: {
          es: 'Lleva radiología portátil y toma de muestras a donde está el paciente, y conecta la unidad móvil con el flujo en la nube. El reporte sale por WhatsApp, SMS o correo cuando la matriz lo valida.',
          en: 'Takes portable radiology and sample collection to where the patient is, and connects the mobile unit to the cloud workflow. The report goes out by WhatsApp, SMS or email once the central site validates it.'
        }
      }
    ],
    contact: {
      website: 'https://nubix.cloud',
      email: 'soluciones@theia.com.mx'
    }
  },
  {
    slug: 'nutriiapp',
    verified: true,
    name: 'NutriiApp',
    logo: '/empresas/nutriiapp.webp',
    logoMark: '/empresas/nutriiapp-mark.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'C. Tecamachalco 94, La Paz, 72160 Puebla',
      lat: 19.055490,
      lng: -98.230007,
    },
    shortDescription: {
      es: 'Nutrición personalizada para empresas, con báscula en sede, planes a la medida y seguimiento continuo.',
      en: 'Personalized nutrition for companies, with an on-site scale, tailored plans and ongoing follow-up.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'La evidencia de NOM-030 y NOM-035 vive en carpetas sueltas y correos. El expediente de salud no es de la empresa: no ve el historial clínico, las notas ni las respuestas individuales a los cuestionarios.',
      en: 'NOM-030 and NOM-035 evidence lives in loose folders and email. The health record does not belong to the company: it does not see the clinical history, the notes or the individual questionnaire answers.'
    },
    solution: {
      es: 'NutriiApp instala en la sede la estación NutriiPoint, una báscula de bioimpedancia en comodato, sin costo de compra del equipo. La persona se mide desde su app: mientras la sesión está activa otro teléfono no puede tomarla, y caduca sola. Con esa medición arma un plan quincenal, ajustado al presupuesto de alimentación, y lo sigue en iOS o Android con recetas, rutinas y acceso privado a nutrición y salud mental. La empresa solo ve indicadores agregados y anónimos: adopción, promedios de bienestar y un expediente de NOM-030 y NOM-035 listo para exportar. El expediente individual se queda con la persona, también cuando deja la empresa. El programa está en validación privada. El reporte no sustituye la responsabilidad de la empresa ante la STPS.',
      en: 'NutriiApp installs the NutriiPoint station on site, a bioimpedance scale on loan, with no equipment purchase. The person weighs in from their app: while the session is active no other phone can take it, and it expires on its own. From that reading it builds a plan every two weeks, adjusted to the food budget, and the person follows it on iOS or Android with recipes, routines and private access to nutrition and mental health. The company only sees anonymous aggregate indicators: adoption, well-being averages and a NOM-030 and NOM-035 file ready to export. The individual record stays with the person, including after they leave the company. The program is in private validation. The report does not replace the responsibility the company keeps before the STPS.'
    },
    catalog: [
      {
        name: { es: 'NutriiPoint', en: 'NutriiPoint' },
        description: {
          es: 'Báscula de bioimpedancia NutriiScale, entregada como estación NutriiPoint en comodato y sin costo de compra. La instalan en la sede con espacio estable, electricidad y conectividad. La sesión se abre en la app de la persona, otro teléfono no puede tomarla y caduca sola.',
          en: 'NutriiScale bioimpedance scale, delivered as a NutriiPoint station on loan and with no purchase cost. They install it on site with a stable space, power and connectivity. The session opens in the person\'s app, no other phone can take it and it expires on its own.'
        }
      },
      {
        name: { es: 'App NutriiApp', en: 'NutriiApp app' },
        description: {
          es: 'App para iOS y Android, en validación privada. Plan quincenal según la bioimpedancia y el presupuesto de alimentación, con recetas, seguimiento, rutinas de entrenamiento y acceso privado a nutrición y salud mental. Si hay conductas alimentarias de riesgo, el plan automático se suspende y la atención se canaliza con un especialista. Ante embarazo, lactancia, una condición crónica o si la persona es menor de 18 años, el plan automático no se genera.',
          en: 'iOS and Android app, in private validation. A plan every two weeks from the bioimpedance reading and the food budget, with recipes, follow-up, training routines and private access to nutrition and mental health. If there are risky eating behaviors, the automatic plan stops and care is referred to a specialist. In pregnancy, breastfeeding, a chronic condition or if the person is under 18, the automatic plan is not generated.'
        }
      },
      {
        name: { es: 'Panel corporativo', en: 'Corporate panel' },
        description: {
          es: 'Adopción, niveles de actividad, avance general, promedios de bienestar y control operativo de plantilla, en indicadores agregados y anónimos. No muestra el expediente individual, el historial clínico ni las respuestas a la NOM-035.',
          en: 'Adoption, activity levels, overall progress, well-being averages and operational headcount control, as anonymous aggregate indicators. It does not show the individual record, the clinical history or the NOM-035 answers.'
        }
      },
      {
        name: { es: 'Evidencia NOM-030 y NOM-035', en: 'NOM-030 and NOM-035 evidence' },
        description: {
          es: 'Expediente exportable con fecha de corte, alcance, población cubierta, instrumentos aplicados y resultados agregados, con sello de tiempo. Los cuestionarios de factores de riesgo psicosocial se contestan en la app y las respuestas individuales quedan protegidas. La empresa sigue siendo el sujeto obligado ante la NOM.',
          en: 'Exportable file with cutoff date, scope, covered population, instruments used and aggregate results, with a timestamp. Psychosocial risk questionnaires are answered in the app and the individual responses stay protected. The company remains the party obligated under the NOM.'
        }
      }
    ],
    contact: {
      website: 'https://nutriiapp.com.mx',
      email: 'hola@nutriiapp.com.mx'
    }
  },
  {
    slug: 'nyza',
    verified: false,
    name: 'NYZA Salud',
    logo: '/empresas/nyza.webp',
    logoInk: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Directorio de médicos verificados en México, con agenda, expediente clínico, recetas y app para el paciente.',
      en: 'Directory of verified physicians in Mexico, with scheduling, clinical records, prescriptions and a patient app.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'Al buscar un especialista, el paciente no tiene cómo saber si la cédula es válida. Del lado del médico, la agenda, el expediente, la receta y el cobro suelen vivir en herramientas distintas.',
      en: 'When looking for a specialist, the patient has no way to know whether the professional license is valid. On the physician’s side, scheduling, the record, the prescription and billing often live in separate tools.'
    },
    solution: {
      es: 'NYZA conecta pacientes con médicos cuya cédula se valida en el Registro Nacional de Profesionistas de la SEP, y revisa títulos y certificaciones antes de publicar el perfil. El paciente busca por especialidad y ubicación, agenda en línea o por WhatsApp y consulta historial y recetas. El médico registra su perfil, verifica la cédula y atiende con expediente clínico alineado a la NOM-004-SSA3-2012, recetas electrónicas, agenda, cobros y un bot de WhatsApp. El sitio de Quiénes somos reporta 677+ médicos verificados, 56 especialidades y cobertura en los 32 estados. NYZA no presta el servicio médico: cada médico responde por su práctica.',
      en: 'NYZA connects patients with physicians whose professional license is checked in the SEP National Registry of Professionals, and reviews degrees and certifications before publishing the profile. The patient searches by specialty and location, books online or over WhatsApp, and views history and prescriptions. The physician registers a profile, verifies the license and practices with a clinical record aligned to NOM-004-SSA3-2012, electronic prescriptions, scheduling, billing and a WhatsApp bot. The About page reports 677+ verified physicians, 56 specialties and coverage in all 32 states. NYZA does not provide medical care: each physician is responsible for their practice.'
    },
    catalog: [
      {
        name: { es: 'Directorio médico verificado', en: 'Verified physician directory' },
        description: {
          es: 'Búsqueda por especialidad y ubicación. Cada perfil publicado pasó la validación de cédula, títulos y documentos. El directorio muestra precio, horario y ubicación del consultorio.',
          en: 'Search by specialty and location. Each published profile passed license, degree and document checks. The directory shows price, hours and clinic location.'
        }
      },
      {
        name: { es: 'Agenda y WhatsApp', en: 'Scheduling and WhatsApp' },
        description: {
          es: 'El paciente agenda 24/7 y puede contactar al médico por WhatsApp. Hay recordatorios de cita por WhatsApp, SMS o notificación.',
          en: 'The patient books 24/7 and can contact the physician over WhatsApp. Appointment reminders go out by WhatsApp, SMS or notification.'
        }
      },
      {
        name: { es: 'Expediente, recetas y cobros', en: 'Records, prescriptions and billing' },
        description: {
          es: 'Para el médico: expediente clínico digital, recetas electrónicas en PDF con QR de verificación, agenda, caja, cirugías, reportes y motor financiero. El registro no tiene costo.',
          en: 'For the physician: digital clinical record, electronic prescriptions as a PDF with a verification QR, scheduling, cash desk, surgeries, reports and a billing engine. Registration is free.'
        }
      },
      {
        name: { es: 'NYZA Paciente', en: 'NYZA Paciente' },
        description: {
          es: 'App para iOS y Android. El paciente lleva citas, recetas, expediente, estudios, glucosa, presión y recordatorios de medicinas, tenga o no médico en NYZA. No sustituye la atención médica.',
          en: 'iOS and Android app. The patient keeps appointments, prescriptions, the record, studies, glucose, blood pressure and medication reminders, with or without a NYZA physician. It does not replace medical care.'
        }
      },
      {
        name: { es: 'Asistente NYZA', en: 'NYZA assistant' },
        description: {
          es: 'Orienta al paciente hacia el especialista según el malestar que describe. El sitio aclara que orienta y no diagnostica; en una emergencia indica llamar al 911.',
          en: 'Guides the patient toward a specialist from the complaint they describe. The site states that it guides and does not diagnose; in an emergency it says to call 911.'
        }
      },
      {
        name: { es: 'Paquetes quirúrgicos', en: 'Surgical packages' },
        description: {
          es: 'Compara precios y servicios de cirugías publicadas por médicos verificados.',
          en: 'Compares prices and services of surgeries published by verified physicians.'
        }
      }
    ],
    contact: {
      website: 'https://www.nyzasalud.com/',
      email: 'contacto@nyzasalud.com'
    }
  },
  {
    slug: 'oxtron',
    verified: true,
    name: 'Oxtron',
    logo: '/empresas/oxtron.webp',
    logoDark: true,
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Plataforma de huella de carbono alimentaria e inventario de emisiones con captura de CO₂.',
      en: 'Food carbon footprint platform and emissions inventory with CO₂ capture.'
    },
    industries: ['climatech'],
    problem: {
      es: 'Los compradores europeos y estadounidenses ya exigen trazabilidad ambiental para dejar entrar un producto, y el exportador mexicano no tiene con qué responder: medir la huella de cada producto pide análisis de ciclo de vida, y el reporte de emisiones se rearma a mano cada año. En polímeros y petroquímica hay además un desperdicio doble: el CO₂ de proceso se ventea como residuo mientras la planta sigue comprando insumos convencionales.',
      en: 'European and US buyers already demand environmental traceability before letting a product in, and Mexican exporters have no way to answer: measuring each product’s footprint requires life-cycle assessment, and the emissions report is rebuilt by hand every year. In polymers and petrochemicals the waste is twofold: process CO₂ is vented while the plant keeps buying conventional feedstock.'
    },
    solution: {
      es: 'Dos frentes sobre el mismo dato. La plataforma de huella de carbono alimentaria calcula automáticamente las emisiones de productos e ingredientes contra una base de análisis de ciclo de vida con metodología IPCC y GHG Protocol, y emite etiquetas climáticas verificables; la de inventario de emisiones automatiza el reporte de Alcances 1, 2 y 3 conforme al GHG Protocol y al RETC. Para fuentes fijas, un sistema modular captura el CO₂ con pureza de hasta 90% y lo devuelve como materia prima de policarbonato, metanol y resinas: el residuo de proceso se vuelve flujo de valor.',
      en: 'Two fronts on the same data. The food carbon footprint platform automatically calculates emissions for products and ingredients against a life-cycle assessment database built on IPCC methodology and the GHG Protocol, and issues verifiable climate labels; the emissions inventory platform automates Scope 1, 2 and 3 reporting under the GHG Protocol and Mexico’s RETC. For fixed sources, a modular system captures CO₂ at up to 90% purity and returns it as feedstock for polycarbonate, methanol and resins: a process waste becomes a value stream.'
    },
    contact: {
      person: 'Jazmín Salazar',
      role: 'CEO',
      website: 'https://www.oxtron.mx/es/',
      email: 'info@oxtron.mx'
    }
  },
  {
    slug: 'padel-360',
    verified: true,
    name: 'Padel 360',
    logo: '/empresas/padel-360.webp',
    logoInk: true,
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Liga amateur de pádel por equipos en México, con tres formatos y categoría asignada por evaluación.',
      en: 'Amateur team padel league in Mexico, with three formats and a category assigned by evaluation.'
    },
    industries: ['sportstech'],
    problem: {
      es: 'Las ligas amateur se rompen cuando la categoría la declara el jugador, entran incorporaciones para una serie decisiva y las alineaciones se ajustan al ver las parejas rivales. Una serie la puede cargar una sola pareja: no hacen falta jugadores de todas las categorías.',
      en: 'Amateur leagues break when the player declares the category, signings arrive for a decisive series and lineups are adjusted after the rival pairs are known. One pair can carry a series: players from every category are not required.'
    },
    solution: {
      es: 'Padel 360 organiza una liga por equipos en México. Cada serie enfrenta a dos equipos en cuatro canchas y reparte cuatro puntos, uno por cancha, sin bonos: ganar en Elite vale lo mismo que ganar en Rising. Los formatos 100% varonil, 100% femenil y 360 son competencias aparte, cada una con su cuadro, su calendario y su tabla. La categoría la asigna un panel de tres coaches, cada movimiento de roster conserva fecha, responsable y motivo, y las alineaciones se revelan al mismo tiempo. Lo oficial se registra en WePadel.app.',
      en: 'Padel 360 organizes a team league in Mexico. Each series pits two teams across four courts and splits four points, one per court, with no bonuses: a win on Elite is worth the same as a win on Rising. The 100% men, 100% women and 360 formats are separate competitions, each with its own draw, calendar and table. A panel of three coaches assigns the category, every roster move keeps the date, the person responsible and the reason, and lineups are revealed at the same time. What counts as official is recorded on WePadel.app.'
    },
    catalog: [
      {
        name: {
          es: '100% Varonil',
          en: '100% men'
        },
        description: {
          es: 'Cuatro canchas por serie, equipo íntegramente varonil, con cuadro, calendario y tabla propios. Primera jornada el 10 de octubre de 2026.',
          en: 'Four courts per series, an all-men team, with its own draw, calendar and table. First matchday on 10 October 2026.'
        }
      },
      {
        name: {
          es: '100% Femenil',
          en: '100% women'
        },
        description: {
          es: 'Mismo esquema que el varonil: cuatro canchas por serie y tabla propia. No es una categoría dentro de otro formato.',
          en: 'The same setup as the all-men format: four courts per series and its own table. It is not a category inside another format.'
        }
      },
      {
        name: {
          es: 'Formato 360',
          en: '360 format'
        },
        description: {
          es: 'Las cuatro canchas las juegan parejas de un hombre y una mujer del mismo equipo. Misma serie y mismos puntos; cambia cómo se forma la pareja. Arranque previsto en 2027.',
          en: 'All four courts are played by pairs of one man and one woman from the same team. Same series and same points; what changes is how the pair is formed. Start planned for 2027.'
        }
      },
      {
        name: {
          es: 'Evaluación',
          en: 'Evaluation'
        },
        description: {
          es: 'Un panel de tres coaches clasifica al jugador en 360 Elite, Master, Advanced o Rising, por consenso o mayoría. Sin evaluación no hay categoría.',
          en: 'A panel of three coaches places the player in 360 Elite, Master, Advanced or Rising, by consensus or majority. Without an evaluation there is no category.'
        }
      }
    ],
    contact: {
      person: 'Daniel Campos',
      role: 'Fundador',
      website: 'https://padel360league.com',
      phone: '+52 221 198 8001'
    }
  },
  {
    slug: 'plataforma-luca',
    verified: true,
    name: 'Plataforma Luca',
    logo: '/empresas/plataforma-luca.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'A Poniente de la 16 de Septiembre 4114, El Carmen Huexotitla, 72534 Puebla',
      lat: 19.029386,
      lng: -98.208181,
    },
    shortDescription: {
      es: 'Facturas, XML del SAT e ingresos y gastos para negocios y despachos contables.',
      en: 'Invoices, SAT XML and income and expenses for businesses and accounting firms.'
    },
    industries: ['taxtech'],
    problem: {
      es: 'El negocio lleva ingresos, gastos y facturas repartidos entre Excel, el portal del SAT y carpetas. El despacho sigue a cada cliente con archivos sueltos, correos y reportes armados a mano.',
      en: 'A business keeps income, expenses and invoices split across Excel, the SAT portal and folders. An accounting firm tracks each client through loose files, email and reports built by hand.'
    },
    solution: {
      es: 'LUCA es la plataforma de Paytax Accounting S.C. para organizar esa información fiscal. LUCA Lite descarga los XML del SAT, muestra ingresos, egresos y flujo de efectivo, emite facturas y deja a la mano la constancia de situación fiscal, la opinión de cumplimiento y el buzón tributario. LUCA Pro junta varios RFC en un panel: tareas por contador, entregables por periodo, validador de CFDI y reportes. No presenta declaraciones ni calcula impuestos.',
      en: 'LUCA is the platform of Paytax Accounting S.C. for organizing that fiscal information. LUCA Lite downloads XML from the SAT, shows income, expenses and cash flow, issues invoices and keeps the tax status certificate, the compliance opinion and the tax mailbox at hand. LUCA Pro brings several RFCs into one panel: tasks per accountant, deliverables by period, a CFDI validator and reports. It does not file returns or calculate taxes.'
    },
    catalog: [
      {
        name: {
          es: 'LUCA Lite',
          en: 'LUCA Lite'
        },
        description: {
          es: 'Para empresas, profesionistas y freelancers. Descarga XML y PDF del SAT, emite facturas y muestra ingresos, egresos y flujo de efectivo. El plan cuesta $249 MXN al mes e incluye 15 timbres.',
          en: 'For businesses, professionals and freelancers. Downloads XML and PDF from the SAT, issues invoices and shows income, expenses and cash flow. The plan is $249 MXN a month and includes 15 stamps.'
        }
      },
      {
        name: {
          es: 'LUCA Pro',
          en: 'LUCA Pro'
        },
        description: {
          es: 'Para contadores independientes y despachos. RFC sin límite, tareas por contador, descarga masiva de XML, constancias y opinión de cumplimiento. No incluye timbres.',
          en: 'For independent accountants and firms. Unlimited RFCs, tasks per accountant, bulk XML download, tax status certificates and compliance opinions. Stamps are not included.'
        }
      }
    ],
    contact: {
      website: 'https://plataformaluca.com/',
      email: 'contacto@plataformaluca.com',
      phone: '+52 221 416 9232'
    }
  },
  {
    slug: 'propia',
    verified: false,
    name: 'Propia',
    logo: '/empresas/propia.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    shortDescription: {
      es: 'Plataforma inmobiliaria de México: el dueño manda fotos y un mensaje, y la IA arma el anuncio de renta o venta.',
      en: 'Mexican real-estate platform: the owner sends photos and a message, and AI builds the rental or sale listing.'
    },
    industries: ['proptech'],
    problem: {
      es: 'Publicar una casa, un departamento, un terreno o un local suele pedir formularios largos. Quien busca, compara y agenda visitas necesita la ficha completa y el mapa.',
      en: 'Listing a house, apartment, lot or commercial space usually means long forms. People who search, compare and book visits need a complete listing and a map.'
    },
    solution: {
      es: 'Propia deja publicar enviando fotos y una descripción por mensaje. La IA arma el anuncio con precio, ubicación, recámaras, baños y más. El sitio indica que publicar es gratis y reporta más de 1,000 miembros en la comunidad. La app permite buscar, comparar y agendar visitas, incluidos open houses con QR. El aviso de privacidad identifica a PROPIA SOLUTIONS, S.A. de C.V., con domicilio en Puebla.',
      en: 'Propia lets people publish by sending photos and a description in a message. The AI builds the listing with price, location, bedrooms, bathrooms and more. The site says publishing is free and reports more than 1,000 community members. The app lets people search, compare and book visits, including open houses with a QR code. The privacy notice identifies PROPIA SOLUTIONS, S.A. de C.V., with an address in Puebla.'
    },
    catalog: [
      {
        name: { es: 'Publicación por mensaje', en: 'Listing by message' },
        description: {
          es: 'El dueño manda fotos y una descripción. La IA arma el anuncio y lo publica, sin formularios.',
          en: 'The owner sends photos and a description. The AI builds the listing and publishes it, without forms.'
        }
      },
      {
        name: { es: 'App de búsqueda', en: 'Search app' },
        description: {
          es: 'Feed de propiedades en venta y renta, con filtros por tipo, zona y precio, y búsqueda en el mapa.',
          en: 'Feed of properties for sale and rent, with filters by type, area and price, and map search.'
        }
      },
      {
        name: { es: 'Open houses con QR', en: 'Open houses with QR' },
        description: {
          es: 'Registro a eventos y entrada al open house mostrando el boleto con QR.',
          en: 'Event registration and open-house entry by showing the QR ticket.'
        }
      }
    ],
    contact: {
      website: 'https://propia.dev/',
      email: 'soporte@propia.dev'
    }
  },

  {
    slug: 'quetzalli-ia',
    verified: true,
    name: 'Quetzalli IA',
    logo: '/empresas/quetzalli-ia.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Calle 10 Sur 533, Colonia Independencia Caleras, Puebla, 72100',
      lat: 19.0985236,
      lng: -98.225128,
    },
    shortDescription: {
      es: 'Entorno de trabajo legal para abogados en México: el asunto, los escritos y los plazos en un solo lugar.',
      en: 'Legal workspace for lawyers in Mexico: the matter, the filings and the deadlines in one place.'
    },
    industries: ['legaltech'],
    problem: {
      es: 'El abogado enfrenta más información de la que puede leer, plazos cortos y clientes que esperan un trabajo eficiente y transparente.',
      en: 'The lawyer faces more information than they can read, short deadlines and clients who expect efficient, transparent work.'
    },
    solution: {
      es: 'Quetzalli IA, de Bondar Solutions, ordena cada asunto con su cliente, sus documentos, su agenda y sus honorarios. Redacta el escrito con los datos del expediente y el abogado lo revisa antes de que salga. Si se publica un acuerdo en un expediente judicial, avisa y el plazo se agenda en un clic.',
      en: 'Quetzalli IA, by Bondar Solutions, keeps each matter with its client, documents, calendar and fees. It drafts the filing from the case file and the lawyer reviews it before it goes out. When a court order is published on a judicial file, it sends a notice and the deadline can be scheduled in one click.'
    },
    catalog: [
      {
        name: { es: 'Asuntos y escritos', en: 'Matters and filings' },
        description: {
          es: 'Cliente, partes, documentos, investigaciones, agenda, honorarios y bitácora quedan en el asunto. El cliente puede consultarlo en su portal. Demandas, promociones y contratos salen en un editor, y cualquier cambio se confirma antes de salir.',
          en: 'Client, parties, documents, research, calendar, fees and the log stay on the matter. The client can open it from their portal. Lawsuits, motions and contracts come out in an editor, and any change is confirmed before it goes out.'
        }
      },
      {
        name: { es: 'Alertas de expedientes', en: 'Case alerts' },
        description: {
          es: 'Cuando se publica un acuerdo en un expediente judicial, el aviso llega para leerlo ahí mismo. Si corre un plazo, se agenda en un clic.',
          en: 'When a court order is published on a judicial file, the notice arrives so it can be read right there. If a deadline starts running, it can be scheduled in one click.'
        }
      },
      {
        name: { es: 'Conector MCP', en: 'MCP connector' },
        description: {
          es: 'Claude, ChatGPT, Grok y otros asistentes consultan el servidor de Quetzalli y reciben la información del producto, con fuente. En el plan Premium son 200 consultas al mes. En el Básico no está.',
          en: 'Claude, ChatGPT, Grok and other assistants query the Quetzalli server and receive the product information, with a source. The Premium plan includes 200 queries a month. It is not on the Basic plan.'
        }
      },
      {
        name: { es: 'Planes', en: 'Plans' },
        description: {
          es: 'La comparativa lista un plan Estudiantil. El Básico cuesta $2,160 MXN al año y el Premium $4,320 MXN al año. El Empresarial, para despachos y organizaciones, es a medida. La base incluye legislación federal, la de las 32 entidades y tesis.',
          en: 'The comparison lists a Student plan. Basic is $2,160 MXN a year and Premium is $4,320 MXN a year. Enterprise, for firms and organizations, is quoted separately. The database includes federal legislation, the legislation of all 32 states and court theses.'
        }
      }
    ],
    contact: {
      website: 'https://quetzalliia.com/',
      email: 'contacto@bondarsolutions.com'
    }
  },
  {
    slug: 'radek',
    verified: true,
    name: 'Radek',
    logo: '/empresas/radek.webp',
    logoDark: true,
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Av. Roble, Sanctorum, Cuautlancingo, 72710',
      lat: 19.113969,
      lng: -98.246631,
    },
    shortDescription: {
      es: 'Convierte el desarrollo interno de empresas consolidadas en un negocio digital aparte.',
      en: 'Turns in-house development at established companies into a separate digital business.'
    },
    industries: ['software'],
    problem: {
      es: 'La inversión en tecnología es necesaria, pero el ROI se justifica solo desde el ahorro interno y ese ahorro casi nunca alcanza para pagar el proyecto. El software que la empresa manda a construir queda encerrado en su propia operación: cuesta, se amortiza lento y nunca genera un peso de ingreso.',
      en: 'Investing in technology is necessary, but the ROI case rests on internal savings alone, and those savings rarely cover the project. The software a company commissions stays locked inside its own operation: it costs money, pays back slowly and never earns a peso.'
    },
    solution: {
      es: 'Convierte el desarrollo interno en un negocio aparte, para que la misma inversión se pague dos veces: primero al digitalizar los procesos de la empresa, después al lanzar esa solución al mercado y generar ingresos nuevos. Construye el side business digital de la empresa consolidada levantando la startup de su propio sector.',
      en: 'Turns in-house development into a business of its own, so the same investment pays for itself twice: first by digitizing the company’s processes, then by taking that solution to market as a new revenue line. It builds an established company’s digital side business by launching the startup of its own sector.'
    },
    contact: {
      person: 'Yamil Álvarez',
      role: 'CEO',
      email: 'yamil@radek.mx'
    }
  },
  {
    slug: 'rocka',
    verified: true,
    name: 'Rocka',
    logo: '/empresas/rocka.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Av. Roble, Sanctorum, Cuautlancingo, 72710',
      lat: 19.113969,
      lng: -98.246631,
    },
    shortDescription: {
      es: 'Gestión comercial del asesor inmobiliario certificado: expediente, cita, contrato y firma.',
      en: 'Commercial operations for certified real estate advisors: file, appointment, contract and signature.'
    },
    industries: ['proptech'],
    problem: {
      es: 'Certificarse dejó de ser opcional en estados clave, pero el asesor certificado sigue cerrando la operación en WhatsApp y Excel. El expediente, la cita, la negociación y el contrato no viven en un solo lugar, y el certificado no cambia la herramienta con la que trabaja. Las plataformas inmobiliarias, además, aceptan a cualquiera: la certificación no es requisito para entrar.',
      en: 'Certification stopped being optional in key states, but the certified advisor still closes the deal in WhatsApp and Excel. The file, the appointment, the negotiation and the contract do not live in one place, and the certificate does not change the tool they work with. Real estate platforms also let anyone in: certification is not required to join.'
    },
    solution: {
      es: 'Plataforma de gestión comercial solo para asesores certificados. Cubre el ciclo de la transacción en México: registro y verificación de quienes participan, expediente, citas, negociación, contrato digital y firma electrónica. El expediente usa los documentos con los que de verdad se compra y se vende aquí: escrituras, avalúo, predial, INE, CURP, constancia fiscal, Infonavit y Fovissste. La certificación es la puerta de entrada.',
      en: 'A commercial-management platform only for certified advisors. It covers the transaction cycle in Mexico: registering and verifying the people involved, the file, appointments, negotiation, a digital contract and electronic signature. The file uses the documents a purchase and sale actually requires here: deeds, appraisal, property tax, INE, CURP, tax ID certificate, Infonavit and Fovissste. Certification is the way in.'
    },
    catalog: [
      {
        name: {
          es: 'Expediente',
          en: 'Transaction file'
        },
        description: {
          es: 'Escrituras, avalúo, predial, INE, CURP, constancia fiscal, Infonavit y Fovissste, en el formato con el que se cierra una operación en México.',
          en: 'Deeds, appraisal, property tax, INE, CURP, tax ID certificate, Infonavit and Fovissste, in the form a transaction actually closes with in Mexico.'
        }
      },
      {
        name: {
          es: 'Citas y negociación',
          en: 'Appointments and negotiation'
        },
        description: {
          es: 'La cita y la negociación del asesor quedan registradas en la misma plataforma.',
          en: 'The advisor’s appointments and negotiation stay on the same platform.'
        }
      },
      {
        name: {
          es: 'Contrato y firma',
          en: 'Contract and signature'
        },
        description: {
          es: 'Contrato digital y firma electrónica al cierre de la negociación.',
          en: 'A digital contract and electronic signature when the negotiation closes.'
        }
      },
      {
        name: {
          es: 'Verificación',
          en: 'Verification'
        },
        description: {
          es: 'Cada actor y cada documento pasa por verificación. Solo entran asesores certificados.',
          en: 'Every party and every document goes through verification. Only certified advisors get in.'
        }
      }
    ],
    contact: {
      person: 'Israel Reyes',
      website: 'https://rocka.mx/',
      email: 'contacto@rocka.mx'
    }
  },
  {
    slug: 'romi',
    verified: true,
    name: 'ROMI',
    logo: '/empresas/romi.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Hospital Ángeles Puebla, Av. Kepler No. 2143, Torre 1, Consultorio 186, CP 72820, Reserva Territorial Atlixcáyotl, Puebla',
      lat: 19.022050,
      lng: -98.231600,
    },
    shortDescription: {
      es: 'Asistente médico virtual que orienta a pacientes y acompaña a consultorios, sin sustituir al especialista.',
      en: 'Virtual medical assistant that guides patients and supports clinics, without replacing the specialist.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'Quien tiene una duda de salud no siempre sabe si esperar, ir a consulta o buscar a un especialista. Del otro lado, el consultorio llega a la cita sin el contexto del paciente y el seguimiento se queda en mensajes sueltos.',
      en: 'Someone with a health question does not always know whether to wait, go to a consult or look for a specialist. On the other side, the clinic arrives at the appointment without the patient context, and follow-up stays in loose messages.'
    },
    solution: {
      es: 'ROMI acompaña a pacientes y consultorios con asistencia virtual, seguimiento y herramientas clínicas. El chat gratuito orienta dudas generales, está disponible 24/7 por WhatsApp y canaliza hacia especialistas. No sustituye una consulta: la decisión médica permanece en manos del profesional. Para la práctica, un asistente de IA organiza información, acompaña el seguimiento y deja contexto útil desde el inicio de la consulta. El ecosistema incluye telesalud, formación médica e investigación. El sitio reporta más de 16 mil interacciones atendidas.',
      en: 'ROMI supports patients and clinics with virtual assistance, follow-up and clinical tools. The free chat guides general questions, is available 24/7 on WhatsApp and refers people to specialists. It does not replace a consult: the medical decision stays with the professional. For the practice, an AI assistant organizes information, supports follow-up and leaves useful context from the start of the visit. The ecosystem includes telehealth, medical training and research. The site reports more than 16 thousand interactions handled.'
    },
    catalog: [
      {
        name: {
          es: 'Chat ROMI gratuito',
          en: 'Free ROMI chat'
        },
        description: {
          es: 'Orientación general 24/7 por WhatsApp. Resuelve dudas frecuentes, ayuda a decidir el siguiente paso y canaliza hacia especialistas, sin sustituir una consulta médica.',
          en: 'General guidance 24/7 on WhatsApp. It answers common questions, helps decide the next step and refers people to specialists, without replacing a medical consult.'
        }
      },
      {
        name: {
          es: 'ROMI para tu práctica',
          en: 'ROMI for your practice'
        },
        description: {
          es: 'Asistente de IA para el consultorio: organiza información, acompaña el seguimiento del paciente y deja contexto útil antes de la consulta. El criterio clínico sigue en manos del profesional.',
          en: 'An AI assistant for the clinic: it organizes information, supports patient follow-up and leaves useful context before the visit. Clinical judgment stays with the professional.'
        }
      },
      {
        name: {
          es: 'Telesalud',
          en: 'Telehealth'
        },
        description: {
          es: 'Consulta remota, preparación previa y seguimiento cuando el usuario necesita conectar con especialistas.',
          en: 'Remote consults, prior preparation and follow-up when the user needs to connect with specialists.'
        }
      },
      {
        name: {
          es: 'Demos clínicas',
          en: 'Clinical demos'
        },
        description: {
          es: 'NutriROMI, expediente de nutrición; ROMImente, expediente de psicología; LAION, IA en oncología; y LUMA by ROMI, agenda virtual con recordatorios y seguimiento.',
          en: 'NutriROMI, a nutrition record; ROMImente, a psychology record; LAION, AI in oncology; and LUMA by ROMI, a virtual calendar with reminders and follow-up.'
        }
      }
    ],
    contact: {
      website: 'https://romiai.com.mx/es',
      demo: 'https://romiai.com.mx/es/apps',
      email: 'contacto@romiai.com.mx',
      phone: '+52 221 193 8700'
    }
  },
  {
    slug: 'sabia',
    verified: true,
    name: 'Sabia',
    logo: '/empresas/sabia.webp',
    logoDark: true,
    batch: 'early',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Puebla',
      lat: 19.043798,
      lng: -98.198151,
    },
    shortDescription: {
      es: 'Integración de sistemas e implementación de IA que estandarizan y automatizan procesos.',
      en: 'Systems integration and AI implementation that standardizes and automates processes.'
    },
    industries: ['software'],
    problem: {
      es: 'La operación vive en hojas de cálculo y en sistemas que no se hablan entre sí. Cada área captura lo mismo con otro nombre, la versión buena del archivo la tiene una persona y nadie puede decir cuánto tarda de verdad un proceso. Sin dato estandarizado y medido no hay nada que automatizar: primero hay que poner orden, y ese es el trabajo que siempre se pospone.',
      en: 'The operation lives in spreadsheets and in systems that do not talk to each other. Each area records the same thing under a different name, the good version of the file sits with one person, and nobody can say how long a process actually takes. Without standardized, measured data there is nothing to automate: the ordering has to come first, and that is the work that always gets postponed.'
    },
    solution: {
      es: 'Hace que los sistemas se hablen entre sí e implementa soluciones de IA que estandarizan, ordenan y miden el proceso antes de automatizarlo. El compromiso es concreto: cualquier Excel que hoy sostenga la operación se convierte en plataforma en ocho semanas, con el dato en un solo lugar y el proceso medido de punta a punta.',
      en: 'Gets systems talking to each other and deploys AI that standardizes, orders and measures a process before automating it. The commitment is concrete: any spreadsheet currently holding the operation together becomes a platform in eight weeks, with the data in one place and the process measured end to end.'
    },
    catalog: [
      {
        name: {
          es: 'Estrategia de transformación digital',
          en: 'Digital transformation strategy'
        },
        description: {
          es: 'Definimos la hoja de ruta tecnológica de tu empresa: qué automatizar primero, con qué datos trabajar y cómo escalar sin romper lo que ya funciona.',
          en: 'We define your company\'s technology roadmap: what to automate first, what data to work with, and how to scale without breaking what already works.'
        }
      },
      {
        name: {
          es: 'Integración de sistemas',
          en: 'Systems integration'
        },
        description: {
          es: 'Conectamos tus sistemas existentes (ERP, CRM, hojas de cálculo, bases de datos) en una sola plataforma con datos unificados y procesos medidos.',
          en: 'We connect your existing systems (ERP, CRM, spreadsheets, databases) into a single platform with unified data and measured processes.'
        }
      },
      {
        name: {
          es: 'Automatización con IA',
          en: 'AI-powered automation'
        },
        description: {
          es: 'Implementamos soluciones de IA que estandarizan y ordenan el proceso antes de automatizarlo, con compromiso de resultado concreto.',
          en: 'We deploy AI solutions that standardize and order the process before automating it, with a concrete commitment to results.'
        }
      },
      {
        name: {
          es: 'Sistemas agenticos y capa de datos',
          en: 'Agentic systems and data layer'
        },
        description: {
          es: 'Construimos agentes de IA que operan sobre tus datos reales: asistentes que consultan, procesan y toman decisiones dentro de tus sistemas, no fuera de ellos.',
          en: 'We build AI agents that operate on your real data: assistants that query, process and make decisions within your systems, not outside them.'
        }
      }
    ],
    contact: {
      person: 'Álvaro Castillo',
      email: 'hola@alvarocastillo.dev',
      phone: '221 240 1587'
    }
  },
  {
    slug: 'safe-mobility',
    verified: true,
    name: 'SAFE Mobility',
    logo: '/empresas/safe-mobility.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Calle Guadalupe Victoria 619, San Baltazar Campeche, 72550 Puebla',
      lat: 19.014730,
      lng: -98.202484,
    },
    shortDescription: {
      es: 'Transporte especializado para personas con movilidad limitada, en vehículos adaptados y con app propia.',
      en: 'Specialized transport for people with limited mobility, in adapted vehicles and with its own app.'
    },
    industries: ['mobility'],
    problem: {
      es: 'Quien usa silla de ruedas, muletas o andadera, o quien ya necesita ayuda para subir y bajar, depende de otra persona para salir. El transporte común no sube una silla ni acompaña el traslado. La cita, el trabajo y la vida social se quedan en casa.',
      en: 'Someone who uses a wheelchair, crutches or a walker, or who already needs help getting in and out, depends on another person to leave the house. Ordinary transport does not load a wheelchair or accompany the trip. The appointment, the job and social life stay at home.'
    },
    solution: {
      es: 'Transporte puerta a puerta para personas con movilidad limitada. La empresa lo presenta como el primer servicio privado de este tipo en México. Los vehículos se adaptan en una planta propia, con ingeniería de SAFE Mobility y transformación certificada por Stellantis y Renault. La app deja pedir el viaje al momento o programarlo, ver el costo antes de confirmar y compartir el recorrido en vivo: cada unidad lleva tres cámaras. Cubre traslados médicos, laborales, de placer y cotidianos, de un solo viaje o recurrentes, cortos o de larga distancia. La atención incluye personal con licenciatura en fisioterapia y conductores capacitados para este servicio.',
      en: 'Door-to-door transport for people with limited mobility. The company presents it as the first private service of its kind in Mexico. Vehicles are adapted in its own plant, with SAFE Mobility engineering and a conversion certified by Stellantis and Renault. The app lets someone request a ride on the spot or schedule it, see the fare before confirming and share the trip live: each vehicle carries three cameras. It covers medical, work, leisure and everyday trips, one-off or recurring, short or long distance. The service includes staff with a physiotherapy degree and drivers trained for this work.'
    },
    catalog: [
      {
        name: {
          es: 'Viajes adaptados',
          en: 'Adapted trips'
        },
        description: {
          es: 'Unidades para silla de ruedas, muletas, andadera u otro apoyo. Viajes únicos o recurrentes, cortos o de larga distancia.',
          en: 'Vehicles for a wheelchair, crutches, a walker or another aid. One-off or recurring trips, short or long distance.'
        }
      },
      {
        name: {
          es: 'App SAFE',
          en: 'SAFE app'
        },
        description: {
          es: 'El viaje se pide al momento o se programa, el costo se ve antes de confirmar y el recorrido se comparte en tiempo real.',
          en: 'The trip is requested on the spot or scheduled, the fare is shown before confirming and the ride is shared in real time.'
        }
      },
      {
        name: {
          es: 'Transformación de vehículos',
          en: 'Vehicle conversion'
        },
        description: {
          es: 'Planta propia que convierte un auto de serie en una unidad accesible, con certificación de Stellantis y Renault.',
          en: 'An in-house plant that turns a production car into an accessible vehicle, with Stellantis and Renault certification.'
        }
      }
    ],
    contact: {
      person: 'Sergio Juárez',
      role: 'CEO',
      website: 'https://www.safemobility.com.mx/',
      email: 'contacto@safemobility.mx',
      phone: '221 101 0178'
    }
  },
  {
    slug: 'softgas',
    verified: false,
    name: 'Softgas',
    logo: '/empresas/softgas.webp',
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'Teziutlán Norte #32, Col. La Paz, C.P. 72160, Puebla, Puebla',
      lat: 19.058520,
      lng: -98.226239,
    },
    shortDescription: {
      es: 'Software regulatorio para estaciones de servicio: SASISOPA, bitácoras, requisitos legales y programa anual.',
      en: 'Regulatory software for gas stations: SASISOPA, logbooks, legal requirements and the annual program.'
    },
    industries: ['software'],
    problem: {
      es: 'La estación de servicio tiene que cumplir ASEA, CRE, SENER, PROFECO, STPS y Protección Civil. Sin un control de bitácoras, vencimientos y SASISOPA, el riesgo de multa y el gasto operativo suben.',
      en: 'A gas station has to comply with ASEA, CRE, SENER, PROFECO, STPS and civil protection. Without control of logbooks, due dates and SASISOPA, the risk of fines and operating cost goes up.'
    },
    solution: {
      es: 'Softgas es una plataforma para llevar el control regulatorio de la estación de servicio. Incluye implementación de SASISOPA conforme a las disposiciones de la ASEA, bitácoras, requisitos legales, programa anual, capacitación e indicadores. El sitio publica pago anual de $26,500 para 1 a 5 estaciones y $17,999 por volumen.',
      en: 'Softgas is a platform for keeping regulatory control of a gas station. It includes SASISOPA implementation under ASEA rules, logbooks, legal requirements, the annual program, training and indicators. The site publishes an annual fee of $26,500 for 1 to 5 stations and $17,999 for volume.'
    },
    catalog: [
      {
        name: { es: 'SASISOPA', en: 'SASISOPA' },
        description: {
          es: 'Gestión en línea del Sistema de Administración de Seguridad Industrial, Seguridad Operativa y Protección al Medio Ambiente, con los elementos de las disposiciones de la ASEA.',
          en: 'Online management of the industrial safety, operational safety and environmental protection system, with the elements required by ASEA rules.'
        }
      },
      {
        name: { es: 'Bitácoras', en: 'Logbooks' },
        description: {
          es: 'Registro de mantenimiento, descarga de producto, desviaciones de balance, limpiezas e incidentes. El sitio cita la NOM-005-ASEA-2016 para el uso de software en bitácoras.',
          en: 'Records of maintenance, product unloading, balance deviations, cleaning, and incidents. The site cites NOM-005-ASEA-2016 for the use of software in logbooks.'
        }
      },
      {
        name: { es: 'Requisitos legales', en: 'Legal requirements' },
        description: {
          es: 'Estatus frente a ASEA, CRE, SENER, PROFECO, STPS y Protección Civil, con calendario de vencimientos y respaldo para auditoría.',
          en: 'Status against ASEA, CRE, SENER, PROFECO, STPS and civil protection, with a due-date calendar and backup for audits.'
        }
      },
      {
        name: { es: 'Planes anuales', en: 'Annual plans' },
        description: {
          es: 'El sitio publica $26,500 de pago anual para 1 a 5 estaciones y $17,999 de pago anual por volumen.',
          en: 'The site publishes an annual fee of $26,500 for 1 to 5 stations and $17,999 for volume.'
        }
      }
    ],
    contact: {
      website: 'https://softgas.mx/',
      email: 'contacto@softgas.mx',
      phone: '222 277 2746'
    }
  },

  {
    slug: 'taxbox',
    verified: true,
    name: 'Taxbox',
    logo: '/empresas/taxbox.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: {
      address: 'A Poniente de la 16 de Septiembre 4114, El Carmen Huexotitla, 72534 Puebla',
      lat: 19.029386,
      lng: -98.208181,
    },
    shortDescription: {
      es: 'Diagnóstico fiscal y declaración anual para personas que cobran por nómina.',
      en: 'Tax diagnosis and annual return for people paid by payroll.'
    },
    industries: ['taxtech'],
    problem: {
      es: 'Quien cobra por nómina no siempre sabe si su declaración anual saldrá con saldo a favor o por pagar, ni si el SAT le debe una devolución o hay un asunto fiscal que atender.',
      en: 'Someone paid by payroll does not always know whether the annual return will come out with a balance in their favor or an amount due, or whether the SAT owes a refund or there is a tax matter to address.'
    },
    solution: {
      es: 'Taxbox revisa la información fiscal de personas con ingresos por nómina, entrega un resultado preliminar y lo explica. Si hay devolución, acompaña el proceso; si hay algo que atender, orienta con especialistas. El servicio prepara y presenta la declaración anual, revisa deducciones y se conecta al SAT.',
      en: 'Taxbox reviews the tax information of people with payroll income, returns a preliminary result and explains it. If there is a refund, it stays with them through the process; if something needs attention, specialists guide them. The service prepares and files the annual return, reviews deductions and connects to the SAT.'
    },
    catalog: [
      {
        name: {
          es: 'Taxbox LITE',
          en: 'Taxbox LITE'
        },
        description: {
          es: 'Presentación automática de la declaración anual, revisión de deducciones y conexión al SAT. El cobro es un porcentaje de la devolución, solo si el SAT devuelve.',
          en: 'Automatic filing of the annual return, a deduction review and a connection to the SAT. The fee is a percentage of the refund, and only if the SAT pays it back.'
        }
      },
      {
        name: {
          es: 'Taxbox PAY',
          en: 'Taxbox PAY'
        },
        description: {
          es: 'Análisis y presentación de la declaración cuando sale impuesto a pagar, con acuse y línea de captura.',
          en: 'Analysis and filing of the return when tax is due, with the acknowledgment and the payment slip.'
        }
      },
      {
        name: {
          es: 'Taxbox PREMIUM',
          en: 'Taxbox PREMIUM'
        },
        description: {
          es: 'Revisión por contador certificado, corrección de errores del SAT, asesoría fiscal y presentación del formato electrónico de devolución.',
          en: 'Review by a certified accountant, correction of SAT errors, tax advice and filing of the electronic refund form.'
        }
      }
    ],
    contact: {
      website: 'https://taxbox.mx/',
      email: 'hola@taxbox.com.mx'
    }
  },
  {
    slug: 'the-x-company',
    previousSlug: 'the-x-chair',
    verified: true,
    name: 'The X-Company',
    logo: '/empresas/the-x-chair.webp',
    logoInk: true,
    region: {
      es: 'Puebla, México',
      en: 'Puebla, Mexico'
    },
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Silla de ruedas controlada por la mente, con interfaz cerebro-computadora.',
      en: 'Mind-controlled wheelchair with a brain-computer interface.'
    },
    industries: ['healthtech', 'mobility'],
    problem: {
      es: 'Una silla de ruedas convencional se opera con un control físico. Para quien no puede usarlo, el límite no es la silla: es no tener una forma propia de decirle hacia dónde ir.',
      en: 'A conventional wheelchair is operated with a physical control. For someone who cannot use it, the limit is not the chair: it is having no way of their own to tell it where to go.'
    },
    solution: {
      es: 'Silla de ruedas controlada por la mente, con neurotecnología e interfaz cerebro-computadora. La desarrolla The X-Company, con talento mexicano, para la salud y el bienestar de quien la necesita. El desarrollo obtuvo el primer lugar en el hackathon del Harvard Health Systems Innovation Lab.',
      en: 'A mind-controlled wheelchair built with neurotechnology and a brain-computer interface. The X-Company develops it, with Mexican talent, for the health and wellbeing of the people who need it. The work won first place at the Harvard Health Systems Innovation Lab hackathon.'
    },
    contact: {
      person: 'Eduardo Zárate Lara',
      website: 'https://thexcompany.netlify.app'
    }
  },
  {
    slug: 'traixo',
    verified: true,
    name: 'Traixo',
    logo: '/empresas/traixo.webp',
    logoInk: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    location: {
      address: 'Puebla',
      lat: 19.043798,
      lng: -98.198151,
    },
    shortDescription: {
      es: 'Marketplace de envíos colaborativos: conecta paquetes con viajeros verificados que ya van de camino.',
      en: 'Collaborative shipping marketplace: it matches packages with verified travelers who are already on the way.'
    },
    industries: ['logistics'],
    problem: {
      es: 'La paquetería tradicional no usa el espacio que ya va vacío en un viaje. Quien necesita enviar un paquete y quien ya va a esa ruta no tienen dónde coincidir, coordinar la entrega y pagar con el dinero retenido hasta que el envío avanza.',
      en: 'Traditional parcel service does not use the space that already travels empty on a trip. Someone who needs to send a package and someone already heading that way have no place to match, arrange the handoff and pay with the money held until the shipment moves forward.'
    },
    solution: {
      es: 'Traixo conecta al remitente con un viajero verificado. El remitente publica origen, destino, tamaño y precio; el viajero publica su ruta y sus fechas. La plataforma hace el match, el chat para acordar la entrega y el cobro por Stripe, con el pago retenido hasta que el envío avanza. Al completar el trayecto, el viajero cobra sus ganancias menos la comisión de la app.',
      en: 'Traixo connects the sender with a verified traveler. The sender posts origin, destination, size and price; the traveler posts the route and the dates. The platform handles the match, the chat to agree on the handoff and the Stripe charge, with the payment held until the shipment moves forward. When the trip is done, the traveler is paid their earnings minus the app commission.'
    },
    catalog: [
      {
        name: {
          es: 'Enviar paquete',
          en: 'Send a package'
        },
        description: {
          es: 'El remitente publica el envío, elige un viaje compatible, paga y sigue el estado hasta la entrega.',
          en: 'The sender posts the shipment, picks a compatible trip, pays and follows the status through delivery.'
        }
      },
      {
        name: {
          es: 'Viajar y colaborar',
          en: 'Travel and collaborate'
        },
        description: {
          es: 'El viajero publica su ruta y sus fechas, acepta envíos compatibles y cobra al completar el trayecto, menos la comisión.',
          en: 'The traveler posts the route and the dates, accepts compatible shipments and gets paid when the trip is done, minus the commission.'
        }
      }
    ],
    contact: {
      person: 'Manuel Ariel Ocampo',
      role: 'CEO',
      website: 'https://traixo.com/',
      email: 'soporte@traixo.com'
    }
  },
  {
    slug: 'tu-repa',
    verified: true,
    name: 'Tu Repa',
    logo: '/empresas/tu-repa.webp',
    region: {
      es: 'Veracruz, México',
      en: 'Veracruz, Mexico'
    },
    shortDescription: {
      es: 'Delivery, tienda en línea, links de pago y lealtad para negocios que venden desde casa, sin abrir un local.',
      en: 'Delivery, an online store, payment links and loyalty for businesses that sell from home, without opening a shop.'
    },
    industries: ['logistics', 'retailtech'],
    problem: {
      es: 'Quien vende desde la cocina necesita recibir pedidos, cobrar y mandar el envío sin abrir un local. Buscar repartidor en grupos y perseguir pagos deja la operación suelta.',
      en: 'Someone selling from the kitchen needs to take orders, get paid and send the delivery without opening a shop. Looking for a rider in group chats and chasing payments leaves the operation in pieces.'
    },
    solution: {
      es: 'Tu Repa reúne, para negocios desde casa, repartidores, una tienda en línea con pedidos por WhatsApp, links de pago y tarjetas de lealtad en un solo panel. El delivery opera en Veracruz y Boca del Río: el negocio pide un repartidor, el envío se cotiza por ruta en moto y lo paga el cliente. La tienda en línea y el punto de venta funcionan en cualquier ciudad. Los planes son mensuales, con IVA incluido, y los primeros 7 días son gratis.',
      en: 'Tu Repa brings together, for home businesses, riders, an online store with WhatsApp orders, payment links and loyalty cards in one panel. Delivery operates in Veracruz and Boca del Río: the business requests a rider, the trip is quoted by motorcycle route and the customer pays it. The online store and the point of sale work in any city. Plans are monthly, VAT included, and the first 7 days are free.'
    },
    catalog: [
      {
        name: { es: 'Delivery', en: 'Delivery' },
        description: {
          es: 'El negocio pide un repartidor desde el panel y recoge en la casa. El envío lo paga el cliente. El sitio indica que no cobra comisión por los envíos del cotizador. Horario publicado: lunes a viernes de 9:00 a 22:30; sábado y domingo desde las 8:30.',
          en: 'The business requests a rider from the panel and the pickup is at the home. The customer pays the trip. The site says it charges no commission on quoted deliveries. Published hours: Monday to Friday from 9:00 to 22:30; Saturday and Sunday from 8:30.'
        }
      },
      {
        name: { es: 'Tienda en línea', en: 'Online store' },
        description: {
          es: 'Catálogo con link propio. El cliente elige productos y el pedido llega completo por WhatsApp. Incluye punto de venta para cobrar y llevar cuentas.',
          en: 'A catalog with its own link. The customer picks products and the full order arrives on WhatsApp. It includes a point of sale to charge and keep the books.'
        }
      },
      {
        name: { es: 'Pagos', en: 'Payments' },
        description: {
          es: 'Link de pago con Chain.mx para cobrar con débito, crédito o transferencia antes de que salga el pedido. El sitio indica que va incluido con Delivery.',
          en: 'A Chain.mx payment link to charge by debit, credit or transfer before the order leaves. The site says it is included with Delivery.'
        }
      },
      {
        name: { es: 'Lealtad', en: 'Loyalty' },
        description: {
          es: 'Tarjetas de lealtad con sellos. El negocio carga a sus clientes desde el panel y ellos juntan sellos para un premio.',
          en: 'Loyalty cards with stamps. The business loads its customers from the panel and they collect stamps toward a reward.'
        }
      },
      {
        name: { es: 'Planes', en: 'Plans' },
        description: {
          es: 'Delivery $750 al mes, tienda en línea $500 al mes y Delivery + Tienda $1,100 al mes, IVA incluido. 7 días gratis y, si no se usó el producto, 30 días para pedir reembolso.',
          en: 'Delivery $750 a month, online store $500 a month and Delivery + Store $1,100 a month, VAT included. 7 free days and, if the product was not used, 30 days to request a refund.'
        }
      }
    ],
    contact: {
      website: 'https://www.turepa.mx/casa',
      phone: '+52 55 2264 2172'
    }
  },
  {
    slug: 'wepadel',
    verified: true,
    name: 'WePadel',
    logo: '/empresas/wepadel.webp',
    logoInk: true,
    location: TEC_PUEBLA,
    shortDescription: {
      es: 'Plataforma para jugar, organizar y hacer crecer una comunidad de pádel.',
      en: 'Platform to play, organize and grow a padel community.'
    },
    industries: ['sportstech'],
    problem: {
      es: 'El pádel de una comunidad vive repartido en varias apps y un grupo de WhatsApp. El historial se queda en el club donde se jugó, y la categoría la declara el jugador, no quien organiza.',
      en: 'A community’s padel lives across several apps and a WhatsApp group. The record stays at the club where it was played, and the player declares the category, not the organizer.'
    },
    solution: {
      es: 'WePadel junta jugadores, clubes, coaches y comunidades en una sola plataforma. El perfil, el historial y el ranking viajan con el jugador aunque cambie de club. Torneos, ligas, retas, canchas, clases y clínicas quedan registrados, y el ranking se recalcula con cada resultado. Con una membresía se reservan canchas con créditos en cualquier club afiliado.',
      en: 'WePadel brings players, clubs, coaches and communities into one platform. The profile, the record and the ranking travel with the player even if they change clubs. Tournaments, leagues, matches, courts, classes and clinics stay on record, and the ranking recalculates with every result. One membership books courts with credits at any affiliated club.'
    },
    catalog: [
      {
        name: {
          es: 'Retas',
          en: 'Matches'
        },
        description: {
          es: 'Partidos recurrentes entre amigos, con parejas, rondas y ranking en vivo.',
          en: 'Recurring matches among friends, with pairs, rounds and a live ranking.'
        }
      },
      {
        name: {
          es: 'Ligas',
          en: 'Leagues'
        },
        description: {
          es: 'Jornadas, tabla, ascensos y resultados, con el ranking recalculado a partir de cada resultado.',
          en: 'Matchdays, the table, promotions and results, with the ranking recalculated from every result.'
        }
      },
      {
        name: {
          es: 'Torneos',
          en: 'Tournaments'
        },
        description: {
          es: 'Inscripciones, grupos, cuadros y resultados en un solo lugar. La categoría la valida quien organiza.',
          en: 'Entries, groups, draws and results in one place. The organizer validates the category.'
        }
      },
      {
        name: {
          es: 'WePadel Pass',
          en: 'WePadel Pass'
        },
        description: {
          es: 'Una membresía para reservar con créditos en cualquier club afiliado, sin pagar en mostrador ni abrir una cuenta por club.',
          en: 'One membership to book with credits at any affiliated club, without paying at the desk or opening an account per club.'
        }
      }
    ],
    contact: {
      person: 'Daniel Campos',
      role: 'Fundador',
      website: 'https://www.wepadel.app/',
      demo: 'https://www.wepadel.app/ranking',
      email: 'hola@wepadel.app',
      phone: '+52 55 1798 4284'
    }
  },
  {
    slug: 'xiah',
    verified: true,
    name: 'XiA\'H',
    logo: '/empresas/xiah.webp',
    region: {
      es: 'México',
      en: 'Mexico'
    },
    location: {
      address: 'Monterrey, Nuevo León',
      lat: 25.680202,
      lng: -100.315258,
    },
    shortDescription: {
      es: 'Ingredientes bioactivos de plantas medicinales para la industria del bienestar.',
      en: 'Bioactive ingredients from medicinal plants for the wellness industry.'
    },
    industries: ['healthtech'],
    problem: {
      es: 'Las plantas medicinales se han usado por siglos contra el estrés, la inflamación y el bienestar, pero esa tradición no llega lista para una formulación industrial: hay que elegir la combinación, extraerla y dejarla estable y absorbible.',
      en: 'Medicinal plants have been used for centuries for stress, inflammation and wellbeing, but that tradition does not arrive ready for an industrial formulation: the combination has to be chosen, extracted and made stable and absorbable.'
    },
    solution: {
      es: 'XiA\'H parte de plantas medicinales mexicanas y de su uso tradicional. Selecciona el perfil herbal, extrae y purifica, hace una bioconversión con bacterias y encapsula el resultado en un polvo listo para formular. Lo ofrece a la industria del bienestar y la salud.',
      en: 'XiA\'H starts from Mexican medicinal plants and their traditional use. It selects the herbal profile, extracts and purifies, runs a bioconversion with bacteria and encapsulates the result as a powder ready to formulate. It offers that to the wellness and health industry.'
    },
    catalog: [
      {
        name: {
          es: 'Abastecimiento',
          en: 'Sourcing'
        },
        description: {
          es: 'Plantas medicinales mexicanas de uso tradicional, integradas a formulaciones con criterio científico.',
          en: 'Mexican medicinal plants from traditional use, built into formulations with a scientific criterion.'
        }
      },
      {
        name: {
          es: 'Formulaciones poliherbales',
          en: 'Polyherbal formulations'
        },
        description: {
          es: 'Combinan varias plantas para que actúen juntas, en vez de aislar un solo compuesto.',
          en: 'They combine several plants so they work together, instead of isolating a single compound.'
        }
      },
      {
        name: {
          es: 'Estabilización',
          en: 'Stabilization'
        },
        description: {
          es: 'Procesos de extracción que dejan el ingrediente estable y listo para integrarse a un producto.',
          en: 'Extraction processes that leave the ingredient stable and ready to go into a product.'
        }
      }
    ],
    contact: {
      person: 'Daniela Cabral Porras',
      role: 'CEO',
      website: 'https://www.xiah.com.mx/',
      email: 'info@xiah.com.mx',
      phone: '+52 81 2608 5317'
    }
  },
  {
    slug: 'zealix',
    verified: false,
    name: 'Zealix',
    logo: '/empresas/zealix.webp',
    logoInk: true,
    region: {
      es: 'México',
      en: 'Mexico'
    },
    shortDescription: {
      es: 'Software de gestión para restaurantes: mesas, punto de venta, inventario, cocina, facturación SAT y el asistente Zea.',
      en: 'Restaurant management software: tables, point of sale, inventory, kitchen, SAT invoicing and the Zea assistant.'
    },
    industries: ['retailtech'],
    problem: {
      es: 'El restaurante opera mesas, inventario, cocina, caja y facturación en herramientas sueltas. Sin esa conexión, el equipo pierde tiempo y el dueño no ve la operación en el momento.',
      en: 'The restaurant runs tables, inventory, kitchen, cash desk and invoicing in separate tools. Without that connection, the team loses time and the owner does not see the operation as it happens.'
    },
    solution: {
      es: 'Zealix reúne menús, inventario, mesas, órdenes, cocina, ventas, reportes y permisos. El sitio reporta más de 15 mil órdenes procesadas y planes por sucursal desde $999 MXN al mes, IVA incluido. Zea, el asistente de la plataforma, consulta información y prepara acciones según el plan y los permisos. La marca es operada por Zealix LLC y el país de operación publicado es México.',
      en: 'Zealix brings together menus, inventory, tables, orders, kitchen, sales, reports and permissions. The site reports more than 15,000 orders processed and plans per location from $999 MXN a month, VAT included. Zea, the platform assistant, looks up information and prepares actions according to the plan and permissions. The brand is operated by Zealix LLC and the published country of operation is Mexico.'
    },
    catalog: [
      {
        name: { es: 'Punto de venta y mesas', en: 'Point of sale and tables' },
        description: {
          es: 'Mesas, mostrador y para llevar, cuentas divididas, descuentos, propinas, caja y corte guiado.',
          en: 'Tables, counter and takeaway, split checks, discounts, tips, cash desk and guided close-out.'
        }
      },
      {
        name: { es: 'Inventario y cocina', en: 'Inventory and kitchen' },
        description: {
          es: 'Platillos, menús, combos y recetas. En planes superiores: pantalla de cocina, inventario con subrecetas, reservaciones y Uber Eats.',
          en: 'Dishes, menus, combos and recipes. On higher plans: kitchen display, inventory with sub-recipes, reservations and Uber Eats.'
        }
      },
      {
        name: { es: 'Planes', en: 'Plans' },
        description: {
          es: 'Esencial $999, Profesional $1,799 y Premium $2,599 MXN al mes por sucursal, IVA incluido y sin plazo forzoso. Cadena de 10 sucursales o más: desde $2,190 MXN al mes por sucursal con contrato anual.',
          en: 'Essential $999, Professional $1,799 and Premium $2,599 MXN a month per location, VAT included and with no lock-in. Chains of 10 or more locations: from $2,190 MXN a month per location with an annual contract.'
        }
      },
      {
        name: { es: 'Zea', en: 'Zea' },
        description: {
          es: 'Asistente que consulta información, resume el contexto y prepara acciones. El alcance depende del plan, los permisos y los datos registrados.',
          en: 'Assistant that looks up information, summarizes context and prepares actions. Scope depends on the plan, permissions and recorded data.'
        }
      }
    ],
    contact: {
      website: 'https://zealix.io/',
      email: 'hola@zealix.io'
    }
  },

  {
    slug: 'supercool',
    kind: 'apoyo',
    verified: true,
    name: 'Supercool',
    logo: '/empresas/supercool.svg',
    region: {
      es: 'Puebla',
      en: 'Puebla'
    },
    shortDescription: {
      es: 'Conecta a un equipo con emprendedores, universidades y proveedores de tecnología para probar un piloto en Puebla.',
      en: 'Connects a team with entrepreneurs, universities and technology providers to run a pilot in Puebla.'
    },
    problem: {
      es: 'Una empresa o una institución conoce su operación y quiere explorar una oportunidad concreta. Para probarla hace falta juntar a quien vive el reto, a quien puede construir una respuesta y a quien aporta la tecnología.',
      en: 'A company or an institution knows its operation and wants to explore a concrete opportunity. Testing it takes the people who live the challenge, the people who can build a response and the people who supply the technology, in the same room.'
    },
    solution: {
      es: 'Supercool reúne a quienes conocen un problema de primera mano, a quienes pueden construir una respuesta y a quienes aportan tecnología. Con el equipo define el reto, arma un prototipo, lo prueba en un entorno real y deja por escrito si conviene implementarlo, ajustarlo o cerrar el proyecto.',
      en: 'Supercool brings together the people who know a problem firsthand, the people who can build a response and the people who supply technology. With the team it defines the challenge, builds a prototype, tests it in a real setting and writes down whether to implement, adjust or close the project.'
    },
    catalog: [
      {
        name: { es: 'Descubrir', en: 'Discover' },
        description: {
          es: 'Ficha del reto y línea base acordada: el problema, las restricciones y quién lo vive de primera mano.',
          en: 'A challenge brief and an agreed baseline: the problem, the constraints and who lives it firsthand.'
        }
      },
      {
        name: { es: 'Construir', en: 'Build' },
        description: {
          es: 'Prototipo y equipo de trabajo que responden a la pregunta planteada.',
          en: 'A prototype and a working team that answer the question that was posed.'
        }
      },
      {
        name: { es: 'Probar', en: 'Test' },
        description: {
          es: 'Piloto en un entorno definido, observado con datos de campo.',
          en: 'A pilot in a defined setting, watched with field data.'
        }
      },
      {
        name: { es: 'Decidir', en: 'Decide' },
        description: {
          es: 'Decisión documentada: implementar, ajustar o cerrar el proyecto.',
          en: 'A documented decision: implement, adjust or close the project.'
        }
      }
    ],
    contact: {
      website: 'https://www.supercool.center/',
      email: 'info@supercool.center'
    }
  },
  {
    slug: 'inwow',
    kind: 'apoyo',
    verified: true,
    name: 'Inwow',
    logo: '/empresas/inwow.webp',
    logoInk: true,
    region: {
      es: 'Puebla',
      en: 'Puebla'
    },
    shortDescription: {
      es: 'Diseña, fabrica e instala experiencias interactivas e inmersivas, del concepto a la puesta en marcha.',
      en: 'Designs, builds and installs interactive and immersive experiences, from the concept through commissioning.'
    },
    solution: {
      es: 'Inwow diseña, fabrica e instala proyectos de entretenimiento y experiencias interactivas e inmersivas. El encargo va de la idea al montaje: concepto, ingeniería, software, producción y puesta en marcha.',
      en: 'Inwow designs, builds and installs entertainment projects and interactive, immersive experiences. The job runs from the idea to the install: concept, engineering, software, production and commissioning.'
    },
    catalog: [
      { name: { es: 'Concepto', en: 'Concept' } },
      { name: { es: 'Ingeniería', en: 'Engineering' } },
      { name: { es: 'Software', en: 'Software' } },
      { name: { es: 'Producción', en: 'Production' } },
      { name: { es: 'Puesta en marcha', en: 'Commissioning' } }
    ],
    contact: {
      website: 'https://inwowstudio.com/'
    }
  },
  {
    slug: 'happy',
    kind: 'apoyo',
    verified: true,
    name: 'Happy Studio',
    logo: '/empresas/happy.webp',
    logoDark: true,
    region: {
      es: 'Puebla',
      en: 'Puebla'
    },
    shortDescription: {
      es: 'Agencia creativa de branding: estrategia, narrativa y experiencia de marca.',
      en: 'Creative branding agency: strategy, narrative and brand experience.'
    },
    solution: {
      es: 'Happy Studio diseña estrategias, narrativas y experiencias de marca. El trabajo incluye concepto de marca, consultoría y gestión, estrategia de comunicación y campaña, y experiencia de marca.',
      en: 'Happy Studio designs brand strategies, narratives and experiences. The work includes brand concept, consulting and management, communication strategy and campaigns, and brand experience.'
    },
    catalog: [
      { name: { es: 'Concepto de marca', en: 'Brand concept' } },
      { name: { es: 'Consultoría y gestión de marca', en: 'Brand consulting and management' } },
      { name: { es: 'Estrategia de comunicación y campaña', en: 'Communication strategy and campaign' } },
      { name: { es: 'Experiencia y comportamiento de marca', en: 'Brand experience and behavior' } }
    ],
    contact: {
      website: 'https://areyouhappy.mx/home-2/',
      email: 'dime@areyouhappy.mx'
    }
  },
  {
    slug: 'productos-jumbo',
    kind: 'apoyo',
    verified: true,
    name: 'Productos Jumbo',
    logo: '/empresas/productos-jumbo.webp',
    region: {
      es: 'Puebla',
      en: 'Puebla'
    },
    shortDescription: {
      es: 'Diseña, fabrica e instala juegos infantiles, equipamiento deportivo y mobiliario urbano.',
      en: 'Designs, builds and installs playgrounds, sports equipment and street furniture.'
    },
    problem: {
      es: 'Un espacio público o privado se usa todos los días y necesita ser más seguro, activo e incluyente. Hace falta quien lo diseñe, lo fabrique y lo deje instalado.',
      en: 'A public or private space is used every day and needs to be safer, more active and more inclusive. It takes someone to design it, build it and leave it installed.'
    },
    solution: {
      es: 'Productos Jumbo diseña, fabrica e instala soluciones recreativas, deportivas y urbanas. El proyecto cubre el diseño, la planeación, la fabricación y la instalación.',
      en: 'Productos Jumbo designs, builds and installs recreational, sports and urban solutions. A project covers design, planning, fabrication and installation.'
    },
    catalog: [
      {
        name: { es: 'Juegos infantiles', en: 'Playgrounds' },
        description: {
          es: 'Experiencias para el desarrollo físico, cognitivo y social de niñas y niños.',
          en: 'Experiences for the physical, cognitive and social development of children.'
        }
      },
      {
        name: { es: 'Equipamiento deportivo y fitness', en: 'Sports and fitness equipment' },
        description: {
          es: 'Equipo para la actividad física en espacios públicos y privados.',
          en: 'Equipment for physical activity in public and private spaces.'
        }
      },
      {
        name: { es: 'Mobiliario urbano', en: 'Street furniture' },
        description: {
          es: 'Elementos que mejoran el uso y la identidad del espacio.',
          en: 'Pieces that improve how a space is used and how it reads.'
        }
      },
      {
        name: { es: 'Proyectos integrales', en: 'Full projects' },
        description: {
          es: 'Diseño, planeación, fabricación e instalación de parques y espacios.',
          en: 'Design, planning, fabrication and installation of parks and spaces.'
        }
      }
    ],
    contact: {
      website: 'https://www.productosjumbo.com/',
      email: 'atencion@productosjumbo.com',
      phone: '800 702 3636'
    }
  }
];

export function getCompany(slug: string): Company | undefined {
  return companies.find((company) => company.slug === slug || company.previousSlug === slug);
}

export function companyKind(company: Company): "startup" | "apoyo" {
  return company.kind ?? "startup";
}

/** Ruta de la ficha. Las de apoyo no viven en el padrón de startups. */
export function companyPath(company: Pick<Company, "slug" | "kind">): string {
  return `${company.kind === "apoyo" ? "/apoyo" : "/empresas"}/${company.slug}`;
}

export function companiesByKind(kind: "startup" | "apoyo"): readonly Company[] {
  return companies.filter((company) => companyKind(company) === kind);
}
