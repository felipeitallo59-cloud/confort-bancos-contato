/**
 * Dados da empresa em um único lugar.
 * Alterou telefone, endereço ou rede social? Mude apenas aqui.
 */

const whatsappNumber = "5581997429243";
const whatsappMessage =
  "Olá! Vim pelo site da Confort Bancos e gostaria de solicitar um orçamento para minha moto.";

const address = {
  street: "Rua Santa Rosa, nº 395",
  district: "Santa Rosa",
  city: "Caruaru",
  state: "PE",
} as const;

const mapsQuery = encodeURIComponent(
  `Rua Santa Rosa, 395, ${address.district}, ${address.city} - ${address.state}`,
);

/** Domínio: variável própria > domínio de produção da Vercel > ambiente local. */
function resolveSiteUrl(): string {
  const custom = process.env.NEXT_PUBLIC_SITE_URL;
  if (custom) return custom.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;

  return "http://localhost:3000";
}

export const site = {
  name: "Confort Bancos",
  slogan: "Nosso objetivo é o seu conforto",
  delivery: "Entrega para todo o Nordeste",
  url: resolveSiteUrl(),
  title: "Capa Confort para Moto | Caruaru e Nordeste",
  description:
    "Capas Confort para todos os modelos de moto, fabricadas em Caruaru – PE, com entrega para todo o Nordeste. Peça seu orçamento pelo WhatsApp.",
  address,
  phone: {
    display: "(81) 99742-9243",
    e164: "+5581997429243",
  },
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
  social: {
    instagram: "https://www.instagram.com/confortbancos/",
    facebook: "https://www.facebook.com/Confortbancos",
  },
  maps: {
    embed: `https://maps.google.com/maps?q=${mapsQuery}&z=17&hl=pt-BR&output=embed`,
    directions: `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`,
    search: `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`,
  },
} as const;

export const navigation = [
  { href: "#servicos", label: "Serviços" },
  { href: "#clientes", label: "Clientes" },
  { href: "#localizacao", label: "Local" },
] as const;
