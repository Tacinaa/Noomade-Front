import React, { useEffect, useState } from "react";
import TrendCard from "../components/TrendCard";
import "../styles/tendances.css";
import CommentSection, { Comment } from "../components/CommentSection";
import { useLocation } from "react-router-dom";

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
    comments: Comment[];
};

export const tendances: Tendance[] = [
    {
        id: 1,
        image: imgNature1,
        titre: "Jardinage urbain : la nouvelle tendance",
        date: "12 Mars 2024",
        description: "Le jardinage en ville prend de l'ampleur. Comment créer son petit coin de verdure en milieu urbain ?",
        categorie: "Nature",
        comments: [],
    },
    {
        id: 2,
        image: imgVoyage2,
        titre: "🏠 Ce que j'aurais kiffé savoir avant de me lancer en solo",
        date: "20 Mai 2025",
        description: `Vivre seule, c'est un peu comme une série Netflix : tu passes de scènes épiques à des épisodes "galère", entre fierté d'avoir monté un meuble IKEA et soirées à parler à ta plante verte. Si tu t'apprêtes à plonger dans la vie solo, ou que tu viens juste de sauter le pas, voici le kit de survie que j'aurais aimé recevoir avant de devenir mon propre coloc.

🍝 Cuisine : Adieu pâtes au ketchup, bonjour chef(fe) improvisée

Premier face-à-face avec une casserole : panique à bord. Spoiler : réchauffer une pizza au micro-ondes, ça ne compte pas comme "cuisiner". Et les pâtes au ketchup tous les soirs, ça finit par te casser le moral (et le bide).

Ce que j'ai capté :
• Préparer tes repas à l'avance, c'est la base : tu gagnes du temps, des sous, et tu te prends moins la tête.
• Avoir 4-5 recettes "sauvetage" (genre riz sauté, curry, omelette, wraps) suffit pour survivre et impressionner tes potes.
• Pas besoin d'un matos de chef : deux casseroles et un couteau, et tu peux déjà régaler.
• Manger un plat que t'as cuisiné toi-même, même simple, c'est la victoire du jour.

📝 Astuce : note-toi 10 recettes faciles à refaire sans réfléchir, histoire de ne jamais être à court d'idées.

💰 Argent : du millionnaire du 1er au "j'ai plus rien" du 15

Début du mois : tu te sens riche. Dix jours plus tard, tu cherches où est passé ton fric (spoiler : dans les snacks, cafés et applis).

Ce que j'ai pigé :
• Les petites dépenses invisibles, c'est le piège. Un café ici, une livraison là… et bim, le compte fond.
• Faire un mini budget (même à l'arrache) t'évite de finir en mode pâtes nature.
• Faire les courses sans liste = mission suicide, surtout si t'as faim.

📝 Astuce : fais un budget en 3 colonnes (logement, bouffe, extras) et mets de côté, même si c'est 10€.`,
        categorie: "Nouveautés",
        comments: [],
    },
    {
        id: 3,
        image: imgNature2,
        titre: "🫕 Cuisiner avec ses colocs : 5 idées de repas à faire ensemble (sans embrouille !)",
        date: "8 Janvier 2025",
        description: `Vivre en coloc, c'est bien plus que partager un appart : c'est des fous rires, des galères… et surtout des bons petits plats à plusieurs. Se retrouver en cuisine, ça peut vite devenir le QG de la maison : on papote, on goûte, on apprend, et surtout, on fait des économies. Mais pour éviter que ça ne tourne à la guerre du torchon, mieux vaut miser sur des recettes simples et des règles claires. Prêt·e à transformer la cuisine en terrain de jeu ? Suis le guide !

        👥 Pourquoi cuisiner en coloc, c'est carrément cool

        • Ambiance garantie : rien de tel que de préparer à manger ensemble pour se marrer et tisser des liens.
        • Porte-monnaie content : cuisiner à plusieurs, c'est moins cher pour tout le monde.
        • Zéro gâchis : les restes du frigo deviennent des festins collectifs.
        • Découvertes assurées : chaque coloc a ses astuces et ses recettes secrètes à partager.
        • Attention quand même : pour éviter les prises de bec, quelques règles d'or à respecter…

        ⚖️ 4 règles pour cuisiner ensemble sans drama

        • Optez pour des recettes simples et rapides : on n'est pas dans Top Chef, le but c'est de kiffer, pas d'y passer la soirée.
        • Faites la liste des courses ensemble : histoire d'éviter le moment gênant où il manque le fromage.
        • Répartissez les rôles : qui coupe, qui surveille la cuisson, qui met la table, qui gère la playlist ?
        • Vaisselle : chacun son tour ou tous ensemble en mode karaoké, mais pas de passager clandestin !

        🍽️ 5 idées de repas qui cartonnent en coloc

     🌮 Tacos maison à composer soi-même:

   • Chacun pioche ce qu'il veut : végé, carnivore, cheese addict… tout le monde s'y retrouve.
   • Budget : 1,50 à 2€ par personne
    • Il te faut : tortillas, haricots rouges, maïs, oignons, tomates, sauce yaourt ou guac, et tout ce qui traîne dans le frigo.

    🍛 Curry de légumes ou dhal de lentilles

   • Vegan, nourrissant, économique, et parfait pour remplir les ventres affamés.
   • Budget : 1€ par personne
   • Il te faut : lentilles corail, lait de coco, légumes (carottes, patates, oignons), épices (curry, curcuma).

    🍕 Pizza maison (pâte toute prête, pas de prise de tête)

   • Chacun choisit ses toppings, ambiance pizzeria à la maison.
   • Budget : 1,50 à 2€ par personne
   • Il te faut : pâte à pizza, sauce tomate, fromage râpé, légumes, restes de viande ou tofu.

    🍲 Soupe géante + croque-monsieur

   • Parfait pour les soirées cocooning, rapide et réconfortant.
   • Budget : 1,20€ par personne
   • Il te faut : légumes à mixer (carottes, courgettes, patates), pain, fromage, un peu de lait pour la béchamel.

    🍜 Wok participatif

   • Tout le monde met la main à la pâte, cuisson express, résultat healthy.
   • Budget : 1,50€ par personne
   • Il te faut : nouilles ou riz, légumes variés, sauce soja, gingembre, œufs ou tofu.

   💰 Tips bonus pour éviter les embrouilles de sous
   • Utilisez une appli comme Splitwise ou Tricount pour les comptes.
   • Mettez en place une cagnotte courses (genre 5€/semaine chacun).
   • Instaurez la "boîte à restes" dans le frigo : tout ce qui traîne, on partage !

💬 Cuisiner ensemble, c'est Le truc pour transformer une coloc en vraie maison. Pas besoin de matos de pro ni de casser la tirelire : juste un peu d'organisation, une bonne dose de bonne humeur… et une sauce tomate maison qui déchire.

📢 Et toi, c'est quoi ton plat star à faire avec tes colocs ? Balance en commentaire ou tague-nous sur Insta avec #CuisineNoomade !

        `,
        categorie: "Les trois derniers mois",
        comments: [],
    },
];

const Tendances: React.FC = () => {
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const articleId = searchParams.get('article');
    const [selectedTendance, setSelectedTendance] = useState<Tendance | null>(null);
    const [tendancesState, setTendancesState] = useState<Tendance[]>(tendances);

    useEffect(() => {
        if (articleId) {
            const article = tendancesState.find(t => t.id === parseInt(articleId));
            if (article) {
                setSelectedTendance(article);
            }
        }
    }, [articleId, tendancesState]);

    const handleAddComment = (tendanceId: number, newComment: Omit<Comment, 'id' | 'date'>) => {
        setTendancesState(prevTendances => {
            return prevTendances.map(tendance => {
                if (tendance.id === tendanceId) {
                    return {
                        ...tendance,
                        comments: [
                            ...tendance.comments,
                            {
                                id: tendance.comments.length + 1,
                                ...newComment,
                                date: new Date().toLocaleDateString()
                            }
                        ]
                    };
                }
                return tendance;
            });
        });
    };

    const groupByCategorie = (tendances: Tendance[]) => {
        return tendances.reduce((acc, tendance) => {
            if (!acc[tendance.categorie]) acc[tendance.categorie] = [];
            acc[tendance.categorie].push(tendance);
            return acc;
        }, {} as { [key: string]: Tendance[] });
    };

    const grouped = groupByCategorie(tendancesState);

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
                const currentState = scrollState[categorie];
                const newScrollState = {
                    canScrollLeft: el.scrollLeft > 0,
                    canScrollRight: el.scrollLeft + el.clientWidth < el.scrollWidth,
                };
                
                if (!currentState || 
                    currentState.canScrollLeft !== newScrollState.canScrollLeft || 
                    currentState.canScrollRight !== newScrollState.canScrollRight) {
                    newState[categorie] = newScrollState;
                } else {
                    newState[categorie] = currentState;
                }
            }
        });
        
        if (Object.keys(newState).length > 0) {
            setScrollState(newState);
        }
    };

    useEffect(() => {
        updateScrollState();
        
        const handleResize = () => {
            requestAnimationFrame(updateScrollState);
        };
        
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const listeners: (() => void)[] = [];

        Object.keys(grouped).forEach((categorie) => {
            const el = document.getElementById(`grid-${categorie}`);
            if (el) {
                const onScroll = () => {
                    requestAnimationFrame(updateScrollState);
                };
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
            <h2 className="tendances-title">Bienvenue sur le blog de Noomade</h2>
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
                                <TrendCard 
                                    key={tendance.id} 
                                    {...tendance} 
                                    onClick={() => setSelectedTendance(tendance)}
                                />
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
            {selectedTendance && (
                <div className="modal-overlay" onClick={() => setSelectedTendance(null)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setSelectedTendance(null)}>×</button>
                        <h2>{selectedTendance.titre}</h2>
                        <img src={selectedTendance.image} alt={selectedTendance.titre} />
                        <p className="modal-date">{selectedTendance.date}</p>
                        <div className="modal-description" style={{ whiteSpace: 'pre-line' }}>{selectedTendance.description}</div>
                        <div className="comments-container">
                            <CommentSection
                                comments={selectedTendance.comments}
                                onAddComment={(comment) => handleAddComment(selectedTendance.id, comment)}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Tendances;