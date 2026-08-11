import { FormEvent, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Circle,
  Code2,
  Command,
  CreditCard,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Network,
  Radio,
  Send,
  ShieldCheck,
  Terminal,
  X,
  Zap,
} from 'lucide-react';
import { sendEmail } from './lib/api';

type Project = {
  name: string;
  eyebrow: string;
  description: string;
  impact: string;
  stack: string[];
  accent: string;
  icon: typeof Code2;
  link: string;
  linkType?: 'Live' | 'GitHub';
};

type Experience = {
  period: string;
  role: string;
  company: string;
  location: string;
  current?: boolean;
  bullets: string[];
};

const projects: Project[] = [
  {
    name: 'Weave',
    eyebrow: 'FINTECH / EVENT SOURCING',
    description: 'A multi-party joint bank account for couples, friends, and groups of up to 500 people.',
    impact: 'Configurable fixed-count, threshold, and percentage approval rules with a transparent transaction ledger.',
    stack: ['Go', 'TypeScript', 'React', 'Flutter', 'PostgreSQL', 'RabbitMQ', 'AWS'],
    accent: 'mint',
    icon: Network,
    link: 'https://useweyv.com',
    linkType: 'Live',
  },
  {
    name: 'KaizaHQ',
    eyebrow: 'CRYPTO PAYMENTS',
    description: 'A B2B crypto-to-fiat payment processor that lets merchants accept crypto and settle in fiat.',
    impact: 'A fast checkout flow, wallet address generation across five chains, and resilient WebSocket payment detection.',
    stack: ['Go', 'GRPC', 'PostgreSQL', 'AWS', 'TypeScript', 'React'],
    accent: 'amber',
    icon: Zap,
    link: 'https://kaizahq.com',
    linkType: 'Live',
  },
  {
    name: 'Merchant Dashboard',
    eyebrow: 'OPERATIONS / ACCESS CONTROL',
    description: 'A merchant-facing console for transactions, payouts, analytics, API keys, and business verification.',
    impact: 'Role-based permissions let admin, support, and scoped team members work safely in one console.',
    stack: ['React', 'React Router', 'TypeScript'],
    accent: 'blue',
    icon: Layers3,
    link: 'https://app.kaizahq.com',
    linkType: 'Live',
  },
  {
    name: 'Hanzo',
    eyebrow: 'DESIGN TOOLING',
    description: 'A screenshot-to-device-frame generator with more than 100 polished device options.',
    impact: 'DOM-first rendering creates downloadable visuals without relying on a full Canvas-based pipeline.',
    stack: ['React', 'TypeScript'],
    accent: 'coral',
    icon: Globe2,
    link: 'https://hanzo-app.vercel.app',
    linkType: 'Live',
  },
  {
    name: 'Go Retry Engine',
    eyebrow: 'RELIABILITY / OPEN SOURCE',
    description: 'A crash-safe retry system with exponential backoff, jitter, and SQLite-backed persistence.',
    impact: 'In-flight retries survive process restarts and avoid thundering-herd failures on downstream services.',
    stack: ['Go', 'SQLite'],
    accent: 'mint',
    icon: Radio,
    link: 'https://github.com/patrickishaf/retry_engine',
    linkType: 'GitHub',
  },
  {
    name: 'EnergyIQ Chat Assistant',
    eyebrow: 'AI / CONVERSATIONAL SYSTEMS',
    description: 'A LangGraph-orchestrated conversational agent with Pidgin English detection and RAG grounding.',
    impact: 'Built end-to-end from RFC to production with a clear path from user question to grounded response.',
    stack: ['LangGraph', 'RAG', 'Python'],
    accent: 'amber',
    icon: Terminal,
    link: 'https://energy-iq.hng14.com/',
    linkType: 'Live',
  },
  {
    name: 'Roqqu Card Service',
    eyebrow: 'FINTECH / VIRTUAL CARDS',
    description: 'The virtual card issuing service in the Roqqu App currently being used by millions of users across Europe and Africa',
    impact: "Featuring card issuing, top-ups, freezing/unfreezing, spend limits, and an added layer of KYC verification before a card can be issued. That KYC layer combines a custom system I built for verifying selfies, videos, and identity documents (routed for manual staff review or facial-recognition matching depending on credential type) with Bridge's third-party KYC service",
    stack: ['NodeJS', 'Typescript', 'MySQL'],
    accent: 'purple',
    icon: CreditCard,
    link: 'https://apps.apple.com/ng/app/roqqu-buy-and-sell-bitcoin/id1505370687',
    linkType: 'Live',
  }
];

const experiences: Experience[] = [
  {
    period: 'JAN 2025 — PRESENT',
    role: 'Tech Lead',
    company: 'RoqquPay',
    location: 'Lagos, Nigeria',
    current: true,
    bullets: [
      'Lead engineering for an internally built customer engagement and CRM platform, reducing reliance on Intercom.',
      'Manage development of the company’s B2B API platform, opening a new revenue stream for enterprise integrations.',
      'Oversee delivery, sprint execution, code quality, recruiting, technical assessments, and engineering standards.',
      'Mentor engineers through performance reviews, career development, and focused skill-up programs.',
    ],
  },
  {
    period: 'SEPT 2022 — PRESENT',
    role: 'Senior Software Engineer',
    company: 'RoqquPay',
    location: 'Lagos, Nigeria',
    bullets: [
      'Designed the architecture for a message-driven microservice ecosystem powering multi-currency payments and trading.',
      'Led a team building a fintech payment solution integrating with European banking rails.',
      'Designed REST and GraphQL APIs using Go and TypeScript, with encryption and data-security systems for financial data.',
      'Led database design across Postgres and MySQL, and implemented production observability with Sentry, Prometheus, and Grafana.',
      'Provisioned infrastructure using AWS CloudFormation and drove incident resolution, testing, and continuous delivery.',
    ],
  },
  {
    period: 'JUNE 2020 — SEPT 2022',
    role: 'Senior Full-Stack Engineer',
    company: 'Admoni Inc',
    location: 'Lagos, Nigeria',
    bullets: [
      'Built a location-based advertising backend and real-time ad-targeting engine using Node.js and TypeScript.',
      'Developed background services in Flutter using isolates and integrated external GPS and location-tracking APIs.',
      'Designed security systems blocking 8,000+ malicious users and preventing fraud attempts.',
      'Maintained a legacy React dashboard and implemented role-based permissions, authentication, and tokenization flows.',
    ],
  },
  {
    period: 'MARCH 2019 — JUNE 2020',
    role: 'Senior Mobile Engineer',
    company: 'Encostay',
    location: 'Lagos, Nigeria',
    bullets: [
      'Designed the REST API and backend for a short-let apartment rental platform.',
      'Co-built the Flutter mobile app from ideation to production and migrated the codebase to clean architecture.',
      'Implemented database indexing, recommendation logic, and file and image storage using Node.js and Cloudinary.',
    ],
  },
  {
    period: 'SEPT 2018 — MARCH 2019',
    role: 'Mobile Developer',
    company: 'Port',
    location: 'Lagos, Nigeria',
    bullets: [
      'Developed a Flutter app for internal appointment booking using MVVM and secure token-based authentication.',
      'Collaborated with backend and design teams, reviewed code, and consumed REST APIs.',
    ],
  },
];

const skillGroups = [
  { label: 'LEADERSHIP', value: 'Team Leadership · Performance Reviews · Mentorship · Agile · Hiring · Roadmapping' },
  { label: 'BACKEND & SYSTEMS', value: 'Go · Java · TypeScript · Node.js · REST · GraphQL · Microservices · RabbitMQ · WebSockets' },
  { label: 'DATA & SECURITY', value: 'PostgreSQL · MySQL · MongoDB · Redis · Encryption · Fintech Security · System Design' },
  { label: 'DEVOPS & INFRA', value: 'AWS · CloudFormation · CI/CD · Docker · Nginx · Linux · Prometheus · Grafana · Sentry' },
];

function App() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [projectFilter, setProjectFilter] = useState('ALL');
  const [menuOpen, setMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const filteredProjects = useMemo(() => {
    if (projectFilter === 'ALL') return projects;
    return projects.filter((project: Project) => project.eyebrow.includes(projectFilter));
  }, [projectFilter]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormStatus('success');
    const status = await sendEmail();
    if (status === 'success') event.currentTarget.reset();
    await new Promise((resolve) => setTimeout(resolve, 3000));
    setFormStatus('idle');
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const ActiveProjectIcon = activeProject?.icon;

  return (
    <div className="site-shell">
      <div className="scanlines" aria-hidden="true" />
      <header className="topbar">
        <button
          className="brand"
          onClick={() => scrollTo("top")}
          aria-label="Back to top"
        >
          <span className="brand-mark">
            <Terminal size={16} />
          </span>
          <span>
            peter<span className="accent-text">.</span>ndukwe
          </span>
        </button>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"}>
          <button onClick={() => scrollTo("work")}>
            <span>01</span> work
          </button>
          <button onClick={() => scrollTo("experience")}>
            <span>02</span> experience
          </button>
          <button onClick={() => scrollTo("contact")}>
            <span>03</span> contact
          </button>
          <a
            href="https://www.linkedin.com/in/pete-onum"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={15} /> LinkedIn
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero page-section">
          <div className="hero-copy">
            <p className="prompt">
              <span className="prompt-symbol">$</span> whoami
              <span className="cursor" />
            </p>
            <h1>
              Senior software
              <br />
              <span>engineer</span>
              <i>.</i>
            </h1>
            <p className="hero-lede">
              I design and ship high-scale systems for products where
              reliability, security, and thoughtful execution are
              non-negotiable.
            </p>
            <div className="hero-actions">
              <button
                className="button button-primary"
                onClick={() => scrollTo("work")}
              >
                Explore selected work <ArrowDownRight size={16} />
              </button>
              <button
                className="text-button"
                onClick={() => scrollTo("contact")}
              >
                Start a conversation <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
          <div className="hero-console">
            <div className="console-window">
              <div className="console-bar">
                <span className="window-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span>peter@lagos: ~</span>
                <span className="console-live">
                  <Circle size={7} fill="currentColor" /> online
                </span>
              </div>
              <div className="console-body">
                <p>
                  <span className="dim">01</span>{" "}
                  <span className="syntax-key">const</span> engineer = {"{"}
                </p>
                <p>
                  <span className="dim">02</span>&nbsp;&nbsp;name:{" "}
                  <span className="syntax-string">
                    &quot;Peter Ndukwe&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="dim">03</span>&nbsp;&nbsp;role:{" "}
                  <span className="syntax-string">
                    &quot;engineering leadership&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="dim">04</span>&nbsp;&nbsp;focus: [
                </p>
                <p>
                  <span className="dim">05</span>&nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="syntax-string">
                    &quot;distributed systems&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="dim">06</span>&nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="syntax-string">
                    &quot;fintech infrastructure&quot;
                  </span>
                  ,
                </p>
                <p>
                  <span className="dim">07</span>&nbsp;&nbsp;&nbsp;&nbsp;
                  <span className="syntax-string">
                    &quot;real-time communications&quot;
                  </span>
                </p>
                <p>
                  <span className="dim">08</span>&nbsp;&nbsp;],
                </p>
                <p>
                  <span className="dim">09</span>&nbsp;&nbsp;basedIn:{" "}
                  <span className="syntax-string">&quot;Lagos, NG&quot;</span>,
                </p>
                <p>
                  <span className="dim">10</span>&nbsp;&nbsp;experience:{" "}
                  <span className="syntax-number">6</span> +{" "}
                  <span className="syntax-string">&quot; years&quot;</span>
                </p>
                <p>
                  <span className="dim">11</span>
                  {"}"};
                </p>
                <p className="console-output">
                  <span className="prompt-symbol">$</span>{" "}
                  <span className="syntax-string">
                    ready to build what&apos;s next
                  </span>
                  <span className="cursor" />
                </p>
              </div>
            </div>
            <div className="availability">
              <span className="status-dot" /> Available for select conversations{" "}
              <span>Lagos · UTC+1</span>
            </div>
          </div>
        </section>

        <section className="signal-strip" aria-label="Core strengths">
          <div>
            <span className="strip-icon">
              <ShieldCheck size={16} />
            </span>
            <strong>SECURITY-FIRST</strong>
            <span>for systems that carry trust</span>
          </div>
          <div>
            <span className="strip-icon">
              <Database size={16} />
            </span>
            <strong>DATA-DRIVEN</strong>
            <span>from schema to observability</span>
          </div>
          <div>
            <span className="strip-icon">
              <Code2 size={16} />
            </span>
            <strong>END-TO-END</strong>
            <span>from RFC to production</span>
          </div>
        </section>

        <section className="page-section section-block" id="work">
          <div className="section-heading">
            <div>
              <p className="section-kicker">01 / selected work</p>
              <h2>Systems with a point of view.</h2>
            </div>
            <p className="section-note">
              A selection of products, infrastructure, and tools built across
              payments, operations, and developer experience.
            </p>
          </div>
          <div className="filter-row">
            {["ALL", "FINTECH", "CRYPTO", "RELIABILITY"].map(
              (filter: string) => (
                <button
                  key={filter}
                  className={
                    projectFilter === filter
                      ? "filter-chip active"
                      : "filter-chip"
                  }
                  onClick={() => setProjectFilter(filter)}
                >
                  {filter}
                </button>
              ),
            )}
          </div>
          <div className="project-grid">
            {filteredProjects.map((project: Project, index: number) => {
              const Icon = project.icon;
              const lastIndex = filteredProjects.length - 1;
              const expandLastTile = filteredProjects.length > 6;
              return (
                <article
                  key={project.name}
                  className={`project-card accent-${project.accent} ${index === 0 || (expandLastTile && index === lastIndex) ? "project-card-featured" : ""}`}
                  onClick={() => setActiveProject(project)}
                >
                  <div className="project-topline">
                    <span className="project-index">0{index + 1}</span>
                    <span className="project-icon">
                      <Icon size={19} />
                    </span>
                  </div>
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-footer">
                    <span className="project-cta">
                      View system notes <ArrowUpRight size={15} />
                    </span>
                    <span className="project-stack-count">
                      {project.stack.length} technologies
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="page-section section-block experience-section"
          id="experience"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">02 / experience</p>
              <h2>Built through responsibility.</h2>
            </div>
            <p className="section-note">
              Six-plus years of building reliable products, leading teams, and
              making complex systems easier to operate.
            </p>
          </div>
          <div className="experience-layout">
            <div className="timeline">
              {experiences.map((experience: Experience) => (
                <article
                  className="experience-item"
                  key={`${experience.role}-${experience.company}`}
                >
                  <div className="timeline-marker">
                    <span
                      className={
                        experience.current ? "marker-dot active" : "marker-dot"
                      }
                    />
                  </div>
                  <div className="experience-content">
                    <div className="experience-meta">
                      <span>{experience.period}</span>
                      {experience.current && (
                        <span className="current-badge">CURRENT</span>
                      )}
                    </div>
                    <h3>
                      {experience.role} <span>—</span> {experience.company}
                    </h3>
                    <p className="experience-location">{experience.location}</p>
                    <ul>
                      {experience.bullets.map((bullet: string) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
            <aside className="skills-panel">
              <div className="skills-panel-head">
                <Command size={17} />
                <span>capabilities.json</span>
                <span className="panel-dots">···</span>
              </div>
              {skillGroups.map((group: { label: string; value: string }) => (
                <div className="skill-group" key={group.label}>
                  <p>{group.label}</p>
                  <span>{group.value}</span>
                </div>
              ))}
              <div className="skills-footer">
                <span className="status-dot" /> Always learning
              </div>
            </aside>
          </div>
        </section>

        <section className="page-section contact-section" id="contact">
          <div className="contact-intro">
            <p className="section-kicker">03 / contact</p>
            <h2>
              Have a hard problem?
              <br />
              <span>Let&apos;s make it legible.</span>
            </h2>
            <p>
              Whether you&apos;re designing a new platform, scaling a team, or
              untangling a system, I&apos;d like to hear what you&apos;re
              working through.
            </p>
            <div className="contact-line">
              <Mail size={16} />
              <span>Best reached through the form</span>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                <span>01 / your name</span>
                <input
                  name="name"
                  required
                  minLength={2}
                  maxLength={120}
                  placeholder="Jane Doe"
                />
              </label>
              <label>
                <span>02 / email address</span>
                <input
                  type="email"
                  name="email"
                  required
                  maxLength={254}
                  placeholder="jane@company.com"
                />
              </label>
            </div>
            <label>
              <span>03 / what are you building?</span>
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={4000}
                placeholder="Tell me a little about the problem..."
                rows={5}
              />
            </label>
            <div className="form-bottom">
              <button
                className="button button-primary"
                type="submit"
                disabled={formStatus === "sending"}
              >
                {formStatus === "sending" ? "Sending..." : "Send message"}{" "}
                <Send size={15} />
              </button>
              {formStatus === "success" && (
                <p className="form-feedback success">
                  <Check size={15} /> Message received. I&apos;ll be in touch.
                </p>
              )}
              {formStatus === "error" && (
                <p className="form-feedback error">
                  Something went wrong. Please try again.
                </p>
              )}
            </div>
          </form>
        </section>
      </main>

      <footer className="footer">
        <span>© 2025 Peter Ndukwe</span>
        <span className="footer-command">
          <span className="prompt-symbol">$</span> built with intention
        </span>
        <a
          href="https://www.linkedin.com/in/pete-onum"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn <ExternalLink size={13} />
        </a>
      </footer>

      {activeProject && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setActiveProject(null)}
        >
          <div
            className={`project-modal accent-${activeProject.accent}`}
            role="dialog"
            aria-modal="true"
            aria-label={`${activeProject.name} details`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              <X size={18} />
            </button>
            <div className="modal-icon">
              {ActiveProjectIcon && <ActiveProjectIcon size={22} />}
            </div>
            <p className="project-eyebrow">{activeProject.eyebrow}</p>
            <h2>{activeProject.name}</h2>
            <p className="modal-description">{activeProject.description}</p>
            <div className="modal-detail">
              <span>01 / outcome</span>
              <p>{activeProject.impact}</p>
            </div>
            <div className="modal-detail">
              <span>02 / stack</span>
              <div className="modal-stack">
                {activeProject.stack.map((item: string) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            {activeProject.linkType && (
              <button
                className="text-button modal-link"
                onClick={() => window.open(activeProject.link, "_blank")}
              >
                Open {activeProject.linkType} <ExternalLink size={15} />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
