import saladeImg from "../assets/images/recettes/salade.jpg";
import gratinPatateDouceImg from "../assets/images/recettes/gratin_patate_douce.jpg";
import jusCarotteImg from "../assets/images/recettes/jus carote orange.jpg";
import laitAvoineImg from "../assets/images/recette/lait d'avoine.jpg";
import mousseChocoImg from "../assets/images/recettes/mousse chocolat.jpg";
import patesChampiImg from "../assets/images/recettes/pates_champignons.jpg";
import smoothieFraiseBananeImg from "../assets/images/recettes/smoothie banane fraise.jpg";
import soupeConcombreImg from "../assets/images/recettes/soupe_concombre.jpg";
import tabouleImg from "../assets/images/recettes/taboule.jpg";
import tartePommeImg from "../assets/images/recettes/tarte aux pommes.jpg";
import patesPouletBroco from "../assets/images/recettes/pates broco poulet.jpg";
import lasagnesLegume from "../assets/images/recettes/lasagnes legumes.jpg";
import curryPoisChiche from "../assets/images/recettes/curry pois chiche.jpg";

import aubergineMilanaiseImg from "../assets/images/recette/Aubergine à la milanaise et pâtes crème feta pistache.jpg";
import aubergineFriteImg from "../assets/images/recette/Aubergine Frits à la coréenne.jpg";
import burgerAubergineImg from "../assets/images/recette/Burger Aubergine Mozza.jpg";
import chiliConCarneImg from "../assets/images/recette/Chili con carne.jpeg";
import curryPoisChicheImg from "../assets/images/recette/Curry de pois chiche & naan maison.jpeg";
import feuilleteRicotaImg from "../assets/images/recette/Feuilleté Ricotta Pistache.jpg";
import gnochisPestoImg from "../assets/images/recette/Gnocchis au pesto .jpeg";
import gnochiStarImg from "../assets/images/recette/Gnocchis stars tomate-mozza .jpeg";
import hotDogGratineImg from "../assets/images/recette/Hot-dog gratiné au four .jpeg";
import limandePaneeRizImg from "../assets/images/recette/Limande panée et riz.jpeg";
import pizzaMargheritaImg from "../assets/images/recette/Pizza margherita maison + roquette .jpeg";
import pokeBowlImg from "../assets/images/recette/Poke bowl.jpg";
import risottoChorizoImg from "../assets/images/recette/Risotto au chorizo.jpeg";
import risottoPestoImg from "../assets/images/recette/Risotto au pesto Basilic_Menthe.jpg";
import saladeBurattaAbricotImg from "../assets/images/recette/Salade Buratta Abricots grillés Speck.jpg";
import saladeBurrataTomateAvocatImg from "../assets/images/recette/Salade burrata, tomate, avocat, jambon cru.jpeg";
import saladeConcombreFraiseImg from "../assets/images/recette/Salade Concombre Fraise Feta.jpg";
import sushiConcombreSaumonImg from "../assets/images/recette/Sushi Concombre_Saumon_Fromage et Toast crème Avocat_Fromage Frais.jpg";
import toastTomateImg from "../assets/images/recette/Toast Tomate_Mozza Concombre_Feta.jpg";
import rizSauteImg from "../assets/images/recette/riz sauté légume.jpeg";
import saladeEstivalImg from "../assets/images/recette/salade estival.jpeg";

import bananaBreadImg from "../assets/images/recette/banana bread.jpg";
import painPerduImg from "../assets/images/recette/pain perdu.jpg";
import tarteFraiseGlaceChocoImg from "../assets/images/recette/tarte fraise glace choco.jpg";
import cookieBownImg from "../assets/images/recette/cookie bowl.jpg";
import quicheLoraineImg from "../assets/images/recette/quiche loraine.jpg";
import cackeChorizoImg from "../assets/images/recette/cake chorizo.jpg";
import cookieGeantImg from "../assets/images/recette/cookie géant.jpg";
import bananeFlambeImg from "../assets/images/recette/banane flambé.jpg";
import omelleteGourmandeImg from "../assets/images/recette/omellete gourmande.jpg";
import saladeTomateLardonMozzaImg from "../assets/images/recette/salade tomate lardon mozarella.jpg";
import smoothiePamplemousseImg from "../assets/images/recette/Smoothie pamplemouse.jpeg";
import smoothieFraiseImg from "../assets/images/recette/Smoothie fraise.png";
import smoothiePomme from "../assets/images/recette/Smoothie pomme.png";



const recettes = [
  {
    id: 44,
    image: saladeEstivalImg,
    titre: "Salade estivale",
    duree: "15 min",
    accroche: "Une salade fraîche et colorée pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "",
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
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 7,
    image: smoothiePamplemousseImg,
    titre: "Smoothie pamplemousse",
    duree: "8 min",
    accroche: "Un smoothie frais et vitaminé.",
    tags: ["boisson", "rapide"],
    type: "boisson", histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 0,
    image: smoothieFraiseBananeImg,
    titre: "Smoothie banane-fraise",
    duree: "5 min",
    accroche: "Un boost d’énergie naturel et sucré.",
    tags: ["boisson", "sucré", "vegan"],
    type: "boisson",
    histoire: "",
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
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 9,
    image: smoothiePomme,
    titre: "Smoothie à la pomme",
    duree: "5 min",
    accroche: "Un smoothie frais et fruité.",
    tags: ["boisson", "rapide", "frais"],
    type: "boisson",
    histoire: "",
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
    histoire: "",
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
    histoire: "",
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
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  // {
  //   id: 13,
  //   image: lasagnesLegume,
  //   titre: "Lasagnes de légumes",
  //   duree: "50 min",
  //   accroche: "Des lasagnes savoureuses et sans viande.",
  //   tags: ["végétarien", "confort food"],
  //   type: "plat",
  // },
  {
    id: 14,
    image: curryPoisChiche,
    titre: "Curry de pois chiches",
    duree: "35 min",
    accroche: "Un plat épicé et nourrissant à base de légumineuses.",
    tags: ["vegan", "sans gluten"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  }

  ,
  {
    id: 15,
    image: aubergineMilanaiseImg,
    titre: "Aubergine à la milanaise et pâtes crème feta pistache",
    duree: "40 min",
    accroche: "Une recette gourmande et réconfortante.",
    tags: ["végétarien", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 16,
    image: aubergineFriteImg,
    titre: "Aubergine Frits à la coréenne",
    duree: "30 min",
    accroche: "Une recette croustillante et savoureuse.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 17,
    image: burgerAubergineImg,
    titre: "Burger Aubergine Mozza",
    duree: "30 min",
    accroche: "Un burger veggie savoureux et original.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 18,
    image: chiliConCarneImg,
    titre: "Chili con carne",
    duree: "1h",
    accroche: "Un plat épicé et réconfortant.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 19,
    image: curryPoisChicheImg,
    titre: "Curry de pois chiche & naan maison",
    duree: "1h15",
    accroche: "Un plat épicé et nourrissant à base de légumineuses.",
    tags: ["vegan", "sans gluten"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 20,
    image: feuilleteRicotaImg,
    titre: "Feuilleté Ricotta Pistache",
    duree: "30 min",
    accroche: "Un apéritif croustillant et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 21,
    image: gnochisPestoImg,
    titre: "Gnocchis au pesto",
    duree: "25 min",
    accroche: "Un plat rapide et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 22,
    image: gnochiStarImg,
    titre: "Gnocchis stars tomate-mozza",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 23,
    image: hotDogGratineImg,
    titre: "Hot-dog gratiné au four",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 24,
    image: limandePaneeRizImg,
    titre: "Limande panée et riz",
    duree: "30 min",
    accroche: "Un plat savoureux et équilibré.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 25,
    image: pizzaMargheritaImg,
    titre: "Pizza margherita maison + roquette",
    duree: "1h",
    accroche: "Une pizza maison savoureuse et gourmande.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 26,
    image: pokeBowlImg,
    titre: "Poke bowl saumon avocat",
    duree: "30 min",
    accroche: "Un plat frais et équilibré.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 27,
    image: risottoChorizoImg,
    titre: "Risotto au chorizo",
    duree: "40 min",
    accroche: "Un plat crémeux et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 28,
    image: risottoPestoImg,
    titre: "Risotto au pesto Basilic Menthe",
    duree: "40 min",
    accroche: "Un plat crémeux et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 29,
    image: saladeBurattaAbricotImg,
    titre: "Salade Buratta Abricots grillés Speck",
    duree: "20 min",
    accroche:
      "Une salade fraîche et gourmande, parfaite pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 30,
    image: saladeBurrataTomateAvocatImg,
    titre: 'Salade burrata, tomate, avocat, jambon cru',
    duree: '15 min',
    accroche: 'Une salade fraîche et gourmande.',
    tags: ['végétarien', 'rapide'],
    type: 'entrée',
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 31,
    image: saladeConcombreFraiseImg,
    titre: "Salade Concombre Fraise Feta",
    duree: "15 min",
    accroche: "Une salade fraîche et colorée pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 32,
    image: sushiConcombreSaumonImg,
    titre: "Sushi Concombre Saumon Fromage et Toast crème Avocat Fromage Frais",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 33,
    image: toastTomateImg,
    titre: "Toast Tomate Mozza Concombre Feta",
    duree: "15 min",
    accroche: "Un apéritif frais et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },

  {
    id: 34,
    image: bananaBreadImg,
    titre: "Banana bread",
    duree: "1h",
    accroche: "Un gâteau moelleux et savoureux.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 35,
    image: painPerduImg,
    titre: "Pain perdu",
    duree: "10 min",
    accroche: "Un dessert réconfortant et gourmand.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 36,
    image: tarteFraiseGlaceChocoImg,
    titre: "Tarte fraise glace choco",
    duree: "45 min",
    accroche: "Un dessert frais et gourmand.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 37,
    image: cookieBownImg,
    titre: "Cookie bowl",
    duree: "3 min",
    accroche: "Un dessert hyper réconfortant et très rapide.",
    tags: ["dessert", "confort food", "rapide"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 38,
    image: quicheLoraineImg,
    titre: "Quiche loraine façon NooMade",
    duree: "1h",
    accroche: "Une quiche savoureuse et réconfortante.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },

  {
    id: 39,
    image: cackeChorizoImg,
    titre: "Cake chorizo",
    duree: "1h",
    accroche: "Un cake salé savoureux et réconfortant.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 40,
    image: cookieGeantImg,
    titre: "Cookie géant",
    duree: "15 min",
    accroche: "Un énorme cookie moelleux et savoureux idéal pour la team NooMade.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },

  {
    id: 41,
    image: bananeFlambeImg,
    titre: "Banane flambée",
    duree: "10 min",
    accroche: "Un dessert rapide et savoureux.",
    tags: ["dessert", "rapide"],
    type: "dessert",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 42,
    image: omelleteGourmandeImg,
    titre: "Omelette gourmande fromagère",
    duree: "15 min",
    accroche: "Une omelette hyper savoureuse et plaisant aux amateurs de brie.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 43,
    image: saladeTomateLardonMozzaImg,
    titre: "Salade tomate lardon mozzarella",
    duree: "15 min",
    accroche: "Une salade gourmande et savoureuse.",
    tags: ["entrée", "healthy"],
    type: "entrée",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },
  {
    id: 44,
    image: smoothieFraiseImg,
    titre: "Smoothie fraise",
    duree: "10 min",
    accroche: "Un smoothie frais et fruité.",
    tags: ["boisson", "rapide", "frais"],
    type: "boisson",
    histoire: "",
    ingredients: [""],
    instructions: ``
  },

];

export default recettes;
