import { useState } from "react";

import {
  Navigate,
  Route,
  Routes,
  useMatch,
  useNavigate,
} from "react-router-dom";
import Login from "./Login.jsx";
import Menu from "./Menu.jsx";
import TodoList from "./TodoList.jsx";
import Movies from "./Movies.jsx";

const paths = {
  home: "/",
  tasks: "/tasks",
  movies: "/movies",
};

export default function App() {
  const [user, setUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tasks, setTasks] = useState([]);

  const navigate = useNavigate();
  const isHome = Boolean(useMatch(paths.home));
  const isMovies = Boolean(useMatch(paths.movies));
  const title = isHome ? "Accueil" : isMovies ? "Films populaires" : "To-do List";

  function goTo(page) {
    setMenuOpen(false);
    navigate(paths[page]);
  }

  function logout() {
    setUser(null);
    setTasks([]);
    setMenuOpen(false);
    navigate(paths.home, { replace: true });
  }

  if (user === null) {
    return (
      <div className="login-screen">
        <Login onLogin={setUser} />
      </div>
    );
  }

  return (
    <>
      <header className="topbar">
        {isHome ? (
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Ouvrir le menu"
            aria-expanded={menuOpen}
          >
            ☰
          </button>
        ) : (
          <button
            type="button"
            onClick={() => goTo("home")}
            aria-label="Retour à l’accueil"
          >
            ←
          </button>
        )}
        <strong>{title}</strong>
      </header>

      {isHome && menuOpen && (
        <Menu
          user={user}
          onNavigate={goTo}
          onLogout={logout}
          onClose={() => setMenuOpen(false)}
        />
      )}

      <main className="page">
        <Routes>
          <Route
            path={paths.home}
            element={
              <>
                <h1>Bienvenue, {user.name} !</h1>
                <p>Explorez votre application</p>
              </>
            }
          />
          <Route
            path={paths.tasks}
            element={<TodoList tasks={tasks} setTasks={setTasks} />}
          />
          <Route path={paths.movies} element={<Movies />} />
          <Route path="*" element={<Navigate to={paths.home} replace />} />
        </Routes>
      </main>
    </>
  );
}