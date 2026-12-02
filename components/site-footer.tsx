import Image from "next/image";
import Link from "next/link";
import nodraLogo from "@/public/brand/nodra-logo-web.webp";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandLinkedin,
  IconBrandTiktok,
} from "@tabler/icons-react";
import { services } from "@/lib/services";

const socialLinks = [
  {
    href: "https://www.instagram.com/studio.nodra/",
    label: "Instagram",
    Icon: IconBrandInstagram,
    hoverRotate: "group-hover:rotate-6",
  },
  {
    href: "https://www.facebook.com/profile.php?id=61594058189958",
    label: "Facebook",
    Icon: IconBrandFacebook,
    hoverRotate: "group-hover:-rotate-6",
  },
  {
    href: "https://www.tiktok.com/@studio.nodra",
    label: "TikTok",
    Icon: IconBrandTiktok,
    hoverRotate: "group-hover:rotate-6",
  },
  {
    href: "https://www.linkedin.com/company/nodra-studio225",
    label: "LinkedIn",
    Icon: IconBrandLinkedin,
    hoverRotate: "group-hover:-rotate-6",
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/20 bg-ink text-white">
      <div className="site-container border-x border-white/20 px-5 py-10 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-12 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Image
              src={nodraLogo}
              alt="Nodra Studio"
              unoptimized
              className="h-auto w-44 brightness-0 invert"
            />
            <p className="mt-5 text-sm text-white/50">
              Diseño y desarrollo digital.
            </p>
            <ul className="mt-6 flex items-center gap-3">
              {socialLinks.map(({ href, label, Icon, hoverRotate }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white/70 shadow-md transition-all duration-300 ease-out hover:scale-105 hover:border-brand hover:bg-brand hover:text-white hover:shadow-lg active:scale-95"
                  >
                    <Icon
                      size={20}
                      stroke={1.75}
                      aria-hidden="true"
                      focusable="false"
                      className={`transition-transform duration-300 ${hoverRotate}`}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-8 text-sm sm:grid-cols-2 sm:gap-16">
            <nav aria-label="Servicios" className="flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  className="footer-link"
                  href={`/${service.slug}`}
                >
                  {service.name}
                </Link>
              ))}
            </nav>
            <nav aria-label="Secciones" className="flex flex-col gap-3">
              <Link className="footer-link" href="/#proyectos">
                Proyectos
              </Link>
              <Link className="footer-link" href="/#nosotros">
                Nosotros
              </Link>
              <Link className="footer-link" href="/#contacto">
                Contacto
              </Link>
            </nav>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-3 border-t border-white/20 pt-6 text-xs uppercase tracking-widest text-white/40 sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Nodra Studio</span>
          <span>Buenos Aires · Málaga</span>
        </div>
      </div>
    </footer>
  );
}
