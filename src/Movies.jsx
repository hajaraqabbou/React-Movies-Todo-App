import { useEffect, useState } from "react";
import "./Movies.css";

const posterBase = "https://image.tmdb.org/t/p/w500";

export default function Movies() {
  const [movies, setMovies] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const response = await fetch("/api/movies", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Impossible de charger les films (${response.status}).`);
        }

        const data = await response.json();
        setMovies(data.results);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, []);

  if (error) return <p role="alert">{error}</p>;
  if (movies === null) return <p role="status">Chargement des films…</p>;
  if (movies.length === 0) return <p>Aucun film trouvé.</p>;

  return (
    <section className="movie-grid" aria-label="Films populaires">
      {movies.map((movie) => (
        <article className="movie-card" key={movie.id}>
          {movie.poster_path ? (
            <img
              src={`${posterBase}${movie.poster_path}`}
              alt=""
              loading="lazy"
            />
          ) : (
            <div className="movie-no-poster">Affiche indisponible</div>
          )}
          <h2>{movie.title}</h2>
        </article>
      ))}
    </section>
  );
}