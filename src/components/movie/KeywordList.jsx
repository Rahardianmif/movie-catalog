export default function KeywordList({ keywords = [] }) {
  if (!keywords.length) {
    return null
  }

  return (
    <section className="detail-block">
      <div className="section-head">
        <div>
          <h2>Keywords</h2>
          <p>Label tematik film.</p>
        </div>
      </div>

      <div className="keyword-list">
        {keywords.slice(0, 30).map((keyword) => (
          <span key={keyword.id}>{keyword.name}</span>
        ))}
      </div>
    </section>
  )
}
