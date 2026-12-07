import React, { useEffect, useRef } from "react";

// A silent, looping video used in place of a project image.
// It only loads when it gets near the screen and pauses when scrolled away.
const ProjectVideo = ({ src, poster, label }) => {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (!("IntersectionObserver" in window)) {
      video.src = src;
      video.play().catch(() => {});
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.getAttribute("src")) video.src = src;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      data-src={src}
      poster={poster}
      aria-label={label}
      className="w-100"
      muted
      loop
      autoPlay
      playsInline
      preload="none"
    />
  );
};

export default ProjectVideo;
