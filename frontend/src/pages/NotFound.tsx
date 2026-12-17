import { Link } from 'react-router-dom'
import { Seo } from '../components/Seo'

export default function NotFound() {
  return (
    <>
      <Seo title="Page not found" description="The page you are looking for could not be found." path="/404" noindex />
      <section className="section">
        <div className="container-x max-w-xl text-center">
          <p className="font-display text-7xl font-semibold text-gold-500">404</p>
          <h1 className="mt-4 text-3xl">We couldn’t find that page.</h1>
          <p className="mt-3 text-ink-soft">It may have moved. Try one of these instead.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/" className="btn btn-primary">Go home</Link>
            <Link to="/loans" className="btn btn-outline">Loan products</Link>
            <Link to="/tools" className="btn btn-outline">Calculators</Link>
            <Link to="/contact" className="btn btn-outline">Contact us</Link>
          </div>
        </div>
      </section>
    </>
  )
}
