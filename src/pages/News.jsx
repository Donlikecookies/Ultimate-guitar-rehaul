import PageHeader from '../components/PageHeader'
import ArticleCard from '../components/ArticleCard'
import { articles } from '../data/articles'

function News() {
  return (
    <>
      <PageHeader title="News and lessons" subtitle="Stories, tips and gear advice for guitarists." />
      <div className="container">
        <div className="row g-4">
          {articles.map((article) => (
            <div className="col-12 col-md-6 col-lg-4" key={article.id}>
              <ArticleCard article={article} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default News