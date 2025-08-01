import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ici on pourrait ajouter la logique pour envoyer le formulaire
    console.log('Formulaire soumis:', formData);
    alert('Message envoyé avec succès!');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section className="contact">
      <h2>Contactez-nous</h2>
      <div className="contact-container">
        <div className="contact-info">
          <h3>Informations</h3>
          <div className="info-item">
            <span className="info-icon">📍</span>
            <p>123 Rue des Animaux, 75001 Paris</p>
          </div>
          <div className="info-item">
            <span className="info-icon">📞</span>
            <p>01 23 45 67 89</p>
          </div>
          <div className="info-item">
            <span className="info-icon">✉️</span>
            <p>contact@soins-animaliers.fr</p>
          </div>
          <div className="info-item">
            <span className="info-icon">🕒</span>
            <p>Lun-Sam: 8h-20h | Dim: 9h-18h</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <input 
            type="text" 
            name="name"
            placeholder="Votre nom" 
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input 
            type="email" 
            name="email"
            placeholder="Votre email" 
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input 
            type="tel" 
            name="phone"
            placeholder="Votre téléphone" 
            value={formData.phone}
            onChange={handleChange}
          />
          <textarea 
            name="message"
            placeholder="Votre message"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Envoyer</button>
        </form>
      </div>
    </section>
  );
};

export default Contact; 