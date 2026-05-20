import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import MovieGrid from "../components/movie/MovieGrid"
import { getCollectionDetail } from "../services/tmdbApi"
import { getBackdropUrl, getPosterUrl } from "../utils/movieUtils"

export default function CollectionPage(props) {
  const { id } = useParams()

  const [collection, setCollection] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCollection = async () => {
      try {
        setLoading(true)

        const data = await getCollectionDetail(id)
        setCollection(data)

        window.scrollTo({ top: 0, behavior: "smooth" })
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCollection()
  }, [id])

  if (loading) {
    return <Loading text="Memuat koleksi film..." />
  }

  if (!collection) {
    return (
      <main className="container page-space">
        <p>Koleksi tidak ditemukan.</p>
      </main>
    )
  }

  return (
    <>
      <section
        className="collection-hero"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(0,0,0,.96), rgba(0,0,0,.72)), url(${getBackdropUrl(collection.backdrop_path)})`,
        }}
      >
        <div className="collection-inner">
          <img src={getPosterUrl(collection.poster_path)} alt={collection.name} />

          <div>
            <span className="eyebrow">Collection</span>
            <h1>{collection.name}</h1>
            <p>{collection.overview || "Deskripsi koleksi belum tersedia."}</p>
          </div>
        </div>
      </section>

      <main className="container">
        <MovieGrid movies={collection.parts || []} {...props} />
      </main>
    </>
  )
}
