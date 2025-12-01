import React from "react";
import { X } from "lucide-react";

export default function MovieModal({ movie, onClose }) {
  if (!movie) return null;

  const getPoster = (m, size = "w500") =>
    m?.poster_path
      ? `https://image.tmdb.org/t/p/${size}${m.poster_path}`
      : m?.poster_url || "/no-movie.png";

  const getBackdrop = (m, size = "w1280") =>
    m?.backdrop_path
      ? `https://image.tmdb.org/t/p/${size}${m.backdrop_path}`
      : getPoster(m);

  const backdrop = getBackdrop(movie);
  const year = movie.release_date?.split("-")[0] ?? "";
  const language = movie.original_language?.toUpperCase() ?? "";
  const overview = movie.overview?.trim() || "No description available.";
  const actors = Array.isArray(movie.actors) ? movie.actors : [];

  return (
    <>
      {/* Dark overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.65)",
          backdropFilter: "blur(8px)",
          zIndex: 999999,
        }}
      />

      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "flex",
          justifyContent: "center",
          padding: "2rem 1rem",
          zIndex: 1000000,
        }}
      >
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            width: "100%",
            maxWidth: 880,
            maxHeight: "90vh",
            overflowY: "auto",
            background: "#0F0F1A",
            borderRadius: 18,
            padding: "1.25rem",
            color: "#fff",
            boxShadow: "0 0 40px rgba(0,0,0,0.5)",
            position: "relative",
          }}
        >
          <X
            onClick={onClose}
            style={{
              position: "absolute",
              top: 16,
              right: 16,
              cursor: "pointer",
              width: 28,
              height: 28,
              padding: 6,
              borderRadius: "50%",
              background: "rgba(255,255,255,0.12)",
            }}
          />

          <img
            src={backdrop}
            alt=""
            style={{
              width: "100%",
              height: "250px",
              objectFit: "cover",
              borderRadius: 14,
              marginBottom: 16,
            }}
          />

          {/* Title */}
          <h2
            style={{
              fontSize: "1.8rem",
              fontWeight: 800,
              marginBottom: 8,
            }}
          >
            {movie.title}
          </h2>

          {/* Metadata */}
          <div
            style={{
              display: "flex",
              gap: 12,
              opacity: 0.85,
              fontSize: "0.95rem",
              flexWrap: "wrap",
              marginBottom: 12,
            }}
          >
            {year && <span>{year}</span>}
            {language && <span>{language}</span>}
          </div>

          {/* Genres */}
          {movie.genres?.length > 0 && (
            <div
              style={{
                color: "#d6d6e6",
                opacity: 0.9,
                fontSize: "1rem",
                marginBottom: 16,
              }}
            >
              {movie.genres.join(", ")}
            </div>
          )}

          {/* Overview */}
          <p
            style={{
              lineHeight: "1.55rem",
              fontSize: "1rem",
              opacity: 0.95,
              marginBottom: 24,
            }}
          >
            {overview}
          </p>

          {actors.length > 0 && (
            <>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  marginBottom: 14,
                }}
              >
                Cast
              </h3>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(90px, 1fr))",
                  gap: 16,
                  marginBottom: 12,
                }}
              >
                {actors.map((actor, i) => {
                  const profile = actor.profile_path
                    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
                    : "/no-avatar.png";

                  return (
                    <div
                      key={i}
                      style={{
                        textAlign: "center",
                        color: "#ddd",
                      }}
                    >
                      <img
                        src={profile}
                        alt={actor.name}
                        style={{
                          width: 80,
                          height: 80,
                          objectFit: "cover",
                          borderRadius: "50%",
                          marginBottom: 6,
                        }}
                      />

                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: "0.9rem",
                        }}
                      >
                        {actor.name}
                      </div>

                      {actor.character && (
                        <div
                          style={{
                            opacity: 0.7,
                            fontSize: "0.75rem",
                            marginTop: 3,
                          }}
                        >
                          {actor.character}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
