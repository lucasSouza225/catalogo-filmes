const config = {
  api: {
    key: import.meta.env.VITE_TMDB_API_KEY,
    baseUrl: import.meta.env.VITE_TMDB_BASE_URL,
    imageUrl: import.meta.env.VITE_TMDB_IMAGE_URL,
  },
  pagination: {
    defaultPage: 1,
    itemsPerPage: 20,
  },
  debounce: {
    searchDelay: 500,
  },
};

export default config;