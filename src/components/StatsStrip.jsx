import { stats } from '../data/stats'

function StatsStrip() {
  return (
    <section className="bg-body-tertiary py-4">
      <div className="container">
        <div className="row text-center g-3">
          {stats.map((stat) => (
            <div className="col-6 col-md-3" key={stat.id}>
              <p className="h2 fw-bold text-primary mb-0">{stat.value}</p>
              <p className="text-secondary mb-0">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default StatsStrip