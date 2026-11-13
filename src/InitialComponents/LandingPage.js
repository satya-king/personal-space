import React, { useState, useEffect, useRef } from 'react';
import {
    Code2,
    Layers3,
    LayoutDashboard,
    Webhook,
    Server,
    ArrowRight,
    CheckCircle2,
    ShieldCheck,
    Mail,
    Phone,
    Menu,
    X,
    Sparkles,
    Cpu,
    Database,
    Globe,
    Terminal,
    Activity,
    CheckCircle,
    Lock,
    ArrowUpRight,
    Compass,
    FileCode2,
    Rocket
} from 'lucide-react';
import './LandingPage.css';

// Helper component to load /Landing/landingPage1 & /Landing/landingPage2 regardless of extension
function LocalShowcaseImage({ basePath, alt, className }) {
    const extensions = ['.png', '.jpg', '.jpeg', '.webp'];
    const [extIndex, setExtIndex] = useState(0);

    const handleError = () => {
        if (extIndex < extensions.length - 1) {
            setExtIndex((prev) => prev + 1);
        }
    };

    return (
        <img
            src={`${basePath}${extensions[extIndex]}`}
            alt={alt}
            className={className}
            onError={handleError}
            loading="lazy"
        />
    );
}

export default function LandingPage() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeTab, setActiveTab] = useState('all');
    const [mousePos, setMousePos] = useState({ x: 50, y: 20 });
    const [heroTilt, setHeroTilt] = useState({ rotateX: 0, rotateY: 0 });
    const rootRef = useRef(null);

    const [enquiryForm, setEnquiryForm] = useState({
        fullName: '',
        mobileNumber: '',
        email: '',
        businessName: '',
        projectType: 'Custom Web Application',
        projectDescription: '',
        approximateBudget: '₹1.5L - ₹4L ($2k - $5k)',
        expectedTimeline: '1 - 2 Months'
    });

    const [submitting, setSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState(null);

    // Track subtle cursor glow across the full-width viewport
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!rootRef.current) return;
            const rect = rootRef.current.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            setMousePos({ x, y });
        };

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Scroll-reveal observer for smooth staggered animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                    }
                });
            },
            { threshold: 0.12 }
        );

        const elements = document.querySelectorAll('.reveal-on-scroll');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    // Interactive 3D tilt on the primary showcase frame
    const handleShowcaseMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        setHeroTilt({
            rotateX: (-relY * 8).toFixed(2),
            rotateY: (relX * 8).toFixed(2)
        });
    };

    const handleShowcaseMouseLeave = () => {
        setHeroTilt({ rotateX: 0, rotateY: 0 });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEnquiryForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleEnquirySubmit = (e) => {
        e.preventDefault();
        setSubmitting(true);
        setTimeout(() => {
            setSubmitting(false);
            setSuccessMessage(
                'Project enquiry received. Satyanarayana Padhi will review your requirements and respond within 24 hours.'
            );
            setEnquiryForm({
                fullName: '',
                mobileNumber: '',
                email: '',
                businessName: '',
                projectType: 'Custom Web Application',
                projectDescription: '',
                approximateBudget: '₹1.5L - ₹4L ($2k - $5k)',
                expectedTimeline: '1 - 2 Months'
            });
        }, 800);
    };

    const showcaseItems = [
        {
            id: 1,
            title: 'Enterprise Operations & Client Management Platform',
            category: 'enterprise',
            badge: 'Full-Stack Architecture',
            summary:
                'End-to-end business management system featuring role-based access control, automated workflow tracking, real-time analytics, and secure cloud deployment.',
            imageBase: '/Landing/landingPage1',
            tags: ['React.js', 'Java Spring Boot', 'PostgreSQL', 'JWT Security', 'AWS']
        },
        {
            id: 2,
            title: 'Executive Analytics & Administrative Control Suite',
            category: 'dashboard',
            badge: 'Data & CMS System',
            summary:
                'High-density administrative control center with live lead pipelines, dynamic content publishing, audit trails, and responsive multi-device views.',
            imageBase: '/Landing/landingPage2',
            tags: ['Spring Security', 'REST API', 'Flyway', 'Custom CSS', 'CloudFront']
        }
    ];

    const filteredShowcase =
        activeTab === 'all'
            ? showcaseItems
            : showcaseItems.filter((item) => item.category === activeTab);

    return (
        <div
            ref={rootRef}
            className="fullbleed-platform-root"
            style={{
                '--cursor-x': `${mousePos.x}%`,
                '--cursor-y': `${mousePos.y}%`
            }}
        >
            {/* OUTER PURPLE & COBALT AMBIENT PERIMETER AURAS */}
            <div className="outer-purple-rim" aria-hidden="true" />
            <div className="cursor-spotlight" aria-hidden="true" />

            {/* EDGE-TO-EDGE FULL-WIDTH HEADER */}
            <header className="fullwidth-nav">
                <div className="nav-inner">
                    <a href="#top" className="brand-identity">
                        <div className="brand-monogram">
                            <span>SP</span>
                        </div>
                        <div className="brand-meta">
                            <span className="brand-title">Satyanarayana Padhi</span>
                            <span className="brand-tagline">Software Architect & Full-Stack Engineer</span>
                        </div>
                    </a>

                    <nav className={`nav-menu ${mobileMenuOpen ? 'open' : ''}`}>
                        <a href="#showcase" onClick={() => setMobileMenuOpen(false)}>Platform Showcase</a>
                        <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
                        <a href="#architecture" onClick={() => setMobileMenuOpen(false)}>Tech Stack</a>
                        <a href="#process" onClick={() => setMobileMenuOpen(false)}>Process</a>
                        <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                    </nav>

                    <div className="nav-cta-cluster">
                        <a href="/admin/login" className="btn-portal-access">
                            <Lock size={15} />
                            <span>Admin Login</span>
                        </a>
                        <a href="#contact" className="btn-nav-start">
                            <span>Start a Project</span>
                            <ArrowUpRight size={16} />
                        </a>
                        <button
                            className="mobile-drawer-btn"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            aria-label="Toggle Navigation"
                        >
                            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* FULL-WIDTH IMMERSIVE HERO SECTION */}
            <section id="top" className="hero-fullbleed">
                <div className="hero-grid-bg" aria-hidden="true" />
                <div className="hero-split-layout">
                    {/* LEFT COLUMN: BRAND VALUE & CONVERSION */}
                    <div className="hero-left-pane">
                        <div className="status-badge-purple">
                            <span className="live-indicator" />
                            <span>Building Digital Experiences. Engineering Business Solutions.</span>
                        </div>

                        <h1 className="hero-main-heading">
                            Your Ideas Deserve More Than Just a <span className="accent-highlight">Website.</span>
                        </h1>

                        <p className="hero-lead-copy">
                            From modern business websites to enterprise-grade applications, I design and develop
                            digital solutions that help businesses work smarter, grow faster and stand out.
                        </p>

                        <div className="hero-button-bar">
                            <a href="#contact" className="btn-hero-primary">
                                <span>Start a Project</span>
                                <ArrowRight size={18} />
                            </a>
                            <a href="#showcase" className="btn-hero-secondary">
                                <span>Explore My Work</span>
                            </a>
                        </div>

                        <div className="hero-capability-strip">
                            <div className="cap-chip">
                                <Code2 size={16} />
                                <span>Custom Web & Enterprise Apps</span>
                            </div>
                            <div className="cap-chip">
                                <Database size={16} />
                                <span>Spring Boot & PostgreSQL</span>
                            </div>
                            <div className="cap-chip">
                                <Server size={16} />
                                <span>AWS Cloud Architecture</span>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: INTERACTIVE 3D SHOWCASE WITH /Landing/landingPage1 & landingPage2 */}
                    <div
                        className="hero-right-showcase"
                        onMouseMove={handleShowcaseMouseMove}
                        onMouseLeave={handleShowcaseMouseLeave}
                    >
                        <div
                            className="showcase-stage"
                            style={{
                                transform: `perspective(1200px) rotateX(${heroTilt.rotateX}deg) rotateY(${heroTilt.rotateY}deg)`
                            }}
                        >
                            {/* Primary Browser Frame: landingPage1 */}
                            <div className="browser-mockup primary-frame">
                                <div className="browser-chrome">
                                    <div className="chrome-dots">
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <div className="chrome-url">
                                        <Lock size={11} />
                                        <span>platform.satyanarayanapadhi.dev</span>
                                    </div>
                                    <span className="chrome-tag">LIVE BUILD</span>
                                </div>
                                <div className="browser-viewport">
                                    <LocalShowcaseImage
                                        basePath="/Landing/landingPage1"
                                        alt="Satyanarayana Padhi Full-Stack Platform Interface"
                                        className="showcase-img"
                                    />
                                </div>
                            </div>

                            {/* Overlapping Floating Card: landingPage2 */}
                            <div className="browser-mockup secondary-floating-frame">
                                <div className="browser-chrome compact">
                                    <div className="chrome-dots">
                                        <span />
                                        <span />
                                        <span />
                                    </div>
                                    <span className="chrome-title">Admin & Analytics Engine</span>
                                </div>
                                <div className="browser-viewport">
                                    <LocalShowcaseImage
                                        basePath="/Landing/landingPage2"
                                        alt="Admin Control & Analytics Interface"
                                        className="showcase-img"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* EDGE-TO-EDGE PLATFORM SHOWCASE GALLERY */}
            <section id="showcase" className="showcase-section reveal-on-scroll">
                <div className="section-full-inner">
                    <div className="section-top-bar">
                        <div>
                            <span className="eyebrow-purple">DEPLOYED ARCHITECTURE & INTERFACES</span>
                            <h2>Engineered Systems Showcase</h2>
                        </div>
                        <div className="filter-pill-group">
                            <button
                                className={`filter-pill ${activeTab === 'all' ? 'active' : ''}`}
                                onClick={() => setActiveTab('all')}
                            >
                                All Systems
                            </button>
                            <button
                                className={`filter-pill ${activeTab === 'enterprise' ? 'active' : ''}`}
                                onClick={() => setActiveTab('enterprise')}
                            >
                                Enterprise Apps
                            </button>
                            <button
                                className={`filter-pill ${activeTab === 'dashboard' ? 'active' : ''}`}
                                onClick={() => setActiveTab('dashboard')}
                            >
                                Dashboards & CMS
                            </button>
                        </div>
                    </div>

                    <div className="showcase-dual-grid">
                        {filteredShowcase.map((item) => (
                            <article key={item.id} className="showcase-feature-card">
                                <div className="showcase-media-box">
                                    <LocalShowcaseImage
                                        basePath={item.imageBase}
                                        alt={item.title}
                                        className="feature-img"
                                    />
                                    <div className="media-hover-veil">
                                        <a href="#contact" className="btn-veil-cta">
                                            <span>Request Architecture Walkthrough</span>
                                            <ArrowRight size={16} />
                                        </a>
                                    </div>
                                </div>
                                <div className="showcase-card-body">
                                    <div className="card-meta-row">
                                        <span className="badge-indigo">{item.badge}</span>
                                    </div>
                                    <h3>{item.title}</h3>
                                    <p>{item.summary}</p>
                                    <div className="tech-chip-row">
                                        {item.tags.map((tag) => (
                                            <span key={tag} className="tech-chip">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* FULL-WIDTH SERVICES MATRIX (CRISP CONTRAST SURFACE) */}
            <section id="services" className="services-light-band reveal-on-scroll">
                <div className="section-full-inner">
                    <div className="section-heading-left">
                        <span className="eyebrow-cobalt">CORE ENGINEERING SERVICES</span>
                        <h2>Complete Software Solutions Built to Scale</h2>
                        <p>
                            Whether launching a high-authority web presence or architecting an internal enterprise
                            system, every layer is built for maintainability, security, and speed.
                        </p>
                    </div>

                    <div className="services-full-grid">
                        <div className="service-tile">
                            <div className="tile-icon">
                                <Globe size={24} />
                            </div>
                            <h3>Business Websites</h3>
                            <p>
                                Custom-designed, SEO-architected websites engineered without bloated page builders.
                                Fast load times, semantic structure, and refined visual polish.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> Custom Responsive UI/UX</li>
                                <li><CheckCircle size={15} /> Technical SEO & Structured Data</li>
                            </ul>
                        </div>

                        <div className="service-tile">
                            <div className="tile-icon">
                                <Layers3 size={24} />
                            </div>
                            <h3>Custom Web Applications</h3>
                            <p>
                                End-to-end React and Java Spring Boot platforms tailored to automate complex
                                workflows, client portals, and multi-user business operations.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> Modular Full-Stack Architecture</li>
                                <li><CheckCircle size={15} /> Role-Based Security & JWT Auth</li>
                            </ul>
                        </div>

                        <div className="service-tile">
                            <div className="tile-icon">
                                <LayoutDashboard size={24} />
                            </div>
                            <h3>Enterprise Dashboards & CMS</h3>
                            <p>
                                High-density executive dashboards, lead pipelines, and structured content
                                management systems giving your team complete operational control.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> Real-Time Analytics & Reporting</li>
                                <li><CheckCircle size={15} /> Audit Trails & Version Control</li>
                            </ul>
                        </div>

                        <div className="service-tile">
                            <div className="tile-icon">
                                <Webhook size={24} />
                            </div>
                            <h3>API Integrations & Backends</h3>
                            <p>
                                Resilient REST APIs connecting payment gateways, CRMs, ERPs, and cloud services with
                                strict validation, rate limiting, and clean documentation.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> Payment & Third-Party Webhooks</li>
                                <li><CheckCircle size={15} /> OpenAPI / Swagger Contracts</li>
                            </ul>
                        </div>

                        <div className="service-tile">
                            <div className="tile-icon">
                                <Database size={24} />
                            </div>
                            <h3>Database Design & Optimization</h3>
                            <p>
                                Normalized PostgreSQL schemas, indexed queries, and zero-downtime Flyway migrations
                                engineered for data integrity under heavy workloads.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> Relational Modeling & Indexing</li>
                                <li><CheckCircle size={15} /> Automated Backup Strategies</li>
                            </ul>
                        </div>

                        <div className="service-tile">
                            <div className="tile-icon">
                                <Server size={24} />
                            </div>
                            <h3>AWS Cloud Deployment & Support</h3>
                            <p>
                                Production infrastructure on AWS S3, CloudFront, EC2/ECS, and RDS with HTTPS,
                                custom domains, CI/CD pipelines, and proactive maintenance.
                            </p>
                            <ul className="tile-list">
                                <li><CheckCircle size={15} /> SSL, CDN & Environment Hardening</li>
                                <li><CheckCircle size={15} /> Continuous Monitoring & Updates</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* TECHNOLOGY STACK & ENGINEERING PROCESS */}
            <section id="architecture" className="tech-process-band reveal-on-scroll">
                <div className="section-full-inner">
                    <div className="section-heading-left">
                        <span className="eyebrow-purple">PRODUCTION TECHNOLOGY STACK</span>
                        <h2>Proven Technologies. Zero Fragile Shortcuts.</h2>
                    </div>

                    <div className="tech-quad-grid">
                        <div className="tech-pillar">
                            <div className="pillar-header">
                                <Cpu size={22} />
                                <h4>Frontend Engineering</h4>
                            </div>
                            <p>React.js, React Router, Axios, Framer Motion, Lucide Icons, and modular responsive CSS built for accessibility and speed.</p>
                        </div>

                        <div className="tech-pillar">
                            <div className="pillar-header">
                                <Terminal size={22} />
                                <h4>Java & Spring Ecosystem</h4>
                            </div>
                            <p>Java 21, Spring Boot, Spring Security, JWT + Refresh Token rotation, Bean Validation, and layered REST controllers.</p>
                        </div>

                        <div className="tech-pillar">
                            <div className="pillar-header">
                                <Database size={22} />
                                <h4>PostgreSQL Data Layer</h4>
                            </div>
                            <p>Spring Data JPA, normalized relational tables, JSONB configuration schemas, transactional safety, and Flyway migrations.</p>
                        </div>

                        <div className="tech-pillar">
                            <div className="pillar-header">
                                <Rocket size={22} />
                                <h4>Cloud & Security</h4>
                            </div>
                            <p>AWS S3 presigned media assets, CloudFront global edge caching, EC2/RDS hosting, rate limiting, and BCrypt credential hashing.</p>
                        </div>
                    </div>

                    {/* 4-PHASE DELIVERY PROCESS */}
                    <div id="process" className="process-strip">
                        <div className="process-card">
                            <span className="step-num">01</span>
                            <h4>Discovery & Architecture</h4>
                            <p>Translating your business goals into clear technical specifications, database schemas, and milestones.</p>
                        </div>
                        <div className="process-card">
                            <span className="step-num">02</span>
                            <h4>UI/UX & System Design</h4>
                            <p>Designing responsive interfaces and structured workflows tailored to your users and brand identity.</p>
                        </div>
                        <div className="process-card">
                            <span className="step-num">03</span>
                            <h4>Full-Stack Engineering</h4>
                            <p>Iterative development across React frontend, Spring Boot APIs, and PostgreSQL with security built in.</p>
                        </div>
                        <div className="process-card">
                            <span className="step-num">04</span>
                            <h4>Testing & Cloud Launch</h4>
                            <p>End-to-end validation, AWS production deployment, domain SSL setup, and ongoing technical support.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ & PROJECT ENQUIRY SECTION */}
            <section id="contact" className="enquiry-full-section reveal-on-scroll">
                <div className="section-full-inner enquiry-split">
                    {/* LEFT: DIRECT CONTACT & FAQ */}
                    <div className="enquiry-left-col">
                        <span className="eyebrow-purple">START YOUR PROJECT</span>
                        <h2>Let’s Engineer Your Next Digital Platform.</h2>
                        <p className="enquiry-sub">
                            Share your project scope, timeline, and objectives. No registration required—your
                            enquiry goes directly to my engineering desk.
                        </p>

                        <div className="direct-channel-cards">
                            <a href="mailto:satyanarayanapadhi2002@gmail.com" className="channel-card">
                                <Mail size={20} />
                                <div>
                                    <span className="channel-label">Direct Email</span>
                                    <span className="channel-val">satyanarayanapadhi2002@gmail.com</span>
                                </div>
                            </a>

                            <a href="tel:8309282404" className="channel-card">
                                <Phone size={20} />
                                <div>
                                    <span className="channel-label">Phone / WhatsApp</span>
                                    <span className="channel-val">+91 8309282404</span>
                                </div>
                            </a>
                        </div>

                        <div id="faq" className="mini-faq-box">
                            <h4>Common Questions</h4>
                            <div className="faq-row">
                                <strong>Do you build both websites and full software systems?</strong>
                                <p>Yes—from high-converting company websites to multi-role web applications, dashboards, APIs, and cloud deployments.</p>
                            </div>
                            <div className="faq-row">
                                <strong>Can the platform grow as my business expands?</strong>
                                <p>Every system is built with modular Spring Boot and PostgreSQL architecture so new modules, roles, and integrations can be added cleanly.</p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT: VALIDATED CLIENT ENQUIRY FORM */}
                    <div className="enquiry-right-col">
                        <div className="enquiry-form-panel">
                            <div className="form-panel-header">
                                <h3>Project Enquiry</h3>
                                <span className="secure-pill">
                                    <ShieldCheck size={14} /> Direct & Confidential
                                </span>
                            </div>

                            {successMessage ? (
                                <div className="enquiry-success-state">
                                    <CheckCircle2 size={36} />
                                    <h4>Enquiry Submitted Successfully</h4>
                                    <p>{successMessage}</p>
                                    <button
                                        type="button"
                                        className="btn-hero-secondary"
                                        onClick={() => setSuccessMessage(null)}
                                    >
                                        Send Another Enquiry
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleEnquirySubmit} className="enquiry-grid-form">
                                    <div className="input-pair">
                                        <div className="field-block">
                                            <label htmlFor="fullName">Full Name *</label>
                                            <input
                                                id="fullName"
                                                type="text"
                                                name="fullName"
                                                required
                                                placeholder="Your full name"
                                                value={enquiryForm.fullName}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                        <div className="field-block">
                                            <label htmlFor="mobileNumber">Mobile Number *</label>
                                            <input
                                                id="mobileNumber"
                                                type="tel"
                                                name="mobileNumber"
                                                required
                                                placeholder="+91 98765 43210"
                                                value={enquiryForm.mobileNumber}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="input-pair">
                                        <div className="field-block">
                                            <label htmlFor="email">Email Address *</label>
                                            <input
                                                id="email"
                                                type="email"
                                                name="email"
                                                required
                                                placeholder="you@company.com"
                                                value={enquiryForm.email}
                                                onChange={handleInputChange}
                                            />
                                        </div>

                                        <div className="field-block">
                                            <label htmlFor="businessName">Business Name (Optional)</label>
                                            <input
                                                id="businessName"
                                                type="text"
                                                name="businessName"
                                                placeholder="Company or Organization"
                                                value={enquiryForm.businessName}
                                                onChange={handleInputChange}
                                            />
                                        </div>
                                    </div>

                                    <div className="input-tri">
                                        <div className="field-block">
                                            <label htmlFor="projectType">Project Type *</label>
                                            <select
                                                id="projectType"
                                                name="projectType"
                                                value={enquiryForm.projectType}
                                                onChange={handleInputChange}
                                            >
                                                <option value="Business Website">Business Website</option>
                                                <option value="Custom Web Application">Custom Web Application</option>
                                                <option value="Enterprise Software & Dashboard">Enterprise Software & Dashboard</option>
                                                <option value="API Integration & Backend">API Integration & Backend</option>
                                                <option value="Database & Cloud Deployment">Database & Cloud Deployment</option>
                                            </select>
                                        </div>

                                        <div className="field-block">
                                            <label htmlFor="approximateBudget">Approximate Budget *</label>
                                            <select
                                                id="approximateBudget"
                                                name="approximateBudget"
                                                value={enquiryForm.approximateBudget}
                                                onChange={handleInputChange}
                                            >
                                                <option value="₹50k - ₹1.5L ($600 - $1.8k)">₹50k - ₹1.5L ($600 - $1.8k)</option>
                                                <option value="₹1.5L - ₹4L ($2k - $5k)">₹1.5L - ₹4L ($2k - $5k)</option>
                                                <option value="₹4L - ₹10L ($5k - $12k)">₹4L - ₹10L ($5k - $12k)</option>
                                                <option value="₹10L+ ($12k+ Enterprise)">₹10L+ ($12k+ Enterprise)</option>
                                            </select>
                                        </div>

                                        <div className="field-block">
                                            <label htmlFor="expectedTimeline">Expected Timeline *</label>
                                            <select
                                                id="expectedTimeline"
                                                name="expectedTimeline"
                                                value={enquiryForm.expectedTimeline}
                                                onChange={handleInputChange}
                                            >
                                                <option value="2 - 4 Weeks">2 - 4 Weeks</option>
                                                <option value="1 - 2 Months">1 - 2 Months</option>
                                                <option value="2 - 4 Months">2 - 4 Months</option>
                                                <option value="Flexible / Ongoing">Flexible / Ongoing</option>
                                            </select>
                                        </div>
                                    </div>

                                    <div className="field-block">
                                        <label htmlFor="projectDescription">Project Description *</label>
                                        <textarea
                                            id="projectDescription"
                                            name="projectDescription"
                                            rows={4}
                                            required
                                            placeholder="Describe what you want to build, key features, users, or existing systems to integrate..."
                                            value={enquiryForm.projectDescription}
                                            onChange={handleInputChange}
                                        />
                                    </div>

                                    <button type="submit" className="btn-submit-enquiry" disabled={submitting}>
                                        <span>{submitting ? 'Submitting Enquiry...' : 'Submit Project Enquiry'}</span>
                                        <Sparkles size={17} />
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* FULL-WIDTH FOOTER */}
            <footer className="fullwidth-footer">
                <div className="footer-inner">
                    <div className="footer-brand">
                        <strong>Satyanarayana Padhi</strong>
                        <span>Building Digital Experiences. Engineering Business Solutions.</span>
                    </div>
                    <div className="footer-nav-links">
                        <a href="#showcase">Showcase</a>
                        <a href="#services">Services</a>
                        <a href="#architecture">Tech Stack</a>
                        <a href="#contact">Start a Project</a>
                        <a href="/admin/login">Admin Console</a>
                    </div>
                    <div className="footer-copy">
                        <span>© {new Date().getFullYear()} Satyanarayana Padhi. All rights reserved.</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}