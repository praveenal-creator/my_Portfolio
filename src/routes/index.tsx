
import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  Braces,
  BrainCircuit,
  Check,
  Cloud,
  Code2,
  Database,
  Github,
  GraduationCap,
  House,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  Orbit,
  PanelsTopLeft,
  Recycle,
  Server,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";

import resumeAsset from "@/assets/Praveena_L_Resume.pdf.asset.json";
import { contactSubmissionSchema } from "@/lib/contact.schema";
import { submitContactForm } from "@/lib/contact.functions";

const GITHUB_URL = "https://github.com/praveenal-creator";
const LINKEDIN_URL = "https://linkedin.com/in/praveena-l-479614381";
const EMAIL_ADDRESS = "praveenalogananthan58@gmail.com";

const PROFILE_IMAGE = "/profile.jpg";

const navigation = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Certifications", "certifications"],
  ["Contact", "contact"],
] as const;

const skillGroups: { title: string; icon: LucideIcon; skills: string[] }[] = [
  { title: "Programming", icon: Braces, skills: ["C++", "Python", "JavaScript"] },
  { title: "Frontend", icon: PanelsTopLeft, skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"] },
  { title: "Backend", icon: Server, skills: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Databases", icon: Database, skills: ["MySQL", "Supabase", "Firebase"] },
  {
    title: "AI & emerging tech",
    icon: BrainCircuit,
    skills: ["Generative AI", "AI application development", "Google AI Studio"],
  },
  { title: "Tools", icon: Code2, skills: ["Visual Studio Code", "Git", "GitHub", "Postman", "Figma"] },
  { title: "Cloud & deployment", icon: Cloud, skills: ["Cloudflare Workers", "Render"] },
  {
    title: "Core concepts",
    icon: Sparkles,
    skills: ["Data structures & algorithms", "Object-oriented programming", "Problem solving"],
  },
];

const projects: {
  name: string;
  category: string;
  description: string;
  technologies: string[];
  icon: LucideIcon;
  visual: string;
}[] = [
  {
    name: "InsightIQ",
    category: "Data analytics platform",
    description: "A platform for dataset management, visualization and AI-powered analysis.",
    technologies: ["React", "Python", "Supabase", "Cloudflare Workers", "Render"],
    icon: Orbit,
    visual: "project-visual-violet",
  },
  {
    name: "NEXSERVE",
    category: "AI-powered home services",
    description: "An AI-powered platform connecting customers with trusted home service professionals.",
    technologies: [],
    icon: House,
    visual: "project-visual-blue",
  },
  {
    name: "PagePulse",
    category: "Web monitoring platform",
    description: "A web application for web scraping, information tracking and AI-powered monitoring.",
    technologies: [],
    icon: MessageSquareText,
    visual: "project-visual-cyan",
  },
  {
    name: "EcoSort",
    category: "Sustainable living",
    description: "A responsive application promoting accurate waste segregation and sustainable habits.",
    technologies: [],
    icon: Recycle,
    visual: "project-visual-green",
  },
];

const certifications = [
  { title: "Modern AI", provider: "Cisco" },
  { title: "Python for Data Science", provider: "IBM" },
  { title: "Security & Connectivity", provider: "Cisco" },
  { title: "Endpoint Security", provider: "Cisco" },
  { title: "Network Defense", provider: "Cisco" },
  { title: "Management Information System", provider: "NPTEL" },
  { title: "Internet of Things", provider: "NPTEL" },
  { title: "Enhancing Soft Skills and Personality", provider: "NPTEL" },
  { title: "The Joy of Computing Using Python", provider: "NPTEL" },
  { title: "Artificial Intelligence", provider: "Infosys Springboard" },
  { title: "Data Structures Using C", provider: "CodeTantra" },
  { title: "RAG with MongoDB", provider: "MongoDB" },
];

export const Route = createFileRoute("/")({
  component: Portfolio,
  head: () => ({
    meta: [
      { title: "Praveena L — Full-Stack Developer & AI Enthusiast" },
      {
        name: "description",
        content:
          "Praveena L is a second-year Computer Science and Engineering student at Easwari Engineering College, Chennai, exploring full-stack development and AI.",
      },
      { property: "og:title", content: "Praveena L — Developer Portfolio" },
      {
        property: "og:description",
        content: "Full-stack development, artificial intelligence and practical software applications.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [validationMessage, setValidationMessage] = useState("");
  const sendContact = useServerFn(submitContactForm);
  const contactMutation = useMutation({ mutationFn: sendContact });

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setValidationMessage("");
    const formData = new FormData(event.currentTarget);

    const parsed = contactSubmissionSchema.safeParse({
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      trap: formData.get("website"),
    });

    if (!parsed.success) {
      setValidationMessage(
        parsed.error.issues[0]?.message ?? "Please check the form and try again."
      );
      return;
    }

    contactMutation.mutate({ data: parsed.data });
  };

  return (
    <div className="portfolio-page">
      <div className="page-grid" aria-hidden="true" />

      <header className="site-header">
        <div className="nav-container">
          {/* NAVBAR PROFILE PHOTO */}
          <a className="wordmark" href="#home" aria-label="Praveena L — home">
            <img
              src={PROFILE_IMAGE}
              alt="Praveena"
              className="navbar-profile-photo"
            />
            <span>PRAVEENA L</span>
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>

          <nav
            id="main-navigation"
            className={`main-navigation${menuOpen ? " is-open" : ""}`}
            aria-label="Main navigation"
          >
            {navigation.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>

          <a className="nav-contact" href="#contact">
            Let’s talk <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="availability-line">
              <span className="availability-dot" />
              <span>COMPUTER SCIENCE & ENGINEERING</span>
            </div>

            <p className="hero-greeting">
              Hi, I’m <span>Praveena L.</span>
            </p>

            <h1 id="hero-title">
              Building digital experiences with <span>code & intelligence.</span>
            </h1>

            <p className="hero-role">
              Full-Stack Developer <i /> AI Enthusiast <i /> Problem Solver
            </p>

            <p className="hero-intro">
              I’m interested in full-stack development, artificial intelligence and
              building practical software applications that solve real problems.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View my projects <ArrowRight size={17} aria-hidden="true" />
              </a>

              <a
                className="button button-outline"
                href={resumeAsset.url}
                download="Praveena_L_Resume.pdf"
              >
                Download resume <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>

            <div className="hero-socials" aria-label="Social profiles">
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile (opens in a new tab)"
              >
                <Github size={18} /> <span>GitHub</span> <ArrowUpRight size={13} />
              </a>

              <span className="social-divider" aria-hidden="true" />

              <a
                href={LINKEDIN_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile (opens in a new tab)"
              >
                <Linkedin size={17} /> <span>LinkedIn</span> <ArrowUpRight size={13} />
              </a>
            </div>
          </div>

          <div className="hero-art" aria-label="Praveena's profile">
            <div className="art-glow" />
            <div className="art-orbit orbit-outer" />
            <div className="art-orbit orbit-inner" />

            <div className="profile-card">
              <div className="profile-card-top">
                <span>PL / 01</span>
                <span className="profile-card-live">
                  <i /> OPEN TO IDEAS
                </span>
              </div>

              {/* HERO PROFILE PHOTO */}
              <div className="portrait-placeholder">
                <img
                  src={PROFILE_IMAGE}
                  alt="Praveena L"
                  className="hero-profile-photo"
                />
              </div>

              <div className="profile-card-bottom">
                <div>
                  <span className="card-kicker">BASED IN</span>
                  <strong>Chennai, India</strong>
                </div>
                <div className="profile-card-tag">
                  CSE<span> / </span>II
                </div>
              </div>
            </div>

            <div className="floating-note floating-note-top">
              <span className="note-icon">
                <Code2 size={16} />
              </span>
              <span>
                Turning ideas
                <br />
                into applications
              </span>
            </div>

            <div className="floating-note floating-note-bottom">
              <Sparkles size={15} />
              <span>Curiosity, in motion</span>
            </div>

            <span className="art-coordinate coordinate-one">13° 02′ N</span>
            <span className="art-coordinate coordinate-two">80° 15′ E</span>
          </div>

          <a className="scroll-hint" href="#about">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={14} />
          </a>
        </section>

        <section
          className="section-wrap about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <SectionHeading
            eyebrow="A LITTLE ABOUT ME"
            title={"Curious by nature.\nBuilding with purpose."}
            id="about-title"
          />

          <div className="about-layout">
            <div className="about-copy">
              <p className="lead-copy">
                I’m a second-year Computer Science and Engineering student at{" "}
                <strong>Easwari Engineering College, Chennai.</strong>
              </p>

              <p>
                I’m passionate about full-stack development and artificial
                intelligence—and about bringing the two together in practical
                software applications. I enjoy exploring modern web technologies,
                solving problems and learning by building.
              </p>

              <a className="text-link" href="#contact">
                A little more about what I do <ArrowRight size={16} />
              </a>
            </div>

            <div className="about-focus-grid">
              <FocusCard number="01" title="Build practical applications" icon={Code2} />
              <FocusCard number="02" title="Explore modern web technologies" icon={PanelsTopLeft} />
              <FocusCard number="03" title="Bring AI into real-world solutions" icon={BrainCircuit} />
              <FocusCard number="04" title="Keep learning through problem solving" icon={Sparkles} />
            </div>
          </div>
        </section>

        <section
          className="section-wrap skills-section"
          id="skills"
          aria-labelledby="skills-title"
        >
          <SectionHeading
            eyebrow="MY TOOLKIT"
            title="Skills & technologies"
            description="Tools and concepts I use as I learn, explore and build."
            id="skills-title"
          />

          <div className="skills-grid">
            {skillGroups.map(({ title, icon: Icon, skills }) => (
              <article className="skill-card" key={title}>
                <div className="skill-card-heading">
                  <span className="skill-icon">
                    <Icon size={18} />
                  </span>
                  <h3>{title}</h3>
                </div>

                <ul className="skill-list">
                  {skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section-wrap projects-section"
          id="projects"
          aria-labelledby="projects-title"
        >
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Ideas made tangible."
            description="Projects built around practical problems and thoughtful technology."
            id="projects-title"
          />

          <div className="projects-grid">
            {projects.map(
              ({ name, category, description, technologies, icon: Icon, visual }, index) => (
                <article className="project-card" key={name}>
                  <div className={`project-visual ${visual}`}>
                    <div className="project-visual-grid" aria-hidden="true" />
                    <div className="project-mark">
                      <Icon size={31} strokeWidth={1.5} />
                    </div>
                    <span className="project-index">0{index + 1} / 04</span>
                    <span className="project-visual-orbit orbit-a" aria-hidden="true" />
                    <span className="project-visual-orbit orbit-b" aria-hidden="true" />
                  </div>

                  <div className="project-content">
                    <p className="project-category">{category}</p>
                    <h3>
                      {name}<span>.</span>
                    </h3>
                    <p className="project-description">{description}</p>

                    {technologies.length > 0 ? (
                      <ul className="project-tags" aria-label={`${name} technologies`}>
                        {technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                    ) : (
                      <p className="project-tags-note">Technologies not listed</p>
                    )}

                    <div className="project-links">
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open Praveena’s GitHub profile for ${name}`}
                      >
                        GitHub profile <ArrowUpRight size={15} />
                      </a>

                      <span
                        className="demo-unavailable"
                        aria-label="Live demo link not provided"
                      >
                        Live demo <span>Not provided</span>
                      </span>
                    </div>
                  </div>
                </article>
              )
            )}
          </div>
        </section>

        <section
          className="section-wrap experience-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            eyebrow="EXPERIENCE"
            title="Learning together."
            id="experience-title"
          />

          <article className="experience-card">
            <div className="experience-symbol">
              <Code2 size={25} />
            </div>

            <div className="experience-main">
              <div className="experience-topline">
                <span>LEADERSHIP & COMMUNITY</span>
                <span className="experience-status">
                  <i /> CAMPUS ROLE
                </span>
              </div>

              <h3>LeetCode Campus Ambassador</h3>
              <p className="experience-org">LeetCode</p>

              <ul className="experience-list">
                <li><Check size={16} /> Teaching LeetCode problems to first-year students.</li>
                <li><Check size={16} /> Guiding students through structured problem-solving approaches.</li>
                <li><Check size={16} /> Encouraging collaborative learning and coding confidence.</li>
                <li><Check size={16} /> Developing communication, mentoring and leadership skills.</li>
              </ul>
            </div>

            <span className="experience-watermark" aria-hidden="true">01</span>
          </article>
        </section>

        <section
          className="section-wrap education-section"
          id="education"
          aria-labelledby="education-title"
        >
          <SectionHeading
            eyebrow="EDUCATION"
            title="Where I’m learning."
            id="education-title"
          />

          <div className="education-layout">
            <article className="education-card">
              <div className="education-icon">
                <GraduationCap size={24} />
              </div>

              <div className="education-copy">
                <p className="card-kicker">UNDERGRADUATE</p>
                <h3>Easwari Engineering College</h3>
                <p className="education-location">Chennai, India</p>
                <p className="education-degree">
                  B.E. — Computer Science and Engineering
                </p>
                <span className="education-year">Second-year student</span>
              </div>

              <div className="education-course-mark" aria-hidden="true">
                C<span>S</span>
              </div>
            </article>

            <div className="academics-panel">
              <p className="card-kicker">ACADEMIC MILESTONES</p>

              <div className="academic-result">
                <span>
                  Higher Secondary Certificate <small>HSC</small>
                </span>
                <strong>93<span>%</span></strong>
              </div>

              <div className="academic-result">
                <span>
                  Secondary School Leaving Certificate <small>SSLC</small>
                </span>
                <strong>94<span>%</span></strong>
              </div>

              <p className="academic-note">School examination results</p>
            </div>
          </div>
        </section>

        <section
          className="section-wrap certifications-section"
          id="certifications"
          aria-labelledby="certifications-title"
        >
          <SectionHeading
            eyebrow="CONTINUOUS LEARNING"
            title="Certifications & courses"
            description="A collection of courses and certifications across technology, security and professional skills."
            id="certifications-title"
          />

          <div className="certifications-grid">
            {certifications.map(({ title, provider }) => (
              <article className="cert-card" key={`${title}-${provider}`}>
                <div className="cert-icon">
                  <Award size={18} />
                </div>

                <div className="cert-copy">
                  <h3>{title}</h3>
                  <span>{provider}</span>
                </div>

                <ArrowUpRight className="cert-arrow" size={15} aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-orb contact-orb-one" aria-hidden="true" />
          <div className="contact-orb contact-orb-two" aria-hidden="true" />

          <div className="section-wrap contact-wrap">
            <div className="contact-copy">
              <p className="eyebrow">
                <span /> LET’S CONNECT
              </p>

              <h2 id="contact-title">
                Have an idea?<br /><span>Let’s talk.</span>
              </h2>

              <p>
                For opportunities, collaborations or just to talk about technology,
                I’d love to hear from you.
              </p>

              <a className="contact-email" href={`mailto:${EMAIL_ADDRESS}`}>
                <Mail size={18} />
                {EMAIL_ADDRESS}
                <ArrowUpRight size={15} />
              </a>

              <div className="contact-socials">
                <a href={LINKEDIN_URL} target="_blank" rel="noreferrer">
                  <Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} />
                </a>
                <a href={GITHUB_URL} target="_blank" rel="noreferrer">
                  <Github size={17} /> GitHub <ArrowUpRight size={13} />
                </a>
              </div>
            </div>

            <form
              className="contact-form"
              onSubmit={handleContactSubmit}
              noValidate
            >
              <p className="form-kicker">
                SEND A MESSAGE <span>— I’LL BE IN TOUCH</span>
              </p>

              <div className="honeypot" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              <label className="form-field">
                <span>Your name</span>
                <input
                  name="name"
                  type="text"
                  placeholder="Name"
                  autoComplete="name"
                  required
                  maxLength={100}
                />
              </label>

              <label className="form-field">
                <span>Email address</span>
                <input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>

              <label className="form-field">
                <span>Your message</span>
                <textarea
                  name="message"
                  placeholder="What would you like to talk about?"
                  required
                  maxLength={2000}
                  rows={4}
                />
              </label>

              {validationMessage && (
                <p className="form-message form-error" role="alert">
                  {validationMessage}
                </p>
              )}

              {contactMutation.isSuccess && (
                <p className="form-message form-success" role="status">
                  Your message has been received. Thank you for getting in touch.
                </p>
              )}

              {contactMutation.isError && (
                <p className="form-message form-error" role="alert">
                  Your message couldn’t be sent right now. Please try again or
                  email me directly.
                </p>
              )}

              <button
                className="button button-primary form-submit"
                type="submit"
                disabled={contactMutation.isPending}
              >
                {contactMutation.isPending ? "Sending…" : "Send message"}

                {contactMutation.isPending ? (
                  <span className="button-spinner" aria-hidden="true" />
                ) : (
                  <ArrowRight size={17} aria-hidden="true" />
                )}
              </button>

              <p className="form-privacy">
                Your message is shared with Praveena so she can respond.
              </p>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        {/* FOOTER PROFILE PHOTO */}
        <a className="wordmark footer-wordmark" href="#home">
          <img
            src={PROFILE_IMAGE}
            alt="Praveena"
            className="navbar-profile-photo"
          />
          <span>PRAVEENA L</span>
        </a>

        <p>
          Full-stack development <span>×</span> artificial intelligence
        </p>

        <a className="back-to-top" href="#home">
          Back to top <ArrowUpRight size={14} />
        </a>
      </footer>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id: string;
}) {
  const lines = title.split("\n");

  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span /> {eyebrow}
      </p>

      <h2 id={id}>
        {lines.map((line, index) => (
          <span key={index}>
            {line}
            {index < lines.length - 1 && <br />}
          </span>
        ))}
      </h2>

      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

function FocusCard({
  number,
  title,
  icon: Icon,
}: {
  number: string;
  title: string;
  icon: LucideIcon;
}) {
  return (
    <article className="focus-card">
      <span className="focus-number">{number}</span>

      <span className="focus-icon">
        <Icon size={17} />
      </span>

      <h3>{title}</h3>

      <ArrowUpRight className="focus-arrow" size={14} aria-hidden="true" />
    </article>
  );
}
