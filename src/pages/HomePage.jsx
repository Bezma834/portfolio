import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import profileImage from "../../assets/profile.jpg";

const rotatingRoles = [
  "Future web developer",
  "Creative problem solver",
  "Student with big goals",
];

const focusContent = {
  learning: {
    title: "Learning with purpose",
    text: "I want every semester to help me become more confident, more practical, and more prepared for real work in technology.",
  },
  skills: {
    title: "Building useful skills",
    text: "I am improving in web design, teamwork, communication, and digital problem solving so I can create work that is both useful and clear.",
  },
  goal: {
    title: "Growing toward my future",
    text: "My goal is to become a capable IT professional who keeps learning, works well with others, and creates positive impact through technology.",
  },
};

export default function HomePage() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeFocus, setActiveFocus] = useState("learning");

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % rotatingRoles.length);
    }, 2200);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <main>
      <section className="hero">
        <div className="hero-copy reveal">
          <div className="hero-meta">
            <p className="eyebrow">Third-Year IT Student</p>
            <span className="status-pill">Bahir Dar, Ethiopia</span>
          </div>
          <h1>Building my future in tech, one project at a time.</h1>
          <p className="lead">
            I am Bezawit Tenaw, a third-year Information Technology student in
            Bahir Dar. I am building my experience through projects like a
            Property Administration System, a Book Store, and a To Do List
            while growing in web development and practical problem solving.
          </p>
          <div className="hero-points">
            <span>Curious learner</span>
            <span>{rotatingRoles[roleIndex]}</span>
            <span>Open to growth</span>
          </div>
          <div className="hero-actions">
            <Link className="button button-primary" to="/about">
              Get to know me
            </Link>
            <Link className="button button-secondary" to="/journey">
              See my journey
            </Link>
          </div>
        </div>

        <div className="hero-card reveal delay-1">
          <div className="profile-frame">
            <img
              src={profileImage}
              alt="Portrait of Bezawit Tenaw"
              id="profile-image"
            />
          </div>
          <div className="mini-grid">
            <div className="mini-card">
              <p className="mini-label">Currently</p>
              <p className="mini-value">
                Studying Information Technology at Bahir Dar University
              </p>
            </div>
            <div className="mini-card">
              <p className="mini-label">Focus</p>
              <p className="mini-value">
                Web design, digital tools, and practical learning
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="fact-strip reveal delay-1">
        <article className="fact-card">
          <p className="fact-number">3rd</p>
          <p className="fact-text">year Information Technology student</p>
        </article>
        <article className="fact-card">
          <p className="fact-number">4+</p>
          <p className="fact-text">growth areas I am actively improving</p>
        </article>
        <article className="fact-card">
          <p className="fact-number">100%</p>
          <p className="fact-text">
            committed to learning and building my future
          </p>
        </article>
      </section>

      <section className="section-grid reveal delay-2">
        <article className="info-panel">
          <p className="section-tag">A quick introduction</p>
          <h2>
            A student with a strong interest in growth, creativity, and useful
            technology.
          </h2>
          <p>
            My focus is not only on passing classes but also on becoming
            someone who can build meaningful solutions, communicate clearly,
            and keep improving with every step.
          </p>
        </article>
        <article className="highlight-list">
          <div className="highlight-item">
            <span>01</span>
            <div>
              <h3>Learning mindset</h3>
              <p>
                I am always open to new tools, new ideas, and better ways to
                solve problems.
              </p>
            </div>
          </div>
          <div className="highlight-item">
            <span>02</span>
            <div>
              <h3>Practical skills</h3>
              <p>
                I am building confidence in software, systems, and digital work
                that matters in real life.
              </p>
            </div>
          </div>
          <div className="highlight-item">
            <span>03</span>
            <div>
              <h3>Future direction</h3>
              <p>
                I want to grow into a professional who can contribute with both
                technical ability and positive energy.
              </p>
            </div>
          </div>
        </article>
      </section>

      <section className="interactive-panel reveal delay-3">
        <div className="interactive-copy">
          <p className="section-tag">What I am focused on</p>
          <h2>
            Click through the parts of my journey that matter most to me right
            now.
          </h2>
          <p>
            This section gives a more personal view of what I am building as a
            student and what I want to grow into next.
          </p>
        </div>
        <div className="interactive-card">
          <div
            className="interactive-tabs"
            role="tablist"
            aria-label="Bezawit's focus areas"
          >
            {Object.keys(focusContent).map((key) => (
              <button
                key={key}
                className={`focus-tab${activeFocus === key ? " active" : ""}`}
                type="button"
                onClick={() => setActiveFocus(key)}
              >
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </button>
            ))}
          </div>
          <div className="focus-panels">
            <article className="focus-panel active">
              <h3>{focusContent[activeFocus].title}</h3>
              <p>{focusContent[activeFocus].text}</p>
            </article>
          </div>
        </div>
      </section>

      <section className="feature-band reveal delay-3">
        <div>
          <p className="section-tag">Explore more</p>
          <h2>
            This portfolio has multiple pages so you can learn more with each
            click.
          </h2>
        </div>
        <div className="page-links">
          <Link to="/about">My Story</Link>
          <Link to="/journey">Education &amp; Skills</Link>
          <Link to="/projects">Projects &amp; Interests</Link>
          <Link to="/contact">Reach Me</Link>
        </div>
      </section>
    </main>
  );
}
