import { useState } from 'react'
import { PROJECT_FILTERS, PROJECTS } from '../data/portfolio'

export default function Projects() {
  const [filter, setFilter] = useState('all')

  return (
    <section id="projects">
      <div className="wrap">
        <div className="sec-title reveal">Projects</div>
        <h2 className="reveal">Selected work</h2>
        <p className="pintro reveal">
          A few of the platforms I have built, scaled, or led, from enterprise knowledge systems to AI-powered products
          and live client platforms.
        </p>
        <div className="filters reveal">
          {PROJECT_FILTERS.map((item) => (
            <button
              key={item.id}
              className={`fbtn ${filter === item.id ? 'active' : ''}`}
              type="button"
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="gallery">
          {PROJECTS.map((project, index) => {
            const visible = filter === 'all' || project.cats.includes(filter)
            return (
              <article
                className={`glass pcard reveal d${(index % 3) + 1} ${visible ? '' : 'hide'}`}
                key={project.title}
              >
                <div className={`pcover ${project.cover}`}>
                  <span>{project.icon}</span>
                </div>
                <div className="pbody">
                  <div className="ptag">{project.tag}</div>
                  <h3>{project.title}</h3>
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
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
