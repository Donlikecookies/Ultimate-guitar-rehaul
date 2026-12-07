import PageHeader from '../components/PageHeader'
import PricingCard from '../components/PricingCard'
import { plans } from '../data/plans'

function Pro() {
  return (
    <>
      <PageHeader title="Upgrade to Pro" subtitle="Pick the plan that fits how you practice." />
      <div className="container">
        <div className="row g-4 justify-content-center">
          {plans.map((plan) => (
            <div className="col-12 col-md-6 col-lg-4" key={plan.id}>
              <PricingCard plan={plan} />
            </div>
          ))}
        </div>
        <p className="text-center text-secondary mt-4">Prices shown are sample data for this student project.</p>
      </div>
    </>
  )
}

export default Pro