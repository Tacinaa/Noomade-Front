import React from "react";
import { useParams, Link } from "react-router-dom";
import recettes from "../data/recettesData";
import RecipeCard from "../components/RecipeCard";
import "../styles/ficheRecette.css";
import { FaClock } from "react-icons/fa";
import StarRating from "../components/StarRating";

const FicheRecette: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const recette = recettes.find(r => r.id === Number(id));

  if (!recette) {
    return <div className="fiche-recette-container">Recette introuvable.</div>;
  }

  const getSuggestions = () => {
  const otherRecettes = recettes.filter(r => r.id !== recette.id);

  const scored = otherRecettes.map(r => {
    const commonTags = r.tags.filter(tag => recette.tags.includes(tag)).length;
    return { ...r, score: commonTags };
  });

  const sorted = scored
    .sort(() => Math.random() - 0.5)
    .sort((a, b) => b.score - a.score);

  return sorted.slice(0, 4);
};

const suggestions = getSuggestions();

  return (
    <div className="fiche-recette-container">
      <Link to="/alimentaire" className="fiche-retour">← Retour aux recettes</Link>
      <h2 className="fiche-titre">{recette.titre}</h2>
      <img src={recette.image} alt={recette.titre} className="fiche-image" />
      <p className="fiche-duree">
        <FaClock className="icon-clock" /> {recette.duree}
    </p>
    <StarRating note={recette.note ?? 0}/>

      <div className="fiche-tags">
        {recette.tags.map((tag, index) => (
          <span key={index} className="fiche-tag">{tag}</span>
        ))}
      </div>

      <h3 className="fiche-section-title">{recette.accroche}</h3>
      <p className="fiche-histoire">{recette.histoire}</p>

      <h3 className="fiche-section-title">Ingrédients</h3>
      <ul className="fiche-ingredients">
        {recette.ingredients.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <h3 className="fiche-section-title">Préparation</h3>
      <p className="fiche-instructions">{recette.instructions}</p>
      <br/>

      {suggestions.length > 0 && (
        <>
          <h3 className="fiche-suggestions-title">Tu pourrais aussi aimer :</h3>
          <div className="fiche-suggestions-wrapper">
            <div className="fiche-suggestions">
                {suggestions.map(s => (
                <RecipeCard key={s.id} {...s} />
                ))}
            </div>
        </div>

        </>
      )}
    </div>
  );
};

export default FicheRecette;