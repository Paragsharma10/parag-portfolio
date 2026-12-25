import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Projects from '../components/Projects'
import { PROJECTS } from '../data/portfolio'

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Projects"
        title="Selected software projects"
        lead="Case studies covering AI products, enterprise platforms, API integrations, and technical leadership on live systems."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects' },
        ]}
      />
      <section>
        <div className="wrap article">
          <article className="glass about-text">
            <h2>How to read these case studies</h2>
            <p>
              Each project page explains the product context, the engineering problem, and the outcome. The work spans
              CoffeeMug.ai, Cendyn, ScaleupAlly, LawRato.com, DhanGuard, and ComplyUAE.
            </p>
            <ul className="plain-links">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link to={`/projects/${project.slug}/`}>{project.title}</Link>
                  <span> — {project.company}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>
      <Projects />
    </>
  )
}
