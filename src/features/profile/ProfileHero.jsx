export default function ProfileHero() {
  return (
    <section className="hero section" id="about">
      <div className="hero-copy">
        <p className="eyebrow">Frontend developer · Bengaluru</p>
        <h1>Thoughtful interfaces for everyday people.</h1>
        <p className="hero-summary">
          I’m Nova, a junior developer who enjoys turning clear ideas into fast,
          accessible web experiences.
        </p>
        <div className="button-row">
          <a className="button primary" href="#projects">View projects</a>
          <a className="button secondary" href="#contact">Contact me</a>
        </div>
      </div>
      <div className="profile-visual" aria-label="Profile illustration">
        <div className="avatar-ring"><span>NV</span></div>
        <div className="availability"><i /> Available for projects</div>
      </div>
    </section>
  )
}
