import React from "react";
import { NavLink, Link } from "react-router-dom";
import "../styles/header.css";
import logo from "../assets/logo.svg";

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="search-bar">
        <input type="text" placeholder="Rechercher..." />
      </div>

      <div className="logo">
        <Link to="/">
        <img src={logo} alt="Noomade Logo" className="logo-img" />
        </Link>
      </div>

      <nav className="nav-links">
        <NavLink to="/tendances" className={({ isActive }) => isActive ? "active-link" : ""}>
          Tendances
        </NavLink>
        <NavLink to="/recettes" className={({ isActive }) => isActive ? "active-link" : ""}>
          Recettes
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