import React from 'react';
import { Link } from 'react-router-dom';
import './LoginRegisterSelector.css';

const LoginRegisterSelector = () => {
  return (
    <div className="selector-container">
      <h2>Welcome!</h2>
      <p>Please select an option to continue.</p>
      <div className="selector-buttons">
        <Link to="/login" className="btn login-btn">Login as Patient</Link>
        <Link to="/login-doctor" className="btn login-btn">Login as Doctor</Link>
        <Link to="/register" className="btn login-btn">Register as Patient</Link>
        <Link to="/register-doctor" className="btn login-btn">Register as Doctor</Link>
      </div>
    </div>
  );
};

export default LoginRegisterSelector;
