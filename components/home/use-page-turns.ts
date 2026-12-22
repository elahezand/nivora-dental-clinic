import { useEffect } from "react";

// A shared curve keeps the page mask, paper backing and cast shadow aligned.
function foldGeometry(progress: number) {
  const bend = Math.sin(progress * Math.PI);
  const x = 100 - 100 * progress;
  const edge = (y: number) => Math.min(100, Math.max(0, x + bend * (10 - 17 * y - 6 * y * y)));
  const width = (y: number) => bend * (3 + 13 * y + 6 * Math.sin(Math.PI * y));
  const points = Array.from({ length: 13 }, (_, i) => i / 12);
  const front = points.map(y => [edge(y), y * 100]);
  const back = points.map(y => [edge(y) - width(y), y * 100]);
  const clipPath = "polygon(0 0," + front.map(([a,b]) => a + "% " + b + "%").join(",") + ",0 100%)";
  const seam = front.join(" ");
  const shade = points.map(y => [edge(y) + bend * (4 + 8 * y), y * 100]);
  return {
    clipPath,
    shadow: seam + " " + shade.reverse().join(" "),
    paper: seam + " " + back.reverse().join(" "),
    seam,
    opacity: String(Math.min(1, bend * 6)),
  };
}

// Only compute frames that are actually shown, then reuse them on later turns.
const folds = new Map<number, ReturnType<typeof foldGeometry>>();

export function usePageTurns() {
  useEffect(() => {
    const pages = Array.from(document.querySelectorAll<HTMLElement>(
      ".hero, .home-overview > section, .footer-page"
    ));
    const header = document.querySelector<HTMLElement>(".site-header");
    const fold = document.querySelector<SVGSVGElement>("#page-fold");
    if (!header || !fold || !pages.length) return;
    const shadow = fold.querySelector("#page-shadow");
    const paper = fold.querySelector("#page-back");
    const edge = fold.querySelector("#page-edge");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let finish: ((complete?: boolean) => void) | undefined;
    let redirect: ((direction: number) => void) | undefined;
    let activeDirection = 0;
    let wheelTimer: number | undefined;
    let wheelDistance = 0;

    function turn(direction: number, preview = false) {
      if (!motion.matches || !header || !fold || document.querySelector('dialog[open], .site-nav[data-open="true"]')) return false;
      if (finish) {
        if (preview) return true;
        if (activeDirection !== direction) {
          redirect?.(direction);
          return true;
        }
        // A second deliberate gesture should advance without waiting for the first.
        finish(true);
      }
      const top = header.getBoundingClientRect().bottom;
      // Let tall sections scroll naturally until their edge is visible.
      const middle = (top + innerHeight) / 2;
      const care = pages[1]?.getBoundingClientRect();
      const returningHome = direction < 0 && scrollY > 0 && care &&
        (care.top >= top - 2 || (care.bottom > middle && care.height <= innerHeight - top + 2));
      const current = returningHome ? 1 : pages.findIndex(page => {
        const rect = page.getBoundingClientRect();
        return rect.top <= middle && rect.bottom > middle;
      });
      if (current < 0) return false;
      const bounds = pages[current].getBoundingClientRect();
      const remaining = direction > 0 ? bounds.bottom - innerHeight : top - bounds.top;
      const leavingFooter = direction < 0 && pages[current].classList.contains("footer-page");
      if (!returningHome && !leavingFooter && remaining > 2 && bounds.height > innerHeight - top + 2) {
        if (!preview) window.scrollBy({
          top: direction * Math.min(remaining, (innerHeight - top) * .8),
          behavior: "instant",
        });
        return true;
      }
      const part = pages[current].querySelector<HTMLButtonElement>(
        `button[data-part-step="${direction}"]:enabled`
      );
      if (part) {
        if (!preview) part.click();
        return true;
      }
      const next = pages[current + direction];
      if (!next) return false;
      if (preview) return true;

      const sheet = direction > 0 ? pages[current] : next;
      const target = next.getBoundingClientRect();
      const delta = returningHome ? -scrollY : direction > 0 ? target.top - top : target.bottom - innerHeight;
      if (Math.abs(delta) < 1) return false;
      const oldPage = pages[current];
      // Contain artwork and shadows within both pages while they share the viewport.
      oldPage.dataset.turningPage = "";
      next.dataset.turningPage = "";
      // A returning page must already be readable as the paper uncovers it.
      if (direction < 0) {
        next.querySelectorAll<HTMLElement>("[data-reveal]").forEach(item => {
          item.style.transition = "none";
          item.dataset.reveal = "shown";
        });
      }
      const start = scrollY;
      // Anchor the destination immediately in both directions.
      window.scrollBy({ top: delta, behavior: "instant" });
      oldPage.style.translate = "0 " + (scrollY - start) + "px";
      activeDirection = direction;
      sheet.style.zIndex = "5";
      const rect = direction > 0 ? bounds : { top: target.top - (scrollY - start), height: target.height };
      fold.style.top = rect.top + "px";
      fold.style.height = rect.height + "px";
      fold.style.clipPath = `inset(${Math.max(0, top - rect.top)}px 0 ${Math.max(0, rect.top + rect.height - innerHeight)}px)`;
      fold.style.display = "block";

      let started = performance.now();
      let progress = direction > 0 ? 0 : .95;
      let from = progress;
      let to = direction > 0 ? 1 : 0;
      redirect = nextDirection => {
        const target = nextDirection > 0 ? 1 : 0;
        if (to === target) return;
        activeDirection = nextDirection;
        from = progress;
        to = target;
        started = performance.now();
      };
      let frame = 0;
      finish = (complete = false) => {
        cancelAnimationFrame(frame);
        if (complete && activeDirection !== direction) {
          window.scrollTo({ top: start, behavior: "instant" });
        }
        oldPage.style.removeProperty("translate");
        sheet.style.removeProperty("translate");
        sheet.style.removeProperty("clip-path");
        sheet.style.removeProperty("z-index");
        delete oldPage.dataset.turningPage;
        delete next.dataset.turningPage;
        if (direction < 0) next.querySelectorAll<HTMLElement>("[data-reveal]").forEach(item => item.style.removeProperty("transition"));
        fold.style.display = "none";
        fold.style.removeProperty("clip-path");
        finish = undefined;
        redirect = undefined;
      };
      const tick = (now: number) => {
        const duration = Math.max(70, Math.abs(to - from) * (to === 0 ? 320 : 650));
        const t = Math.min(1, Math.max(0, (now - started) / duration));
        const eased = to === 0 ? t * (2 - t) : t * t * (3 - 2 * t);
        progress = from + (to - from) * eased;
        const index = Math.round(progress * 120);
        const frameShape = folds.get(index) ?? foldGeometry(index / 120);
        folds.set(index, frameShape);
        sheet.style.clipPath = frameShape.clipPath;
        shadow?.setAttribute("points", frameShape.shadow);
        paper?.setAttribute("points", frameShape.paper);
        edge?.setAttribute("points", frameShape.seam);
        fold.style.opacity = frameShape.opacity;
        if (t < 1) frame = requestAnimationFrame(tick);
        else finish?.(true);
      };
      tick(started);
      return true;
    }

    function wheel(event: WheelEvent) {
      if (!motion.matches || !event.cancelable || event.ctrlKey || event.shiftKey ||
          Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      if (!turn(direction, true)) return;
      event.preventDefault();

      // Trackpads keep sending wheel events long after the fingers stop moving.
      window.clearTimeout(wheelTimer);
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      if (Math.sign(wheelDistance) !== direction) wheelDistance = 0;
      wheelDistance += event.deltaY * unit;
      wheelTimer = window.setTimeout(() => {
        const distance = wheelDistance;
        wheelDistance = 0;
        if (Math.abs(distance) >= 32) turn(Math.sign(distance));
      }, 120);
    }

    let touch: { x: number; y: number; vertical: boolean } | undefined;
    function cancelGesture() {
      window.clearTimeout(wheelTimer);
      wheelDistance = 0;
      touch = undefined;
    }

    function startTouch(event: TouchEvent) {
      cancelGesture();
      if (event.touches.length !== 1 || !motion.matches ||
          document.querySelector('dialog[open], .site-nav[data-open="true"]')) return;
      const point = event.touches[0];
      touch = { x: point.clientX, y: point.clientY, vertical: false };
    }

    function moveTouch(event: TouchEvent) {
      if (!touch || event.touches.length !== 1 || !event.cancelable) return;
      const point = event.touches[0];
      if (!touch.vertical) {
        const dy = touch.y - point.clientY;
        if (Math.abs(touch.x - point.clientX) >= Math.abs(dy) || !turn(Math.sign(dy), true)) {
          touch = undefined;
          return;
        }
        touch.vertical = true;
      }
      event.preventDefault();
    }

    function endTouch(event: TouchEvent) {
      const start = touch;
      touch = undefined;
      if (!start?.vertical || event.touches.length) return;
      const dy = start.y - event.changedTouches[0].clientY;
      if (Math.abs(dy) >= 40) turn(Math.sign(dy));
    }

    function key(event: KeyboardEvent) {
      if (event.target instanceof Element && event.target.closest("input, select, textarea, [contenteditable]")) return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key !== "PageDown" && event.key !== "PageUp") return;
      cancelGesture();
      if (turn(event.key === "PageDown" ? 1 : -1)) event.preventDefault();
    }

    function stopMotion() {
      cancelGesture();
      finish?.();
    }
    motion.addEventListener("change", stopMotion);
    window.addEventListener("touchstart", startTouch, { passive: true });
    window.addEventListener("touchmove", moveTouch, { passive: false });
    window.addEventListener("touchend", endTouch);
    window.addEventListener("touchcancel", cancelGesture);
    window.addEventListener("blur", cancelGesture);
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      motion.removeEventListener("change", stopMotion);
      stopMotion();
      window.removeEventListener("touchend", endTouch);
      window.removeEventListener("touchcancel", cancelGesture);
      window.removeEventListener("blur", cancelGesture);

      window.removeEventListener("touchstart", startTouch);
      window.removeEventListener("touchmove", moveTouch);
      window.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
    };
  }, []);
}
