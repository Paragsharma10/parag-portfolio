import { Link } from 'react-router-dom'
import Experience from '../components/Experience'
import PageHero from '../components/PageHero'
import ResumeLink from '../components/ResumeLink'

export default function ExperiencePage() {
  return (
    <>
      <PageHero
        eyebrow="Experience"
        title="Software engineering experience"
        lead="Measured results across hospitality, AI, legal-tech, and client delivery: faster pages, shorter releases, and platforms that scaled."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Experience' },
        ]}
      />
      <section>
        <div className="wrap article">
          <article className="glass about-text">
            <h2>Career overview</h2>
            <p>
              I have spent 8.5+ years building software that has to stay reliable in production. The path runs from
              hands-on PHP development to technical leadership, with increasing ownership of architecture, delivery, and
              engineering quality.
            </p>
            <p>
              At Cendyn I lead a knowledge management platform for global hotel brands. At CoffeeMug.ai I led a large
              engineering team and helped scale AI-powered networking products. Earlier roles at ScaleupAlly and
              LawRato.com built the foundation in Laravel, APIs, CodeIgniter, and live-system maintenance.
            </p>
            <p>
              Explore related <Link to="/projects/">project case studies</Link> or{' '}
              <Link to="/skills/">technical skills</Link>.
            </p>
            <div className="ctas">
              <ResumeLink className="btn btn-primary" />
            </div>
          </article>
        </div>
      </section>
      <Experience />
    </>
  )
}
