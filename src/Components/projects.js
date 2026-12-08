import SplitIntro from "./SplitIntro";
import ProjectVideo from "./ProjectVideo";
import ImageLightbox from "./ImageLightbox";
import React, { useEffect, useState } from "react";

import { Link, useNavigate, useParams } from "react-router-dom";
const Projects = () => {
  const { name } = useParams();

  const navigate = useNavigate();
  useEffect(() => {
    if (name === "gameup") {
      return;
    } else if (name === "maliyo") {
      return;
    } else if (name === "dnextgen") {
      return;
    } else if (name === "memora") {
      return;
    } else if (name === "ignition") {
      return;
    } else if (name === "forthegeng") {
      return;
    } else if (name === "shutupxdance") {
      return;
    } else if (name === "lookbook") {
      return;
    } else if (name === "quickmedi") {
      return;
    } else if (name === "aquaguard") {
      return;
    } else {
      navigate("/work");
    }
  }, []);

  const websiteLinks = {
    gameup: "https://gameupacademy.com/",
    maliyo: "https://www.maliyo.com/",
    dnextgen: "https://dnextgen.org",
    forthegeng: "https://forthegengonly.com",
    memora: "",
    ignition: "",
    shutupxdance: "https://shutupxdance.com",
    lookbook: "https://lookbook-blond.vercel.app",
    quickmedi: "https://quickmedi.com",
    aquaguard: "https://aquaguard.com",
  };

  const visitWebsite = () => {
    const url = websiteLinks[name];
    console.log(url);

    if (url) {
      window.open(url, "_blank");
    }
  };

  const [showIntro, setShowIntro] = useState(true);
  const [animateOut, setAnimateOut] = useState(false);

  useEffect(() => {
    if (window.innerWidth <= 767) return; // ← add this

    const row = document.querySelector(".project-horizontal-row");
    if (!row) return;

    const handleWheel = (e) => {
      e.preventDefault();
      row.scrollLeft += e.deltaY;
    };

    row.addEventListener("wheel", handleWheel, { passive: false });
    return () => row.removeEventListener("wheel", handleWheel);
  }, [showIntro]);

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
    <section className="project-section-main-header container">
      <ImageLightbox watch={name} />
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
              {name === "gameup" ? (
                <span className="highlighted-word">Gameup</span>
              ) : name === "maliyo" ? (
                <span className="highlighted-word">Maliyo</span>
              ) : name === "dnextgen" ? (
                <span className="highlighted-word">Dnextgen</span>
              ) : name === "memora" ? (
                <span className="highlighted-word">Memora</span>
              ) : name === "ignition" ? (
                <span className="highlighted-word">Ignition</span>
              ) : name === "forthegeng" ? (
                <span className="highlighted-word">Forthegeng</span>
              ) : name === "shutupxdance" ? (
                <span className="highlighted-word">Shutupxdance</span>
              ) : name === "lookbook" ? (
                <span className="highlighted-word">Lookbook</span>
              ) : name === "quickmedi" ? (
                <span className="highlighted-word">Quickmedi</span>
              ) : name === "aquaguard" ? (
                <span className="highlighted-word">Aquaguard</span>
              ) : null}
            </h1>
          </div>
        </SplitIntro>
      )}
      <nav>
        <ul className="sidebar-list my-4 d-flex justify-content-between">
          <li className="nav-item">
            <Link
              className="nav-link d-flex align-items-centernav-active"
              aria-current="page"
            >
              <div className="d-flex align-items-center ">
                <span>Case Study</span>
              </div>
            </Link>
          </li>
          {(name === "gameup" ||
            name === "maliyo" ||
            name === "dnextgen" ||
            name === "forthegeng" ||
            name === "lookbook") && (
            <li className="nav-item project-details-list">
              <Link
                className="nav-link d-flex align-items-centernav-active"
                aria-current="page"
                onClick={visitWebsite}
              >
                <div className="d-flex align-items-center ">
                  <span>Visit Website</span>
                </div>
              </Link>
            </li>
          )}
          <li className="nav-item">
            <a
              className="nav-link d-flex align-items-centernav-active"
              style={{ cursor: "pointer" }}
              aria-current="page"
              onClick={() => navigate(-1) || "/work"}
            >
              <div className="d-flex align-items-center ">
                <span>Close</span>
              </div>
            </a>
          </li>
        </ul>
      </nav>

      {name === "gameup" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Gameup Academy</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    GameUp Academy is a learning platform that helps people
                    develop game creation skills through practical projects,
                    guided career pathways, and verified skill progression.
                    Learners build real-world experience, earn credentials, and
                    showcase their work in a professional portfolio.
                  </p>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    The experience follows one loop: Learn → Make → Prove →
                    Progress → Earn.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="https://gameupacademy.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2026</h4>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/gameup/hero.mp4"
                  poster="/videos/gameup/hero.jpg"
                  label="Gameup Academy home page"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/gameup/showcase.jpg"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/gameup/community.mp4"
                  poster="/videos/gameup/community.jpg"
                  label="Gameup Academy community globe"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/gameup/podcast.mp4"
                  poster="/videos/gameup/podcast.jpg"
                  label="Gameup Academy podcast section"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/gameup/impact.jpg"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/gameup/testimonials.mp4"
                  poster="/videos/gameup/testimonials.jpg"
                  label="Gameup Academy testimonials"
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "maliyo" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Maliyo Games</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    Since 2012, Maliyo Games has been on a mission to build
                    world-class games, develop exceptional talent, and help
                    create a thriving games industry in Africa. What started as
                    an ambitious idea in Lagos has grown into a studio working
                    across game development, global partnerships, education,
                    research, and industry development.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="https://www.maliyo.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2026</h4>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/maliyo/hero.mp4"
                  poster="/videos/maliyo/hero.jpg"
                  label="Maliyo Games home page"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/maliyo/games.jpg"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/maliyo/what-we-do.jpg"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/maliyo/contact.jpg"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "dnextgen" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">DNextgen</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    A platform that bridges the gap between skilled tech talent
                    and the businesses that need them. They connect
                    professionals with real world projects, giving them the
                    valuable hands-on experience they need to build their
                    portfolios and accelerate their careers.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="https://dnextgen.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/dnextgen/hero.mp4"
                  poster="/videos/dnextgen/hero.jpg"
                  label="DNextgen home page"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/dnextgen/Image-1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/dnextgen/services.mp4"
                  poster="/videos/dnextgen/services.jpg"
                  label="DNextgen services section"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/dnextgen/youth-stats.mp4"
                  poster="/videos/dnextgen/youth-stats.jpg"
                  label="DNextgen youth employment stats"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/dnextgen/testimonials.mp4"
                  poster="/videos/dnextgen/testimonials.jpg"
                  label="DNextgen testimonials"
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/dnextgen/Frame 25 1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/dnextgen/Desktop - 13 1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "memora" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Memora</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    Memeora is a platform built for all things memes. It’s a
                    fun, social space where you can create your own memes and
                    easily share or reshare your favorites with friends.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="#"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>

              <div className="col-md-6 col-12  project-image first-image-project">
                <img
                  src="/images/memora/Image.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/memora/Desktop - 13 1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/memora/Image-1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/memora/Image-2.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>

              {/* <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/memora/Image.png"
                  className="img-fluid w-100"
                />
              </div> */}
            </div>
          </div>
        </article>
      )}

      {name === "shutupxdance" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Shutupxdance</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    A rave that celebrates the heart of African music. they
                    exist to bring people together to have fun, chill, and
                    experience the raw energy of Afrobeat and Amapiano in its
                    purest for
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="#"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/shutupxdance/hero.mp4"
                  poster="/videos/shutupxdance/hero.jpg"
                  label="Shutupxdance home page"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/shutup/Desktop - 13 1-1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>{" "}
              {/* <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/shutup/Image-10.png"
                  className="img-fluid w-100"
                />
              </div> */}
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/shutup/Image-11.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/shutup/Image-12.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "quickmedi" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">QuickMedi</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    Quickmedi is a telehealth app designed to make healthcare
                    easier and faster. It connects you with medical
                    professionals and helps you keep track of all your health
                    records in one place.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="#"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <img
                  src="/images/Image (5).png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/medi/Image Container-1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>{" "}
              {/* <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/medi/Image-3.png"
                  className="img-fluid w-100"
                />
              </div> */}
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/medi/Image-4.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/medi/Image-5.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "lookbook" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Lookbook</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    A modeling agency built to find and manage exceptional
                    talent. They work to discover and develop the next
                    generation of talent, connecting them with clients and
                    opportunities around the globe.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="https://lookbook-blond.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/lookbook/hero.mp4"
                  poster="/videos/lookbook/hero.jpg"
                  label="Lookbook home page"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/lookbook/male-models.mp4"
                  poster="/videos/lookbook/male-models.jpg"
                  label="Lookbook male models page"
                />
              </div>{" "}
              {/* <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/lookbook/Image-2.png"
                  className="img-fluid w-100"
                />
              </div> */}
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/lookbook/Image-3.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/lookbook/female-models.mp4"
                  poster="/videos/lookbook/female-models.jpg"
                  label="Lookbook female models page"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/lookbook/Image-5.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>{" "}
              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/lookbook/model-portfolio.mp4"
                  poster="/videos/lookbook/model-portfolio.jpg"
                  label="Lookbook model portfolio"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/lookbook/Image-6.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "forthegeng" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Forthegeng</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    Forthegangonly is an American streetwear brand that designs
                    and create clothing for the next generation, blending
                    authentic style with a modern, urban edge.
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="https://forthegengonly.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <img
                  src="/images/Image (3).png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/geng/Desktop - 13 1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>{" "}
              {/* <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/geng/Image-7.png"
                  className="img-fluid w-100"
                />
              </div> */}
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/geng/Image-8.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/geng/Image-9.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}

      {name === "aquaguard" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Aqua Guard</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    An organization dedicated to preserving the health of our
                    oceans and protecting aquatic life. to ensure that marine
                    ecosystems thrive for generations to come
                  </p>
                </div>
                <div className="mt-4 go-to-website">
                  <a
                    href="#"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <ProjectVideo
                  src="/videos/aquaguard/hero1.mp4"
                  poster="/videos/aquaguard/hero1.jpg"
                  label="Aqua Guard home page"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/aquaguard/voices.mp4"
                  poster="/videos/aquaguard/voices.jpg"
                  label="Aqua Guard testimonials section"
                />
              </div>{" "}
              <div className="col-md-6 col-12  project-image">
                <ProjectVideo
                  src="/videos/aquaguard/donate.mp4"
                  poster="/videos/aquaguard/donate.jpg"
                  label="Aqua Guard donate section"
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/aqua/Image-2.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              {/* <div className="col-md-6 col-12  project-image">
                <img src="/images/aqua/Image.png" className="img-fluid w-100" />
              </div> */}
            </div>
          </div>
        </article>
      )}

      {name === "ignition" && (
        <article className="project-horizontal pt-5">
          <div>
            <div className="d-flex gap-3 project-horizontal-row">
              <div
                className="col-md-6 col-12 project-text"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  marginRight: "1.2rem",
                }}
              >
                <div>
                  <h1 className="mb-4">Ignition</h1>
                  <p
                    style={{
                      lineHeight: "2rem",
                    }}
                  >
                    A smart car app that puts you in the driver's seat. It keeps
                    you informed about your car's health and provides real-time
                    data, giving you total control of your car and helps you
                    stay updated on your vehicle's health
                  </p>
                </div>

                <div className="mt-4 go-to-website">
                  <a
                    href="#"
                    style={{
                      textDecoration: "underline",
                    }}
                  >
                    Visit Website
                  </a>
                </div>
                <div className="about-project-details">
                  <div
                    style={{
                      borderBottom: "1px solid #cecece",
                    }}
                    className="pb-3"
                  >
                    <h2 className="mt-5">About Project</h2>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Role</h4> <h4>Designer</h4>
                  </div>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      borderBottom: "1px solid #cecece",
                    }}
                    className="mt-4 pb-4"
                  >
                    <h4>Year</h4> <h4>2025</h4>
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12  project-image first-image-project">
                <img
                  src="/images/ignition.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image ">
                <img
                  src="/images/ignition/Image Container.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>{" "}
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/ignition/Image-1.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
              <div className="col-md-6 col-12  project-image">
                <img
                  src="/images/ignition/Image.png"
                  className="img-fluid w-100"
                  alt="..."
                />
              </div>
            </div>
          </div>
        </article>
      )}
    </section>
  );
};

export default Projects;
