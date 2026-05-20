import { getLogoUrl, getProvidersByCountry } from "../../utils/movieUtils"

export default function ProviderList({ providers }) {
  const countryProviders = getProvidersByCountry(providers, "ID")

  if (!countryProviders) {
    return null
  }

  const groups = [
    { key: "flatrate", label: "Streaming" },
    { key: "rent", label: "Rent" },
    { key: "buy", label: "Buy" },
  ]

  return (
    <section className="detail-block">
      <div className="section-head">
        <div>
          <h2>Watch Providers</h2>
          <p>Ketersediaan platform berdasarkan region Indonesia.</p>
        </div>
      </div>

      <div className="provider-groups">
        {groups.map((group) => {
          const items = countryProviders[group.key] || []

          if (!items.length) {
            return null
          }

          return (
            <div className="provider-group" key={group.key}>
              <h3>{group.label}</h3>

              <div className="provider-list">
                {items.map((provider) => (
                  <div className="provider-chip" key={provider.provider_id}>
                    <img src={getLogoUrl(provider.logo_path)} alt={provider.provider_name} />
                    <span>{provider.provider_name}</span>
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
