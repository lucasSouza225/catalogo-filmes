import api from './api';

class MovieService {
  async getPopular(page = 1) {
    try {
      const response = await api.get('/movie/popular', { params: { page } });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao carregar filmes populares');
    }
  }

  async searchMovies(query, page = 1) {
    if (!query.trim()) return null;
    try {
      const response = await api.get('/search/movie', { 
        params: { query: query.trim(), page } 
      });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao buscar filmes');
    }
  }

  async getMovieDetails(id) {
    try {
      const response = await api.get(`/movie/${id}`);
      return response.data;
    } catch (error) {
      throw new Error('Erro ao carregar detalhes do filme');
    }
  }

  async getMovieVideos(id) {
    try {
      const response = await api.get(`/movie/${id}/videos`);
      return response.data.results;
    } catch (error) {
      throw new Error('Erro ao carregar vídeos');
    }
  }

  async getMovieReviews(id, page = 1) {
    try {
      const response = await api.get(`/movie/${id}/reviews`, { params: { page } });
      return response.data;
    } catch (error) {
      throw new Error('Erro ao carregar avaliações');
    }
  }

  async getSimilarMovies(id) {
    try {
      const response = await api.get(`/movie/${id}/similar`);
      return response.data.results;
    } catch (error) {
      throw new Error('Erro ao carregar filmes similares');
    }
  }

  getImageUrl(path, size = 'w500') {
    if (!path) return '/placeholder-image.jpg';
    return `${config.api.imageUrl}/${size}${path}`;
  }
}

export default new MovieService();