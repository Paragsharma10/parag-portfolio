import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'

export default function NotFoundPage() {
  return (
    <>
      <PageHero
        eyebrow="404"
        title="Page not found"
        lead="This URL is not part of the Parag Sharma portfolio."
        crumbs={[
          { label: 'Home', to: '/' },
          { label: 'Page not found' },
        ]}
      />
      <section>
        <div className="wrap">
          <p>
            <Link className="btn btn-primary" to="/">
              Back to home
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
