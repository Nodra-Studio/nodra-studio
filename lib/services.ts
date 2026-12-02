import type { StaticImageData } from "next/image";
import armoniaImage from "@/public/projects/armonia-bienestar.webp";
import gallinasImage from "@/public/projects/gallinas.webp";
import iabotImage from "@/public/projects/iabot.webp";
import fabianImage from "@/public/projects/fabian-taller.webp";

export type ServiceProject = {
  name: string;
  category: string;
  description: string;
  image: StaticImageData;
  link: string;
};

export type Service = {
  slug: string;
  number: string;
  /** Nombre corto, el que se ve en la home y en el menú. */
  name: string;
  /** <title> de la página (el layout le agrega " — Nodra Studio"). */
  metaTitle: string;
  metaDescription: string;
  /** H1 de la página. */
  heading: string;
  headingAccent: string;
  intro: string;
  /** Para quién es: párrafo corto. */
  audience: string;
  includes: { title: string; description: string }[];
  examples: string[];
  projects: ServiceProject[];
  faqs: { question: string; answer: string }[];
  serviceType: string;
};

const projects = {
  armonia: {
    name: "Armonía y Bienestar",
    category: "Bienestar · Landing page",
    description:
      "Landing page para un centro de terapias alternativas. Diseño minimalista y optimizado para mobile y performance.",
    image: armoniaImage,
    link: "https://armoniaybienestar.com/",
  },
  gallinas: {
    name: "Gallinas Libres",
    category: "Industria avícola · Landing page",
    description:
      "Landing page para criadores avícolas independientes. Optimizada para mobile, performance y conversión.",
    image: gallinasImage,
    link: "https://gallinaslibres.com/",
  },
  iabot: {
    name: "IABOT",
    category: "Educación · Plataforma web",
    description:
      "Web para un taller de robótica educativa. Presentación de cursos, inscripciones online y recursos para estudiantes.",
    image: iabotImage,
    link: "https://iabot.com.ar/",
  },
  fabian: {
    name: "Fabian Taller Automotor",
    category: "Automotor · Landing page",
    description:
      "Landing page para un taller mecánico. Turnos directos por WhatsApp y ubicación del taller.",
    image: fabianImage,
    link: "https://fabian-taller.vercel.app/",
  },
} satisfies Record<string, ServiceProject>;

const sharedFaqs = {
  remote: {
    question: "¿Trabajan con clientes de Argentina y de España?",
    answer:
      "Sí. Somos un estudio entre Buenos Aires y Málaga y trabajamos en remoto con empresas de los dos países. Las reuniones son por videollamada y el día a día por WhatsApp o el canal que uses.",
  },
  price: {
    question: "¿Cuánto cuesta y cuánto tarda?",
    answer:
      "Depende del alcance: no es lo mismo una landing que un sistema con usuarios y paneles. Primero entendemos qué necesitás y después te pasamos una propuesta con precio y plazos cerrados, antes de empezar.",
  },
  after: {
    question: "¿Qué pasa después del lanzamiento?",
    answer:
      "No desaparecemos. Medimos cómo funciona, ajustamos lo que haga falta y acompañamos el crecimiento del proyecto con mejoras y mantenimiento.",
  },
};

export const services: Service[] = [
  {
    slug: "desarrollo-web",
    number: "01",
    name: "Sitios web",
    metaTitle: "Desarrollo web a medida en Buenos Aires y Málaga",
    metaDescription:
      "Diseño y desarrollo de páginas web a medida para empresas: landings y webs corporativas rápidas, claras y pensadas para conseguir clientes. Argentina y España.",
    heading: "Desarrollo web",
    headingAccent: "a medida.",
    intro:
      "Diseñamos y desarrollamos sitios web para empresas y marcas de Argentina y España: landings y webs corporativas rápidas, claras y pensadas para convertir visitas en oportunidades.",
    audience:
      "Para negocios que necesitan una web propia que explique bien lo que hacen, cargue rápido en el celular y lleve a la persona a contactarte: pedir un turno, escribir por WhatsApp o pedir un presupuesto.",
    includes: [
      {
        title: "Diseño UX/UI",
        description:
          "Ordenamos la información y diseñamos una dirección visual propia para tu marca, pensada primero para el celular.",
      },
      {
        title: "Desarrollo",
        description:
          "Convertimos el diseño en un sitio rápido, accesible y fácil de mantener, con tecnología moderna.",
      },
      {
        title: "SEO desde el inicio",
        description:
          "Estructura, títulos, velocidad y datos para que Google entienda tu sitio y lo pueda mostrar en las búsquedas.",
      },
      {
        title: "Contacto directo",
        description:
          "Botones y formularios que llevan a WhatsApp, a un turno o a un pedido de presupuesto, sin vueltas.",
      },
    ],
    examples: [
      "Landing pages para un producto o servicio",
      "Webs corporativas e institucionales",
      "Rediseño de un sitio que ya tenés",
      "Sitios para profesionales y comercios",
    ],
    projects: [projects.armonia, projects.gallinas, projects.fabian],
    faqs: [
      {
        question: "¿Qué diferencia hay entre una landing page y una web corporativa?",
        answer:
          "Una landing es una sola página enfocada en una acción concreta, como pedir un turno o un presupuesto. Una web corporativa tiene varias secciones o páginas para presentar la empresa, sus servicios y sus trabajos. Te recomendamos la que tenga sentido para tu objetivo.",
      },
      {
        question: "¿La web va a aparecer en Google?",
        answer:
          "La construimos para que Google la pueda leer y entender bien: estructura correcta, títulos y descripciones, velocidad y datos estructurados. El posicionamiento también depende del contenido y del tiempo, y te contamos qué conviene hacer después del lanzamiento.",
      },
      sharedFaqs.price,
      sharedFaqs.remote,
      sharedFaqs.after,
    ],
    serviceType: "Diseño y desarrollo web",
  },
  {
    slug: "tiendas-online",
    number: "02",
    name: "Tiendas online",
    metaTitle: "Tiendas online a medida en Argentina y España",
    metaDescription:
      "Diseño y desarrollo de tiendas online y e-commerce: experiencias de compra simples de administrar, preparadas para vender y crecer junto a tu negocio.",
    heading: "Tiendas",
    headingAccent: "online.",
    intro:
      "Creamos tiendas online con experiencias de compra simples de administrar, preparadas para vender y crecer junto a tu negocio, en Argentina y España.",
    audience:
      "Para marcas y comercios que quieren vender por internet con una tienda propia: que se vea como la marca, cargue rápido y sea fácil de mantener sin depender de nadie para cada cambio.",
    includes: [
      {
        title: "E-commerce",
        description:
          "Catálogo, carrito y compra pensados para que la persona encuentre lo que busca y termine de comprar.",
      },
      {
        title: "Integraciones",
        description:
          "Medios de pago, envíos y las herramientas que ya usás, conectados a la tienda.",
      },
      {
        title: "Performance",
        description:
          "Una tienda rápida, sobre todo en el celular, porque cada segundo de carga se nota en las ventas.",
      },
      {
        title: "Autogestión",
        description:
          "Un panel simple para cargar productos, precios y stock sin tocar código.",
      },
    ],
    examples: [
      "Tiendas online para marcas propias",
      "Catálogos con compra o consulta por WhatsApp",
      "Migración o rediseño de una tienda existente",
      "Tiendas con integraciones de pago y envío",
    ],
    projects: [],
    faqs: [
      {
        question: "¿Qué medios de pago y envíos se pueden integrar?",
        answer:
          "Depende del país y de cómo vendas. En la propuesta definimos los medios de pago y de envío que mejor funcionan para tu negocio en Argentina o en España, y los integramos a la tienda.",
      },
      {
        question: "¿Voy a poder cargar productos yo mismo?",
        answer:
          "Sí. La tienda incluye un panel para que vos o tu equipo carguen productos, precios y stock sin tocar código.",
      },
      sharedFaqs.price,
      sharedFaqs.remote,
      sharedFaqs.after,
    ],
    serviceType: "Desarrollo de tiendas online",
  },
  {
    slug: "sistemas-web-a-medida",
    number: "03",
    name: "Sistemas a medida",
    metaTitle: "Sistemas web a medida en Argentina y España",
    metaDescription:
      "Desarrollamos sistemas web a medida para empresas: gestión, turnos, inscripciones, paneles y plataformas que ordenan procesos y conectan tu información.",
    heading: "Sistemas web",
    headingAccent: "a medida.",
    intro:
      "Desarrollamos sistemas web a medida: herramientas digitales que ordenan procesos, conectan información y resuelven necesidades reales de tu empresa.",
    audience:
      "Para equipos que hoy resuelven todo con planillas, mensajes sueltos o varias herramientas que no se hablan entre sí, y necesitan un sistema hecho para su forma de trabajar.",
    includes: [
      {
        title: "Producto",
        description:
          "Entendemos el proceso de punta a punta y definimos qué tiene que hacer el sistema, para quién y en qué orden.",
      },
      {
        title: "Frontend",
        description:
          "Pantallas claras y rápidas para tu equipo y tus clientes, que funcionan en la computadora y en el celular.",
      },
      {
        title: "Backend",
        description:
          "Datos, usuarios, permisos e integraciones con las herramientas que ya usás, armados para crecer.",
      },
      {
        title: "Evolución",
        description:
          "Lanzamos lo esencial primero y lo mejoramos con el uso real, en lugar de esperar meses para ver algo.",
      },
    ],
    examples: [
      "Sistemas de turnos, reservas e inscripciones",
      "Paneles de gestión y administración",
      "Plataformas para clientes, alumnos o proveedores",
      "Automatización de tareas que hoy se hacen a mano",
    ],
    projects: [projects.iabot],
    faqs: [
      {
        question: "¿Por qué un sistema a medida y no un software ya hecho?",
        answer:
          "Un software genérico te obliga a adaptarte a su forma de trabajar. Un sistema a medida se adapta a tu proceso, hace solo lo que necesitás y se puede conectar con las herramientas que ya usás. Si un software existente te sirve, también te lo vamos a decir.",
      },
      {
        question: "¿Se puede conectar con lo que ya usamos?",
        answer:
          "En general sí. Antes de proponer nada revisamos qué herramientas usa tu equipo y qué datos tienen que pasar de una a otra, para integrar en lugar de duplicar trabajo.",
      },
      sharedFaqs.price,
      sharedFaqs.remote,
      sharedFaqs.after,
    ],
    serviceType: "Desarrollo de sistemas web a medida",
  },
];

export function getService(slug: string): Service {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Servicio desconocido: ${slug}`);
  return service;
}
