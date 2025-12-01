import React, { useEffect, useRef, useState } from "react";
import MovieModal from "./MovieModal";

export default function Hero({ trending = [] }) {
  const [index, setIndex] = useState(0);
  const [selectedMovie, setSelectedMovie] = useState(null);
  console.log("Selected Movie → ", selectedMovie);


  const timeoutRef = useRef(null);
  const containerRef = useRef(null);

  // Normalize trending movies
  const normalizedTrending = trending.map((m) => ({
    ...m,
    overview: m.overview || m.description || "",
  }));

  const length = Math.max(1, normalizedTrending.length);

 
  useEffect(() => {
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setIndex((prev) => (prev + 1) % length);
    }, 3800);
    return () => clearTimeout(timeoutRef.current);
  }, [index, length]);

  const next = () => setIndex((i) => (i + 1) % length);
  const prev = () => setIndex((i) => (i - 1 + length) % length);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let startX = 0;
    let deltaX = 0;

    const onStart = (e) => {
      startX = e.touches ? e.touches[0].clientX : e.clientX;
      deltaX = 0;
    };
    const onMove = (e) => {
      const x = e.touches ? e.touches[0].clientX : e.clientX;
      deltaX = x - startX;
    };
    const onEnd = () => {
      if (Math.abs(deltaX) > 60) {
        deltaX < 0 ? next() : prev();
      }
    };

    el.addEventListener("touchstart", onStart);
    el.addEventListener("touchmove", onMove);
    el.addEventListener("touchend", onEnd);

    el.addEventListener("mousedown", onStart);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseup", onEnd);

    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchmove", onMove);
      el.removeEventListener("touchend", onEnd);
      el.removeEventListener("mousedown", onStart);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseup", onEnd);
    };
  }, [length]);

  const getPoster = (movie, size = "w780") => {
    if (!movie) return "/no-movie.png";
    if (movie.poster_path)
      return `https://image.tmdb.org/t/p/${size}${movie.poster_path}`;
    if (movie.poster_url) return movie.poster_url;
    if (movie.poster) return movie.poster;
    return "/no-movie.png";
  };

  const center = normalizedTrending[index];
  const leftIndex = (index - 1 + length) % length;
  const rightIndex = (index + 1) % length;

  return (
    <section className="hero-wrap">
      <div className="hero-inner" ref={containerRef}>
        <button className="hero-arrow left" onClick={prev}>
          ‹
        </button>

        <div className="hero-track">
          {normalizedTrending.map((movie, i) => {
            let pos = "off";
            if (i === index) pos = "center";
            else if (i === leftIndex) pos = "left";
            else if (i === rightIndex) pos = "right";

            return (
              <div
                key={movie.id ?? movie.$id ?? i}
                className={`hero-card hero-${pos}`}
                onClick={() => setSelectedMovie(movie)}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={getPoster(movie)}
                  alt={movie.title}
                  className="hero-poster"
                />
              </div>
            );
          })}
        </div>

        <button className="hero-arrow right" onClick={next}>
          ›
        </button>
      </div>

      <div className="hero-meta">
        <h2 className="hero-title">{center?.title}</h2>
        {center?.genres?.length > 0 && (
          <p className="hero-sub">{center.genres.join(", ")}</p>
        )}
      </div>

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}
    </section>
  );
}
