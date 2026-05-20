import { Link } from "react-router-dom"

export default function NotFoundPage() {
  return (
    <main className="container page-space">
      <section className="empty-state">
        <h1>404</h1>
        <p>Halaman tidak ditemukan.</p>
        <Link to="/" className="btn-primary">
          Kembali ke Home
        </Link>
      </section>
    </main>
  )
}
