/**
 * Carrosséis:
 * - avançam sozinhos enquanto estão visíveis e voltam ao início no fim;
 * - aceitam arrastar com o dedo ou com o mouse;
 * - param com vídeo tocando, mouse em cima, foco pelo teclado e por alguns
 *   segundos depois de qualquer interação;
 * - não avançam sozinhos com "movimento reduzido".
 */
const script = `
(function () {
  var INTERVAL = 3500;
  var WAIT_AFTER_TOUCH = 6000;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector("[data-carousel-track]");
    var visible = false;
    var hovering = false;
    var lastTouch = 0;

    function move(direction) {
      var item = track.firstElementChild;
      if (!item) return;
      var step = item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      var max = track.scrollWidth - track.clientWidth;
      var target = track.scrollLeft + direction * step;
      if (direction > 0 && track.scrollLeft >= max - 4) target = 0;
      if (direction < 0 && track.scrollLeft <= 4) target = max;
      track.scrollTo({ left: target, behavior: reduced ? "auto" : "smooth" });
    }

    function touched() { lastTouch = Date.now(); }

    root.querySelector("[data-carousel-prev]").addEventListener("click", function () { touched(); move(-1); });
    root.querySelector("[data-carousel-next]").addEventListener("click", function () { touched(); move(1); });

    root.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hovering = true; });
    root.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hovering = false; });
    ["pointerdown", "touchstart", "touchmove", "wheel", "keydown"].forEach(function (name) {
      track.addEventListener(name, touched, { passive: true });
    });

    // arrastar com o mouse (no toque a rolagem já é nativa)
    var startX = 0, startLeft = 0, dragging = false, moved = false;
    track.addEventListener("pointerdown", function (e) {
      moved = false;
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      var video = e.target.closest("video");
      // a faixa de baixo do vídeo é dos controles (barra de tempo e volume)
      if (video && e.clientY > video.getBoundingClientRect().bottom - 70) return;
      dragging = true;
      startX = e.clientX;
      startLeft = track.scrollLeft;
    });
    window.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      var distance = e.clientX - startX;
      if (!moved && Math.abs(distance) < 6) return;
      moved = true;
      track.style.scrollSnapType = "none";
      track.style.cursor = "grabbing";
      track.scrollLeft = startLeft - distance;
      touched();
    });
    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false;
      track.style.scrollSnapType = "";
      track.style.cursor = "";
    });
    track.addEventListener("dragstart", function (e) { e.preventDefault(); });
    // arrastar não pode dar play no vídeo
    track.addEventListener("click", function (e) {
      if (!moved) return;
      moved = false;
      e.preventDefault();
      e.stopPropagation();
    }, true);

    if (!("IntersectionObserver" in window)) return;

    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
    }, { threshold: 0.3 }).observe(track);

    // vídeo que saiu do carrossel para de tocar
    var offscreen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting || document.fullscreenElement || video.webkitDisplayingFullscreen) return;
        if (!video.paused) video.pause();
      });
    }, { threshold: 0.25 });
    track.querySelectorAll("video").forEach(function (video) { offscreen.observe(video); });

    setInterval(function () {
      if (reduced || hovering || dragging || !visible || document.hidden || document.fullscreenElement) return;
      if (Date.now() - lastTouch < WAIT_AFTER_TOUCH) return;
      var focused = document.activeElement;
      if (focused && root.contains(focused) && focused.matches(":focus-visible")) return;
      var playing = Array.prototype.some.call(track.querySelectorAll("video"), function (v) { return !v.paused; });
      if (playing) return;
      move(1);
    }, INTERVAL);
  });
})();
`;

/** Deve ficar depois dos carrosséis no HTML. */
export function CarouselScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
