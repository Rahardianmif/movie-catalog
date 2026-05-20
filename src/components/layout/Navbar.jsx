import { Film, Heart, Search, Bookmark, Menu, X } from "lucide-react"
import { useState } from "react"
import { NavLink } from "react-router-dom"

export default function Navbar({ favoriteCount = 0, watchlistCount = 0 }) {
  const [open, setOpen] = useState(false)

  const closeMenu = () => setOpen(false)

  return (
    <header className="navbar">
      <NavLink to="/" className="brand" onClick={closeMenu}>
        <span className="brand-icon">
          <Film size={20} />
        </span>
        <span>RahaFilm</span>
      </NavLink>

      <button className="mobile-menu-btn" type="button" onClick={() => setOpen((value) => !value)}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>

      <nav className={`nav-menu ${open ? "open" : ""}`}>
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/movies/popular" onClick={closeMenu}>Movie</NavLink>
        <NavLink to="/movies/trending-week" onClick={closeMenu}>Trending</NavLink>
        <NavLink to="/movies/top-rated" onClick={closeMenu}>Top Rated</NavLink>
        <NavLink to="/movies/now-playing" onClick={closeMenu}>Now Playing</NavLink>
        <NavLink to="/discover" onClick={closeMenu}>Discover</NavLink>
      </nav>

      <div className="nav-actions">
        <NavLink to="/search" className="icon-link" onClick={closeMenu} aria-label="Search">
          <Search size={19} />
        </NavLink>

        <NavLink to="/favorites" className="icon-link with-count" onClick={closeMenu} aria-label="Favorites">
          <Heart size={19} />
          {favoriteCount > 0 && <span>{favoriteCount}</span>}
        </NavLink>

        <NavLink to="/watchlist" className="icon-link with-count" onClick={closeMenu} aria-label="Watchlist">
          <Bookmark size={19} />
          {watchlistCount > 0 && <span>{watchlistCount}</span>}
        </NavLink>
      </div>
    </header>
  )
}
