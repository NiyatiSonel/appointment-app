import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section about">
          <h3 className="logo-text">MediConnect</h3>
          <p>
            Your health is our priority. Book appointments with the best doctors in town.
          </p>
          <div className="contact">
            <span><i className="fas fa-phone icon-margin"></i> 123-456-789</span>
            <span><i className="fas fa-envelope icon-margin"></i> info@mediconnect.com</span>
          </div>
        </div>

        <div className="footer-section links">
          <h3>Quick Links</h3>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-section social">
          <h3>Follow Us</h3>
          <div className="social-links">
            <a href="#"><i className="fab fa-facebook"></i></a>
            <a href="#"><i className="fab fa-twitter"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; {new Date().getFullYear()} MediConnect | Designed by Niyati with ♡
      </div>
    </footer>
  );
};

export default Footer;
