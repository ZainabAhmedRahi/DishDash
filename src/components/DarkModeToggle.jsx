import { useApp } from "../context/AppContext";

export default function DarkModeToggle() {
  const { darkMode, toggleDarkMode } = useApp();
  return (
    <button
      onClick={toggleDarkMode}
      title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        background: darkMode ? "#374151" : "#F1F5F9",
        border: "none",
        borderRadius: 30,
        padding: "6px 12px 6px 8px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        flexShrink: 0,
      }}
    >
      {/* Track with thumb */}
      <div style={{
        width: 34,
        height: 18,
        borderRadius: 20,
        background: darkMode ? "var(--orange)" : "#CBD5E0",
        position: "relative",
        transition: "background 0.25s ease",
        flexShrink: 0,
      }}>
        <div style={{
          position: "absolute",
          top: 2,
          left: darkMode ? 16 : 2,
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "white",
          boxShadow: "0 1px 4px rgba(0,0,0,0.25)",
          transition: "left 0.25s ease",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 8,
        }}>
          {darkMode ? "🌙" : "☀️"}
        </div>
      </div>
      <span style={{ fontSize: 12, fontWeight: 600, color: darkMode ? "#CBD5E0" : "#64748B", whiteSpace: "nowrap" }}>
        {darkMode ? "Dark" : "Light"}
      </span>
    </button>
  );
}
