import { useState } from "react"
import EmptyState from "../components/common/EmptyState"
import Loading from "../components/common/Loading"
import Pagination from "../components/movie/Pagination"
import SearchPanel from "../components/search/SearchPanel"
import SearchResultCard from "../components/search/SearchResultCard"
import {
  searchCollections,
  searchCompanies,
  searchKeywords,
  searchMovies,
  searchMulti,
  searchPeople,
} from "../services/tmdbApi"

const searchers = {
  multi: searchMulti,
  movie: searchMovies,
  person: searchPeople,
  collection: searchCollections,
  company: searchCompanies,
  keyword: searchKeywords,
}

export default function SearchPage() {
  const [query, setQuery] = useState("")
  const [type, setType] = useState("multi")
  const [results, setResults] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)

  const runSearch = async (targetPage = 1) => {
    if (!query.trim()) {
      return
    }

    try {
      setLoading(true)
      setHasSearched(true)

      const data = await searchers[type](query, targetPage)

      setResults(data.results || [])
      setPage(targetPage)
      setTotalPages(Math.min(data.total_pages || 1, 500))
    } catch (error) {
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    runSearch(1)
  }

  return (
    <main className="container page-space">
      <section className="page-heading">
        <span>Search Engine</span>
        <h1>Find Everything</h1>
        <p>Cari movie, aktor, koleksi, perusahaan produksi, dan keyword.</p>
      </section>

      <SearchPanel
        query={query}
        setQuery={setQuery}
        type={type}
        setType={setType}
        onSubmit={handleSubmit}
      />

      {loading && <Loading text="Mencari data..." />}

      {!loading && hasSearched && !results.length && (
        <EmptyState title="Tidak ada hasil" message="Coba kata kunci lain." />
      )}

      {!loading && results.length > 0 && (
        <>
          <div className="search-results">
            {results.map((item) => (
              <SearchResultCard key={`${type}-${item.id}-${item.media_type}`} item={item} type={type} />
            ))}
          </div>

          <Pagination page={page} totalPages={totalPages} onChangePage={runSearch} />
        </>
      )}
    </main>
  )
}
