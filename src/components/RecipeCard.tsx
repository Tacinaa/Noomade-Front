import React from "react";
import { Link } from "react-router-dom";
import "../styles/recipeCard.css";

type RecipeCardProps = {
  id: number;
  image: string;
  titre: string;
  durée: string;
  accroche: string;
  tags: string[];
};

const RecipeCard: React.FC<RecipeCardProps> = ({
  id,
  image,
  titre,
  durée,
  accroche,
  tags,
}) => {
  return (
    <Link to={`/recette/${id}`} className="recipe-card">
      <img src={image} alt={titre} className="recipe-image" />
      <div className="recipe-content">
        <h3 className="recipe-title">{titre}</h3>
        <p className="recipe-time">{durée}</p>
        <p className="recipe-accroche">{accroche}</p>
        <div className="recipe-tags">
          {tags.map((tag, index) => (
            <span className="recipe-tag" key={index}>
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
};

export default RecipeCard;