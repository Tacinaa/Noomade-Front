import React, { useEffect, useState } from "react";
import TrendCard from "../components/TrendCard";
import "../styles/tendances.css";

// Images d'exemple (à remplacer par vos propres images)
import imgVoyage1 from "../assets/images/recettes/gratin_patate_douce.jpg";
import imgVoyage2 from "../assets/images/recettes/jus carote orange.jpg";
import imgNature1 from "../assets/images/recettes/lait avoine.jpg";
import imgNature2 from "../assets/images/recettes/mousse chocolat.jpg";

type Tendance = {
    id: number;
    image: string;
    titre: string;
    date: string;
    description: string;
    categorie: string;
};

const tendances: Tendance[] = [
    {
        id: 1,
        image: imgVoyage1,
        titre: "Les destinations éco-responsables en vogue",
        date: "15 Mars 2024",
        description: "Découvrez les destinations qui allient tourisme et respect de l'environnement. Des voyages qui ont du sens !",
        categorie: "Voyage",
    },
    {
        id: 2,
        image: imgNature1,
        titre: "Jardinage urbain : la nouvelle tendance",
        date: "12 Mars 2024",
        description: "Le jardinage en ville prend de l'ampleur. Comment créer son petit coin de verdure en milieu urbain ?",
        categorie: "Nature",
    },
    {
        id: 3,
        image: imgVoyage2,
        titre: "Voyager autrement : le slow travel",
        date: "10 Mars 2024",
        description: "Le slow travel gagne en popularité. Une nouvelle façon de voyager qui privilégie la qualité à la quantité.",
        categorie: "Voyage",
    },
    {
        id: 4,
        image: imgNature2,
        titre: "Biodiversité : agir au quotidien",
        date: "8 Mars 2024",
        description: "Des gestes simples pour préserver la biodiversité près de chez soi. Découvrez comment contribuer à la protection de la nature.",
        categorie: "Nature",
    },
];

const groupByCategorie = (tendances: Tendance[]) => {
    return tendances.reduce((acc, tendance) => {
        if (!acc[tendance.categorie]) acc[tendance.categorie] = [];
        acc[tendance.categorie].push(tendance);
        return acc;
    }, {} as { [key: string]: Tendance[] });
};

const Tendances: React.FC = () => {
    const grouped = groupByCategorie(tendances);

    const scrollLeft = (categorie: string) => {
        const container = document.getElementById(`grid-${categorie}`);
        if (container) container.scrollBy({ left: -300, behavior: "smooth" });
    };

    const scrollRight = (categorie: string) => {
        const container = document.getElementById(`grid-${categorie}`);
        if (container) container.scrollBy({ left: 300, behavior: "smooth" });
    };

    const [scrollState, setScrollState] = useState<{
        [key: string]: { canScrollLeft: boolean; canScrollRight: boolean };
    }>({});

    const updateScrollState = () => {
        const newState: typeof scrollState = {};
        Object.keys(grouped).forEach((categorie) => {
            const el = document.getElementById(`grid-${categorie}`);
            if (el) {
                newState[categorie] = {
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

        Object.keys(grouped).forEach((categorie) => {
            const el = document.getElementById(`grid-${categorie}`);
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
        <div className="tendances-container">
            <h2 className="tendances-title">Les Tendances du Moment</h2>
            {Object.entries(grouped).map(([categorie, tendances]) => (
                <div key={categorie} className="tendances-group">
                    <h3 className="tendances-subtitle">
                        {categorie}
                    </h3>

                    <div className="tendances-scroll-wrapper">
                        {scrollState[categorie]?.canScrollLeft && (
                            <button className="scroll-btn left" onClick={() => scrollLeft(categorie)}>
                                ‹
                            </button>
                        )}

                        <div className="tendances-grid" id={`grid-${categorie}`}>
                            {tendances.map((tendance) => (
                                <TrendCard key={tendance.id} {...tendance} />
                            ))}
                        </div>

                        {scrollState[categorie]?.canScrollRight && (
                            <button className="scroll-btn right" onClick={() => scrollRight(categorie)}>
                                ›
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Tendances;