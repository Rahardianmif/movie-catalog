import EmptyState from "../components/common/EmptyState"
import MovieGrid from "../components/movie/MovieGrid"

export default function WatchlistPage(props) {
  return (
    <main className="container page-space">
      <section className="page-heading">
        <span>Local Library</span>
        <h1>Watchlist</h1>
        <p>Daftar film yang ingin Anda tonton.</p>
      </section>

      {props.watchlist.length ? (
        <MovieGrid movies={props.watchlist} {...props} />
      ) : (
        <EmptyState title="Watchlist kosong" message="Tambahkan film ke watchlist dari halaman movie." />
      )}
    </main>
  )
}
