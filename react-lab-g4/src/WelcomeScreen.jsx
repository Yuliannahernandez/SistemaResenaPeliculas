import React, { useState } from 'react';

const WelcomeScreen = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "CINE",
      subtitle: "REVIEW",
      description: "Tu plataforma para descubrir, reseñar y compartir opiniones sobre las mejores películas del cine mundial.",
      year: "2025"
    },
    {
      title: "CATEGORÍAS",
      subtitle: "DIVERSAS",
      description: "Explora películas de todos los géneros: Drama, Acción, Ciencia Ficción, Thriller y mucho más.",
      year: "12 Films"
    },
    {
      title: "COMPARTE",
      subtitle: "TU OPINIÓN",
      description: "Califica películas, escribe reseñas detalladas y ayuda a otros cinéfilos a descubrir grandes obras.",
      year: "Reviews"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* CSS para la animación */}
      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>

      {/* Header Navigation */}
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
        background: "rgba(0, 0, 0, 0.9)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
      }}>
        <div style={{
          fontSize: "24px",
          fontWeight: "700",
          color: "#fff",
          letterSpacing: "3px"
        }}>
          CR.
        </div>

        <div style={{
          display: "flex",
          gap: "40px",
          alignItems: "center"
        }}>
          <button
            onClick={() => onNavigate('home')}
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
            onClick={() => onNavigate('categorias')}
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
            onClick={() => onNavigate('reseñas')}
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
            onClick={() => onNavigate('acerca')}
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
            Acerca de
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

      {/* Carrusel de imágenes de películas */}
      <div style={{
        position: "absolute",
        top: "90px",
        left: 0,
        right: 0,
        height: "calc(100vh - 90px)",
        overflow: "hidden",
        zIndex: 1,
        display: "flex",
        alignItems: "center",
        opacity: 0.3 
      }}>
        <div style={{
          display: "flex",
          gap: "20px",
          animation: "scroll 40s linear infinite",
          width: "fit-content"
        }}>
          {/* Duplicamos las imágenes para efecto infinito */}
          {[...Array(3)].map((_, setIndex) => (
            <React.Fragment key={setIndex}>
              <div style={{
                width: "280px",
                height: "420px",
                backgroundImage: "url('https://i.pinimg.com/736x/dc/46/82/dc4682774d9f698fb1691565a71d9492.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>

              </div>
              <div style={{
                width: "280px",
                height: "420px",
                backgroundImage: "url('https://i.pinimg.com/736x/98/bc/ba/98bcba5ffbd1e6252ae68a1e9a38be28.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                
              </div>
              <div style={{
                width: "280px",
                height: "420px",
                background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)",
                flexShrink: 0,
                backgroundImage: "url('https://i.pinimg.com/736x/fb/84/71/fb8471d7e470bb02b4a2ea95f3a63a64.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                
              </div>
              <div style={{
                width: "280px",
                height: "420px",
                background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)",
                flexShrink: 0,
                backgroundImage: "url('https://i.pinimg.com/1200x/3d/28/a8/3d28a8c719eea1a555ddb6e64664a4df.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                
              </div>
              <div style={{
                width: "280px",
                height: "420px",
                background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)",
                flexShrink: 0,
                backgroundImage: "url('https://i.pinimg.com/1200x/de/ac/dc/deacdc5824c52283db2d5a55a8c67724.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                
              </div>
              <div style={{
                width: "280px",
                height: "420px",
                background: "linear-gradient(180deg, #2a2a2a 0%, #1a1a1a 100%)",
                flexShrink: 0,
                backgroundImage: "url('https://i.pinimg.com/1200x/c7/e2/ae/c7e2aeafc63cd493f1e90d1e4470e36d.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                
              </div>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Slide Counter */}
      <div style={{
        position: "fixed",
        left: "60px",
        top: "50%",
        transform: "translateY(-50%)",
        zIndex: 100,
        display: "flex",
        flexDirection: "column",
        gap: "30px",
        alignItems: "center"
      }}>
        <div style={{
          width: "1px",
          height: "60px",
          background: "rgba(255, 255, 255, 0.2)"
        }} />
        <div style={{
          color: "#fff",
          fontSize: "12px",
          fontWeight: "500",
          letterSpacing: "2px"
        }}>
          0{currentSlide + 1} / 0{slides.length}
        </div>
        <div style={{
          width: "1px",
          height: "60px",
          background: "rgba(255, 255, 255, 0.2)"
        }} />
      </div>

      {/* Main Content con título translúcido */}
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        padding: "0 60px",
        position: "relative",
        zIndex: 10
      }}>
        <div style={{
          maxWidth: "1200px",
          width: "100%",
          textAlign: "center"
        }}>
          {/* Large Title translúcido con efecto de contorno */}
          <div style={{
            fontSize: "180px",
            fontWeight: "900",
            color: "#007D1D",
            
            lineHeight: "0.9",
            marginBottom: "40px",
            letterSpacing: "-10px",
            WebkitTextStroke: "3px rgba(0, 125, 29, 0.9)",
            textTransform: "uppercase",
            mixBlendMode: "screen",
            filter: "drop-shadow(0 0 40px rgba(0, 125, 29, 0.3))"
          }}>
            {slides[currentSlide].title}
          </div>

          {/* Subtitle with box */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "40px"
          }}>
            <div style={{
              width: "100px",
              height: "1px",
              background: "rgba(255, 255, 255, 0.3)"
            }} />
            <div style={{
              background: "#007D1D",
              padding: "8px 20px",
              display: "inline-block"
            }}>
              <span style={{
                color: "#fff",
                fontSize: "14px",
                fontWeight: "600",
                letterSpacing: "3px"
              }}>
                {slides[currentSlide].subtitle}
              </span>
            </div>
            <div style={{
              width: "100px",
              height: "1px",
              background: "rgba(255, 255, 255, 0.3)"
            }} />
          </div>

          {/* Description */}
          <p style={{
            color: "rgba(255, 255, 255, 0.7)",
            fontSize: "16px",
            lineHeight: "1.8",
            maxWidth: "600px",
            margin: "0 auto 60px",
            fontWeight: "300"
          }}>
            {slides[currentSlide].description}
          </p>

          {/* CTA Button */}
          <button
            onClick={() => onNavigate('reseñas')}
            style={{
              background: "transparent",
              border: "2px solid #007D1D",
              color: "#007D1D",
              padding: "16px 50px",
              fontSize: "11px",
              fontWeight: "600",
              letterSpacing: "3px",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 0.3s",
              position: "relative",
              overflow: "hidden"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "#007D1D";
              e.target.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "transparent";
              e.target.style.color = "#007D1D";
            }}
          >
            Explorar Ahora →
          </button>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div style={{
        position: "fixed",
        bottom: "60px",
        right: "60px",
        display: "flex",
        gap: "15px",
        zIndex: 100
      }}>
        <button
          onClick={prevSlide}
          style={{
            width: "50px",
            height: "50px",
            background: "rgba(255, 255, 255, 0.1)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#fff",
            fontSize: "20px",
            cursor: "pointer",
            transition: "all 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#007D1D";
            e.target.style.borderColor = "#007D1D";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255, 255, 255, 0.1)";
            e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
          }}
        >
          ←
        </button>
        <button
          onClick={nextSlide}
          style={{
            width: "50px",
            height: "50px",
            background: "rgba(255, 255, 255, 0.1)",
            border: "1px solid rgba(255, 255, 255, 0.2)",
            color: "#fff",
            fontSize: "20px",
            cursor: "pointer",
            transition: "all 0.3s",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "#007D1D";
            e.target.style.borderColor = "#007D1D";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255, 255, 255, 0.1)";
            e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
          }}
        >
          →
        </button>
      </div>

      {/* Footer Info */}
      <div style={{
        position: "fixed",
        bottom: "30px",
        left: "60px",
        color: "rgba(255, 255, 255, 0.4)",
        fontSize: "10px",
        letterSpacing: "2px",
        textTransform: "uppercase",
        zIndex: 100
      }}>
        © {slides[currentSlide].year} · Todos los derechos reservados
      </div>
    </div>
  );
};

export default WelcomeScreen;