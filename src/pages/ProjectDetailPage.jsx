import { Link, useParams } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { PROJECTS } from '../data/portfolio'
import { PROJECT_SEO } from '../data/seo'
import { withBase } from '../data/site'
import NotFoundPage from './NotFoundPage'

export default function ProjectDetailPage() {
  const { slug } = useParams()
  const project = PROJECTS.find((item) => item.slug === slug)
  const seo = PROJECT_SEO[slug]

  if (!project || !seo) return <NotFoundPage />

  return (
    <>
      <PageHero
        eyebrow={project.tag}
        title={project.title}
        lead={project.summary}
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Projects', to: '/projects/' },
          { label: project.title },
        ]}
      />
      <section>
        <div className="wrap article">
          <article className="glass about-text">
            {project.screenshot ? (
              <figure className="project-shot">
                <img
                  src={withBase(project.screenshot)}
                  alt={project.screenshotAlt || `${project.title} screenshot`}
                  width="1200"
                  height="675"
                />
              </figure>
            ) : null}
            <h2>Role</h2>
            <p>{seo.role}</p>
            <h2>Project overview</h2>
            <p>{seo.article}</p>
            <h2>Challenge</h2>
            <p>{seo.challenge}</p>
            <h2>Approach</h2>
            <p>{seo.approach}</p>
            <h2>Outcome</h2>
            <p>{seo.articleExtra}</p>
            <h2>Company</h2>
            <p>
              {project.companyUrl ? (
                <a href={project.companyUrl} target="_blank" rel="noopener noreferrer">
                  {project.company}
                </a>
              ) : (
                project.company
              )}
            </p>
            {project.highlights.length ? (
              <>
                <h2>Key outcomes</h2>
                <ul>
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            <h2>Technologies and focus areas</h2>
            <div className="chips">
              {project.stack.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
            <p>
              <Link to="/projects/">Back to all projects</Link> · <Link to="/contact/">Discuss a similar engagement</Link>
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
