import React from "react";
import "../styles/header.css";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <input type="text" placeholder="Rechercher..." />
      </div>

      <div className="logo">
        <h1>noomade</h1>
      </div>

      <div className="auth-buttons">
        <button className="btn">Inscription</button>
        <button className="btn">Connexion</button>
      </div>
    </header>
  );
};

export default Header;