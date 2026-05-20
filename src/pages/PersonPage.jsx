import { ExternalLink } from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import MovieRail from "../components/movie/MovieRail"
import { getPersonDetail } from "../services/tmdbApi"
import { formatDate, getPosterUrl } from "../utils/movieUtils"

export default function PersonPage(props) {
  const { id } = useParams()

  const [person, setPerson] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPerson = async () => {
      try {
        setLoading(true)

        const data = await getPersonDetail(id)
        setPerson(data)

        window.scrollTo({ top: 0, behavior: "smooth" })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchPerson()
  }, [id])

  const knownMovies = useMemo(() => {
    const cast = person?.movie_credits?.cast || []
    const crew = person?.movie_credits?.crew || []
    const combined = [...cast, ...crew]
    const unique = new Map()

    combined.forEach((movie) => {
      if (movie.poster_path && !unique.has(movie.id)) {
        unique.set(movie.id, movie)
      }
    })

    return Array.from(unique.values()).sort((a, b) => (b.popularity || 0) - (a.popularity || 0))
  }, [person])

  if (loading) {
    return <Loading text="Memuat profil aktor..." />
  }

  if (!person) {
    return (
      <main className="container page-space">
        <p>Person tidak ditemukan.</p>
      </main>
    )
  }

  return (
    <main className="container page-space">
      <section className="person-hero">
        <img src={getPosterUrl(person.profile_path)} alt={person.name} />

        <div>
          <span className="eyebrow">Person Profile</span>
          <h1>{person.name}</h1>

          <div className="detail-meta">
            <span>{person.known_for_department}</span>
            <span>{formatDate(person.birthday)}</span>
            {person.place_of_birth && <span>{person.place_of_birth}</span>}
          </div>

          <p>{person.biography || "Biografi belum tersedia."}</p>

          {person.external_ids?.imdb_id && (
            <a
              href={`https://www.imdb.com/name/${person.external_ids.imdb_id}`}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <ExternalLink size={18} />
              IMDb
            </a>
          )}
        </div>
      </section>

      <MovieRail
        title="Movie Credits"
        subtitle="Filmografi berdasarkan data TMDB."
        movies={knownMovies}
        {...props}
      />
    </main>
  )
}
