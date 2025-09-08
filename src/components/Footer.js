import React from 'react';

const Footer = () => {
  return (
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="logo">
            <i className="fas fa-brain logo-icon"></i>
            <span className="logo-text">MindHub</span>
          </div>
          <p>Supporting student mental health through technology and community</p>
          <div className="footer-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Contact Us</a>
            <a href="#">Crisis Resources</a>
          </div>
          <p className="copyright">&copy; 2023 MindHub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;