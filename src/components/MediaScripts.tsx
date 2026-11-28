/**
 * Comportamento dos vídeos, sem componente React no navegador:
 * - capas dos depoimentos só baixam quando se aproximam da tela;
 * - o vídeo institucional começa sem som no primeiro toque, rolagem ou
 *   movimento do mouse, quando está visível, para não pesar no carregamento
 *   (não inicia com "movimento reduzido" ou economia de dados);
 * - ao dar play em um vídeo com som, os outros pausam.
 */
const script = `
(function () {
  var lazy = document.querySelectorAll("video[data-poster]");
  function load(video) { video.poster = video.getAttribute("data-poster"); }
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.querySelectorAll("video[data-poster]").forEach(load);
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "400px" });
    document.querySelectorAll("[data-carousel]").forEach(function (box) { observer.observe(box); });
  } else {
    lazy.forEach(load);
  }

  document.addEventListener("play", function (event) {
    if (event.target.muted) return;
    document.querySelectorAll("video").forEach(function (video) {
      if (video !== event.target && !video.muted) video.pause();
    });
  }, true);

  var intro = document.querySelector("video[data-autoplay]");
  if (!intro || !("IntersectionObserver" in window)) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (navigator.connection && navigator.connection.saveData) return;

  var events = ["pointermove", "pointerdown", "touchstart", "scroll", "keydown"];
  var touched = false;
  intro.addEventListener("play", function () { touched = true; }, { once: true });

  function start() {
    events.forEach(function (name) { window.removeEventListener(name, start); });
    var visible = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      visible.disconnect();
      if (touched) return;
      intro.muted = true;
      var playing = intro.play();
      if (playing) playing.catch(function () {});
    }, { threshold: 0.4 });
    visible.observe(intro);
  }
  events.forEach(function (name) { window.addEventListener(name, start, { passive: true }); });
})();
`;

/** Deve ficar depois dos vídeos no HTML. */
export function MediaScripts() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
