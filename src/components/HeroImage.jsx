import React from 'react';
import './HeroImage.css';
import natureHero from '../assets/nature-hero.jpg';

const HeroImage = () => {
  return (
    <div className="hero-image-container">
      <img 
        src={natureHero} 
        alt="Nature" 
        className="hero-image" 
      />
    </div>
  );
};

export default HeroImage;