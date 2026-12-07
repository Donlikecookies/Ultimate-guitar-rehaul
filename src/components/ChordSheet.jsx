function ChordSheet({ sheet }) {
  if (sheet.length === 0) {
    return <p className="text-secondary">The chord sheet for this song isn't available yet.</p>
  }

  return (
    <div>
      {sheet.map((section) => (
        <div key={section.id} className="mb-4">
          <h3 className="h6 text-uppercase text-secondary">[{section.heading}]</h3>
          {section.lines.map((line) => (
            <pre key={line.id} className="mb-2">
              <span className="text-primary fw-bold">{line.chords}</span>
              {'\n'}
              {line.lyrics}
            </pre>
          ))}
        </div>
      ))}
    </div>
  )
}

export default ChordSheet