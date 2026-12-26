import { useTheme } from "../theme";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";
  return (
    <button
      type="button"
      className="text-btn theme-toggle"
      onClick={() => setTheme(next)}
    >
      {theme === "light" ? "切换到深色" : "切换到浅色"}
    </button>
  );
}
