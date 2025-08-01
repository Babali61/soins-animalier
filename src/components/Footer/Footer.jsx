import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>Soins Animaliers Pro</h3>
          <p>Votre partenaire de confiance pour le bien-être de vos animaux</p>
        </div>
        <div className="footer-section">
          <h4>Services</h4>
          <ul>
            <li>Soins Vétérinaires</li>
            <li>Grooming & Beauté</li>
            <li>Pension & Garde</li>
            <li>Éducation</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Contact</h4>
          <p>📞 01 23 45 67 89</p>
          <p>✉️ contact@soins-animaliers.fr</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Soins Animaliers Pro. Tous droits réservés.</p>
      </div>
    </footer>
  );
};

export default Footer; 