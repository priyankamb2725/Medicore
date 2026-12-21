import PageCard from '../components/PageCard.jsx'
const items = [
  ['User Information', 'Users must provide accurate and up-to-date personal information while registering or booking appointments.'],
  ['Account Security', 'Users are responsible for keeping their login details safe and secure.'],
  ['Appointment Booking', 'Appointments are subject to doctor availability and confirmation.'],
  ['Appointment Cancellation', 'Users should contact the hospital for appointment cancellations or rescheduling.'],
  ['Proper Use', 'Users must use the MediCore platform responsibly and avoid any misuse.'],
  ['Medical Disclaimer', 'MediCore does not replace professional medical advice, diagnosis or treatment.'],
  ['Changes to Terms', 'MediCore reserves the right to update these terms whenever necessary.'],
  ['Contact Information', 'For questions regarding these terms, contact us at support@medicore.com.']
]
export default function Terms() {
  return <><h2 className="page-heading">Terms and Conditions</h2><p className="page-intro">Welcome to MediCore! By using our website, you agree to the following terms and conditions.</p>
    <PageCard>{items.map(([title, body], i) => <section className="text-section" key={title}><h3>{i + 1}. {title}</h3><p>{body}</p></section>)}</PageCard>
  </>
}
