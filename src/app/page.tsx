import { CarouselScript } from "@/components/CarouselScript";
import { ExitPopup } from "@/components/ExitPopup";
import { MediaScripts } from "@/components/MediaScripts";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Clients } from "@/components/sections/Clients";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Products } from "@/components/sections/Products";
import { getStructuredData } from "@/lib/structured-data";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-ink"
      >
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero />
        <Products />
        <Clients />
        <Location />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <ExitPopup />
      <MediaScripts />
      <CarouselScript />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData()).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
