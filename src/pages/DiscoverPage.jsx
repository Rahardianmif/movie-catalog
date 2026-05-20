import { useEffect, useMemo, useState } from "react"
import { useSearchParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import MovieGrid from "../components/movie/MovieGrid"
import Pagination from "../components/movie/Pagination"
import {
  discoverMovies,
  getLanguages,
  getMovieGenres,
  getMovieWatchProviders,
} from "../services/tmdbApi"

const sortOptions = [
  { value: "popularity.desc", label: "Popularity Desc" },
  { value: "popularity.asc", label: "Popularity Asc" },
  { value: "vote_average.desc", label: "Rating Desc" },
  { value: "vote_average.asc", label: "Rating Asc" },
  { value: "primary_release_date.desc", label: "Release Newest" },
  { value: "primary_release_date.asc", label: "Release Oldest" },
  { value: "revenue.desc", label: "Revenue Desc" },
]

export default function DiscoverPage(props) {
  const [searchParams] = useSearchParams()

  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [languages, setLanguages] = useState([])
  const [providers, setProviders] = useState([])
  const [loading, setLoading] = useState(true)

  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  const [filters, setFilters] = useState({
    genre: "",
    year: "",
    sortBy: "popularity.desc",
    voteAverageGte: "",
    originalLanguage: "",
    watchProvider: "",
    withKeywords: searchParams.get("keyword") || "",
  })

  const apiFilters = useMemo(() => ({ ...filters, page }), [filters, page])

  useEffect(() => {
    const fetchOptions = async () => {
      try {
        const [genreData, languageData, providerData] = await Promise.all([
          getMovieGenres(),
          getLanguages(),
          getMovieWatchProviders(),
        ])

        setGenres(genreData.genres || [])
        setLanguages(languageData || [])
        setProviders(providerData.results || [])
      } catch (error) {
        console.error(error)
      }
    }

    fetchOptions()
  }, [])

  useEffect(() => {
    const fetchDiscover = async () => {
      try {
        setLoading(true)

        const data = await discoverMovies(apiFilters)

        setMovies(data.results || [])
        setTotalPages(Math.min(data.total_pages || 1, 500))
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchDiscover()
  }, [apiFilters])

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }))
    setPage(1)
  }

  return (
    <main className="container page-space">
      <section className="page-heading">
        <span>Advanced Discover</span>
        <h1>Discover Cinema</h1>
        <p>Filter film berdasarkan genre, tahun, rating, bahasa, provider, dan keyword.</p>
      </section>

      <div className="discover-panel">
        <select value={filters.genre} onChange={(event) => updateFilter("genre", event.target.value)}>
          <option value="">Semua Genre</option>
          {genres.map((genre) => (
            <option key={genre.id} value={genre.id}>
              {genre.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Tahun"
          value={filters.year}
          onChange={(event) => updateFilter("year", event.target.value)}
        />

        <select value={filters.sortBy} onChange={(event) => updateFilter("sortBy", event.target.value)}>
          {sortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Min Rating"
          min="0"
          max="10"
          value={filters.voteAverageGte}
          onChange={(event) => updateFilter("voteAverageGte", event.target.value)}
        />

        <select
          value={filters.originalLanguage}
          onChange={(event) => updateFilter("originalLanguage", event.target.value)}
        >
          <option value="">Semua Bahasa</option>
          {languages.slice(0, 120).map((language) => (
            <option key={language.iso_639_1} value={language.iso_639_1}>
              {language.english_name}
            </option>
          ))}
        </select>

        <select
          value={filters.watchProvider}
          onChange={(event) => updateFilter("watchProvider", event.target.value)}
        >
          <option value="">Semua Provider</option>
          {providers.slice(0, 80).map((provider) => (
            <option key={provider.provider_id} value={provider.provider_id}>
              {provider.provider_name}
            </option>
          ))}
        </select>
      </div>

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
