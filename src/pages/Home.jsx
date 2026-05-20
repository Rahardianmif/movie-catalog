import { useEffect, useState } from "react"
import Loading from "../components/common/Loading"
import HeroSlider from "../components/movie/HeroSlider"
import MovieRail from "../components/movie/MovieRail"
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMoviesDay,
  getTrendingMoviesWeek,
  getUpcomingMovies,
} from "../services/tmdbApi"

export default function Home({
  favorites,
  watchlist,
  onToggleFavorite,
  onToggleWatchlist,
}) {
  const [data, setData] = useState({
    trendingWeek: [],
    trendingDay: [],
    popular: [],
    topRated: [],
    nowPlaying: [],
    upcoming: [],
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHome = async () => {
      try {
        setLoading(true)

        const [
          trendingWeek,
          trendingDay,
          popular,
          topRated,
          nowPlaying,
          upcoming,
        ] = await Promise.all([
          getTrendingMoviesWeek(),
          getTrendingMoviesDay(),
          getPopularMovies(),
          getTopRatedMovies(),
          getNowPlayingMovies(),
          getUpcomingMovies(),
        ])

        setData({
          trendingWeek: trendingWeek.results || [],
          trendingDay: trendingDay.results || [],
          popular: popular.results || [],
          topRated: topRated.results || [],
          nowPlaying: nowPlaying.results || [],
          upcoming: upcoming.results || [],
        })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchHome()
  }, [])

  if (loading) {
    return <Loading text="Menyiapkan katalog film..." />
  }

  const sharedProps = {
    favorites,
    watchlist,
    onToggleFavorite,
    onToggleWatchlist,
  }

  return (
    <>
      <HeroSlider movies={data.trendingWeek} {...sharedProps} />

      <main className="container">
        <MovieRail
          title="Most Viewed"
          subtitle="Film populer dengan gaya cinematic landing."
          movies={data.popular}
          {...sharedProps}
        />

        <MovieRail
          title="Trending Today"
          subtitle="Yang sedang naik hari ini."
          movies={data.trendingDay}
          {...sharedProps}
        />

        <MovieRail
          title="Top Rated"
          subtitle="Rating tertinggi dari komunitas TMDB."
          movies={data.topRated}
          {...sharedProps}
        />

        <MovieRail
          title="Now Playing"
          subtitle="Sedang tayang berdasarkan region."
          movies={data.nowPlaying}
          {...sharedProps}
        />

        <MovieRail
          title="Upcoming"
          subtitle="Film yang akan datang."
          movies={data.upcoming}
          {...sharedProps}
        />
      </main>
    </>
  )
}
