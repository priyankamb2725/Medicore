import { Link } from 'react-router-dom'
import PageCard from '../components/PageCard.jsx'
export default function Login() {
  return <PageCard title="Patient Login">
    <form className="form" onSubmit={e => { e.preventDefault(); alert('Demo login only. Authentication is not connected yet.') }}>
      <label>Username<input required type="text" placeholder="Enter your username" /></label>
      <label>Password<input required type="password" placeholder="Enter your password" /></label>
      <button className="button" type="submit">Login</button>
    </form>
    <p><Link to="/register">Don't have an account? Register here.</Link></p>
    <p><Link to="/reset-password">Forgot your password? Reset it here.</Link></p>
  </PageCard>
}
