function ArticleCard({ article }) {
  const formattedDate = new Date(article.publishedDate).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })

  return (
    <article className="card h-100">
      <div className="ratio ratio-16x9">
        <img src={article.image} alt={article.imageAlt} className="card-img-top object-fit-cover" />
      </div>
      <div className="card-body">
        <span className="badge text-bg-primary mb-2">{article.category}</span>
        <h3 className="h5 card-title">{article.title}</h3>
        <p className="card-text">{article.excerpt}</p>
      </div>
      <div className="card-footer text-secondary small">
        By {article.author} · {formattedDate}
      </div>
    </article>
  )
}

export default ArticleCard