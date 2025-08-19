import React from 'react';
import './FooterStyle.css';
import { FaVk, FaTelegramPlane, FaWhatsapp } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <span className="footer-logo">QuickPark</span>
        </div>

        <p className="footer-description">
            Управление парковками © {new Date().getFullYear()}
        </p>
        
        <div className="footer-socials">
          <a href="https://vk.com" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaVk />
          </a>
          <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaTelegramPlane />
          </a>
          <a href="https://wa.me" target="_blank" rel="noopener noreferrer" className="social-icon">
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
