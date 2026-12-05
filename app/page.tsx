"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import {
  projects,
  resume,
  certificates,
  skills,
  roles,
  navLinks,
  services,
  contactInfo,
} from "./data";
import "./globals.css";

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeNav, setActiveNav] = useState("");
  const [modalProject, setModalProject] = useState<(typeof projects)[0] | null>(
    null,
  );
  const [filter, setFilter] = useState("All");
  const [toast, setToast] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const toastTimer = useRef<NodeJS.Timeout | null>(null);
  const typeTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const delay = deleting ? 50 : 150;
    typeTimer.current = setTimeout(() => {
      if (!deleting) {
        if (charIndex < currentRole.length) setCharIndex(charIndex + 1);
        else setTimeout(() => setDeleting(true), 1500);
      } else {
        if (charIndex > 0) setCharIndex(charIndex - 1);
        else {
          setDeleting(false);
          setRoleIndex((roleIndex + 1) % roles.length);
        }
      }
    }, delay);
    return () => {
      if (typeTimer.current) clearTimeout(typeTimer.current);
    };
  }, [charIndex, deleting, roleIndex]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((id) => document.getElementById(id));
      const scrollPos = window.scrollY + 100;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActiveNav(navLinks[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        }),
      { threshold: 0.1 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2300);
  }, []);

  const copyEmail = () => {
    navigator.clipboard
      .writeText(contactInfo.email)
      .then(() => showToast("Email copied!"));
  };

  const copyPhone = () => {
    navigator.clipboard
      .writeText(contactInfo.phone)
      .then(() => showToast("Phone copied!"));
  };

  const projectTags = [
    "All",
    ...Array.from(new Set(projects.flatMap((p) => p.g))),
  ];
  const filteredProjects =
    filter === "All" ? projects : projects.filter((p) => p.g.includes(filter));

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    showToast("Message sent!");
    (e.target as HTMLFormElement).reset();
  };

  return (
    <>
      <div className="mesh-bg" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <header className="nav">
        <a className="brand" href="#top">
          CM.
        </a>
        <nav className="links">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link}`}
              className={activeNav === link ? "on" : ""}
              onClick={() => setActiveNav(link)}
            >
              {link[0].toUpperCase() + link.slice(1)}
            </a>
          ))}
        </nav>
        <button
          className="sm"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        >
          {theme === "light" ? "Dark" : "Light"}
        </button>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="hero-photo-wrap">
            <img
              className="hero-photo"
              src="/images/hero-photo.png"
              alt="Hero"
            />
          </div>
          <div
            className="status-badge"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            <span className="dot" />
            <span>Available for opportunities</span>
          </div>
          <h1>
            Chris Mary
            <br />
            <span className="gradient-text">B. Mariscotes</span>
          </h1>
          <div className="role-container">
            <span className="role">
              {roles[roleIndex].substring(0, charIndex)}
              <span className="cursor" />
            </span>
          </div>
          <p className="tag">
            BSIT student with skills in web development, web design, IT support,
            and graphic design. Passionate about building clear, responsive, and
            user-friendly digital experiences.
          </p>
          <div className="cta">
            <a href="#projects" className="btn p">
              View Projects
            </a>
            <a href="#contact" className="btn">
              Contact Me
            </a>
            <a href="#resume" className="btn">
              View Resume
            </a>
          </div>
          <div
            className="scroll-indicator"
            onClick={() =>
              document
                .getElementById("about")
                ?.scrollIntoView({ behavior: "smooth" })
            }
          >
            Scroll
          </div>
        </section>

        {/* About */}
        <section id="about" className="reveal">
          <h2>About Me</h2>
          <div className="ab">
            <div className="avatar-wrap">
              <div className="avatar">
                <img
                  src="/images/about-avatar.jpg"
                  alt="Chris Mary"
                  width={280}
                  height={280}
                />
              </div>
              <div className="avatar-ring" />
            </div>
            <div>
              <p>
                I am Chris Mary B. Mariscotes, a BSIT student with an interest
                in web development, web design, and IT support. Hardworking,
                adaptable, and creative, with problem-solving and communication
                skills.
              </p>
              <p style={{ marginTop: 16 }}>
                I enjoy building clear, responsive, and user-friendly digital
                experiences while continuing to develop technical skills and
                contribute to collaborative teams. My experience includes data
                entry at DENR and multiple school projects in UI/UX design and
                mobile development.
              </p>
              <ul className="chips">
                {skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="reveal">
          <h2>Services</h2>
          <div className="cards">
            {services.map((svc) => (
              <div
                className="card"
                key={svc.title}
                onClick={() =>
                  showToast(`${svc.title} — Contact me for details!`)
                }
              >
                <div style={{ fontSize: "2rem", marginBottom: 12 }}>
                  {svc.icon}
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Background */}
        <section id="background" className="reveal">
          <h2>Background</h2>
          <p style={{ color: "var(--mu)", marginBottom: 24, maxWidth: "60ch" }}>
            My journey into tech started with a curiosity for how apps and
            websites are built. That curiosity led me to pursue a degree in
            Information Technology, where I am building a foundation in
            programming, design, and software development.
          </p>
          <div className="tl">
            {resume.Education.map(([year, degree, school, desc], i) => (
              <li key={i}>
                <small>{year}</small>
                <h3>{degree}</h3>
                <b>{school}</b>
                <p>{desc}</p>
              </li>
            ))}
            {resume.Experience.map(([year, title, place, desc], i) => (
              <li key={`exp-${i}`}>
                <small>{year}</small>
                <h3>{title}</h3>
                <b>{place}</b>
                <p>{desc}</p>
              </li>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="reveal">
          <div className="row">
            <h2>Projects</h2>
          </div>
          <div className="fl">
            {projectTags.map((tag) => (
              <button
                key={tag}
                className={`pill ${filter === tag ? "on" : ""}`}
                onClick={() => setFilter(tag)}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="cards">
            {filteredProjects.map((project) => (
              <div
                className="card"
                key={project.t}
                onClick={() => setModalProject(project)}
              >
                <div
                  style={{
                    marginBottom: 16,
                    borderRadius: 12,
                    overflow: "hidden",
                    background: "var(--bg)",
                  }}
                >
                  <img
                    src={project.img}
                    alt={project.t}
                    style={{ width: "100%", height: 200, objectFit: "contain" }}
                  />
                </div>
                <h3>{project.t}</h3>
                <p>{project.s}</p>
                <ul className="chips">
                  {project.k.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Resume */}
        <section id="resume" className="reveal">
          <div className="row">
            <h2>Resume</h2>
            <a
              href="/resume.pdf"
              download
              className="btn"
              style={{ margin: 0 }}
            >
              Download Resume
            </a>
          </div>
          <div className="tl">
            {[...resume.Experience, ...resume.Education].map(
              ([year, title, place, desc], i) => (
                <li key={i}>
                  <small>{year}</small>
                  <h3>{title}</h3>
                  <b>{place}</b>
                  <p>{desc}</p>
                </li>
              ),
            )}
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates" className="reveal">
          <h2>Certificates</h2>
          <div className="cards">
            {certificates.map(([title, issuer, year]) => (
              <div
                className="card"
                key={title}
                onClick={() => showToast(`${title} — ${issuer}`)}
              >
                <h3>{title}</h3>
                <p>
                  <strong>{issuer}</strong>
                </p>
                <p style={{ color: "var(--ac)" }}>{year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="reveal">
          <h2>Contact</h2>
          <div className="cg">
            <div className="contact-info">
              <p>Let&apos;s work together!</p>
              <p>
                <strong>Email:</strong>{" "}
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </p>
              <p>
                <strong>Phone:</strong>{" "}
                <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>
              </p>
              <p>
                <strong>Location:</strong> {contactInfo.location}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  marginTop: 16,
                }}
              >
                <button className="btn" onClick={copyEmail}>
                  Copy Email
                </button>
                <button className="btn" onClick={copyPhone}>
                  Copy Phone
                </button>
                <a href="#resume" className="btn">
                  View Resume
                </a>
              </div>
            </div>
            <form onSubmit={handleContactSubmit}>
              <label>
                Name
                <input type="text" placeholder="Your name" required />
              </label>
              <label>
                Email
                <input type="email" placeholder="your@email.com" required />
              </label>
              <label>
                Message
                <textarea rows={4} placeholder="Your message..." required />
              </label>
              <button type="submit" className="btn p">
                Send Message
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <p>
          &copy; {new Date().getFullYear()} Chris Mary B. Mariscotes. All rights
          reserved.
        </p>
        <p style={{ marginTop: 8, fontSize: "0.8rem" }}>
          <a
            href={`mailto:${contactInfo.email}`}
            style={{ color: "var(--mu)", textDecoration: "none" }}
          >
            Email
          </a>{" "}
          |{" "}
          <a
            href={`tel:${contactInfo.phone}`}
            style={{ color: "var(--mu)", textDecoration: "none" }}
          >
            Phone
          </a>{" "}
          |{" "}
          <a
            href="/resume.pdf"
            download
            style={{ color: "var(--mu)", textDecoration: "none" }}
          >
            Resume
          </a>
        </p>
      </footer>

      {/* Modal */}
      {modalProject && (
        <div className="ov active" onClick={() => setModalProject(null)}>
          <div className="md" onClick={(e) => e.stopPropagation()}>
            <button className="btn x" onClick={() => setModalProject(null)}>
              &#x2715;
            </button>
            <h3>{modalProject.t}</h3>
            <div
              style={{
                marginBottom: 16,
                borderRadius: 12,
                overflow: "hidden",
                background: "var(--bg)",
              }}
            >
              <img
                src={modalProject.img}
                alt={modalProject.t}
                style={{ width: "100%", height: 240, objectFit: "contain" }}
              />
            </div>
            <p>{modalProject.d}</p>
            <ul className="chips" style={{ marginTop: 16 }}>
              {modalProject.k.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <div className={`toast ${toast ? "s" : ""}`}>{toast}</div>
    </>
  );
}
