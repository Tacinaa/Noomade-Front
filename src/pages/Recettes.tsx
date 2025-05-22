import React, { useEffect, useState, useMemo } from "react";
import RecipeCard from "../components/RecipeCard";
import "../styles/recettes.css";
import recettesData from "../data/recettesData";
import { FaSearch } from "react-icons/fa";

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

const desiredOrder = ["entrée", "plat", "dessert", "boisson"];

const filters = {
  Regime: ["Végétarien", "Vegan"],
  Budget: ["Petit budget", "Budget moyen", "Budget élevé"],
  Difficulte: ["Simple", "Moyen", "Difficile"],
  Alimentation: ["Léger", "Sans gluten", "Prise de masse", "Vitaminé", "Sucré", "Sans lactose", "Peu sucré"],
};

const groupByType = (recettes: Recette[]) => {
  const grouped = recettes.reduce((acc, recette) => {
    if (!acc[recette.type]) acc[recette.type] = [];
    acc[recette.type].push(recette);
    return acc;
  }, {} as { [key: string]: Recette[] });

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

  const [searchTerm, setSearchTerm] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const [selectedTags, setSelectedTags] = useState<{
    [category: string]: string[];
  }>({
    Regime: [],
    Budget: [],
    Difficulte: [],
    Alimentation: [],
  });

  const toggleTag = (category: string, tag: string) => {
    setSelectedTags((prev) => {
      const alreadySelected = prev[category].includes(tag);
      const updated = alreadySelected
        ? prev[category].filter((t) => t !== tag)
        : [...prev[category], tag];
      return { ...prev, [category]: updated };
    });
  };

  const matchesFilters = (recette: Recette) => {
    const tagSet = recette.tags.map((t) => t.toLowerCase());

    return Object.entries(selectedTags).every(([category, selected]) => {
      if (selected.length === 0) return true;

      if (category === "Regime") {
        return selected.some((tag) => {
          if (tag === "Végétarien") return tagSet.includes("végétarien") || tagSet.includes("vegan");
          if (tag === "Vegan") return tagSet.includes("vegan");
          return false;
        });
      }

      if (category === "Alimentation") {
        return selected.every((tag) => tagSet.includes(tag.toLowerCase()));
      }

      return selected.some((tag) => tagSet.includes(tag.toLowerCase()));
    });
  };

  const matchesSearch = (recette: Recette) =>
    recette.titre.toLowerCase().includes(searchTerm.toLowerCase());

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
    return () => listeners.forEach((remove) => remove());
  }, [grouped]);

  return (
    <div className="recettes-container">
      <h2 className="recettes-title">Nos recettes alimentaires</h2>

      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Rechercher..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <p className="filterActivate" onClick={() => setShowFilters((prev) => !prev)}>
        {showFilters ? "- de critères..." : "+ de critères..."}
      </p>

      {/* Filtres */}
      {showFilters && (
        <div className="filters-container flex gap-4 justify-between">
          {Object.entries(filters).map(([category, tags]) => (
            <div key={category} className="filter-block">
              <label className="filter-name block font-semibold text-md mb-2">
                {category}
              </label>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => {
                  const isActive = selectedTags[category]?.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleTag(category, tag)}
                      className={`btn-tag ${isActive ? "filter-tag-active" : ""}`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {Object.entries(grouped).map(([type, recettes]) => {
        const filtered = recettes
          .filter(matchesSearch)
          .filter((recette) => (showFilters ? matchesFilters(recette) : true));

        if (filtered.length === 0) return null;

        return (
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
                {filtered.map((recette) => (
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
        );
      })}
    </div>
  );
};

export default Recettes;
