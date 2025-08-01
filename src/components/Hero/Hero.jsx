import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Votre Compagnon Mérite le Meilleur</h1>
        <p>Soins professionnels et attention personnalisée pour tous vos animaux de compagnie</p>
        <div className="hero-stats">
          <div className="stat">
            <span className="stat-number">500+</span>
            <span className="stat-label">Clients Satisfaits</span>
          </div>
          <div className="stat">
            <span className="stat-number">10</span>
            <span className="stat-label">Années d'Expérience</span>
          </div>
          <div className="stat">
            <span className="stat-number">24/7</span>
            <span className="stat-label">Urgences</span>
          </div>
        </div>
        <button className="cta-button">Prendre Rendez-vous</button>
      </div>
      <div className="hero-image">
        <div className="floating-pets">
          <img src='./src/assets/dog.jpg' alt="Pet 1" />
        </div>
      </div>
    </section>
  );
};

export default Hero;