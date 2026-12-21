import PageCard from '../components/PageCard.jsx'
export default function ResetPassword() {
  return <PageCard title="Reset Password">
    <form className="form" onSubmit={e => { e.preventDefault(); alert('Password reset is a demo. Connect an email service/backend to enable it.') }}>
      <label>Email Address<input required type="email" placeholder="Enter your registered email" /></label>
      <button className="button" type="submit">Send Reset Link</button>
    </form>
  </PageCard>
}
