import React, { useEffect, useRef, useState } from "react";
import { Fade } from "react-awesome-reveal";
import Nav from "./Nav";
import Footer from "./Footer";

const About = () => {
  const [type, setType] = useState("gaming");
  const scrollRef = useRef(null);

  const handleClick = (value, e) => {
    setType(value);

    // scroll to start (left)
    e.currentTarget.scrollIntoView({
      behavior: "smooth",
      inline: "start", // or "center"
      block: "nearest",
    });
  };

  const [showIntro, setShowIntro] = useState(true);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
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
              <span className="highlighted-word">About</span>
            </h1>
          </div>
        </article>
      )}
      <Nav />
      <section className="container">
        <article className="pt-100 pb-100 border-bottom about-header">
          <Fade direction="up" delay={1500} triggerOnce>
            <h1 className="hero-heading-2">
              Creating beautiful, functional experiences from big ideas.
            </h1>
          </Fade>
        </article>

        <article className="container pt-50 about-content">
          <div className="row">
            <div className="col-lg-6 col-md-6">
              <Fade direction="up" delay={1700} triggerOnce>
                <h3 className="mt-3 pb-3">The Architect of Online Presence</h3>
                <p>
                  I'm Kingsley Ekwos, a product designer based in Lagos,
                  Nigeria. My work centers on creating products that are not
                  only aesthetically pleasing but also meticulously
                  user-centered.
                  <br className="about-content-mobile-text" /> I'm dedicated to
                  delivering services that consistently exceed expectations,
                  viewing each new project as an opportunity to grow and
                  challenge my existing knowledge.
                </p>
              </Fade>
            </div>{" "}
            <div className="col-1"></div>
            <div className="col-lg-5 col-md-5">
              <div>
                <img
                  alt="..."
                  src="/images/IMG_6707 1.png"
                  className="img-fluid w-100"
                />
              </div>
            </div>
          </div>
        </article>

        <article className="pt-50 container">
          <div className="work-service-header">
            <h1>Services</h1>
          </div>

          <div className="">
            <div
              className="info-section pb-50 pt-50 text-black bg-white"
              id="faqs"
            >
              <div className="">
                <div className="row">
                  <div className="col-lg-12 ">
                    <div className="accordion" id="accordionFAQ">
                      <div className="accordion-item bg-transparent border-0 border-bottom">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button bg-transparent hero-para py-4"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseOne"
                            aria-expanded="false"
                            aria-controls="collapseOne"
                            style={{
                              fontWeight: "bold",
                            }}
                          >
                            Motion & Animation Design
                          </button>
                        </h2>
                        <div
                          id="collapseOne"
                          className="accordion-collapse collapse show"
                          data-bs-parent="#accordionFAQ"
                        >
                          <div className="accordion-body">
                            <p>
                              I create fluid, purposeful animations that guide
                              users through a product, provide clear feedback,
                              and make the entire experience feel more polished
                              and alive. It's about bringing your brand to life
                              and making every interaction feel genuinely
                              responsive.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item bg-transparent border-0 border-bottom">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button bg-transparent hero-para collapsed py-4"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseTwo"
                            aria-expanded="false"
                            aria-controls="collapseTwo"
                            style={{
                              fontWeight: "bold",
                            }}
                          >
                            User Interface (UI) Design
                          </button>
                        </h2>
                        <div
                          id="collapseTwo"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionFAQ"
                        >
                          <div className="accordion-body">
                            <p>
                              I design digital interfaces that are not only
                              visually stunning but also incredibly intuitive to
                              navigate. My approach is to create a seamless
                              experience that puts the user first, ensuring
                              every button, screen, and layout is a pleasure to
                              interact with.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item bg-transparent border-0 border-bottom">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button bg-transparent hero-para collapsed py-4"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseThree"
                            aria-expanded="false"
                            aria-controls="collapseThree"
                            style={{
                              fontWeight: "bold",
                            }}
                          >
                            Micro-Interactions
                          </button>
                        </h2>
                        <div
                          id="collapseThree"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionFAQ"
                        >
                          <div className="accordion-body">
                            <p>
                              The smallest details often make the biggest
                              difference. I focus on creating those delightful
                              little moments—like a button’s subtle bounce or a
                              checkmark animation—that build trust, provide
                              reassuring feedback, and make a product feel
                              genuinely thoughtful
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="accordion-item bg-transparent border-0 border-bottom">
                        <h2 className="accordion-header">
                          <button
                            className="accordion-button bg-transparent hero-para collapsed py-4"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#collapseFour"
                            aria-expanded="false"
                            aria-controls="collapseFour"
                            style={{
                              fontWeight: "bold",
                            }}
                          >
                            Interactive Prototyping
                          </button>
                        </h2>
                        <div
                          id="collapseFour"
                          className="accordion-collapse collapse"
                          data-bs-parent="#accordionFAQ"
                        >
                          <div className="accordion-body">
                            <p>
                              I take static designs and transform them into
                              realistic, clickable prototypes. This lets us test
                              ideas with real users, uncover potential issues
                              early, and give stakeholders a true feel for the
                              final product before any code is written
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>

        <article className="pt-50">
          <div className="work-skills">
            <div>
              <h4 className="fw-bold">My Personal Interests</h4>
            </div>

            <div className="pt-5 pb-5 scroll-container" ref={scrollRef}>
              <div className="d-flex gap-5 flex-nowrap interest-row">
                <h1
                  onClick={(e) => handleClick("gaming", e)}
                  style={{ color: type === "gaming" ? "black" : "#a3a5ab" }}
                  className="interest-row-list"
                >
                  Gaming
                </h1>
                <h1
                  style={{ color: type === "skating" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("skating", e)}
                  className="interest-row-list"
                >
                  Skating
                </h1>
                <h1
                  style={{ color: type === "music" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("music", e)}
                  className="interest-row-list"
                >
                  Music
                </h1>
                <h1
                  onClick={(e) => handleClick("gaming", e)}
                  style={{ color: type === "gaming" ? "black" : "#a3a5ab" }}
                  className="interest-row-list"
                >
                  Gaming
                </h1>
                <h1
                  style={{ color: type === "skating" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("skating", e)}
                  className="interest-row-list"
                >
                  Skating
                </h1>
                <h1
                  style={{ color: type === "music" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("music", e)}
                  className="interest-row-list"
                >
                  Music
                </h1>
                <h1
                  onClick={(e) => handleClick("gaming", e)}
                  style={{ color: type === "gaming" ? "black" : "#a3a5ab" }}
                  className="interest-row-list"
                >
                  Gaming
                </h1>
                <h1
                  style={{ color: type === "skating" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("skating", e)}
                  className="interest-row-list"
                >
                  Skating
                </h1>
                <h1
                  style={{ color: type === "music" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("music", e)}
                  className="interest-row-list"
                >
                  Music
                </h1>
                <h1
                  onClick={(e) => handleClick("gaming", e)}
                  style={{ color: type === "gaming" ? "black" : "#a3a5ab" }}
                >
                  Gaming
                </h1>
                <h1
                  style={{ color: type === "skating" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("skating", e)}
                >
                  Skating
                </h1>
                <h1
                  style={{ color: type === "music" ? "black" : "#a3a5ab" }}
                  onClick={(e) => handleClick("music", e)}
                >
                  Music
                </h1>
              </div>
            </div>
          </div>

          <div>
            {type === "gaming" && (
              <div className="row d-flex align-items-center pb-5 interest-list">
                <div className="col-12 col-md-6">
                  <h5
                    className="pb-3"
                    style={{
                      fontWeight: "bold",
                    }}
                  >
                    For a Change of Pace
                  </h5>
                  <p
                    style={{
                      lineHeight: "1.9rem",
                    }}
                  >
                    After a long day of design work, my favorite way to recharge
                    is with some gaming. It's a great way to step away and get a
                    fresh perspective. I'm an Xbox person, and you'll often find
                    me on FIFA, though I'm always open to exploring other titles
                  </p>{" "}
                </div>
                {/* <div className="col-1"></div> */}
                <div className="col-12 col-md-6">
                  <img src="/images/pad.png" className="img-fluid" alt="..." />
                </div>
              </div>
            )}

            {type === "skating" && (
              <div className="row d-flex align-items-center pb-5 interest-list">
                <div className="col-12 col-md-6">
                  <h5
                    className="pb-3"
                    style={{
                      fontWeight: "bold",
                    }}
                  >
                    A Creative Recharge
                  </h5>
                  <p
                    style={{
                      lineHeight: "1.9rem",
                    }}
                  >
                    To stay fresh, it's important to step away from the screen.
                    For me, that's what Saturdays are for. I've been
                    skateboarding since high school, and it's my way of clearing
                    my mind and getting a dose of freedom. I find that the time
                    I spend at the park always re-energizes me for the week
                    ahead
                  </p>{" "}
                </div>
                <div className="col-1"></div>
                <div className="col-5 interest-image mb-5">
                  <img
                    src="/images/skate.png"
                    className="img-fluid"
                    alt="..."
                    style={{ maxHeight: "500px" }}
                  />
                </div>{" "}
              </div>
            )}
            {type === "music" && (
              <div className="row d-flex align-items-center pb-5 interest-list">
                <div className="col-12 col-md-6">
                  <h5
                    className="pb-3"
                    style={{
                      fontWeight: "bold",
                    }}
                  >
                    Sound of Inspiration
                  </h5>
                  <p
                    style={{
                      lineHeight: "1.9rem",
                    }}
                  >
                    For me, music is more than just a soundtrack—it's a major
                    source of energy. It's what keeps me going when I'm tackling
                    a complex design challenge, or when I'm out skating to clear
                    my head. It's a constant in my life that helps me stay
                    inspired and focused, no matter what I'm doing.
                  </p>{" "}
                </div>
                <div className="col-1"></div>
                <div className="col-5 interest-image">
                  <img
                    src="/images/headset.png"
                    className="img-fluid"
                    alt="..."
                    style={{ maxHeight: "500px" }}
                  />
                </div>
              </div>
            )}
          </div>
        </article>
      </section>
      <Footer />
    </>
  );
};

export default About;
