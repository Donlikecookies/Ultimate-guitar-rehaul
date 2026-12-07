function PricingCard({ plan }) {
  return (
    <div className={`card h-100 ${plan.isFeatured ? 'border-primary border-2' : ''}`}>
      {plan.isFeatured && <div className="card-header text-bg-primary text-center fw-bold">Most popular</div>}
      <div className="card-body d-flex flex-column">
        <h3 className="h4">{plan.name}</h3>
        <p className="display-6 fw-bold mb-0">{plan.price}</p>
        <p className="text-secondary">{plan.period}</p>
        <p>{plan.description}</p>
        <ul className="list-unstyled mb-4">
          {plan.features.map((feature) => (
            <li className="mb-2" key={feature}>
              ✓ {feature}
            </li>
          ))}
        </ul>
        <button
          type="button"
          className={`btn mt-auto ${plan.isFeatured ? 'btn-primary' : 'btn-outline-primary'}`}
        >
          Choose {plan.name}
        </button>
      </div>
    </div>
  )
}

export default PricingCard