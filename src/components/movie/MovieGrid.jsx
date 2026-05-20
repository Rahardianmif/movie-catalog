import EmptyState from "../common/EmptyState"
import MovieCard from "./MovieCard"

export default function MovieGrid({
  movies = [],
  favorites = [],
  watchlist = [],
  onToggleFavorite,
  onToggleWatchlist,
  compact = false,
}) {
  if (!movies.length) {
    return <EmptyState title="Film tidak ditemukan" />
  }

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={`${movie.id}-${movie.title}`}
          movie={movie}
          favorites={favorites}
          watchlist={watchlist}
          onToggleFavorite={onToggleFavorite}
          onToggleWatchlist={onToggleWatchlist}
          compact={compact}
        />
      ))}
    </div>
  )
}
