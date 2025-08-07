export interface IMovie {
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  id: number;
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  release_date: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

// Interface cho phản hồi của /movie/popular, /movie/now_playing, /movie/upcoming, /search/movie
export interface IMovieListResponse {
  page: number;
  results: IMovie[];
  total_pages: number;
  total_results: number;
}

export interface IBelongsToCollection {
  id: number;
  name: string;
  poster_path: string;
  backdrop_path: string;
}

export interface IGenre {
  id: number;
  name: string;
}

export interface IProductionCompany {
  id: number;
  logo_path: string;
  name: string;
  origin_country: string;
}

export interface IProductionCountry {
  iso_3166_1: string;
  name: string;
}

export interface ISpokenLanguage {
  english_name: string;
  iso_639_1: string;
  name: string;
}

export interface IMovieDetails {
  adult: boolean;
  backdrop_path: string;
  belongs_to_collection: IBelongsToCollection;
  budget: number;
  genres: IGenre[];
  homepage: string;
  id: number;
  imdb_id: string;
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string;
  production_companies: IProductionCompany[];
  production_countries: IProductionCountry[];
  release_date: string;
  revenue: number;
  runtime: number;
  spoken_languages: ISpokenLanguage[];
  status: string;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
}

// Interface cho danh sách thể loại từ /genre/movie/list
export interface IGenreList {
  genres: { id: number; name: string }[];
}

// Interface cho chi tiết diễn viên từ /person/{person_id}
export interface IPersonDetails {
  id: number;
  name: string;
  biography: string;
  profile_path: string | null;
  birthday: string | null;
}

// Interface cho tìm kiếm đa dạng từ /search/multi
export interface ISearchMultiResponse {
  page: number;
  results: {
    media_type: 'movie' | 'tv' | 'person';
    id: number;
    title?: string; // Chỉ có trong movie hoặc tv
    name?: string; // Chỉ có trong person
    poster_path?: string | null; // Chỉ có trong movie hoặc tv
    profile_path?: string | null; // Chỉ có trong person
  }[];
  total_pages: number;
  total_results: number;
}

// Interface cho body của tìm kiếm (/search/movie, /search/multi)
export interface ISearchMoviesBody {
  query: string;
  page?: number;
  language?: string;
}