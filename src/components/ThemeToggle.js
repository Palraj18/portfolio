export default function ThemeToggle({ toggleTheme, theme }) {
  return (
    <button className="theme-btn" onClick={toggleTheme}>
      {theme === "dark" ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
