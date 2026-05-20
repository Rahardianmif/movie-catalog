import { getBackdropUrl, getPosterUrl } from "../../utils/movieUtils"

export default function Gallery({ images }) {
  const backdrops = images?.backdrops?.slice(0, 8) || []
  const posters = images?.posters?.slice(0, 8) || []

  if (!backdrops.length && !posters.length) {
    return null
  }

  return (
    <section className="detail-block">
      <div className="section-head">
        <div>
          <h2>Gallery</h2>
          <p>Poster dan backdrop resmi dari TMDB.</p>
        </div>
      </div>

      <div className="gallery-grid">
        {backdrops.map((image) => (
          <img key={image.file_path} src={getBackdropUrl(image.file_path)} alt="Backdrop" />
        ))}

        {posters.map((image) => (
          <img key={image.file_path} src={getPosterUrl(image.file_path)} alt="Poster" />
        ))}
      </div>
    </section>
  )
}
