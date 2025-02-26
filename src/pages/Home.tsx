import React from "react";
import "../styles/home.css";

const Home: React.FC = () => {
  return (
    <div className="home-container">
      <h1>Bienvenue sur Noomade</h1>
      <p>Le guide de recettes par des étudiants, pour des étudiants.</p>

      <div className="buttons-container">
        <button className="btn">Tendance</button>
        <button className="btn">Recettes</button>
        <button className="btn">Droguerie</button>
        <button className="btn">Cosmétique</button>
      </div>
    </div>
  );
};

export default Home;