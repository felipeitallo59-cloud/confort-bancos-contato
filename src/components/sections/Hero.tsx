import { ArrowDown, MapPin, Truck } from "lucide-react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="titulo-principal" className="bg-ink">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 pb-12 pt-6 sm:px-6 lg:grid-cols-[1.4fr_0.6fr] lg:items-center lg:gap-12 lg:py-14">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-brand-light">
            <MapPin aria-hidden="true" className="size-4" />
            {site.name} · {site.address.city} – {site.address.state}
          </p>
          <h1
            id="titulo-principal"
            className="mt-3 font-display text-[2.25rem] font-bold uppercase italic leading-[0.95] text-white min-[390px]:text-[2.6rem] sm:text-6xl lg:text-[4.25rem]"
          >
            <span className="block text-balance">Mais conforto para sua moto.</span>{" "}
            <span className="mt-1 block text-balance text-silver">
              Mais qualidade para suas viagens.
            </span>
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-silver">
            Fabricação especializada de capas Confort para todos os modelos de motocicletas.
          </p>
          <p className="mt-3 flex items-center gap-2 font-semibold text-white">
            <Truck aria-hidden="true" className="size-5 shrink-0 text-brand-light" />
            {site.delivery}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton location="hero">Solicitar orçamento pelo WhatsApp</WhatsAppButton>
            <a
              href="#servicos"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-6 font-semibold text-white transition-colors hover:border-brand-light"
            >
              Ver serviços
              <ArrowDown aria-hidden="true" className="size-4" />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[320px] overflow-hidden rounded-lg border-2 border-brand bg-black">
          <video
            data-autoplay
            controls
            muted
            loop
            playsInline
            preload="none"
            poster="/videos/institucional.jpg"
            width={540}
            height={960}
            aria-label="Vídeo institucional da Confort Bancos"
            className="aspect-[9/16] h-auto w-full object-cover"
          >
            <source src="/videos/institucional.mp4" type="video/mp4" />
            Seu navegador não reproduz vídeos.
          </video>
        </div>
      </div>
    </section>
  );
}
