import { useEffect, useState } from "react";
import Hero from "./components/Hero.jsx";
import Search from "./components/Search.jsx";
import FilterBar from "./components/FilterBar.jsx";
import MovieCard from "./components/MovieCard.jsx";
import Spinner from "./components/Spinner.jsx";
import MovieModal from "./components/MovieModal.jsx";
import { useDebounce } from "react-use";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const USE_BEARER = true;

const API_OPTIONS = USE_BEARER
  ? {
      method: "GET",
      headers: {
        accept: "application/json",
        Authorization: `Bearer ${API_KEY}`,
      },
    }
  : { method: "GET", headers: { accept: "application/json" } };

const GENRE_MAP = {
  28: "Action",
  12: "Adventure",
  16: "Animation",
  35: "Comedy",
  80: "Crime",
  99: "Documentary",
  18: "Drama",
  14: "Fantasy",
  27: "Horror",
  10402: "Music",
  9648: "Mystery",
  10749: "Romance",
  878: "Science Fiction",
  53: "Thriller",
  37: "Western",
};

const fetchActors = async (movieId) => {
  try {
    const res = await fetch(
      `${API_BASE_URL}/movie/${movieId}/credits`,
      API_OPTIONS
    );
    const data = await res.json();
    return (data.cast || []).slice(0, 10).map((actor) => ({
      id: actor.id,
      name: actor.name,
      character: actor.character,
      profile_path: actor.profile_path,
    }));
  } catch {
    return [];
  }
};

export default function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");

  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [selectedMovie, setSelectedMovie] = useState(null);

  const [filters, setFilters] = useState({
    genres: [],
    yearFrom: "",
    yearTo: "",
    language: "",
    actorName: "",
    sortBy: "popularity.desc",
  });

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 450, [searchTerm]);

  // Search actor → ID
  const getPersonId = async (name) => {
    if (!name) return null;
    try {
      const params = new URLSearchParams({ query: name });
      if (!USE_BEARER) params.append("api_key", API_KEY);
      const res = await fetch(
        `${API_BASE_URL}/search/person?${params.toString()}`,
        API_OPTIONS
      );
      const data = await res.json();
      return data.results?.[0]?.id || null;
    } catch {
      return null;
    }
  };

  // Fetch search/discover movies + actors
  const fetchMovies = async (query = "", f = {}) => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams();
      if (!USE_BEARER) params.append("api_key", API_KEY);
      if (query) params.append("query", query);

      if (f.genres.length) params.append("with_genres", f.genres.join(","));
      if (f.yearFrom)
        params.append("primary_release_date.gte", `${f.yearFrom}-01-01`);
      if (f.yearTo)
        params.append("primary_release_date.lte", `${f.yearTo}-12-31`);
      if (f.language) params.append("with_original_language", f.language);
      if (f.sortBy) params.append("sort_by", f.sortBy);

      if (f.actorName) {
        const id = await getPersonId(f.actorName);
        if (id) params.append("with_cast", id);
      }

      const endpoint = query
        ? `${API_BASE_URL}/search/movie?${params}`
        : `${API_BASE_URL}/discover/movie?${params}`;

      const res = await fetch(endpoint, API_OPTIONS);
      const data = await res.json();

      // Fetch actors for each movie
      const moviesWithActors = await Promise.all(
        (data.results || []).map(async (m) => {
          const actors = await fetchActors(m.id);
          return {
            ...m,
            poster_url: m.poster_path
              ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
              : "/no-movie.png",
            genres: (m.genre_ids || [])
              .map((id) => GENRE_MAP[id])
              .filter(Boolean),
            actors,
          };
        })
      );

      setMovies(moviesWithActors);
    } finally {
      setIsLoading(false);
    }
  };

  const loadTrending = async () => {
    try {
      const res = await fetch(
        `${API_BASE_URL}/trending/movie/week`,
        API_OPTIONS
      );
      const data = await res.json();

      const trendingWithActors = await Promise.all(
        (data.results || []).slice(0, 12).map(async (m) => {
          const actors = await fetchActors(m.id);
          return {
            id: m.id,
            title: m.title,
            poster_url: m.poster_path
              ? `https://image.tmdb.org/t/p/w500${m.poster_path}`
              : "/no-movie.png",
            genres: (m.genre_ids || [])
              .map((id) => GENRE_MAP[id])
              .filter(Boolean),
            overview: m.overview,
            release_date: m.release_date,
            original_language: m.original_language,
            vote_average: m.vote_average,
            backdrop_path: m.backdrop_path,
            actors,
          };
        })
      );

      setTrending(trendingWithActors);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMovies(debouncedSearchTerm, filters);
  }, [debouncedSearchTerm, filters]);

  useEffect(() => {
    loadTrending();
  }, []);

  return (
    <main>
      <div className="wrapper">
        <Hero trending={trending} setSelectedMovie={setSelectedMovie} />

        {/* Search + Filters */}
        <div style={{ marginTop: 20 }}>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <FilterBar onChange={setFilters} initialFilters={filters} />
        </div>

        {/* Movies */}
        <section style={{ marginTop: 30 }}>
          <h2>All Movies</h2>

          {isLoading ? (
            <Spinner />
          ) : (
            <ul className="movie-grid" style={{ marginTop: 12 }}>
              {movies.map((m) => (
                <li key={m.id}>
                  <MovieCard movie={m} setSelectedMovie={setSelectedMovie} />
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </main>
  );
}
