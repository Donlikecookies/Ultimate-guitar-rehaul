import { Link } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
        <Link to="/" className="fw-bold text-light text-decoration-none">
          Ultimate Guitar Rehaul
        </Link>
        <ul className="nav">
          {navLinks.map((link) => (
            <li className="nav-item" key={link.id}>
              <Link className="nav-link text-light" to={link.path}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <small className="text-secondary text-center">
          © {currentYear} Ultimate Guitar Rehaul. Designed by Brix Lander Palac as a student redesign project, not affiliated with Ultimate Guitar.        </small>
      </div>
    </footer>
  )
}

export default Footer