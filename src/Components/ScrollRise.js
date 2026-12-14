import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Project cards glide up into place as they scroll in, with the right-hand
// card travelling a little further than the left one. The small difference in
// speed gives the grid a soft parallax feel, like the hero transition.
const SELECTOR = ".project-grid .row > [class*='col-']";
const START = 1.05; // card top just below the screen: starts rising
const END = 0.45; // card top at 45% of the screen height: settled
const LIFT = 90; // px the left card travels
const LIFT_RIGHT = 160; // px the right card travels
const EASE = 0.08; // lower = softer

const clamp = (v) => Math.min(1, Math.max(0, v));

const ScrollRise = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(document.querySelectorAll(SELECTOR)).map((el) => {
      const siblings = Array.from(el.parentElement.children);
      const right = siblings.indexOf(el) % 2 === 1;
      return { el, lift: right ? LIFT_RIGHT : LIFT, current: null };
    });
    if (!items.length) return;

    // Measure without our own transform so the cards don't chase themselves.
    const goalOf = (it) => {
      const vh = window.innerHeight;
      const rect = it.el.getBoundingClientRect();
      const top = rect.top - (it.offset || 0);
      return clamp((vh * START - top) / (vh * (START - END)));
    };
    const apply = (it, p) => {
      const e = 1 - Math.pow(1 - p, 3); // ease out
      const y = (1 - e) * it.lift;
      it.offset = y;
      it.el.style.transform = y > 0.2 ? `translate3d(0, ${y.toFixed(1)}px, 0)` : "";
      it.el.style.opacity = p >= 0.999 ? "" : String(0.35 + 0.65 * e);
    };

    let frame = null;
    const tick = () => {
      let moving = false;
      for (const it of items) {
        const goal = goalOf(it);
        if (it.current === null) it.current = goal;
        it.current += (goal - it.current) * EASE;
        if (Math.abs(goal - it.current) < 0.0005) it.current = goal;
        else moving = true;
        apply(it, it.current);
      }
      frame = moving ? requestAnimationFrame(tick) : null;
    };
    const wake = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };
    items.forEach((it) => {
      it.el.style.willChange = "transform, opacity";
    });
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (frame !== null) cancelAnimationFrame(frame);
      items.forEach((it) => {
        it.el.style.transform = "";
        it.el.style.opacity = "";
        it.el.style.willChange = "";
      });
    };
  }, [pathname]);

  return null;
};

export default ScrollRise;
