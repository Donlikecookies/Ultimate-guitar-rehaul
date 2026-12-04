function FeatureCard({ icon, title, description }) {
  return (
    <div className="card h-100 text-center">
      <div className="card-body">
        <p className="display-5 mb-2" aria-hidden="true">
          {icon}
        </p>
        <h3 className="h5 card-title">{title}</h3>
        <p className="card-text text-secondary">{description}</p>
      </div>
    </div>
  )
}

export default FeatureCard