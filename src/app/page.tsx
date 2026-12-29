"use client";

import Image from "next/image";
import { FormEvent, useEffect, useRef, useState } from "react";

/* ─────────────────────────────────────────
   MONOCHROME / VIOLET VECTOR ICONS
───────────────────────────────────────── */
function IconTerminal({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="4 17 10 11 4 5" />
      <line x1="12" y1="19" x2="20" y2="19" />
    </svg>
  );
}

function IconCpu({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="14" x2="23" y2="14" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="14" x2="4" y2="14" />
    </svg>
  );
}

function IconBarChart({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  );
}

function IconCode({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function IconDatabase({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
    </svg>
  );
}

function IconLayers({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  );
}

function IconBriefcase({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function IconGraduationCap({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function IconBookOpen({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function IconMapPin({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function IconMail({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function IconPhone({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconGlobe({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function IconClock({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function IconCalendar({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );
}

function IconAward({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  );
}

function IconTrendingUp({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function IconExternalLink({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function IconSend({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  );
}

function IconUser({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function IconFolderCode({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z" />
      <path d="m10 10-2 2 2 2" />
      <path d="m14 14 2-2-2-2" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   PORTFOLIO DATA (PRESERVED VERBATIM)
───────────────────────────────────────── */
type SkillIconKey = "terminal" | "cpu" | "code" | "layers" | "database" | "chart";

const skills: {
  name: string;
  iconKey: SkillIconKey;
  level: number;
  tags: string[];
}[] = [
  {
    name: "Python Programming",
    iconKey: "terminal",
    level: 90,
    tags: ["Data Analysis", "Predictive Modeling", "Pandas", "Automation"],
  },
  {
    name: "Machine Learning",
    iconKey: "cpu",
    level: 86,
    tags: ["Classification", "Regression", "Feature Engineering", "Model Evaluation"],
  },
  {
    name: "PHP & Java",
    iconKey: "code",
    level: 88,
    tags: ["PHP", "Server-Side Dev", "Java", "Web Applications"],
  },
  {
    name: "Web Development",
    iconKey: "layers",
    level: 90,
    tags: ["HTML", "CSS", "JavaScript", "Interface Prototyping"],
  },
  {
    name: "Databases & SQL",
    iconKey: "database",
    level: 88,
    tags: ["SQL", "MySQL", "SQLite", "Star Schema"],
  },
  {
    name: "Data Analysis & BI",
    iconKey: "chart",
    level: 86,
    tags: ["R (RStudio)", "Power BI", "Tableau", "SPSS"],
  },
];

const extraSkills = [
  "Microsoft Excel",
  "R (RStudio)",
  "Power BI",
  "Tableau",
  "SPSS",
  "Streamlit",
  "Scikit-Learn",
  "Technical Report Review",
  "Quality Assurance",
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
    iconType: "grad" as const,
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Greater Kolkata College of Engineering and Management",
    period: "2019 – 2022",
    board: "MAKAUT",
    grade: "CGPA: 9.20",
  },
  {
    iconType: "book" as const,
    degree: "Diploma in Computer Science and Technology",
    school: "South Calcutta Polytechnic",
    period: "2016 – 2019",
    board: "WBSCTE",
    grade: "78.46%",
  },
];

/* ─────────────────────────────────────────
   HOOKS & SUBCOMPONENTS
───────────────────────────────────────── */
const SECTION_IDS = ["home", "about", "skills", "experience", "education", "projects", "contact"] as const;

function useScrollReveal() {
  useEffect(() => {
    const selector = ".reveal, .reveal-left, .reveal-right, .reveal-scale";
    const elements = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const timers: number[] = [];

    const markRevealed = (el: HTMLElement) => {
      if (el.classList.contains("visible")) return;
      el.classList.add("visible");
      const timer = window.setTimeout(() => {
        el.style.transitionDelay = "0s";
        el.classList.add("revealed");
      }, 850);
      timers.push(timer);
    };

    const revealVisibleOrPassed = () => {
      const viewportHeight = window.innerHeight || 800;
      elements.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportHeight * 0.94) {
          markRevealed(el);
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markRevealed(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    revealVisibleOrPassed();

    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealVisibleOrPassed);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, []);
}

function useScrollEffects(
  shellRef: React.RefObject<HTMLDivElement>,
  timelineRef: React.RefObject<HTMLDivElement>
) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [timelineProgress, setTimelineProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("home");

  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setScrollProgress(Math.min(Math.max(scrollY / maxScroll, 0), 1));

      if (shellRef.current) {
        shellRef.current.style.setProperty("--scroll-y", `${Math.min(scrollY, 1000)}px`);
      }

      if (timelineRef.current) {
        const rect = timelineRef.current.getBoundingClientRect();
        const triggerStart = window.innerHeight * 0.78;
        const totalDistance = Math.max(rect.height + window.innerHeight * 0.25, 1);
        const passed = triggerStart - rect.top;
        setTimelineProgress(Math.min(Math.max(passed / totalDistance, 0), 1));
      }

      const probeY = scrollY + 180;
      let current: string = "home";
      for (const id of SECTION_IDS) {
        const sectionEl = document.getElementById(id);
        if (sectionEl && sectionEl.offsetTop <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [shellRef, timelineRef]);

  return { scrollProgress, timelineProgress, activeSection };
}

function SkillIcon({ iconKey }: { iconKey: SkillIconKey }) {
  switch (iconKey) {
    case "terminal":
      return <IconTerminal size={18} />;
    case "cpu":
      return <IconCpu size={18} />;
    case "code":
      return <IconCode size={18} />;
    case "layers":
      return <IconLayers size={18} />;
    case "database":
      return <IconDatabase size={18} />;
    case "chart":
      return <IconBarChart size={18} />;
  }
}

function SkillBar({ level }: { level: number }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), 150);
        }
      },
      { threshold: 0.4 }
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
          transition: "width 1.2s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   MAIN PAGE
───────────────────────────────────────── */
export default function Home() {
  const shellRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  useScrollReveal();
  const { scrollProgress, timelineProgress, activeSection } = useScrollEffects(
    shellRef,
    timelineRef
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const closeMenu = () => setMenuOpen(false);

  const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subjectText = encodeURIComponent(
      formState.subject.trim() || `Portfolio Inquiry from ${formState.name.trim() || "Visitor"}`
    );
    const bodyText = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\n${formState.message}`
    );
    setContactStatus("Opening your email client to send message to bananishewly@gmail.com");
    window.location.href = `mailto:bananishewly@gmail.com?subject=${subjectText}&body=${bodyText}`;
  };

  return (
    <div className="page-shell" ref={shellRef}>
      <div className="ambient-grid" aria-hidden="true" />

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="navbar-inner">
          <a href="#home" className="navbar-logo">
            <span className="navbar-monogram" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 5h6a3.5 3.5 0 0 1 0 7H7V5Z" />
                <path d="M7 12h7a3.5 3.5 0 0 1 0 7H7v-7Z" />
              </svg>
            </span>
            Banani S.
          </a>

          <ul className="navbar-links">
            <li><a href="#about" className={activeSection === "about" ? "active" : ""}>About</a></li>
            <li><a href="#skills" className={activeSection === "skills" ? "active" : ""}>Skills</a></li>
            <li><a href="#experience" className={activeSection === "experience" ? "active" : ""}>Experience</a></li>
            <li><a href="#education" className={activeSection === "education" ? "active" : ""}>Education</a></li>
            <li><a href="#projects" className={activeSection === "projects" ? "active" : ""}>Projects</a></li>
            <li><a href="#contact" className={`navbar-cta ${activeSection === "contact" ? "active" : ""}`}>Contact</a></li>
          </ul>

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
        </div>

        <div className="scroll-progress-track" aria-hidden="true">
          <div
            className="scroll-progress-fill"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>
      </nav>

      {/* Mobile Menu Overlay & Backdrop */}
      {menuOpen && (
        <>
          <div
            className="mobile-backdrop"
            onClick={closeMenu}
            aria-hidden="true"
          />
          <div className="mobile-menu">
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
        <div className="hero-glow hero-glow-1" aria-hidden="true" />
        <div className="hero-glow hero-glow-2" aria-hidden="true" />

        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for Opportunities
            </div>

            <h1 className="hero-name">Banani Shewly</h1>

            <p className="hero-title">
              <span className="hero-title-icon">
                <IconTerminal size={20} />
              </span>
              Python &amp; Machine Learning Developer · Team Leader
            </p>

            <p className="hero-desc">
              Python developer and team leader with expertise in machine
              learning and data analysis. Experienced in preparing datasets,
              training and evaluating predictive models, and explaining results
              in technical reports.
            </p>

            <div className="hero-buttons">
              <a href="#contact" className="btn-primary">
                <IconMail size={16} />
                Get In Touch
              </a>
              <a href="#experience" className="btn-secondary">
                <IconBriefcase size={16} />
                View Experience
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

          <div className="hero-image-wrapper">
            <div className="hero-image-container">
              <div className="hero-image-aura" aria-hidden="true" />
              <div className="hero-image-ring" aria-hidden="true" />
              <div className="hero-image-ring-2" aria-hidden="true" />
              <Image
                src="/profile.jpg"
                alt="Banani Shewly — Python & Machine Learning Developer"
                width={344}
                height={344}
                className="hero-img"
                priority
              />
              <div className="orbit-icon orbit-icon-1" title="Python">
                <IconTerminal size={18} />
              </div>
              <div className="orbit-icon orbit-icon-2" title="Machine Learning">
                <IconCpu size={18} />
              </div>
              <div className="orbit-icon orbit-icon-3" title="Data Analytics">
                <IconBarChart size={18} />
              </div>
              <div className="orbit-icon orbit-icon-4" title="Databases & Web">
                <IconDatabase size={18} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about" id="about">
        <div className="section-ambient" style={{ top: "-120px", left: "-180px" }} aria-hidden="true" />
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">
              <IconUser size={15} />
              About Me
            </div>
            <h2 className="section-title">
              Who I <span>Am</span>
            </h2>
            <p className="section-subtitle">
              A dedicated developer with a passion for innovation and leadership.
            </p>
          </div>

          <div className="about-grid">
            <div className="about-card reveal-left">
              <div>
                <p className="about-quote">
                  &ldquo;I have a passion to do something in my life that helps me
                  to increase my thoughts and knowledge. I gain confidence to
                  innovate my organization&apos;s growth. I am ready to accept any
                  challenge that contributes to my personal satisfaction.&rdquo;
                </p>

                <div className="about-info-list">
                  <div className="about-info-item">
                    <div className="about-info-icon">
                      <IconMapPin size={18} />
                    </div>
                    <div>
                      <div className="about-info-label">Location</div>
                      <div className="about-info-text">
                        Baruipur, West Bengal, India
                      </div>
                    </div>
                  </div>
                  <div className="about-info-item">
                    <div className="about-info-icon">
                      <IconMail size={18} />
                    </div>
                    <div>
                      <div className="about-info-label">Email</div>
                      <div className="about-info-text">
                        bananishewly@gmail.com
                      </div>
                    </div>
                  </div>
                  <div className="about-info-item">
                    <div className="about-info-icon">
                      <IconPhone size={18} />
                    </div>
                    <div>
                      <div className="about-info-label">Phone</div>
                      <div className="about-info-text">+91 82404 17841</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lang-badges">
                <span className="lang-label">
                  <IconGlobe size={15} />
                  Languages:
                </span>
                <span className="lang-badge">English</span>
                <span className="lang-badge">Bengali</span>
                <span className="lang-badge">Hindi</span>
              </div>
            </div>

            <div className="about-right">
              <div className="about-highlight reveal-right" style={{ transitionDelay: "0.05s" }}>
                <div className="about-highlight-icon">
                  <IconBriefcase size={20} />
                </div>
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

              <div className="about-highlight reveal-right" style={{ transitionDelay: "0.14s" }}>
                <div className="about-highlight-icon">
                  <IconCpu size={20} />
                </div>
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

              <div className="about-highlight reveal-right" style={{ transitionDelay: "0.23s" }}>
                <div className="about-highlight-icon">
                  <IconBarChart size={20} />
                </div>
                <div>
                  <div className="about-highlight-title">Data &amp; BI Analyst</div>
                  <div className="about-highlight-desc">
                    Skilled in SQL, MySQL, R (RStudio), Microsoft Excel, Power BI,
                    Tableau, and SPSS for business and research analytics.
                  </div>
                </div>
              </div>

              <div className="about-highlight reveal-right" style={{ transitionDelay: "0.32s" }}>
                <div className="about-highlight-icon">
                  <IconGraduationCap size={20} />
                </div>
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
        <div className="section-ambient" style={{ top: "10%", right: "-160px" }} aria-hidden="true" />
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">
              <IconCode size={15} />
              Technical Skills
            </div>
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
                style={{ transitionDelay: `${i * 0.06}s` }}
              >
                <div className="skill-header">
                  <div className="skill-info">
                    <span className="skill-icon">
                      <SkillIcon iconKey={skill.iconKey} />
                    </span>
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

          <div className="skills-extra reveal-scale">
            <p className="skills-extra-label">Also proficient in</p>
            <div className="skills-extra-list">
              {extraSkills.map((tool, i) => (
                <span
                  className="skills-extra-chip"
                  key={tool}
                  style={{ transitionDelay: `${0.08 + i * 0.045}s` }}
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
        <div className="section-ambient" style={{ top: "15%", left: "-150px" }} aria-hidden="true" />
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">
              <IconBriefcase size={15} />
              Work History
            </div>
            <h2 className="section-title">
              Professional <span>Experience</span>
            </h2>
            <p className="section-subtitle">
              Over 4 years of combined professional experience across data
              analysis, development, and team leadership.
            </p>
          </div>

          <div className="timeline" ref={timelineRef}>
            <div
              className="timeline-progress"
              aria-hidden="true"
              style={{ transform: `scaleY(${timelineProgress})` }}
            />
            {experiences.map((exp, i) => (
              <div
                className="timeline-item reveal"
                key={exp.company}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div className="timeline-dot" />
                <div className="exp-card">
                  <div className="exp-header">
                    <div>
                      <div className="exp-company">{exp.company}</div>
                      <div className="exp-role">
                        <IconUser size={15} />
                        {exp.role}
                      </div>
                    </div>
                    <div className={`exp-duration ${exp.current ? "exp-current" : ""}`}>
                      <IconClock size={14} />
                      {exp.duration} {exp.current ? "· Current" : ""}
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
            <div className="section-tag">
              <IconGraduationCap size={16} />
              Academic Background
            </div>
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
                className="edu-card reveal-scale"
                key={edu.degree}
                style={{ transitionDelay: `${i * 0.12}s` }}
              >
                <div className="edu-icon">
                  {edu.iconType === "grad" ? (
                    <IconGraduationCap size={24} />
                  ) : (
                    <IconBookOpen size={24} />
                  )}
                </div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-school">{edu.school}</div>

                <div className="edu-meta">
                  <div className="edu-meta-item">
                    <IconCalendar size={14} />
                    {edu.period}
                  </div>
                  <div className="edu-meta-item">
                    <IconAward size={14} />
                    {edu.board}
                  </div>
                </div>

                <div className="edu-grade">
                  <IconAward size={15} />
                  {edu.grade}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section className="projects" id="projects">
        <div className="section-ambient" style={{ top: "12%", right: "-140px" }} aria-hidden="true" />
        <div className="section-inner">
          <div className="section-header section-header-center reveal">
            <div className="section-tag">
              <IconFolderCode size={16} />
              My Work
            </div>
            <h2 className="section-title">
              Featured <span>Projects</span>
            </h2>
            <p className="section-subtitle">
              Real-world projects that showcase my technical skills.
            </p>
          </div>

          <div className="projects-stack">
            {/* Featured Showcase */}
            <div className="featured-showcase">
              <div className="reveal-left" style={{ position: "relative", zIndex: 1 }}>
                <div className="featured-eyebrow">
                  <IconTrendingUp size={16} />
                  Featured Project
                </div>
                <h3 className="featured-title">
                  Intelligent Business Performance &amp; Profitability Analytics Platform
                </h3>
                <div className="featured-subtitle">
                  End-to-End BI, Machine Learning &amp; Forecasting Platform
                </div>

                <div className="featured-glass-box">
                  An end-to-end retail business intelligence and predictive
                  analytics platform analyzing 51,290 Global Superstore
                  transactions (2011–2014). Built with a deterministic Python data
                  cleaning and feature-engineering pipeline, SQLite Star Schema
                  warehouse (20 validated SQL queries), 8-tier RFM customer
                  segmentation, chronological SARIMA revenue forecasting (9.51%
                  MAPE on 2014 holdout), a Random Forest loss-risk classifier
                  (0.979 ROC-AUC), a 3-page Power BI Desktop dashboard, and a
                  6-page interactive Streamlit web application tested with pytest.
                </div>

                <div className="project-tech-row">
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
                    <span className="project-tech-pill" key={tech}>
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
                  <IconExternalLink size={16} />
                  View Repository on GitHub
                </a>
              </div>

              <div className="featured-metrics-panel reveal-right" style={{ transitionDelay: "0.12s" }}>
                <div className="metrics-panel-header">
                  <span>Platform Telemetry</span>
                  <span>2011–2014 Dataset</span>
                </div>
                <div className="metrics-grid">
                  <div className="metric-tile reveal-scale" style={{ transitionDelay: "0.16s" }}>
                    <div className="metric-tile-label">Dataset Volume</div>
                    <div className="metric-tile-value">51,290</div>
                    <div className="metric-tile-sub">$12.64M Revenue</div>
                  </div>
                  <div className="metric-tile reveal-scale" style={{ transitionDelay: "0.24s" }}>
                    <div className="metric-tile-label">SARIMA Forecast</div>
                    <div className="metric-tile-value">9.51% MAPE</div>
                    <div className="metric-tile-sub">2014 Holdout Test</div>
                  </div>
                  <div className="metric-tile reveal-scale" style={{ transitionDelay: "0.32s" }}>
                    <div className="metric-tile-label">Loss Classifier</div>
                    <div className="metric-tile-value">0.979 AUC</div>
                    <div className="metric-tile-sub">Random Forest</div>
                  </div>
                  <div className="metric-tile reveal-scale" style={{ transitionDelay: "0.4s" }}>
                    <div className="metric-tile-label">Data Warehouse</div>
                    <div className="metric-tile-value">SQLite Star</div>
                    <div className="metric-tile-sub">20 SQL Queries</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Software Projects */}
            <div className="projects-grid">
              <div className="project-card reveal-scale">
                <div className="project-header">
                  <div className="project-icon">
                    <IconBookOpen size={22} />
                  </div>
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
                  <div className="project-meta-item">
                    <IconAward size={14} />
                    GKCEM (MAKAUT)
                  </div>
                  <div className="project-meta-item">
                    <IconClock size={14} />
                    15 Days Duration
                  </div>
                  <div className="project-meta-item">
                    <IconDatabase size={14} />
                    PHP + MySQL
                  </div>
                </div>

                <div className="project-tech-row">
                  {["PHP", "MySQL", "HTML", "CSS", "JavaScript"].map((tech) => (
                    <span className="project-tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="project-card reveal-scale" style={{ transitionDelay: "0.12s" }}>
                <div className="project-header">
                  <div className="project-icon">
                    <IconFolderCode size={22} />
                  </div>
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
                  <div className="project-meta-item">
                    <IconAward size={14} />
                    South Calcutta Polytechnic
                  </div>
                  <div className="project-meta-item">
                    <IconClock size={14} />
                    10 Days Duration
                  </div>
                  <div className="project-meta-item">
                    <IconGraduationCap size={14} />
                    Diploma Project
                  </div>
                </div>

                <div className="project-tech-row">
                  {["Diploma Project", "South Calcutta Polytechnic", "Application Dev"].map(
                    (tech) => (
                      <span className="project-tech-pill" key={tech}>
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
        <div className="section-ambient" style={{ bottom: "-100px", left: "-160px" }} aria-hidden="true" />
        <div className="section-inner">
          <div className="section-header reveal">
            <div className="section-tag">
              <IconMail size={15} />
              Get In Touch
            </div>
            <h2 className="section-title">
              Let&apos;s <span>Connect</span>
            </h2>
            <p className="section-subtitle">
              Open to new opportunities, collaborations, and exciting projects.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-cards reveal-left">
              <a
                href="mailto:bananishewly@gmail.com"
                className="contact-card"
              >
                <div className="contact-icon">
                  <IconMail size={20} />
                </div>
                <div>
                  <div className="contact-label">Email Address</div>
                  <div className="contact-value">
                    bananishewly@gmail.com
                  </div>
                </div>
              </a>

              <a href="tel:8240417841" className="contact-card">
                <div className="contact-icon">
                  <IconPhone size={20} />
                </div>
                <div>
                  <div className="contact-label">Phone Number</div>
                  <div className="contact-value">+91 82404 17841</div>
                </div>
              </a>

              <div className="contact-card">
                <div className="contact-icon">
                  <IconMapPin size={20} />
                </div>
                <div>
                  <div className="contact-label">Location</div>
                  <div className="contact-value">
                    Baruipur, West Bengal, India
                  </div>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-icon">
                  <IconBriefcase size={20} />
                </div>
                <div>
                  <div className="contact-label">Current Role</div>
                  <div className="contact-value">
                    Team Leader @ Assurex e-Consultants
                  </div>
                </div>
              </div>
            </div>

            <form className="contact-form reveal-right" style={{ transitionDelay: "0.1s" }} onSubmit={handleFormSubmit}>
              <h3 className="contact-form-title">
                <IconSend size={18} />
                Send a Message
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
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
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
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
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
                  value={formState.subject}
                  onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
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
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                />
              </div>

              <button className="form-btn" type="submit">
                <IconSend size={16} />
                Send Message
              </button>

              {contactStatus && (
                <p className="form-feedback" role="status">
                  {contactStatus}
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>
          Designed &amp; Built by <span>Banani Shewly</span> · {new Date().getFullYear()}
        </p>
        <p style={{ marginTop: "0.45rem" }}>
          Python &amp; Machine Learning Developer · Data Analyst · Team Leader · West Bengal, India
        </p>
      </footer>
    </div>
  );
}
