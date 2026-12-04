import { Link } from 'react-router-dom'

function TabCard({ tab }) {
  return (
    <div className="card h-100 position-relative">
      <div className="card-body">
        <div className="d-flex gap-2 mb-2">
          <span className="badge text-bg-primary">{tab.tabType}</span>
          <span className="badge text-bg-secondary">{tab.difficulty}</span>
        </div>
        <h3 className="h5 card-title">
          <Link to={`/tabs/${tab.id}`} className="stretched-link text-decoration-none">
            {tab.songTitle}
          </Link>
        </h3>
        <p className="card-text text-secondary mb-2">{tab.artistName}</p>
        <small>
          ★ {tab.rating} · {tab.voteCount.toLocaleString()} votes
        </small>
      </div>
    </div>
  )
}

export default TabCard