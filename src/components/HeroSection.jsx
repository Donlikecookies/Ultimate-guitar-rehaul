import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import SearchBar from './SearchBar'
import heroImage from '../assets/images/hero.jpg'

function HeroSection() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = () => {
    navigate(`/tabs?q=${encodeURIComponent(query.trim())}`)
  }

  return (
    <section
      style={{ backgroundImage: `url(${heroImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="bg-dark bg-opacity-75 text-white py-5">
        <div className="container py-5 text-center">
          <h1 className="display-4 fw-bold">Learn the songs you love</h1>
          <p className="lead mb-4">Chords, tabs and practice tools in one clean place.</p>
          <div className="row justify-content-center mb-4">
            <div className="col-12 col-lg-8">
              <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} />
            </div>
          </div>
          <Link to="/tabs" className="btn btn-outline-light me-2">
            Browse tabs
          </Link>
          <Link to="/pro" className="btn btn-primary">
            Try Pro
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HeroSection