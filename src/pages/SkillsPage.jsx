import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Skills from '../components/Skills'

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="Technical skills and expertise"
        lead="A practical stack for backend, full-stack, cloud, and AI product engineering."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Skills' },
        ]}
      />
      <section>
        <div className="wrap article">
          <article className="glass about-text">
            <h2>How I use this stack</h2>
            <p>
              I use PHP and Laravel for durable backends, React and modern JavaScript for product interfaces, and AWS,
              Docker, and CI/CD to keep releases reliable. For AI work I integrate LLM APIs and use tools such as GitHub
              Copilot, Amazon Q, and ChatGPT to speed up delivery without lowering quality.
            </p>
            <h2>Backend, architecture, and data</h2>
            <p>
              Core backend work covers REST APIs, microservices, system design, MySQL, Redis, and Elasticsearch. The same
              habits apply whether the product is a hospitality knowledge platform or a high-traffic networking system:
              clear contracts, measurable performance, and production ownership.
            </p>
            <h2>Cloud, delivery, and leadership</h2>
            <p>
              Delivery includes AWS, Docker, CI/CD, code reviews, mentoring, and Agile practices. See how these skills
              appear in <Link to="/projects/">recent projects</Link> and <Link to="/experience/">career history</Link>.
            </p>
          </article>
        </div>
      </section>
      <Skills />
    </>
  )
}
