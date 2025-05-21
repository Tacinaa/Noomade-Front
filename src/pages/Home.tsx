import React, { useRef } from "react";
import "../styles/home.css";
import tendanceImg from "../assets/images/bannieres/tendances.png";
import recettesImg from "../assets/images/bannieres/recettes.png";
import droguerieImg from "../assets/images/bannieres/droguerie.png";
import cosmetiqueImg from "../assets/images/bannieres/cosmetique.png";
import { Link } from "react-router-dom";
import TrendCard from "../components/TrendCard";
import { tendances } from "./Tendances";

const Home: React.FC = () => {

  const cardsRef = useRef<HTMLDivElement>(null);

  const scrollToCards = () => {
    cardsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (

    <div className="home-container">
      <div className="hero">
        <div className="hero-text">
          <h1>Le guide de recettes par des étudiants, pour des étudiants</h1>
          <button className="hero-btn" onClick={scrollToCards}>
            <span> Découvrir → </span>
          </button>
          </div>
      </div>

      <div ref={cardsRef} className="cards-container">
        <Link to="/tendances" className="card">
          <img src={tendanceImg} alt="Tendances" />
          <span>Tendances</span>
        </Link>

        <Link to="/alimentaire" className="card">
          <img src={recettesImg} alt="Recettes" />
          <span>Alimentaire</span>
        </Link>

        <Link to="/droguerie" className="card">
          <img src={droguerieImg} alt="Drogueries" />
          <span>Drogueries</span>
        </Link>

        <Link to="/cosmetiques" className="card">
          <img src={cosmetiqueImg} alt="Cosmétiques" />
          <span>Cosmétiques</span>
        </Link>
      </div>

      <div className="home-trends-section">
        <h2>Articles récents</h2>
        <div className="home-trends-grid">
          {tendances.map((tendance) => (
            <Link key={tendance.id} to={`/articles?article=${tendance.id}`}>
              <TrendCard {...tendance} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;