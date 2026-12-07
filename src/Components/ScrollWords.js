import React, { useEffect, useRef } from "react";

// Text whose words softly light up as it scrolls into view. Each line
// lights up as it rises past the lower part of the screen, left to right,
// so the text reads in order. Words start faint.
const FAINT = 0.18; // how visible a word is before it lights up
const LINE = 0.85; // a line starts lighting when it reaches 85% of the screen
const RANGE = 0.3; // ...and is fully lit 30% of a screen higher
const SWEEP = 0.6; // how far behind the end of a line lags its start
const EASE = 0.075; // lower = softer, slower catch-up to the scroll

const clamp = (v) => Math.min(1, Math.max(0, v));

const ScrollWords = ({ as: Tag = "p", children, ...rest }) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll(".sw-word"));
    const n = words.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // word positions relative to the text box
    let spots = [];
    const measure = () => {
      const box = el.getBoundingClientRect();
      spots = words.map((w) => {
        const r = w.getBoundingClientRect();
        return {
          y: r.top - box.top + r.height / 2,
          x: box.width ? (r.left - box.left) / box.width : 0,
        };
      });
    };

    const paint = (top) => {
      const vh = window.innerHeight;
      for (let i = 0; i < n; i++) {
        const raw = (vh * LINE - (top + spots[i].y)) / (vh * RANGE);
        const t = clamp(raw * (1 + SWEEP) - spots[i].x * SWEEP);
        const eased = t * t * (3 - 2 * t);
        words[i].style.opacity = FAINT + (1 - FAINT) * eased;
      }
    };
    if (reduce || n === 0) {
      words.forEach((w) => (w.style.opacity = 1));
      return;
    }

    const target = () => el.getBoundingClientRect().top;

    measure();
    let current = target();
    paint(current);
    let frame = null;

    const tick = () => {
      const goal = target();
      current += (goal - current) * EASE;
      if (Math.abs(goal - current) < 0.5) current = goal;
      const vh = window.innerHeight;
      // only work while the text is near the screen
      if (current < vh * 2 && current + el.offsetHeight > -vh) {
        measure();
        paint(current);
      }
      frame = current !== goal ? requestAnimationFrame(tick) : null;
    };
    const wake = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  let key = 0;
  const split = (node) =>
    React.Children.map(node, (child) => {
      if (typeof child !== "string") return child;
      return child.split(/(\s+)/).map((part) =>
        part.trim() === "" ? (
          part
        ) : (
          <span key={key++} className="sw-word">
            {part}
          </span>
        )
      );
    });

  return (
    <Tag ref={ref} {...rest}>
      {split(children)}
    </Tag>
  );
};

export default ScrollWords;
