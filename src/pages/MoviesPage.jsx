import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import MovieGrid from "../components/movie/MovieGrid"
import Pagination from "../components/movie/Pagination"
import {
  getNowPlayingMovies,
  getPopularMovies,
  getTopRatedMovies,
  getTrendingMoviesDay,
  getTrendingMoviesWeek,
  getUpcomingMovies,
} from "../services/tmdbApi"

const configs = {
  popular: {
    title: "Popular Movies",
    subtitle: "Film populer dari TMDB.",
    fetcher: getPopularMovies,
  },
  "trending-day": {
    title: "Trending Today",
    subtitle: "Film trending hari ini.",
    fetcher: getTrendingMoviesDay,
  },
  "trending-week": {
    title: "Trending Week",
    subtitle: "Film trending minggu ini.",
    fetcher: getTrendingMoviesWeek,
  },
  "top-rated": {
    title: "Top Rated",
    subtitle: "Film dengan rating tertinggi.",
    fetcher: getTopRatedMovies,
  },
  "now-playing": {
    title: "Now Playing",
    subtitle: "Film yang sedang tayang.",
    fetcher: getNowPlayingMovies,
  },
  upcoming: {
    title: "Upcoming",
    subtitle: "Film yang akan datang.",
    fetcher: getUpcomingMovies,
  },
}

export default function MoviesPage(props) {
  const { category } = useParams()
  const config = configs[category] || configs.popular

  const [movies, setMovies] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setPage(1)
  }, [category])

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)

        const data = await config.fetcher(page)

        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [category, page])

  return (
    <main className="container page-space">
      <section className="page-heading">
        <span>Movie Catalog</span>
        <h1>{config.title}</h1>
        <p>{config.subtitle}</p>
      </section>

      {loading ? (
        <Loading />
      ) : (
        <>
          <MovieGrid movies={movies} {...props} />
          <Pagination page={page} totalPages={totalPages} onChangePage={setPage} />
        </>
      )}
    </main>
  )
}
