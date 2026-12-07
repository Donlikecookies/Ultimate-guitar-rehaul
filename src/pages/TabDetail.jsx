import { Link, useParams } from 'react-router-dom'
import ChordSheet from '../components/ChordSheet'
import { tabs } from '../data/tabs'

function TabDetail() {
  const { tabId } = useParams()
  const tab = tabs.find((item) => item.id === Number(tabId))

  if (!tab) {
    return (
      <div className="container py-5 text-center">
        <h1>Tab not found</h1>
        <p>We couldn't find that song.</p>
        <Link to="/tabs" className="btn btn-primary">
          Back to all tabs
        </Link>
      </div>
    )
  }

  return (
    <div className="container py-5">
      <Link to="/tabs" className="text-decoration-none">
        ← Back to all tabs
      </Link>

      <div className="d-flex gap-2 mt-3 mb-2">
        <span className="badge text-bg-primary">{tab.tabType}</span>
        <span className="badge text-bg-secondary">{tab.difficulty}</span>
      </div>
      <h1 className="fw-bold">{tab.songTitle}</h1>
      <p className="lead text-secondary mb-4">{tab.artistName}</p>

      <div className="row g-4">
        <div className="col-12 col-lg-8">
          <div className="card">
            <div className="card-body">
              <ChordSheet sheet={tab.sheet} />
            </div>
          </div>
        </div>

        <div className="col-12 col-lg-4">
          <div className="card">
            <div className="card-body">
              <h2 className="h5 card-title">Song details</h2>
              <dl className="mb-3">
                <dt>Key</dt>
                <dd>{tab.songKey}</dd>
                <dt>Tuning</dt>
                <dd>{tab.tuning}</dd>
                <dt>Capo</dt>
                <dd>{tab.capo}</dd>
                <dt>Rating</dt>
                <dd>
                  ★ {tab.rating} ({tab.voteCount.toLocaleString()} votes)
                </dd>
              </dl>
              <h3 className="h6">Chords used</h3>
              <div className="d-flex flex-wrap gap-2">
                {tab.chords.map((chord) => (
                  <span className="badge text-bg-primary fs-6" key={chord}>
                    {chord}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TabDetail