import { X } from "lucide-react";

import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

/**
 * Convite exibido uma vez por visita quando a pessoa está saindo.
 * Computador: o mouse sai pelo topo da janela.
 * Celular (não há como detectar o fechamento): subida rápida depois de
 * navegar bastante, ou ao voltar para a aba.
 * Não aparece para quem já clicou no WhatsApp.
 */
const script = `
(function () {
  var dialog = document.getElementById("exit-popup");
  if (!dialog || !dialog.showModal) return;

  var KEY = "cb-exit-popup";
  var MIN_TIME = 8000;
  var start = Date.now();
  var done = false;
  var ignoreScrollUntil = 0;

  try { done = sessionStorage.getItem(KEY) === "1"; } catch (e) {}

  function markDone() {
    done = true;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
  }

  function show(trigger) {
    if (done || dialog.open || Date.now() - start < MIN_TIME) return;
    var watching = Array.prototype.some.call(document.querySelectorAll("video"), function (video) {
      return !video.paused && !video.muted;
    });
    if (watching) return;
    markDone();
    dialog.showModal();
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: "exit_popup_view", trigger: trigger });
  }

  document.addEventListener("click", function (event) {
    var target = event.target;
    if (target === dialog || target.closest("[data-close-popup]")) dialog.close();
    if (target.closest('[data-track="whatsapp"]')) {
      markDone();
      if (dialog.open) setTimeout(function () { dialog.close(); }, 0);
    }
    if (target.closest('a[href^="#"]')) ignoreScrollUntil = Date.now() + 1500;
  }, true);

  document.documentElement.addEventListener("mouseleave", function (event) {
    if (event.clientY <= 0) show("mouse_top");
  });

  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") show("tab_return");
  });

  if (matchMedia("(pointer: coarse)").matches) {
    var lastY = window.scrollY;
    var lastTime = Date.now();
    var travelled = 0;
    var deep = false;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      var now = Date.now();
      var up = lastY - y;
      travelled = up > 0 && now - lastTime < 150 ? travelled + up : 0;
      lastY = y;
      lastTime = now;
      if (y > window.innerHeight * 2) deep = true;
      if (deep && now > ignoreScrollUntil && travelled > window.innerHeight * 0.9) show("scroll_up");
    }, { passive: true });
  }
})();
`;

export function ExitPopup() {
  return (
    <>
      <dialog
        id="exit-popup"
        aria-labelledby="exit-popup-titulo"
        className="m-auto w-[min(92vw,26rem)] rounded-lg border-2 border-brand bg-panel p-0 text-white backdrop:bg-black/75"
      >
        <div className="relative p-6 pt-12 text-center sm:p-8 sm:pt-12">
          <button
            type="button"
            data-close-popup
            className="absolute right-2 top-2 flex size-11 items-center justify-center rounded-md text-silver hover:text-white"
          >
            <X aria-hidden="true" className="size-6" />
            <span className="sr-only">Fechar</span>
          </button>
          <h2
            id="exit-popup-titulo"
            className="font-display text-4xl font-bold uppercase italic leading-[0.95] text-balance"
          >
            Antes de sair, faça seu orçamento
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-silver">
            Fale com a Confort Bancos no WhatsApp e receba um orçamento personalizado para a sua moto.
          </p>
          <WhatsAppButton location="exit_popup" className="mt-6 w-full">
            Quero meu orçamento personalizado
          </WhatsAppButton>
          <button
            type="button"
            data-close-popup
            className="mt-2 min-h-11 px-4 text-sm font-semibold text-silver underline underline-offset-4 hover:text-white"
          >
            Agora não
          </button>
        </div>
      </dialog>
      <script dangerouslySetInnerHTML={{ __html: script }} />
    </>
  );
}
