import { useEffect } from "react";

// The paper covers the current page before the document scroll position changes.
function paintFold(progress: number, direction: number) {
  const opening = progress > .5;
  const phase = opening ? (progress - .5) * 2 : progress * 2;
  const bend = Math.sin(phase * Math.PI);
  const x = 100 - 100 * phase;
  const points = Array.from({ length: 13 }, (_, i) => {
    const y = i / 12;
    const edge = Math.min(100, Math.max(0, x + bend * (8 - 19 * y)));
    return [edge, y * 100];
  });
  const side = opening ? 0 : 100;
  const crease = points.map(([left, y]) => [left + (opening ? -1 : 1) * bend * 12, y]);
  function coordinates(values: number[][]) {
    return values.map(([x, y]) => (direction > 0 ? x : 100 - x) + "," + y).join(" ");
  }
  return {
    cover: coordinates([[side, 0], ...points, [side, 100]]),
    crease: coordinates([...points, ...crease.reverse()]),
    edge: coordinates(points),
    edgeOpacity: bend,
  };
}

export function usePageTurns() {
  useEffect(() => {
    const pages = Array.from(document.querySelectorAll<HTMLElement>(
      ".hero, .home-overview > section, .footer-page"
    ));
    const header = document.querySelector<HTMLElement>(".site-header");
    const fold = document.querySelector<SVGSVGElement>("#page-fold");
    if (!header || !fold || !pages.length) return;
    const cover = fold.querySelector("#page-cover");
    const paper = fold.querySelector("#page-back");
    const edge = fold.querySelector("#page-edge");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const root = document.documentElement;
    const syncViewport = () => {
      const navHeight = Math.ceil(header.getBoundingClientRect().height);
      root.style.setProperty("--nav-height", navHeight + "px");
      root.style.setProperty("--scene-height", Math.max(0, window.innerHeight - navHeight) + "px");
    };
    const headerSize = new ResizeObserver(syncViewport);
    headerSize.observe(header);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    window.visualViewport?.addEventListener("resize", syncViewport);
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

      const target = next.getBoundingClientRect();
      const fitsViewport = target.height <= innerHeight - top + 1;
      const delta = returningHome ? -scrollY
        : direction > 0 || fitsViewport ? target.top - top
        : target.bottom - innerHeight;
      if (Math.abs(delta) < 1) return false;
      const start = scrollY;
      let arrived = false;
      function showDestination(show: boolean) {
        if (show === arrived) return;
        arrived = show;
        window.scrollTo({ top: show ? start + delta : start, behavior: "instant" });
      }

      activeDirection = direction;
      fold.style.top = top + "px";
      fold.style.height = innerHeight - top + "px";
      fold.style.clipPath = "inset(0px)";
      fold.style.display = "block";

      let started = performance.now();
      let progress = 0;
      let from = progress;
      let to = 1;
      redirect = nextDirection => {
        activeDirection = nextDirection;
        from = progress;
        to = nextDirection === direction ? 1 : 0;
        started = performance.now();
      };

      let frame = 0;
      finish = (complete = false) => {
        cancelAnimationFrame(frame);
        if (complete) showDestination(activeDirection === direction);
        fold.style.display = "none";
        fold.style.removeProperty("clip-path");
        finish = undefined;
        redirect = undefined;
      };

      const tick = (now: number) => {
        const duration = Math.max(90, Math.abs(to - from) * 560);
        const t = Math.min(1, Math.max(0, (now - started) / duration));
        const eased = t * t * (3 - 2 * t);
        progress = from + (to - from) * eased;
        const showNext = progress === .5 ? to === 1 : progress > .5;
        const switching = showNext !== arrived;
        // Hold one fully covered frame when scrolling to the other section.
        const drawing = paintFold(switching ? .5 : progress, direction);
        cover?.setAttribute("points", drawing.cover);
        paper?.setAttribute("points", drawing.crease);
        edge?.setAttribute("points", drawing.edge);
        edge?.setAttribute("opacity", String(drawing.edgeOpacity));
        showDestination(showNext);
        if (t < 1 || switching) frame = requestAnimationFrame(tick);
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

    function settleScroll() {
      if (!motion.matches || !header || finish || touch ||
          document.querySelector('dialog[open], .site-nav[data-open="true"]')) return;
      const top = header.getBoundingClientRect().bottom;
      let closest: { page: HTMLElement; rect: DOMRect; visible: number } | undefined;
      for (const page of pages) {
        const rect = page.getBoundingClientRect();
        const visible = Math.min(innerHeight, rect.bottom) - Math.max(top, rect.top);
        if (visible > (closest?.visible ?? 0)) closest = { page, rect, visible };
      }
      if (!closest) return;

      const { page, rect } = closest;
      const firstOffset = rect.top - top;
      const lastOffset = Math.max(firstOffset, rect.bottom - innerHeight);
      const offset = page === pages[0] && firstOffset > 0
        ? -scrollY
        : Math.min(Math.max(0, firstOffset), lastOffset);
      if (Math.abs(offset) > 2) window.scrollBy({ top: offset, behavior: "instant" });
    }

    motion.addEventListener("change", stopMotion);
    window.addEventListener("scrollend", settleScroll);
    window.addEventListener("touchstart", startTouch, { passive: true });
    window.addEventListener("touchmove", moveTouch, { passive: false });
    window.addEventListener("touchend", endTouch);
    window.addEventListener("touchcancel", cancelGesture);
    window.addEventListener("blur", cancelGesture);
    window.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    return () => {
      headerSize.disconnect();
      window.removeEventListener("resize", syncViewport);
      window.visualViewport?.removeEventListener("resize", syncViewport);
      root.style.removeProperty("--nav-height");
      root.style.removeProperty("--scene-height");
      motion.removeEventListener("change", stopMotion);
      window.removeEventListener("scrollend", settleScroll);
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
