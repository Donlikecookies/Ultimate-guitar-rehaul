import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { navLinks } from '../data/navLinks'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-dark" data-bs-theme="dark">
      <div className="container">
        <NavLink className="navbar-brand fw-bold text-wrap" to="/" onClick={closeMenu}>
          Ultimate Guitar Rehaul
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`}>
          <ul className="navbar-nav ms-auto">
            {navLinks.map((link) => (
              <li className="nav-item" key={link.id}>
                <NavLink className="nav-link" to={link.path} onClick={closeMenu}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default NavBar