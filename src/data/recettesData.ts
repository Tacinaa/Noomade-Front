// import saladeImg from "../assets/images/recettes/salade.jpg";
// import gratinPatateDouceImg from "../assets/images/recettes/gratin_patate_douce.jpg";
// import jusCarotteImg from "../assets/images/recettes/jus carote orange.jpg";
// import laitAvoineImg from "../assets/images/recette/lait d'avoine.jpg";
// import mousseChocoImg from "../assets/images/recettes/mousse chocolat.jpg";
// import patesChampiImg from "../assets/images/recettes/pates_champignons.jpg";
// import smoothieFraiseBananeImg from "../assets/images/recettes/smoothie banane fraise.jpg";
// import soupeConcombreImg from "../assets/images/recettes/soupe_concombre.jpg";
// import tabouleImg from "../assets/images/recettes/taboule.jpg";
// import tartePommeImg from "../assets/images/recettes/tarte aux pommes.jpg";
// import patesPouletBroco from "../assets/images/recettes/pates broco poulet.jpg";
// import lasagnesLegume from "../assets/images/recettes/lasagnes legumes.jpg";
// import curryPoisChiche from "../assets/images/recettes/curry pois chiche.jpg";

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
  // {
  //   id: 1,
  //   image: saladeImg,
  //   titre: "Salade veggie rapide",
  //   duree: "15 min",
  //   accroche: "Une salade fraîche et croquante pour les midis pressés.",
  //   tags: ["végétarien", "rapide"],
  //   type: "entrée",
  //   histoire: "Quand j’étais étudiante, je rentrais le midi chez moi en courant. Il me fallait un plat prêt en 15 minutes, et c’est comme ça qu’est née cette salade veggie croquante...",
  //   ingredients: ["1 concombre", "2 tomates", "100g de quinoa cuit", "1 c.à.s d’huile d’olive", "Jus de citron", "Sel, poivre"],
  //   instructions: `1. Couper les légumes en petits morceaux.\n2. Mélanger avec le quinoa.\n3. Ajouter l’huile, le citron, le sel et le poivre.\n4. Servir frais.`
  // },
  {
    id: 44,
    image: saladeEstivalImg,
    titre: "Salade estivale",
    duree: "15 min",
    accroche: "Une salade fraîche et colorée pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "Cette salade estivale est parfaite pour les journées chaudes. Elle est légère, rafraîchissante et pleine de saveurs.",
    ingredients: ["1 concombre", "2 tomates", "100g de quinoa cuit", "1 c.à.s d’huile d’olive", "Jus de citron", "Sel, poivre"],
    instructions: `1. Couper les légumes en petits morceaux.\n2. Mélanger avec le quinoa.\n3. Ajouter l’huile, le citron, le sel et le poivre.\n4. Servir frais.`
  },
  {
    id: 6,
    image: rizSauteImg,
    titre: "Riz sauté aux légumes",
    duree: "30 min",
    accroche: "Un classique asiatique revisité en version healthy.",
    tags: ["vegan", "rapide"],
    type: "plat",
    histoire: "T’es fauché ? T’as pas le temps ? Et en plus, t’es en manque d’idée ? Ce riz sauté est là pour sauver ton estomac et ton portefeuille.",
    ingredients: ["200g de riz cuit", "1 carotte", "1 courgette", "2 c.à.s de sauce soja", "1 c.à.s d’huile de sésame", "Sel, poivre"],
    instructions: `1. Coupe les légumes en petits morceaux.\n2. Fais chauffer l’huile dans une poêle et fais revenir les légumes.\n3. Ajoute le riz cuit et la sauce soja, mélange bien.\n4. Assaisonne avec du sel et du poivre, et c’est prêt !`
  },
  {
    id: 7,
    image: smoothiePamplemousseImg,
    titre: "Smoothie pamplemousse",
    duree: "8 min",
    accroche: "Un smoothie frais et vitaminé.",
    tags: ["boisson", "rapide"],
    type: "boisson",
    histoire: "Besoin d’un coup de boost avant ton cours de 8h ? Ce smoothie est ton meilleur allié pour démarrer la journée du bon pied.",
    ingredients: ["1 pamplemousse", "1 orange", "1 c.à.s de miel", "Quelques glaçons"],
    instructions: `1. Presse le pamplemousse et l’orange.\n2. Mélange le jus avec le miel.\n3. Ajoute des glaçons et mixe le tout.\n4. Verse dans un verre et savoure !`
  },
  // {
  //   id: 0,
  //   image: smoothieFraiseBananeImg,
  //   titre: "Smoothie banane-fraise",
  //   duree: "5 min",
  //   accroche: "Un boost d’énergie naturel et sucré.",
  //   tags: ["boisson", "sucré", "vegan"],
  //   type: "boisson",
  //   histoire: "T’as un examen dans 10 minutes et zéro énergie ? Ce smoothie te donnera le coup de fouet dont tu as besoin.",
  //   ingredients: ["1 banane", "100g de fraises", "200ml de lait d’amande", "1 c.à.s de sirop d’érable"],
  //   instructions: `1. Coupe la banane et les fraises en morceaux.\n2. Mets tout dans un blender avec le lait d’amande et le sirop d’érable.\n3. Mixe jusqu’à obtenir une texture lisse.\n4. Bois directement ou emporte-le avec toi !`
  // },
  // {
  //   id: 8,
  //   image: laitAvoineImg,
  //   titre: "Lait d’avoine maison",
  //   duree: "10 min",
  //   accroche: "Une alternative végétale simple à faire soi-même.",
  //   tags: ["boisson", "sans lactose"],
  //   type: "boisson",
  //   histoire: "T’as plus de lait pour tes céréales ? Pas de panique, ce lait d’avoine maison est là pour te sauver.",
  //   ingredients: ["50g de flocons d’avoine", "500ml d’eau", "1 c.à.s de sirop d’agave", "1 pincée de sel"],
  //   instructions: `1. Mets les flocons d’avoine et l’eau dans un blender.\n2. Mixe pendant 1 minute.\n3. Filtre le mélange avec une passoire fine ou un torchon propre.\n4. Ajoute le sirop d’agave et le sel, mélange bien.`
  // },
  {
    id: 9,
    image: smoothiePomme,
    titre: "Smoothie à la pomme",
    duree: "5 min",
    accroche: "Un smoothie frais et fruité.",
    tags: ["boisson", "rapide", "frais"],
    type: "boisson",
    histoire: "T’as une pomme qui traîne depuis une semaine ? Transforme-la en un smoothie délicieux et rafraîchissant.",
    ingredients: ["1 pomme", "200ml de jus de pomme", "1 yaourt nature", "1 c.à.s de miel"],
    instructions: `1. Épluche et coupe la pomme en morceaux.\n2. Mets tous les ingrédients dans un blender.\n3. Mixe jusqu’à obtenir une texture lisse.\n4. Verse dans un verre et profite !`
  },
  // {
  //   id: 10,
  //   image: mousseChocoImg,
  //   titre: "Mousse au chocolat vegan",
  //   duree: "15 min",
  //   accroche: "Crémeuse et intense, sans œufs ni lait.",
  //   tags: ["dessert", "vegan", "rapide"],
  //   type: "dessert",
  //   histoire: "Envie de chocolat mais pas de beurre ni d’œufs dans le frigo ? Cette mousse vegan est là pour toi.",
  //   ingredients: ["200g de chocolat noir", "150ml de lait de coco", "1 c.à.s de sucre de coco"],
  //   instructions: `1. Fais fondre le chocolat au bain-marie.\n2. Mélange avec le lait de coco et le sucre.\n3. Verse dans des ramequins et laisse refroidir au frigo pendant 2h.\n4. Déguste avec une cuillère et un grand sourire !`
  // },
  // {
  //   id: 11,
  //   image: tartePommeImg,
  //   titre: "Tarte aux pommes légère",
  //   duree: "45 min",
  //   accroche: "Un dessert fruité et peu sucré.",
  //   tags: ["dessert", "sans sucre"],
  //   type: "dessert",
  //   histoire: "T’as envie d’un dessert mais tu veux éviter le sucre ? Cette tarte aux pommes est parfaite pour toi.",
  //   ingredients: ["1 pâte brisée", "3 pommes", "1 c.à.s de compote de pommes", "1 c.à.c de cannelle"],
  //   instructions: `1. Étale la pâte dans un moule à tarte.\n2. Tartine la compote sur la pâte.\n3. Coupe les pommes en fines tranches et dispose-les sur la compote.\n4. Saupoudre de cannelle et enfourne à 180°C pendant 30 minutes.`
  // },
  // {
  //   id: 12,
  //   image: patesPouletBroco,
  //   titre: "Pâtes au poulet et brocolis",
  //   duree: "30 min",
  //   accroche: "Un plat riche en protéines et glucides pour soutenir ta prise de masse.",
  //   tags: ["prise de masse", "rapide"],
  //   type: "plat",
  //   histoire: "T’as décidé de te mettre à la muscu ? Ces pâtes au poulet et brocolis sont ton nouveau meilleur ami.",
  //   ingredients: ["200g de pâtes", "1 filet de poulet", "100g de brocolis", "1 c.à.s de crème fraîche", "Sel, poivre"],
  //   instructions: `1. Fais cuire les pâtes et les brocolis dans de l’eau bouillante.\n2. Fais revenir le poulet coupé en morceaux dans une poêle.\n3. Mélange les pâtes, les brocolis et le poulet avec la crème fraîche.\n4. Assaisonne et sers chaud.`
  // },

  // {
  //   id: 14,
  //   image: curryPoisChiche,
  //   titre: "Curry de pois chiches",
  //   duree: "35 min",
  //   accroche: "Un plat épicé et nourrissant à base de légumineuses.",
  //   tags: ["vegan", "sans gluten"],
  //   type: "plat",
  //   histoire: "T’as envie de voyager sans bouger de ton appart ? Ce curry de pois chiches te transporte direct en Inde, sans exploser ton budget.",
  //   ingredients: ["200g de pois chiches cuits", "1 oignon", "2 tomates", "200ml de lait de coco", "1 c.à.s de curry en poudre", "1 c.à.s d’huile d’olive", "Sel, poivre"],
  //   instructions: `1. Émince l’oignon et fais-le revenir dans l’huile d’olive.\n2. Ajoute les tomates coupées en dés et laisse mijoter 5 minutes.\n3. Incorpore les pois chiches, le curry et le lait de coco.\n4. Laisse mijoter 15 minutes, assaisonne et sers avec du riz.`
  // },
  {
    id: 15,
    image: aubergineMilanaiseImg,
    titre: "Aubergine à la milanaise et pâtes crème feta pistache",
    duree: "40 min",
    accroche: "Une recette gourmande et réconfortante.",
    tags: ["végétarien", "confort food"],
    type: "plat",
    histoire: "T’as envie d’un plat qui impressionne tes potes sans trop d’effort ? Cette aubergine à la milanaise est ton arme secrète.",
    ingredients: ["1 aubergine", "50g de chapelure", "1 œuf", "200g de pâtes", "50g de feta", "1 poignée de pistaches", "1 c.à.s de crème fraîche"],
    instructions: `1. Coupe l’aubergine en rondelles, trempe-les dans l’œuf battu puis dans la chapelure.\n2. Fais-les dorer à la poêle.\n3. Fais cuire les pâtes, mélange-les avec la crème, la feta émiettée et les pistaches concassées.\n4. Sers les aubergines avec les pâtes.`
  },
  {
    id: 16,
    image: aubergineFriteImg,
    titre: "Aubergine Frits à la coréenne",
    duree: "30 min",
    accroche: "Une recette croustillante et savoureuse.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "T’as envie de tester un truc nouveau ? Ces aubergines frites à la coréenne vont te faire voyager sans quitter ta cuisine.",
    ingredients: ["1 aubergine", "50g de farine", "50ml d’eau", "1 c.à.s de sauce soja", "1 c.à.s de miel", "1 c.à.s d’huile de sésame"],
    instructions: `1. Coupe l’aubergine en bâtonnets.\n2. Mélange la farine et l’eau pour faire une pâte.\n3. Trempe les bâtonnets d’aubergine dans la pâte et fais-les frire.\n4. Mélange la sauce soja, le miel et l’huile de sésame, et nappe les aubergines frites.`
  },
  {
    id: 17,
    image: burgerAubergineImg,
    titre: "Burger Aubergine Mozza",
    duree: "30 min",
    accroche: "Un burger veggie savoureux et original.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "T’as envie d’un burger mais sans la viande ? Ce burger aubergine-mozza est là pour te régaler sans culpabilité.",
    ingredients: ["1 aubergine", "2 tranches de mozzarella", "2 pains à burger", "1 tomate", "1 poignée de roquette", "1 c.à.s de pesto"],
    instructions: `1. Coupe l’aubergine en rondelles et fais-les griller.\n2. Monte le burger : pain, pesto, aubergine, mozzarella, tomate, roquette, pain.\n3. Passe au four 5 minutes pour faire fondre la mozza.\n4. Déguste chaud avec des frites maison.`
  },
  {
    id: 18,
    image: chiliConCarneImg,
    titre: "Chili con carne",
    duree: "1h",
    accroche: "Un plat épicé et réconfortant.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "T’as une soirée entre potes et tu veux les impressionner ? Ce chili con carne est facile à faire et toujours un succès.",
    ingredients: ["300g de viande hachée", "1 boîte de haricots rouges", "1 boîte de tomates pelées", "1 oignon", "1 c.à.s de paprika", "1 c.à.s d’huile d’olive", "Sel, poivre"],
    instructions: `1. Fais revenir l’oignon émincé dans l’huile d’olive.\n2. Ajoute la viande hachée et fais-la dorer.\n3. Incorpore les tomates, les haricots rouges et le paprika.\n4. Laisse mijoter 30 minutes, assaisonne et sers avec du riz.`
  },
  {
    id: 19,
    image: curryPoisChicheImg,
    titre: "Curry de pois chiche & naan maison",
    duree: "1h15",
    accroche: "Un plat épicé et nourrissant à base de légumineuses.",
    tags: ["vegan", "sans gluten"],
    type: "plat",
    histoire: "T’as envie de te la jouer chef étoilé ? Ce curry de pois chiche avec des naans maison va impressionner tout le monde.",
    ingredients: ["200g de pois chiches cuits", "1 oignon", "2 tomates", "200ml de lait de coco", "1 c.à.s de curry", "200g de farine", "100ml de yaourt nature", "1 c.à.s d’huile d’olive"],
    instructions: `1. Prépare le curry comme dans la recette précédente.\n2. Pour les naans, mélange la farine, le yaourt et l’huile d’olive pour former une pâte.\n3. Étale la pâte en disques et fais-les cuire à la poêle.\n4. Sers le curry avec les naans chauds.`
  },
  {
    id: 20,
    image: feuilleteRicotaImg,
    titre: "Feuilleté Ricotta Pistache",
    duree: "30 min",
    accroche: "Un apéritif croustillant et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "T’as des potes qui débarquent à l’improviste ? Ces feuilletés ricotta-pistache sont parfaits pour impressionner sans trop d’effort.",
    ingredients: ["1 pâte feuilletée", "100g de ricotta", "50g de pistaches concassées", "1 c.à.s de miel", "1 jaune d’œuf"],
    instructions: `1. Découpe la pâte feuilletée en carrés.\n2. Mélange la ricotta, les pistaches et le miel.\n3. Dépose une cuillère de mélange au centre de chaque carré et referme en triangle.\n4. Badigeonne de jaune d’œuf et enfourne à 180°C pendant 15 minutes.\n5. Sers chaud et régale-toi !`
  },
  {
    id: 21,
    image: gnochisPestoImg,
    titre: "Gnocchis au pesto",
    duree: "25 min",
    accroche: "Un plat rapide et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "T’as envie d’un plat qui sent bon l’Italie ? Ces gnocchis au pesto sont prêts en un rien de temps.",
    ingredients: ["500g de gnocchis", "100g de pesto", "50g de parmesan râpé", "1 poignée de pignons de pin"],
    instructions: `1. Fais cuire les gnocchis dans de l’eau bouillante jusqu’à ce qu’ils remontent à la surface.\n2. Égoutte-les et mélange-les avec le pesto.\n3. Ajoute le parmesan et les pignons de pin grillés.\n4. Sers chaud et savoure !`
  },
  {
    id: 22,
    image: gnochiStarImg,
    titre: "Gnocchis stars tomate-mozza",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "plat",
    histoire: "T’as envie de te faire plaisir avec un plat réconfortant ? Ces gnocchis tomate-mozza sont une valeur sûre.",
    ingredients: ["500g de gnocchis", "200g de sauce tomate", "150g de mozzarella", "Basilic frais"],
    instructions: `1. Fais cuire les gnocchis dans de l’eau bouillante jusqu’à ce qu’ils remontent à la surface.\n2. Égoutte-les et mélange-les avec la sauce tomate.\n3. Ajoute des morceaux de mozzarella et passe au four 5 minutes pour faire fondre.\n4. Décore avec du basilic frais et sers chaud.`
  },
  {
    id: 23,
    image: hotDogGratineImg,
    titre: "Hot-dog gratiné au four",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "T’as envie d’un repas rapide et gourmand ? Ce hot-dog gratiné est là pour toi.",
    ingredients: ["2 pains à hot-dog", "2 saucisses", "50g de fromage râpé", "Ketchup et moutarde"],
    instructions: `1. Préchauffe le four à 180°C.\n2. Place les saucisses dans les pains à hot-dog.\n3. Ajoute du ketchup, de la moutarde et saupoudre de fromage râpé.\n4. Passe au four 10 minutes jusqu’à ce que le fromage soit gratiné.\n5. Sers chaud avec des frites maison.`
  },
  {
    id: 24,
    image: limandePaneeRizImg,
    titre: "Limande panée et riz",
    duree: "30 min",
    accroche: "Un plat savoureux et équilibré.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "T’as envie d’un repas qui change un peu ? Cette limande panée avec du riz est simple et délicieux.",
    ingredients: ["2 filets de limande", "50g de chapelure", "1 œuf", "200g de riz", "1 citron"],
    instructions: `1. Fais cuire le riz dans de l’eau bouillante.\n2. Trempe les filets de limande dans l’œuf battu puis dans la chapelure.\n3. Fais-les dorer à la poêle avec un peu d’huile.\n4. Sers avec le riz et un filet de jus de citron.`
  },
  {
    id: 25,
    image: pizzaMargheritaImg,
    titre: "Pizza margherita maison + roquette",
    duree: "1h",
    accroche: "Une pizza maison savoureuse et gourmande.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "T’as envie d’une pizza maison qui impressionne ? Cette margherita avec de la roquette est un classique indémodable.",
    ingredients: ["1 pâte à pizza", "200g de sauce tomate", "150g de mozzarella", "1 poignée de roquette", "Basilic frais"],
    instructions: `1. Étale la pâte à pizza sur une plaque de cuisson.\n2. Étale la sauce tomate et ajoute des morceaux de mozzarella.\n3. Enfourne à 200°C pendant 15 minutes.\n4. Ajoute la roquette et le basilic frais avant de servir.`
  },
  {
    id: 26,
    image: pokeBowlImg,
    titre: "Poke bowl saumon avocat",
    duree: "30 min",
    accroche: "Un plat frais et équilibré.",
    tags: ["rapide", "healthy"],
    type: "plat",
    histoire: "Envie d’un repas qui te transporte à Hawaï ? Ce poke bowl saumon-avocat est parfait pour une pause fraîcheur.",
    ingredients: ["150g de saumon frais", "1 avocat", "100g de riz à sushi", "1 carotte", "1 c.à.s de sauce soja", "1 c.à.s de vinaigre de riz", "Graines de sésame"],
    instructions: `1. Fais cuire le riz à sushi et mélange-le avec le vinaigre de riz.\n2. Coupe le saumon et l’avocat en dés.\n3. Râpe la carotte.\n4. Dispose le riz dans un bol, ajoute le saumon, l’avocat et la carotte.\n5. Arrose de sauce soja et saupoudre de graines de sésame.`
  },
  {
    id: 27,
    image: risottoChorizoImg,
    titre: "Risotto au chorizo",
    duree: "40 min",
    accroche: "Un plat crémeux et savoureux.",
    tags: ["confort food", "rapide"],
    type: "plat",
    histoire: "Ce risotto au chorizo est parfait pour les soirées où tu veux te régaler sans trop d’effort.",
    ingredients: ["200g de riz arborio", "1 oignon", "100g de chorizo", "500ml de bouillon de légumes", "50g de parmesan râpé", "1 c.à.s d’huile d’olive"],
    instructions: `1. Émince l’oignon et fais-le revenir dans l’huile d’olive.\n2. Ajoute le riz et fais-le nacrer.\n3. Verse le bouillon chaud petit à petit en remuant jusqu’à absorption.\n4. Incorpore le chorizo coupé en rondelles et le parmesan.\n5. Sers chaud et savoure !`
  },
  {
    id: 28,
    image: risottoPestoImg,
    titre: "Risotto au pesto basilic-menthe",
    duree: "40 min",
    accroche: "Un plat crémeux et parfumé.",
    tags: ["végétarien", "confort food"],
    type: "plat",
    histoire: "Ce risotto au pesto est une explosion de saveurs qui te fera voyager en Italie.",
    ingredients: ["200g de riz arborio", "1 oignon", "500ml de bouillon de légumes", "50g de pesto basilic-menthe", "50g de parmesan râpé", "1 c.à.s d’huile d’olive"],
    instructions: `1. Émince l’oignon et fais-le revenir dans l’huile d’olive.\n2. Ajoute le riz et fais-le nacrer.\n3. Verse le bouillon chaud petit à petit en remuant jusqu’à absorption.\n4. Incorpore le pesto et le parmesan.\n5. Sers chaud avec quelques feuilles de menthe en décoration.`
  },
  {
    id: 29,
    image: saladeBurattaAbricotImg,
    titre: "Salade burrata abricots grillés speck",
    duree: "20 min",
    accroche: "Une salade fraîche et gourmande, parfaite pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "Cette salade est idéale pour impressionner tes invités avec des saveurs sucrées-salées.",
    ingredients: ["1 burrata", "2 abricots", "50g de speck", "1 poignée de roquette", "1 c.à.s de vinaigre balsamique", "1 c.à.s d’huile d’olive"],
    instructions: `1. Coupe les abricots en deux et fais-les griller à la poêle.\n2. Dispose la roquette dans une assiette, ajoute la burrata, les abricots grillés et le speck.\n3. Arrose de vinaigre balsamique et d’huile d’olive.\n4. Sers immédiatement.`
  },
  {
    id: 30,
    image: saladeBurrataTomateAvocatImg,
    titre: "Salade burrata, tomate, avocat, jambon cru",
    duree: "15 min",
    accroche: "Une salade fraîche et gourmande.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "Une salade simple et rapide qui allie fraîcheur et gourmandise.",
    ingredients: ["1 burrata", "1 tomate", "1 avocat", "50g de jambon cru", "1 poignée de roquette", "1 c.à.s d’huile d’olive", "Sel, poivre"],
    instructions: `1. Dispose la roquette dans une assiette.\n2. Ajoute la burrata, la tomate et l’avocat coupés en morceaux.\n3. Dispose le jambon cru par-dessus.\n4. Arrose d’huile d’olive, sale et poivre.`
  },
  {
    id: 31,
    image: saladeConcombreFraiseImg,
    titre: "Salade Concombre Fraise Feta",
    duree: "15 min",
    accroche: "Une salade fraîche et colorée pour l'été.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "T’as envie d’un mélange sucré-salé qui surprend ? Cette salade concombre-fraise-feta est parfaite pour un repas léger et original.",
    ingredients: ["1 concombre", "100g de fraises", "50g de feta", "1 poignée de roquette", "1 c.à.s de vinaigre balsamique", "1 c.à.s d’huile d’olive"],
    instructions: `1. Coupe le concombre et les fraises en morceaux.\n2. Dispose la roquette dans une assiette, ajoute le concombre, les fraises et la feta émiettée.\n3. Arrose de vinaigre balsamique et d’huile d’olive.\n4. Mélange délicatement et sers frais.`
  },
  {
    id: 32,
    image: sushiConcombreSaumonImg,
    titre: "Sushi Concombre Saumon Fromage et Toast crème Avocat Fromage Frais",
    duree: "30 min",
    accroche: "Un plat ludique et savoureux.",
    tags: ["rapide", "confort food"],
    type: "plat",
    histoire: "Envie de te la jouer chef japonais ? Ces sushis maison sont faciles à préparer et impressionneront tes invités.",
    ingredients: ["100g de riz à sushi", "1 feuille de nori", "50g de saumon frais", "1/2 concombre", "50g de fromage frais", "1 avocat"],
    instructions: `1. Fais cuire le riz à sushi et laisse-le refroidir.\n2. Étale une feuille de nori sur un tapis à sushi, ajoute une fine couche de riz.\n3. Dispose des morceaux de saumon, de concombre, d’avocat et de fromage frais.\n4. Roule le tout fermement et coupe en morceaux.\n5. Sers avec de la sauce soja.`
  },
  {
    id: 33,
    image: toastTomateImg,
    titre: "Toast Tomate Mozza Concombre Feta",
    duree: "15 min",
    accroche: "Un apéritif frais et savoureux.",
    tags: ["végétarien", "rapide"],
    type: "entrée",
    histoire: "Besoin d’une idée rapide pour l’apéro ? Ces toasts frais et colorés sont parfaits pour régaler tes invités.",
    ingredients: ["4 tranches de pain", "1 tomate", "1/2 concombre", "50g de mozzarella", "50g de feta", "1 c.à.s d’huile d’olive"],
    instructions: `1. Toaste les tranches de pain.\n2. Coupe la tomate, le concombre, la mozzarella et la feta en morceaux.\n3. Dispose les ingrédients sur les tranches de pain.\n4. Arrose d’huile d’olive et sers immédiatement.`
  },
  {
    id: 34,
    image: bananaBreadImg,
    titre: "Banana bread",
    duree: "1h",
    accroche: "Un gâteau moelleux et savoureux.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "T’as des bananes trop mûres ? Ne les jette pas ! Transforme-les en un délicieux banana bread.",
    ingredients: ["3 bananes mûres", "200g de farine", "100g de sucre", "2 œufs", "1 sachet de levure", "50g de beurre fondu"],
    instructions: `1. Préchauffe le four à 180°C.\n2. Écrase les bananes dans un saladier.\n3. Ajoute les œufs, le sucre, le beurre fondu, la farine et la levure. Mélange bien.\n4. Verse la pâte dans un moule à cake.\n5. Enfourne pendant 45 minutes. Laisse refroidir avant de déguster.`
  },
  {
    id: 35,
    image: painPerduImg,
    titre: "Pain perdu",
    duree: "10 min",
    accroche: "Un dessert réconfortant et gourmand.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "T’as du pain rassis ? Pas de problème, transforme-le en un délicieux pain perdu en quelques minutes.",
    ingredients: ["4 tranches de pain rassis", "2 œufs", "200ml de lait", "50g de sucre", "1 c.à.s de beurre"],
    instructions: `1. Mélange les œufs, le lait et le sucre dans un bol.\n2. Trempe les tranches de pain dans le mélange.\n3. Fais chauffer le beurre dans une poêle et fais dorer les tranches de pain des deux côtés.\n4. Sers chaud avec du sucre ou du sirop d’érable.`
  },
  {
    id: 36,
    image: tarteFraiseGlaceChocoImg,
    titre: "Tarte fraise glace choco",
    duree: "45 min",
    accroche: "Un dessert frais et gourmand.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "T’as envie d’un dessert qui combine fraîcheur et gourmandise ? Cette tarte fraise glace choco est parfaite pour impressionner tes invités.",
    ingredients: ["1 pâte sablée", "200g de fraises", "100g de chocolat noir", "200ml de crème liquide", "1 boule de glace vanille"],
    instructions: `1. Étale la pâte sablée dans un moule et fais-la cuire à blanc à 180°C pendant 15 minutes.\n2. Fais fondre le chocolat avec la crème liquide pour obtenir une ganache.\n3. Verse la ganache sur la pâte refroidie et laisse prendre au frigo.\n4. Dispose les fraises coupées en deux sur la ganache.\n5. Sers avec une boule de glace vanille.`
  },
  {
    id: 37,
    image: cookieBownImg,
    titre: "Cookie bowl",
    duree: "3 min",
    accroche: "Un dessert hyper réconfortant et très rapide.",
    tags: ["dessert", "confort food", "rapide"],
    type: "dessert",
    histoire: "Envie d’un dessert express ? Ce cookie bowl se prépare en un clin d’œil et te réconfortera à coup sûr.",
    ingredients: ["2 c.à.s de farine", "1 c.à.s de sucre", "1 c.à.s de beurre fondu", "1 c.à.s de lait", "1 pincée de levure chimique", "Pépites de chocolat"],
    instructions: `1. Mélange tous les ingrédients dans un bol.\n2. Ajoute les pépites de chocolat.\n3. Fais cuire au micro-ondes pendant 1 minute.\n4. Laisse tiédir et déguste directement dans le bol.`
  },
  {
    id: 38,
    image: quicheLoraineImg,
    titre: "Quiche lorraine façon NooMade",
    duree: "1h",
    accroche: "Une quiche savoureuse et réconfortante.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "Cette quiche lorraine revisitée est parfaite pour un repas convivial et gourmand.",
    ingredients: ["1 pâte brisée", "200g de lardons", "3 œufs", "200ml de crème fraîche", "100g de gruyère râpé", "Sel, poivre"],
    instructions: `1. Étale la pâte brisée dans un moule à tarte.\n2. Fais revenir les lardons à la poêle.\n3. Dans un bol, mélange les œufs, la crème, le gruyère, le sel et le poivre.\n4. Ajoute les lardons et verse le mélange sur la pâte.\n5. Enfourne à 180°C pendant 30 minutes.`
  },
  {
    id: 39,
    image: cackeChorizoImg,
    titre: "Cake chorizo",
    duree: "1h",
    accroche: "Un cake salé savoureux et réconfortant.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "Ce cake au chorizo est idéal pour un apéro ou un pique-nique entre amis.",
    ingredients: ["150g de farine", "3 œufs", "100ml de lait", "100ml d’huile d’olive", "100g de chorizo", "100g de gruyère râpé", "1 sachet de levure"],
    instructions: `1. Préchauffe le four à 180°C.\n2. Mélange la farine et la levure dans un saladier.\n3. Ajoute les œufs, le lait et l’huile, mélange bien.\n4. Incorpore le chorizo coupé en dés et le gruyère râpé.\n5. Verse la pâte dans un moule à cake et enfourne pendant 40 minutes.`
  },
  {
    id: 40,
    image: cookieGeantImg,
    titre: "Cookie géant",
    duree: "15 min",
    accroche: "Un énorme cookie moelleux et savoureux idéal pour la team NooMade.",
    tags: ["dessert", "confort food"],
    type: "dessert",
    histoire: "T’as envie de partager un dessert gourmand ? Ce cookie géant est parfait pour régaler tout le monde.",
    ingredients: ["150g de farine", "100g de sucre", "100g de beurre", "1 œuf", "1 c.à.c de levure chimique", "100g de pépites de chocolat"],
    instructions: `1. Préchauffe le four à 180°C.\n2. Mélange le beurre fondu et le sucre.\n3. Ajoute l’œuf, puis la farine, la levure et les pépites de chocolat.\n4. Étale la pâte sur une plaque de cuisson en formant un grand cercle.\n5. Enfourne pendant 12 minutes.`
  },

  {
    id: 41,
    image: bananeFlambeImg,
    titre: "Banane flambée",
    duree: "10 min",
    accroche: "Un dessert rapide et savoureux.",
    tags: ["dessert", "rapide"],
    type: "dessert",
    histoire: "T’as envie d’un dessert qui impressionne sans effort ? Ces bananes flambées sont parfaites pour épater tes invités.",
    ingredients: ["2 bananes", "2 c.à.s de sucre", "1 c.à.s de beurre", "2 c.à.s de rhum", "1 boule de glace vanille (optionnel)"],
    instructions: `1. Épluche les bananes et coupe-les en deux dans le sens de la longueur.\n2. Fais fondre le beurre dans une poêle et ajoute le sucre pour obtenir un caramel.\n3. Ajoute les bananes et fais-les dorer légèrement.\n4. Verse le rhum et fais flamber (attention à la sécurité !).\n5. Sers chaud avec une boule de glace vanille si désiré.`
  },
  {
    id: 42,
    image: omelleteGourmandeImg,
    titre: "Omelette gourmande fromagère",
    duree: "15 min",
    accroche: "Une omelette hyper savoureuse qui plaira aux amateurs de fromage.",
    tags: ["plat", "confort food"],
    type: "plat",
    histoire: "T’as envie d’un repas rapide et gourmand ? Cette omelette fromagère est parfaite pour un dîner improvisé.",
    ingredients: ["3 œufs", "50g de brie", "30g de gruyère râpé", "1 c.à.s de crème fraîche", "Sel, poivre", "1 c.à.s de beurre"],
    instructions: `1. Battez les œufs avec la crème fraîche, le sel et le poivre.\n2. Faites chauffer le beurre dans une poêle.\n3. Versez les œufs battus et laissez cuire à feu doux.\n4. Ajoutez le brie en morceaux et le gruyère râpé sur une moitié de l’omelette.\n5. Pliez l’omelette en deux et laissez cuire encore 1 minute.\n6. Servez chaud avec une salade verte.`
  },
  {
    id: 43,
    image: saladeTomateLardonMozzaImg,
    titre: "Salade tomate lardon mozzarella",
    duree: "15 min",
    accroche: "Une salade gourmande et savoureuse.",
    tags: ["entrée", "healthy"],
    type: "entrée",
    histoire: "T’as envie d’une salade rapide et complète ? Cette salade tomate-lardon-mozza est idéale pour un repas léger.",
    ingredients: ["2 tomates", "100g de lardons", "1 boule de mozzarella", "1 poignée de roquette", "1 c.à.s d’huile d’olive", "1 c.à.s de vinaigre balsamique", "Sel, poivre"],
    instructions: `1. Faites revenir les lardons dans une poêle jusqu’à ce qu’ils soient dorés.\n2. Coupez les tomates et la mozzarella en morceaux.\n3. Disposez la roquette dans une assiette, ajoutez les tomates, la mozzarella et les lardons.\n4. Arrosez d’huile d’olive et de vinaigre balsamique.\n5. Salez, poivrez et servez immédiatement.`
  },
  {
    id: 44,
    image: smoothieFraiseImg,
    titre: "Smoothie fraise",
    duree: "10 min",
    accroche: "Un smoothie frais et fruité.",
    tags: ["boisson", "rapide", "frais"],
    type: "boisson",
    histoire: "Besoin d’un rafraîchissement rapide ? Ce smoothie fraise est parfait pour une pause fruitée.",
    ingredients: ["200g de fraises", "200ml de lait (ou lait végétal)", "1 c.à.s de miel", "Quelques glaçons"],
    instructions: `1. Lavez et équeutez les fraises.\n2. Mettez les fraises, le lait, le miel et les glaçons dans un blender.\n3. Mixez jusqu’à obtenir une texture lisse.\n4. Versez dans un verre et dégustez immédiatement.`
  }

];

export default recettes;
