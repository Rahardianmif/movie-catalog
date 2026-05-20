export default function EmptyState({ title = "Data tidak ditemukan", message = "Coba ubah kata kunci atau filter." }) {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  )
}
