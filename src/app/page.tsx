"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   DATA
───────────────────────────────────────── */
const skills = [
  {
    name: "Python Programming",
    icon: "🐍",
    level: 90,
    tags: ["Data Analysis", "Predictive Modeling", "Pandas", "Automation"],
  },
  {
    name: "Machine Learning",
    icon: "🤖",
    level: 86,
    tags: ["Classification", "Regression", "Feature Engineering", "Model Evaluation"],
  },
  {
    name: "PHP & Java",
    icon: "🐘",
    level: 88,
    tags: ["PHP", "Server-Side Dev", "Java", "Web Applications"],
  },
  {
    name: "Web Development",
    icon: "🎨",
    level: 90,
    tags: ["HTML", "CSS", "JavaScript", "Interface Prototyping"],
  },
  {
    name: "Databases & SQL",
    icon: "🗄️",
    level: 88,
    tags: ["SQL", "MySQL", "SQLite", "Star Schema"],
  },
  {
    name: "Data Analysis & BI",
    icon: "📊",
    level: 86,
    tags: ["R (RStudio)", "Power BI", "Tableau", "SPSS"],
  },
];

const experiences = [
  {
    company: "Assurex e-Consultants",
    role: "Team Leader",
    duration: "4 September 2023 – Present",
    current: true,
    points: [
      "Use Python and SQL to analyse data for technical research projects.",
      "Develop PHP web pages and prototype user interfaces with HTML, CSS and JavaScript.",
      "Review technical reports, flag errors in the analysis and explain corrections to writers.",
      "Check revised drafts for recurring errors and report on the quality of the team's work.",
    ],
    skills: [
      "Python",
      "SQL",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
      "Technical Report Review",
      "Quality Assurance",
    ],
  },
  {
    company: "Royal Content Research and Services",
    role: "Team Leader",
    duration: "11 Months",
    current: false,
    points: [
      "Led a team working on programming projects involving Python, Java and R.",
      "Used PHP for server-side development and HTML, CSS and JavaScript for the front end.",
    ],
    skills: [
      "Python",
      "Java",
      "R (RStudio)",
      "PHP",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    company: "Comval IT Solutions",
    role: "Trainee Developer",
    duration: "7 Months",
    current: false,
    points: [
      "Assisted with PHP development, wrote web content and helped coordinate project bids.",
    ],
    skills: [
      "PHP",
      "Web Content",
      "Project Bid Coordination",
    ],
  },
];

const education = [
  {
    icon: "🎓",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Greater Kolkata College of Engineering and Management",
    period: "2019 – 2022",
    board: "MAKAUT",
    grade: "CGPA: 9.20",
  },
  {
    icon: "📚",
    degree: "Diploma in Computer Science and Technology",
    school: "South Calcutta Polytechnic",
    period: "2016 – 2019",
    board: "WBSCTE",
    grade: "78.46%",
  },
];

/* ─────────────────────────────────────────
   HOOKS
───────────────────────────────────────── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = document.querySelectorAll(".reveal");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/* ─────────────────────────────────────────
   SKILL BAR COMPONENT
───────────────────────────────────────── */
function SkillBar({ level }: { level: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 200);
        }
      },
      { threshold: 0.5 }
    );
    if (barRef.current) observer.observe(barRef.current);
    return () => observer.disconnect();
  }, [level]);

  return (
    <div ref={barRef} className="skill-bar-bg">
      <div
        className="skill-bar-fill"
        style={{
          width: `${width}%`,
          transition: "width 1.5s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function Home() {
  useScrollReveal();
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="navbar-logo">Banani S.</div>
        <ul className="navbar-links">
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact" className="navbar-cta">Contact</a></li>
        </ul>
        {/* Hamburger */}
        <button
          className={`hamburger ${menuOpen ? "active" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Menu Overlay & Backdrop */}
      {menuOpen && (
        <>
          <div
            className="mobile-backdrop"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className="mobile-menu open">
            {["about", "skills", "experience", "education", "projects", "contact"].map((s) => (
              <a
                key={s}
                href={`#${s}`}
                onClick={closeMenu}
                className={s === "contact" ? "mobile-menu-cta" : "mobile-menu-link"}
              >
                {s}
              </a>
            ))}
          </div>
        </>
      )}

      {/* ── HERO ── */}
      <section className="hero" id="home">
        <div className="hero-pattern" />
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-blob hero-blob-3" />

        <div className="hero-content">
          {/* Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for Opportunities
            </div>

            <h1 className="hero-name">Banani Shewly</h1>

            <p className="hero-title">
              🚀 Python &amp; Machine Learning Developer · Team Leader
            </p>

            <p className="hero-desc">
              Python developer and team leader with expertise in machine
              learning and data analysis. Experienced in preparing datasets,
              training and evaluating predictive models, and explaining results
              in technical reports.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">
                💌 Get In Touch
              </a>
              <a href="#experience" className="btn-secondary">
                📄 View Experience
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-number">4+</div>
                <div className="stat-label">Years Exp.</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">3</div>
                <div className="stat-label">Companies</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">8+</div>
                <div className="stat-label">Tech Skills</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">9.20</div>
                <div className="stat-label">B.Tech CGPA</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-bg" />
              <div className="hero-image-ring" />
              <div className="hero-image-ring-2" />
              <div className="hero-image-ring-3" />
              {/* Sparkle dots — animate on hover via CSS */}
              <div className="sparkle sparkle-1" />
              <div className="sparkle sparkle-2" />
              <div className="sparkle sparkle-3" />
              <div className="sparkle sparkle-4" />
              <Image
                src="/profile.jpg"
                alt="Banani Shewly — Python & Machine Learning Developer"
                width={344}
                height={344}
                className="hero-img"
                priority
              />
              <div className="orbit-icon orbit-icon-1">🐍</div>
              <div className="orbit-icon orbit-icon-2">🤖</div>
              <div className="orbit-icon orbit-icon-3">📊</div>
              <div className="orbit-icon orbit-icon-4">🐘</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about" id="about">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">⭐ About Me</div>
            <h2 className="section-title">
              Who I <span>Am</span>
            </h2>
            <p className="section-subtitle">
              A dedicated developer with a passion for innovation and leadership.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card reveal">
              <p className="about-quote">
                &ldquo;I have a passion to do something in my life that helps me
                to increase my thoughts and knowledge. I gain confidence to
                innovate my organization&apos;s growth. I am ready to accept any
                challenge that contributes to my personal satisfaction.&rdquo;
              </p>

              <div className="about-info-list">
                <div className="about-info-item">
                  <div className="about-info-icon">📍</div>
                  <div>
                    <div className="about-info-label">Location</div>
                    <div className="about-info-text">
                      Baruipur, West Bengal, India
                    </div>
                  </div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-icon">📧</div>
                  <div>
                    <div className="about-info-label">Email</div>
                    <div className="about-info-text">
                      bananishewly@gmail.com
                    </div>
                  </div>
                </div>
                <div className="about-info-item">
                  <div className="about-info-icon">📞</div>
                  <div>
                    <div className="about-info-label">Phone</div>
                    <div className="about-info-text">+91 82404 17841</div>
                  </div>
                </div>
              </div>

              <div className="lang-badges" style={{ marginTop: "1.5rem" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", alignSelf: "center" }}>
                  🌐 Languages:
                </span>
                <span className="lang-badge">English</span>
                <span className="lang-badge">Bengali</span>
                <span className="lang-badge">Hindi</span>
              </div>
            </div>

            <div className="about-right reveal">
              <div className="about-highlight">
                <div className="about-highlight-icon">🏆</div>
                <div>
                  <div className="about-highlight-title">
                    Team Leader @ Assurex e-Consultants
                  </div>
                  <div className="about-highlight-desc">
                    Leading technical research projects since Sep 2023 — analysing
                    data with Python &amp; SQL, building PHP/JS interfaces, and
                    reviewing technical reports.
                  </div>
                </div>
              </div>

              <div className="about-highlight">
                <div className="about-highlight-icon">🤖</div>
                <div>
                  <div className="about-highlight-title">
                    Python &amp; Machine Learning Developer
                  </div>
                  <div className="about-highlight-desc">
                    Experienced in preparing datasets, feature engineering,
                    classification, regression, and training and evaluating
                    predictive models.
                  </div>
                </div>
              </div>

              <div className="about-highlight">
                <div className="about-highlight-icon">📊</div>
                <div>
                  <div className="about-highlight-title">Data &amp; BI Analyst</div>
                  <div className="about-highlight-desc">
                    Skilled in SQL, MySQL, R (RStudio), Microsoft Excel, Power BI,
                    Tableau, and SPSS for business and research analytics.
                  </div>
                </div>
              </div>

              <div className="about-highlight">
                <div className="about-highlight-icon">🎓</div>
                <div>
                  <div className="about-highlight-title">
                    B.Tech CSE Graduate
                  </div>
                  <div className="about-highlight-desc">
                    Graduated from GKCEM (MAKAUT) with CGPA 9.20. Diploma in CST
                    from South Calcutta Polytechnic with 78.46%.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="skills" id="skills">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">🛠 Technical Skills</div>
            <h2 className="section-title">
              My <span>Expertise</span>
            </h2>
            <p className="section-subtitle">
              Technologies and tools I&apos;ve mastered throughout my career.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, i) => (
              <div
                className="skill-card reveal"
                key={skill.name}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="skill-header">
                  <div className="skill-info">
                    <span className="skill-icon">{skill.icon}</span>
                    <span className="skill-name">{skill.name}</span>
                  </div>
                  <span className="skill-level">{skill.level}%</span>
                </div>

                <SkillBar level={skill.level} />

                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Extra tool badges */}
          <div
            className="reveal"
            style={{
              marginTop: "3rem",
              textAlign: "center",
            }}
          >
            <p
              style={{
                color: "var(--text-muted)",
                marginBottom: "1.25rem",
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
            >
              Also proficient in
            </p>
            <div
              style={{
                display: "flex",
                gap: "0.75rem",
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              {[
                "Microsoft Excel",
                "R (RStudio)",
                "Power BI",
                "Tableau",
                "SPSS",
                "Streamlit",
                "Scikit-Learn",
                "Technical Report Review",
                "Quality Assurance",
              ].map((tool) => (
                <span
                  key={tool}
                  style={{
                    background: "rgba(6,182,212,0.08)",
                    border: "1px solid rgba(6,182,212,0.25)",
                    color: "var(--accent-light)",
                    padding: "0.4rem 1rem",
                    borderRadius: "50px",
                    fontSize: "0.82rem",
                    fontWeight: 500,
                  }}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section className="experience" id="experience">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">💼 Work History</div>
            <h2 className="section-title">
              Professional <span>Experience</span>
            </h2>
            <p className="section-subtitle">
              Over 4 years of combined professional experience across data
              analysis, development, and team leadership.
            </p>
          </div>

          <div className="timeline">
            {experiences.map((exp, i) => (
              <div
                className="timeline-item reveal"
                key={exp.company}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="timeline-dot" />
                <div className="exp-card">
                  <div className="exp-header">
                    <div>
                      <div className="exp-company">{exp.company}</div>
                      <div className="exp-role">👤 {exp.role}</div>
                    </div>
                    <div className={`exp-duration ${exp.current ? "exp-current" : ""}`}>
                      🕐 {exp.duration} {exp.current ? "· Current" : ""}
                    </div>
                  </div>

                  <ul className="exp-points">
                    {exp.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>

                  <div className="exp-skills">
                    {exp.skills.map((s) => (
                      <span className="exp-skill-tag" key={s}>
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section className="education" id="education">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">🎓 Academic Background</div>
            <h2 className="section-title">
              My <span>Education</span>
            </h2>
            <p className="section-subtitle">
              Strong academic foundation in Computer Science &amp; Engineering.
            </p>
          </div>

          <div className="edu-grid">
            {education.map((edu, i) => (
              <div
                className="edu-card reveal"
                key={edu.degree}
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-school">{edu.school}</div>

                <div className="edu-meta">
                  <div className="edu-meta-item">📅 {edu.period}</div>
                  <div className="edu-meta-item">🏫 {edu.board}</div>
                </div>

                <div className="edu-grade">⭐ {edu.grade}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="projects" id="projects">
        <div className="section-inner">
          <div className="section-header reveal" style={{ textAlign: "center" }}>
            <div className="section-tag">🚀 My Work</div>
            <h2 className="section-title">
              Featured <span>Projects</span>
            </h2>
            <p className="section-subtitle" style={{ margin: "0 auto" }}>
              Real-world projects that showcase my technical skills.
            </p>
          </div>

          <div className="projects-stack">
            <div className="project-card project-card-featured reveal">
              <div className="project-header">
                <div className="project-icon">📈</div>
                <div>
                  <div className="project-title">
                    Intelligent Business Performance &amp; Profitability Analytics Platform
                  </div>
                  <div className="project-type">
                    End-to-End BI, Machine Learning &amp; Forecasting Platform
                  </div>
                </div>
                <span className="project-badge">Featured Project</span>
              </div>

              <p className="project-desc">
                An end-to-end retail business intelligence and predictive
                analytics platform analyzing 51,290 Global Superstore
                transactions (2011–2014). Built with a deterministic Python data
                cleaning and feature-engineering pipeline, SQLite Star Schema
                warehouse (20 validated SQL queries), 8-tier RFM customer
                segmentation, chronological SARIMA revenue forecasting (9.51%
                MAPE on 2014 holdout), a Random Forest loss-risk classifier
                (0.979 ROC-AUC), a 3-page Power BI Desktop dashboard, and a
                6-page interactive Streamlit web application tested with pytest.
              </p>

              <div className="project-meta">
                <div className="project-meta-item">📊 51,290 Transactions ($12.64M Revenue)</div>
                <div className="project-meta-item">📉 SARIMA 9.51% MAPE</div>
                <div className="project-meta-item">🤖 Random Forest 0.979 ROC-AUC</div>
                <div className="project-meta-item">🗄️ SQLite Star Schema</div>
              </div>

              <div
                style={{
                  marginTop: "1.5rem",
                  display: "flex",
                  gap: "0.6rem",
                  flexWrap: "wrap",
                }}
              >
                {[
                  "Python",
                  "Scikit-Learn",
                  "Statsmodels",
                  "SQLite / SQL",
                  "Power BI",
                  "Streamlit",
                  "Pandas",
                  "Plotly",
                ].map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: "rgba(124,58,237,0.12)",
                      border: "1px solid rgba(124,58,237,0.3)",
                      color: "var(--primary-dark)",
                      padding: "0.3rem 0.75rem",
                      borderRadius: "6px",
                      fontSize: "0.8rem",
                      fontWeight: 600,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <a
                href="https://github.com/BananiShewly79/Intelligent-Business-Performance-Analytics"
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-btn"
              >
                🔗 View Repository on GitHub
              </a>
            </div>

            <div className="projects-grid">
              <div className="project-card reveal">
                <div className="project-header">
                  <div className="project-icon">📚</div>
                  <div>
                    <div className="project-title">Library Management System</div>
                    <div className="project-type">B.Tech Software Project</div>
                  </div>
                </div>

                <p className="project-desc">
                  Built a web application to manage library records as a B.Tech
                  project at Greater Kolkata College of Engineering and
                  Management. Used PHP to handle requests from the web interface
                  and MySQL to store and retrieve records.
                </p>

                <div className="project-meta">
                  <div className="project-meta-item">🏫 GKCEM (MAKAUT)</div>
                  <div className="project-meta-item">⏱ 15 Days Duration</div>
                  <div className="project-meta-item">🐘 PHP + MySQL</div>
                </div>

                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "0.6rem",
                    flexWrap: "wrap",
                  }}
                >
                  {["PHP", "MySQL", "HTML", "CSS", "JavaScript"].map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: "rgba(124,58,237,0.12)",
                        border: "1px solid rgba(124,58,237,0.3)",
                        color: "var(--primary-dark)",
                        padding: "0.3rem 0.75rem",
                        borderRadius: "6px",
                        fontSize: "0.8rem",
                        fontWeight: 600,
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card reveal" style={{ transitionDelay: "0.1s" }}>
                <div className="project-header">
                  <div className="project-icon">🚗</div>
                  <div>
                    <div className="project-title">Car Rental System</div>
                    <div className="project-type">Diploma Software Project</div>
                  </div>
                </div>

                <p className="project-desc">
                  Developed a car rental application as a diploma project at
                  South Calcutta Polytechnic.
                </p>

                <div className="project-meta">
                  <div className="project-meta-item">🏫 South Calcutta Polytechnic</div>
                  <div className="project-meta-item">⏱ 10 Days Duration</div>
                  <div className="project-meta-item">🎓 Diploma Project</div>
                </div>

                <div
                  style={{
                    marginTop: "1.5rem",
                    display: "flex",
                    gap: "0.6rem",
                    flexWrap: "wrap",
                  }}
                >
                  {["Diploma Project", "South Calcutta Polytechnic", "Application Dev"].map(
                    (tech) => (
                      <span
                        key={tech}
                        style={{
                          background: "rgba(124,58,237,0.12)",
                          border: "1px solid rgba(124,58,237,0.3)",
                          color: "var(--primary-dark)",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "6px",
                          fontSize: "0.8rem",
                          fontWeight: 600,
                        }}
                      >
                        {tech}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section className="contact" id="contact">
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">📬 Get In Touch</div>
            <h2 className="section-title">
              Let&apos;s <span>Connect</span>
            </h2>
            <p className="section-subtitle">
              Open to new opportunities, collaborations, and exciting projects.
            </p>
          </div>

          <div className="contact-grid">
            {/* Info */}
            <div className="reveal">
              <a
                href="mailto:bananishewly@gmail.com"
                className="contact-card"
              >
                <div className="contact-icon">📧</div>
                <div>
                  <div className="contact-label">Email Address</div>
                  <div className="contact-value">
                    bananishewly@gmail.com
                  </div>
                </div>
              </a>

              <a href="tel:8240417841" className="contact-card">
                <div className="contact-icon">📞</div>
                <div>
                  <div className="contact-label">Phone Number</div>
                  <div className="contact-value">+91 8240417841</div>
                </div>
              </a>

              <div className="contact-card" style={{ cursor: "default" }}>
                <div className="contact-icon">📍</div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">
                    Baruipur, West Bengal, India
                  </div>
                </div>
              </div>

              <div className="contact-card" style={{ cursor: "default" }}>
                <div className="contact-icon">💼</div>
                <div>
                  <div className="contact-label">Current Role</div>
                  <div className="contact-value">
                    Team Leader @ Assurex e-Consultants
                  </div>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="contact-form reveal">
              <h3
                style={{
                  fontFamily: "'Outfit', sans-serif",
                  fontSize: "1.3rem",
                  fontWeight: 700,
                  marginBottom: "1.5rem",
                }}
              >
                Send a Message 💌
              </h3>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  className="form-input"
                  type="text"
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-email">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  className="form-input"
                  type="email"
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-subject">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  className="form-input"
                  type="text"
                  placeholder="Project Collaboration / Job Offer"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact-message">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="form-textarea"
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>

              <button className="form-btn" type="button">
                🚀 Send Message
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>
          Designed &amp; Built with ❤️ by{" "}
          <span>Banani Shewly</span> · {new Date().getFullYear()}
        </p>
        <p style={{ marginTop: "0.5rem" }}>
          Python &amp; Machine Learning Developer · Data Analyst · Team Leader · West Bengal, India
        </p>
      </footer>
    </>
  );
}
