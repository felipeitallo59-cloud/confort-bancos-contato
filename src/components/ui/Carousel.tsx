import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  /** Descrição lida por leitores de tela. */
  label: string;
  /** <li> com largura definida e `shrink-0`; a lista vem repetida, com `data-copy` na cópia. */
  children: React.ReactNode;
};

const arrowClass =
  "absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-brand/60 text-white shadow-md shadow-black/40 transition-colors hover:bg-brand";

/**
 * Carrossel com rolagem nativa. O comportamento (avanço automático, arrastar,
 * parar) está em CarouselScript, incluído uma única vez na página.
 */
export function Carousel({ label, children }: Props) {
  return (
    <div data-carousel className="relative mt-6">
      <ul
        data-carousel-track
        tabIndex={0}
        aria-label={label}
        className="flex cursor-grab gap-3 overflow-x-auto [scrollbar-width:none] md:gap-4 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
      <button type="button" data-carousel-prev className={`left-2 ${arrowClass}`}>
        <ChevronLeft aria-hidden="true" className="size-6" />
        <span className="sr-only">Anterior</span>
      </button>
      <button type="button" data-carousel-next className={`right-2 ${arrowClass}`}>
        <ChevronRight aria-hidden="true" className="size-6" />
        <span className="sr-only">Próximo</span>
      </button>
    </div>
  );
}
