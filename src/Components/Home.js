import SplitIntro from "./SplitIntro";
import introSeen from "./introSeen";
import ScrollWords from "./ScrollWords";
import React, { useEffect, useRef, useState } from "react";
import { Fade } from "react-awesome-reveal";
import Footer from "./Footer";
import { Link, useNavigate } from "react-router-dom";
import NavHome from "./NavHome";
const Home = () => {
  // const messages = ["Hello", "Hi", "How are you"];
  const words = [
    "Hello",
    "Howfar",
    "Nǐ hǎo",
    "Namaste",
    "Hola",
    "Bonjour",
    "Olá",
    "Hi",
    "Marhaban",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 300);
    return () => clearInterval(interval);
  }, []);

  const [showIntro, setShowIntro] = useState(() => !introSeen.has("home"));
  // Content waits for the loading screen only when it plays.
  const [introOnLoad] = useState(showIntro);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    if (!showIntro) return;
    introSeen.add("home");
    const timer = setTimeout(() => {
      setAnimateOut(true);
      // Remove intro from DOM after animation (0.8s)
      setTimeout(() => setShowIntro(false), 800);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  // The hero rises in once the loading screen has lifted (or right away).
  const [heroIn, setHeroIn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setHeroIn(true), introOnLoad ? 2500 : 80);
    return () => clearTimeout(t);
  }, []);

  // As you scroll, the hero stays put, drifts up a touch and dims while the
  // projects slide up over it like a curtain.
  const heroRef = useRef(null);
  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let current = null;
    let frame = null;
    const tick = () => {
      const goal = Math.min(1, Math.max(0, window.scrollY / window.innerHeight));
      if (current === null) current = goal;
      current += (goal - current) * 0.12;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      hero.style.setProperty("--hero-p", current.toFixed(4));
      frame = current !== goal ? requestAnimationFrame(tick) : null;
    };
    const wake = () => {
      if (frame === null) frame = requestAnimationFrame(tick);
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, []);

  const heroLine =
    "Crafting thoughtful, user-centered digital experiences that blend creativity and functionality to bring ideas to life and solve real-world challenges";

  const navigate = useNavigate();
  // if (showIntro) {
  //   return (
  //     <article
  //       style={{
  //         position: "fixed",
  //         top: 0,
  //         left: 0,
  //         width: "100%",
  //         height: "100vh",
  //         backgroundColor: "black",
  //         color: "white",
  //         display: "flex",
  //         alignItems: "center",
  //         justifyContent: "center",
  //         fontSize: "4rem",
  //         fontFamily: "sans-serif",
  //         overflow: "hidden",
  //         zIndex: 9999,
  //         transform: animateOut ? "translateY(-100%)" : "translateY(0)",
  //         transition: "transform 0.8s ease-in-out",
  //       }}
  //     >
  //       <div
  //         style={{
  //           position: "relative",
  //           height: "4rem",
  //           width: "max-content",
  //         }}
  //       >
  //         <h1 className="rotating-text">
  //           <span className="highlighted-word">{words[index]}</span>
  //         </h1>
  //       </div>
  //     </article>
  //   );
  // }

  //  {showIntro && (
  //       <article
  //         style={{
  //           position: "fixed",
  //           top: 0,
  //           left: 0,
  //           width: "100%",
  //           height: "100vh",
  //           backgroundColor: "black",
  //           color: "white",
  //           display: "flex",
  //           alignItems: "center",
  //           justifyContent: "center",
  //           fontSize: "4rem",
  //           fontFamily: "sans-serif",
  //           overflow: "hidden",
  //           zIndex: 9999,
  //           transform: animateOut ? "translateY(-100%)" : "translateY(0)",
  //           transition: "transform 0.8s ease-in-out",
  //         }}
  //       >
  //         <div
  //           style={{
  //             position: "relative",
  //             height: "4rem",
  //             width: "max-content",
  //           }}
  //         >
  //           <h1 className="rotating-text">
  //             <span className="highlighted-word">{words[index]}</span>
  //           </h1>
  //         </div>
  //       </article>
  //     )}

  useEffect(() => {
    if (showIntro) {
      document.documentElement.style.overflow = "hidden"; // disable scroll on html
      document.body.style.overflow = "hidden"; // disable scroll on body
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [showIntro]);
  return (
    <>
      <section className={`position-relative home-page ${heroIn ? "hero-in" : "hero-wait"}`}>
        {/* <article
        style={{
          height: "100vh",
          backgroundColor: "black",
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "4rem",
          fontFamily: "sans-serif",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "relative",
            height: "4rem",
            width: "max-content",
          }}
        >
          <h1 className="rotating-text">
            <span className="highlighted-word">{words[index]}</span>
          </h1>
        </div>
      </article> */}

        {showIntro && (
          <SplitIntro animateOut={animateOut}>
            <div
              style={{
                position: "relative",
                height: "4rem",
                width: "max-content",
              }}
            >
              <h1 className="rotating-text">
                <span className="highlighted-word">{words[index]}</span>
              </h1>
            </div>
          </SplitIntro>
        )}

        <NavHome />

        <article
          ref={heroRef}
          className="hero-section hero-sticky py-5"
          style={{
            backgroundImage: `url('/images/Hero-section.png')`,
          }}
        >
          <div className="hero-dim" aria-hidden="true" />
          <div className="hero-drift container h-100 d-flex align-items-center">
            <div className="row w-100 align-items-center mx-0">
              <div className="col-md-6"></div>
              <div className="col-12 col-md-6 text-md-end text-start px-0 home-product-header">
                <h1 className="text-white home-product">
                  <span className="rise-mask">
                    <span className="rise-inner" style={{ transitionDelay: "0.3s" }}>
                      Product Designer
                    </span>
                  </span>
                </h1>

                <p className="text-white hero-words" aria-label={heroLine}>
                  {heroLine.split(" ").map((w, i) => (
                    <React.Fragment key={i}>
                      <span className="rise-mask" aria-hidden="true">
                        <span
                          className="rise-inner"
                          style={{ transitionDelay: `${0.45 + i * 0.025}s` }}
                        >
                          {w}
                        </span>
                      </span>{" "}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            </div>
          </div>

          {/* Scrolling text at bottom */}
          <div className="scroll-wrapper hero-drift-slow">
            <div className="hero-name-rise">
              <div className="scroll-track">
                <h1 className="scroll-text">
                  Ekwos Kingsley • Ekwos Kingsley • Ekwos Kingsley •
                </h1>
                <h1 className="scroll-text">
                  Ekwos Kingsley • Ekwos Kingsley • Ekwos Kingsley •
                </h1>
              </div>
            </div>
          </div>
        </article>

        <div className="home-curtain">

        <article className="container">
          <div className="d-flex justify-content-center home-project-header align-items-center pt-100 pb-100 gap-5">
            <div className="projects-details">
              <Fade direction="up" delay={500} triggerOnce>
                <h1 className="pb-3"> Projects</h1>
              </Fade>
              <Fade direction="up" delay={1000} triggerOnce>
                <ScrollWords as="p">
                  Transforming brands with intentional design for today’s
                  evolving landscape. <br /> Challenging conventions and setting
                  new benchmarks through strategic creativity. <br />
                  Delivering every project with precision, innovation, and
                  purpose.
                </ScrollWords>
              </Fade>
            </div>
            <div
              style={{
                width: "120px",
                height: "120px",
                backgroundColor: "#5C899D",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "50%",
              }}
              className="about-me-content"
              onClick={() => navigate("/about")}
            >
              <p className="text-center m-0">About me</p>
            </div>
          </div>
        </article>

        <article className="container project-grid">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
                <Link to="/project/gameup">
                  <img
                    src="/images/gameup-cover.png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Gameup Academy</h2>
                <p>
                  Helping people build real game creation skills, prove them and earn from them
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2026</h4>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/maliyo">
                  <img
                    src="/images/maliyo-cover.png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Maliyo Games</h2>
                <p>
                  Building world-class games and growing Africa’s games industry
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2026</h4>
              </div>
            </div>
          </div>

          <div className="row pt-50 mt-lg-3">
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
                <Link to="/project/dnextgen">
                  <img
                    src="/images/Frame 49.png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">DNextGen</h2>
                <p>
                  Connecting tech professionals with those who need their expertise seamlessly
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/lookbook">
                  <img
                    src="/images/Frame 49 (3).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Lookbook</h2>
                <p>
                  Bringing the best faces into the spotlight
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>
        </article>

        <article>
          <div className="text-center pt-50 pb-100">
            <Link
              to="/work"
              className="btn px-5 navbar-btn-started border rounded-5 about-me-project"
              style={{
                paddingTop: "1.5rem",
                paddingBottom: "1.5rem",
                whiteSpace: "nowrap",
                fontWeight: "700",
              }}
            >
              <p className="text-center m-0">More projects</p>
            </Link>
          </div>
        </article>

        <Footer />
        </div>
      </section>
    </>
  );
};

export default Home;
