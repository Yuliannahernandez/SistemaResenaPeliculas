import React, { useState } from "react";
import WelcomeScreen from "./WelcomeScreen";
import ResenasGlobalPage from "./ResenasGlobalPage";
import CategoriasPage from "./CategoriasPage";
import GeneroMoviesPage from "./GeneroMoviesPage";
import MovieDetailPage from "./MovieDetailPage";

const App = () => {
    const [currentView, setCurrentView] = useState('welcome');
    const [selectedGenero, setSelectedGenero] = useState('todos');
    const [selectedMovie, setSelectedMovie] = useState(null);

    const handleNavigation = (view) => {
        setCurrentView(view);
    };

    const handleSelectGenero = (genero) => {
        setSelectedGenero(genero);
        if (genero === 'todos') {
            setCurrentView('reseñas');
        } else {
            setCurrentView('genero-movies');
        }
    };

    const handleSelectMovie = (movieObject) => {
        setSelectedMovie(movieObject);
        setCurrentView('movie-detail');
    };

    if (currentView === 'welcome' || currentView === 'home') {
        return <WelcomeScreen onNavigate={handleNavigation} />;
    }

    if (currentView === 'categorias') {
        return <CategoriasPage onBack={() => setCurrentView('welcome')} onSelectGenero={handleSelectGenero} />;
    }

    if (currentView === 'genero-movies') {
        return (
            <GeneroMoviesPage
                genero={selectedGenero}
                onBack={() => setCurrentView('categorias')}
                onSelectMovie={handleSelectMovie}
                onNavigate={handleNavigation}
            />
        );
    }

    if (currentView === 'movie-detail') {
        return (
            <MovieDetailPage
                movie={selectedMovie}
                onBack={() => setCurrentView('genero-movies')}
                onNavigate={handleNavigation}
            />
        );
    }

    if (currentView === 'reseñas') {
        return (
            <ResenasGlobalPage
                onBack={() => setCurrentView('welcome')}
                onNavigate={handleNavigation}
            />
        );
    }

    if (currentView === 'acerca') {
        return (
            <div style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 100%)",
                color: "#fff",
                fontFamily: "system-ui, -apple-system, sans-serif"
            }}>
                {/* Header igual al de otras páginas */}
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
                        onClick={() => setCurrentView('welcome')}>
                        CR.
                    </div>

                    <div style={{
                        display: "flex",
                        gap: "40px",
                        alignItems: "center"
                    }}>
                        <button
                            onClick={() => setCurrentView('welcome')}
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
                            onClick={() => setCurrentView('categorias')}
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
                            onClick={() => setCurrentView('reseñas')}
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

                {/* Contenido principal */}
                <div style={{
                    maxWidth: "1000px",
                    margin: "0 auto",
                    padding: "140px 40px 60px"
                }}>
                    {/* Logo y Título */}
                    <div style={{
                        textAlign: "center",
                        marginBottom: "60px"
                    }}>
                        
                        <div style={{
                            
                        }}>
                            
                        </div>

                        <img
                            src="https://camaracomerciocartagocr.com/wp-content/uploads/2024/12/Diseno-sin-titulo-35.png"
                            alt="Logo CUC"
                            style={{
                                width: "150px",
                                height: "150px",
                                borderRadius: "50%",  
                                objectFit: "cover"    
                            }}

                        />

                        <h1 style={{
                            color: "#007D1D",
                            fontSize: "48px",
                            fontWeight: "900",
                            letterSpacing: "-2px",
                            marginBottom: "15px",
                            textTransform: "uppercase"
                        }}>
                            CineReview
                        </h1>

                        <p style={{
                            color: "rgba(255, 255, 255, 0.6)",
                            fontSize: "18px",
                            letterSpacing: "1px"
                        }}>
                            Sistema de Reseñas en React
                        </p>
                    </div>

                    {/* Información del Proyecto */}
                    <div style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        padding: "40px",
                        marginBottom: "30px"
                    }}>
                        <h2 style={{
                            color: "#007D1D",
                            fontSize: "24px",
                            fontWeight: "700",
                            marginBottom: "30px",
                            textTransform: "uppercase",
                            letterSpacing: "2px"
                        }}>
                            Información del Proyecto
                        </h2>

                        <div style={{
                            display: "grid",
                            gap: "20px"
                        }}>
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Institución:
                                </span>
                                <span style={{
                                    color: "#fff",
                                    fontSize: "16px",
                                    fontWeight: "600"
                                }}>
                                    Colegio Universitario de Cartago
                                </span>
                            </div>

                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Curso:
                                </span>
                                <span style={{
                                    color: "#fff",
                                    fontSize: "16px"
                                }}>
                                    Administración y Programación de Sitios Web
                                </span>
                            </div>

                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Profesor:
                                </span>
                                <span style={{
                                    color: "#fff",
                                    fontSize: "16px"
                                }}>
                                    Gabriel González Solano
                                </span>
                            </div>

                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Grupo:
                                </span>
                                <span style={{
                                    color: "#007D1D",
                                    fontSize: "16px",
                                    fontWeight: "700"
                                }}>
                                    Los Gohan
                                </span>
                            </div>

                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0",
                                borderBottom: "1px solid rgba(255, 255, 255, 0.1)"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Tipo de Trabajo:
                                </span>
                                <span style={{
                                    color: "#fff",
                                    fontSize: "16px"
                                }}>
                                    Tarea - Trabajo en Clase
                                </span>
                            </div>

                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "200px 1fr",
                                gap: "15px",
                                padding: "15px 0"
                            }}>
                                <span style={{
                                    color: "rgba(255, 255, 255, 0.5)",
                                    fontSize: "12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "1px",
                                    fontWeight: "600"
                                }}>
                                    Período:
                                </span>
                                <span style={{
                                    color: "#fff",
                                    fontSize: "16px"
                                }}>
                                    Cuatrimestre III del 2025
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Descripción del Proyecto */}
                    <div style={{
                        background: "rgba(0, 125, 29, 0.1)",
                        border: "1px solid rgba(0, 125, 29, 0.3)",
                        borderRadius: "12px",
                        padding: "40px",
                        marginBottom: "30px"
                    }}>
                        <h2 style={{
                            color: "#007D1D",
                            fontSize: "24px",
                            fontWeight: "700",
                            marginBottom: "20px",
                            textTransform: "uppercase",
                            letterSpacing: "2px"
                        }}>
                            Descripción del Proyecto
                        </h2>

                        <p style={{
                            color: "rgba(255, 255, 255, 0.8)",
                            fontSize: "16px",
                            lineHeight: "1.8",
                            marginBottom: "20px"
                        }}>
                            CineReview es una aplicación web completa desarrollada en React que permite a los usuarios explorar,
                            descubrir y reseñar películas de diferentes géneros cinematográficos.
                        </p>

                        <p style={{
                            color: "rgba(255, 255, 255, 0.8)",
                            fontSize: "16px",
                            lineHeight: "1.8",
                            marginBottom: "20px"
                        }}>
                            El sistema incluye un catálogo de películas organizadas por géneros (Drama, Ciencia Ficción, Acción,
                            Crimen, Fantasía y Thriller), un sistema completo de reseñas con calificación por estrellas,
                            y un feed global donde se pueden visualizar todas las reseñas de la comunidad.
                        </p>

                        <p style={{
                            color: "rgba(255, 255, 255, 0.8)",
                            fontSize: "16px",
                            lineHeight: "1.8"
                        }}>
                            El proyecto utiliza tecnologías modernas como React Hooks, manejo de estado local,
                            localStorage para persistencia de datos, y un diseño responsive adaptado a diferentes dispositivos.
                        </p>
                    </div>

                    {/* Tecnologías Utilizadas */}
                    <div style={{
                        background: "rgba(255, 255, 255, 0.03)",
                        border: "1px solid rgba(255, 255, 255, 0.1)",
                        borderRadius: "12px",
                        padding: "40px"
                    }}>
                        <h2 style={{
                            color: "#007D1D",
                            fontSize: "24px",
                            fontWeight: "700",
                            marginBottom: "25px",
                            textTransform: "uppercase",
                            letterSpacing: "2px"
                        }}>
                            Tecnologías Utilizadas
                        </h2>

                        <div style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                            gap: "15px"
                        }}>
                            {['React 18', 'JavaScript ES6+', 'CSS-in-JS', 'localStorage API', 'Vite', 'React Hooks'].map(tech => (
                                <div key={tech} style={{
                                    background: "rgba(0, 125, 29, 0.1)",
                                    padding: "15px 20px",
                                    borderRadius: "8px",
                                    border: "1px solid rgba(0, 125, 29, 0.2)",
                                    textAlign: "center",
                                    color: "#007D1D",
                                    fontSize: "14px",
                                    fontWeight: "600"
                                }}>
                                    {tech}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div style={{
                        textAlign: "center",
                        marginTop: "60px",
                        paddingTop: "30px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.1)"
                    }}>
                        <p style={{
                            color: "rgba(255, 255, 255, 0.4)",
                            fontSize: "12px",
                            letterSpacing: "2px",
                            textTransform: "uppercase"
                        }}>
                            © 2025 CineReview - Colegio Universitario de Cartago
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    if (currentView === 'contacto') {
        return (
            <div style={{ minHeight: "100vh", background: "#fff", padding: "60px 20px", fontFamily: "system-ui, -apple-system, sans-serif" }}>
                <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                    <button
                        onClick={() => setCurrentView('welcome')}
                        style={{
                            background: "none", border: "none", color: "#999",
                            fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase",
                            cursor: "pointer", fontWeight: "500", marginBottom: "40px",
                            transition: "color 0.3s"
                        }}
                        onMouseEnter={(e) => e.target.style.color = "#007D1D"}
                        onMouseLeave={(e) => e.target.style.color = "#999"}
                    >
                        ← Volver
                    </button>

                    <h1 style={{ color: "#135417", fontSize: "28px", fontWeight: "300", letterSpacing: "2px", textTransform: "uppercase", marginBottom: "40px" }}>
                        Contacto
                    </h1>

                    <div style={{ background: "#f8f8f8", padding: "40px", border: "1px solid #e0e0e0" }}>
                        <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8", marginBottom: "20px" }}>
                            Email: contacto@cinereview.com
                        </p>
                        <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8", marginBottom: "20px" }}>
                            Teléfono: +1 (555) 123-4567
                        </p>
                        <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
                            Síguenos en redes sociales para estar al tanto de las últimas novedades.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    return null;
};

export default App;
