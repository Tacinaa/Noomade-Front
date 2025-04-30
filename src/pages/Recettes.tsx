import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import saladeImg from "../assets/images/recettes/salade.jpg";
import gratinImg from "../assets/images/recettes/gratin.jpg";
import smoothieImg from "../assets/images/recettes/smoothie.jpg";
import "../styles/recettes.css";

type Recette = {
  id: number;
  image: string;
  titre: string;
  durée: string;
  accroche: string;
  tags: string[];
  type: string;
};

const recettes: Recette[] = [
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
  },
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
  },
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
  },
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
  },
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    durée: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
  },
  {
    id: 2,
    image: gratinImg,
    titre: "Gratin de patates douces",
    durée: "40 min",
    accroche: "Un plat réconfortant et simple à préparer.",
    tags: ["healthy", "sans gluten"],
    type: "plat",
  },
  {
    id: 3,
    image: smoothieImg,
    titre: "Smoothie banane-fraise",
    durée: "5 min",
    accroche: "Un boost d’énergie naturel et sucré.",
    tags: ["boisson", "sucré", "vegan"],
    type: "boisson",
  },
];

const groupByType = (recettes: Recette[]) => {
  return recettes.reduce((acc, recette) => {
    if (!acc[recette.type]) acc[recette.type] = [];
    acc[recette.type].push(recette);
    return acc;
  }, {} as { [key: string]: Recette[] });
};

const Recettes: React.FC = () => {
  const grouped = groupByType(recettes);

  const scrollLeft = (type: string) => {
    const container = document.getElementById(`grid-${type}`);
    if (container) container.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = (type: string) => {
    const container = document.getElementById(`grid-${type}`);
    if (container) container.scrollBy({ left: 300, behavior: "smooth" });
  };

  const [scrollState, setScrollState] = useState<{
    [key: string]: { canScrollLeft: boolean; canScrollRight: boolean };
  }>({});

  const updateScrollState = () => {
    const newState: typeof scrollState = {};
    Object.keys(grouped).forEach((type) => {
      const el = document.getElementById(`grid-${type}`);
      if (el) {
        newState[type] = {
          canScrollLeft: el.scrollLeft > 0,
          canScrollRight: el.scrollLeft + el.clientWidth < el.scrollWidth,
        };
      }
    });
    setScrollState(newState);
  };

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);

    return () => window.removeEventListener("resize", updateScrollState);
  }, [grouped]);

  useEffect(() => {
    const listeners: (() => void)[] = [];

    Object.keys(grouped).forEach((type) => {
      const el = document.getElementById(`grid-${type}`);
      if (el) {
        const onScroll = () => updateScrollState();
        el.addEventListener("scroll", onScroll);
        listeners.push(() => el.removeEventListener("scroll", onScroll));
      }
    });

    return () => {
      listeners.forEach((remove) => remove());
    };
  }, [grouped]);

  return (
    <div className="recettes-container">
      <h2 className="recettes-title">Nos recettes alimentaires</h2>
      {Object.entries(grouped).map(([type, recettes]) => (
        <div key={type} className="recettes-group">
          <h3 className="recettes-subtitle">
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </h3>

          <div className="recettes-scroll-wrapper">
            {scrollState[type]?.canScrollLeft && (
              <button className="scroll-btn left" onClick={() => scrollLeft(type)}>
                ‹
              </button>
            )}

            <div className="recettes-grid" id={`grid-${type}`}>
              {recettes.map((recette) => (
                <RecipeCard key={recette.id} {...recette} />
              ))}
            </div>

            {scrollState[type]?.canScrollRight && (
              <button className="scroll-btn right" onClick={() => scrollRight(type)}>
                ›
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Recettes;