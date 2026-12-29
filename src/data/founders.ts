import { getCompany, type LocalizedText } from "@/data/companies";

export type FounderCompanyRef = {
  companySlug: string;
  role?: string;
};

export type FounderEducation = {
  universitySlug: string;
  campus?: LocalizedText;
};

const CAMPUS_PUEBLA: LocalizedText = { es: "Campus Puebla", en: "Puebla campus" };
const CAMPUS_MONTERREY: LocalizedText = { es: "Campus Monterrey", en: "Monterrey campus" };

export type Founder = {
  slug: string;
  /**
   * La persona confirmó la ficha. `true` muestra el sello.
   * Una ficha de captación entra en `false` hasta que acepten la revisión.
   */
  verified: boolean;
  /** Solo cuando la bio en inglés usa «she». Quien no lo tiene no entra al filtro. */
  woman?: boolean;
  name: string;
  role?: string;
  companySlug: string;
  photo?: string;
  bio?: LocalizedText;
  linkedin?: string;
  /** Startups del directorio en las que estuvo antes. Nunca un empleo. */
  previouslyAt?: readonly FounderCompanyRef[];
  /** Other startups in the directory, besides `companySlug`. */
  alsoAt?: readonly FounderCompanyRef[];
  alumnusOf?: readonly FounderEducation[];
};

export const founders: readonly Founder[] = [
  {
    slug: "fatima-gaytan",
    verified: true,
    woman: true,
    name: "Fátima Gaytán",
    role: "CEO",
    companySlug: "concora",
    photo: "/fundadores/fatima-gaytan.webp",
    linkedin: "https://www.linkedin.com/in/fátima-gaytán-578a301a9/",
    bio: {
      es: "Chief Executive Officer de Concora. En 2025 recibió el Premio Kybernus al Liderazgo Social.",
      en: "Chief Executive Officer of Concora. In 2025 she received the Kybernus Award for Social Leadership.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "mauro-daniel-munguia",
    verified: true,
    name: "Mauro Daniel Munguia Manzanarez",
    role: "Cofundador y CEO",
    companySlug: "the-x-company",
    photo: "/fundadores/mauro-daniel-munguia.webp",
    linkedin: "https://www.linkedin.com/in/mauro-munguia/",
    bio: {
      es: "Cofundador y CEO de The X-Company. Ingeniero mecatrónico: junta el desarrollo tecnológico con lo que pide el mercado.",
      en: "Co-founder and CEO of The X-Company. Mechatronic engineer: he connects the technology with what the market needs.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "eduardo-zarate-lara",
    verified: true,
    name: "Eduardo Zárate Lara",
    role: "Cofundador y CTO",
    companySlug: "the-x-company",
    photo: "/fundadores/eduardo-zarate-lara.webp",
    linkedin: "https://www.linkedin.com/in/eduardozaratelara/",
    bio: {
      es: "Cofundador y CTO de The X-Company. Ingeniero mecatrónico: integra los sistemas y la automatización de cada solución.",
      en: "Co-founder and CTO of The X-Company. Mechatronic engineer: he integrates the systems and the automation of each solution.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "ximena-ortiz-gomez",
    verified: true,
    woman: true,
    name: "Ximena Ortiz Gómez",
    role: "CEO",
    companySlug: "empowershe",
    photo: "/fundadores/ximena-ortiz-gomez.webp",
    linkedin: "https://www.linkedin.com/in/ximena-ortiz-g%C3%B3mez/",
    bio: {
      es: "Estudiante de Ingeniería en Robótica y Sistemas Digitales en el Tec de Monterrey, campus Puebla. Fundó EmpowerShe para llevar educación STEAM a niñas.",
      en: "Robotics and Digital Systems Engineering student at Tecnológico de Monterrey, Puebla campus. She founded EmpowerShe to bring STEAM education to girls.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "isaac-de-la-rosa",
    verified: true,
    name: "Isaac de la Rosa",
    role: "Director General",
    companySlug: "hexa-group",
    photo: "/fundadores/isaac-de-la-rosa.webp",
    linkedin: "https://www.linkedin.com/in/isaac-de-la-rosa-garcia-015924197",
    bio: {
      es: "Biólogo y director general de Hexa. La empresa convierte residuos de unicel en proteína de insecto para alimento animal. En 2026 apareció en Forbes 30 Under 30 México.",
      en: "Biologist and general manager of Hexa. The company turns styrofoam waste into insect protein for animal feed. In 2026 he was named to the Forbes México 30 Under 30 list.",
    },
  },
  {
    slug: "daniela-cabral-porras",
    verified: true,
    woman: true,
    name: "Daniela Cabral Porras",
    role: "CEO",
    companySlug: "xiah",
    photo: "/fundadores/daniela-cabral-porras.webp",
    bio: {
      es: "Cofundadora y CEO de XiA'H, que obtiene compuestos bioactivos de plantas para la industria del bienestar. Estudia medicina en el Tec de Monterrey, campus Monterrey.",
      en: "Co-founder and CEO of XiA'H, which draws bioactive compounds from plants for the wellness industry. She studies medicine at Tecnológico de Monterrey, Monterrey campus.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_MONTERREY }],
  },
  {
    slug: "carlos-anaya",
    verified: true,
    name: "Carlos Anaya Rodríguez",
    role: "CEO",
    companySlug: "kigo",
    photo: "/fundadores/carlos-anaya.webp",
    linkedin: "https://www.linkedin.com/in/carlosanayardz",
    bio: {
      es: "Fundador, CEO y presidente del consejo de Kigo, antes Parkimovil. La primera operación fue en 2011, en un parquímetro de Zacatlán, Puebla.",
      en: "Founder, CEO and chairman of Kigo, formerly Parkimovil. The first transaction was in 2011, at a parking meter in Zacatlán, Puebla.",
    },
    alumnusOf: [{ universitySlug: "upaep" }],
  },
  {
    slug: "jazmin-salazar",
    verified: true,
    woman: true,
    name: "Jazmín Salazar",
    role: "CEO",
    companySlug: "oxtron",
    photo: "/fundadores/jazmin-salazar.webp",
    bio: {
      es: "Fundadora y directora general de Oxtron, que mide, captura y reutiliza emisiones de CO₂. Egresada de Creación y Desarrollo de Empresas del Tecnológico de Monterrey, campus Puebla.",
      en: "Founder and CEO of Oxtron, which measures, captures and reuses CO₂ emissions. She graduated in Business Creation and Development from Tecnológico de Monterrey, Puebla campus.",
    },
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "sergio-juarez",
    verified: true,
    name: "Sergio Juárez",
    role: "CEO",
    companySlug: "safe-mobility",
    photo: "/fundadores/sergio-juarez.webp",
    linkedin: "https://www.linkedin.com/in/sergio-ignacio-juarez-martinez-91b62a",
    bio: {
      es: "Cofundador y CEO de SAFE Mobility, transporte especializado para personas con movilidad limitada. Egresado de la UDLAP.",
      en: "Co-founder and CEO of SAFE Mobility, specialized transport for people with limited mobility. He graduated from UDLAP.",
    },
    alumnusOf: [{ universitySlug: "udlap" }],
  },
  {
    slug: "francisco-vara",
    verified: true,
    name: "Francisco Vara",
    role: "CEO",
    companySlug: "netv",
    photo: "/fundadores/francisco-vara.webp",
    linkedin: "https://www.linkedin.com/in/francisco-vara",
    bio: {
      es: "Fundador y CEO de NETV, una comunidad empresarial que deja el evento convertido en una red permanente de negocios. En Evolution 360 es CIO. Estudió en la UDLAP.",
      en: "Founder and CEO of NETV, a business community that turns an event into a lasting network of deals. At Evolution 360 he is CIO. He studied at UDLAP.",
    },
    alsoAt: [{ companySlug: "evolution-360", role: "CIO" }],
    alumnusOf: [{ universitySlug: "udlap" }],
  },
  {
    slug: "leonel-de-aquino",
    verified: true,
    name: "Leonel De Aquino",
    role: "CEO",
    companySlug: "evolution-360",
    photo: "/fundadores/leonel-de-aquino.webp",
    linkedin: "https://www.linkedin.com/in/leonel-de-aquino-martín-a83b4511/",
    bio: {
      es: "CEO de Evolution 360. Consultor de administración, mercadotecnia y ventas en la industria deportiva, con más de 25 años en el sector.",
      en: "CEO of Evolution 360. Consultant in management, marketing and sales for the sports industry, with more than 25 years in the field.",
    },
  },
  {
    slug: "felipe-gonzalez-roldan",
    verified: true,
    name: "Felipe González Roldán",
    role: "CSSPO",
    companySlug: "evolution-360",
    photo: "/fundadores/felipe-gonzalez-roldan.webp",
    bio: {
      es: "CSSPO de Evolution 360.",
      en: "CSSPO at Evolution 360.",
    },
  },
  {
    slug: "rodrigo-ruiz",
    verified: true,
    name: "Rodrigo Ruiz",
    role: "CEO",
    companySlug: "kotemah",
    photo: "/fundadores/rodrigo-ruiz.webp",
    bio: {
      es: "Ingeniero en robótica industrial y fundador de Koteos. Kotemah diseña exoesqueletos y equipos de asistencia de carga para la industria.",
      en: "Industrial robotics engineer and founder of Koteos. Kotemah designs exoskeletons and load-assistance equipment for industry.",
    },
    alumnusOf: [{ universitySlug: "ipn" }],
  },
  {
    slug: "yamil-alvarez",
    verified: true,
    name: "Yamil Álvarez",
    role: "CEO",
    companySlug: "radek",
    photo: "/fundadores/yamil-alvarez.webp",
    linkedin: "https://www.linkedin.com/in/yamilalvarez1",
    bio: {
      es: "Ingeniero en Negocios y Tecnologías de la Información por el Tec de Monterrey, campus Puebla, y estudiante de la Maestría en Dirección y Finanzas en la UPAEP. Preside y fundó el Clúster de Startups e Innovación; viene de una empresa familiar de artes gráficas con más de 70 años en Puebla.",
      en: "He holds a degree in Business and Information Technology Engineering from Tecnológico de Monterrey, Puebla campus, and is studying a master's in Management and Finance at UPAEP. He chairs and founded the Startup and Innovation Cluster, and comes from a family graphic-arts company with more than 70 years in Puebla.",
    },
    alsoAt: [{ companySlug: "karggu", role: "Cofundador y CTO" }],
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "daniel-campos",
    verified: true,
    name: "Daniel Campos",
    role: "Fundador",
    companySlug: "wepadel",
    photo: "/fundadores/daniel-campos.webp",
    linkedin: "https://www.linkedin.com/in/daniel-campos-vlz/",
    bio: {
      es: "Fundador de WePadel y de Padel 360.",
      en: "Founder of WePadel and Padel 360.",
    },
    alsoAt: [{ companySlug: "padel-360", role: "Fundador" }],
    alumnusOf: [{ universitySlug: "tec-de-monterrey", campus: CAMPUS_PUEBLA }],
  },
  {
    slug: "daniel-martinez",
    verified: true,
    name: "Daniel Martínez",
    role: "CEO",
    companySlug: "mileva-dynamics",
    photo: "/fundadores/daniel-martinez.webp",
    alumnusOf: [{ universitySlug: "upaep" }],
  },
  {
    slug: "lenin-perez",
    verified: true,
    name: "Lenin Pérez",
    role: "Fundador",
    companySlug: "gogotrack",
    photo: "/fundadores/lenin-perez.webp",
  },
  {
    slug: "israel-reyes",
    verified: true,
    name: "Israel Reyes",
    companySlug: "rocka",
    photo: "/fundadores/israel-reyes.webp",
  },
  {
    slug: "alvaro-castillo",
    verified: true,
    name: "Álvaro Castillo",
    role: "CEO",
    companySlug: "sabia",
    photo: "/fundadores/alvaro-castillo.webp",
    linkedin: "https://www.linkedin.com/in/alvaro-castillo-c",
    bio: {
      es: "Dirige Sabia, una software factory en Puebla que convierte hojas de cálculo en sistemas web.",
      en: "He leads Sabia, a software factory in Puebla that turns spreadsheets into web systems.",
    },
  },
  {
    slug: "manuel-ariel-ocampo",
    verified: true,
    name: "Manuel Ariel Ocampo",
    role: "CEO",
    companySlug: "traixo",
    photo: "/fundadores/manuel-ariel-ocampo.webp",
    bio: {
      es: "Creador y fundador de Traixo, plataforma de envíos colaborativos.",
      en: "Creator and founder of Traixo, a collaborative shipping platform.",
    },
  },
  {
    slug: "emanuel-basilio-vergara",
    verified: false,
    name: "Emanuel Basilio Vergara",
    role: "CEO",
    companySlug: "nutriiapp",
    photo: "/fundadores/emanuel-basilio-vergara.webp",
    linkedin: "https://www.linkedin.com/in/emanuel-basilio-vergara-8b6269222/",
    bio: {
      es: "CEO de NutriiApp. Estudió en la UPAEP.",
      en: "CEO of NutriiApp. He studied at UPAEP.",
    },
    alumnusOf: [{ universitySlug: "upaep" }],
  },
  {
    slug: "gabriela-soria-marroquin",
    verified: false,
    woman: true,
    name: "Gabriela Soria Marroquín",
    role: "COO y cofundadora",
    companySlug: "luyoa",
    linkedin: "https://www.linkedin.com/in/gabrielasoria",
    bio: {
      es: "Cofundadora y COO de Luyoa, tarjeta de lealtad digital para cafeterías, restaurantes y cadenas. Estudió Ingeniería en Negocios en el ITAM y tiene un MBA de IESE Business School.",
      en: "Co-founder and COO of Luyoa, a digital loyalty card for cafés, restaurants and chains. She studied Business Engineering at ITAM and earned an MBA from IESE Business School.",
    },
  },
  {
    slug: "victoria-conde",
    verified: false,
    woman: true,
    name: "Victoria Conde",
    role: "CSO y cofundadora",
    companySlug: "microin",
    photo: "/fundadores/victoria-conde.webp",
    linkedin: "https://www.linkedin.com/in/victoria-conde/",
    bio: {
      es: "Doctora en biotecnología y CSO cofundadora de MicroIN, plataforma de protección celular y microencapsulación para bioinsumos.",
      en: "PhD in biotechnology. She is co-founder and CSO of MicroIN, a cell-protection and microencapsulation platform for bioinputs.",
    },
  },
  {
    slug: "miguel-berretta",
    verified: false,
    name: "Miguel Berretta",
    role: "CEO y cofundador",
    companySlug: "microin",
    photo: "/fundadores/miguel-berretta.webp",
    linkedin: "https://www.linkedin.com/in/miguel-berretta-25a453144/",
    bio: {
      es: "Maestro en finanzas y CEO cofundador de MicroIN.",
      en: "He holds a master's in finance and is co-founder and CEO of MicroIN.",
    },
  },
  {
    slug: "german-gonzalez",
    verified: false,
    name: "Germán González",
    role: "CEO",
    companySlug: "eter",
    photo: "/fundadores/german-gonzalez.webp",
    linkedin: "https://www.linkedin.com/in/german-gonzalez-echeagaray/",
    bio: {
      es: "CEO de ETER, a cargo de la dirección clínica y la estrategia. Médico en práctica clínica activa, con MBA y maestría en inteligencia artificial aplicada a la salud.",
      en: "CEO of ETER, leading clinical direction and strategy. He is a physician in active clinical practice, with an MBA and a master's in artificial intelligence applied to health.",
    },
  },
  {
    slug: "jose-ortiz",
    verified: false,
    name: "José Ortiz",
    role: "CTO",
    companySlug: "eter",
    photo: "/fundadores/jose-ortiz.webp",
    linkedin: "https://www.linkedin.com/in/jose-ortiz-sainz-de-rozas-22532933/",
    bio: {
      es: "CTO de ETER, a cargo de arquitectura y seguridad. Ingeniero sénior en Apple, con maestría en inteligencia artificial y más de una década construyendo software crítico.",
      en: "CTO of ETER, leading architecture and security. He is a senior engineer at Apple, with a master's in artificial intelligence and more than a decade building critical software.",
    },
  },
  {
    slug: "angeles-marcial-mejia",
    verified: false,
    woman: true,
    name: "Ángeles Marcial Mejía",
    role: "Cofundadora",
    companySlug: "earth-iot",
    bio: {
      es: "Cofundadora de EARTH IoT. El sitio recoge su visión de que la tecnología y la información se conviertan en acciones que transformen el campo mexicano, desde la comunidad.",
      en: "Co-founder of EARTH IoT. She is quoted on the site saying that technology and information should become actions that transform Mexican farming, from the community.",
    },
  },
];

export function getFounder(slug: string) {
  return founders.find((founder) => founder.slug === slug);
}

export function founderRoleAt(founder: Founder, companySlug: string) {
  if (founder.companySlug === companySlug) return founder.role;
  return founder.alsoAt?.find((place) => place.companySlug === companySlug)?.role;
}

export function getFoundersByCompany(companySlug: string) {
  return founders
    .filter(
      (founder) =>
        founder.companySlug === companySlug ||
        founder.alsoAt?.some((place) => place.companySlug === companySlug),
    )
    .sort((a, b) => Number(a.companySlug !== companySlug) - Number(b.companySlug !== companySlug));
}

export function founderCompany(founder: Founder) {
  return getCompany(founder.companySlug);
}
