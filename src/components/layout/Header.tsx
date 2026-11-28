import Image from "next/image";

import logo from "@/assets/brand/logo.png";
import { WhatsAppIcon } from "@/components/ui/icons";
import { navigation, site } from "@/config/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-1.5 px-3 min-[390px]:gap-2 min-[390px]:px-4 sm:h-20 sm:px-6">
        <a href="#inicio" className="shrink-0">
          <Image
            src={logo}
            alt={`${site.name} – início`}
            sizes="(min-width: 640px) 180px, 104px"
            loading="eager"
            className="h-auto w-[92px] min-[390px]:w-[104px] sm:w-[180px]"
          />
        </a>

        <nav aria-label="Principal" className="max-[359px]:hidden">
          <ul className="flex items-center sm:gap-4">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center px-1.5 text-xs font-semibold uppercase min-[390px]:px-2 min-[390px]:text-[13px] min-[390px]:tracking-wide text-silver transition-colors hover:text-white sm:text-sm"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={site.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp"
          data-track-location="header"
          className="inline-flex h-11 w-10 shrink-0 min-[390px]:w-11 items-center justify-center gap-2 rounded-md bg-brand font-semibold text-white transition-colors hover:bg-brand-strong lg:w-auto lg:px-5"
        >
          <WhatsAppIcon className="size-5" />
          <span className="sr-only lg:not-sr-only">Orçamento no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}
