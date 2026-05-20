import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "../components/layout/Navbar"
import Footer from "../components/layout/Footer"
import Home from "../pages/Home"
import MoviesPage from "../pages/MoviesPage"
import DiscoverPage from "../pages/DiscoverPage"
import SearchPage from "../pages/SearchPage"
import DetailPage from "../pages/DetailPage"
import PersonPage from "../pages/PersonPage"
import CollectionPage from "../pages/CollectionPage"
import CompanyPage from "../pages/CompanyPage"
import FavoritesPage from "../pages/FavoritesPage"
import WatchlistPage from "../pages/WatchlistPage"
import NotFoundPage from "../pages/NotFoundPage"

export default function AppRoutes({
  favorites,
  watchlist,
  onToggleFavorite,
  onToggleWatchlist,
}) {
  const sharedProps = {
    favorites,
    watchlist,
    onToggleFavorite,
    onToggleWatchlist,
  }

  return (
    <BrowserRouter>
      <Navbar favoriteCount={favorites.length} watchlistCount={watchlist.length} />

      <Routes>
        <Route path="/" element={<Home {...sharedProps} />} />
        <Route path="/movies/:category" element={<MoviesPage {...sharedProps} />} />
        <Route path="/discover" element={<DiscoverPage {...sharedProps} />} />
        <Route path="/search" element={<SearchPage {...sharedProps} />} />
        <Route path="/movie/:id" element={<DetailPage {...sharedProps} />} />
        <Route path="/person/:id" element={<PersonPage {...sharedProps} />} />
        <Route path="/collection/:id" element={<CollectionPage {...sharedProps} />} />
        <Route path="/company/:id" element={<CompanyPage {...sharedProps} />} />
        <Route path="/favorites" element={<FavoritesPage {...sharedProps} />} />
        <Route path="/watchlist" element={<WatchlistPage {...sharedProps} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}
