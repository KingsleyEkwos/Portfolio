import React, { useEffect, useState } from "react";
import { Fade } from "react-awesome-reveal";

import { Link, useLocation } from "react-router-dom";
const Contact = () => {
  const location = useLocation();

  const { pathname } = location;

  const words = [
    "working",
    "swimming",
    "at the gym",
    "at the movies",
    "chasing ideas",
    "dancing",
    "time traveling",
  ];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  //  const pathname = usePathname();

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      if (offset > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/work", label: "Work" },
    { to: "/contact", label: "Contact" },
  ];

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
              <span className="highlighted-word">Contact</span>
            </h1>
          </div>
        </article>
      )}
      <>
        <nav
          className={`navbar navbar-expand-lg py-2 fixed-top ${
            scrolled || menuOpen ? "bg-light shadow-lg" : "bg-light"
          }`}
        >
          <div className="container d-flex align-items-center justify-content-between">
            {/* Logo */}
            <Link to="/" className="d-flex align-items-center">
              <span className="highlighted-word-dark ">
                Kingsley is {""}
                <span className="animated-word">{words[index]}</span>
              </span>

              {/* <span className="nav-header"> working</span> */}
            </Link>

            {/* Hamburger Button */}
            <button
              className="navbar-toggler border-0 d-lg-none"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
              onClick={toggleMenu}
            >
              Menu
            </button>

            {/* Desktop Menu */}

            {/* <a className="d-flex align-items-center justify-center d-none d-lg-block">
              <span className="nav-header">Product Designer </span>
            </a> */}

            <div className="nav-text  d-none d-lg-block">
              <ul className="text-center d-flex gap-4">
                <li className="nav-item">
                  <Link
                    to="/"
                    className={`nav-link ${pathname === "/" ? "active" : ""}`}
                  >
                    Home
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/work"
                    className={`nav-link ${
                      pathname === "/work" ? "active" : ""
                    }`}
                  >
                    Work
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/about"
                    className={`nav-link ${
                      pathname === "/about" ? "active" : ""
                    }`}
                  >
                    About
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    to="/contact"
                    className={`nav-link ${
                      pathname === "/contact" ? "text-dark" : "text-white"
                    }`}
                    style={{
                      position: "relative",
                      borderBottom:
                        pathname === "/contact"
                          ? "2px solid currentColor"
                          : "none",
                      paddingBottom: "2px",
                    }}
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        <div
          className={`offcanvas-mobile d-lg-none ${menuOpen ? "show" : ""}`}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            height: "100svh",
            width: "100vw",
            backgroundColor: "#111",
            padding: "1.5rem",
            zIndex: 1050,
            transform: menuOpen ? "translateX(0)" : "translateX(-100%)",
            transition: "transform 0.3s ease",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Mobile Header */}
          <div
            className="d-flex justify-content-between align-items-center mb-4"
            style={{
              fontSize: "0.8rem",
              paddingBottom: "1.5rem",

              borderBottom: "1px solid #cecece",
            }}
          >
            <span className="text-white">Kingsley Ekwos</span>

            <span className="text-white" onClick={toggleMenu}>
              Close
            </span>
          </div>

          <div style={{ flex: 1 }}>
            <ul className="navbar-nav gap-3">
              {navLinks.map(({ to, label }) => (
                <li className="nav-item pt-2" key={to}>
                  <Link
                    to={to}
                    className={`nav-link text-white ${
                      pathname === to ? "active-link" : ""
                    }`}
                    onClick={toggleMenu}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <article className="pt-50 mt-4">
            <nav className="navbar navbar-dark bg-transparent">
              <div className="">
                <div className="">
                  <p
                    className="mt-5 pt-4  border-top"
                    style={{
                      color: "#cecece",
                      width: "90vw",
                    }}
                  >
                    Socials
                  </p>
                  <ul className="navbar-social d-flex gap-4 text-white">
                    <li className="nav-item">
                      <a
                        className="nav-link cursor-pointer"
                        href="https://www.instagram.com/_creativepulse_"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Instagram
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link cursor-pointer"
                        href="https://x.com/kingsle_daniels"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Twitter
                      </a>
                    </li>{" "}
                    <li className="nav-item">
                      <a
                        className="nav-link cursor-pointer"
                        href="https://www.instagram.com/_creativepulse_"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Linkedin
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </nav>
          </article>
        </div>

        {/* ===== BACKDROP ===== */}
        {menuOpen && (
          <div
            onClick={toggleMenu}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              width: "100vw",
              height: "100vh",
              backgroundColor: "rgba(0,0,0,0.5)",
              zIndex: 1040,
            }}
            className="d-lg-none"
          />
        )}
      </>
      <section
        className="contact-wrapper  text-light"
        style={{ backgroundColor: "#0B0B0B" }}
      >
        <div className="contact-content container text-center">
          <article>
            <p>Contact me</p>
            <Fade direction="up" delay={2000} triggerOnce>
              <h1 className="hero-heading  contact-email">
                <a
                  href="mailto:ekwosk@gmail.com"
                  className="text-decoration-none text-light"
                >
                  <span className="contact-email-web">
                    EkwosK
                    <br />
                    @gmail.com
                  </span>
                  <span className="contact-email-mobile">
                    EkwosK@
                    <br />
                    gmail.com
                  </span>
                </a>
              </h1>
            </Fade>
          </article>

          <article className="contact-socials">
            <p>connect with me on socials</p>
            <ul className="text-center socials-list">
              <Fade direction="up" delay={2200} triggerOnce>
                <li>
                  <h1 className="hero-heading social-media-list">
                    <a
                      href="https://x.com/kingsle_daniels"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-light"
                    >
                      <span>Twitter</span>
                    </a>
                  </h1>
                </li>
                <li>
                  <h1 className="hero-heading social-media-list">
                    <a
                      href="https://www.instagram.com/_creativepulse_"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-light"
                    >
                      <span>Instagram</span>
                    </a>
                  </h1>
                </li>
                <li>
                  <h1 className="hero-heading social-media-list">
                    <a
                      href="https://www.linkedin.com/in/kingsley-ekwos-5b65b628a"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-decoration-none text-light"
                    >
                      <span>LinkedIn</span>
                    </a>
                  </h1>
                </li>
              </Fade>
            </ul>
          </article>
        </div>

        <footer className="contact-footer">
          <nav className="navbar navbar-dark bg-transparent">
            <div className="container d-flex justify-content-between align-items-center">
              <span className="nav-header">Ekwos Kingsley</span>

              {/* <span className="nav-header">Product Designer</span> */}

              <ul className="d-flex gap-4 m-0 p-0">
                <li className="nav-item">
                  <a
                    href="https://www.instagram.com/_creativepulse_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link-2 cursor-pointer"
                  >
                    Instagram
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    href="https://x.com/kingsle_daniels"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link-2 cursor-pointer "
                  >
                    Twitter
                  </a>
                </li>
                <li className="nav-item">
                  <a
                    href="https://www.instagram.com/_creativepulse_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="nav-link-2 cursor-pointer"
                  >
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </footer>

        <article className="container pt-50 footer-mobile-social">
          <nav className="navbar navbar-dark bg-transparent">
            <div className="container">
              <div className="footer-mobile-details"></div>

              <div className="nav-text ">
                <p
                  className="mt-5"
                  style={{
                    color: "#cecece",
                  }}
                >
                  Socials
                </p>
                <ul className="text-center d-flex gap-4 socials-link">
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="https://www.instagram.com/_creativepulse_"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </li>
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="https://x.com/kingsle_daniels"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Twitter
                    </a>
                  </li>{" "}
                  <li className="nav-item">
                    <a
                      className="nav-link"
                      href="https://www.instagram.com/_creativepulse_"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Linkedin
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </article>
      </section>
    </>
  );
};

export default Contact;
