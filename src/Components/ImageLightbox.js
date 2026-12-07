import React, { useCallback, useEffect, useRef, useState } from "react";

// Click any project image to open it large. Zoom with the mouse wheel,
// a double-click, the +/- buttons or a pinch; drag to move around when zoomed.
const MIN = 1;
const MAX = 5;
const SELECTOR = ".project-image img, .project-image video";

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

const ImageLightbox = ({ watch }) => {
  const [images, setImages] = useState([]);
  const [index, setIndex] = useState(-1);
  const [visible, setVisible] = useState(false);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const moved = useRef(false);
  const pinch = useRef(null);
  const stage = useRef(null);
  const open = index >= 0;

  const reset = () => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  };

  // Open when a project image is clicked
  useEffect(() => {
    const onClick = (e) => {
      const img = e.target.closest && e.target.closest(SELECTOR);
      if (!img) return;
      const all = Array.from(document.querySelectorAll(SELECTOR));
      setImages(
        all.map((el) =>
          el.tagName === "VIDEO"
            ? {
                video: true,
                src: el.dataset.src || el.currentSrc,
                poster: el.poster,
                alt: el.getAttribute("aria-label") || "",
              }
            : { src: el.currentSrc || el.src, alt: el.alt },
        ),
      );
      setIndex(all.indexOf(img));
      reset();
      requestAnimationFrame(() => setVisible(true));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [watch]);

  const close = useCallback(() => {
    setVisible(false);
    setTimeout(() => setIndex(-1), 250);
  }, []);

  const go = useCallback(
    (step) => {
      if (images.length < 2) return;
      setIndex((i) => (i + step + images.length) % images.length);
      reset();
    },
    [images.length],
  );

  const zoomTo = useCallback((next, cx = 0, cy = 0) => {
    setScale((s) => {
      const target = clamp(next, MIN, MAX);
      setPos((p) =>
        target === 1
          ? { x: 0, y: 0 }
          : {
              // keep the point under the cursor in place
              x: cx - ((cx - p.x) * target) / s,
              y: cy - ((cy - p.y) * target) / s,
            },
      );
      return target;
    });
  }, []);

  // Keyboard + scroll lock
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "+" || e.key === "=") zoomTo(scale * 1.5);
      if (e.key === "-") zoomTo(scale / 1.5);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, go, zoomTo, scale]);

  // Wheel zoom (needs a non-passive listener)
  useEffect(() => {
    const el = stage.current;
    if (!el || !open) return;
    const onWheel = (e) => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const cx = e.clientX - r.left - r.width / 2;
      const cy = e.clientY - r.top - r.height / 2;
      zoomTo(scale * Math.exp(-e.deltaY * 0.0015), cx, cy);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [open, scale, zoomTo]);

  const point = (e) => {
    const r = stage.current.getBoundingClientRect();
    return {
      x: e.clientX - r.left - r.width / 2,
      y: e.clientY - r.top - r.height / 2,
    };
  };

  const onDoubleClick = (e) => {
    const p = point(e);
    if (scale > 1) reset();
    else zoomTo(2.5, p.x, p.y);
  };

  const onPointerDown = (e) => {
    if (scale <= 1 || e.pointerType === "touch") return;
    setDragging(true);
    drag.current = { sx: e.clientX, sy: e.clientY, ox: pos.x, oy: pos.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    moved.current = true;
    setPos({
      x: drag.current.ox + e.clientX - drag.current.sx,
      y: drag.current.oy + e.clientY - drag.current.sy,
    });
  };
  const onPointerUp = () => {
    drag.current = null;
    setDragging(false);
  };

  // Touch: pinch to zoom, one finger to pan when zoomed
  const dist = (t) =>
    Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      pinch.current = { d: dist(e.touches), s: scale };
    } else if (e.touches.length === 1 && scale > 1) {
      const t = e.touches[0];
      drag.current = { sx: t.clientX, sy: t.clientY, ox: pos.x, oy: pos.y };
    }
  };
  const onTouchMove = (e) => {
    if (e.touches.length === 2 && pinch.current) {
      setScale(
        clamp((pinch.current.s * dist(e.touches)) / pinch.current.d, MIN, MAX),
      );
    } else if (e.touches.length === 1 && drag.current) {
      const t = e.touches[0];
      moved.current = true;
      setPos({
        x: drag.current.ox + t.clientX - drag.current.sx,
        y: drag.current.oy + t.clientY - drag.current.sy,
      });
    }
  };
  const onTouchEnd = () => {
    pinch.current = null;
    drag.current = null;
    if (scale <= 1.02) reset();
  };

  if (!open) return null;
  const img = images[index];

  const btn = {
    background: "rgba(255,255,255,0.12)",
    color: "white",
    border: "none",
    borderRadius: "999px",
    width: "44px",
    height: "44px",
    fontSize: "1.25rem",
    lineHeight: 1,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={(e) => {
        if (moved.current) {
          moved.current = false;
          return;
        }
        if (e.target === e.currentTarget || e.target === stage.current) close();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 10000,
        background: "rgba(0,0,0,0.92)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.25s ease",
        userSelect: "none",
      }}
    >
      <div
        ref={stage}
        onDoubleClick={onDoubleClick}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        style={{
          position: "absolute",
          inset: "64px 16px 80px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          touchAction: "none",
          cursor: scale > 1 ? (dragging ? "grabbing" : "grab") : "zoom-in",
        }}
      >
        {img.video ? (
          <video
            key={img.src}
            src={img.src}
            poster={img.poster}
            aria-label={img.alt}
            muted
            loop
            autoPlay
            playsInline
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale}) ${
                visible ? "" : "scale(0.96)"
              }`,
              transition:
                dragging || pinch.current ? "none" : "transform 0.25s ease",
              borderRadius: "4px",
            }}
          />
        ) : (
          <img
            key={img.src}
            src={img.src}
            alt={img.alt}
            draggable={false}
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
              transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale}) ${
                visible ? "" : "scale(0.96)"
              }`,
              transition:
                dragging || pinch.current ? "none" : "transform 0.25s ease",
              borderRadius: "4px",
            }}
          />
        )}
      </div>

      {/* Top bar */}
      <div
        style={{
          position: "absolute",
          top: 12,
          left: 16,
          right: 16,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "white",
          fontFamily: "Raleway, sans-serif",
          fontSize: "0.9rem",
        }}
      >
        <span>
          {images.length > 1 ? `${index + 1} / ${images.length}` : ""}
        </span>
        <button style={btn} onClick={close} aria-label="Close">
          ✕
        </button>
      </div>

      {/* Prev / next */}
      {images.length > 1 && (
        <>
          <button
            style={{
              ...btn,
              position: "absolute",
              left: 16,
              top: "50%",
              marginTop: -22,
            }}
            onClick={() => go(-1)}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            style={{
              ...btn,
              position: "absolute",
              right: 16,
              top: "50%",
              marginTop: -22,
            }}
            onClick={() => go(1)}
            aria-label="Next image"
          >
            ›
          </button>
        </>
      )}

      {/* Zoom controls */}
      <div
        style={{
          position: "absolute",
          bottom: 18,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "8px",
          alignItems: "center",
          color: "white",
          fontFamily: "Raleway, sans-serif",
          fontSize: "0.85rem",
        }}
      >
        <button
          style={btn}
          onClick={() => zoomTo(scale / 1.5)}
          aria-label="Zoom out"
        >
          −
        </button>
        <span style={{ minWidth: 48, textAlign: "center" }}>
          {Math.round(scale * 100)}%
        </span>
        <button
          style={btn}
          onClick={() => zoomTo(scale * 1.5)}
          aria-label="Zoom in"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ImageLightbox;
