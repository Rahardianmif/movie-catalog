import { Bookmark, Heart, Info, Play, Star } from "lucide-react"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import {
  getBackdropUrl,
  getPosterUrl,
  getTitle,
  limitText,
  getYear,
} from "../../utils/movieUtils"

export default function HeroSlider({
  movies = [],
  favorites = [],
  watchlist = [],
  onToggleFavorite,
  onToggleWatchlist,
}) {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!movies.length) {
      return
    }

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % Math.min(movies.length, 6))
    }, 6000)

    return () => clearInterval(timer)
  }, [movies.length])

  if (!movies.length) {
    return null
  }

  const activeMovie = movies[activeIndex]
  const title = getTitle(activeMovie)
  const isFavorite = favorites.some((item) => item.id === activeMovie.id)
  const isWatchlist = watchlist.some((item) => item.id === activeMovie.id)

  return (
    <section
      className="cinema-hero"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.95), rgba(0,0,0,.62), rgba(0,0,0,.9)), url(${getBackdropUrl(activeMovie.backdrop_path)})`,
      }}
    >
      <div className="hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">Featured Movie</span>

          <h1>{title}</h1>

          <div className="hero-meta">
            <span>
              <Star size={15} fill="currentColor" />
              {activeMovie.vote_average ? activeMovie.vote_average.toFixed(1) : "-"}
            </span>
            <span>{getYear(activeMovie.release_date)}</span>
            <span>TMDB #{activeMovie.id}</span>
          </div>

          <p>{limitText(activeMovie.overview, 230)}</p>

          <div className="hero-actions">
            <Link to={`/movie/${activeMovie.id}`} className="btn-primary">
              <Info size={18} />
              Detail
            </Link>

            <Link to={`/movie/${activeMovie.id}`} className="btn-blue">
              <Play size={18} />
              Trailer
            </Link>

            <button
              type="button"
              className={`round-action ${isFavorite ? "active" : ""}`}
              onClick={() => onToggleFavorite(activeMovie)}
              title="Favorite"
            >
              <Heart size={18} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            <button
              type="button"
              className={`round-action ${isWatchlist ? "active-blue" : ""}`}
              onClick={() => onToggleWatchlist(activeMovie)}
              title="Watchlist"
            >
              <Bookmark size={18} fill={isWatchlist ? "currentColor" : "none"} />
            </button>
          </div>
        </div>

        <div className="hero-poster-stage">
          <img src={getPosterUrl(activeMovie.poster_path)} alt={title} />
        </div>
      </div>

      <div className="hero-thumbs">
        {movies.slice(0, 6).map((movie, index) => (
          <button
            type="button"
            key={movie.id}
            className={`hero-thumb ${activeIndex === index ? "active" : ""}`}
            onClick={() => setActiveIndex(index)}
          >
            <img src={getPosterUrl(movie.poster_path, "small")} alt={getTitle(movie)} />
            <span>{getTitle(movie)}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
