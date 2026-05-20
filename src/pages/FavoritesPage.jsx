import EmptyState from "../components/common/EmptyState"
import MovieGrid from "../components/movie/MovieGrid"

export default function FavoritesPage(props) {
  return (
    <main className="container page-space">
      <section className="page-heading">
        <span>Local Library</span>
        <h1>Favorite Movies</h1>
        <p>Film favorit tersimpan lokal di browser.</p>
      </section>

      {props.favorites.length ? (
        <MovieGrid movies={props.favorites} {...props} />
      ) : (
        <EmptyState title="Belum ada favorit" message="Tambahkan film ke favorit dari halaman movie." />
      )}
    </main>
  )
}
