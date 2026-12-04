function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-4">
      <h2 className="fw-bold">{title}</h2>
      {subtitle && <p className="text-secondary">{subtitle}</p>}
    </div>
  )
}

export default SectionHeading