export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <h2>CineVault</h2>
        <p>Movie catalog cinematic berbasis React dan TMDB API.</p>
      </div>

      <div className="footer-grid">
        <div>
          <h4>Movie</h4>
          <p>Popular</p>
          <p>Top Rated</p>
          <p>Now Playing</p>
        </div>

        <div>
          <h4>Explore</h4>
          <p>Discover</p>
          <p>Search</p>
          <p>People</p>
        </div>

        <div>
          <h4>Support</h4>
          <p>TMDB API</p>
          <p>Local Favorite</p>
          <p>Watchlist</p>
        </div>
      </div>
    </footer>
  )
}
