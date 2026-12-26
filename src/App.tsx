import { NavLink, Route, Routes } from "react-router-dom";
import { ThemeToggle } from "./components/ThemeToggle";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { TodoPage } from "./pages/TodoPage";
import { useTheme } from "./theme";

export function App() {
  const { theme } = useTheme();
  return (
    <div className={`page ${theme}`}>
      <nav className="nav" aria-label="页面">
        <NavLink to="/" end>
          首页
        </NavLink>
        <NavLink to="/todos">待办</NavLink>
        <ThemeToggle />
      </nav>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/todos" element={<TodoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}
