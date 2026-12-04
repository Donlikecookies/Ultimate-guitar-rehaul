import { Link } from 'react-router-dom'

function ProPromo() {
  return (
    <section className="bg-primary text-white py-5">
      <div className="container text-center">
        <h2 className="fw-bold">Go further with Pro</h2>
        <p className="lead mb-4">Autoscroll, transposing, speed control and backing tracks.</p>
        <Link to="/pro" className="btn btn-light btn-lg">
          See Pro plans
        </Link>
      </div>
    </section>
  )
}

export default ProPromo