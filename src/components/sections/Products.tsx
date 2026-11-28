import Image from "next/image";
import { Armchair, Bike, Route, Scissors, ShieldCheck, Sparkles, Users } from "lucide-react";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { products } from "@/content/gallery";

const highlights = [
  {
    icon: Scissors,
    title: "Acabamento",
    text: "Costuras alinhadas e desenhos que acompanham as linhas do banco.",
  },
  {
    icon: Armchair,
    title: "Conforto",
    text: "Pensada para quem passa horas na moto, no dia a dia e na estrada.",
  },
  {
    icon: Bike,
    title: "Variedade de modelos",
    text: "Fabricação para todos os modelos: street, trail, esportivas e custom.",
  },
];

const benefits = [
  {
    icon: Route,
    title: "Menos cansaço na estrada",
    text: "Em viagens longas, um banco mais confortável reduz o incômodo das horas pilotando.",
  },
  {
    icon: ShieldCheck,
    title: "Mais firmeza ao frear",
    text: "O revestimento antiderrapante ajuda a não escorregar para a frente.",
  },
  {
    icon: Users,
    title: "Garupa mais confortável",
    text: "Quem vai atrás também aproveita melhor o passeio e a viagem.",
  },
  {
    icon: Sparkles,
    title: "Visual renovado",
    text: "Acabamento que valoriza a moto, com opção de personalização.",
  },
];

export function Products() {
  return (
    <section id="servicos" aria-labelledby="titulo-servicos" className="bg-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          id="titulo-servicos"
          tone="light"
          eyebrow="Serviços"
          title="Capas Confort para a sua moto"
          description="A Confort Bancos fabrica capas Confort para todos os modelos de motocicletas, em Caruaru – PE, com entrega para todo o Nordeste. As fotos abaixo são de trabalhos feitos pela empresa."
        />

        <ul className="mt-10 grid gap-px overflow-hidden rounded-lg border border-slate-300 bg-slate-300 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4 bg-white p-5 md:flex-col md:p-6">
              <Icon aria-hidden="true" className="size-8 shrink-0 text-brand-strong" />
              <div>
                <h3 className="font-display text-2xl font-bold uppercase italic text-ink">{title}</h3>
                <p className="mt-1 leading-relaxed text-slate-700">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-4">
          {products.map((product) => (
            <li key={product.caption}>
              <figure className="overflow-hidden rounded-lg bg-ink">
                <div className="relative aspect-[4/5]">
                  <Image
                    src={product.image}
                    alt={product.alt}
                    fill
                    sizes="(min-width: 1152px) 360px, (min-width: 768px) 32vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="border-t-2 border-brand px-3 py-3 text-sm font-semibold uppercase leading-tight tracking-wide text-white">
                  {product.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        <h3 className="mt-16 max-w-2xl font-display text-3xl font-bold uppercase italic leading-none text-balance text-ink sm:text-4xl">
          Por que fazer um banco mais confortável
        </h3>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-4">
          {benefits.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-lg border-t-4 border-brand bg-white p-6">
              <Icon aria-hidden="true" className="size-9 text-brand-strong" />
              <h4 className="mt-4 font-display text-2xl font-bold uppercase italic leading-none text-ink">
                {title}
              </h4>
              <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center">
          <WhatsAppButton location="products" className="w-full sm:w-auto">
            Consultar disponibilidade para minha moto
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}
