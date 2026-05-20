import { useEffect, useState } from "react"
import AppRoutes from "./routes/AppRoutes"

const FAVORITE_KEY = "cinevault_favorites"
const WATCHLIST_KEY = "cinevault_watchlist"

const readStorage = (key) => {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : []
  } catch {
    return []
  }
}

export default function App() {
  const [favorites, setFavorites] = useState(() => readStorage(FAVORITE_KEY))
  const [watchlist, setWatchlist] = useState(() => readStorage(WATCHLIST_KEY))

  useEffect(() => {
    localStorage.setItem(FAVORITE_KEY, JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify(watchlist))
  }, [watchlist])

  const toggleFavorite = (movie) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === movie.id)

      if (exists) {
        return prev.filter((item) => item.id !== movie.id)
      }

      return [...prev, movie]
    })
  }

  const toggleWatchlist = (movie) => {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === movie.id)

      if (exists) {
        return prev.filter((item) => item.id !== movie.id)
      }

      return [...prev, movie]
    })
  }

  return (
    <AppRoutes
      favorites={favorites}
      watchlist={watchlist}
      onToggleFavorite={toggleFavorite}
      onToggleWatchlist={toggleWatchlist}
    />
  )
}
