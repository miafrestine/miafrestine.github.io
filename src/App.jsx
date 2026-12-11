import ContactForm from "./ContactForm";
import ChatAssistant from "./ChatAssistant";
import "./ashen-hollow.css";
import "./certificate-carousel.css";
import "./work-grid.css";
import "./dark-theme.css";
import "./skills-carousel.css";
import useCarousel from "./useCarousel";
import React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Award,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Code2,
  Compass,
  Download,
  Eye,
  Figma,
  Github,
  Globe2,
  Layers3,
  Linkedin,
  Lightbulb,
  Zap,
  Mail,
  Menu,
  Moon,
  MousePointer2,
  Palette,
  PenTool,
  Rocket,
  Sun,
  X
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Café POS",
    category: "Web application",
    description: "A tablet-style café register built with React. It covers menu browsing with Small, Medium and Large sizes, cash and card checkout, staff PIN sign-in, and end-of-shift X and Z reports.",
    tags: ["React", "POS interface", "Shift reports"],
    theme: "peach",
    kind: "cafe",
    label: "CAFE POS / SHIFT ACTIVE",
    url: "https://cafe-pos-umber.vercel.app",
    repo: "https://github.com/miafrestine/cafe-pos",
  },
  {
    number: "02",
    title: "Pharmacy Website",
    category: "Website design",
    description: "A WordPress website built for a local pharmacy as an individual project. I gathered the owner's information, then designed and built the site with Elementor so the owner can manage the content later. It is a local build for now, shown through a walkthrough video.",
    tags: ["WordPress", "Elementor", "Responsive layout"],
    theme: "mint",
    kind: "pharmacy",
    label: "CAREPLUS / YOUR HEALTH, OUR PRIORITY",
    video: "/videos/pharmacy-walkthrough.mp4",
  },
  {
    number: "04",
    title: "Department Infographics",
    category: "Graphic design",
    description: "Informative visual materials made for a school department, turning information into clear, engaging layouts.",
    tags: ["Infographics", "Layout design"],
    theme: "blue",
    kind: "infographic",
    label: "LEARN / CREATE / CONNECT",
  },
  {
    number: "05",
    title: "SubSplit",
    category: "UI & web design",
    description: "A dynamic billing ledger for boarding houses. It splits shared water and electricity costs using each tenant's own move-in cycle, so mid-month moves stop causing disputes.",
    tags: ["Billing ledger", "Pro-rata splitting", "Dark UI"],
    theme: "lavender",
    kind: "subsplit",
    label: "SUBSPLIT / DYNAMIC BILLING LEDGER",
    shots: [{ label: "Landing page", src: "/subsplit.png" }],
  },
  {
    number: "03",
    title: "SchedPlus",
    category: "UI & web design",
    description: "A web-based academic scheduling system for Fellowship Baptist College. It replaces the registrar's spreadsheets with one conflict-checked calendar and role-based views for the registrar, teachers, and students.",
    tags: ["Capstone", "Conflict detection", "Role-based views"],
    theme: "peach",
    kind: "schedplus",
    label: "SCHEDPLUS / ACADEMIC SCHEDULING",
    shots: [{ label: "The old way", src: "/schedplus-old.png" }, { label: "SchedPlus", src: "/schedplus.png" }],
  },
  {
    number: "06",
    title: "Ashen Hollow",
    category: "Game development",
    description: "A 2D visual novel game centered on interactive storytelling, built with Godot and GDScript and exported to run directly in the browser.",
    tags: ["Godot", "GDScript", "Visual novel"],
    theme: "lavender",
    kind: "ashen",
    label: "ASHEN HOLLOW / BROWSER BUILD",
    url: "https://ashenhollow.duckdns.org/",
    repo: "https://github.com/mia-0p/ashen-hollow",
  },
];

const certificates = [
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    date: "October 21, 2026",
    preview: "/certificates/introduction-to-cybersecurity.png",
    pdf: "/certificates/introduction_to_cybersecurity.pdf",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "October 21, 2026",
    preview: "/certificates/introduction-to-data-science.png",
    pdf: "/certificates/introduction_to_data_science.pdf",
  },
  {
    title: "Introduction to AI Literacy and Responsible Use",
    issuer: "MAPUA University · OpenLearning",
    date: "September 14, 2026",
    pdf: "/certificates/introductiontoailiteracyandresponsibleuse.pdf",
  },
];

const SCHED_CELLS = ["gold", "", "gold", "maroon", "teal", "maroon", "teal", "maroon", "", "gold", "navy", "navy", "", "gold", "", "teal", "", "navy", "", ""];

function ProjectArtwork({ kind }) {
  if (kind === "pos") return (
    <div className="mock-window pos-window">
      <div className="mock-top"><span className="mock-logo"><span className="logo-dot"/> pointly</span><span className="mock-pill">● System online</span></div>
      <div className="pos-content">
        <div className="mock-sidebar"><i/><i/><i/><i/></div>
        <div className="pos-main">
          <div className="mock-eyebrow">MONDAY, OCTOBER 12</div><div className="mock-title">Good morning 👋</div>
          <div className="pos-stats"><div><small>Total sales</small><b>₱24,580</b><span>↗ 12.8%</span></div><div><small>Orders</small><b>128</b><span>Today</span></div></div>
          <div className="pos-chart"><div className="chart-lines"/>{[35,55,43,72,48,82,63,92,68,76,58,88].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div>
        </div>
      </div>
    </div>
  );
  if (kind === "ashen") return (
    <div className="ashen-window" role="img" aria-label="Ashen Hollow title artwork">
      <span className="ashen-moon"/>
      <div className="ashen-embers"><i/><i/><i/><i/><i/></div>
      <div className="ashen-copy"><span className="ashen-eyebrow">BROWSER BUILD / GODOT</span><h3 className="ashen-title">Ashen<em>Hollow</em></h3><span className="ashen-pill">OPEN IN BROWSER</span></div>
      <div className="ashen-ridge"/>
    </div>
  );
  if (kind === "pharmacy") return <img className="pharmacy-preview" src="/avery.png" alt="Avery's Drugmart pharmacy website homepage" />;
  if (kind === "cafe") return (
    <div className="cafe-window">
      <div className="cafe-side"><i/><i/><i/><i/></div>
      <div className="cafe-menu">
        <div className="cafe-head"><span className="cafe-logo">☕ cafe pos</span><span className="mock-pill">● Shift active</span></div>
        <div className="cafe-tabs"><span className="on">Coffee</span><span>Tea</span><span>Meal</span></div>
        <div className="cafe-items">
          <div><i/><b>Espresso</b><small>₱125.00</small></div>
          <div><i/><b>Cold Brew</b><small>₱145.00</small></div>
          <div><i/><b>Caramel Macchiato</b><small>₱185.00</small></div>
        </div>
      </div>
      <div className="cafe-ticket">
        <small>ORDER #2156</small>
        <p><span>Espresso</span><b>₱125</b></p>
        <p><span>Cold Brew</span><b>₱145</b></p>
        <div className="cafe-total"><span>Total</span><b>₱270</b></div>
        <span className="cafe-pay">Pay ₱270</span>
      </div>
    </div>
  );
  if (kind === "subsplit") return (
    <div className="ss-window">
      <div className="ss-nav"><b>SubSplit</b><span className="ss-pill">Features　About　How It Works</span><span className="ss-btn">Sign Up</span></div>
      <div className="ss-hero"><div><h3><span>A dynamic billing</span><br/><em>ledger system</em> for landlord properties.</h3><span className="ss-cta">Get Started</span></div><div className="ss-orb"><Zap size={26}/></div></div>
      <div className="ss-cards"><i/><i/><i/></div>
    </div>
  );
  if (kind === "schedplus") return (
    <div className="sp-window">
      <div className="sp-nav"><b>Sched<span>Plus</span></b><span className="sp-login">Login</span></div>
      <div className="sp-bar"><span>The registrar's Monday morning</span><span className="sp-toggle"><i/></span></div>
      <div className="sp-grid">{["MON", "TUE", "WED", "THU", "FRI"].map((d) => <span className="sp-h" key={d}>{d}</span>)}{SCHED_CELLS.map((c, i) => <i key={i} className={c}/>)}</div>
    </div>
  );
  if (kind === "landing") return (
    <div className="landing-window">
      <div className="landing-nav"><span>studio<span className="landing-star">✳</span></span><span>Work　 About　 Journal</span><span>Let's talk ↗</span></div>
      <div className="landing-copy"><span className="mock-eyebrow">DESIGN THAT MOVES YOU</span><h3>Make room<br/>for <em>better ideas.</em></h3><p>Thoughtful digital experiences for curious people.</p><div className="landing-orb"><span>✳</span></div></div>
      <div className="landing-footer">CREATIVE DIRECTION <span>2025 — 2026</span></div>
    </div>
  );
  return (
    <div className="info-window">
      <div className="info-top"><span>STUDENT LIFE / INFO SERIES</span><span>VOL. 01</span></div>
      <div className="info-body"><div className="info-vertical">DESIGN • LEARN • GROW</div><div className="info-main"><span className="info-sun">✳</span><h3>Ideas into<br/><em>impact.</em></h3><p>Clear information.<br/>Creative communication.</p><div className="info-bars"><i/><i/><i/></div></div><div className="info-sticker">KEEP<br/>CURIOUS!</div></div>
      <div className="info-bottom"><span>DEPARTMENT INFOGRAPHICS</span><span>01 / 04</span></div>
    </div>
  );
}

function Viewer({ project, onClose }) {
  const [tab, setTab] = useState(0);
  const [failed, setFailed] = useState({});

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  const shot = project.shots[tab];
  return (
    <div className="viewer" role="dialog" aria-modal="true" aria-label={`${project.title} landing page`} onClick={onClose}>
      <div className="viewer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="viewer-bar">
          <b>{project.title}</b>
          {project.shots.length > 1 && <div className="viewer-tabs">{project.shots.map((s, i) => <button type="button" key={s.label} className={i === tab ? "on" : ""} onClick={() => setTab(i)}>{s.label}</button>)}</div>}
          <button type="button" className="viewer-close" onClick={onClose} aria-label="Close"><X size={18}/></button>
        </div>
        <div className="viewer-scroll">
          {failed[shot.src]
            ? <p className="viewer-missing">Screenshot not found. Add it to the public folder as <code>{shot.src}</code>.</p>
            : <img src={shot.src} alt={`${project.title} landing page, ${shot.label}`} onError={() => setFailed((f) => ({ ...f, [shot.src]: true }))} />}
        </div>
      </div>
    </div>
  );
}

function PDFModal({ title, pdf, downloadName, showDownload = true, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    const previousActiveElement = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const focusableElements = () => Array.from(
      document.querySelectorAll(".pdf-modal-panel a[href], .pdf-modal-panel button:not([disabled]), .pdf-modal-panel iframe[tabindex='0']")
    );
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = focusableElements();
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previousActiveElement instanceof HTMLElement) previousActiveElement.focus();
    };
  }, [onClose]);

  return (
    <div className="viewer pdf-viewer" role="dialog" aria-modal="true" aria-labelledby="pdf-modal-title" onClick={onClose}>
      <div className="pdf-modal-panel" onClick={(event) => event.stopPropagation()}>
        <div className="pdf-modal-header">
          <h2 id="pdf-modal-title">{title}</h2>
          {showDownload && <a className="pdf-download" href={pdf} download={downloadName}><Download size={16}/> Download PDF</a>}
          <button ref={closeButtonRef} type="button" className="pdf-close" onClick={onClose} aria-label={`Close ${title} modal`}><X size={19}/></button>
        </div>
        <iframe className="pdf-frame" src={pdf} title={`${title} PDF`} tabIndex="0"/>
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All work");
  const [isDarkTheme, setIsDarkTheme] = useState(false);
  const [headerTransparent, setHeaderTransparent] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const toggleProjects = () => setShowAllProjects(!showAllProjects);
  const [pdfToView, setPdfToView] = useState(null);
  const closePDF = useCallback(() => setPdfToView(null), []);
  const skillsCarousel = useCarousel(".skill-card");

  const certTrackRef = useRef(null);
  const [certIndex, setCertIndex] = useState(0);
  const [certPages, setCertPages] = useState(certificates.length);
  const [certEdges, setCertEdges] = useState({ start: true, end: false });
  const certMetrics = () => {
    const track = certTrackRef.current;
    const card = track && track.querySelector(".certificate-card");
    if (!track || !card) return null;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return { track, gap, step: card.getBoundingClientRect().width + gap };
  };
  const onCertScroll = () => {
    const m = certMetrics();
    if (!m) return;
    const { track, gap, step } = m;
    const visible = Math.max(1, Math.round((track.clientWidth + gap) / step));
    const pages = Math.max(1, certificates.length - visible + 1);
    const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 2;
    setCertPages(pages);
    setCertIndex(atEnd ? pages - 1 : Math.min(pages - 1, Math.round(track.scrollLeft / step)));
    setCertEdges({ start: track.scrollLeft <= 2, end: atEnd });
  };
  const certBehavior = () => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth");
  const scrollCerts = (direction) => {
    const m = certMetrics();
    if (m) m.track.scrollBy({ left: direction * m.step, behavior: certBehavior() });
  };
  const goToCert = (index) => {
    const m = certMetrics();
    if (m) m.track.scrollTo({ left: index * m.step, behavior: certBehavior() });
  };
  useEffect(() => {
    onCertScroll();
    window.addEventListener("resize", onCertScroll);
    return () => window.removeEventListener("resize", onCertScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeFilter, showAllProjects]);

  useEffect(() => {
    let previousScrollY = window.scrollY;
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setHeaderTransparent(currentScrollY > previousScrollY && currentScrollY > 80);
      previousScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filters = ["All work", "Web design", "Web application", "Graphic design", "Game development"];
  const FEATURED_COUNT = 3;
  const filteredProjects = [...projects].sort((a, b) => a.number.localeCompare(b.number)).filter((project) => {
    if (activeFilter === "All work") return true;
    if (activeFilter === "Web design") return ["Website design", "UI & web design"].includes(project.category);
    return project.category === activeFilter;
  });

  const collapsible = activeFilter === "All work";
  const featuredProjects = collapsible ? filteredProjects.slice(0, FEATURED_COUNT) : filteredProjects;
  const extraProjects = collapsible ? filteredProjects.slice(FEATURED_COUNT) : [];
  const hiddenProjectCount = extraProjects.length;

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell" data-theme={isDarkTheme ? "dark" : "light"}>
      <header className={headerTransparent ? "site-header is-transparent" : "site-header"}>
        <a href="#home" className="brand" aria-label="Mia Patiluna home"><span className="brand-mark">m<span>.</span><span>p</span></span></a>
        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#work" onClick={closeMenu}>Selected work <span>↘</span></a>
          <a href="#about" onClick={closeMenu}>About me</a>
          <a href="#skills" onClick={closeMenu}>Skills</a>
          <a href="#certificates" onClick={closeMenu}>Certificates</a>
          <a href="#contact" className="nav-contact mobile-connect" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
        </nav>
        <div className="header-actions">
          <a href="#contact" className="header-connect">Let's connect <ArrowUpRight size={15}/></a>
          <button className="theme-toggle" type="button" onClick={() => setIsDarkTheme(!isDarkTheme)} aria-label={`Switch to ${isDarkTheme ? "light" : "dark"} theme`} aria-pressed={isDarkTheme} title={`Switch to ${isDarkTheme ? "light" : "dark"} theme`}>{isDarkTheme ? <Sun size={18}/> : <Moon size={18}/>}</button>
        </div>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow reveal"><span className="eyebrow-line"/> HELLO, I'M MIA — AN IT STUDENT WHO LOVES TO BUILD</div>
            <h1 className="hero-title reveal">I turn ideas<br/>into <span className="serif-word">digital</span><br/><span className="title-last">experiences<span className="title-period">.</span></span></h1>
            <p className="hero-description reveal">I'm Mia Patiluna, a fourth-year BSIT student who enjoys building websites and applications that people can actually use. I love creating digital experiences that feel thoughtful, look good, and work for real people.</p>
            <div className="hero-actions reveal"><a className="button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a><button type="button" className="button-secondary" onClick={() => setPdfToView({ title: "Mia Patiluna — CV", pdf: "/resume.pdf", downloadName: "Mia-Patiluna-CV.pdf" })}><Eye size={15}/> View CV</button></div>
            <div className="hero-meta reveal"><span className="meta-icon" aria-hidden="true"><span className="meta-dot"/></span><div><b>Currently looking for OJT</b><span>Ready to learn, collaborate, and grow.</span></div></div>
          </div>
          <div className="hero-visual reveal">
            <div className="visual-grid"/>
            <div className="floating-label label-top"><span className="label-star"><PenTool size={16}/></span> DESIGN WITH PURPOSE</div>
            <div className="portrait-card">
              <div className="portrait-top"><span>CREATIVE MINDSET</span><span>01 — 04</span></div>
              <div className="portrait-abstract"><div className="abstract-ring ring-one"/><div className="abstract-ring ring-two"/><img className="profile-image" src="/profile.png" alt="Mia Patiluna"/><div className="abstract-badge" aria-hidden="true"><MousePointer2 size={20}/></div><div className="abstract-spark">✦</div></div>
              <div className="portrait-bottom"><span>WEB DESIGN</span><span>WEB DEVELOPMENT</span></div>
            </div>
            <div className="floating-note"><span className="note-icon"><Palette size={16}/></span><span><b>Design + technology</b><small>Where my interests meet</small></span></div>
          </div>
        </section>

        <section className="intro-strip">
          <div className="section-wrap strip-inner"><span>MY CREATIVE CORNER</span><div className="strip-statement">A little bit of <em>logic.</em> A little bit of <em>magic.</em> A whole lot of curiosity. <Lightbulb size={18}/></div></div>
        </section>

        <section className="work-section section-wrap section-pad" id="work">
          <div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> THE THINGS I'VE MADE</div><h2>Selected <span className="serif-word">work.</span></h2></div><p>A collection of school projects and creative explorations where I practiced turning ideas into useful, user-friendly experiences.</p></div>
          <div className="filter-row reveal">{filters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? "filter-chip active" : "filter-chip"}>{filter}{activeFilter === filter && <span>↗</span>}</button>)}</div>
          {[{ key: "featured", list: featuredProjects }, { key: "extra", list: extraProjects }].map((group) => group.list.length > 0 && (
            <div key={group.key} className={group.key === "extra" ? (showAllProjects ? "work-extra is-open" : "work-extra") : undefined} aria-hidden={group.key === "extra" && !showAllProjects ? "true" : undefined}>
              <div className={group.key === "extra" ? "work-extra-clip" : undefined}>
                <div className={group.key === "extra" ? "project-grid work-extra-grid" : "project-grid"}>
            {group.list.map((project, index) => <article className={`project-card reveal ${project.theme}`} key={project.number} style={{transitionDelay:`${index * 90}ms`}}>
              <a href={project.url ?? project.video ?? "#contact"} {...((project.url || project.video) ? { target: "_blank", rel: "noreferrer" } : {})} className="project-art" onClick={project.shots ? (e) => { e.preventDefault(); setViewer(project); } : undefined} aria-label={project.shots ? `View ${project.title} landing page` : project.url ? `Open ${project.title}` : project.video ? `Watch ${project.title} walkthrough` : `Ask about ${project.title}`}><ProjectArtwork kind={project.kind}/><span className="project-open"><ArrowUpRight size={18}/></span></a>
              <div className="project-details"><div className="project-topline"><span>{project.category}</span><span>{project.number}</span></div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-row">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.shots && <div className="project-links"><button type="button" className="inline-link view-link" onClick={() => setViewer(project)}>View landing page <ArrowUpRight size={14}/></button></div>}{project.video && <div className="project-links"><a className="inline-link" href={project.video} target="_blank" rel="noreferrer">Watch walkthrough <ArrowUpRight size={14}/></a></div>}{project.url && <div className="project-links"><a className="inline-link" href={project.url} target="_blank" rel="noreferrer">Live demo <ArrowUpRight size={14}/></a>{project.repo && <a className="inline-link" href={project.repo} target="_blank" rel="noreferrer"><Github size={14}/> Source code</a>}</div>}</div>
            </article>)}
                </div>
              </div>
            </div>
          ))}
          {hiddenProjectCount > 0 && <div className="reveal" style={{ display: "flex", justifyContent: "center", marginTop: 34 }}><button type="button" className="inline-link view-link" onClick={toggleProjects} aria-expanded={showAllProjects}>{showAllProjects ? "Show fewer projects" : "Show more projects"} <ArrowDown size={14} aria-hidden="true" style={{ transform: showAllProjects ? "rotate(180deg)" : "none", transition: "transform .25s" }}/></button></div>}
          <div className="work-footnote reveal"><span className="footnote-icon"><Layers3 size={16}/></span> These projects were created as academic and group requirements. More case studies coming soon. <span className="footnote-star"><Rocket size={18}/></span></div>
        </section>

        <section className="about-section" id="about">
          <div className="section-wrap about-layout section-pad">
            <div className="about-left reveal"><div className="eyebrow"><span className="eyebrow-line"/> A LITTLE ABOUT ME</div><h2>Curious by nature.<br/><span className="serif-word">Creative</span> by choice.</h2><div className="about-stamp"><span>STUDENT</span><span>DESIGNER</span><span>BUILDER</span><Compass size={19}/></div></div>
            <div className="about-right reveal"><p className="about-lead">I enjoy the space where design meets technology.</p><p>As a fourth-year Bachelor of Science in Information Technology student, I'm building my skills in designing and developing websites that balance visual clarity with practical function.</p><p>From a café POS to a scheduling system and a pharmacy website, every project has taught me to communicate ideas, solve problems, and collaborate.</p><p>I'm now looking for an OJT opportunity where I can contribute, learn from experienced people, and keep growing as a designer and developer.</p><a className="inline-link" href="#contact">A little more about what I can do <ArrowRight size={16}/></a></div>
          </div>
        </section>

        <section className="skills-section section-wrap section-pad" id="skills">
          <div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> MY TOOLKIT</div><h2>Skills in <span className="serif-word">progress.</span></h2></div><p>I'm always learning and refining my process. Here's where I'm focusing my energy.</p></div>
          {skillsCarousel.pages > 1 && <div className="carousel-controls carousel-controls-end"><div className="carousel-arrows"><button type="button" className="carousel-arrow" onClick={() => skillsCarousel.scrollByCard(-1)} disabled={skillsCarousel.edges.start} aria-label="Previous skill"><ChevronLeft size={18}/></button><button type="button" className="carousel-arrow" onClick={() => skillsCarousel.scrollByCard(1)} disabled={skillsCarousel.edges.end} aria-label="Next skill"><ChevronRight size={18}/></button></div></div>}
          <div className="skills-grid skills-track" ref={skillsCarousel.trackRef} onScroll={skillsCarousel.onScroll} role="region" aria-roledescription="carousel" aria-label="Skills">
            <div className="skill-card reveal"><div className="skill-icon purple"><Figma size={21}/></div><span className="skill-number">01</span><h3>Visual design</h3><p>Planning clear layouts, organizing content, and thinking through how people will use a page.</p><div className="skill-tags"><span>Wireframing</span><span>Layout</span><span>Typography</span></div></div>
            <div className="skill-card reveal"><div className="skill-icon peach"><Globe2 size={21}/></div><span className="skill-number">02</span><h3>Web design</h3><p>Building responsive page layouts with attention to hierarchy, consistency, and detail.</p><div className="skill-tags"><span>Responsive UI</span><span>Landing pages</span></div></div>
            <div className="skill-card reveal"><div className="skill-icon mint"><Code2 size={21}/></div><span className="skill-number">03</span><h3>Front-end development</h3><p>Bringing designs to life and learning through hands-on academic projects.</p><div className="skill-tags"><span>HTML / CSS</span><span>JavaScript</span><span>React</span></div></div>
            <div className="skill-card reveal"><div className="skill-icon peach"><Globe2 size={21}/></div><span className="skill-number">04</span><h3>Networking fundamentals</h3><p>I have basic knowledge of computer networking concepts.</p><div className="skill-tags"><span>Basic knowledge</span></div></div>
            <div className="skill-card reveal"><div className="skill-icon purple"><Code2 size={21}/></div><span className="skill-number">05</span><h3>Learning Godot</h3><p>Currently exploring the Godot game engine and building my skills.</p><div className="skill-tags"><span>Currently learning</span></div></div>
          </div>
          {skillsCarousel.pages > 1 && <div className="carousel-dots carousel-dots-center" role="group" aria-label="Skills carousel position">{Array.from({ length: skillsCarousel.pages }, (_, i) => <button key={i} type="button" className={i === skillsCarousel.index ? "carousel-dot active" : "carousel-dot"} onClick={() => skillsCarousel.goTo(i)} aria-label={`Show skills, position ${i + 1} of ${skillsCarousel.pages}`} aria-current={i === skillsCarousel.index}/>)}</div>}
        </section>

        <section className="certifications-section section-wrap section-pad" id="certificates">
          <div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> WHAT I'VE BEEN LEARNING</div><h2>Certificates &amp; <span className="serif-word">learning.</span></h2></div><p>A few credentials that reflect my curiosity about technology and my commitment to keep learning.</p></div>
          {certPages > 1 && <div className="carousel-controls reveal"><div className="carousel-dots">{Array.from({ length: certPages }, (_, i) => <button key={i} type="button" className={i === certIndex ? "carousel-dot active" : "carousel-dot"} onClick={() => goToCert(i)} aria-label={`Show certificates, position ${i + 1} of ${certPages}`} aria-current={i === certIndex}/>)}</div><div className="carousel-arrows"><button type="button" className="carousel-arrow" onClick={() => scrollCerts(-1)} disabled={certEdges.start} aria-label="Previous certificate"><ChevronLeft size={18}/></button><button type="button" className="carousel-arrow" onClick={() => scrollCerts(1)} disabled={certEdges.end} aria-label="Next certificate"><ChevronRight size={18}/></button></div></div>}
          <div className="certificate-grid certificate-track" ref={certTrackRef} onScroll={onCertScroll} role="region" aria-roledescription="carousel" aria-label="Certificates">
            {certificates.map((certificate, index) => (
              <article className="certificate-card reveal" key={certificate.title} style={{ transitionDelay: `${index * 90}ms` }}>
                <button type="button" className="certificate-preview" onClick={() => setPdfToView({ title: certificate.title, pdf: certificate.pdf, showDownload: false })} aria-label={`View ${certificate.title} certificate`}>
                  {certificate.preview
                    ? <img src={certificate.preview} alt="" />
                    : <span className="certificate-placeholder" aria-hidden="true"><span className="certificate-placeholder-brand"><Award size={25}/> MAPUA UNIVERSITY <span>·</span> OPENLEARNING</span><span className="certificate-placeholder-rule"/><strong>{certificate.title}</strong><span className="certificate-placeholder-type">CERTIFICATE OF COMPLETION</span></span>}
                  <span className="certificate-preview-label">View certificate <ArrowUpRight size={14}/></span>
                </button>
                <div className="certificate-details">
                  <h3>{certificate.title}</h3>
                  <div className="certificate-meta"><span><Award size={15}/>{certificate.issuer}</span><span><CalendarDays size={14}/>{certificate.date}</span></div>
                  <button type="button" className="button-primary certificate-link" onClick={() => setPdfToView({ title: certificate.title, pdf: certificate.pdf, showDownload: false })}>View certificate <Eye size={15}/></button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="contact-decoration"><div className="contact-orbit orbit-a"/><div className="contact-orbit orbit-b"/><span><Code2 size={110} strokeWidth={1.1}/></span></div>
            <div className="contact-content reveal"><div className="eyebrow"><span className="eyebrow-line"/> YOUR NEXT INTERN?</div><h2>Let's make<br/>something <span className="serif-word">meaningful.</span></h2><p>I'm excited to learn, contribute, and take on new challenges during my OJT. Have an opportunity in mind? I'd love to hear from you.</p></div><div className="contact-form-col reveal"><ContactForm /><div className="contact-icons"><a href="mailto:patiluna.mia0@gmail.com" aria-label="Email"><Mail size={20}/></a><a href="https://github.com/mia-0p" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20}/></a><a href="https://ph.linkedin.com/in/mia-patiluna-409a03455" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20}/></a></div></div>
            
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a href="#home" className="footer-brand">m<span>.</span><span>p</span></a><span className="footer-year">© 2026</span></footer>
      {viewer && <Viewer project={viewer} onClose={() => setViewer(null)} />}
      {pdfToView && <PDFModal {...pdfToView} onClose={closePDF} />}
      <ChatAssistant projects={projects} certificates={certificates} />
    </div>
  );
}

export default App;
