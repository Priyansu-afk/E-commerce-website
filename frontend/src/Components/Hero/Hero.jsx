import React from 'react';

import './Hero.css'; // CSS styling
import hand_icon from '../Assets/hand_icon.png';
import arrow_icon from '../Assets/arrow.png';
import hero_image from '../Assets/hero_image.png'; // ✅ Assuming the hero image file is named correctly

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-left">
        <h2>NEW ARRIVALS ONLY</h2>
        <div>
          <div className="hand-hand-icon">
            <p>new</p>
            <img src={hand_icon} alt="" />
          </div>
          <p>collections</p>
          <p>for everyone</p>
        </div>
      <div className="hero-letest-btn">
        <div><a href="#new-collections">Latest collection</a></div>
        <img src={arrow_icon} alt="Arrow icon" />
      </div>
      </div>
      <div className="hero-right">
        <img src={hero_image} alt="Hero section" />
      </div>
    </div>
  );
};

export default Hero;
