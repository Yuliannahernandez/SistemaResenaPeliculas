import React, { useState } from "react";
import WelcomeScreen from "./WelcomeScreen";
import ResenasGlobalPage from "./ResenasGlobalPage";
import CategoriasPage from "./CategoriasPage";
import GeneroMoviesPage from "./GeneroMoviesPage";
import MovieDetailPage from "./MovieDetailPage";
import AcercaDe from "./AcercaDe";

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
      <AcercaDe
        onBack={() => setCurrentView('welcome')}
        onNavigate={handleNavigation}
      />
    );
  }


  return null;
};

export default App;