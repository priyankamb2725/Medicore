import PageCard from '../components/PageCard.jsx'
export default function Register() {
  return <PageCard title="Patient Registration">
    <form className="form" onSubmit={e => { e.preventDefault(); alert('Demo registration only. Connect a backend to save accounts.') }}>
      <label>Full Name<input required placeholder="Enter your full name" /></label>
      <label>Email Address<input required type="email" placeholder="Enter your email" /></label>
      <label>Phone Number<input required type="tel" placeholder="Enter your phone number" /></label>
      <label>Password<input required type="password" placeholder="Create a password" /></label>
      <button className="button" type="submit">Register</button>
    </form>
  </PageCard>
}
