import { limitText } from "../../utils/movieUtils"

export default function ReviewList({ reviews = [] }) {
  if (!reviews.length) {
    return null
  }

  return (
    <section className="detail-block">
      <div className="section-head">
        <div>
          <h2>Reviews</h2>
          <p>Ulasan pengguna dari TMDB.</p>
        </div>
      </div>

      <div className="review-list">
        {reviews.slice(0, 4).map((review) => (
          <article className="review-card" key={review.id}>
            <div>
              <h3>{review.author}</h3>
              <span>{review.author_details?.rating ? `${review.author_details.rating}/10` : "No rating"}</span>
            </div>

            <p>{limitText(review.content, 520)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
