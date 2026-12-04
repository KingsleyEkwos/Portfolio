import React, { useEffect, useState } from "react";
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

  const [showIntro, setShowIntro] = useState(true);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimateOut(true);
      // Remove intro from DOM after animation (0.8s)
      setTimeout(() => setShowIntro(false), 800);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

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
      <section className="position-relative">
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
              backgroundColor: "black",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "4rem",
              fontFamily: "sans-serif",
              overflow: "hidden",
              zIndex: 9999,
              transform: animateOut ? "translateY(-100%)" : "translateY(0)",
              transition: "transform 0.8s ease-in-out",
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
          </article>
        )}

        <NavHome />

        <article
          className="hero-section py-5"
          style={{
            backgroundImage: `url('/images/Hero-section.png')`,
          }}
        >
          <div className="container h-100 d-flex align-items-center">
            <div className="row w-100 align-items-center mx-0">
              <div className="col-md-6"></div>
              <div className="col-12 col-md-6 text-md-end text-start px-0 home-product-header">
                <h1 className="text-white home-product">Product Designer</h1>

                <Fade direction="up" delay={3000} triggerOnce>
                  <p className="text-white">
                    Crafting thoughtful, user-centered digital experiences that
                    blend creativity and functionality to bring ideas to life
                    and solve real-world challenges
                  </p>
                </Fade>
              </div>
            </div>
          </div>

          {/* Scrolling text at bottom */}
          <div className="scroll-wrapper">
            {" "}
            <Fade direction="up" delay={3000} triggerOnce>
              <div className="scroll-track">
                <h1 className="scroll-text">
                  Ekwos Kingsley • Ekwos Kingsley • Ekwos Kingsley •
                </h1>
                <h1 className="scroll-text">
                  Ekwos Kingsley • Ekwos Kingsley • Ekwos Kingsley •
                </h1>
              </div>
            </Fade>
          </div>
        </article>

        <article className="container">
          <div className="d-flex justify-content-center home-project-header align-items-center pt-100 pb-100 gap-5">
            <div className="projects-details">
              <Fade direction="up" delay={500} triggerOnce>
                <h1 className="pb-3"> Projects</h1>
              </Fade>
              <Fade direction="up" delay={1000} triggerOnce>
                <p>
                  Transforming brands with intentional design for today’s
                  evolving landscape. <br /> Challenging conventions and setting
                  new benchmarks through strategic creativity. <br />
                  Delivering every project with precision, innovation, and
                  purpose.
                </p>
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

        <article className="container">
          <div className="row">
            {/* PROJECT 1 */}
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
                  Connecting tech professionals with those who need their
                  expertise seamlessly
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>

            {/* PROJECT 2 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/memora">
                  <img
                    src="/images/memora.png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Memora</h2>
                <p>Create, share, and spread the fun with Memora</p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>

          <div className="row pt-50 mt-lg-3">
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
                <Link to="/project/shutupxdance">
                  <img
                    src="/images/Frame 49 (2).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Shutupxdance</h2>
                <p>The ultimate rave party experience, live and loud</p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>

            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/forthegeng">
                  <img
                    src="/images/Frame 49 (1).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Forthegengonly</h2>
                <p>
                  Bold, authentic American streetwear for those who stand out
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
      </section>
    </>
  );
};

export default Home;
