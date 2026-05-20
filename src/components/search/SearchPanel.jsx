import { Search } from "lucide-react"

export default function SearchPanel({ query, setQuery, type, setType, onSubmit }) {
  return (
    <form className="search-panel" onSubmit={onSubmit}>
      <div className="search-input-wrap">
        <Search size={24} />
        <input
          type="text"
          placeholder="Cari film, aktor, koleksi, perusahaan..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="search-controls">
        <select value={type} onChange={(event) => setType(event.target.value)}>
          <option value="multi">Multi Search</option>
          <option value="movie">Movie</option>
          <option value="person">Person</option>
          <option value="collection">Collection</option>
          <option value="company">Company</option>
          <option value="keyword">Keyword</option>
        </select>

        <button type="submit">Search</button>
      </div>
    </form>
  )
}
