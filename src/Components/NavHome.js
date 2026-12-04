import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const Nav = () => {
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
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    };
  }, [menuOpen]);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    { to: "/work", label: "Work" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <>
      <nav
        className={`navbar navbar-expand-lg py-2 fixed-top custom-navbar ${
          scrolled || menuOpen ? "bg-light shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container d-flex align-items-center justify-content-between">
          {/* Logo */}
          <Link to="/" className="d-flex align-items-center">
            <span
              className={`${
                scrolled || menuOpen
                  ? "highlighted-word-dark"
                  : "highlighted-word-dark-home"
              }`}
            >
              Kingsley is <span className="animated-word">{words[index]}</span>
            </span>

            {/* <span className="nav-header"> working</span> */}
          </Link>

          {/* Hamburger Button */}
          <button
            className={`navbar-toggler border-0 d-lg-none ${
              scrolled || menuOpen
                ? "highlighted-word-dark"
                : "highlighted-word-dark-home"
            }`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={toggleMenu}
          >
            Menu
          </button>

          {/* Desktop Menu */}

          <a className="d-flex align-items-center justify-center d-none d-lg-block">
            <span
              className={`nav-header ${
                scrolled || menuOpen ? "text-dark" : "text-white"
              }`}
            >
              Product Designer
            </span>
          </a>

          <div className="nav-text  d-none d-lg-block">
            <ul className="text-center d-flex gap-4 text-light">
              <li className="nav-item ">
                <Link
                  to="/"
                  className={`nav-link ${scrolled || menuOpen ? "text-dark" : "text-white"} ${
                    pathname === "/" ? "active" : ""
                  }`}
                >
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  to="/work"
                  className={`nav-link ${scrolled || menuOpen ? "text-dark" : "text-white"} ${
                    pathname === "/work" ? "active" : ""
                  }`}
                >
                  Work
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/about"
                  className={`nav-link ${scrolled || menuOpen ? "text-dark" : "text-white"} ${
                    pathname === "/about" ? "active" : ""
                  }`}
                >
                  About
                </Link>
              </li>

              <li className="nav-item">
                <Link
                  to="/contact"
                  className={`nav-link ${scrolled || menuOpen ? "text-dark" : "text-white"} ${
                    pathname === "/contact" ? "active" : ""
                  }`}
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

        <article className="">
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
                    <a className="nav-link">Instagram</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link">Twitter</a>
                  </li>{" "}
                  <li className="nav-item">
                    <a className="nav-link">Linkedin</a>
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
  );
};

export default Nav;
