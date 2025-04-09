import React from "react";
import "../styles/footer.css";
import { FaInstagram, FaTiktok } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-slogan">Noomade — par et pour les étudiants</p>
        <div className="footer-socials">
          <a href="https://www.instagram.com/noomad.e/?hl=fr" target="_blank" rel="noreferrer" aria-label="Instagram">
            <FaInstagram />
          </a>
          <a href="https://www.tiktok.com/@noomad.e?lang=fr" target="_blank" rel="noreferrer" aria-label="TikTok">
            <FaTiktok />
          </a>
        </div>
      </div>

      <div className="footer-links">
        <a href="#">Mentions légales</a>
        <a href="#">Contact</a>
        <a href="#">CGU</a>
      </div>

      <p className="footer-copy">© {new Date().getFullYear()} Noomade. Tous droits réservés.</p>
    </footer>
  );
};

export default Footer;