import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Atom,
  BadgeCheck,
  Blocks,
  Boxes,
  Braces,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Cloud,
  Code2,
  Database,
  Github,
  Globe2,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  MessageSquareText,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Expertise", href: "#expertise" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/Hasnain312",
    icon: Github,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hasnain-qadir-277720336/",
    icon: Linkedin,
  },
];

const skillGroups = [
  { category: "Backend", icon: Braces, skills: ["Python", "Django", "Django REST Framework", "FastAPI", "REST APIs", "JWT / SimpleJWT"] },
  { category: "Databases", icon: Database, skills: ["PostgreSQL", "MySQL", "SQLite", "MongoDB"] },
  { category: "Frontend", icon: Atom, skills: ["JavaScript", "HTML5", "CSS3", "React.js"] },
  { category: "Async & caching", icon: Workflow, skills: ["Celery", "Redis"] },
  {
    category: "Integrations",
    icon: Layers3,
    skills: ["Stripe", "PayTabs", "Tamara", "MyFatoorah", "Firebase", "Social APIs"],
  },
  { category: "Tools & cloud", icon: Cloud, skills: ["Docker", "AWS"] },
];

const projects = [
  {
    number: "01",
    name: "SMAS",
    kind: "Social management system",
    description:
      "A social management platform with Django REST APIs, authentication, thoughtfully structured database models, and business workflows.",
    stack: ["Django", "DRF", "PostgreSQL"],
    visual: "visual-social",
    icon: MessageSquareText,
  },
  {
    number: "02",
    name: "WoovClub",
    kind: "Sports booking platform",
    description:
      "A booking experience built around custom time slots, manager approvals, and the requirements of a multi-tenant backend.",
    stack: ["Django", "REST APIs", "Multi-tenant"],
    visual: "visual-booking",
    icon: Workflow,
  },
  {
    number: "03",
    name: "Education Portal",
    kind: "Education management",
    description:
      "A Django-powered portal bringing together APIs, user management, application logic, and education-focused database workflows.",
    stack: ["Python", "Django", "MySQL"],
    visual: "visual-education",
    icon: GraduationCap,
  },
  {
    number: "04",
    name: "Techzone",
    kind: "E-commerce backend",
    description:
      "Commerce-focused backend workflows for product catalogs, customer authentication, order handling, and APIs.",
    stack: ["Django", "DRF", "E-commerce"],
    visual: "visual-commerce",
    icon: PackageCheck,
  },
  {
    number: "05",
    name: "Car Rental System",
    kind: "Vehicle rental platform",
    description:
      "Backend APIs for managing vehicles, users, reservations, and the core workflows behind a rental service.",
    stack: ["Python", "REST APIs", "Databases"],
    visual: "visual-rental",
    icon: Boxes,
  },
  {
    number: "06",
    name: "Points & Rewards",
    kind: "Configurable rewards platform",
    description:
      "A flexible rewards system covering login streaks, transactions, daily caps, account balances, and reward conversions.",
    stack: ["Django", "Business logic", "Celery"],
    visual: "visual-rewards",
    icon: Sparkles,
  },
];

const services = [
  { title: "Frontend development", icon: Code2 },
  { title: "Backend development", icon: Terminal },
  { title: "REST API development", icon: Braces },
  { title: "Database design & optimization", icon: Database },
  { title: "Payment gateway integration", icon: Zap },
  { title: "Authentication & authorization", icon: ShieldCheck },
  { title: "Third-party API integration", icon: Globe2 },
  { title: "Background task processing", icon: Workflow },
];

function Reveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.58, delay, ease: [0.2, 0.75, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? " section-heading-centered" : ""}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-container">
        <a className="brand" href="#home" aria-label="Hasnain Qadir home">
          <span className="brand-mark">H<span>Q</span></span>
          <span className="brand-name">HASNAIN QADIR<span>.</span></span>
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links${menuOpen ? " nav-links-open" : ""}`}
          aria-label="Main navigation"
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a className="nav-cta" href={`${import.meta.env.BASE_URL}Hasnain-Qadir-CV.pdf`} download>
            Download CV <ArrowDown size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}

function HeroVisual() {
  return (
    <div className="hero-visual" aria-label="Illustration of a scalable application architecture">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-glow" />
      <div className="architecture-card">
        <div className="architecture-topbar">
          <div className="window-dots"><i /><i /><i /></div>
          <span>application.py</span>
          <Code2 size={15} />
        </div>
        <div className="architecture-body">
          <div className="code-gutter">01<br />02<br />03<br />04<br />05<br />06<br />07<br />08</div>
          <pre aria-hidden="true"><span className="code-purple">class</span> <span className="code-cyan">ReliableSystems</span>:{"\n"}{"  "}<span className="code-purple">def</span> <span className="code-yellow">build</span>(self):{"\n"}{"    "}<span className="code-blue">api</span> = <span className="code-green">DjangoREST</span>(){"\n"}{"    "}<span className="code-blue">data</span> = <span className="code-green">PostgreSQL</span>(){"\n"}{"    "}<span className="code-blue">tasks</span> = <span className="code-green">Celery</span>(){"\n"}{"    "}<span className="code-purple">return</span> api.scale(∞){"\n"}{"\n"}<span className="code-comment"># built for what comes next</span></pre>
        </div>
        <div className="architecture-footer">
          <span><span className="status-dot" /> All systems operational</span>
          <span>Python 3.12</span>
        </div>
      </div>
      <div className="floating-chip chip-api"><span className="chip-icon"><Braces size={16} /></span><span><strong>REST APIs</strong><small>Reliable by design</small></span></div>
      <div className="floating-chip chip-database"><span className="chip-icon chip-icon-cyan"><Database size={16} /></span><span><strong>Data systems</strong><small>Built to scale</small></span></div>
      <span className="visual-coordinate coordinate-top">29.3956° N<br />71.6836° E</span>
      <span className="visual-coordinate coordinate-bottom">SYSTEMS / 001</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero section-shell" id="home">
      <div className="hero-grid-pattern" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal>
            <div className="availability"><span className="availability-dot" /> PYTHON ENGINEER <span className="availability-divider">/</span> DJANGO SPECIALIST</div>
            <h1>Building scalable backend systems &amp; <span>powerful web applications.</span></h1>
            <p className="hero-description">
              I&apos;m Hasnain Qadir, a Python Backend Developer specializing in Django, REST APIs,
              database architecture, and scalable backend solutions.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="#contact">Let&apos;s talk <ArrowRight size={16} /></a>
            </div>
            <div className="hero-socials">
              <span>FIND ME ON</span>
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label}>
                  <Icon size={16} />
                </a>
              ))}
              <span className="hero-social-note">Open to global opportunities</span>
            </div>
          </Reveal>
        </div>
        <Reveal className="hero-art-wrap" delay={0.12}><HeroVisual /></Reveal>
      </div>
      <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ChevronDown size={15} /></a>
    </section>
  );
}

function About() {
  return (
    <section className="section-shell about-section" id="about">
      <div className="container">
        <Reveal><SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Thoughtful engineering.<br /><span>Reliable outcomes.</span></>} /></Reveal>
        <div className="about-grid">
          <Reveal className="about-intro">
            <p className="about-lead">
              I&apos;m a Python Django Backend Developer with <span>2+ years of professional
              development experience.</span>
            </p>
            <p>
              I specialize in building scalable backend applications, REST APIs, database-driven
              systems, authentication solutions, and third-party integrations.
            </p>
            <p>
              I enjoy solving complex technical problems, designing efficient backend
              architectures, and developing reliable software solutions.
            </p>
            <a className="text-link" href={`${import.meta.env.BASE_URL}Hasnain-Qadir-CV.pdf`} download>Get my resume <ArrowDownRight size={16} /></a>
          </Reveal>
          <Reveal className="about-note" delay={0.12}>
            <div className="note-icon"><Layers3 size={21} /></div>
            <span className="eyebrow">HOW I APPROACH ENGINEERING</span>
            <h3>Built with clarity. Designed for what&apos;s next.</h3>
            <p>
              I focus on practical architecture, maintainable code, and dependable integrations —
              the foundations that help a product grow without getting in its own way.
            </p>
            <div className="note-footer"><span>PYTHON / DJANGO / SYSTEMS</span><span>01 — 03</span></div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Expertise() {
  return (
    <section className="section-shell expertise-section" id="expertise">
      <div className="container">
        <Reveal><SectionHeading eyebrow="MY TOOLKIT" title={<>The right tools for <span>the job.</span></>} description="A practical stack for building, connecting, and operating modern web applications." /></Reveal>
        <div className="skill-grid">
          {skillGroups.map(({ category, icon: Icon, skills }, index) => (
            <Reveal key={category} delay={(index % 3) * 0.06}>
              <article className="skill-card">
                <div className="skill-card-heading"><span className="skill-icon"><Icon size={18} /></span><h3>{category}</h3></div>
                <div className="skill-tags">{skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="services-wrap">
          <div className="services-heading">
            <div><span className="eyebrow">WHAT I DO</span><h3>From first endpoint to <span>production.</span></h3></div>
            <p>End-to-end support for the parts of your product that need to work together.</p>
          </div>
          <div className="services-grid">
            {services.map(({ title, icon: Icon }) => (
              <div className="service-item" key={title}><Icon size={17} /><span>{title}</span><Check className="service-check" size={14} /></div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell experience-section" id="experience">
      <div className="container experience-grid">
        <Reveal><SectionHeading eyebrow="WHERE I'VE GROWN" title={<>A foundation in <span>real-world systems.</span></>} description="Turning product requirements into dependable backend experiences." /></Reveal>
        <div className="timeline">
          <Reveal>
            <article className="timeline-card">
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-topline"><span className="eyebrow">PROFESSIONAL EXPERIENCE</span><span className="timeline-date">OCT 2024 — NOV 2026</span></div>
              <h3>Python Django Backend Developer</h3>
              <p className="timeline-company">Enigmatix <span>·</span> Bahawalpur, Pakistan</p>
              <p className="timeline-summary">Developing production-focused backend applications, integrations, and secure APIs.</p>
              <ul className="experience-list">
                <li>Develop and maintain applications with Python, Django, and Django REST Framework.</li>
                <li>Design APIs with authentication, permissions, validation, and business logic.</li>
                <li>Implement JWT/SimpleJWT authentication and role-based access control.</li>
                <li>Build database workflows with PostgreSQL and MySQL, including query optimization.</li>
                <li>Integrate Stripe, PayTabs, Tamara, MyFatoorah, Firebase, and social APIs.</li>
                <li>Implement background processing with Celery and Redis; support deployments with Docker and AWS.</li>
              </ul>
              <div className="timeline-tags"><span>Python</span><span>Django</span><span>PostgreSQL</span><span>Celery</span><span>AWS</span></div>
            </article>
          </Reveal>
          <Reveal delay={0.1}>
            <article className="timeline-card education-card">
              <div className="timeline-marker education-marker"><GraduationCap size={17} /></div>
              <div className="timeline-topline"><span className="eyebrow">EDUCATION</span><span className="timeline-date">2022 — 2026</span></div>
              <h3>Bachelor of Science in Computer Science</h3>
              <p className="timeline-company">The Islamia University of Bahawalpur</p>
              <p className="timeline-summary">BSCS · A strong grounding in the fundamentals of software and computing.</p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ProjectVisual({ project }) {
  const Icon = project.icon;
  return (
    <div className={`project-visual ${project.visual}`} aria-hidden="true">
      <div className="visual-grain" />
      <div className="project-art-orbit art-orbit-one" />
      <div className="project-art-orbit art-orbit-two" />
      <div className="project-art-mark"><Icon size={32} strokeWidth={1.4} /></div>
      <div className="project-art-node art-node-one" />
      <div className="project-art-node art-node-two" />
      <div className="project-art-node art-node-three" />
      <div className="project-art-lines"><i /><i /><i /><i /><i /></div>
      <div className="project-visual-badge"><Icon size={16} /><span>{project.kind}</span></div>
      <span className="project-visual-index">{project.number} / 06</span>
    </div>
  );
}

function Projects() {
  return (
    <section className="section-shell projects-section" id="projects">
      <div className="container">
        <Reveal><SectionHeading eyebrow="SELECTED WORK" title={<>Projects shaped by <span>real problems.</span></>} description="A selection of backend systems and product workflows I’ve helped bring to life." /></Reveal>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <Reveal key={project.name} delay={(index % 2) * 0.08}>
              <article className="project-card">
                <ProjectVisual project={project} />
                <div className="project-content">
                  <div className="project-title-row"><div><span className="project-type">{project.kind}</span><h3>{project.name}</h3></div><span className="project-number">{project.number}</span></div>
                  <p>{project.description}</p>
                  <div className="project-footer">
                    <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                    <span className="project-private" title="No public project URL provided"><BadgeCheck size={14} /> Selected work</span>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal className="projects-footnote">
          <span>More project details available upon request.</span>
          <a href="#contact">Let&apos;s connect <ArrowRight size={15} /></a>
        </Reveal>
      </div>
    </section>
  );
}

function Contact() {
  const [formState, setFormState] = useState("idle");

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name").toString().trim();
    const email = formData.get("email").toString().trim();
    const message = formData.get("message").toString().trim();
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:hasnainqadir1949@gmail.com?subject=${subject}&body=${body}`;
    setFormState("opened");
  }

  return (
    <section className="section-shell contact-section" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact-banner">
            <div className="contact-glow" />
            <span className="eyebrow">LET&apos;S BUILD SOMETHING MEANINGFUL</span>
            <h2>Have a project in mind?<br /><span>Let&apos;s build something great.</span></h2>
            <p>Have an opportunity, a product idea, or an interesting engineering challenge? I&apos;d love to hear about it.</p>
            <a className="button button-primary" href="mailto:hasnainqadir1949@gmail.com">Start a conversation <ArrowUpRight size={16} /></a>
            <div className="contact-orbit contact-orbit-one" /><div className="contact-orbit contact-orbit-two" />
          </div>
        </Reveal>
        <div className="contact-grid">
          <Reveal className="contact-details">
            <span className="eyebrow">GET IN TOUCH</span>
            <h3>Good work starts with a conversation.</h3>
            <p>Reach out directly, or send a few details using the form. It will open a pre-filled message in your email app.</p>
            <a className="contact-detail" href="mailto:hasnainqadir1949@gmail.com"><span className="contact-detail-icon"><Mail size={17} /></span><span><small>EMAIL</small><strong>hasnainqadir1949@gmail.com</strong></span><ArrowUpRight size={15} /></a>
            <a className="contact-detail" href="tel:+923120566600"><span className="contact-detail-icon"><MessageSquareText size={17} /></span><span><small>PHONE</small><strong>+92 312 0566600</strong></span><ArrowUpRight size={15} /></a>
            <div className="contact-social-links">
              {socialLinks.map(({ label, href, icon: Icon }) => <a href={href} key={label} target="_blank" rel="noreferrer"><Icon size={16} /> {label} <ArrowUpRight size={13} /></a>)}
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.1}>
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-heading"><span>WRITE A MESSAGE</span><span className="form-step">01 / 01</span></div>
              <label htmlFor="contact-name">Your name</label>
              <input autoComplete="name" id="contact-name" name="name" placeholder="How should I address you?" required maxLength={100} />
              <label htmlFor="contact-email">Email address</label>
              <input autoComplete="email" id="contact-email" name="email" type="email" placeholder="you@company.com" required maxLength={254} />
              <label htmlFor="contact-message">A little about your project</label>
              <textarea id="contact-message" name="message" rows="4" placeholder="What are you building?" required maxLength={4000} />
              <button className="button button-primary form-submit" type="submit">Open email app <ArrowUpRight size={16} /></button>
              {formState === "opened" && <p className="form-feedback" role="status">Your email app should open with the message ready. <a href="mailto:hasnainqadir1949@gmail.com">Email me directly</a> if it doesn&apos;t.</p>}
              <p className="form-privacy">Your message stays in your email app; this form doesn&apos;t send or store your information.</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">H<span>Q</span></span><span className="brand-name">HASNAIN QADIR<span>.</span></span></a>
        <p>Designed &amp; developed by Hasnain Qadir<span> · </span>© {new Date().getFullYear()}</p>
        <div className="footer-socials">{socialLinks.map(({ label, href, icon: Icon }) => <a href={href} key={label} aria-label={label} target="_blank" rel="noreferrer"><Icon size={16} /></a>)}<a href="#home" aria-label="Back to top"><ArrowUpRight size={16} /></a></div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content">
        <Hero />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
