import PageCard from '../components/PageCard.jsx'

const services = [
  { icon: 'fa-calendar-check', title: 'Appointments', desc: 'Request an appointment through our online form.', label: 'Appointment Form', href: 'https://forms.cloud.microsoft/r/dd9ZKfBeMj' },
  { icon: 'fa-user-doctor', title: 'Find Doctors', desc: 'Explore doctors and healthcare professionals.', label: 'Find Doctors', href: 'https://www.practo.com/bangalore/doctors' },
  { icon: 'fa-file-medical', title: 'Health Records', desc: 'Learn how to manage your patient information.', label: 'Patient Login', href: '/login' }
]

export default function Home() {
  return <>
    <section className="hero">
      <p className="eyebrow">WELCOME TO MEDICORE</p>
      <h2>Experience smarter healthcare with easy appointments, trusted doctors and seamless patient services.</h2>
      <p>MediCore is a modern Hospital Management System designed to make healthcare more accessible, convenient, and patient-friendly. We aim to simplify the healthcare experience by connecting patients with medical professionals through an easy-to-use digital platform.</p>
      <a className="button" href="https://forms.cloud.microsoft/r/dd9ZKfBeMj">Make an Enquiry</a>
    </section>
    <PageCard title="Our Services">
      <div className="services-grid" id="services">
        {services.map(item => <article className="service-card" key={item.title}>
          <i className={`fa-solid ${item.icon} service-icon`} />
          <h3>{item.title}</h3><p>{item.desc}</p>
          <a className="button" href={item.href}>{item.label}</a>
        </article>)}
      </div>
    </PageCard>
    <PageCard title="Quick Enquiry">
      <p>Have a question? Send us an enquiry and our team can assist you.</p>
      <a className="button" href="https://forms.cloud.microsoft/r/dd9ZKfBeMj">Quick Enquiry Form</a>
    </PageCard>
    <PageCard title="Explore MediCore">
      <div className="quick-links">
        <a href="/about">About Us</a><a href="/contact">Contact</a><a href="/privacy">Privacy Policy</a><a href="/terms">Terms and Conditions</a><a href="/faqs">FAQs</a>
      </div>
    </PageCard>
  </>
}
