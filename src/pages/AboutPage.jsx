import { Link } from 'react-router-dom'
import Education from '../components/Education'
import PageHero from '../components/PageHero'
import Testimonials from '../components/Testimonials'
import { ABOUT_FAQS } from '../data/seo'

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="About Parag Sharma"
        lead="Senior Software Engineer and Technical Lead helping teams build scalable products with PHP, Laravel, React, AWS, and practical AI."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
      />
      <section>
        <div className="wrap article">
          <article className="glass about-text">
            <h2>Who I am</h2>
            <p>
              I am Parag Sharma, a Senior Software Engineer and Technical Lead based in India. For more than 8.5 years I
              have designed, built, and scaled backend, full-stack, and AI-enabled products used by global customers.
            </p>
            <p>
              My work sits at the intersection of architecture, delivery, and people leadership. I turn business
              requirements into maintainable systems, stay accountable for production reliability, and help engineering
              teams ship with clearer standards.
            </p>
            <h2>Where I have worked</h2>
            <p>
              I currently work as a Senior Software Engineer and Team Lead at Cendyn, building hospitality technology for
              global hotel brands. Before that I led engineering at CoffeeMug.ai / TalentMug, delivered Laravel and API
              platforms at ScaleupAlly, and maintained a live legal-services product at LawRato.com.
            </p>
            <h2>What I am known for</h2>
            <ul>
              <li>Leading teams of 15+ engineers and mentoring groups of 5–7 engineers.</li>
              <li>Scaling platforms that served 800K+ users and managed 60M+ records.</li>
              <li>Cutting page-load time from 10–15 seconds to 2–4 seconds, and release time from 5 hours to 30 minutes.</li>
              <li>Helping grow monthly active users from 10K to 80K, with weekly 1:1 meetings rising from 500 to 4,000.</li>
              <li>Raising user engagement by 20–30% through research-led navigation and UX work.</li>
              <li>Applying AI tooling and LLM integrations in day-to-day product development.</li>
              <li>Receiving the Power Player Award twice at Cendyn.</li>
            </ul>
            <h2>Frequently asked questions</h2>
            {ABOUT_FAQS.map((item) => (
              <div key={item.question}>
                <h3>{item.question}</h3>
                <p>{item.answer}</p>
              </div>
            ))}
            <p>
              <Link to="/experience/">See full experience</Link> · <Link to="/contact/">Contact Parag Sharma</Link>
            </p>
          </article>
        </div>
      </section>
      <Education />
      <Testimonials />
    </>
  )
}
