import React, { useState } from "react";
import StarRating from "./components/StarRating";


const PELICULAS = [
  { id: 1, titulo: "Inception", director: "Christopher Nolan", año: 2010, genero: "Ciencia Ficción" },
  { id: 2, titulo: "The Shawshank Redemption", director: "Frank Darabont", año: 1994, genero: "Drama" },
  { id: 3, titulo: "Pulp Fiction", director: "Quentin Tarantino", año: 1994, genero: "Crimen" },
  { id: 4, titulo: "The Dark Knight", director: "Christopher Nolan", año: 2008, genero: "Acción" },
  { id: 5, titulo: "Forrest Gump", director: "Robert Zemeckis", año: 1994, genero: "Drama" },
  { id: 6, titulo: "Interstellar", director: "Christopher Nolan", año: 2014, genero: "Ciencia Ficción" },
  { id: 7, titulo: "The Matrix", director: "Wachowski", año: 1999, genero: "Ciencia Ficción" },
  { id: 8, titulo: "Goodfellas", director: "Martin Scorsese", año: 1990, genero: "Crimen" },
  { id: 9, titulo: "The Godfather", director: "Francis Ford Coppola", año: 1972, genero: "Drama" },
  { id: 10, titulo: "Fight Club", director: "David Fincher", año: 1999, genero: "Drama" },
  { id: 11, titulo: "Pan's Labyrinth", director: "Guillermo del Toro", año: 2006, genero: "Fantasía" },
  { id: 12, titulo: "Parasite", director: "Bong Joon-ho", año: 2019, genero: "Thriller" }
];

const ReviewsApp = ({ onBack }) => {
  const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
  const [rating, setRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [sortOrder, setSortOrder] = useState("recent");
  const [filtroGenero, setFiltroGenero] = useState("todos");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!peliculaSeleccionada) {
      alert("Selecciona una película");
      return;
    }
    if (rating < 1) {
      alert("Selecciona al menos 1 estrella");
      return;
    }
    if (author.trim() === "") {
      alert("Ingresa tu nombre");
      return;
    }

    const newReview = {
      id: Date.now(),
      peliculaId: peliculaSeleccionada.id,
      pelicula: peliculaSeleccionada,
      rating,
      author: author.trim(),
      comment: comment.trim(),
      timestamp: new Date().toISOString(),
    };

    setReviews([...reviews, newReview]);
    setRating(0);
    setAuthor("");
    setComment("");
    setPeliculaSeleccionada(null);
  };

  const handleDelete = (id) => {
    setReviews(reviews.filter((review) => review.id !== id));
  };

  const calculateAverage = () => {
    if (reviews.length === 0) return 0;
    const sum = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (sum / reviews.length).toFixed(1);
  };

  const getSortedReviews = () => {
    let filtered = reviews;
    
    if (filtroGenero !== "todos") {
      filtered = filtered.filter(review => review.pelicula.genero === filtroGenero);
    }

    const sorted = [...filtered];
    if (sortOrder === "recent") {
      return sorted.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    } else {
      return sorted.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
    }
  };

  const sortedReviews = getSortedReviews();
  const generosUnicos = ["todos", ...new Set(PELICULAS.map(p => p.genero))];

  const getMovieStats = (peliculaId) => {
    const movieReviews = reviews.filter(r => r.peliculaId === peliculaId);
    if (movieReviews.length === 0) return null;
    const avg = (movieReviews.reduce((acc, r) => acc + r.rating, 0) / movieReviews.length).toFixed(1);
    return { count: movieReviews.length, avg };
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fff",
        padding: "60px 20px",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
        }}
      >
        {/* Header con botón de volver */}
        <div
          style={{
            textAlign: "center",
            marginBottom: "60px",
            position: "relative"
          }}
        >
          <button
            onClick={onBack}
            style={{
              position: "absolute",
              left: 0,
              top: "50%",
              transform: "translateY(-50%)",
              background: "none",
              border: "none",
              color: "#999",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontWeight: "500",
              transition: "color 0.3s"
            }}
            onMouseEnter={(e) => e.target.style.color = "#007D1D"}
            onMouseLeave={(e) => e.target.style.color = "#999"}
          >
            ← Volver
          </button>

          <h1
            style={{
              color: "#135417",
              fontSize: "28px",
              fontWeight: "300",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Películas
          </h1>
        </div>

        {/* Promedio general */}
        {reviews.length > 0 && (
          <div
            style={{
              textAlign: "center",
              marginBottom: "60px",
            }}
          >
            <div
              style={{
                fontSize: "72px",
                fontWeight: "200",
                color: "#007D1D",
                lineHeight: "1",
                marginBottom: "8px",
              }}
            >
              {calculateAverage()}
            </div>
            <div
              style={{
                color: "#999",
                fontSize: "12px",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              {reviews.length} {reviews.length === 1 ? "reseña" : "reseñas"}
            </div>
          </div>
        )}

        {/* Catálogo de películas */}
        <div
          style={{
            marginBottom: "50px",
          }}
        >
          <h2
            style={{
              fontSize: "11px",
              fontWeight: "500",
              color: "#999",
              marginBottom: "25px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Catálogo
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: "1px",
              background: "#e0e0e0",
            }}
          >
            {PELICULAS.map((pelicula) => {
              const stats = getMovieStats(pelicula.id);
              const isSelected = peliculaSeleccionada?.id === pelicula.id;
              
              return (
                <div
                  key={pelicula.id}
                  onClick={() => setPeliculaSeleccionada(pelicula)}
                  style={{
                    background: isSelected ? "#135417" : "#fff",
                    padding: "20px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    position: "relative",
                  }}
                  onMouseEnter={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "#f8f8f8";
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isSelected) {
                      e.currentTarget.style.background = "#fff";
                    }
                  }}
                >
                  <div
                    style={{
                      fontSize: "13px",
                      fontWeight: "500",
                      color: isSelected ? "#fff" : "#135417",
                      marginBottom: "6px",
                      lineHeight: "1.3",
                    }}
                  >
                    {pelicula.titulo}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: isSelected ? "rgba(255,255,255,0.7)" : "#999",
                      marginBottom: "4px",
                    }}
                  >
                    {pelicula.director}
                  </div>
                  <div
                    style={{
                      fontSize: "10px",
                      color: isSelected ? "rgba(255,255,255,0.5)" : "#ccc",
                    }}
                  >
                    {pelicula.año} · {pelicula.genero}
                  </div>
                  
                  {stats && (
                    <div
                      style={{
                        position: "absolute",
                        top: "8px",
                        right: "8px",
                        background: isSelected ? "rgba(255,255,255,0.2)" : "#007D1D",
                        color: isSelected ? "#fff" : "#fff",
                        fontSize: "9px",
                        fontWeight: "600",
                        padding: "4px 8px",
                        letterSpacing: "0.5px",
                      }}
                    >
                      {stats.avg} ({stats.count})
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Formulario */}
        <div
          style={{
            background: "#f8f8f8",
            padding: "40px",
            marginBottom: "60px",
            border: "1px solid #e0e0e0",
          }}
        >
          <h2
            style={{
              fontSize: "11px",
              fontWeight: "500",
              color: "#999",
              marginBottom: "25px",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
            }}
          >
            Nueva Reseña
          </h2>

          {peliculaSeleccionada && (
            <div
              style={{
                marginBottom: "30px",
                paddingBottom: "20px",
                borderBottom: "1px solid #e0e0e0",
              }}
            >
              <div style={{ fontSize: "15px", fontWeight: "500", color: "#135417", marginBottom: "4px" }}>
                {peliculaSeleccionada.titulo}
              </div>
              <div style={{ fontSize: "12px", color: "#999" }}>
                {peliculaSeleccionada.director} · {peliculaSeleccionada.año}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: "30px", textAlign: "center" }}>
              <StarRating value={rating} onChange={setRating} />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Nombre"
                style={{
                  width: "100%",
                  padding: "16px 0",
                  border: "none",
                  borderBottom: "1px solid #e0e0e0",
                  fontSize: "15px",
                  fontFamily: "inherit",
                  outline: "none",
                  background: "transparent",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => (e.target.style.borderBottomColor = "#007D1D")}
                onBlur={(e) => (e.target.style.borderBottomColor = "#e0e0e0")}
              />
            </div>

            <div style={{ marginBottom: "30px" }}>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Comentario"
                rows="3"
                style={{
                  width: "100%",
                  padding: "16px 0",
                  border: "none",
                  borderBottom: "1px solid #e0e0e0",
                  fontSize: "15px",
                  fontFamily: "inherit",
                  outline: "none",
                  resize: "none",
                  background: "transparent",
                  transition: "border-color 0.3s",
                }}
                onFocus={(e) => (e.target.style.borderBottomColor = "#007D1D")}
                onBlur={(e) => (e.target.style.borderBottomColor = "#e0e0e0")}
              />
            </div>

            <button
              type="submit"
              style={{
                width: "100%",
                padding: "16px",
                background: "#135417",
                color: "#fff",
                border: "none",
                fontSize: "12px",
                fontWeight: "500",
                letterSpacing: "2px",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "background 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.background = "#007D1D")}
              onMouseLeave={(e) => (e.target.style.background = "#135417")}
            >
              Publicar
            </button>
          </form>
        </div>

        {/* Filtros y ordenamiento */}
        {reviews.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "40px",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            {/* Filtro por género */}
            <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
              {generosUnicos.map((genero) => (
                <button
                  key={genero}
                  onClick={() => setFiltroGenero(genero)}
                  style={{
                    background: "none",
                    border: "none",
                    color: filtroGenero === genero ? "#007D1D" : "#999",
                    fontSize: "11px",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    fontWeight: filtroGenero === genero ? "600" : "400",
                    transition: "color 0.3s",
                  }}
                >
                  {genero}
                </button>
              ))}
            </div>

            {/* Ordenamiento */}
            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <button
                onClick={() => setSortOrder("recent")}
                style={{
                  background: "none",
                  border: "none",
                  color: sortOrder === "recent" ? "#007D1D" : "#999",
                  fontSize: "11px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontWeight: sortOrder === "recent" ? "600" : "400",
                  transition: "color 0.3s",
                }}
              >
                Recientes
              </button>
              <span style={{ color: "#e0e0e0" }}>|</span>
              <button
                onClick={() => setSortOrder("oldest")}
                style={{
                  background: "none",
                  border: "none",
                  color: sortOrder === "oldest" ? "#007D1D" : "#999",
                  fontSize: "11px",
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  fontWeight: sortOrder === "oldest" ? "600" : "400",
                  transition: "color 0.3s",
                }}
              >
                Antiguas
              </button>
            </div>
          </div>
        )}

        {/* Lista de reseñas */}
        {reviews.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "80px 20px",
            }}
          >
            <p
              style={{
                color: "#999",
                fontSize: "13px",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Sé el primero en reseñar
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            {sortedReviews.map((review) => (
              <div
                key={review.id}
                style={{
                  background: "#f8f8f8",
                  padding: "30px 40px",
                  position: "relative",
                  border: "1px solid #e0e0e0",
                }}
              >
                <button
                  onClick={() => handleDelete(review.id)}
                  style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    background: "none",
                    border: "none",
                    color: "#ccc",
                    fontSize: "18px",
                    cursor: "pointer",
                    width: "24px",
                    height: "24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    transition: "color 0.3s",
                  }}
                  onMouseEnter={(e) => (e.target.style.color = "#135417")}
                  onMouseLeave={(e) => (e.target.style.color = "#ccc")}
                  title="Eliminar"
                >
                  ×
                </button>

                {/* Película */}
                <div style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: "500",
                      color: "#135417",
                      marginBottom: "4px",
                    }}
                  >
                    {review.pelicula.titulo}
                  </div>
                  <div style={{ fontSize: "11px", color: "#999" }}>
                    {review.pelicula.director} · {review.pelicula.año} · {review.pelicula.genero}
                  </div>
                </div>

                {/* Estrellas */}
                <div style={{ marginBottom: "16px" }}>
                  <StarRating value={review.rating} onChange={() => {}} />
                </div>

                {/* Autor */}
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: "500",
                    color: "#135417",
                    marginBottom: "4px",
                    letterSpacing: "0.5px",
                  }}
                >
                  {review.author}
                </div>

                {/* Fecha */}
                <div
                  style={{
                    fontSize: "11px",
                    color: "#999",
                    marginBottom: "16px",
                    letterSpacing: "0.5px",
                  }}
                >
                  {new Date(review.timestamp).toLocaleDateString("es-ES", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>

                {/* Comentario */}
                {review.comment && (
                  <p
                    style={{
                      color: "#666",
                      fontSize: "14px",
                      lineHeight: "1.7",
                      margin: 0,
                      fontWeight: "300",
                    }}
                  >
                    {review.comment}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewsApp;