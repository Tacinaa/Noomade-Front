import React, { useEffect, useState, useMemo } from "react";
import RecipeCard from "../components/RecipeCard";
import "../styles/recettes.css";
import recettesData from "../data/recettesData";

type Recette = {
  id: number;
  image: string;
  titre: string;
  duree: string;
  accroche: string;
  tags: string[];
  type: string;
  histoire: string;
  ingredients: string[];
  instructions: string;
  note: number;
  tips?: string[];
};

const desiredOrder = ["plat", "entrée", "dessert", "boisson"];

const groupByType = (recettes: Recette[]) => {
  const grouped = recettes.reduce((acc, recette) => {
    if (!acc[recette.type]) acc[recette.type] = [];
    acc[recette.type].push(recette);
    return acc;
  }, {} as { [key: string]: Recette[] });

  // Object.keys(grouped).forEach(type => {
  //   grouped[type].sort((a, b) => b.id - a.id);
  // });

  return grouped;
};

const Recettes: React.FC = () => {
  const grouped = useMemo(() => {
    const rawGrouped = groupByType(recettesData);
    const sortedGrouped: { [key: string]: Recette[] } = {};

    desiredOrder.forEach(type => {
      if (rawGrouped[type]) {
        sortedGrouped[type] = rawGrouped[type];
      }
    });

    return sortedGrouped;
  }, []);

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
  }, []);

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
