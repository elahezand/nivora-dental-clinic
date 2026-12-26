import { useEffect } from "react";

function paintFold(progress: number, direction: number) {
  const bend = Math.sin(progress * Math.PI);
  const points = Array.from({ length: 13 }, (_, i) => {
    const y = i / 12;
    const edge = Math.min(100, Math.max(0, 100 * (1 - progress) + bend * (9 - 22 * y ** 1.4)));
    return [edge, y * 100];
  });
  const crease = points.map(([x, y]) => [x + bend * (2 + y * .055), y]);
  const shadow = points.map(([x, y]) => [x + bend * (5 + y * .09), y]);
  const orient = ([x, y]: number[]) => [direction > 0 ? x : 100 - x, y];
  return {
    page: [[0, 0], ...points, [0, 100]].map(orient),
    crease: [...points, ...crease.slice().reverse()].map(orient).join(" "),
    shadow: [...crease, ...shadow.reverse()].map(orient).join(" "),
    edge: points.map(orient).join(" "),
    bend,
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
    const paper = fold.querySelector("#page-back");
    const shadow = fold.querySelector("#page-shadow");
    const shade = fold.querySelector("#paper-shadow");
    const edge = fold.querySelector("#page-edge");
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const compactViewport = window.matchMedia("(max-width: 767px)");
    const coarsePointer = window.matchMedia("(pointer: coarse)");
    const root = document.documentElement;
    const syncViewport = () => {
      const navHeight = Math.ceil(header.getBoundingClientRect().height);
      const viewportH = Math.round(window.visualViewport?.height ?? window.innerHeight);
      root.style.setProperty("--nav-height", navHeight + "px");
      root.style.setProperty("--scene-height", Math.max(0, viewportH - navHeight) + "px");
    };
    const headerSize = new ResizeObserver(syncViewport);
    headerSize.observe(header);
    syncViewport();
    window.addEventListener("resize", syncViewport);
    window.visualViewport?.addEventListener("resize", syncViewport);
    let finish: ((complete?: boolean) => void) | undefined;
    let redirect: ((direction: number) => void) | undefined;
    let drag: ((distance: number) => void) | undefined;
    let release: ((commit: boolean) => void) | undefined;
    let activeDirection = 0;
    let wheelTimer: number | undefined;
    let wheelDistance = 0;
    let wheelTurned = false;
    let nativeTouchScroll = false;
    let settleFrame = 0;

    function turn(direction: number, mode: "preview" | "drag" | "animate" = "animate", nativeInterior = false) {
      const mobilePage = root.hasAttribute("data-mobile-pages");
      if ((!mobilePage && !motion.matches) || !header || !fold ||
          document.querySelector('dialog[open], .site-nav[data-open="true"]')) return false;
      if (finish) {
        if (mode === "preview") return true;
        if (activeDirection !== direction) {
          redirect?.(direction);
          return true;
        }
        // Complete the active turn immediately on a second same-direction gesture so mobile never freezes.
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
      const currentPage = pages[current];
      const part = !mobilePage && !coarsePointer.matches
        ? currentPage.querySelector<HTMLButtonElement>(`button[data-part-step="${direction}"]:enabled`)
        : null;
      if (part) {
        if (mode === "drag") {
          release = commit => {
            release = undefined;
            if (commit) part.click();
          };
        } else if (mode === "animate") {
          part.click();
        }
        return true;
      }
      const innerRemaining = direction > 0
        ? currentPage.scrollHeight - currentPage.clientHeight - currentPage.scrollTop
        : currentPage.scrollTop;
      const continued = mobilePage && innerRemaining > 2 && currentPage !== pages[0];
      const remaining = direction > 0 ? bounds.bottom - innerHeight : top - bounds.top;
      const leavingFooter = direction < 0 && !nativeInterior && pages[current].classList.contains("footer-page");
      if (!mobilePage && !returningHome && !leavingFooter && remaining > 2 && bounds.height > innerHeight - top + 2) {
        if (nativeInterior) return false;
        if (mode !== "preview") window.scrollBy({
          top: direction * Math.min(remaining, (innerHeight - top) * .8),
          behavior: "smooth",
        });
        return true;
      }
      const next = continued ? currentPage : pages[current + direction];
      if (!next) return false;
      if (mode === "preview") return true;

      const target = next.getBoundingClientRect();
      const fitsViewport = target.height <= innerHeight - top + 1;
      const delta = continued ? direction * Math.min(innerRemaining, currentPage.clientHeight * .88)
        : returningHome ? -scrollY
        : mobilePage || direction > 0 || fitsViewport ? target.top - top
        : target.bottom - innerHeight;
      if (Math.abs(delta) < 1) return false;
      const start = scrollY;
      const startInside = currentPage.scrollTop;
      function positionPage(commit: boolean) {
        if (continued) currentPage.scrollTop = startInside + (commit ? delta : 0);
        else window.scrollTo({ top: start + (commit ? delta : 0), behavior: "instant" });
      }

      if (!motion.matches) {
        positionPage(true);
        return true;
      }

      // Keep the outgoing content as a still layer while uncovering its continuation.
      const copy = continued ? currentPage.cloneNode(true) as HTMLElement : null;
      if (copy) {
        copy.inert = true;
        copy.setAttribute("aria-hidden", "true");
        copy.removeAttribute("id");
        copy.querySelectorAll("[id]").forEach(el => el.removeAttribute("id"));
        Object.assign(copy.style, {
          position: "fixed", top: `${top}px`, left: `${bounds.left}px`, width: `${bounds.width}px`,
          height: `${innerHeight - top}px`, overflow: "hidden", background: "var(--section-base)",
          pointerEvents: "none", willChange: "clip-path",
        });
        currentPage.after(copy);
        copy.scrollTop = startInside;
      }
      const previous = copy ?? currentPage;
      const styles = {
        clipPath: previous.style.clipPath,
        translate: previous.style.translate,
        zIndex: previous.style.zIndex,
        willChange: previous.style.willChange,
      };
      const viewportHeight = innerHeight - top;
      const previousTop = copy ? top : bounds.top;
      previous.style.zIndex = "10";
      previous.style.willChange = "clip-path, translate";
      if (mobilePage && !continued) next.scrollTop = 0;
      next.querySelectorAll<HTMLElement>("[data-reveal]").forEach(item => {
        item.dataset.reveal = "shown";
      });
      next.setAttribute("data-page-entering", "");
      positionPage(true);
      if (!continued) previous.style.translate = `0 ${scrollY - start}px`;
      activeDirection = direction;
      fold.style.top = top + "px";
      fold.style.height = viewportHeight + "px";
      fold.style.display = "block";
      shade?.setAttribute("x1", direction > 0 ? "0" : "1");
      shade?.setAttribute("x2", direction > 0 ? "1" : "0");

      let progress = 0;
      let frame = 0;
      let dragFrame = 0;
      let requestedProgress = 0;
      function draw(value: number) {
        progress = value;
        const drawing = paintFold(value, direction);
        const outline = drawing.page.map(([x, y]) => `${x}% ${top - previousTop + y / 100 * viewportHeight}px`);
        previous.style.clipPath = `polygon(${outline.join(",")})`;
        paper?.setAttribute("points", drawing.crease);
        paper?.setAttribute("opacity", String(drawing.bend * .48));
        shadow?.setAttribute("points", drawing.shadow);
        shadow?.setAttribute("opacity", String(drawing.bend * .8));
        edge?.setAttribute("points", drawing.edge);
        edge?.setAttribute("opacity", String(drawing.bend * .55));
      }

      finish = (complete = false) => {
        cancelAnimationFrame(frame);
        cancelAnimationFrame(dragFrame);
        if (!complete || activeDirection !== direction) positionPage(false);
        Object.assign(previous.style, styles);
        copy?.remove();
        next.removeAttribute("data-page-entering");
        fold.style.display = "none";
        finish = undefined;
        redirect = undefined;
        drag = undefined;
        release = undefined;
      };

      function animate(commit: boolean) {
        cancelAnimationFrame(frame);
        if (dragFrame) {
          cancelAnimationFrame(dragFrame);
          dragFrame = 0;
          draw(requestedProgress);
        }
        drag = undefined;
        release = undefined;
        activeDirection = commit ? direction : -direction;
        const from = progress;
        const end = commit ? 1 : 0;
        const duration = Math.max(150, Math.abs(end - from) * 510);
        const started = performance.now();
        function tick(now: number) {
          const t = Math.min(1, (now - started) / duration);
          const eased = from === 0 ? t * t * (3 - 2 * t) : 1 - (1 - t) ** 2;
          draw(from + (end - from) * eased);
          if (t < 1) frame = requestAnimationFrame(tick);
          else finish?.(true);
        }
        frame = requestAnimationFrame(tick);
      }

      redirect = nextDirection => animate(nextDirection === direction);
      draw(0);
      if (mode === "drag") {
        drag = distance => {
          requestedProgress = Math.min(.9, Math.max(0, distance - 12) / Math.max(120, viewportHeight * .52));
          if (dragFrame) return;
          dragFrame = requestAnimationFrame(() => {
            dragFrame = 0;
            draw(requestedProgress);
          });
        };
        release = animate;
      } else {
        animate(true);
      }
      return true;
    }

    function wheel(event: WheelEvent) {
      if ((!motion.matches && !root.hasAttribute("data-mobile-pages")) || !event.cancelable || event.ctrlKey || event.shiftKey ||
          Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      const direction = Math.sign(event.deltaY);
      if (Math.sign(wheelDistance) !== direction) {
        wheelDistance = 0;
        wheelTurned = false;
      }
      if (!wheelTurned && !turn(direction, "preview", true)) return;
      event.preventDefault();
      window.clearTimeout(wheelTimer);
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1;
      wheelDistance += event.deltaY * unit;
      if (!wheelTurned && Math.abs(wheelDistance) >= 28) wheelTurned = turn(direction, "animate", true);
      wheelTimer = window.setTimeout(() => {
        wheelDistance = 0;
        wheelTurned = false;
      }, 140);
    }

    let touch: { x: number; y: number; direction: number; dragging: boolean } | undefined;
    function cancelGesture() {
      window.clearTimeout(wheelTimer);
      wheelDistance = 0;
      wheelTurned = false;
      if (touch?.dragging) release?.(false);
      touch = undefined;
    }

    function startTouch(event: TouchEvent) {
      cancelGesture();
      if (event.touches.length !== 1 || (!motion.matches && !root.hasAttribute("data-mobile-pages")) ||
          document.querySelector('dialog[open], .site-nav[data-open="true"]')) return;
      const point = event.touches[0];
      nativeTouchScroll = false;
      touch = { x: point.clientX, y: point.clientY, direction: 0, dragging: false };
    }

    function moveTouch(event: TouchEvent) {
      if (!touch || event.touches.length !== 1 || !event.cancelable) return;
      const point = event.touches[0];
      const dy = touch.y - point.clientY;
      if (!touch.direction) {
        const dx = Math.abs(touch.x - point.clientX);
        if (dx > Math.abs(dy) && dx >= 6) {
          touch = undefined;
          return;
        }
        if (Math.abs(dy) <= dx) return;
        if (!turn(Math.sign(dy), "preview", true)) {
          nativeTouchScroll = true;
          touch = undefined;
          return;
        }
        touch.direction = Math.sign(dy);
      }
      event.preventDefault();
      const distance = dy * touch.direction;
      if (motion.matches && !touch.dragging && distance >= 12 && !finish) {
        touch.dragging = turn(touch.direction, "drag", true);
      }
      if (touch.dragging) drag?.(distance);
    }

    function endTouch(event: TouchEvent) {
      const start = touch;
      touch = undefined;
      if (!start?.direction || event.touches.length) return;
      const distance = (start.y - event.changedTouches[0].clientY) * start.direction;
      if (start.dragging) release?.(distance >= 36);
      else if (distance >= 36) turn(start.direction, "animate", true);
    }

    function key(event: KeyboardEvent) {
      if (event.target instanceof Element && event.target.closest("input, select, textarea, [contenteditable]")) return;
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      if ((motion.matches || root.hasAttribute("data-mobile-pages")) && (event.key === "Home" || event.key === "End") &&
          !document.querySelector('dialog[open], .site-nav[data-open="true"]')) {
        stopMotion();
        window.scrollTo({ top: event.key === "Home" ? 0 : root.scrollHeight, behavior: "instant" });
        event.preventDefault();
        return;
      }
      if (event.key !== "PageDown" && event.key !== "PageUp") return;
      cancelGesture();
      if (turn(event.key === "PageDown" ? 1 : -1)) event.preventDefault();
    }

    function stopMotion() {
      cancelGesture();
      finish?.();
    }

    function followPageLink(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('.footer-page a[href="#top"], #emma a[href^="#"]');
      if (!link || !header) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      const sheet = pages.find(page => page.contains(target));
      if (link.hash !== "#top" && !sheet) return;
      // The page snapper would otherwise interrupt the browser's smooth anchor scroll.
      event.preventDefault();
      stopMotion();
      if (sheet) {
        sheet.scrollTop = 0;
        window.scrollBy({ top: sheet.getBoundingClientRect().top - header.getBoundingClientRect().bottom, behavior: "instant" });
        if (location.hash !== link.hash) history.pushState(history.state, "", link.hash);
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        return;
      }
      window.scrollTo({ top: 0, behavior: "instant" });
      document.getElementById("main")?.focus({ preventScroll: true });
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
    }

    function syncMode() {
      stopMotion();
      root.toggleAttribute("data-mobile-pages", compactViewport.matches);
      syncViewport();
    }

    function alignMobileAnchor() {
      if (!root.hasAttribute("data-mobile-pages") || !header || !location.hash) return;
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      const sheet = pages.find(page => page.contains(target));
      if (!sheet) return;
      sheet.scrollTop = 0;
      window.scrollBy({
        top: sheet.getBoundingClientRect().top - header.getBoundingClientRect().bottom,
        behavior: "instant",
      });
    }

    function settleScroll() {
      if (nativeTouchScroll) {
        nativeTouchScroll = false;
        return;
      }
      if ((!motion.matches && !root.hasAttribute("data-mobile-pages")) || !header || finish || touch ||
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

    function queueSettle() {
      if (settleFrame) return;
      settleFrame = requestAnimationFrame(() => {
        settleFrame = 0;
        settleScroll();
      });
    }

    syncMode();
    const initialAnchor = requestAnimationFrame(alignMobileAnchor);
    motion.addEventListener("change", syncMode);
    compactViewport.addEventListener("change", syncMode);
    window.addEventListener("scrollend", settleScroll);
    window.addEventListener("scroll", queueSettle, { passive: true });
    window.addEventListener("hashchange", alignMobileAnchor);
    window.addEventListener("click", followPageLink);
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
      root.removeAttribute("data-mobile-pages");
      motion.removeEventListener("change", syncMode);
      compactViewport.removeEventListener("change", syncMode);
      window.removeEventListener("scrollend", settleScroll);
      window.removeEventListener("scroll", queueSettle);
      window.removeEventListener("hashchange", alignMobileAnchor);
      window.removeEventListener("click", followPageLink);
      cancelAnimationFrame(initialAnchor);
      cancelAnimationFrame(settleFrame);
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
