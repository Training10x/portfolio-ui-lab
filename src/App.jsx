import ContactForm from "./features/contact/ContactForm"
import ProfileHero from "./features/profile/ProfileHero"
import ProjectGallery from "./features/projects/ProjectGallery"
import SkillsGrid from "./features/skills/SkillsGrid"
import ThemeToggle from "./features/theme/ThemeToggle"

const navItems = ["About", "Skills", "Projects", "Contact"]

export default function App() {
  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#about" aria-label="Nova home">
          <span className="brand-mark">N</span>
          Nova Dev
        </a>
        <nav aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`}>
              {item}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </header>

      <main>
        <ProfileHero />
        <SkillsGrid />
        <ProjectGallery />
        <ContactForm />
      </main>

      <footer>
        <p>Built for the Training10x student task program.</p>
      </footer>
    </div>
  )
}
