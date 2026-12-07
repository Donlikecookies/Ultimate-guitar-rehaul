function ChordSheet({ sheet }) {
  if (sheet.length === 0) {
    return <p className="text-secondary mb-0">The chord sheet for this song isn't available yet.</p>
  }

  return (
    <div className="bg-black bg-opacity-50 rounded p-3 p-md-4">
      {sheet.map((section) => (
        <section key={section.id} className="mb-4">
          <h3 className="h6 text-uppercase text-info border-bottom border-secondary pb-2 mb-3">
            {section.heading}
          </h3>
          {section.lines.map((line) => (
            <pre key={line.id} className="fs-6 lh-base text-light mb-3">
              <span className="text-warning fw-bold">{line.chords}</span>
              {'\n'}
              {line.lyrics}
            </pre>
          ))}
        </section>
      ))}
    </div>
  )
}

export default ChordSheet