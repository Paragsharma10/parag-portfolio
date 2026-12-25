import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolio'
import { withBase } from '../data/site'

export default function Projects({ featuredOnly = false }) {
  const [filter, setFilter] = useState('all')
  const items = featuredOnly ? PROJECTS.slice(0, 3) : PROJECTS

  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-title reveal">Projects</div>
        <h2 className="reveal">{featuredOnly ? 'Featured case studies' : 'Selected work'}</h2>
        <p className="pintro reveal">
          Platforms I have built, scaled, or led, from enterprise knowledge systems to AI-powered products and live
          client platforms.
        </p>
        {featuredOnly ? null : (
          <div className="filters reveal" role="group" aria-label="Filter projects">
            {PROJECT_FILTERS.map((item) => (
              <button
                key={item.id}
                className={`fbtn ${filter === item.id ? 'active' : ''}`}
                type="button"
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
        <div className="gallery">
          {items.map((project, index) => {
            const visible = featuredOnly || filter === 'all' || project.cats.includes(filter)
            return (
              <article
                className={`glass pcard reveal d${(index % 3) + 1} ${visible ? '' : 'hide'}`}
                key={project.title}
              >
                <div className={`pcover ${project.cover}${project.screenshot ? ' has-shot' : ''}`}>
                  {project.screenshot ? (
                    <img
                      src={withBase(project.screenshot)}
                      alt={project.screenshotAlt || `${project.title} screenshot`}
                      width="960"
                      height="540"
                      loading="lazy"
                    />
                  ) : (
                    <span className="pcover-label">{project.coverLabel}</span>
                  )}
                </div>
                <div className="pbody">
                  <div className="ptag">{project.tag}</div>
                  <h3>
                    <Link to={`/projects/${project.slug}/`}>{project.title}</Link>
                  </h3>
                  <div className="pco">
                    {project.companyUrl ? (
                      <a href={project.companyUrl} target="_blank" rel="noopener noreferrer">
                        {project.company}
                      </a>
                    ) : (
                      project.company
                    )}
                  </div>
                  <p>{project.summary}</p>
                  {project.highlights.length ? (
                    <ul className="phl">
                      {project.highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                  <div className="pstack">
                    {project.stack.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <Link className="case-link" to={`/projects/${project.slug}/`}>
                    Read case study →
                  </Link>
                </div>
              </article>
            )
          })}
        </div>
        {featuredOnly ? (
          <p className="seo-links">
            <Link to="/projects/">Browse all project case studies</Link>
          </p>
        ) : null}
      </div>
    </section>
  )
}
