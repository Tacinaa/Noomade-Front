import React from "react";
import RecipeCard from "../components/RecipeCard";
import saladeImg from "../assets/images/recettes/salade.jpg";
import gratinImg from "../assets/images/recettes/gratin.jpg";
import smoothieImg from "../assets/images/recettes/smoothie.jpg";

const recettes = [
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
  },
  {
    id: 2,
    image: gratinImg,
    titre: "Gratin de patates douces",
    durée: "40 min",
    accroche: "Un plat réconfortant et simple à préparer.",
    tags: ["healthy", "sans gluten"],
  },
  {
    id: 3,
    image: smoothieImg,
    titre: "Smoothie banane-fraise",
    durée: "5 min",
    accroche: "Un boost d’énergie naturel et sucré.",
    tags: ["boisson", "sucré", "vegan"],
  },
];

const Recettes: React.FC = () => {
  return (
    <div className="recettes-container">
      <h2 className="recettes-title">Nos recettes</h2>
      <div className="recettes-grid">
        {recettes.map((recette) => (
          <RecipeCard key={recette.id} {...recette} />
        ))}
      </div>
    </div>
  );
};

export default Recettes;