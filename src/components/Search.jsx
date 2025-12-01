import React from "react";

export default function Search({ searchTerm, setSearchTerm }) {
  return (
    <div style={{ marginTop: 14 }}>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search thousands of movies..."
        className="input"
        style={{ width: "100%", padding: "0.75rem", borderRadius: 8 }}
      />
    </div>
  );
}
