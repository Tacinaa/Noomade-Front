import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";
import "../styles/recettes.css";
import saladeImg from "../assets/images/recettes/salade.jpg";
import gratinPatateDouceImg from "../assets/images/recettes/gratin_patate_douce.jpg"
import jusCarotteImg from "../assets/images/recettes/jus carote orange.jpg"
import laitAvoineImg from "../assets/images/recettes/lait avoine.jpg"
import mousseChocoImg from "../assets/images/recettes/mousse chocolat.jpg"
import patesChampiImg from "../assets/images/recettes/pates_champignons.jpg"
import rizSauteImg from "../assets/images/recettes/riz_saute_aux_legumes.jpg"
import smoothieFraiseBananeImg from "../assets/images/recettes/smoothie banane fraise.jpg"
import soupeConcombreImg from "../assets/images/recettes/soupe_concombre.jpg"
import tabouleImg from "../assets/images/recettes/taboule.jpg"
import tartePommeImg from "../assets/images/recettes/tarte aux pommes.jpg"
import patesPouletBroco from "../assets/images/recettes/pates broco poulet.jpg"
import lasagnesLegume from "../assets/images/recettes/lasagnes legumes.jpg"
import curryPoisChiche from "../assets/images/recettes/curry pois chiche.jpg"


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
      id: 2,
      image: tabouleImg,
      titre: "Taboulé de quinoa",
      durée: "20 min",
      accroche: "Un taboulé frais, riche en protéines végétales.",
      tags: ["vegan", "sans gluten"],
      type: "entrée",
    },
    {
      id: 3,
      image: soupeConcombreImg,
      titre: "Soupe froide de concombre",
      durée: "10 min",
      accroche: "Idéal pour l’été, léger et désaltérant.",
      tags: ["rapide", "léger"],
      type: "entrée",
    },
    {
      id: 4,
      image: gratinPatateDouceImg,
      titre: "Gratin de patates douces",
      durée: "40 min",
      accroche: "Un plat réconfortant et simple à préparer.",
      tags: ["healthy", "sans gluten"],
      type: "plat",
    },
    {
      id: 5,
      image: patesChampiImg,
      titre: "Pâtes aux champignons",
      durée: "25 min",
      accroche: "Une recette crémeuse et savoureuse.",
      tags: ["végétarien"],
      type: "plat",
    },
    {
      id: 6,
      image: rizSauteImg,
      titre: "Riz sauté aux légumes",
      durée: "30 min",
      accroche: "Un classique asiatique revisité en version healthy.",
      tags: ["vegan", "rapide"],
      type: "plat",
    },
    {
      id: 7,
      image: smoothieFraiseBananeImg,
      titre: "Smoothie banane-fraise",
      durée: "5 min",
      accroche: "Un boost d’énergie naturel et sucré.",
      tags: ["boisson", "sucré", "vegan"],
      type: "boisson",
    },
    {
      id: 8,
      image: laitAvoineImg,
      titre: "Lait d’avoine maison",
      durée: "10 min",
      accroche: "Une alternative végétale simple à faire soi-même.",
      tags: ["boisson", "sans lactose"],
      type: "boisson",
    },
    {
      id: 9,
      image: jusCarotteImg,
      titre: "Jus de carotte-orange",
      durée: "5 min",
      accroche: "Vitamines et fraîcheur pour bien commencer la journée.",
      tags: ["boisson", "vitaminé"],
      type: "boisson",
    },
    {
      id: 10,
      image: mousseChocoImg,
      titre: "Mousse au chocolat vegan",
      durée: "15 min",
      accroche: "Crémeuse et intense, sans œufs ni lait.",
      tags: ["dessert", "vegan", "rapide"],
      type: "dessert",
    },
    {
      id: 11,
      image: tartePommeImg,
      titre: "Tarte aux pommes légère",
      durée: "45 min",
      accroche: "Un dessert fruité et peu sucré.",
      tags: ["dessert", "sans sucre"],
      type: "dessert",
    },
    {
        id: 14,
        image: patesPouletBroco,
        titre: "Pâtes au poulet et brocolis",
        durée: "30 min",
        accroche: "Un plat riche en protéines et glucides pour soutenir ta prise de masse.",
        tags: ["prise de masse", "rapide"],
        type: "plat",
      },      
    {
        id: 12,
        image: lasagnesLegume,
        titre: "Lasagnes de légumes",
        durée: "50 min",
        accroche: "Des lasagnes savoureuses et sans viande.",
        tags: ["végétarien", "confort food"],
        type: "plat",
      },
      {
        id: 13,
        image: curryPoisChiche,
        titre: "Curry de pois chiches",
        durée: "35 min",
        accroche: "Un plat épicé et nourrissant à base de légumineuses.",
        tags: ["vegan", "sans gluten"],
        type: "plat",
      }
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