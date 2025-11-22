import React, { useState } from 'react';
import { getMoviesByGenero } from './data/movies';

const GeneroMoviesPage = ({ genero, onBack, onSelectMovie, onNavigate }) => {
  const [hoveredMovie, setHoveredMovie] = useState(null);

  // Obtener películas del género seleccionado desde data Movies
  const peliculas = getMoviesByGenero(genero);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(to bottom, #0a0a0a 0%, #1a1a1a 100%)",
      color: "#fff"
    }}>
      <style>{`
        .movie-card {
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .movie-card:hover {
          transform: translateY(-10px);
        }

        .movie-card:hover .movie-overlay {
          opacity: 1;
        }

        .movie-overlay {
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        @media (max-width: 768px) {
          .movies-grid {
            grid-template-columns: repeat(2, 1fr) !important;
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

        <div style={{
          display: "flex",
          gap: "40px",
          alignItems: "center"
        }}>
          <button
            onClick={() => onNavigate && onNavigate('home')}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontWeight: "500",
              transition: "color 0.3s"
            }}
            onMouseEnter={(e) => e.target.style.color = "#007D1D"}
            onMouseLeave={(e) => e.target.style.color = "#fff"}
          >
            Inicio
          </button>
          <button
            onClick={onBack}
            style={{
              background: "none",
              border: "none",
              color: "#007D1D",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontWeight: "600",
              borderBottom: "2px solid #007D1D",
              paddingBottom: "5px"
            }}
          >
            Categorías
          </button>
          <button
            onClick={() => onNavigate && onNavigate('reseñas')}
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontWeight: "500",
              transition: "color 0.3s"
            }}
            onMouseEnter={(e) => e.target.style.color = "#007D1D"}
            onMouseLeave={(e) => e.target.style.color = "#fff"}
          >
            Reseñas
          </button>
        </div>

        <div style={{
          display: "flex",
          gap: "20px"
        }}>
          <span style={{ color: "#999", fontSize: "14px" }}>f</span>
          <span style={{ color: "#999", fontSize: "14px" }}>in</span>
          <span style={{ color: "#999", fontSize: "14px" }}>tw</span>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        paddingTop: "140px",
        paddingBottom: "60px",
        paddingLeft: "60px",
        paddingRight: "60px",
        background: "linear-gradient(180deg, rgba(0, 125, 29, 0.1) 0%, transparent 100%)"
      }}>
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
            marginBottom: "30px",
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
          ← Volver a Categorías
        </button>

        <h1 style={{
          fontSize: "80px",
          fontWeight: "900",
          color: "#fff",
          textTransform: "uppercase",
          letterSpacing: "-4px",
          lineHeight: "0.9",
          marginBottom: "20px"
        }}>
          {genero}
        </h1>

        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          marginTop: "20px"
        }}>
          <div style={{
            width: "60px",
            height: "3px",
            background: "#007D1D"
          }}></div>
          <p style={{
            color: "rgba(255, 255, 255, 0.6)",
            fontSize: "14px",
            letterSpacing: "1px",
            textTransform: "uppercase"
          }}>
            {peliculas.length} {peliculas.length === 1 ? 'Película' : 'Películas'} Disponibles
          </p>
        </div>
      </div>

      {/* Movies Grid */}
      <div style={{
        padding: "40px 60px 80px",
        maxWidth: "1600px",
        margin: "0 auto"
      }}>
        <div className="movies-grid" style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "30px"
        }}>
          {peliculas.map((pelicula) => (
            <div
              key={pelicula.id}
              className="movie-card"
              onClick={() => onSelectMovie && onSelectMovie(pelicula)}
              onMouseEnter={() => setHoveredMovie(pelicula.id)}
              onMouseLeave={() => setHoveredMovie(null)}
              style={{
                position: "relative",
                height: "420px",
                borderRadius: "8px",
                overflow: "hidden",
                backgroundImage: `url('${pelicula.imagen}')`,
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              {/* Gradient Overlay */}
              <div style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                height: "70%",
                background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)",
                padding: "20px"
              }}>
                <div style={{
                  position: "absolute",
                  bottom: "20px",
                  left: "20px",
                  right: "20px"
                }}>
                  {/* Rating */}
                  <div style={{
                    display: "inline-block",
                    background: "#007D1D",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    marginBottom: "10px"
                  }}>
                    <span style={{
                      fontSize: "12px",
                      fontWeight: "700",
                      color: "#fff"
                    }}>
                      ★ {pelicula.rating}
                    </span>
                  </div>

                  <h3 style={{
                    fontSize: "20px",
                    fontWeight: "700",
                    color: "#fff",
                    marginBottom: "8px",
                    lineHeight: "1.2"
                  }}>
                    {pelicula.titulo}
                  </h3>

                  <div style={{
                    fontSize: "12px",
                    color: "rgba(255, 255, 255, 0.6)",
                    marginBottom: "8px"
                  }}>
                    {pelicula.año} · {pelicula.duracion}
                  </div>

                  <div style={{
                    fontSize: "11px",
                    color: "rgba(255, 255, 255, 0.5)",
                    fontStyle: "italic"
                  }}>
                    Dir. {pelicula.director}
                  </div>
                </div>
              </div>

              {/* Hover Overlay */}
              <div className="movie-overlay" style={{
                position: "absolute",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0, 125, 29, 0.9)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "30px"
              }}>
                <h3 style={{
                  fontSize: "24px",
                  fontWeight: "700",
                  color: "#fff",
                  marginBottom: "15px",
                  textAlign: "center"
                }}>
                  {pelicula.titulo}
                </h3>

                <p style={{
                  fontSize: "14px",
                  color: "rgba(255, 255, 255, 0.9)",
                  textAlign: "center",
                  lineHeight: "1.6",
                  marginBottom: "20px"
                }}>
                  {pelicula.descripcion}
                </p>

                <button style={{
                  background: "#fff",
                  color: "#007D1D",
                  border: "none",
                  padding: "12px 30px",
                  fontSize: "11px",
                  fontWeight: "700",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  borderRadius: "4px"
                }}>
                  Ver Detalles
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default GeneroMoviesPage;