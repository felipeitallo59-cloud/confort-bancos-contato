import { MapPin, Navigation } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/config/site";

export function Location() {
  const { address } = site;

  return (
    <section id="localizacao" aria-labelledby="titulo-localizacao" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <div>
          <SectionHeading
            id="titulo-localizacao"
            tone="light"
            eyebrow="Onde estamos"
            title="Confort Bancos em Caruaru"
          />
          <address className="mt-6 flex gap-3 text-lg not-italic leading-relaxed text-slate-800">
            <MapPin aria-hidden="true" className="mt-1 size-6 shrink-0 text-brand-strong" />
            <span>
              {address.street}
              <br />
              Bairro {address.district}
              <br />
              {address.city} – {address.state}
            </span>
          </address>
          <p className="mt-4 font-semibold text-ink">{site.delivery}.</p>
          <a
            href={site.maps.directions}
            target="_blank"
            rel="noopener noreferrer"
            data-track="directions"
            data-track-location="location"
            className="mt-6 inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-md bg-brand px-8 font-semibold text-white transition-colors hover:bg-brand-strong sm:w-auto"
          >
            <Navigation aria-hidden="true" className="size-5" />
            Como chegar
          </a>
        </div>

        <iframe
          title={`Mapa: ${address.street}, ${address.district}, ${address.city} – ${address.state}`}
          src={site.maps.embed}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-80 w-full rounded-lg border border-slate-300 bg-slate-200 lg:h-[420px]"
        />
      </div>
    </section>
  );
}
