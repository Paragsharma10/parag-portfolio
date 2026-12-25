import Contact from '../components/Contact'
import PageHero from '../components/PageHero'

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Contact Parag Sharma"
        lead="Discuss architecture, delivery, and AI-enabled product work for platforms that need to stay fast and reliable."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />
      <Contact />
    </>
  )
}
