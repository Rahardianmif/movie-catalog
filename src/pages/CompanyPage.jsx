import { Building2, ExternalLink } from "lucide-react"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import Loading from "../components/common/Loading"
import { getCompanyDetail } from "../services/tmdbApi"
import { getLogoUrl } from "../utils/movieUtils"

export default function CompanyPage() {
  const { id } = useParams()

  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        setLoading(true)

        const data = await getCompanyDetail(id)
        setCompany(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }

    fetchCompany()
  }, [id])

  if (loading) {
    return <Loading text="Memuat perusahaan..." />
  }

  if (!company) {
    return (
      <main className="container page-space">
        <p>Company tidak ditemukan.</p>
      </main>
    )
  }

  return (
    <main className="container page-space">
      <section className="company-card">
        {company.logo_path ? (
          <img src={getLogoUrl(company.logo_path)} alt={company.name} />
        ) : (
          <Building2 size={72} />
        )}

        <div>
          <span className="eyebrow">Production Company</span>
          <h1>{company.name}</h1>
          <p>{company.headquarters || "Headquarters tidak tersedia."}</p>
          <p>{company.origin_country || "-"}</p>

          <div className="hero-actions">
            {company.homepage && (
              <a className="btn-primary" href={company.homepage} target="_blank" rel="noreferrer">
                <ExternalLink size={18} />
                Website
              </a>
            )}

            <Link className="btn-blue" to={`/discover?company=${company.id}`}>
              Discover Movies
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
