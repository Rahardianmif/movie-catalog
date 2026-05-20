import { Bookmark, ExternalLink, Heart, Play, Star } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import CastRail from "../components/movie/CastRail"
import Gallery from "../components/movie/Gallery"
import KeywordList from "../components/movie/KeywordList"
import MovieRail from "../components/movie/MovieRail"
import ProviderList from "../components/movie/ProviderList"
import ReviewList from "../components/movie/ReviewList"
import TrailerModal from "../components/movie/TrailerModal"
import { getMovieDetail } from "../services/tmdbApi"
import {
  formatDate,
  formatMoney,
  formatRuntime,
  getBackdropUrl,
  getMovieCertification,
  getPosterUrl,
  getTrailer,
} from "../utils/movieUtils"

export default function DetailPage({
  favorites,
  watchlist,
  onToggleFavorite,
  onToggleWatchlist,
}) {
  const { id } = useParams()

  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [activeTrailer, setActiveTrailer] = useState(null)

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        setLoading(true)

        const data = await getMovieDetail(id)
        setMovie(data)

        window.scrollTo({ top: 0, behavior: "smooth" })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovie()
  }, [id])

  if (loading) {
    return <Loading text="Memuat detail film..." />
  }

  if (!movie) {
    return (
      <main className="container page-space">
        <p>Film tidak ditemukan.</p>
      </main>
    )
  }

  const trailer = getTrailer(movie.videos?.results || [])
  const isFavorite = favorites.some((item) => item.id === movie.id)
  const isWatchlist = watchlist.some((item) => item.id === movie.id)
  const certification = getMovieCertification(movie.release_dates, "ID")
  const imdbId = movie.external_ids?.imdb_id

  return (
    <>
      <section
        className="movie-detail-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.96), rgba(0,0,0,.7), rgba(0,0,0,.95)), url(${getBackdropUrl(movie.backdrop_path)})`,
        }}
      >
        <div className="detail-hero-inner">
          <div className="detail-poster-wrap">
            <img src={getPosterUrl(movie.poster_path)} alt={movie.title} />
          </div>

          <div className="detail-copy">
            <span className="eyebrow">Movie Detail</span>
            <h1>{movie.title}</h1>

            {movie.tagline && <p className="tagline">"{movie.tagline}"</p>}

            <div className="detail-meta">
              <span>
                <Star size={16} fill="currentColor" />
                {movie.vote_average ? movie.vote_average.toFixed(1) : "-"}
              </span>
              <span>{formatDate(movie.release_date)}</span>
              <span>{formatRuntime(movie.runtime)}</span>
              <span>{certification}</span>
              <span>{movie.original_language?.toUpperCase()}</span>
            </div>

            <div className="genre-pills">
              {movie.genres?.map((genre) => (
                <Link to={`/discover?genre=${genre.id}`} key={genre.id}>
                  {genre.name}
                </Link>
              ))}
            </div>

            <p className="overview">{movie.overview || "Deskripsi belum tersedia."}</p>

            <div className="hero-actions">
              {trailer && (
                <button type="button" className="btn-blue" onClick={() => setActiveTrailer(trailer)}>
                  <Play size={18} />
                  Watch Trailer
                </button>
              )}

              <button
                type="button"
                className={`round-action ${isFavorite ? "active" : ""}`}
                onClick={() => onToggleFavorite(movie)}
              >
                <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
              </button>

              <button
                type="button"
                className={`round-action ${isWatchlist ? "active-blue" : ""}`}
                onClick={() => onToggleWatchlist(movie)}
              >
                <Bookmark size={18} fill={isWatchlist ? "currentColor" : "none"} />
              </button>

              {imdbId && (
                <a
                  className="round-action"
                  href={`https://www.imdb.com/title/${imdbId}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="container">
        <section className="stats-grid">
          <div>
            <span>Status</span>
            <strong>{movie.status || "-"}</strong>
          </div>
          <div>
            <span>Budget</span>
            <strong>{formatMoney(movie.budget)}</strong>
          </div>
          <div>
            <span>Revenue</span>
            <strong>{formatMoney(movie.revenue)}</strong>
          </div>
          <div>
            <span>Popularity</span>
            <strong>{movie.popularity?.toFixed(0) || "-"}</strong>
          </div>
        </section>

        {movie.belongs_to_collection && (
          <section className="collection-banner">
            <div>
              <span>Part of Collection</span>
              <h2>{movie.belongs_to_collection.name}</h2>
            </div>

            <Link to={`/collection/${movie.belongs_to_collection.id}`} className="btn-primary">
              View Collection
            </Link>
          </section>
        )}

        <ProviderList providers={movie["watch/providers"]} />
        <CastRail cast={movie.credits?.cast || []} title="Cast" />
        <CastRail cast={movie.credits?.crew?.slice(0, 18) || []} title="Crew" />
        <Gallery images={movie.images} />
        <KeywordList keywords={movie.keywords?.keywords || []} />
        <ReviewList reviews={movie.reviews?.results || []} />

        <MovieRail
          title="Recommendations"
          subtitle="Rekomendasi berdasarkan film ini."
          movies={movie.recommendations?.results || []}
          favorites={favorites}
          watchlist={watchlist}
          onToggleFavorite={onToggleFavorite}
          onToggleWatchlist={onToggleWatchlist}
        />

        <MovieRail
          title="Similar Movies"
          subtitle="Film dengan karakteristik yang mirip."
          movies={movie.similar?.results || []}
          favorites={favorites}
          watchlist={watchlist}
          onToggleFavorite={onToggleFavorite}
          onToggleWatchlist={onToggleWatchlist}
        />
      </main>

      <TrailerModal trailer={activeTrailer} onClose={() => setActiveTrailer(null)} />
    </>
  )
}
