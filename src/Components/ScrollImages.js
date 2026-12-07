import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Images that softly open up as they scroll into view: they start slightly
// cropped and zoomed in, and settle to their full size by the time they are
// a little way up the screen. Works on project cards and the About photo.
const SELECTOR = ".project-image-wrapper img, .scroll-reveal-img";
const START = 1.0; // image top at the bottom of the screen: starts opening
const END = 0.55; // image top at 55% of the screen height: fully open
const CROP_X = 7; // % cropped from each side at the start
const CROP_Y = 10; // % cropped from top and bottom at the start
const ZOOM = 0.08; // extra zoom at the start
const EASE = 0.07; // lower = softer

const clamp = (v) => Math.min(1, Math.max(0, v));

const ScrollImages = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const items = Array.from(document.querySelectorAll(SELECTOR)).map((el) => ({
      el,
      current: null,
    }));
    if (!items.length) return;

    const goalOf = (el) => {
      const vh = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      return clamp((vh * START - top) / (vh * (START - END)));
    };
    const apply = (el, p) => {
      if (p >= 0.999) {
        el.style.clipPath = "";
        el.style.transform = "";
        return;
      }
      const e = 1 - p * p * (3 - 2 * p); // 1 = closed, 0 = open
      el.style.clipPath = `inset(${CROP_Y * e}% ${CROP_X * e}% ${
        CROP_Y * e
      }% ${CROP_X * e}%)`;
      el.style.transform = `scale(${1 + ZOOM * e})`;
    };

    let frame = null;
    const tick = () => {
      let moving = false;
      for (const it of items) {
        const goal = goalOf(it.el);
        if (it.current === null) it.current = goal;
        it.current += (goal - it.current) * EASE;
        if (Math.abs(goal - it.current) < 0.0005) it.current = goal;
        else moving = true;
        apply(it.el, it.current);
      }
      frame = moving ? requestAnimationFrame(tick) : null;
    };
    const wake = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };
    items.forEach((it) => {
      it.el.style.willChange = "clip-path, transform";
    });
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (frame !== null) cancelAnimationFrame(frame);
      items.forEach((it) => {
        it.el.style.clipPath = "";
        it.el.style.transform = "";
        it.el.style.willChange = "";
      });
    };
  }, [pathname]);

  return null;
};

export default ScrollImages;
