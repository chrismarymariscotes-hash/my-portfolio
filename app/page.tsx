"use client";

import { useState, useEffect } from "react";

const RESUME_URL = "/resume.pdf";
const RESUME_FILENAME = "Chris-Mary-Mariscotes-Resume.pdf";

const navItems = [
  "about",
  "services",
  "background",
  "projects",
  "resume",
  "certificates",
  "contact",
];

const roles = [
  "Web Developer",
  "Web Designer",
  "UI/UX Designer",
  "IT Support",
  "Graphic Designer",
];

const services = [
  {
    title: "Web Development",
    description:
      "Building responsive and functional websites using modern technologies.",
  },
  {
    title: "Web Design",
    description:
      "Crafting beautiful and intuitive web interfaces and experiences.",
  },
  {
    title: "UI/UX Design",
    description:
      "Designing user-centered interfaces and improving user experiences.",
  },
  {
    title: "IT Support",
    description:
      "Providing technical support and troubleshooting for IT systems.",
  },
  {
    title: "Graphic Design",
    description: "Creating visual content and graphics for branding and media.",
  },
];

const education = [
  {
    degree: "BSIT",
    school: "Holy Cross of Davao College",
    year: "2025–2029",
  },
  {
    degree: "Senior High STEM",
    school: "Philippine Academy of Sakya Davao Inc.",
    year: "2025",
  },
  {
    degree: "Junior High",
    school: "Emilio Ramos National High School",
    year: "2023",
  },
  {
    degree: "Elementary",
    school: "V.L. Angliongto Sr. Elementary School",
    year: "2019",
  },
];

const experience = [
  {
    role: "OJT at DENR",
    description: "Data entry, administrative IT support",
    year: "2025",
  },
];

const projects = [
  {
    id: 1,
    title: "Time Tracker",
    category: "Web Application",
    image: "/project1_time_tracker.jpg",
    description:
      "A time tracking application to monitor work hours and productivity.",
  },
  {
    id: 2,
    title: "Study Ta Bai",
    category: "Web Application",
    image: "/project2_study_ta_bai.png",
    description: "A study companion web app for students.",
  },
  {
    id: 3,
    title: "Pop It",
    category: "Web Application",
    image: "/project3_pop_it.jpg",
    description: "An interactive web-based pop-it game.",
  },
  {
    id: 4,
    title: "E-Commerce",
    category: "Web Application",
    image: "/project4_ecommerce.jpg",
    description:
      "An e-commerce website with product listings and cart functionality.",
  },
];

const certificates = [
  {
    title: "JavaScript Essentials 1",
    issuer: "Cisco Networking Academy / JS Institute",
    year: "2025",
  },
  {
    title: "Cisco Networking Academy Certificate",
    issuer: "Cisco Networking Academy",
    year: "2025",
  },
];

const contactInfo = {
  phone: "09854213006",
  email: "chrismarymariscotes12@gmail.com",
  location: "Davao City, Philippines",
};

export default function Home() {
  const [darkMode, setDarkMode] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[0] | null
  >(null);

  const [toast, setToast] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };

    window.addEventListener("keydown", onKey);

    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const copyText = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} copied to clipboard!`);
    } catch {
      showToast("Unable to copy. Please try again.");
    }
  };

  return (
    <main className="main-wrapper">
      {toast && <div className="toast">{toast}</div>}

      {/* HEADER */}
      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container nav-container">
          <a href="#hero" className="logo">
            CMBM
          </a>

          <nav className={`site-nav ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item}`}
                className="nav-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              className="theme-toggle"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀" : "☾"}
            </button>

            <button
              className="menu-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-photo-wrap">
          <img src="/hero-photo.jpg" alt="Chris Mary" className="hero-photo" />
        </div>

        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Chris Mary <span className="hero-name">B. Mariscotes</span>
            </h1>

            <p className="hero-role">{roles[roleIndex]}</p>

            <div className="hero-buttons">
              <a href="#resume" className="btn-primary">
                View Resume
              </a>

              <a href="#contact" className="btn-secondary">
                Contact Me
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-avatar-wrap">
              <img
                src="/about-avatar.jpg"
                alt="Avatar"
                className="about-avatar"
              />
            </div>

            <div className="about-text">
              <h2>About Me</h2>

              <p>
                I am Chris Mary B. Mariscotes, an IT student and aspiring web
                developer based in Davao City, Philippines. I enjoy creating
                beautiful, functional websites and applications. I am passionate
                about learning new technologies and improving my skills in web
                development, design, and IT support.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="services-section">
        <div className="container">
          <h2>Services</h2>

          <div className="services-grid">
            {services.map((service) => (
              <div
                key={service.title}
                className="card service-card"
                onClick={() => showToast(`Selected service: ${service.title}`)}
              >
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BACKGROUND */}
      <section id="background" className="background-section">
        <div className="container">
          <h2>Background</h2>

          <div className="background-grid">
            <div className="background-group">
              <h3>Education</h3>

              <div className="timeline">
                {education.map((edu) => (
                  <div key={edu.school} className="timeline-item">
                    <div className="timeline-year">{edu.year}</div>

                    <div className="timeline-content">
                      <h4>{edu.degree}</h4>
                      <p>{edu.school}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="background-group">
              <h3>Experience</h3>

              <div className="timeline">
                {experience.map((exp) => (
                  <div key={exp.role} className="timeline-item">
                    <div className="timeline-year">{exp.year}</div>

                    <div className="timeline-content">
                      <h4>{exp.role}</h4>
                      <p>{exp.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="projects-section">
        <div className="container">
          <h2>Projects</h2>

          <div className="projects-grid">
            {projects.map((project) => (
              <div
                key={project.id}
                className="card project-card"
                onClick={() => setSelectedProject(project)}
              >
                <div className="project-image-wrap">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="project-image"
                  />
                </div>

                <div className="project-info">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME */}
      <section id="resume" className="resume-section">
        <div className="container">
          <h2>Resume</h2>

          <p>
            Download my resume to learn more about my experience, skills, and
            background.
          </p>

          <a
            href={RESUME_URL}
            download={RESUME_FILENAME}
            className="btn-primary resume-download-btn"
          >
            Download Resume
          </a>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="certificates-section">
        <div className="container">
          <h2>Certificates</h2>

          <div className="certificates-grid">
            {certificates.map((cert) => (
              <div
                key={cert.title}
                className="card certificate-card"
                onClick={() => showToast(`Certificate: ${cert.title}`)}
              >
                <h3>{cert.title}</h3>
                <p>{cert.issuer}</p>
                <span className="cert-year">{cert.year}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">
        <div className="container">
          <h2>Contact</h2>

          <div className="contact-grid">
            <button
              className="btn-secondary"
              onClick={() => copyText(contactInfo.phone, "Phone number")}
            >
              Copy Phone
            </button>

            <button
              className="btn-secondary"
              onClick={() => copyText(contactInfo.email, "Email")}
            >
              Copy Email
            </button>

            <a
              href={RESUME_URL}
              download={RESUME_FILENAME}
              className="btn-primary contact-download-btn"
            >
              Download Resume
            </a>

            <div className="contact-location">{contactInfo.location}</div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-container">
          <p>
            © {new Date().getFullYear()} Chris Mary B. Mariscotes. All rights
            reserved.
          </p>

          <div className="footer-links">
            <a href={`mailto:${contactInfo.email}`}>Email</a>

            <a href={`tel:${contactInfo.phone}`}>Phone</a>

            <a href={RESUME_URL} download={RESUME_FILENAME}>
              Resume
            </a>
          </div>
        </div>
      </footer>

      {/* PROJECT MODAL */}
      {selectedProject && (
        <div
          className="modal-backdrop"
          onClick={() => setSelectedProject(null)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>

            <img
              src={selectedProject.image}
              alt={selectedProject.title}
              className="modal-image"
            />

            <h3>{selectedProject.title}</h3>

            <p className="modal-category">{selectedProject.category}</p>

            <p>{selectedProject.description}</p>
          </div>
        </div>
      )}
    </main>
  );
}
