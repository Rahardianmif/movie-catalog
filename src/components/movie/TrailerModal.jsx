import { X } from "lucide-react"

export default function TrailerModal({ trailer, onClose }) {
  if (!trailer) {
    return null
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="trailer-modal" onClick={(event) => event.stopPropagation()}>
        <button className="close-modal" type="button" onClick={onClose}>
          <X size={22} />
        </button>

        <iframe
          src={`https://www.youtube.com/embed/${trailer.key}`}
          title={trailer.name}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  )
}
