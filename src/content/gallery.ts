/**
 * Fotos, vídeos e depoimentos reais fornecidos pela Confort Bancos.
 * Depoimentos: transcritos das mensagens originais, sem reescrita.
 */
import type { StaticImageData } from "next/image";

import bancoGarupa from "@/assets/products/banco-garupa.jpg";
import customMatelasse from "@/assets/products/custom-matelasse.jpg";
import detalheCostura from "@/assets/products/detalhe-costura.jpg";
import matelasseClassic from "@/assets/products/matelasse-classic-650.jpg";
import yamahaCrosser from "@/assets/products/yamaha-crosser.jpg";
import yamahaMt07 from "@/assets/products/yamaha-mt-07.jpg";

import casalClientes from "@/assets/clients/casal-clientes.jpg";
import cbTwister from "@/assets/clients/cb-twister.jpg";
import clienteNc from "@/assets/clients/cliente-nc.jpg";
import denver from "@/assets/clients/denver-2026.jpg";
import entregaCb500 from "@/assets/clients/entrega-cb-500.jpg";
import entregaNc from "@/assets/clients/entrega-nc.jpg";
import himalayan from "@/assets/clients/himalayan.jpg";
import hondaCb500x from "@/assets/clients/honda-cb-500x.jpg";
import mt03 from "@/assets/clients/mt-03.jpg";
import retornoCliente from "@/assets/clients/retorno-cliente.jpg";
import royalEnfield from "@/assets/clients/royal-enfield.jpg";
import sahara300 from "@/assets/clients/sahara-300.jpg";

export type Photo = {
  image: StaticImageData;
  alt: string;
};

export type ProductPhoto = Photo & { caption: string };

export const products: ProductPhoto[] = [
  {
    image: matelasseClassic,
    alt: "Capa Confort preta com costura matelassê para piloto e garupa em Royal Enfield Classic 650",
    caption: "Matelassê · Classic 650",
  },
  {
    image: yamahaCrosser,
    alt: "Capa Confort preta instalada em moto Yamaha Crosser vermelha, vista lateral",
    caption: "Yamaha Crosser",
  },
  {
    image: yamahaMt07,
    alt: "Capa Confort preta para piloto e garupa em Yamaha MT-07",
    caption: "Yamaha MT-07",
  },
  {
    image: detalheCostura,
    alt: "Detalhe da costura em formato hexagonal em uma capa Confort preta",
    caption: "Detalhe da costura",
  },
  {
    image: customMatelasse,
    alt: "Moto custom preta com capa Confort matelassê no banco do piloto e da garupa",
    caption: "Linha custom",
  },
  {
    image: bancoGarupa,
    alt: "Mão pressionando o banco da garupa revestido com capa Confort preta",
    caption: "Banco da garupa",
  },
];

export const clientPhotos: Photo[] = [
  { image: sahara300, alt: "Cliente na entrega da capa Confort para Honda Sahara 300" },
  { image: mt03, alt: "Cliente na entrega da capa Confort para Yamaha MT-03" },
  { image: cbTwister, alt: "Cliente na entrega da capa Confort para Honda CB Twister" },
  { image: himalayan, alt: "Cliente com Royal Enfield Himalayan após o serviço concluído" },
  { image: hondaCb500x, alt: "Cliente ao lado de moto Honda vermelha em uma entrega" },
  { image: denver, alt: "Cliente com moto Denver 2026 e capa Confort matelassê" },
  { image: clienteNc, alt: "Cliente satisfeito com sua Honda NC vermelha na oficina" },
  { image: royalEnfield, alt: "Cliente na entrega de uma Royal Enfield preta" },
  { image: casalClientes, alt: "Casal de clientes na oficina da Confort Bancos" },
  { image: entregaNc, alt: "Cliente na oficina ao lado de sua moto após a entrega" },
  { image: entregaCb500, alt: "Entrega de moto trail vermelha em frente à Confort Bancos" },
  { image: retornoCliente, alt: "Retorno de um cliente à oficina com sua moto de viagem" },
];

export const testimonials = [
  {
    quote:
      "Andamos hoje de manhã. É outro nível, viu?! Uma coisa que incomodava bastante era sempre que freava, ela escorregava pra frente e batia com o capacete. Agora o problema foi resolvido, além do conforto",
    author: "Vagner",
    source: "Mensagem no WhatsApp",
  },
  {
    quote:
      "Já fui pra São José e de São José vim pra Garanhuns e é outra coisa. Nem a coluna dói",
    author: "Morgana",
    source: "Mensagem no WhatsApp",
  },
  {
    quote:
      "Um ótimo investimento realizado e com um trabalho de qualidade da confort bancos",
    author: "Renato Pereira",
    source: "Comentário no Instagram",
  },
  {
    quote: "Parabéns pelo seu trabalho estou muito satisfeito irmão",
    author: "Edvaldo",
    source: "Mensagem no Instagram",
  },
] as const;

/** Arquivos em public/videos: <slug>.mp4 e <slug>.jpg (capa). A ordem é a da página. */
export const videoTestimonials = [
  { slug: "motocasal", title: "MotoCasal · Caruaru" },
  { slug: "royal-enfield", title: "Royal Enfield Meteor" },
  { slug: "honda-nc", title: "Honda NC" },
  { slug: "honda-nc-vermelha", title: "Honda NC vermelha" },
  { slug: "feedback-oficina", title: "Feedback na oficina" },
  { slug: "yamaha-crosser", title: "Yamaha Crosser" },
  { slug: "yamaha-mt-07", title: "Yamaha MT-07" },
  { slug: "yamaha-mt-03", title: "Yamaha MT-03" },
  { slug: "honda-nc-750x", title: "Honda NC 750X" },
  { slug: "honda-500x", title: "Honda 500X" },
  { slug: "harley-davidson", title: "Harley-Davidson" },
  { slug: "banco-garupa", title: "Piloto e garupa" },
  { slug: "banco-viagem", title: "Banco para viagem" },
] as const;
