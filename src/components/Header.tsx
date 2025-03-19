import React from "react";
import "../styles/header.css";
import logo from "../assets/logo.svg"

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <input type="text" placeholder="Rechercher..." />
      </div>

      <div className="logo">
        <img src={logo} alt="Noomade Logo" className="logo-img" />
        {/* <h1>noomade</h1> */}
      </div>

      <div className="auth-buttons">
        <button className="btn">Inscription</button>
        <button className="btn">Connexion</button>
      </div>
    </header>
  );
};

export default Header;