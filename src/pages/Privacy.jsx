import PageCard from '../components/PageCard.jsx'
const items = [
  ['Information We Collect', 'We may collect your name, email address, phone number and other details provided during registration or appointment booking.'],
  ['How We Use Your Information', 'Your information is used to manage appointments, maintain patient records and provide healthcare services.'],
  ['Data Protection', 'We take appropriate measures to protect your personal information from unauthorized access.'],
  ['Sharing of Information', 'Patient information is shared only when necessary to provide services or meet legal requirements.'],
  ['User Rights', 'Users can request access to or correction of their personal information.'],
  ['Policy Updates', 'MediCore may update this Privacy Policy when necessary.'],
  ['Contact Us', 'For privacy-related questions, contact us at support@medicore.com.']
]
export default function Privacy() {
  return <><h2 className="page-heading">Privacy Policy</h2><p className="page-intro">At MediCore, we respect your privacy and are committed to protecting your personal information.</p><PageCard>
    {items.map(([title, body], i) => <section className="text-section" key={title}><h3>{i + 1}. {title}</h3><p>{body}</p></section>)}
  </PageCard></>
}
