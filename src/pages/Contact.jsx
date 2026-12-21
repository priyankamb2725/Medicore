import PageCard from '../components/PageCard.jsx'
export default function Contact() {
  return <><h2 className="page-heading">Contact Us</h2><p className="page-intro">We're here to help! Feel free to contact us for any questions or assistance.</p>
    <PageCard title="Our Contact Details">
      <p><strong>Email:</strong> support@medicore.com</p><p><strong>Phone:</strong> +91 XXXXX XXXXX</p><p><strong>Address:</strong> [Hospital Address]</p><p><strong>Working Hours:</strong> Monday – Saturday, 9 AM – 6 PM</p>
      <h3>Send Us a Message</h3>
      <form className="form" onSubmit={e => { e.preventDefault(); alert('Your message form is a front-end demo. Connect a backend to receive submissions.') }}>
        <label>Full Name<input required placeholder="Enter your name" /></label>
        <label>Email<input type="email" required placeholder="Enter your email" /></label>
        <label>Subject<input required placeholder="Enter subject" /></label>
        <label>Message<textarea required rows="4" placeholder="Write your message" /></label>
        <button className="button" type="submit">Send Message</button>
      </form>
    </PageCard>
  </>
}
