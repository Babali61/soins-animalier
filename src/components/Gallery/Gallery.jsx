import React, { useState, useEffect } from 'react';
import './Gallery.css';
import catImage from '../../assets/Gallery/cat.jpg';
import birdImage from '../../assets/Gallery/bird.jpg';
import dogImage from '../../assets/Gallery/dog1.jpg';
import cat1Image from '../../assets/Gallery/cat1.jpg';
import cat2Image from '../../assets/Gallery/cat3.jpg';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [slideCount, setSlideCount] = useState(1);
  const [windowWidth, setWindowWidth] = useState(0);
  const [slideTotal, setSlideTotal] = useState(5);

  // Images statiques pour le slide-window
  const staticSlides = [
    catImage,
    birdImage,
    dogImage,
    cat1Image,
    cat2Image,
  ];

  // Fonction Slide basée sur le code jQuery
  const slide = (direction) => {
    let target;
    
    if (direction === 'back') {
      target = currentSlide - 1;
    } else if (direction === 'forward') {
      target = currentSlide + 1;
    }
    
    if (target === -1) {
      doIt(slideTotal - 1);
    } else if (target === slideTotal) {
      doIt(0);
    } else {
      doIt(target);
    }
  };

  // Fonction DoIt basée sur le code jQuery
  const doIt = (target) => {
    const margin = windowWidth * target;
    const actualTarget = target + 1;
    
    // Mettre à jour la visibilité des slides
    updateSlideVisibility(target);
    
    // Mettre à jour la transformation du conteneur slides
    const slidesElement = document.getElementById('slides');
    if (slidesElement) {
      slidesElement.style.transform = `translate3d(-${margin}px,0px,0px)`;
    }
    
    setCurrentSlide(target);
    setSlideCount(target + 1);
  };

  // Fonction pour mettre à jour la visibilité des slides
  const updateSlideVisibility = (activeSlide) => {
    const slides = document.querySelectorAll('.slide');
    slides.forEach((slide, index) => {
      if (index === activeSlide) {
        slide.classList.add('alive');
      } else {
        slide.classList.remove('alive');
      }
    });
  };

  // Fonction pour gérer le clic sur les boutons de navigation
  const handleNavClick = (direction) => {
    if (direction === 'left') {
      slide('back');
    } else {
      slide('forward');
    }
  };

  // Navigation avec les flèches du clavier
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowLeft') {
        slide('back');
      } else if (e.key === 'ArrowRight') {
        slide('forward');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSlide]);

  // Initialiser les styles quand le composant se monte
  useEffect(() => {
    setWindowWidth(window.innerWidth);
    
    // Attendre que le DOM soit mis à jour
    setTimeout(() => {
      // Initialiser les styles comme dans le code jQuery
      const slidesWidth = slideTotal * window.innerWidth;
      
      // Définir la largeur des slides
      const slides = document.querySelectorAll('.slide');
      slides.forEach(slide => {
        slide.style.width = window.innerWidth + 'px';
      });
      
      // Définir la largeur du conteneur slides
      const slidesContainer = document.getElementById('slides');
      if (slidesContainer) {
        slidesContainer.style.width = slidesWidth + 'px';
      }
      
      // Activer le premier slide
      updateSlideVisibility(0);
    }, 100);
  }, [slideTotal]);

  // Gérer le redimensionnement de la fenêtre
  useEffect(() => {
    const handleResize = () => {
      const newWidth = window.innerWidth;
      setWindowWidth(newWidth);
      
      // Recalculer les dimensions
      const slidesWidth = slideTotal * newWidth;
      
      // Mettre à jour la largeur des slides
      const slides = document.querySelectorAll('.slide');
      slides.forEach(slide => {
        slide.style.width = newWidth + 'px';
      });
      
      // Mettre à jour la largeur du conteneur slides
      const slidesContainer = document.getElementById('slides');
      if (slidesContainer) {
        slidesContainer.style.width = slidesWidth + 'px';
      }
      
      // Recalculer la position actuelle
      const margin = newWidth * currentSlide;
      if (slidesContainer) {
        slidesContainer.style.transform = `translate3d(-${margin}px,0px,0px)`;
      }
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [slideTotal, currentSlide]);

  return (
    <section className="gallery">
      {/* Slide Window - Galerie statique */}
      <div className="slide-window-container">
        <div id="slide-window">
          <ol id="slides" start="1">
            <li className="slide color-0 alive" style={{backgroundImage: `url(${catImage})`}}></li>
            <li className="slide color-1" style={{backgroundImage: `url(${birdImage})`}}></li>
            <li className="slide color-2" style={{backgroundImage: `url(${dogImage})`}}></li>
            <li className="slide color-3" style={{backgroundImage: `url(${cat1Image})`}}></li>
            <li className="slide color-4" style={{backgroundImage: `url(${cat2Image})`}}></li>
          </ol>
          
          <span className="nav fa fa-chevron-left fa-3x" id="left" onClick={() => handleNavClick('left')}></span>
          <span className="nav fa fa-chevron-right fa-3x" id="right" onClick={() => handleNavClick('right')}></span>
          
          <div id="credit">
            Photography by Trey Ratcliff<br/>
            Slide No.<span id="count">{slideCount}</span><br/>
            <span id="zoom">Galerie</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery; 