import { envConfig } from '@/app/config';
import http from '@/lib/http';
import {
  IGenreList,
  IMovieDetails,
  IMovieListResponse,
  IPersonDetails,
  ISearchMoviesBody,
  ISearchMultiResponse,
} from '@/models/interfaces';

const movieApiRequest = {
  // Lấy danh sách phim phổ biến
  getPopularMovies: (page: number = 1, language: string = 'en-US') =>
    http.get<IMovieListResponse>(
      `/movie/popular?page=${page}&language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
        cache: 'force-cache'
      }
    ),

  // Lấy chi tiết phim
  getMovieDetails: (movieId: number, language: string = 'en-US') =>
    http.get<IMovieDetails>(
      `/movie/${movieId}?language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),

  // Tìm kiếm phim
  searchMovies: (body: ISearchMoviesBody) =>
    http.get<IMovieListResponse>(
      `/search/movie?query=${encodeURIComponent(body.query)}&page=${body.page || 1
      }&language=${body.language || 'en-US'}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),

  // Lấy danh sách phim đang chiếu
  getNowPlayingMovies: (page: number = 1, language: string = 'en-US') =>
    http.get<IMovieListResponse>(
      `/movie/now_playing?page=${page}&language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),

  // Lấy danh sách phim sắp chiếu
  getUpcomingMovies: (page: number = 1, language: string = 'en-US') =>
    http.get<IMovieListResponse>(
      `/movie/upcoming?page=${page}&language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),

  // Lấy danh sách thể loại phim
  getMovieGenres: (language: string = 'en-US') =>
    http.get<IGenreList>(
      `/genre/movie/list?language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
        cache: 'force-cache', // Cache danh sách thể loại vì ít thay đổi
      }
    ),

  // Lấy chi tiết diễn viên
  getPersonDetails: (personId: number, language: string = 'en-US') =>
    http.get<IPersonDetails>(
      `/person/${personId}?language=${language}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),

  // Tìm kiếm đa dạng (phim, TV, diễn viên)
  searchMulti: (body: ISearchMoviesBody) =>
    http.get<ISearchMultiResponse>(
      `/search/multi?query=${encodeURIComponent(body.query)}&page=${body.page || 1
      }&language=${body.language || 'en-US'}`,
      {
        baseUrl: envConfig.NEXT_PUBLIC_TMDB_API_ENDPOINT,
      }
    ),
};

export default movieApiRequest;