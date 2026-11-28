import { site } from "@/config/site";
import { WhatsAppIcon } from "./icons";

type Props = {
  /** Posição do botão na página; vai junto no evento de conversão. */
  location: string;
  children: React.ReactNode;
  className?: string;
};

export function WhatsAppButton({ location, children, className = "" }: Props) {
  return (
    <a
      href={site.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp"
      data-track-location={location}
      className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-md bg-brand px-6 py-3 text-center text-base font-semibold leading-tight text-white transition-colors hover:bg-brand-strong ${className}`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span>{children}</span>
    </a>
  );
}
