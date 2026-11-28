import Image from "next/image";
import { MapPin } from "lucide-react";

import logo from "@/assets/brand/logo.png";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/config/site";

const linkClass =
  "inline-flex min-h-11 items-center gap-3 text-silver transition-colors hover:text-white";

export function Footer() {
  const { address } = site;

  return (
    <footer className="border-t border-line bg-ink pb-24 pt-12 md:pb-10">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <Image src={logo} alt={site.name} sizes="220px" className="h-auto w-[220px]" />
          <p className="mt-4 text-silver">{site.slogan}.</p>
          <p className="mt-1 text-silver">{site.delivery}.</p>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold uppercase italic text-white">Endereço</h2>
          <address className="mt-3 flex gap-3 not-italic leading-relaxed text-silver">
            <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-brand-light" />
            <span>
              {address.street}
              <br />
              Bairro {address.district}, {address.city} – {address.state}
            </span>
          </address>
        </div>

        <div>
          <h2 className="font-display text-xl font-bold uppercase italic text-white">Contato</h2>
          <ul className="mt-1">
            <li>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp"
                data-track-location="footer"
                className={linkClass}
              >
                <WhatsAppIcon className="size-5 text-brand-light" />
                WhatsApp {site.phone.display}
              </a>
            </li>
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <InstagramIcon className="size-5 text-brand-light" />
                Instagram @confortbancos
              </a>
            </li>
            <li>
              <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" className={linkClass}>
                <FacebookIcon className="size-5 text-brand-light" />
                Facebook Confortbancos
              </a>
            </li>
          </ul>
        </div>
      </div>

      <p className="mx-auto mt-10 max-w-6xl border-t border-line px-4 pt-6 text-sm text-silver sm:px-6">
        © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
      </p>
    </footer>
  );
}
