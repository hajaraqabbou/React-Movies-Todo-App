
import { useEffect, useState, useRef } from "react";
import "./Movies.css";

const posterBase = "https://image.tmdb.org/t/p/w500";

export default function Movies() {
  const [movies, setMovies] = useState(null);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const dialogRef = useRef(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
      try {
        const response = await fetch(`/api/movies?page=${page}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Impossible de charger les films.");
        }

        const data = await response.json();

        setMovies(data.results);
        setTotalPages(Math.min(data.total_pages, 500));

      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      }
    }

    loadMovies();

    return () => controller.abort();
  }, [page]);

  function changePage(number) {
    if (number < 1 || number > totalPages || number === page) return;

    setMovies(null);
    setError("");
    setPage(number);
    window.scrollTo(0, 0);
  }

  function showDetails(movie) {
    setSelectedMovie(movie);
    dialogRef.current.showModal();
  }

  if (error) return <p>{error}</p>;
  if (movies === null) return <p>Chargement des films...</p>;

  return (
    <section>

      {/* Liste des films */}
      <div className="movie-grid">
        {movies.map((movie) => (
          <article className="movie-card" key={movie.id}>
            <button
              className="movie-select"
              onClick={() => showDetails(movie)}
            >
              {movie.poster_path ? (
                <img
                  src={`${posterBase}${movie.poster_path}`}
                  alt={movie.title}
                  loading="lazy"
                />
              ) : (
                <span className="movie-no-poster">
                  Affiche indisponible
                </span>
              )}

              <h2>{movie.title}</h2>
            </button>
          </article>
        ))}
      </div>

      {/* Pagination */}
      <div className="movie-pagination">
        <button
          disabled={page === 1}
          onClick={() => changePage(page - 1)}
        >
          ‹
        </button>

        {Array.from(
          { length: Math.min(5, totalPages - Math.max(1, page - 2) + 1) },
          (_, i) => Math.max(1, page - 2) + i
        ).map((number) => (
          <button
            key={number}
            className={page === number ? "active" : ""}
            onClick={() => changePage(number)}
          >
            {number}
          </button>
        ))}

        <button
          disabled={page >= totalPages}
          onClick={() => changePage(page + 1)}
        >
          ›
        </button>

        <p>Page {page} / {totalPages}</p>
      </div>

      {/* Description du film */}
      <dialog ref={dialogRef} className="movie-dialog">
        {selectedMovie && (
          <>
            <h2>{selectedMovie.title}</h2>

            {selectedMovie.poster_path && (
              <img
                src={`${posterBase}${selectedMovie.poster_path}`}
                alt={selectedMovie.title}
              />
            )}

            <p>★ {selectedMovie.vote_average?.toFixed(1)} / 10</p>

            <p>
              {selectedMovie.overview ||
                "Aucune description disponible."}
            </p>

            <button
              onClick={() => dialogRef.current.close()}
            >
              Fermer
            </button>
          </>
        )}
      </dialog>

    </section>
  );
}
