import { skills } from "../../data/portfolio"

export default function SkillsGrid() {
  return (
    <section className="section" id="skills">
      <div className="section-heading">
        <div><p className="eyebrow">Toolbox</p><h2>Skills I use</h2></div>
        <p>Small, reusable building blocks create reliable products.</p>
      </div>
      <div className="skill-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span>
            <div><h3>{skill.name}</h3><p>{skill.level}</p></div>
          </article>
        ))}
      </div>
    </section>
  )
}
