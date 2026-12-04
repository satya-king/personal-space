
import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
    const developerCards = [
        {
            id: 1,
            image: "/funnyDevGif.gif",
            alt: "Coding fun",
            number: "01",
            title: "It Works. Don't Touch!",
            description:
                "Started with a simple feature, ended up rewriting the entire application. Called it optimization. Nobody questioned it. Nobody understood it either.",
            tag: "FAKE IT",
        },
        {
            id: 2,
            image: "/funnyDevGif3.gif",
            alt: "Debugging",
            number: "02",
            title: "404: Brain Not Found",
            description:
                "Found 99 bugs, fixed 98, created 67 new ones. Spent 6 hours debugging just to discover the problem was a missing semicolon. Absolute genius!",
            tag: "SEND HELP",
        },
        {
            id: 3,
            image: "/funnyDevGif2.gif",
            alt: "Deployment",
            number: "03",
            title: "Deploy & Deny.",
            description:
                "Works on localhost. Crashes in production. Blame DevOps, blame the server, blame Mercury retrograde. Just don't blame the developer.",
            tag: "NOT MY FAULT",
        },
    ];

    return (
        <main className="dev-dashboard">
            <div className="dashboard-orb dashboard-orb-one" />
            <div className="dashboard-orb dashboard-orb-two" />
            <div className="dashboard-orb dashboard-orb-three" />

            {/* Hero Section */}
            <section className="dashboard-hero">
                <div className="hero-content">
                    <div className="hero-badge">
                        <span className="hero-badge-dot" />
                        WELCOME TO THE BUG FACTORY
                    </div>

                    <h1 className="hero-title">
                        Welcome to the
                        <span> Circus of Development.</span>
                    </h1>

                    <p className="hero-subtitle">
                        Where requirements change every five minutes,
                        deadlines were yesterday, and the developer is
                        somehow responsible for everything.
                    </p>

                    <div className="hero-tagline">
                        <span>CODE</span>
                        <span className="tagline-separator">/</span>
                        <span>BREAK</span>
                        <span className="tagline-separator">/</span>
                        <span>BLAME</span>
                        <span className="tagline-separator">/</span>
                        <span>REPEAT</span>
                    </div>
                </div>

                <div className="hero-visual">
                    <div className="hero-image-frame">
                        <div className="hero-image-glow" />
                        <img
                            src="/walkingCodeGif.gif"
                            alt="Developer coding animation"
                            className="hero-gif"
                        />
                    </div>

                    <div className="hero-floating-label hero-label-top">
                        <span className="floating-label-icon">{"</>"}</span>
                        <span>Professionally Confused</span>
                    </div>

                    <div className="hero-floating-label hero-label-bottom">
                        <span className="status-indicator" />
                        Pretending to Work
                    </div>
                </div>

                <div className="hero-bottom-line" />
            </section>

            {/* Developer Cards */}
            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <span className="section-eyebrow">THE SURVIVAL GUIDE</span>
                        <h2>Code. Cry. <span>Repeat.</span></h2>
                    </div>

                    <p>
                        The three stages of every developer's career.
                        Therapy is not included.
                    </p>
                </div>

                <div className="developer-cards">
                    {developerCards.map((card) => (
                        <article className="developer-card" key={card.id}>
                            <div className="card-image-wrapper">
                                <img
                                    src={card.image}
                                    alt={card.alt}
                                    className="developer-card-image"
                                    loading="lazy"
                                />

                                <span className="card-number">{card.number}</span>
                                <span className="card-tag">{card.tag}</span>
                            </div>

                            <div className="card-content">
                                <h3>{card.title}</h3>
                                <p>{card.description}</p>

                                <div className="card-bottom-line">
                                    <span />
                                    <span className="card-arrow">↗</span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* Video Section */}
            <section className="inspiration-section">
                <div className="video-heading">
                    <div>
                        <span className="section-eyebrow">MOTIVATION.exe</span>
                        <h2>Dream Big. <span>Debug Bigger.</span></h2>
                    </div>

                    <div className="video-heading-icon">▶</div>
                </div>

                <div className="video-container">
                    <video
                        className="dashboard-video"
                        controls
                        preload="metadata"
                        playsInline
                    >
                        <source
                            src="/Development%20Video.mp4"
                            type="video/mp4"
                        />
                        Your browser does not support HTML5 video.
                    </video>
                </div>

                <p className="video-caption">
                    Watch. Get inspired. Open your IDE. Stare at the screen.
                    Close the IDE. Repeat tomorrow.
                </p>
            </section>

            {/* Footer */}
            <footer className="dashboard-footer">
                <span className="footer-brand">DEV<span>SPACE</span></span>
                <p>
                    Built with caffeine, Stack Overflow, and absolutely
                    zero work-life balance. © 2024
                </p>
                <span className="footer-code">{"</>"}</span>
            </footer>
        </main>
    );
};

export default Dashboard;
