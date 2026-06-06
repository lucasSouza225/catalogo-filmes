import axios from 'axios';

const API_URL = 'https://imdb.iamidiotareyoutoo.com';

class FreeMovieService {
  // Buscar filmes por termo
  async searchMovies(query, page = 1) {
    try {
      const response = await axios.get(`${API_URL}/search`, {
        params: { q: query }
      });
      
      if (response.data.ok && response.data.description) {
        return {
          results: response.data.description,
          totalResults: response.data.description.length
        };
      }
      return { results: [], totalResults: 0 };
    } catch (error) {
      console.error('Erro na busca:', error);
      return { results: [], totalResults: 0 };
    }
  }

  // Buscar filmes populares (usando termos genéricos)
  async getPopular() {
    // Buscar filmes populares por gêneros comuns
    const popularSearches = ['action', 'comedy', 'drama', 'thriller'];
    try {
      const allResults = [];
      for (const term of popularSearches) {
        const response = await axios.get(`${API_URL}/search`, {
          params: { q: term }
        });
        if (response.data.ok && response.data.description) {
          allResults.push(...response.data.description);
        }
      }
      
      // Remover duplicatas pelo ID
      const uniqueResults = Array.from(
        new Map(allResults.map(movie => [movie['#IMDB_ID'], movie])).values()
      );
      
      // Ordenar por rank (popularidade)
      const sorted = uniqueResults
        .filter(m => m['#RANK'])
        .sort((a, b) => (a['#RANK'] || 9999) - (b['#RANK'] || 9999))
        .slice(0, 20);
      
      return { results: sorted };
    } catch (error) {
      console.error('Erro ao carregar populares:', error);
      return { results: [] };
    }
  }

  // Buscar detalhes de um filme específico
  async getMovieDetails(imdbId) {
    try {
      const response = await axios.get(`${API_URL}/title/${imdbId}`);
      return response.data;
    } catch (error) {
      console.error('Erro ao buscar detalhes:', error);
      return null;
    }
  }

  getPosterUrl(poster) {
    return poster || 'https://via.placeholder.com/300x450?text=Sem+Poster';
  }
}

export default new FreeMovieService();