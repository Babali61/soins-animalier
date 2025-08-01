import React from 'react';
import './Navbar.css';

const Navbar = ({ activeSection, setActiveSection }) => {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <span className="logo">🐾</span>
        <h1>Soins Animaliers Pro</h1>
      </div>
      <div className="nav-links">
        <button 
          className={activeSection === 'accueil' ? 'active' : ''} 
          onClick={() => setActiveSection('accueil')}
        >
          Accueil
        </button>
        <button 
          className={activeSection === 'services' ? 'active' : ''} 
          onClick={() => setActiveSection('services')}
        >
          Services
        </button>
        <button 
          className={activeSection === 'galerie' ? 'active' : ''} 
          onClick={() => setActiveSection('galerie')}
        >
          Galerie
        </button>
        <button 
          className={activeSection === 'contact' ? 'active' : ''} 
          onClick={() => setActiveSection('contact')}
        >
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar; 