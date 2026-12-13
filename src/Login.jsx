import { useState } from "react";
import "./Login.css";

export default function Login({ onLogin }) {
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);
    const name = form.get("name").trim();
    const email = form.get("email").trim();

    if (!name) return;

    onLogin({ name, email });
  }

  return (
    <main className="login-card">
      <h1>MovieTask</h1>
      <p>Bienvenue ! Connectez-vous.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="login-name">Nom complet</label>
        <input id="login-name" name="name" autoComplete="name" required />

        <label htmlFor="login-email">Email</label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
        />

        <label htmlFor="login-password">Mot de passe</label>
        <div className="password-field">
          <input
            id="login-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
          >
            {showPassword ? "Masquer" : "Afficher"}
          </button>
        </div>

        <button type="submit" className="login-submit">
          Se connecter
        </button>
      </form>
    </main>
  );
}