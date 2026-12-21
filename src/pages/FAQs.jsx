import PageCard from '../components/PageCard.jsx'
const questions = [
  ['How can I book an appointment?', 'Use the Appointment Form in the Services section to submit your request.'],
  ['Can I choose a doctor?', 'Yes. Use the Find Doctors link to explore healthcare professionals.'],
  ['How do I access my health records?', 'Use the Patient Login section to access patient services.'],
  ['Can I cancel an appointment?', 'Please contact the hospital to request a cancellation or reschedule.'],
  ['How can I contact MediCore?', 'You can use the Contact Us page or email support@medicore.com.']
]
export default function FAQs() {
  return <PageCard title="Frequently Asked Questions">
    {questions.map(([q, a]) => <details className="faq-item" key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </PageCard>
}
