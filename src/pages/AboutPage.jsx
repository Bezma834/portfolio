export default function AboutPage() {
  return (
    <main className="page-layout">
      <section className="page-hero reveal">
        <p className="eyebrow">About Me</p>
        <h1>
          More than a student, I am someone preparing for a meaningful career.
        </h1>
        <p className="lead narrow">
          I am Bezawit Tenaw, a third-year Information Technology student at
          Bahir Dar University. Through projects such as a Property
          Administration System, a Book Store, and a To Do List, I am growing
          my confidence and preparing to use technology in helpful ways.
        </p>
      </section>

      <section className="content-grid reveal delay-1">
        <article className="content-card">
          <h2>Who I am</h2>
          <p>
            I am motivated, curious, and serious about my future. My time at
            university is helping me build both technical knowledge and
            personal discipline. I enjoy discovering how systems work, how
            websites are built, and how digital solutions can make everyday
            tasks easier.
          </p>
          <p>
            I also value communication, consistency, and teamwork. For me,
            success in technology is not only about coding. It is also about
            patience, learning from mistakes, and working well with others.
          </p>
        </article>

        <article className="content-card accent-card">
          <h2>What drives me</h2>
          <ul className="clean-list">
            <li>Learning skills that prepare me for real opportunities</li>
            <li>Becoming more confident in practical technology work</li>
            <li>Using knowledge to create helpful and simple solutions</li>
            <li>Growing into a professional with both ability and integrity</li>
          </ul>
        </article>
      </section>

      <section className="timeline reveal delay-2">
        <article className="timeline-item">
          <p className="timeline-year">Present</p>
          <div>
            <h3>Focused on academic growth</h3>
            <p>
              I am continuing to strengthen my understanding of Information
              Technology through coursework, research, and regular practice.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <p className="timeline-year">Ongoing</p>
          <div>
            <h3>Building digital confidence</h3>
            <p>
              I am exploring the areas of web development, problem solving,
              digital systems, and the habits needed for professional success.
            </p>
          </div>
        </article>
        <article className="timeline-item">
          <p className="timeline-year">Future</p>
          <div>
            <h3>Preparing for career opportunities</h3>
            <p>
              I want to keep learning, gain practical experience, and become
              ready for internships, collaborative projects, and industry work.
            </p>
          </div>
        </article>
      </section>
    </main>
  );
}
