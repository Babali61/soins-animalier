import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marie Dubois",
      pet: "Luna (Chat)",
      text: "Service exceptionnel ! Mon chat Luna adore venir ici pour ses soins.",
      rating: 5
    },
    {
      name: "Pierre Martin",
      pet: "Max (Chien)",
      text: "L'équipe est très professionnelle et attentionnée. Je recommande !",
      rating: 5
    },
    {
      name: "Sophie Bernard",
      pet: "Milo (Chien)",
      text: "Les soins sont de qualité et les prix sont raisonnables.",
      rating: 4
    }
  ];

  return (
    <section className="testimonials">
      <h2>Avis de nos Clients</h2>
      <div className="testimonials-grid">
        {testimonials.map((testimonial, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-rating">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="star">⭐</span>
              ))}
            </div>
            <p className="testimonial-text">"{testimonial.text}"</p>
            <div className="testimonial-author">
              <strong>{testimonial.name}</strong>
              <span>{testimonial.pet}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials; 