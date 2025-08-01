import React from 'react';
import './HomeContent.css';
import savoirFaireImg from '../../assets/Savoir-faire.jpg';
import valeurImg from '../../assets/Valeur.jpg';

const HomeContent = () => {
  const handleLearnMore = () => {
    // Navigation vers la page détaillée (à implémenter)
    console.log('Navigation vers la page détaillée');
  };

  return (
    <section className="home-content">
        
        {/* Section Entreprise avec design diagonal */}
        <div className="entreprise-section">
                <div className="entreprise-content">
                    <div className="entreprise-text">
                        <h2>Notre Entreprise</h2>
                        <p className="entreprise-description">
                            Depuis plus de 15 ans, nous nous consacrons à offrir des soins exceptionnels 
                            à vos compagnons à quatre pattes. Notre équipe de professionnels passionnés 
                            combine expertise technique et amour des animaux pour garantir le bien-être 
                            optimal de chaque patient.
                        </p>
                        
                        {/* Résumé avec images */}
                        <div className="resume-section">
                            <div className="resume-grid">
                                <div className="resume-card">
                                    <div className="resume-image">
                                        <img src={savoirFaireImg} alt="Notre Savoir-Faire" />
                                    </div>
                                    <div className="resume-content">
                                        <h3>Notre Savoir-Faire</h3>
                                        <p>
                                            Expertise médicale de pointe, équipements modernes et techniques 
                                            avancées pour des soins optimaux. Notre équipe qualifiée assure 
                                            des interventions chirurgicales, soins préventifs et urgences 24/7.
                                        </p>
                                    </div>
                                </div>
                                
                                <div className="resume-card">
                                    <div className="resume-image">
                                        <img src={valeurImg} alt="Nos Valeurs" />
                                    </div>
                                    <div className="resume-content">
                                        <h3>Nos Valeurs</h3>
                                        <p>
                                            Excellence, empathie et transparence au cœur de notre approche. 
                                            Nous privilégions une relation de confiance avec chaque propriétaire 
                                            et un soin personnalisé pour chaque animal.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="learn-more-section">
                                <button className="learn-more-btn" onClick={handleLearnMore}>
                                    Découvrir Notre Expertise
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    </section>
  );
};

export default HomeContent;