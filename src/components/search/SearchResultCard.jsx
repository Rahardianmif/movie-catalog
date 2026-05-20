import { Building2, Film, Layers, Search, User } from "lucide-react"
import { Link } from "react-router-dom"
import { getPosterUrl, getTitle, limitText } from "../../utils/movieUtils"

const getIcon = (type) => {
  if (type === "person") return <User size={18} />
  if (type === "collection") return <Layers size={18} />
  if (type === "company") return <Building2 size={18} />
  if (type === "keyword") return <Search size={18} />
  return <Film size={18} />
}

const getTarget = (item, type) => {
  const mediaType = item.media_type || type

  if (mediaType === "person") return `/person/${item.id}`
  if (mediaType === "collection") return `/collection/${item.id}`
  if (mediaType === "company") return `/company/${item.id}`
  if (mediaType === "keyword") return `/discover?keyword=${item.id}`
  return `/movie/${item.id}`
}

export default function SearchResultCard({ item, type = "movie" }) {
  const mediaType = item.media_type || type
  const title = getTitle(item)

  return (
    <Link to={getTarget(item, mediaType)} className="search-result-card">
      <img
        src={getPosterUrl(item.poster_path || item.profile_path || item.backdrop_path)}
        alt={title}
      />

      <div>
        <span className="result-type">
          {getIcon(mediaType)}
          {mediaType}
        </span>

        <h3>{title}</h3>
        <p>{limitText(item.overview || item.known_for_department || item.origin_country?.join(", "), 180)}</p>
      </div>
    </Link>
  )
}
