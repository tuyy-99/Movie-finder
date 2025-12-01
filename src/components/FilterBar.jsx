import React, { useEffect, useState } from "react";
import { useDebounce } from "react-use";

const GENRES = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 16, name: "Animation" },
  { id: 35, name: "Comedy" },
  { id: 80, name: "Crime" },
  { id: 18, name: "Drama" },
  { id: 10749, name: "Romance" },
  { id: 27, name: "Horror" },
];

const COUNTRIES = [
  { code: "en", label: "English" },
  { code: "fr", label: "French" },
  { code: "ja", label: "Japanese" },
  { code: "ko", label: "Korean" },
  { code: "es", label: "Spanish" },
];

export default function FilterBar({ onChange, initialFilters = {} }) {
  const [filters, setFilters] = useState({
    genres: [],
    yearFrom: "",
    yearTo: "",
    country: "",
    actorName: "",
    sortBy: "popularity.desc",
    ...initialFilters,
  });

  const [actorInput, setActorInput] = useState(filters.actorName || "");
  const [actorSuggestions, setActorSuggestions] = useState([]);
  const [_loadingActors, setLoadingActors] = useState(false);

  // Notify parent whenever filters change
  useEffect(() => {
    onChange?.(filters);
  }, [filters, onChange]);

  useDebounce(
    () => {
      if (actorInput.length < 2) {
        setActorSuggestions([]);
        return;
      }

      (async () => {
        setLoadingActors(true);
        try {
          const params = new URLSearchParams({ query: actorInput });
          const key = import.meta.env.VITE_TMDB_API_KEY;
          const res = await fetch(
            `https://api.themoviedb.org/3/search/person?${params.toString()}&api_key=${key}`
          );
          const data = await res.json();
          setActorSuggestions((data.results || []).slice(0, 6));
        } catch {
          setActorSuggestions([]);
        } finally {
          setLoadingActors(false);
        }
      })();
    },
    350,
    [actorInput]
  );

  const toggleGenre = (id) => {
    setFilters((s) => {
      const next = s.genres.includes(id)
        ? s.genres.filter((g) => g !== id)
        : [...s.genres, id];
      return { ...s, genres: next };
    });
  };

  const applyActor = (name) => {
    setActorInput(name);
    setFilters((s) => ({ ...s, actorName: name }));
    setActorSuggestions([]);
  };

  const clear = () => {
    const reset = {
      genres: [],
      yearFrom: "",
      yearTo: "",
      country: "",
      actorName: "",
      sortBy: "popularity.desc",
    };
    setFilters(reset);
    setActorInput("");
    setActorSuggestions([]);
  };

  return (
    <div style={{ marginTop: 12 }}>
      <div className="filter-row">
        <select
          value={filters.sortBy}
          onChange={(e) =>
            setFilters((s) => ({ ...s, sortBy: e.target.value }))
          }
          className="input"
          style={{ width: 180 }}
        >
          <option value="popularity.desc">Most popular</option>
          <option value="release_date.desc">Newest</option>
          <option value="vote_average.desc">Top rated</option>
        </select>

        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {GENRES.map((g) => (
            <button
              key={g.id}
              onClick={() => toggleGenre(g.id)}
              className="input"
              style={{
                background: filters.genres.includes(g.id)
                  ? "#5b4cff"
                  : "#0b0a15",
              }}
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-row" style={{ marginTop: 10 }}>
        <input
          className="input"
          placeholder="Year from"
          type="number"
          value={filters.yearFrom}
          onChange={(e) =>
            setFilters((s) => ({ ...s, yearFrom: e.target.value }))
          }
          style={{ width: 110 }}
        />
        <input
          className="input"
          placeholder="Year to"
          type="number"
          value={filters.yearTo}
          onChange={(e) =>
            setFilters((s) => ({ ...s, yearTo: e.target.value }))
          }
          style={{ width: 110 }}
        />

        <select
          value={filters.country}
          onChange={(e) =>
            setFilters((s) => ({ ...s, country: e.target.value }))
          }
          className="input"
          style={{ width: 160 }}
        >
          <option value="">All languages</option>
          {COUNTRIES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>

        <div style={{ position: "relative", minWidth: 220 }}>
          <input
            className="input"
            placeholder="Actor name (autocomplete)"
            value={actorInput}
            onChange={(e) => {
              const val = e.target.value;
              setActorInput(val);
              setFilters((s) => ({ ...s, actorName: val }));
            }}
            style={{ width: "100%" }}
          />
          {actorSuggestions.length > 0 && (
            <div
              style={{
                position: "absolute",
                top: "110%",
                left: 0,
                right: 0,
                background: "#0d0b19",
                borderRadius: 8,
                padding: 8,
                zIndex: 40,
              }}
            >
              {actorSuggestions.map((a) => (
                <div
                  key={a.id}
                  style={{ padding: 8, cursor: "pointer" }}
                  onClick={() => applyActor(a.name)}
                >
                  {a.name}{" "}
                  {a.known_for_department ? `• ${a.known_for_department}` : ""}
                </div>
              ))}
            </div>
          )}
        </div>

        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          <button onClick={clear} className="input">
            Clear
          </button>
        </div>
      </div>
    </div>
  );
}
