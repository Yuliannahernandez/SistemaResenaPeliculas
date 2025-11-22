import React from 'react';

const CategoriasPage = ({ onBack, onSelectGenero }) => {
  const categorias = [
    {
      id: 1,
      genero: "Drama",
      descripcion: "Las mejores películas dramáticas del cine",
      peliculas: 4,
      imagen: "https://i.pinimg.com/1200x/8c/da/7a/8cda7a5b7397debaaa57245b67693326.jpg",
      size: "small",
      position: "top-left"
    },
    {
      id: 2,
      genero: "Ciencia Ficción",
      descripcion: "Explora mundos futuristas y realidades alternativas",
      peliculas: 3,
      imagen: "https://i.pinimg.com/1200x/a1/de/92/a1de92e803dd76633e92796aae3333c7.jpg",
      size: "large",
      position: "top-right"
    },
    {
      id: 3,
      genero: "Acción",
      descripcion: "Adrenalina pura en cada escena",
      peliculas: 1,
      imagen: "https://i.pinimg.com/1200x/3d/28/a8/3d28a8c719eea1a555ddb6e64664a4df.jpg",
      size: "medium",
      position: "middle-left"
    },
    {
      id: 4,
      genero: "Crimen",
      descripcion: "Historias del bajo mundo y mafia",
      peliculas: 2,
      imagen: "https://i.pinimg.com/736x/eb/a6/08/eba608d1c1f9a483981b1c2a26eb8285.jpg",
      size: "tall",
      position: "middle-right"
    },
    {
      id: 5,
      genero: "Fantasía",
      descripcion: "Mundos mágicos y criaturas fantásticas",
      peliculas: 1,
      imagen: "https://i.pinimg.com/1200x/d9/55/51/d95551dc9cc50b22fed1e91033163799.jpg",
      size: "wide",
      position: "bottom-left"
    },
    {
      id: 6,
      genero: "Thriller",
      descripcion: "Suspenso que te mantendrá al borde del asiento",
      peliculas: 1,
      imagen: "https://i.pinimg.com/1200x/0e/df/61/0edf61a9865d05052c6631f3ad49b473.jpg",
      size: "small",
      position: "bottom-right"
    }
  ];

  const getSizeStyles = (size) => {
    switch(size) {
      case 'small':
        return { gridColumn: 'span 1', gridRow: 'span 1', height: '280px' };
      case 'medium':
        return { gridColumn: 'span 1', gridRow: 'span 2', height: '580px' };
      case 'large':
        return { gridColumn: 'span 2', gridRow: 'span 2', height: '580px' };
      case 'tall':
        return { gridColumn: 'span 1', gridRow: 'span 3', height: '880px' };
      case 'wide':
        return { gridColumn: 'span 2', gridRow: 'span 1', height: '280px' };
      default:
        return { gridColumn: 'span 1', gridRow: 'span 1', height: '280px' };
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      paddingTop: "90px"
    }}>
      {/* CSS para efectos hover */}
      <style>{`
        .categoria-card-async {
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }
        
        .categoria-card-async:hover {
          transform: scale(1.02);
          z-index: 10;
        }
        
        .categoria-overlay-async {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.85) 100%);
          transition: background 0.3s ease;
        }
        
        .categoria-card-async:hover .categoria-overlay-async {
          background: linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.75) 100%);
        }

        .categoria-label-async {
          position: absolute;
          top: 20px;
          right: 20px;
          writing-mode: vertical-rl;
          text-orientation: mixed;
          font-size: 9px;
          letter-spacing: 3px;
          color: rgba(255, 255, 255, 0.4);
          text-transform: uppercase;
          z-index: 10;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .grid-categorias-async {
            grid-template-columns: 1fr !important;
          }
          .categoria-card-async {
            grid-column: span 1 !important;
            grid-row: span 1 !important;
            height: 350px !important;
          }
        }
      `}</style>

      {/* Header con menú completo */}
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
        {/* Logo */}
        <div style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#fff",
          letterSpacing: "3px",
          cursor: "pointer"
        }}
        onClick={onBack}>
          CR.
        </div>

        {/* Menú de navegación */}
        <div style={{
          display: "flex",
          gap: "40px",
          alignItems: "center"
        }}>
          <button
            onClick={onBack}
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
            onClick={() => onSelectGenero && onSelectGenero('todos')}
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
          <button
            style={{
              background: "none",
              border: "none",
              color: "#fff",
              fontSize: "11px",
              letterSpacing: "2px",
              textTransform: "uppercase",
              cursor: "pointer",
              fontWeight: "500",
              transition: "color 0.3s",
              opacity: 0.5
            }}
          >
            Acerca de
          </button>
          
        </div>

        {/* Social icons */}
        <div style={{
          display: "flex",
          gap: "20px"
        }}>
          <span style={{ color: "#999", fontSize: "14px", cursor: "pointer" }}>f</span>
          <span style={{ color: "#999", fontSize: "14px", cursor: "pointer" }}>in</span>
          <span style={{ color: "#999", fontSize: "14px", cursor: "pointer" }}>tw</span>
        </div>
      </nav>

      {/* Contenido principal */}
      <div style={{
        padding: "40px 20px",
        maxWidth: "1400px",
        margin: "0 auto"
      }}>
        {/* Título hero */}
        <div style={{
          textAlign: "center",
          marginBottom: "80px",
          paddingTop: "40px"
        }}>
          <h1 style={{
            fontSize: "100px",
            fontWeight: "900",
            color: "#007D1D",
            textTransform: "uppercase",
            letterSpacing: "-5px",
            lineHeight: "0.9",
            marginBottom: "20px",
            textShadow: "0 0 60px rgba(0, 125, 29, 0.5)"
          }}>
            GÉNEROS
          </h1>
          <div style={{
            width: "80px",
            height: "3px",
            background: "#007D1D",
            margin: "0 auto"
          }}></div>
        </div>

        {/* Grid asimétrico */}
        <div className="grid-categorias-async" style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gridAutoRows: "280px",
          gap: "15px",
          marginBottom: "60px"
        }}>
          {categorias.map((categoria) => {
            const sizeStyles = getSizeStyles(categoria.size);
            
            return (
              <div
                key={categoria.id}
                className="categoria-card-async"
                onClick={() => onSelectGenero && onSelectGenero(categoria.genero)}
                style={{
                  ...sizeStyles,
                  backgroundImage: `url('${categoria.imagen}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative"
                }}
              >
                {/* Overlay */}
                <div className="categoria-overlay-async"></div>

                {/* Label lateral */}
                <div className="categoria-label-async">
                  {categoria.genero}
                </div>

                {/* Contenido */}
                <div style={{
                  position: "absolute",
                  bottom: "30px",
                  left: "30px",
                  right: "30px",
                  zIndex: 10
                }}>
                  <h2 style={{
                    fontSize: "clamp(28px, 4vw, 48px)",
                    fontWeight: "900",
                    color: "#fff",
                    textTransform: "uppercase",
                    letterSpacing: "-2px",
                    lineHeight: "0.95",
                    marginBottom: "12px",
                    textShadow: "2px 2px 10px rgba(0,0,0,0.9)"
                  }}>
                    {categoria.genero}
                  </h2>

                  <div style={{
                    fontSize: "11px",
                    color: "rgba(255, 255, 255, 0.7)",
                    marginBottom: "8px",
                    letterSpacing: "0.5px"
                  }}>
                    {categoria.peliculas} {categoria.peliculas === 1 ? 'película' : 'películas'}
                  </div>

                  <p style={{
                    fontSize: "12px",
                    color: "rgba(255, 255, 255, 0.6)",
                    lineHeight: "1.5",
                    margin: 0,
                    display: categoria.size === 'small' ? 'none' : 'block'
                  }}>
                    {categoria.descripcion}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer con línea decorativa */}
        <div style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.1)",
          paddingTop: "40px",
          textAlign: "center"
        }}>
          <p style={{
            color: "rgba(255, 255, 255, 0.4)",
            fontSize: "11px",
            letterSpacing: "2px",
            textTransform: "uppercase"
          }}>
            {categorias.reduce((acc, cat) => acc + cat.peliculas, 0)} películas · {categorias.length} géneros disponibles
          </p>
        </div>
      </div>
    </div>
  );
};

export default CategoriasPage;