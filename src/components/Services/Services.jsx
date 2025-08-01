import React from 'react';
import './Services.css';

const Services = () => {
  const services = [
    {
      id: 1,
      title: "Soins Vétérinaires",
      description: "Consultations, vaccinations et traitements médicaux",
      icon: "🏥",
      price: "À partir de 45€"
    },
    {
      id: 2,
      title: "Grooming & Beauté",
      description: "Toilettage, coupe et soins esthétiques",
      icon: "✂️",
      price: "À partir de 35€"
    },
    {
      id: 3,
      title: "Pension & Garde",
      description: "Hébergement sécurisé et attention personnalisée",
      icon: "🏠",
      price: "À partir de 25€/jour"
    },
    {
      id: 4,
      title: "Éducation Comportementale",
      description: "Formation et correction comportementale",
      icon: "🎓",
      price: "À partir de 60€"
    }
  ];

  return (
    <section className="services">
      <h2>Nos Services</h2>
      <div className="services-grid">
        {services.map(service => (
          <div key={service.id} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <span className="service-price">{service.price}</span>
            <button className="service-button">En savoir plus</button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services; 