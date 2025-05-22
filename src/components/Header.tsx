import React from "react";
import { NavLink } from "react-router-dom";
import "../styles/header.css";
import logo from "../assets/images/logos/logo.svg";
// import { FaSearch } from "react-icons/fa";

const Header: React.FC = () => {
  return (
    <header className="header">
      {/* <div className="search-bar">
        <FaSearch className="search-icon" />
        <input type="text" placeholder="Rechercher..." />
      </div> */}

      <div className="logo">
        <a href="/">
          <img src={logo} alt="Noomade Logo" className="logo-img" />
        </a>
      </div>

      <nav className="nav-links">
        <NavLink to="/tendances" className={({ isActive }) => isActive ? "active-link" : ""}>
          Tendances
        </NavLink>
        <NavLink to="/alimentaire" className={({ isActive }) => isActive ? "active-link" : ""}>
          Alimentaire
        </NavLink>
        <NavLink to="/droguerie" className={({ isActive }) => isActive ? "active-link" : ""}>
          Droguerie
        </NavLink>
        <NavLink to="/cosmetiques" className={({ isActive }) => isActive ? "active-link" : ""}>
          Cosmétiques
        </NavLink>
      </nav>

      <div className="auth-buttons">
        <button className="btn btn-outline">Connexion</button>
        <button className="btn btn-filled">Inscription</button>
      </div>
    </header>
  );
};

export default Header;