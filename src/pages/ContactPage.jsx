export default function ContactPage() {
  return (
    <main className="page-layout">
      <section className="page-hero reveal">
        <p className="eyebrow">Contact</p>
        <h1>Let&apos;s connect.</h1>
        <p className="lead narrow">
          If you would like to reach out, collaborate, or learn more about me,
          you can contact me through any of the links below.
        </p>
      </section>

      <section className="contact-grid reveal delay-1">
        <a className="contact-card" href="mailto:bezawittenaw0@gmail.com">
          <p className="contact-label">Email</p>
          <h2>bezawittenaw0@gmail.com</h2>
          <span>Send a message</span>
        </a>

        <a className="contact-card" href="tel:0949638563">
          <p className="contact-label">Phone</p>
          <h2>0949638563</h2>
          <span>Call directly</span>
        </a>

        <a
          className="contact-card"
          href="https://www.linkedin.com/in/bezawit-tenaw-bb173b372/"
          target="_blank"
          rel="noreferrer"
        >
          <p className="contact-label">LinkedIn</p>
          <h2>Connect professionally</h2>
          <span>View profile</span>
        </a>

        <a
          className="contact-card"
          href="https://github.com/Bezma834"
          target="_blank"
          rel="noreferrer"
        >
          <p className="contact-label">GitHub</p>
          <h2>See my code journey</h2>
          <span>Visit profile</span>
        </a>
      </section>

      <section className="content-card reveal delay-2">
        <h2>A short note</h2>
        <p>
          I am always open to learning, new connections, and opportunities
          that help me grow. Thank you for taking the time to visit my
          portfolio.
        </p>
      </section>
    </main>
  );
}
