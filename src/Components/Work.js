import SplitIntro from "./SplitIntro";
import introSeen from "./introSeen";
import React, { useEffect, useState } from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { Fade } from "react-awesome-reveal";

const Work = () => {
  const [showIntro, setShowIntro] = useState(() => !introSeen.has("work"));
  // Content waits for the loading screen only when it plays.
  const [introOnLoad] = useState(showIntro);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    if (!showIntro) return;
    introSeen.add("work");
    const timer = setTimeout(() => {
      setAnimateOut(true);
      // Remove intro from DOM after animation (0.8s)
      setTimeout(() => setShowIntro(false), 800);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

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
              <span className="highlighted-word">Work</span>
            </h1>
          </div>
        </SplitIntro>
      )}
      <Nav />
      <section className="container">
        <article className="pt-100 pb-100 work-header">
          <Fade direction="up" delay={introOnLoad ? 1500 : 200} triggerOnce>
            <h1 className="hero-heading">
              Some of the creative work I’ve enjoyed creating
            </h1>
          </Fade>
        </article>

        <article className="container project-grid">
          <div className="row">
            {/* PROJECT 1 */}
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

            {/* PROJECT 2 */}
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

          <div className="row pt-50">
            {/* PROJECT 3 */}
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

            {/* PROJECT 4 */}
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
                <p>
                  Create, share, and spread the fun with Memora
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>

          <div className="row pt-50">
            {/* PROJECT 5 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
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

            {/* PROJECT 6 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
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
                <p>
                  The ultimate rave party experience, live and loud
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>

          <div className="row pt-50">
            {/* PROJECT 7 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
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

            {/* PROJECT 8 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/quickmedi">
                  <img
                    src="/images/Frame 49 (6).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Quick Medi</h2>
                <p>
                  Healthcare at your fingertips, fast, easy, reliable
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>

          <div className="row pt-50 pb-100">
            {/* PROJECT 9 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper">
                <Link to="/project/ignition">
                  <img
                    src="/images/Frame 49 (4).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Ignition</h2>
                <p>
                  Have absolute control of your car, anytime, anywhere
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>

            {/* PROJECT 10 */}
            <div className="col-lg-6 col-md-6">
              <div className="project-image-wrapper mobile-home-margin">
                <Link to="/project/aquaguard">
                  <img
                    src="/images/Frame 49 (5).png"
                    className="img-fluid w-100"
                    alt="..."
                  />
                </Link>
                <div className="project-view-circle">
                  <p className="m-0">View</p>
                </div>
              </div>

              <div style={{ borderBottom: "1px solid black" }}>
                <h2 className="mt-4">Aqua Guard</h2>
                <p>
                  Protecting aquatic life and preserving the oceans
                </p>
              </div>

              <div className="mt-3 d-flex justify-content-between">
                <h4>Designer</h4>
                <h4>2025</h4>
              </div>
            </div>
          </div>
        </article>
      </section>
      <Footer />
    </>
  );
};

export default Work;
