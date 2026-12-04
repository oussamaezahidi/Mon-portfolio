import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';  // Vérifiez le chemin
import Footer from './components/Footer/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ProjectDetail from './pages/ProjectDetail';
import './App.css';

function App() {
  const routerBasename = new URL(process.env.PUBLIC_URL || '/', window.location.origin).pathname.replace(/\/$/, '') || '/';
  return (
    <Router basename={routerBasename}>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/project/:id" element={<ProjectDetail />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
