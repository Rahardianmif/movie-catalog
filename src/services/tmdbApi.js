import axios from "axios"

const tmdbApi = axios.create({
  baseURL: import.meta.env.VITE_TMDB_BASE_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_TOKEN}`,
    accept: "application/json",
  },
})

const DEFAULT_LANGUAGE = "id-ID"
const DEFAULT_REGION = "ID"

const normalizePage = (page = 1) => {
  return Math.min(Math.max(Number(page) || 1, 1), 500)
}

export const getConfiguration = async () => {
  const response = await tmdbApi.get("/configuration")
  return response.data
}

export const getCountries = async () => {
  const response = await tmdbApi.get("/configuration/countries")
  return response.data
}

export const getLanguages = async () => {
  const response = await tmdbApi.get("/configuration/languages")
  return response.data
}

export const getMovieCertifications = async () => {
  const response = await tmdbApi.get("/certification/movie/list")
  return response.data
}

export const getMovieWatchProviders = async () => {
  const response = await tmdbApi.get("/watch/providers/movie", {
    params: {
      language: DEFAULT_LANGUAGE,
      watch_region: DEFAULT_REGION,
    },
  })

  return response.data
}

export const getMovieGenres = async () => {
  const response = await tmdbApi.get("/genre/movie/list", {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getPopularMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/popular", {
    params: {
      language: DEFAULT_LANGUAGE,
      region: DEFAULT_REGION,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getTopRatedMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/top_rated", {
    params: {
      language: DEFAULT_LANGUAGE,
      region: DEFAULT_REGION,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getNowPlayingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/now_playing", {
    params: {
      language: DEFAULT_LANGUAGE,
      region: DEFAULT_REGION,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getUpcomingMovies = async (page = 1) => {
  const response = await tmdbApi.get("/movie/upcoming", {
    params: {
      language: DEFAULT_LANGUAGE,
      region: DEFAULT_REGION,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getLatestMovie = async () => {
  const response = await tmdbApi.get("/movie/latest", {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getTrendingMoviesDay = async (page = 1) => {
  const response = await tmdbApi.get("/trending/movie/day", {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getTrendingMoviesWeek = async (page = 1) => {
  const response = await tmdbApi.get("/trending/movie/week", {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getTrendingAllDay = async (page = 1) => {
  const response = await tmdbApi.get("/trending/all/day", {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getTrendingAllWeek = async (page = 1) => {
  const response = await tmdbApi.get("/trending/all/week", {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const searchMovies = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/movie", {
    params: {
      query,
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
      include_adult: false,
      region: DEFAULT_REGION,
    },
  })

  return response.data
}

export const searchMulti = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/multi", {
    params: {
      query,
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
      include_adult: false,
    },
  })

  return response.data
}

export const searchPeople = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/person", {
    params: {
      query,
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
      include_adult: false,
    },
  })

  return response.data
}

export const searchCollections = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/collection", {
    params: {
      query,
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const searchCompanies = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/company", {
    params: {
      query,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const searchKeywords = async (query, page = 1) => {
  const response = await tmdbApi.get("/search/keyword", {
    params: {
      query,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const discoverMovies = async ({
  page = 1,
  genre,
  year,
  sortBy = "popularity.desc",
  voteAverageGte,
  voteCountGte,
  language = DEFAULT_LANGUAGE,
  region = DEFAULT_REGION,
  originalLanguage,
  watchProvider,
  watchRegion = DEFAULT_REGION,
  runtimeGte,
  runtimeLte,
  releaseDateGte,
  releaseDateLte,
  certificationCountry,
  certification,
  withPeople,
  withCompanies,
  withKeywords,
} = {}) => {
  const response = await tmdbApi.get("/discover/movie", {
    params: {
      language,
      region,
      page: normalizePage(page),
      sort_by: sortBy,
      include_adult: false,
      include_video: false,
      with_genres: genre || undefined,
      primary_release_year: year || undefined,
      "vote_average.gte": voteAverageGte || undefined,
      "vote_count.gte": voteCountGte || undefined,
      with_original_language: originalLanguage || undefined,
      with_watch_providers: watchProvider || undefined,
      watch_region: watchProvider ? watchRegion : undefined,
      "with_runtime.gte": runtimeGte || undefined,
      "with_runtime.lte": runtimeLte || undefined,
      "primary_release_date.gte": releaseDateGte || undefined,
      "primary_release_date.lte": releaseDateLte || undefined,
      certification_country: certificationCountry || undefined,
      certification: certification || undefined,
      with_people: withPeople || undefined,
      with_companies: withCompanies || undefined,
      with_keywords: withKeywords || undefined,
    },
  })

  return response.data
}

export const getMovieDetail = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}`, {
    params: {
      language: DEFAULT_LANGUAGE,
      append_to_response:
        "videos,credits,images,reviews,keywords,release_dates,watch/providers,external_ids,recommendations,similar,alternative_titles,translations,lists",
    },
  })

  return response.data
}

export const getMovieVideos = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/videos`, {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getMovieCredits = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/credits`, {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getMovieImages = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/images`, {
    params: {
      include_image_language: "id,en,null",
    },
  })

  return response.data
}

export const getMovieReviews = async (movieId, page = 1) => {
  const response = await tmdbApi.get(`/movie/${movieId}/reviews`, {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getMovieKeywords = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/keywords`)
  return response.data
}

export const getMovieReleaseDates = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/release_dates`)
  return response.data
}

export const getMovieWatchProvidersById = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/watch/providers`)
  return response.data
}

export const getMovieExternalIds = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/external_ids`)
  return response.data
}

export const getMovieRecommendations = async (movieId, page = 1) => {
  const response = await tmdbApi.get(`/movie/${movieId}/recommendations`, {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getMovieSimilar = async (movieId, page = 1) => {
  const response = await tmdbApi.get(`/movie/${movieId}/similar`, {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getMovieAlternativeTitles = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/alternative_titles`, {
    params: {
      country: DEFAULT_REGION,
    },
  })

  return response.data
}

export const getMovieTranslations = async (movieId) => {
  const response = await tmdbApi.get(`/movie/${movieId}/translations`)
  return response.data
}

export const getMovieLists = async (movieId, page = 1) => {
  const response = await tmdbApi.get(`/movie/${movieId}/lists`, {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getPopularPeople = async (page = 1) => {
  const response = await tmdbApi.get("/person/popular", {
    params: {
      language: DEFAULT_LANGUAGE,
      page: normalizePage(page),
    },
  })

  return response.data
}

export const getPersonDetail = async (personId) => {
  const response = await tmdbApi.get(`/person/${personId}`, {
    params: {
      language: DEFAULT_LANGUAGE,
      append_to_response:
        "movie_credits,combined_credits,images,external_ids,translations",
    },
  })

  return response.data
}

export const getPersonMovieCredits = async (personId) => {
  const response = await tmdbApi.get(`/person/${personId}/movie_credits`, {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getPersonImages = async (personId) => {
  const response = await tmdbApi.get(`/person/${personId}/images`)
  return response.data
}

export const getCollectionDetail = async (collectionId) => {
  const response = await tmdbApi.get(`/collection/${collectionId}`, {
    params: {
      language: DEFAULT_LANGUAGE,
    },
  })

  return response.data
}

export const getCompanyDetail = async (companyId) => {
  const response = await tmdbApi.get(`/company/${companyId}`)
  return response.data
}

export default tmdbApi
