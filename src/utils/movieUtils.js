export const getPosterUrl = (posterPath, size = "normal") => {
  if (!posterPath) {
    return "https://placehold.co/500x750/111111/f5c400?text=No+Poster"
  }

  const base =
    size === "small"
      ? import.meta.env.VITE_TMDB_IMAGE_SMALL_URL
      : import.meta.env.VITE_TMDB_IMAGE_URL

  return `${base}${posterPath}`
}

export const getBackdropUrl = (backdropPath) => {
  if (!backdropPath) {
    return ""
  }

  return `${import.meta.env.VITE_TMDB_BACKDROP_URL}${backdropPath}`
}

export const getLogoUrl = (logoPath) => {
  if (!logoPath) {
    return ""
  }

  return `${import.meta.env.VITE_TMDB_LOGO_URL}${logoPath}`
}

export const formatDate = (dateString) => {
  if (!dateString) {
    return "Tanggal tidak tersedia"
  }

  return new Date(dateString).toLocaleDateString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  })
}

export const getYear = (dateString) => {
  if (!dateString) {
    return "-"
  }

  return new Date(dateString).getFullYear()
}

export const formatRuntime = (minutes) => {
  if (!minutes) {
    return "-"
  }

  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60

  return `${hours}j ${mins}m`
}

export const formatMoney = (amount) => {
  if (!amount) {
    return "-"
  }

  return `$${Number(amount).toLocaleString("en-US")}`
}

export const getTrailer = (videos = []) => {
  const trailers = videos.filter(
    (video) => video.site === "YouTube" && video.type === "Trailer"
  )

  return trailers[0] || videos.find((video) => video.site === "YouTube")
}

export const getTitle = (item) => {
  return item?.title || item?.name || item?.original_title || item?.original_name || "-"
}

export const getReleaseDate = (item) => {
  return item?.release_date || item?.first_air_date || ""
}

export const getMediaPath = (item) => {
  return item?.poster_path || item?.profile_path
}

export const getMovieCertification = (releaseDates, countryCode = "ID") => {
  const country = releaseDates?.results?.find((item) => item.iso_3166_1 === countryCode)
  const release = country?.release_dates?.find((item) => item.certification)

  return release?.certification || "-"
}

export const getProvidersByCountry = (watchProviders, countryCode = "ID") => {
  return watchProviders?.results?.[countryCode] || null
}

export const limitText = (text = "", maxLength = 180) => {
  if (!text) {
    return "Deskripsi belum tersedia."
  }

  if (text.length <= maxLength) {
    return text
  }

  return `${text.slice(0, maxLength)}...`
}
