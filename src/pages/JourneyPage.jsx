export default function JourneyPage() {
  return (
    <main className="page-layout">
      <section className="page-hero reveal">
        <p className="eyebrow">Education &amp; Skills</p>
        <h1>
          My journey is still in progress, and that is what makes it exciting.
        </h1>
        <p className="lead narrow">
          Every semester adds something new to my understanding of technology,
          and projects like a Property Administration System, a Book Store, and
          a To Do List are helping me turn learning into practice.
        </p>
      </section>

      <section className="content-grid reveal delay-1">
        <article className="content-card">
          <h2>Education</h2>
          <p>
            <strong>Bahir Dar University</strong>
          </p>
          <p>Third-Year Student</p>
          <p>Field of Study: Information Technology</p>
          <p>
            My academic journey is helping me develop technical foundations
            while also teaching me how to think carefully, adapt quickly, and
            stay committed to long-term goals.
          </p>
        </article>

        <article className="content-card">
          <h2>Strengths I am building</h2>
          <div className="skill-pills">
            <span>Web Development</span>
            <span>Problem Solving</span>
            <span>Digital Skills</span>
            <span>Teamwork</span>
            <span>Communication</span>
            <span>Continuous Learning</span>
          </div>
        </article>
      </section>

      <section className="columns reveal delay-2">
        <article className="content-card">
          <h2>What I am learning</h2>
          <ul className="clean-list">
            <li>How computer systems and software support everyday needs</li>
            <li>
              How digital tools can be used to solve practical challenges
            </li>
            <li>How to approach tasks with more structure and confidence</li>
            <li>
              How to keep improving through study, feedback, and repetition
            </li>
          </ul>
        </article>

        <article className="content-card">
          <h2>My mindset</h2>
          <p>
            I believe progress happens step by step. I do not need to know
            everything at once. What matters is staying dedicated, being
            willing to improve, and turning lessons into action.
          </p>
          <p>
            That mindset helps me stay motivated as I continue preparing for
            bigger opportunities in technology.
          </p>
        </article>
      </section>
    </main>
  );
}
