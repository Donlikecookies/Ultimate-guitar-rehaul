function PageHeader({ title, subtitle }) {
  return (
    <header className="bg-body-tertiary py-5 mb-5">
      <div className="container">
        <h1 className="display-5 fw-bold">{title}</h1>
        {subtitle && <p className="lead text-secondary mb-0">{subtitle}</p>}
      </div>
    </header>
  )
}

export default PageHeader