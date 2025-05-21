import saladeImg from "../assets/images/recettes/salade.jpg";
import gratinPatateDouceImg from "../assets/images/recettes/gratin_patate_douce.jpg";
import jusCarotteImg from "../assets/images/recettes/jus carote orange.jpg";
import laitAvoineImg from "../assets/images/recettes/lait avoine.jpg";
import mousseChocoImg from "../assets/images/recettes/mousse chocolat.jpg";
import patesChampiImg from "../assets/images/recettes/pates_champignons.jpg";
import rizSauteImg from "../assets/images/recettes/riz_saute_aux_legumes.jpg";
import smoothieFraiseBananeImg from "../assets/images/recettes/smoothie banane fraise.jpg";
import soupeConcombreImg from "../assets/images/recettes/soupe_concombre.jpg";
import tabouleImg from "../assets/images/recettes/taboule.jpg";
import tartePommeImg from "../assets/images/recettes/tarte aux pommes.jpg";
import patesPouletBroco from "../assets/images/recettes/pates broco poulet.jpg";
import lasagnesLegume from "../assets/images/recettes/lasagnes legumes.jpg";
import curryPoisChiche from "../assets/images/recettes/curry pois chiche.jpg";

const recettes = [
  {
    id: 1,
    image: saladeImg,
    titre: "Salade veggie rapide",
    duree: "15 min",
    accroche: "Une salade fraîche et croquante pour les midis pressés.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "Quand j’étais étudiante, je rentrais le midi chez moi en courant. Il me fallait un plat prêt en 15 minutes, et c’est comme ça qu’est née cette salade veggie croquante...",
    ingredients: ["1 concombre", "2 tomates", "100g de quinoa cuit", "1 c.à.s d’huile d’olive", "Jus de citron", "Sel, poivre"],
    instructions: `1. Couper les légumes en petits morceaux.\n2. Mélanger avec le quinoa.\n3. Ajouter l’huile, le citron, le sel et le poivre.\n4. Servir frais.`
  },
  {
    id: 2,
    image: tabouleImg,
    titre: "Taboulé de quinoa",
    duree: "20 min",
    accroche: "Un taboulé frais, riche en protéines végétales.",
    tags: ["vegan", "sans gluten"],
    type: "entrée",
    histoire:"",
    ingredients: ["120g de quinoa", "1 tomate", "1/2 oignon rouge", "Menthe fraîche", "Jus de citron", "Huile d’olive"],
    instructions: `1. Cuire le quinoa.\n2. Hacher la tomate et l'oignon.\n3. Mélanger le tout avec la menthe, l’huile et le citron.`
  },
  {
    id: 3,
    image: soupeConcombreImg,
    titre: "Soupe froide de concombre",
    duree: "10 min",
    accroche: "Idéal pour l’été, léger et désaltérant.",
    tags: ["rapide", "léger"],
    type: "entrée",
    histoire:"",
    ingredients: ["1 concombre", "1 yaourt nature", "Quelques feuilles de menthe", "Sel, poivre"],
    instructions: `1. Mixer tous les ingrédients ensemble.\n2. Servir très frais.`
  },
  {
    id: 4,
    image: gratinPatateDouceImg,
    titre: "Gratin de patates douces",
    duree: "40 min",
    accroche: "Un plat réconfortant et simple à préparer.",
    tags: ["healthy", "sans gluten"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 5,
    image: patesChampiImg,
    titre: "Pâtes aux champignons",
    duree: "25 min",
    accroche: "Une recette crémeuse et savoureuse.",
    tags: ["végétarien"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 6,
    image: rizSauteImg,
    titre: "Riz sauté aux légumes",
    duree: "30 min",
    accroche: "Un classique asiatique revisité en version healthy.",
    tags: ["vegan", "rapide"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 7,
    image: smoothieFraiseBananeImg,
    titre: "Smoothie banane-fraise",
    duree: "5 min",
    accroche: "Un boost d’énergie naturel et sucré.",
    tags: ["boisson", "sucré", "vegan"],
    type: "boisson",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 8,
    image: laitAvoineImg,
    titre: "Lait d’avoine maison",
    duree: "10 min",
    accroche: "Une alternative végétale simple à faire soi-même.",
    tags: ["boisson", "sans lactose"],
    type: "boisson",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 9,
    image: jusCarotteImg,
    titre: "Jus de carotte-orange",
    duree: "5 min",
    accroche: "Vitamines et fraîcheur pour bien commencer la journée.",
    tags: ["boisson", "vitaminé"],
    type: "boisson",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 10,
    image: mousseChocoImg,
    titre: "Mousse au chocolat vegan",
    duree: "15 min",
    accroche: "Crémeuse et intense, sans œufs ni lait.",
    tags: ["dessert", "vegan", "rapide"],
    type: "dessert",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 11,
    image: tartePommeImg,
    titre: "Tarte aux pommes légère",
    duree: "45 min",
    accroche: "Un dessert fruité et peu sucré.",
    tags: ["dessert", "sans sucre"],
    type: "dessert",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 12,
    image: patesPouletBroco,
    titre: "Pâtes au poulet et brocolis",
    duree: "30 min",
    accroche: "Un plat riche en protéines et glucides pour soutenir ta prise de masse.",
    tags: ["prise de masse", "rapide"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 13,
    image: lasagnesLegume,
    titre: "Lasagnes de légumes",
    duree: "50 min",
    accroche: "Des lasagnes savoureuses et sans viande.",
    tags: ["végétarien", "confort food"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 14,
    image: curryPoisChiche,
    titre: "Curry de pois chiches",
    duree: "35 min",
    accroche: "Un plat épicé et nourrissant à base de légumineuses.",
    tags: ["vegan", "sans gluten"],
    type: "plat",
    histoire:"",
    ingredients: [""],
    instructions: ``
  }
];

export default recettes;
