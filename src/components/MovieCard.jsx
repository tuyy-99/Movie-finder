import React, { useState } from "react";
import MovieModal from "./MovieModal";
import { Star } from "lucide-react";

export default function MovieCard({ movie }) {
  const [open, setOpen] = useState(false);

  const getPoster = (movie, { size = "w500" } = {}) => {
    if (!movie) return "/no-movie.png";
    if (movie.poster_path)
      return `https://image.tmdb.org/t/p/${size}${movie.poster_path}`;
    if (movie.poster_url) return movie.poster_url;
    if (movie.poster) return movie.poster;
    return "/no-movie.png";
  };

  const poster = getPoster(movie);

  return (
    <>
      <div
        onClick={() => setOpen(true)}
        className="movie-card-hover"
        style={{
          cursor: "pointer",
          borderRadius: 12,
          overflow: "hidden",
          backgroundColor: "#11111b",
          transition: "transform 0.25s ease, box-shadow 0.25s ease",
        }}
      >
        {/* Hover Animation */}
        <style>
          {`
            .movie-card-hover:hover {
              transform: scale(1.03);
            }
            @media (max-width: 640px) {
              .movie-card-hover:hover {
                transform: scale(1.01); /* Prevent layout breaking on mobile */
              }
            }
          `}
        </style>
        <div className="w-full">
          <img
            src={poster}
            alt={movie.title || "Movie poster"}
            className="w-full object-cover
              h-[220px] sm:h-[260px] md:h-[300px] lg:h-[320px]"
          />
        </div>

        <div className="p-3 sm:p-4">
          <h3 className="font-bold text-base sm:text-lg text-white truncate">
            {movie.title}
          </h3>

          {movie.genres?.length > 0 && (
            <div style={{ marginTop: 4, fontSize: 13, color: "#b3b3c7" }}>
              {" "}
              {movie.genres.slice(0, 3).join(", ")}{" "}
            </div>
          )}

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {" "}
            <Star className="text-yellow-300" style={{ width: 16 }} />{" "}
            {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"}{" "}
          </div>
          <div style={{ textAlign: "left", fontSize: 13 }}>
            {" "}
            <div>{movie.original_language?.toUpperCase() || "N/A"}</div>{" "}
            <div>{movie.release_date?.split("-")[0] || "N/A"}</div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {open && <MovieModal movie={movie} onClose={() => setOpen(false)} />}
    </>
  );
}
