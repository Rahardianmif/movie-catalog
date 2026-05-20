import { Bookmark, Heart, Star } from "lucide-react"
import { Link } from "react-router-dom"
import { formatDate, getPosterUrl, getTitle, getReleaseDate } from "../../utils/movieUtils"

export default function MovieCard({
  movie,
  favorites = [],
  watchlist = [],
  onToggleFavorite,
  onToggleWatchlist,
  compact = false,
}) {
  const isFavorite = favorites.some((item) => item.id === movie.id)
  const isWatchlist = watchlist.some((item) => item.id === movie.id)
  const title = getTitle(movie)

  return (
    <article className={`movie-card ${compact ? "compact" : ""}`}>
      <Link to={`/movie/${movie.id}`} className="poster-wrapper">
        <img src={getPosterUrl(movie.poster_path)} alt={title} />

        <div className="rating-badge">
          <Star size={13} fill="currentColor" />
          <span>{movie.vote_average ? movie.vote_average.toFixed(1) : "-"}</span>
        </div>
      </Link>

      <div className="movie-card-body">
        <Link to={`/movie/${movie.id}`}>
          <h3>{title}</h3>
        </Link>

        <p>{formatDate(getReleaseDate(movie))}</p>

        <div className="card-actions">
          <button
            type="button"
            className={`mini-action ${isFavorite ? "active" : ""}`}
            onClick={() => onToggleFavorite(movie)}
            title="Favorite"
          >
            <Heart size={16} fill={isFavorite ? "currentColor" : "none"} />
          </button>

          <button
            type="button"
            className={`mini-action ${isWatchlist ? "active-blue" : ""}`}
            onClick={() => onToggleWatchlist(movie)}
            title="Watchlist"
          >
            <Bookmark size={16} fill={isWatchlist ? "currentColor" : "none"} />
          </button>
        </div>
      </div>
    </article>
  )
}
