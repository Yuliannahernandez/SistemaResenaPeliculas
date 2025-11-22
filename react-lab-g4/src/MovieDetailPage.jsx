import React, { useState } from 'react';
import StarRating from './components/StarRating';

const MovieDetailPage = ({ movie, onBack, onNavigate }) => {
  // Estados para el sistema de reseñas
  const [rating, setRating] = useState(0);
  const [author, setAuthor] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);
  const [sortOrder, setSortOrder] = useState("recent"); 

  // Datos de la película - usa el objeto completo que viene de props
  const movieData = movie || {
    id: 1,
    titulo: "Joker",
    año: 2019,
    duracion: "122 min",
    generos: ["Crime", "Drama", "Thriller"],
    director: "Todd Phillips",
    fecha: "4 October 2019",
    rating: 8.6,
    imagen: "https://i.pinimg.com/1200x/0e/df/61/0edf61a9865d05052c6631f3ad49b473.jpg",
    sinopsis: "In Gotham City, mentally-troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime.",
    descripcion: "In Gotham City, mentally-troubled comedian Arthur Fleck is disregarded and mistreated by society. He then embarks on a downward spiral of revolution and bloody crime."
  };

  // Validar y guardar reseña
  const handleSubmitReview = (e) => {
    e.preventDefault();

    // Validación
    if (rating < 1) {
      alert("Por favor selecciona al menos 1 estrella");
      return;
    }
    if (author.trim() === "") {
      alert("Por favor ingresa tu nombre");
      return;
    }

    // Crear nueva reseña
    const newReview = {
      id: Date.now(),
      rating,
      author: author.trim(),
      comment: comment.trim(),
      fecha: new Date().toISOString(),
      pelicula: movieData.titulo,
      imagenPelicula: movieData.imagen
    };

    // Agregar al arreglo local
    setReviews([newReview, ...reviews]);

    // Guardar en localStorage global
    const globalReviews = JSON.parse(localStorage.getItem('globalReviews') || '[]');
    globalReviews.push(newReview);
    localStorage.setItem('globalReviews', JSON.stringify(globalReviews));

    // Limpiar formulario
    setRating(0);
    setAuthor("");
    setComment("");
  };

  // Eliminar reseña
  const handleDeleteReview = (id) => {
    setReviews(reviews.filter(review => review.id !== id));
  };

  // Calcular promedio de calificaciones
  const calcularPromedio = () => {
    if (reviews.length === 0) return 0;
    const suma = reviews.reduce((acc, review) => acc + review.rating, 0);
    return (suma / reviews.length).toFixed(1);
  };

  // Ordenar reseñas
  const getReviewsOrdenadas = () => {
    const reviewsCopy = [...reviews];
    if (sortOrder === "recent") {
      return reviewsCopy.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
    } else {
      return reviewsCopy.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      color: "#fff"
    }}>
      <style>{`
        .scroll-section {
          overflow-y: auto;
          max-height: calc(100vh - 90px);
        }
        
        .scroll-section::-webkit-scrollbar {
          width: 8px;
        }
        
        .scroll-section::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
        
        .scroll-section::-webkit-scrollbar-thumb {
          background: rgba(0, 125, 29, 0.5);
          border-radius: 4px;
        }

        @media (max-width: 968px) {
          .movie-layout {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>

      {/* Header */}
      <nav style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        padding: "30px 60px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        zIndex: 1000,
        background: "rgba(0, 0, 0, 0.95)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
      }}>
        <div style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#fff",
          letterSpacing: "3px",
          cursor: "pointer"
        }}
        onClick={() => onNavigate && onNavigate('home')}>
          CR.
        </div>

        <button
          onClick={onBack}
          style={{
            background: "none",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#fff",
            padding: "8px 20px",
            fontSize: "10px",
            letterSpacing: "2px",
            textTransform: "uppercase",
            cursor: "pointer",
            transition: "all 0.3s"
          }}
          onMouseEnter={(e) => {
            e.target.style.borderColor = "#007D1D";
            e.target.style.color = "#007D1D";
          }}
          onMouseLeave={(e) => {
            e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
            e.target.style.color = "#fff";
          }}
        >
          ← Volver
        </button>

        <div style={{ width: "100px" }}></div>
      </nav>

      {/* Main Content */}
      <div className="movie-layout" style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        paddingTop: "90px",
        minHeight: "100vh"
      }}>
        {/* Left Side - Movie Poster & Info */}
        <div style={{
          position: "relative",
          backgroundImage: `url('${movieData.imagen}')`,
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}>
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(to right, rgba(0,0,0,0.3) 0%, rgba(10,10,10,0.95) 100%)"
          }}>
            <div style={{
              position: "absolute",
              top: "50%",
              left: "60px",
              transform: "translateY(-50%)",
              maxWidth: "500px"
            }}>
              {/* Title */}
              <h1 style={{
                fontSize: "120px",
                fontWeight: "900",
                color: "#fff",
                textTransform: "uppercase",
                letterSpacing: "-5px",
                lineHeight: "0.9",
                marginBottom: "30px",
                textShadow: "4px 4px 20px rgba(0,0,0,0.8)"
              }}>
                {movieData.titulo}
              </h1>

              {/* Meta Info */}
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "15px",
                marginBottom: "30px",
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.7)"
              }}>
                <span>{movieData.fecha || movieData.año || "2024"}</span>
                <span>|</span>
                <span>{Array.isArray(movieData.generos) ? movieData.generos.join(", ") : movieData.genero || "Drama"}</span>
              </div>

              {/* The Story */}
              <div style={{
                marginBottom: "30px"
              }}>
                <h2 style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#fff",
                  marginBottom: "15px"
                }}>
                  The Story
                </h2>
                <p style={{
                  fontSize: "14px",
                  lineHeight: "1.8",
                  color: "rgba(255, 255, 255, 0.7)"
                }}>
                  {movieData.sinopsis || movieData.descripcion || "Una película extraordinaria que te dejará sin aliento."}
                </p>
                <button style={{
                  background: "none",
                  border: "none",
                  color: "#007D1D",
                  fontSize: "12px",
                  fontWeight: "600",
                  marginTop: "10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}>
                  Read More →
                </button>
              </div>

              {/* Watch Button */}
              <button style={{
                width: "80px",
                height: "80px",
                borderRadius: "50%",
                border: "3px solid #FFD700",
                background: "rgba(255, 215, 0, 0.2)",
                color: "#FFD700",
                fontSize: "12px",
                fontWeight: "700",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "5px",
                transition: "all 0.3s"
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#FFD700";
                e.target.style.color = "#000";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255, 215, 0, 0.2)";
                e.target.style.color = "#FFD700";
              }}>
                <span>▶</span>
                <span style={{ fontSize: "10px" }}>Watch<br/>Movie</span>
              </button>
            </div>

            {/* Sidebar Text */}
            <div style={{
              position: "absolute",
              left: "20px",
              top: "50%",
              transform: "translateY(-50%) rotate(-90deg)",
              transformOrigin: "left center",
              fontSize: "10px",
              letterSpacing: "3px",
              color: "rgba(255, 255, 255, 0.3)",
              textTransform: "uppercase"
            }}>
              Todd Phillips · Director
            </div>
          </div>
        </div>

        {/* Right Side - Reviews */}
        <div className="scroll-section" style={{
          background: "#0a0a0a",
          padding: "60px"
        }}>
          {/* Reviews Header */}
          <div style={{
            marginBottom: "40px"
          }}>
            <h2 style={{
              fontSize: "36px",
              fontWeight: "700",
              color: "#fff",
              marginBottom: "10px"
            }}>
              Reseñas
            </h2>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}>
              <div style={{
                display: "flex",
                alignItems: "center",
                gap: "10px"
              }}>
                <span style={{ fontSize: "24px", color: "#FFD700" }}>★</span>
                <span style={{ fontSize: "32px", fontWeight: "700", color: "#fff" }}>
                  {calcularPromedio()}
                </span>
                <span style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "14px" }}>
                  ({reviews.length} {reviews.length === 1 ? 'reseña' : 'reseñas'})
                </span>
              </div>
            </div>
          </div>

          {/* Review Form */}
          <form onSubmit={handleSubmitReview} style={{
            background: "rgba(255, 255, 255, 0.03)",
            padding: "30px",
            borderRadius: "8px",
            marginBottom: "40px",
            border: "1px solid rgba(255, 255, 255, 0.05)"
          }}>
            <h3 style={{
              fontSize: "18px",
              fontWeight: "600",
              color: "#fff",
              marginBottom: "20px"
            }}>
              Nueva Reseña
            </h3>

            {/* Star Rating */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{
                display: "block",
                fontSize: "12px",
                color: "rgba(255, 255, 255, 0.7)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Calificación *
              </label>
              <StarRating value={rating} onChange={setRating} />
            </div>

            {/* Author Name */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{
                display: "block",
                fontSize: "12px",
                color: "rgba(255, 255, 255, 0.7)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Tu Nombre *
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Ingresa tu nombre"
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "4px",
                  color: "#fff",
                  fontSize: "14px"
                }}
              />
            </div>

            {/* Comment */}
            <div style={{ marginBottom: "20px" }}>
              <label style={{
                display: "block",
                fontSize: "12px",
                color: "rgba(255, 255, 255, 0.7)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Comentario
              </label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Escribe tu opinión sobre la película..."
                rows="4"
                style={{
                  width: "100%",
                  padding: "12px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "4px",
                  color: "#fff",
                  fontSize: "14px",
                  fontFamily: "inherit",
                  resize: "vertical"
                }}
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              style={{
                background: "#007D1D",
                color: "#fff",
                border: "none",
                padding: "12px 30px",
                fontSize: "12px",
                fontWeight: "600",
                letterSpacing: "2px",
                textTransform: "uppercase",
                cursor: "pointer",
                borderRadius: "4px",
                transition: "all 0.3s"
              }}
              onMouseEnter={(e) => e.target.style.background = "#00a024"}
              onMouseLeave={(e) => e.target.style.background = "#007D1D"}
            >
              Publicar Reseña
            </button>
          </form>

          {/* Sort Controls */}
          {reviews.length > 0 && (
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "20px",
              paddingBottom: "20px",
              borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
            }}>
              <span style={{
                fontSize: "14px",
                color: "rgba(255, 255, 255, 0.7)"
              }}>
                {reviews.length} {reviews.length === 1 ? 'reseña' : 'reseñas'}
              </span>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#fff",
                  padding: "8px 12px",
                  fontSize: "12px",
                  borderRadius: "4px",
                  cursor: "pointer"
                }}
              >
                <option value="recent">Más recientes</option>
                <option value="oldest">Más antiguas</option>
              </select>
            </div>
          )}

          {/* Reviews List */}
          {reviews.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "rgba(255, 255, 255, 0.3)"
            }}>
              <p style={{ fontSize: "16px", marginBottom: "10px" }}>
                Sé el primero en reseñar
              </p>
              <p style={{ fontSize: "12px" }}>
                Comparte tu opinión sobre esta película
              </p>
            </div>
          ) : (
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "20px"
            }}>
              {getReviewsOrdenadas().map((review) => (
                <div
                  key={review.id}
                  style={{
                    background: "rgba(255, 255, 255, 0.03)",
                    padding: "20px",
                    borderRadius: "8px",
                    border: "1px solid rgba(255, 255, 255, 0.05)"
                  }}
                >
                  <div style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "start",
                    marginBottom: "12px"
                  }}>
                    <div>
                      <div style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#fff",
                        marginBottom: "8px"
                      }}>
                        {review.author}
                      </div>
                      <StarRating value={review.rating} onChange={() => {}} readOnly />
                    </div>
                    <button
                      onClick={() => handleDeleteReview(review.id)}
                      style={{
                        background: "none",
                        border: "1px solid rgba(255, 0, 0, 0.3)",
                        color: "rgba(255, 0, 0, 0.7)",
                        padding: "6px 12px",
                        fontSize: "10px",
                        fontWeight: "600",
                        letterSpacing: "1px",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        borderRadius: "4px",
                        transition: "all 0.3s"
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = "rgba(255, 0, 0, 0.1)";
                        e.target.style.borderColor = "rgba(255, 0, 0, 0.5)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = "none";
                        e.target.style.borderColor = "rgba(255, 0, 0, 0.3)";
                      }}
                    >
                      Eliminar
                    </button>
                  </div>

                  {review.comment && (
                    <p style={{
                      fontSize: "14px",
                      lineHeight: "1.6",
                      color: "rgba(255, 255, 255, 0.7)",
                      marginBottom: "12px"
                    }}>
                      {review.comment}
                    </p>
                  )}

                  <div style={{
                    fontSize: "11px",
                    color: "rgba(255, 255, 255, 0.4)"
                  }}>
                    {new Date(review.fecha).toLocaleString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;