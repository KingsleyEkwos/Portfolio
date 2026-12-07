import React from "react";

// Full-screen loading cover that leaves by splitting into vertical strips.
// Each strip slides up a little after the one to its left.
const STRIPS = 4;
const DURATION = 0.6; // seconds each strip takes to slide up
const STAGGER = 0.045; // delay between one strip and the next
const EASE = "cubic-bezier(0.76, 0, 0.24, 1)";

const SplitIntro = ({
  animateOut,
  children,
  background = "black",
  textColor = "white",
}) => {
  return (
    <article
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        minHeight: "100vh",
        color: textColor,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "4rem",
        fontFamily: "sans-serif",
        overflow: "hidden",
        zIndex: 9999,
        pointerEvents: animateOut ? "none" : "auto",
      }}
    >
      {Array.from({ length: STRIPS }).map((_, i) => (
        <div
          key={i}
          aria-hidden="true"
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${(100 / STRIPS) * i}%`,
            // 1px overlap so no thin lines show between strips
            width: `calc(${100 / STRIPS}% + 1px)`,
            backgroundColor: background,
            transform: animateOut ? "translateY(-100%)" : "translateY(0)",
            transition: `transform ${DURATION}s ${EASE} ${i * STAGGER}s`,
            willChange: "transform",
          }}
        />
      ))}
      <div
        style={{
          position: "relative",
          transform: animateOut ? "translateY(-60vh)" : "translateY(0)",
          opacity: animateOut ? 0 : 1,
          transition: `transform ${DURATION}s ${EASE} ${STAGGER}s, opacity ${
            DURATION * 0.6
          }s ease-in ${STAGGER}s`,
        }}
      >
        {children}
      </div>
    </article>
  );
};

export default SplitIntro;
