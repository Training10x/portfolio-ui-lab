import { projects } from "../../data/portfolio"

export default function ProjectGallery() {
  return (
    <section className="section" id="projects">
      <div className="section-heading">
        <div><p className="eyebrow">Selected work</p><h2>Recent projects</h2></div>
        <p>Task 03 adds interactive category filtering to this gallery.</p>
      </div>
      <div className="filter-row" aria-label="Project category filters">
        {['All', 'Web', 'Data'].map((label) => <button key={label} type="button">{label}</button>)}
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <article className={`project-card ${project.accent}`} key={project.id}>
            <div className="project-preview"><span>{project.category}</span></div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href="#contact">View case study <span aria-hidden="true">→</span></a>
          </article>
        ))}
      </div>
    </section>
  )
}
