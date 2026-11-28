/**
 * Carrosséis:
 * - rolam de forma contínua e sem fim enquanto estão visíveis;
 * - aceitam arrastar com o dedo ou com o mouse, e as setas;
 * - param com vídeo tocando, mouse em cima, foco pelo teclado e por alguns
 *   segundos depois de qualquer interação;
 * - não rolam sozinhos com "movimento reduzido".
 */
const script = `
(function () {
  var SPEED = 40; // pixels por segundo
  var WAIT_AFTER_TOUCH = 3000;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var track = root.querySelector("[data-carousel-track]");
    var visible = false;
    var hovering = false;
    var dragging = false;
    var lastTouch = 0;
    var frame = 0;
    var previous = 0;
    var position = 0;
    var written = -1;

    // largura de uma volta completa (início da lista até o início da cópia)
    function lap() {
      var copy = track.querySelector("[data-copy]");
      return copy ? copy.offsetLeft - track.firstElementChild.offsetLeft : 0;
    }
    function wrap(value) {
      var size = lap();
      return size ? ((value % size) + size) % size : value;
    }

    function touched() { lastTouch = Date.now(); }

    function move(direction) {
      var item = track.firstElementChild;
      var step = item.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0);
      var size = lap();
      // salta para o trecho idêntico antes de passar das pontas
      if (direction < 0 && track.scrollLeft < step) track.scrollLeft += size;
      if (direction > 0 && track.scrollLeft >= size) track.scrollLeft -= size;
      track.scrollBy({ left: direction * step, behavior: reduced ? "auto" : "smooth" });
    }

    root.querySelector("[data-carousel-prev]").addEventListener("click", function () { touched(); move(-1); });
    root.querySelector("[data-carousel-next]").addEventListener("click", function () { touched(); move(1); });

    root.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") hovering = true; });
    root.addEventListener("pointerleave", function (e) { if (e.pointerType === "mouse") hovering = false; });
    ["pointerdown", "touchstart", "touchmove", "touchend", "wheel", "keydown"].forEach(function (name) {
      track.addEventListener(name, touched, { passive: true });
    });

    // arrastar com o mouse (no toque a rolagem já é nativa)
    var startX = 0, startLeft = 0, moved = false;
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
      track.style.cursor = "grabbing";
      track.scrollLeft = wrap(startLeft - distance);
      touched();
    });
    window.addEventListener("pointerup", function () {
      if (!dragging) return;
      dragging = false;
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

    function blocked() {
      if (hovering || dragging || document.fullscreenElement) return true;
      if (Date.now() - lastTouch < WAIT_AFTER_TOUCH) return true;
      var focused = document.activeElement;
      if (focused && root.contains(focused) && focused.matches(":focus-visible")) return true;
      return Array.prototype.some.call(track.querySelectorAll("video"), function (v) { return !v.paused; });
    }

    function tick(now) {
      var elapsed = Math.min(now - previous, 50) / 1000;
      previous = now;
      if (blocked()) {
        written = -1;
      } else {
        // retoma de onde a pessoa deixou
        if (written < 0 || Math.abs(track.scrollLeft - written) > 2) position = track.scrollLeft;
        position = wrap(position + SPEED * elapsed);
        track.scrollLeft = position;
        written = track.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) return;

    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (reduced) return;
      if (visible && !frame) {
        previous = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!visible && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
        written = -1;
      }
    }, { threshold: 0.2 }).observe(track);

    // vídeo que saiu do carrossel para de tocar
    var offscreen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var video = entry.target;
        if (entry.isIntersecting || document.fullscreenElement || video.webkitDisplayingFullscreen) return;
        if (!video.paused) video.pause();
      });
    }, { threshold: 0.25 });
    track.querySelectorAll("video").forEach(function (video) { offscreen.observe(video); });
  });
})();
`;

/** Deve ficar depois dos carrosséis no HTML. */
export function CarouselScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
