import { PageHero } from '../components/PageHero'
import { Seo } from '../components/Seo'
import { CALCULATOR_DISCLAIMER } from '../calculators/registry'
import { business } from '../config/site'
import { LOAN_DISCLAIMER } from '../data/loans'

export function DisclaimerPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Disclaimer', path: '/disclaimer' }]
  return (
    <>
      <Seo title="Disclaimer" description={`Important information about ${business.name}'s role as a loan facilitator and the indicative nature of our calculators.`} path="/disclaimer" />
      <PageHero crumbs={crumbs} title="Disclaimer" />
      <section className="section">
        <div className="container-x prose-article max-w-3xl">
          <h2>Our role</h2>
          <p>{LOAN_DISCLAIMER}</p>
          <h2>Calculators</h2>
          <p>{CALCULATOR_DISCLAIMER} Stamp duty and registration estimates use indicative rates; actual charges must be verified with the relevant state authority.</p>
          <h2>Information on this website</h2>
          <p>Content on this website is general and educational. It is not financial, legal or tax advice. Lender names are mentioned to describe our DSA relationships; their products, policies and rates are their own and may change without notice.</p>
        </div>
      </section>
    </>
  )
}

export function PrivacyPage() {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Privacy Policy', path: '/privacy-policy' }]
  return (
    <>
      <Seo title="Privacy Policy" description={`How ${business.name} collects and uses the details you share through our enquiry forms.`} path="/privacy-policy" />
      <PageHero crumbs={crumbs} title="Privacy policy" />
      <section className="section">
        <div className="container-x prose-article max-w-3xl">
          <h2>What we collect</h2>
          <p>When you send an enquiry we collect the details you provide: name, mobile number, email, city, loan type, loan amount, employment type, preferred contact method and your message.</p>
          <h2>How we use it</h2>
          <p>We use these details only to respond to your enquiry and to help you with your loan or insurance requirement. With your agreement, relevant details may be shared with lending institutions on our panel to process an application.</p>
          <h2>Storage</h2>
          <p>Enquiries are stored securely by {business.name}. Enquiries sent through Google Forms are stored in Google Sheets under our account. We do not sell your information.</p>
          <h2>Contact</h2>
          <p>To update or remove your details, email {business.email} or call {business.phones[0].display}.</p>
        </div>
      </section>
    </>
  )
}
