import MovieCard from "./MovieCard"

export default function MovieRail({
  title,
  subtitle,
  movies = [],
  favorites = [],
  watchlist = [],
  onToggleFavorite,
  onToggleWatchlist,
}) {
  if (!movies.length) {
    return null
  }

  return (
    <section className="movie-rail-section">
      <div className="section-head">
        <div>
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
      </div>

      <div className="movie-rail">
        {movies.map((movie) => (
          <div className="rail-item" key={`${title}-${movie.id}`}>
            <MovieCard
              movie={movie}
              favorites={favorites}
              watchlist={watchlist}
              onToggleFavorite={onToggleFavorite}
              onToggleWatchlist={onToggleWatchlist}
              compact
            />
          </div>
        ))}
      </div>
    </section>
  )
}
