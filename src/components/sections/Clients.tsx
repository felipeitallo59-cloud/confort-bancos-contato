import Image from "next/image";
import { Quote } from "lucide-react";

import { InstagramIcon } from "@/components/ui/icons";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { site } from "@/config/site";
import { clientPhotos, testimonials, videoTestimonials } from "@/content/gallery";

const subheading = "font-display text-3xl font-bold uppercase italic leading-none text-white";

export function Clients() {
  return (
    <section id="clientes" aria-labelledby="titulo-clientes" className="bg-ink py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="titulo-clientes"
          eyebrow="Quem já fez recomenda"
          title="Clientes satisfeitos"
          description="Vídeos, fotos e mensagens de quem já saiu rodando com a capa Confort Bancos."
        />

        <h3 className={`mt-10 ${subheading}`}>Depoimentos em vídeo</h3>
        <p className="mt-2 text-silver">
          Toque para assistir com som.<span className="md:hidden"> Deslize para ver mais.</span>
        </p>
        <ul
          tabIndex={0}
          aria-label="Lista de depoimentos em vídeo"
          className="mt-6 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3 md:flex-wrap md:justify-center md:gap-4 md:overflow-visible md:pb-0"
        >
          {videoTestimonials.map((video) => (
            <li key={video.slug} className="w-[72%] shrink-0 snap-start sm:w-[45%] md:w-[calc(25%-0.75rem)]">
              <figure className="overflow-hidden rounded-lg border border-line bg-panel">
                <video
                  controls
                  playsInline
                  preload="none"
                  data-poster={`/videos/${video.slug}.jpg`}
                  width={360}
                  height={640}
                  aria-label={`Depoimento em vídeo – ${video.title}`}
                  className="aspect-[9/16] h-auto w-full bg-black object-contain"
                >
                  <source src={`/videos/${video.slug}.mp4`} type="video/mp4" />
                  Seu navegador não reproduz vídeos.
                </video>
                <figcaption className="px-3 py-3 text-sm font-semibold uppercase leading-tight tracking-wide text-white">
                  {video.title}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        
        <h3 className={`mt-16 ${subheading}`}>Entregas realizadas</h3>
        <ul className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3 md:gap-3 lg:grid-cols-4">
          {clientPhotos.map((photo) => (
            <li key={photo.alt} className="overflow-hidden rounded-md bg-panel">
              <Image
                src={photo.image}
                alt={photo.alt}
                sizes="(min-width: 1152px) 270px, (min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw"
                className="h-auto w-full"
              />
            </li>
          ))}
        </ul>

        <h3 className={`mt-16 ${subheading}`}>Mensagens de clientes</h3>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {testimonials.map((item) => (
            <li key={item.author}>
              <figure className="flex h-full flex-col rounded-lg border border-line border-l-4 border-l-brand bg-panel p-6">
                <Quote aria-hidden="true" className="size-6 text-brand-light" />
                <blockquote className="mt-3 flex-1 text-lg leading-relaxed text-white">
                  <p>“{item.quote}”</p>
                </blockquote>
                <figcaption className="mt-4 text-sm text-silver">
                  <span className="font-semibold uppercase tracking-wide text-white">{item.author}</span>
                  {" · "}
                  {item.source}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <WhatsAppButton location="clients">Quero meu orçamento</WhatsAppButton>
          <a
            href={site.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-line px-6 font-semibold text-white transition-colors hover:border-brand-light"
          >
            <InstagramIcon className="size-5" />
            Ver mais no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
