import React, { useState, useEffect } from 'react';
import StarRating from './components/StarRating';

const ResenasGlobalPage = ({ onBack, onNavigate }) => {
  const [reviews, setReviews] = useState([]);
  const [filtroCalificacion, setFiltroCalificacion] = useState('todas'); // todas, 5, 4, 3, 2, 1
  const [filtroPelicula, setFiltroPelicula] = useState('todas');
  const [sortOrder, setSortOrder] = useState('recent'); 

  // Cargar reseñas del localStorage al montar
  useEffect(() => {
    const savedReviews = localStorage.getItem('globalReviews');
    if (savedReviews) {
      setReviews(JSON.parse(savedReviews));
    }
  }, []);

  // Obtener lista única de películas que tienen reseñas
  const getPeliculasConResenas = () => {
    const peliculas = [...new Set(reviews.map(r => r.pelicula))];
    return peliculas.sort();
  };

  // Filtrar reseñas
  const getReviewsFiltradas = () => {
    let filtered = [...reviews];

    // Filtrar por calificación
    if (filtroCalificacion !== 'todas') {
      filtered = filtered.filter(r => r.rating === parseInt(filtroCalificacion));
    }

    // Filtrar por película
    if (filtroPelicula !== 'todas') {
      filtered = filtered.filter(r => r.pelicula === filtroPelicula);
    }

    // Ordenar
    switch(sortOrder) {
      case 'recent':
        filtered.sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
        break;
      case 'oldest':
        filtered.sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
        break;
      case 'highest':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'lowest':
        filtered.sort((a, b) => a.rating - b.rating);
        break;
      default:
        break;
    }

    return filtered;
  };

  // Calcular estadísticas
  const getEstadisticas = () => {
    if (reviews.length === 0) return { promedio: 0, total: 0, peliculas: 0 };
    
    const suma = reviews.reduce((acc, r) => acc + r.rating, 0);
    const promedio = (suma / reviews.length).toFixed(1);
    const peliculasUnicas = new Set(reviews.map(r => r.pelicula)).size;

    return {
      promedio,
      total: reviews.length,
      peliculas: peliculasUnicas
    };
  };

  // Eliminar reseña
  const handleDeleteReview = (id) => {
    const updatedReviews = reviews.filter(r => r.id !== id);
    setReviews(updatedReviews);
    localStorage.setItem('globalReviews', JSON.stringify(updatedReviews));
  };

  const stats = getEstadisticas();
  const reviewsFiltradas = getReviewsFiltradas();
  const peliculasConResenas = getPeliculasConResenas();

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
      color: "#fff"
    }}>
      <style>{`
        .review-card-global {
          transition: all 0.3s ease;
        }
        
        .review-card-global:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 30px rgba(0, 125, 29, 0.2);
        }

        .filter-button {
          transition: all 0.3s ease;
        }

        .filter-button:hover {
          transform: translateY(-2px);
        }

        @media (max-width: 968px) {
          .stats-grid {
            grid-template-columns: 1fr !important;
          }
          .main-content-grid {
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
            onClick={() => onNavigate && onNavigate('categorias')}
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
            Categorías
          </button>
          <button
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

      {/* Main Content */}
      <div style={{
        paddingTop: "120px",
        padding: "120px 60px 60px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>
        {/* Hero Section */}
        <div style={{
          marginBottom: "60px"
        }}>
          <h1 style={{
            fontSize: "80px",
            fontWeight: "900",
            color: "#007D1D",
            textTransform: "uppercase",
            letterSpacing: "-4px",
            lineHeight: "0.9",
            marginBottom: "20px",
            textShadow: "0 0 40px rgba(0, 125, 29, 0.4)"
          }}>
            Feed de Reseñas
          </h1>
          <p style={{
            fontSize: "16px",
            color: "rgba(255, 255, 255, 0.6)",
            letterSpacing: "1px"
          }}>
            Descubre lo que otros piensan sobre sus películas favoritas
          </p>
        </div>

        

        {/* Filtros y Ordenamiento */}
        <div style={{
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
            marginBottom: "20px",
            textTransform: "uppercase",
            letterSpacing: "2px"
          }}>
            Filtros
          </h3>

          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "15px"
          }}>
            {/* Filtro por Calificación */}
            <div>
              <label style={{
                display: "block",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.6)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Calificación
              </label>
              <select
                value={filtroCalificacion}
                onChange={(e) => setFiltroCalificacion(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "4px",
                  color: "#fff",
                  fontSize: "14px",
                  cursor: "pointer"
                }}
              >
                <option value="todas">Todas las estrellas</option>
                <option value="5">★★★★★ (5 estrellas)</option>
                <option value="4">★★★★☆ (4 estrellas)</option>
                <option value="3">★★★☆☆ (3 estrellas)</option>
                <option value="2">★★☆☆☆ (2 estrellas)</option>
                <option value="1">★☆☆☆☆ (1 estrella)</option>
              </select>
            </div>

            {/* Filtro por Película */}
            <div>
              <label style={{
                display: "block",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.6)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Película
              </label>
              <select
                value={filtroPelicula}
                onChange={(e) => setFiltroPelicula(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "4px",
                  color: "#fff",
                  fontSize: "14px",
                  cursor: "pointer"
                }}
              >
                <option value="todas">Todas las películas</option>
                {peliculasConResenas.map(pelicula => (
                  <option key={pelicula} value={pelicula}>{pelicula}</option>
                ))}
              </select>
            </div>

            {/* Ordenar */}
            <div>
              <label style={{
                display: "block",
                fontSize: "11px",
                color: "rgba(255, 255, 255, 0.6)",
                marginBottom: "8px",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}>
                Ordenar por
              </label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value)}
                style={{
                  width: "100%",
                  padding: "10px",
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "4px",
                  color: "#fff",
                  fontSize: "14px",
                  cursor: "pointer"
                }}
              >
                <option value="recent">Más recientes</option>
                <option value="oldest">Más antiguas</option>
                <option value="highest">Mayor calificación</option>
                <option value="lowest">Menor calificación</option>
              </select>
            </div>
          </div>
        </div>

        {/* Feed de Reseñas */}
        {reviewsFiltradas.length === 0 ? (
          <div style={{
            textAlign: "center",
            padding: "100px 20px",
            background: "rgba(255, 255, 255, 0.03)",
            borderRadius: "8px",
            border: "1px solid rgba(255, 255, 255, 0.05)"
          }}>
            <div style={{ fontSize: "60px", marginBottom: "20px", opacity: 0.3 }}></div>
            <h3 style={{
              fontSize: "24px",
              color: "rgba(255, 255, 255, 0.7)",
              marginBottom: "10px"
            }}>
              No hay reseñas aún
            </h3>
            <p style={{
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.4)",
              marginBottom: "30px"
            }}>
              Sé el primero en dejar una reseña. Ve a cualquier película y comparte tu opinión.
            </p>
            <button
              onClick={() => onNavigate && onNavigate('categorias')}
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
                borderRadius: "4px"
              }}
            >
              Explorar Películas
            </button>
          </div>
        ) : (
          <div style={{
            display: "grid",
            gap: "20px"
          }}>
            {reviewsFiltradas.map((review) => (
              <div
                key={review.id}
                className="review-card-global"
                style={{
                  background: "rgba(255, 255, 255, 0.03)",
                  padding: "30px",
                  borderRadius: "8px",
                  border: "1px solid rgba(255, 255, 255, 0.05)",
                  display: "grid",
                  gridTemplateColumns: "100px 1fr auto",
                  gap: "20px",
                  alignItems: "start"
                }}
              >
                {/* Poster pequeño */}
                <div style={{
                  width: "100px",
                  height: "150px",
                  borderRadius: "4px",
                  backgroundImage: `url('${review.imagenPelicula}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  border: "2px solid rgba(0, 125, 29, 0.3)"
                }}></div>

                {/* Contenido de la reseña */}
                <div>
                  <div style={{
                    fontSize: "12px",
                    color: "#007D1D",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    marginBottom: "8px",
                    fontWeight: "600"
                  }}>
                    {review.pelicula}
                  </div>

                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "15px",
                    marginBottom: "15px"
                  }}>
                    <div>
                      <div style={{
                        fontSize: "16px",
                        fontWeight: "600",
                        color: "#fff",
                        marginBottom: "5px"
                      }}>
                        {review.author}
                      </div>
                      <StarRating value={review.rating} onChange={() => {}} readOnly />
                    </div>
                  </div>

                  {review.comment && (
                    <p style={{
                      fontSize: "14px",
                      lineHeight: "1.7",
                      color: "rgba(255, 255, 255, 0.7)",
                      marginBottom: "15px"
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

                {/* Botón eliminar */}
                <button
                  onClick={() => handleDeleteReview(review.id)}
                  style={{
                    background: "none",
                    border: "1px solid rgba(255, 0, 0, 0.3)",
                    color: "rgba(255, 0, 0, 0.7)",
                    padding: "8px 16px",
                    fontSize: "10px",
                    fontWeight: "600",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    borderRadius: "4px",
                    transition: "all 0.3s",
                    height: "fit-content"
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
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ResenasGlobalPage;