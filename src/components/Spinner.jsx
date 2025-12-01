export default function Spinner() {
  return (
    <div style={{ padding: 40, display: "flex", justifyContent: "center" }}>
      <svg
        className="animate-spin"
        style={{ width: 40, height: 40 }}
        viewBox="0 0 50 50"
      >
        <circle
          cx="25"
          cy="25"
          r="20"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="5"
          fill="none"
        />
        <path d="M25 5a20 20 0 0 1 0 40" fill="rgba(124, 106, 255, 0.8)" />
      </svg>
    </div>
  );
}
