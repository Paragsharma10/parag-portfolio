import { Link } from 'react-router-dom'
import About from '../components/About'
import Achievements from '../components/Achievements'
import Approach from '../components/Approach'
import Hero from '../components/Hero'
import Projects from '../components/Projects'
import Testimonials from '../components/Testimonials'

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Achievements />
      <div className="wrap seo-links">
        <Link to="/about/">Read the full about page</Link>
        <Link to="/experience/">View complete experience</Link>
        <Link to="/skills/">See technical skills</Link>
        <Link to="/services/">See engineering services</Link>
      </div>
      <Approach />
      <Projects featuredOnly />
      <Testimonials />
      <section id="contact-cta">
        <div className="wrap">
          <div className="glass about-text home-cta">
            <h2>Have a platform that needs to scale?</h2>
            <p>
              If the product needs stronger architecture, faster delivery, or a technical lead who still ships, I am
              glad to talk through the problem. Use the contact form and I will reply.
            </p>
            <div className="ctas">
              <Link className="btn btn-primary" to="/contact/">
                Start a conversation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
