import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

const Header = ({ theme, toggleTheme, patient, doctor }) => {
  const navigate = useNavigate();

  const handleProfileClick = () => {
    if (patient) {
      navigate('/profile');
    } else if (doctor) {
      navigate('/doctor-profile');
    } else {
      navigate('/login-register');
    }
  };

  return (
    <header className="header">
      <Link to="/" className="logo-container">
        <img src="appoint_logo.png" alt="MediConnect Logo" className="logo-img" />
        <h1 className="logo-text">MedConnect</h1>
      </Link>
      <div className="header-right">
        <Link to="/" className="btn nav-btn">Home</Link>
        <button className="btn login-btn" onClick={handleProfileClick}>
          👤
        </button>
        <Link to="/login-register" className="btn login-btn">Login</Link>
        <button className="btn theme-btn" onClick={toggleTheme}>
          {theme === 'light' ? '☾' : '☀️'}
        </button>
      </div>
    </header>
  );
};

export default Header;
