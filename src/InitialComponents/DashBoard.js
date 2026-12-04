
import React from "react";
import "./Dashboard.css";

const Dashboard = () => {
    const developerCards = [
        {
            id: 1,
            image: "/funnyDevGif.gif",
            alt: "Coding fun",
            number: "01",
            title: "Keep Coding",
            description:
                "Every line of code takes you one step closer to mastery. Keep building, keep learning, and keep pushing boundaries.",
            tag: "BUILD",
        },
        {
            id: 2,
            image: "/funnyDevGif3.gif",
            alt: "Debugging",
            number: "02",
            title: "Debugging",
            description:
                "Debugging is like being the detective in a crime movie... where you are also the murderer.",
            tag: "SOLVE",
        },
        {
            id: 3,
            image: "/funnyDevGif2.gif",
            alt: "Deployment",
            number: "03",
            title: "Deploy & Chill",
            description:
                "Nothing feels better than shipping your code and watching your creation come alive.",
            tag: "DEPLOY",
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
                        THE DEVELOPER SPACE
                    </div>

                    <h1 className="hero-title">
                        Welcome to the
                        <span> Development World.</span>
                    </h1>

                    <p className="hero-subtitle">
                        Where ideas become reality, bugs become lessons,
                        and every deployment tells a story.
                    </p>

                    <div className="hero-tagline">
                        <span>CODE</span>
                        <span className="tagline-separator">/</span>
                        <span>DEBUG</span>
                        <span className="tagline-separator">/</span>
                        <span>DEPLOY</span>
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
                        <span>Creative Mindset</span>
                    </div>

                    <div className="hero-floating-label hero-label-bottom">
                        <span className="status-indicator" />
                        Always Building
                    </div>
                </div>

                <div className="hero-bottom-line" />
            </section>

            {/* Developer Cards */}
            <section className="dashboard-section">
                <div className="section-heading">
                    <div>
                        <span className="section-eyebrow">THE DEVELOPER MINDSET</span>
                        <h2>Build. Break. <span>Improve.</span></h2>
                    </div>

                    <p>
                        Three things that make every developer's journey
                        interesting.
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
                        <span className="section-eyebrow">A LITTLE INSPIRATION</span>
                        <h2>Fuel Your <span>Creativity.</span></h2>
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
                    Great developers never stop learning. Keep exploring.
                </p>
            </section>

            {/* Footer */}
            <footer className="dashboard-footer">
                <span className="footer-brand">DEV<span>SPACE</span></span>
                <p>Designed for curious minds and creative developers.</p>
                <span className="footer-code">{"</>"}</span>
            </footer>
        </main>
    );
};

export default Dashboard;
