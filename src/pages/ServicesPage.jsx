import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { SERVICES_FAQS } from '../data/seo'

const SERVICES = [
  {
    title: 'Technical leadership',
    text: 'Architecture decisions, code-review standards, mentoring, and delivery ownership for teams that need a hands-on technical lead.',
  },
  {
    title: 'PHP and Laravel development',
    text: 'Backend platforms, business applications, and maintainable Laravel systems for products that must stay reliable in production.',
  },
  {
    title: 'React and full-stack delivery',
    text: 'Full-stack product work across React, Node.js, and APIs, with attention to usability, performance, and release quality.',
  },
  {
    title: 'API and system design',
    text: 'REST APIs, third-party integrations, microservices, and solution architecture for platforms that need to scale cleanly.',
  },
  {
    title: 'AI product engineering',
    text: 'LLM API integrations, AI-powered product features, and practical use of AI tools to help teams ship faster.',
  },
  {
    title: 'Cloud and delivery practices',
    text: 'AWS, CI/CD, Docker, and operational improvements that reduce release time and keep production systems stable.',
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Software engineering services"
        lead="Senior engineering support for teams that need technical leadership, scalable backends, and AI-enabled product delivery."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Services' },
        ]}
      />
      <section>
        <div className="wrap">
          <div className="approach-grid">
            {SERVICES.map((service) => (
              <article className="glass ap" key={service.title}>
                <h2>{service.title}</h2>
                <p>{service.text}</p>
              </article>
            ))}
          </div>
          <article className="glass about-text article-follow">
            <h2>Who these services are for</h2>
            <p>
              These services fit product companies, hospitality and SaaS teams, and organizations that need a hands-on
              Senior Software Engineer or Technical Lead. Engagements can cover architecture, delivery, or both.
            </p>
            <h2>How an engagement usually starts</h2>
            <p>
              I begin with the product goal, current architecture, and delivery constraints. From there I can join as a
              senior engineer, lead a team, or help shape APIs, cloud delivery, and AI features that the product actually
              needs.
            </p>
            <h2>Frequently asked questions</h2>
            {SERVICES_FAQS.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
            <p>
              <Link to="/contact/">Start a conversation</Link> · <Link to="/experience/">Review experience</Link>
            </p>
          </article>
        </div>
      </section>
    </>
  )
}
