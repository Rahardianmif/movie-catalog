import { Link } from "react-router-dom"
import { getPosterUrl } from "../../utils/movieUtils"

export default function CastRail({ cast = [], title = "Cast" }) {
  if (!cast.length) {
    return null
  }

  return (
    <section className="detail-block">
      <div className="section-head">
        <div>
          <h2>{title}</h2>
          <p>Pemeran dan kru utama.</p>
        </div>
      </div>

      <div className="cast-rail">
        {cast.slice(0, 18).map((person) => (
          <Link to={`/person/${person.id}`} className="cast-card" key={`${person.credit_id}-${person.id}`}>
            <img src={getPosterUrl(person.profile_path)} alt={person.name} />
            <div>
              <h3>{person.name}</h3>
              <p>{person.character || person.job || "Crew"}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
