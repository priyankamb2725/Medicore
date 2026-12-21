import { NavLink } from 'react-router-dom'

const links = [
  ['/', 'fa-house', 'Home'],
  ['/#services', 'fa-hospital', 'Services'],
  ['/about', 'fa-circle-info', 'About Us'],
  ['/contact', 'fa-envelope', 'Contact'],
  ['/privacy', 'fa-shield-halved', 'Privacy Policy'],
  ['/terms', 'fa-file-contract', 'Terms'],
  ['/faqs', 'fa-circle-question', 'FAQ'],
  ['/login', 'fa-user', 'Login']
]

export default function Navbar() {
  return <nav className="main-nav"><ul className="navbar">
    {links.map(([to, icon, label]) => <li key={label}>
      <NavLink to={to} end={to === '/'}><i className={`fa-solid ${icon}`} /> {label}</NavLink>
    </li>)}
  </ul></nav>
}
