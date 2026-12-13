export default function Menu({ user, onNavigate, onLogout, onClose }) {
  return (
    <>
      <button
        type="button"
        className="drawer-overlay"
        aria-label="Fermer le menu"
        onClick={onClose}
      />

      <aside className="drawer">
        <div className="drawer-profile">
          <span className="avatar" aria-hidden="true">
            {user.name.charAt(0).toUpperCase()}
          </span>
          <strong>{user.name}</strong>
          <span>{user.email}</span>
        </div>

        <nav aria-label="Menu principal">
          <button type="button" onClick={() => onNavigate("home")}>
            Accueil
          </button>
          <button type="button" onClick={() => onNavigate("tasks")}>
            To-do List
          </button>
          <button type="button" onClick={() => onNavigate("movies")}>
            Movies
          </button>
        </nav>

        <button type="button" className="logout" onClick={onLogout}>
          Logout
        </button>
      </aside>
    </>
  );
}