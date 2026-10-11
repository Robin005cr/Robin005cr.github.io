import React, { useLayoutEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Bugs from './pages/Bugs';
import ProfessionalExperience from './pages/ProfessionalExperience';
import Certifications from './pages/Certifications';
import './App.css';

function ScrollToTop() {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header />
        <main className="l-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/bugs" element={<Bugs />} />
            <Route path="/prof_exp" element={<ProfessionalExperience />} />
            <Route path="/certifications" element={<Certifications />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
