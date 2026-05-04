import React from "react";
import {
  FiActivity,
  FiAward,
  FiBookOpen,
  FiBox,
  FiBriefcase,
  FiCheckCircle,
  FiChevronDown,
  FiCode,
  FiCpu,
  FiDatabase,
  FiExternalLink,
  FiFileText,
  FiFolder,
  FiGithub,
  FiGrid,
  FiLayers,
  FiLinkedin,
  FiMapPin,
  FiMonitor,
  FiPlay,
  FiServer,
  FiSettings,
  FiTerminal,
  FiTool,
} from "react-icons/fi";
import "./App.css";

type PortfolioIcon = React.FC<React.SVGProps<SVGSVGElement>>;

type Experience = {
  role: string;
  company: string;
  mode: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

type SkillGroup = {
  title: string;
  icon: PortfolioIcon;
  items: string[];
};

type Impact = {
  file: string;
  title: string;
  description: string;
  stack: string[];
};

const asIcon = (Icon: unknown) => Icon as PortfolioIcon;

const Icons = {
  Activity: asIcon(FiActivity),
  Award: asIcon(FiAward),
  BookOpen: asIcon(FiBookOpen),
  Box: asIcon(FiBox),
  Briefcase: asIcon(FiBriefcase),
  CheckCircle: asIcon(FiCheckCircle),
  ChevronDown: asIcon(FiChevronDown),
  Code: asIcon(FiCode),
  Cpu: asIcon(FiCpu),
  Database: asIcon(FiDatabase),
  ExternalLink: asIcon(FiExternalLink),
  FileText: asIcon(FiFileText),
  Folder: asIcon(FiFolder),
  Github: asIcon(FiGithub),
  Grid: asIcon(FiGrid),
  Layers: asIcon(FiLayers),
  Linkedin: asIcon(FiLinkedin),
  MapPin: asIcon(FiMapPin),
  Monitor: asIcon(FiMonitor),
  Play: asIcon(FiPlay),
  Server: asIcon(FiServer),
  Settings: asIcon(FiSettings),
  Terminal: asIcon(FiTerminal),
  Tool: asIcon(FiTool),
};

const profile = {
  name: "Mohit Wankhade",
  title: "Software Engineer",
  focus: "Angular | .NET | SQL Server",
  location: "Bengaluru, India",
  github: "https://github.com/MOHITWANKHADE",
  linkedin: "https://www.linkedin.com/in/mohit-wankhade-6b7989157/",
  avatar: "https://github.com/MOHITWANKHADE.png?size=1200",
};

const stats = [
  { label: "Software engineering", value: "4+ yrs" },
  { label: "Record workflow scale", value: "100k users" },
  { label: "Download time improved to", value: "30-45 min" },
];

const experiences: Experience[] = [
  {
    role: "Software Engineer",
    company: "Eurofins",
    mode: "Hybrid",
    period: "Feb 2025 - Present",
    summary:
      "Building and maintaining proprietary lab testing software used across multiple facilities.",
    highlights: [
      "Developing front-end features with Angular and back-end services on .NET Framework 4.8.",
      "Managing SQL Server storage, retrieval, reporting, and performance-oriented database work.",
      "Configuring Grafana dashboards for application logging, monitoring, and error tracking.",
      "Collaborating with QA and business teams for smooth feature and bug-fix delivery.",
    ],
    stack: ["Angular", ".NET Framework 4.8", "SQL Server", "Grafana"],
  },
  {
    role: "Software Engineer",
    company: "TSS Software Limited",
    mode: "Remote",
    period: "Jun 2023 - Feb 2025",
    summary:
      "Owned product workflows and guided a small engineering team through delivery and review cycles.",
    highlights: [
      "Created an end-to-end employee lifecycle workflow for creation, verification, and deletion.",
      "Led 2 developers through code reviews, knowledge transfer, and mentorship.",
      "Automated testing workflows using Selenium APIs to improve reliability and repeatability.",
    ],
    stack: [
      "Angular",
      "SQL",
      "ASP.NET Core",
      "C#",
      "ASP.NET Web API",
      "ASP.NET MVC",
    ],
  },
  {
    role: "Associate Software Engineer",
    company: "TSS Software Limited",
    mode: "Remote",
    period: "Jan 2022 - Jun 2023",
    summary:
      "Focused on API ownership, SQL optimization, and performance improvements for high-volume users.",
    highlights: [
      "Reduced record download time for 100k users from 4-5 hours to 30-45 minutes.",
      "Optimized database indexing and complex SQL joins for faster query execution.",
      "Built multi-threaded C# data fetching using available CPU cores.",
      "Owned Image Comparison and Confidence Scores APIs through deployment and maintenance.",
    ],
    stack: [
      "AngularJS",
      "ASP.NET Core",
      "SQL",
      "C#",
      "Multi-threading",
      "Automation",
      "Git",
    ],
  },
  {
    role: "Business Development Analyst",
    company: "College Dunia",
    mode: "Remote",
    period: "Sept 2020 - Dec 2020",
    summary:
      "Worked with traffic analysis and automation tooling before moving fully into software engineering.",
    highlights: [
      "Created automation tools for website traffic analysis.",
      "Analyzed search keywords and supported database-backed reporting.",
    ],
    stack: ["Data Science", "Pandas", "Matplotlib", "Database Management"],
  },
];

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    icon: Icons.Code,
    items: [
      "C#",
      "TypeScript",
      "JavaScript",
      "C++",
      "C",
      "HTML",
      "CSS",
      "Java",
    ],
  },
  {
    title: "Frameworks",
    icon: Icons.Layers,
    items: [
      "Angular",
      "AngularJS",
      "ASP.NET Core",
      "ASP.NET Web API",
      "ASP.NET MVC",
      ".NET Framework 4.8",
      "Spring Boot",
    ],
  },
  {
    title: "Databases",
    icon: Icons.Database,
    items: ["SQL Server", "MySQL", "SQLite", "MongoDB"],
  },
  {
    title: "Tools",
    icon: Icons.Tool,
    items: [
      "Git",
      "Visual Studio",
      "Postman",
      "Swagger API",
      "Grafana",
      "Selenium APIs",
    ],
  },
];

const impactFiles: Impact[] = [
  {
    file: "lab-testing.module.ts",
    title: "Lab Testing Software",
    description:
      "Feature development and maintenance for internal Eurofins lab testing workflows across front-end, back-end, database, and monitoring layers.",
    stack: ["Angular", ".NET 4.8", "SQL Server", "Grafana"],
  },
  {
    file: "employee-lifecycle.workflow.ts",
    title: "Employee Lifecycle Workflow",
    description:
      "End-to-end workflow covering employee creation, verification, deletion, testing automation, review, and delivery coordination.",
    stack: ["Angular", "ASP.NET Core", "SQL", "Selenium"],
  },
  {
    file: "records-performance.service.cs",
    title: "High Volume Record Optimization",
    description:
      "Reduced 100k-user record download windows from hours to minutes using SQL indexing, join optimization, and multi-threaded C# fetching.",
    stack: ["C#", "SQL", "Multi-threading", "ASP.NET"],
  },
  {
    file: "confidence-score.api.cs",
    title: "Image Comparison APIs",
    description:
      "Owned deployment and maintenance of Image Comparison and Confidence Scores APIs, keeping service behavior reliable for production users.",
    stack: ["ASP.NET Core", "API Ownership", "Git", "Deployment"],
  },
];

const certifications = [
  "C#",
  "Cloud Computing",
  "Python Bootcamp",
  "SQL Server Query Optimization",
];

const explorerFiles = [
  { icon: Icons.FileText, name: "about-mohit.ts" },
  { icon: Icons.Briefcase, name: "experience.json" },
  { icon: Icons.Database, name: "database-work.sql" },
  { icon: Icons.Award, name: "certifications.md" },
  { icon: Icons.Terminal, name: "connect.sh" },
];

function App() {
  return (
    <div className="workbench">
      <header className="titlebar" aria-label="Portfolio window">
        <div className="traffic-lights" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className="window-title">
          <Icons.Code aria-hidden="true" />
          mohit-wankhade.portfolio
        </div>
        <div className="window-actions" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </header>

      <div className="workspace">
        <aside className="activity-bar" aria-label="Workspace navigation">
          <a href="#about" aria-label="About">
            <Icons.FileText aria-hidden="true" />
          </a>
          <a href="#experience" aria-label="Experience">
            <Icons.Briefcase aria-hidden="true" />
          </a>
          <a href="#skills" aria-label="Skills">
            <Icons.Grid aria-hidden="true" />
          </a>
          <a href="#impact" aria-label="Impact">
            <Icons.Activity aria-hidden="true" />
          </a>
          <a href="#contact" aria-label="Social links">
            <Icons.Terminal aria-hidden="true" />
          </a>
          <span className="activity-bar__spacer" />
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Icons.Github aria-hidden="true" />
          </a>
        </aside>

        <aside className="explorer">
          <div className="profile-card">
            <img src={profile.avatar} alt={`${profile.name} avatar`} />
            <div>
              <strong>{profile.name}</strong>
              <span>{profile.title}</span>
            </div>
          </div>

          <div className="explorer__section">
            <div className="explorer__label">
              <Icons.ChevronDown aria-hidden="true" />
              Explorer
            </div>
            <div className="folder-row">
              <Icons.Folder aria-hidden="true" />
              Mohit Portfolio
            </div>
            <nav className="file-tree" aria-label="Portfolio files">
              {explorerFiles.map(({ icon: Icon, name }) => (
                <a href={`#${name.split(".")[0]}`} key={name}>
                  <Icon aria-hidden="true" />
                  {name}
                </a>
              ))}
            </nav>
          </div>

          <div className="explorer__section explorer__section--compact">
            <div className="explorer__label">
              <Icons.ChevronDown aria-hidden="true" />
              Outline
            </div>
            <a href="#experience">Professional Experience</a>
            <a href="#skills">Technical Skills</a>
            <a href="#education">Education</a>
          </div>
        </aside>

        <main className="editor">
          <nav className="tabs" aria-label="Open portfolio tabs">
            <a className="tab tab--active" href="#about">
              <Icons.FileText aria-hidden="true" />
              about-mohit.ts
            </a>
            <a className="tab" href="#experience">
              <Icons.Briefcase aria-hidden="true" />
              experience.json
            </a>
            <a className="tab" href="#skills">
              <Icons.Grid aria-hidden="true" />
              skills.ts
            </a>
          </nav>

          <section className="hero-editor" id="about">
            <div className="code-pane" id="about-mohit">
              <div className="pane-heading">
                <span>about-mohit.ts</span>
                <Icons.Play aria-hidden="true" />
              </div>
              <pre aria-label="Profile summary">
                <code>
                  <span className="line-number">01</span>
                  <span className="token-keyword">const</span> engineer = {"{"}
                  {"\n"}
                  <span className="line-number">02</span>
                  {"  "}name:{" "}
                  <span className="token-string">'{profile.name}'</span>,{"\n"}
                  <span className="line-number">03</span>
                  {"  "}role:{" "}
                  <span className="token-string">'{profile.title}'</span>,{"\n"}
                  <span className="line-number">04</span>
                  {"  "}focus:{" "}
                  <span className="token-string">'{profile.focus}'</span>,{"\n"}
                  <span className="line-number">05</span>
                  {"  "}location:{" "}
                  <span className="token-string">'{profile.location}'</span>,
                  {"\n"}
                  <span className="line-number">06</span>
                  {"  "}builds:{" "}
                  <span className="token-string">
                    'enterprise web apps, APIs, SQL workflows'
                  </span>
                  ,{"\n"}
                  <span className="line-number">07</span>
                  {"  "}mindset:{" "}
                  <span className="token-string">
                    'performance, reliability, clean delivery'
                  </span>
                  ,{"\n"}
                  <span className="line-number">08</span>
                  {"};"}
                </code>
              </pre>
            </div>

            <div className="preview-pane">
              <div className="preview-pane__header">
                <Icons.Monitor aria-hidden="true" />
                Live Preview
              </div>
              <div className="preview-profile">
                <img src={profile.avatar} alt="" />
                <p className="eyebrow">
                  <Icons.MapPin aria-hidden="true" />
                  {profile.location}
                </p>
                <h1>{profile.name}</h1>
                <p>
                  Software Engineer experienced in Angular, .NET, SQL Server,
                  monitoring dashboards, API delivery, and performance-focused
                  enterprise workflows.
                </p>
                <div className="preview-actions">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    <Icons.Github aria-hidden="true" />
                    GitHub
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">
                    <Icons.Linkedin aria-hidden="true" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="stats-strip" aria-label="Career highlights">
            {stats.map((stat) => (
              <div className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </section>

          <section className="editor-section" id="experience">
            <div className="section-title">
              <Icons.Briefcase aria-hidden="true" />
              <div>
                <span>experience.json</span>
                <h2>Professional Experience</h2>
              </div>
            </div>

            <div className="experience-list">
              {experiences.map((job) => (
                <article
                  className="experience-card"
                  key={`${job.company}-${job.role}`}
                >
                  <div className="experience-card__header">
                    <div>
                      <p>{job.period}</p>
                      <h3>
                        {job.role} <span>@ {job.company}</span>
                      </h3>
                    </div>
                    <span>{job.mode}</span>
                  </div>
                  <p className="experience-card__summary">{job.summary}</p>
                  <ul>
                    {job.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="chip-row" aria-label={`${job.company} stack`}>
                    {job.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editor-section" id="impact">
            <div className="section-title">
              <Icons.Activity aria-hidden="true" />
              <div>
                <span>impact-files/</span>
                <h2>Work That Shows The Pattern</h2>
              </div>
            </div>

            <div className="impact-grid">
              {impactFiles.map((item) => (
                <article className="impact-card" key={item.file}>
                  <div className="file-label">
                    <Icons.FileText aria-hidden="true" />
                    {item.file}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="chip-row">
                    {item.stack.map((stackItem) => (
                      <span key={stackItem}>{stackItem}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editor-section" id="skills">
            <div className="section-title">
              <Icons.Cpu aria-hidden="true" />
              <div>
                <span>skills.ts</span>
                <h2>Technical Skills</h2>
              </div>
            </div>

            <div className="skills-grid">
              {skillGroups.map(({ title, icon: Icon, items }) => (
                <article className="skill-group" key={title}>
                  <div>
                    <Icon aria-hidden="true" />
                    <h3>{title}</h3>
                  </div>
                  <div className="chip-row">
                    {items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="editor-section split-section" id="education">
            <article className="terminal-card">
              <div className="terminal-card__bar">
                <Icons.Terminal aria-hidden="true" />
                education.md
              </div>
              <div className="terminal-lines">
                <p>
                  <span>$</span> degree --show
                </p>
                <strong>B.Tech in Information Technology</strong>
                <p>Narsee Monjee Institute of Management Studies</p>
                <p>
                  <span>$</span> school --senior-secondary
                </p>
                <p>Christu Jyoti Convent Senior Secondary School | CBSE</p>
              </div>
            </article>

            <article className="terminal-card">
              <div className="terminal-card__bar">
                <Icons.Award aria-hidden="true" />
                certifications.md
              </div>
              <div className="cert-list">
                {certifications.map((item) => (
                  <span key={item}>
                    <Icons.CheckCircle aria-hidden="true" />
                    {item}
                  </span>
                ))}
              </div>
            </article>
          </section>

          <section className="contact-terminal" id="contact">
            <div className="terminal-card__bar">
              <Icons.Terminal aria-hidden="true" />
              connect.sh
            </div>
            <div className="contact-terminal__content" id="connect">
              <div>
                <p>
                  <span>$</span> ./connect-with-mohit
                </p>
                <h2>
                  Open to engineering conversations, collaboration, and
                  portfolio reviews.
                </h2>
              </div>
              <div className="preview-actions">
                <a href={profile.github} target="_blank" rel="noreferrer">
                  <Icons.Github aria-hidden="true" />
                  GitHub
                  <Icons.ExternalLink aria-hidden="true" />
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icons.Linkedin aria-hidden="true" />
                  LinkedIn
                  <Icons.ExternalLink aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="statusbar">
        <span>
          <Icons.Server aria-hidden="true" />
          Angular | .NET | SQL Server
        </span>
        <span>
          <Icons.Box aria-hidden="true" />
          Bengaluru, India
        </span>
        <span>
          <Icons.Settings aria-hidden="true" />
          Built with React
        </span>
      </footer>
    </div>
  );
}

export default App;
