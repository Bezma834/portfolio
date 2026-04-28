export default function ProjectsPage() {
  return (
    <main className="page-layout">
      <section className="page-hero reveal">
        <p className="eyebrow">Projects &amp; Interests</p>
        <h1>
          I am still growing, but I already know the kind of work I want to
          keep exploring.
        </h1>
        <p className="lead narrow">
          As a student, I am using projects like a Property Administration
          System, a Book Store, and a To Do List to move from theory into
          practical understanding.
        </p>
      </section>

      <section className="project-grid reveal delay-1">
        <article className="project-card">
          <p className="project-type">Academic Practice</p>
          <h2>Property Administration System</h2>
          <p>
            I am interested in building simple, clean websites that are easy to
            use and communicate information clearly. This helps me improve both
            design sense and technical confidence.
          </p>
          <div className="project-actions">
            <a
              className="button button-secondary"
              href="https://github.com/Bezma834/Property_Administration"
              target="_blank"
              rel="noreferrer"
            >
              View Project Link
            </a>
          </div>
        </article>

        <article className="project-card">
          <p className="project-type">Problem Solving</p>
          <h2>Book Store</h2>
          <p>
            I enjoy thinking about how digital systems can support students,
            offices, and communities by making tasks faster, clearer, and more
            organized.
          </p>
          <div className="project-actions">
            <a
              className="button button-secondary"
              href="https://github.com/Bezma834/Book_Store"
              target="_blank"
              rel="noreferrer"
            >
              View Project Link
            </a>
          </div>
        </article>

        <article className="project-card">
          <p className="project-type">Personal Growth</p>
          <h2>To Do List</h2>
          <p>
            Every project is also a chance for me to improve my communication,
            discipline, and ability to learn independently.
          </p>
          <div className="project-actions">
            <a
              className="button button-secondary"
              href="https://github.com/Bezma834/To-do_List"
              target="_blank"
              rel="noreferrer"
            >
              View Project Link
            </a>
          </div>
        </article>
      </section>

      <section className="content-card reveal delay-2">
        <h2>Areas I want to keep exploring</h2>
        <div className="skill-pills">
          <span>Front-End Development</span>
          <span>Digital Systems</span>
          <span>User Experience</span>
          <span>Collaboration</span>
          <span>Professional Growth</span>
          <span>Creative Problem Solving</span>
        </div>
        <p>
          I want my future work to reflect steady learning and real
          improvement. I may still be a student, but I am already building the
          mindset and foundation needed for a strong career path.
        </p>
      </section>

      <section className="content-card accent-card reveal delay-3">
        <p className="section-tag">Project Access</p>
        <h2>Find more of my work online.</h2>
        <p>
          You can explore more of my coding journey and future portfolio
          updates through my GitHub profile.
        </p>
        <div className="project-actions">
          <a
            className="button button-primary"
            href="https://github.com/Bezma834"
            target="_blank"
            rel="noreferrer"
          >
            Open My GitHub
          </a>
        </div>
      </section>
    </main>
  );
}
