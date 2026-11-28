import { WhatsAppIcon } from "@/components/ui/icons";
import { site } from "@/config/site";

export function FloatingWhatsApp() {
  return (
    <aside aria-label="Atalho para o WhatsApp">
      <a
        href={site.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        data-track="whatsapp"
        data-track-location="floating"
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/40 ring-2 ring-white/80 transition-transform hover:scale-105"
      >
        <WhatsAppIcon className="size-7" />
        <span className="sr-only">Solicitar orçamento pelo WhatsApp</span>
      </a>
    </aside>
  );
}
