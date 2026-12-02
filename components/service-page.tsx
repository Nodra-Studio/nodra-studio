import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { IconArrowUpRight, IconBrandWhatsapp } from "@tabler/icons-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SITE_URL, WHATSAPP_URL } from "@/lib/site";
import { services, type Service } from "@/lib/services";

const process = [
  {
    number: "01",
    title: "Entender",
    description:
      "Nos metemos en tu negocio, tus usuarios y el problema que necesitamos resolver.",
  },
  {
    number: "02",
    title: "Diseñar",
    description:
      "Ordenamos la experiencia y construimos una dirección visual con intención.",
  },
  {
    number: "03",
    title: "Desarrollar",
    description:
      "Convertimos el diseño en un producto rápido, accesible y fácil de mantener.",
  },
  {
    number: "04",
    title: "Evolucionar",
    description:
      "Medimos, ajustamos y acompañamos el crecimiento después del lanzamiento.",
  },
];

export function serviceMetadata(service: Service): Metadata {
  const path = `/${service.slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "es_AR",
      url: path,
      siteName: "Nodra Studio",
      title: `${service.metaTitle} — Nodra Studio`,
      description: service.metaDescription,
      images: [
        {
          url: "/brand/nodra-og-isotipo.png",
          width: 1200,
          height: 630,
          alt: "Nodra Studio — Diseño y desarrollo digital",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.metaTitle} — Nodra Studio`,
      description: service.metaDescription,
      images: ["/brand/nodra-og-isotipo.png"],
    },
  };
}

function serviceJsonLd(service: Service) {
  const url = `${SITE_URL}/${service.slug}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name: `${service.heading} ${service.headingAccent.replace(/\.$/, "")}`,
      serviceType: service.serviceType,
      description: service.metaDescription,
      url,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: [
        { "@type": "Country", name: "Argentina" },
        { "@type": "Country", name: "España" },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: service.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: { "@type": "Answer", text: faq.answer },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: service.name, item: url },
      ],
    },
  ];
}

export function ServicePage({ service }: { service: Service }) {
  const otherServices = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(service)) }}
      />
      <SiteHeader />
      <main>
        <section className="site-container grid scroll-mt-24 grid-cols-12 border-x border-ink/15">
          <div className="col-span-12 flex flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
            <nav aria-label="Ruta" className="text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="nav-link">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{service.name}</li>
              </ol>
            </nav>
            <div className="hero-kicker mt-16 flex items-center gap-3 text-sm font-medium uppercase tracking-[0.14em]">
              <span className="size-2 bg-brand" aria-hidden="true" />
              Servicio {service.number}
            </div>
            <h1 className="font-display mt-10 max-w-5xl text-[clamp(3.75rem,10vw,9rem)] font-semibold uppercase leading-[0.8] tracking-[-0.045em]">
              <span className="hero-line block">{service.heading}</span>
              <span className="hero-line block text-brand [animation-delay:100ms]">
                {service.headingAccent}
              </span>
            </h1>
            <div className="mt-16 grid gap-8 border-t border-ink/20 pt-6 sm:grid-cols-2 lg:grid-cols-[1fr_1.4fr]">
              <p className="text-sm uppercase tracking-[0.12em] text-muted-foreground">
                Buenos Aires · Málaga
                <br />
                Argentina y España
              </p>
              <div>
                <p className="max-w-xl text-lg leading-7 sm:text-xl sm:leading-8">
                  {service.intro}
                </p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="contact-link mt-8 inline-flex items-center gap-2 font-medium"
                >
                  Pedí una propuesta
                  <IconArrowUpRight size={18} aria-hidden="true" focusable="false" />
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/15 bg-surface">
          <div className="site-container border-x border-ink/15 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
            <div className="reveal-grid grid gap-10 lg:grid-cols-12">
              <p className="section-label lg:col-span-3">01 — Qué incluye</p>
              <div className="lg:col-span-8 lg:col-start-5">
                <h2 className="section-title">
                  Todo lo que
                  <br />
                  <span className="text-brand">hace falta.</span>
                </h2>
                <p className="mt-8 max-w-xl text-lg leading-7 text-muted-foreground">
                  {service.audience}
                </p>
              </div>
            </div>
            <div className="mt-20 border-t border-ink/20">
              {service.includes.map((item, index) => (
                <article
                  key={item.title}
                  className="service-row reveal-grid grid gap-6 border-b border-ink/20 py-8 lg:grid-cols-12 lg:items-start lg:py-10"
                >
                  <span className="text-sm text-brand lg:col-span-1">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-4xl font-semibold uppercase leading-none tracking-[-0.025em] sm:text-5xl lg:col-span-4">
                    {item.title}
                  </h3>
                  <p className="max-w-xl text-lg leading-7 text-muted-foreground lg:col-span-6">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
            <div className="mt-20 grid gap-8 lg:grid-cols-12">
              <h3 className="section-label lg:col-span-3">Por ejemplo</h3>
              <ul className="flex flex-wrap gap-2 lg:col-span-8 lg:col-start-5">
                {service.examples.map((example) => (
                  <li
                    key={example}
                    className="border border-ink/25 px-3 py-1.5 text-sm uppercase tracking-[0.08em]"
                  >
                    {example}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {service.projects.length > 0 && (
          <section className="border-t border-ink/15">
            <div className="site-container border-x border-ink/15 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
              <div className="reveal-grid grid gap-10 lg:grid-cols-12">
                <p className="section-label lg:col-span-3">02 — Proyectos</p>
                <h2 className="section-title lg:col-span-8 lg:col-start-5">
                  Trabajo
                  <br />
                  <span className="text-brand">real.</span>
                </h2>
              </div>
              <div className="mt-20 grid gap-px bg-ink/20 lg:grid-cols-2">
                {service.projects.map((project) => (
                  <article key={project.name} className="project-card bg-background">
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Ver proyecto ${project.name}`}
                    >
                      <div className="project-image">
                        <Image
                          src={project.image}
                          alt={`Vista del sitio web de ${project.name}`}
                          fill
                          sizes="(min-width: 1536px) 720px, (min-width: 1024px) calc(50vw - 48px), (min-width: 640px) calc(100vw - 64px), calc(100vw - 40px)"
                          className="object-cover"
                        />
                      </div>
                      <div className="p-5 sm:p-7">
                        <p className="text-xs uppercase tracking-[0.12em] text-muted-foreground">
                          {project.category}
                        </p>
                        <h3 className="mt-2 font-display text-4xl font-semibold uppercase tracking-[-0.02em]">
                          {project.name}
                        </h3>
                        <p className="mt-4 text-base leading-7 text-muted-foreground">
                          {project.description}
                        </p>
                      </div>
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="border-t border-ink/15 bg-surface">
          <div className="site-container border-x border-ink/15 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
            <div className="reveal-grid grid gap-10 lg:grid-cols-12">
              <p className="section-label lg:col-span-3">Proceso</p>
              <h2 className="section-title lg:col-span-7 lg:col-start-5">
                Cómo
                <br />
                <span className="text-brand">trabajamos.</span>
              </h2>
            </div>
            <ol className="mt-20 grid border-l border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-4">
              {process.map((step) => (
                <li
                  key={step.number}
                  className="process-step flex min-h-60 flex-col justify-between border-b border-r border-ink/20 p-6"
                >
                  <span className="text-sm text-brand">{step.number}</span>
                  <div>
                    <h3 className="font-display text-4xl font-semibold uppercase">
                      {step.title}
                    </h3>
                    <p className="mt-4 leading-7 text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-t border-ink/15">
          <div className="site-container border-x border-ink/15 px-5 py-24 sm:px-8 sm:py-32 lg:px-12">
            <div className="reveal-grid grid gap-10 lg:grid-cols-12">
              <p className="section-label lg:col-span-3">Preguntas frecuentes</p>
              <div className="lg:col-span-8 lg:col-start-5">
                <h2 className="section-title">
                  Lo que
                  <br />
                  <span className="text-brand">suelen preguntar.</span>
                </h2>
                <div className="mt-16 border-t border-ink/20">
                  {service.faqs.map((faq) => (
                    <details key={faq.question} className="group border-b border-ink/20 py-6">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-xl font-medium leading-7">
                        <h3>{faq.question}</h3>
                        <span
                          className="text-2xl leading-7 text-brand transition-transform group-open:rotate-45"
                          aria-hidden="true"
                        >
                          +
                        </span>
                      </summary>
                      <p className="mt-4 max-w-2xl text-lg leading-7 text-muted-foreground">
                        {faq.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-ink/15 bg-ink text-white">
          <div className="site-container grid border-x border-white/20 lg:grid-cols-12">
            <div className="px-5 py-24 sm:px-8 sm:py-32 lg:col-span-8 lg:border-r lg:border-white/20 lg:px-12">
              <p className="section-label text-white/55">Contacto</p>
              <h2 className="mt-14 font-display text-[clamp(3.75rem,9vw,8.5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.045em]">
                Hagamos algo
                <br />
                <span className="text-brand">que funcione.</span>
              </h2>
              <p className="mt-10 max-w-xl text-lg leading-7 text-white/70">
                Contanos qué necesitás y en qué etapa estás. Respondemos dentro
                de las 24 h y trabajamos en remoto con Argentina y España.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-12 border-t border-white/20 px-5 py-12 sm:px-8 lg:col-span-4 lg:border-t-0 lg:px-10 lg:py-14">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 bg-brand px-6 py-5 font-medium text-white hover:bg-[#C11007]"
              >
                <span>Contanos tu proyecto</span>
                <IconBrandWhatsapp
                  size={24}
                  className="shrink-0 transition-transform group-hover:scale-105"
                  aria-hidden="true"
                  focusable="false"
                />
              </a>
              <nav aria-label="Otros servicios" className="border-t border-white/20 pt-6">
                <p className="text-xs uppercase tracking-[0.14em] text-white/55">
                  Otros servicios
                </p>
                <ul className="mt-4 flex flex-col gap-3">
                  {otherServices.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/${item.slug}`}
                        className="footer-link inline-flex items-center gap-2 text-lg"
                      >
                        {item.name}
                        <IconArrowUpRight size={16} aria-hidden="true" focusable="false" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
