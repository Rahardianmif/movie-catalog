export default function Pagination({ page, totalPages, onChangePage }) {
  return (
    <div className="pagination">
      <button type="button" disabled={page <= 1} onClick={() => onChangePage(page - 1)}>
        Sebelumnya
      </button>

      <span>
        Page {page} / {totalPages}
      </span>

      <button type="button" disabled={page >= totalPages} onClick={() => onChangePage(page + 1)}>
        Berikutnya
      </button>
    </div>
  )
}
