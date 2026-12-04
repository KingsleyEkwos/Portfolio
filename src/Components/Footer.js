import React from "react";
import { useLocation } from "react-router-dom";

const Footer = () => {
  const location = useLocation();

  const { pathname } = location;
  return (
    <section
      className="text-light"
      style={{
        backgroundColor: "black",
      }}
    >
      <article className="container text-light pt-50 ">
        <h1 className="footer-header-text">Let's Connect</h1>
        <div className="footer-border"></div>{" "}
        <div
          className="mt-5 mb-5"
          style={{
            paddingTop: "1rem",
          }}
        >
          <div className="d-flex gap-4 contact-buttons">
            <button
              className="btn px-5 navbar-btn-started border rounded-5 email-footer-button"
              style={{
                color: "#fff",
                paddingTop: "1.3rem",
                paddingBottom: "1.3rem",
                whiteSpace: "nowrap",
              }}
            >
              <a
                href="mailto:ekwosk@gmail.com"
                className="text-decoration-none text-light"
              >
                Ekwosk@gmail.com
              </a>
            </button>

            <a
              href="tel:+2347016413287"
              className="btn px-5 navbar-btn-started border rounded-5 phone-footer-button text-decoration-none"
              style={{
                color: "#cecece",
                whiteSpace: "nowrap",
                paddingTop: "1.3rem",
                paddingBottom: "1.3rem",
                display: "inline-block",
              }}
            >
              +234 7016413287
            </a>
          </div>
        </div>
      </article>

      <article className="container pt-50 footer-mobile-social">
        <nav className="navbar navbar-dark bg-transparent">
          <div className="container">
            <div className="footer-mobile-details">
              <p>
                <span className="nav-header">Ekwos Kingsley</span>
              </p>
              {/* <p className="mb-5">
                <span className="nav-header text-light ">
                  Product Designer{" "}
                </span>
              </p> */}
            </div>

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
            {/* <div
              className="offcanvas offcanvas-end text-bg-dark"
              tabIndex="-1"
              id="offcanvasDarkNavbar"
              aria-labelledby="offcanvasDarkNavbarLabel"
            >
              <div className="offcanvas-header">
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              </div>
              <div className="offcanvas-body">
                <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" aria-current="page" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#About me">
                      About me
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#Portfolio">
                      Portfolio
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#Contact">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div> */}
          </div>
        </nav>
      </article>
      <article className="container pt-50 footer-web-social">
        <nav className="navbar navbar-dark bg-transparent">
          <div className="container  ">
            <a className="d-flex align-items-center text-light">
              <span className="nav-header">Ekwos Kingsley</span>
            </a>{" "}
            {/* <a className="d-flex align-items-center justify-center">
              <span className="nav-header text-light">Product Designer </span>
            </a> */}
            <div className="nav-text ">
              <ul className="text-center d-flex gap-4">
                <li className="nav-item cursor-pointer">
                  <a
                    className="nav-link"
                    href="https://www.instagram.com/_creativepulse_"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Instagram
                  </a>
                </li>
                <li className="nav-item cursor-pointer">
                  <a
                    className="nav-link"
                    href="https://x.com/kingsle_daniels"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Twitter
                  </a>
                </li>{" "}
                <li className="nav-item cursor-pointer">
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
            {/* <div
              className="offcanvas offcanvas-end text-bg-dark"
              tabIndex="-1"
              id="offcanvasDarkNavbar"
              aria-labelledby="offcanvasDarkNavbarLabel"
            >
              <div className="offcanvas-header">
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  data-bs-dismiss="offcanvas"
                  aria-label="Close"
                ></button>
              </div>
              <div className="offcanvas-body">
                <ul className="navbar-nav justify-content-end flex-grow-1 pe-3">
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" aria-current="page" href="#">
                      Home
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#About me">
                      About me
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#Portfolio">
                      Portfolio
                    </a>
                  </li>
                  <li className="nav-item" data-bs-dismiss="offcanvas">
                    <a className="nav-link" href="#Contact">
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
            </div> */}
          </div>
        </nav>
      </article>
    </section>
  );
};

export default Footer;
