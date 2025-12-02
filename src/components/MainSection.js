import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MainSection.css';
import Background from './background.jpg';

const MainSection = () => {
  const navigate = useNavigate();

  const sectionStyle = {
    backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${Background})`,
    backgroundAttachment: 'fixed'
  };

  const handleBookNowClick = () => {
    navigate('/login-register');
  };

  return (
    <section className="main-section" style={sectionStyle}>
      <h1 className="tagline">Feeling Ill? Book an appointment now</h1>
      <button className="btn book-btn" onClick={handleBookNowClick}>Book Now</button>
    </section>
  );
};

export default MainSection;
