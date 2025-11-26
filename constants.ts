
import { Product, BlogPost, AdminProfile } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Thé Médicinal Digestif",
    description: "Mélange d'herbes pour apaiser l'estomac.",
    longDescription: "Ce thé digestif est formulé à partir d'un mélange ancestral de feuilles de menthe, de gingembre et de fenouil. Il aide à soulager les ballonnements, les crampes d'estomac et facilite la digestion après les repas copieux.",
    ingredients: "Feuilles de menthe poivrée, Racine de gingembre séchée, Graines de fenouil, Camomille.",
    usage: "Infuser 1 cuillère à café dans 250ml d'eau chaude pendant 10 minutes. Boire après les repas.",
    warnings: "Déconseillé aux personnes souffrant de reflux gastro-œsophagien sévère sans avis médical.",
    volume: "100g",
    price: 1500,
    image: "🌿"
  },
  {
    id: 2,
    name: "Huile de Ricin Pure",
    description: "Huile haïtienne traditionnelle (Lwil Maskriti).",
    longDescription: "L'huile de ricin noire d'Haïti (Lwil Maskriti) est réputée mondialement pour ses propriétés fortifiantes. Elle est utilisée pour la croissance des cheveux, l'hydratation de la peau et en massage pour les douleurs musculaires.",
    ingredients: "100% Huile de graines de Ricinus communis (Ricin), torréfiée artisanalement.",
    usage: "Appliquer sur le cuir chevelu ou la peau et masser doucement. Pour les douleurs, chauffer légèrement et masser la zone affectée.",
    warnings: "Usage externe uniquement. Éviter le contact avec les yeux.",
    volume: "120ml",
    price: 2500,
    image: "🏺"
  },
  {
    id: 3,
    name: "Sirop d'Aloe Vera",
    description: "Renforce le système immunitaire.",
    longDescription: "Un sirop puissant à base de gel d'Aloe Vera pur et de miel local. Il aide à détoxifier le corps, soutient le système immunitaire et améliore la santé digestive.",
    ingredients: "Gel d'Aloe Vera, Miel organique, Jus de citron vert, Cannelle.",
    usage: "Prendre 1 cuillère à soupe le matin à jeun.",
    warnings: "Ne pas utiliser chez les femmes enceintes ou allaitantes. Surveiller la glycémie chez les diabétiques.",
    volume: "250ml",
    price: 1800,
    image: "🌵"
  },
  {
    id: 4,
    name: "Pommade au Calendula",
    description: "Pour les irritations cutanées.",
    longDescription: "Une pommade apaisante pour traiter les irritations, les petites brûlures, l'eczéma et les piqûres d'insectes. Douce pour la peau des enfants.",
    ingredients: "Extrait de fleurs de Calendula, Cire d'abeille, Huile d'olive, Vitamine E.",
    usage: "Appliquer une fine couche sur la zone affectée 2 à 3 fois par jour.",
    warnings: "Faire un test cutané avant utilisation pour vérifier les allergies.",
    volume: "50g",
    price: 1200,
    image: "🌼"
  },
  {
    id: 5,
    name: "Capsules d'Ail Noir",
    description: "Antioxydant puissant.",
    longDescription: "L'ail noir fermenté est riche en antioxydants et aide à maintenir une pression artérielle saine et à réduire le cholestérol.",
    ingredients: "Ail noir fermenté en poudre, Capsule végétale.",
    usage: "Prendre 2 capsules par jour avec un grand verre d'eau.",
    warnings: "Consulter un médecin si vous prenez des anticoagulants.",
    volume: "60 capsules",
    price: 3000,
    image: "🧄"
  },
  {
    id: 6,
    name: "Teinture de Gingembre",
    description: "Contre les nausées et la fatigue.",
    longDescription: "Un extrait concentré de gingembre haïtien. Idéal pour combattre le mal des transports, les nausées matinales et stimuler l'énergie.",
    ingredients: "Racine de gingembre (Zingiber officinale), Alcool de canne à sucre.",
    usage: "10 à 20 gouttes dans un peu d'eau ou de jus, 3 fois par jour.",
    warnings: "Contient de l'alcool. Déconseillé aux enfants de moins de 12 ans.",
    volume: "30ml",
    price: 1600,
    image: "🫚"
  },
  {
    id: 7,
    name: "Épices Curatives",
    description: "Mélange spécial Dr. Maxo.",
    longDescription: "Un mélange secret d'épices anti-inflammatoires (Curcuma, Clou de girofle, etc.) pour cuisiner sainement et renforcer le corps.",
    ingredients: "Curcuma, Poivre noir, Clou de girofle, Cannelle, Muscade.",
    usage: "Ajouter 1 cuillère à café dans vos plats, soupes ou smoothies.",
    warnings: "Aucune contre-indication connue en usage alimentaire normal.",
    volume: "150g",
    price: 1000,
    image: "🍂"
  },
  {
    id: 8,
    name: "Baume Menthe Poivrée",
    description: "Soulagement des douleurs musculaires.",
    longDescription: "Un baume rafraîchissant qui pénètre en profondeur pour soulager les muscles endoloris, les maux de dos et les tensions articulaires.",
    ingredients: "Huile essentielle de Menthe poivrée, Menthol, Huile de coco, Cire d'abeille.",
    usage: "Masser vigoureusement sur les zones douloureuses.",
    warnings: "Ne pas appliquer sur les plaies ouvertes ou près des yeux. Se laver les mains après usage.",
    volume: "60g",
    price: 1400,
    image: "🍃"
  },
  {
    id: 9,
    name: "Savon Antiseptique",
    description: "Nettoyage profond et naturel.",
    longDescription: "Un savon artisanal riche en propriétés antibactériennes et antifongiques. Idéal pour les peaux à problèmes ou pour l'hygiène quotidienne.",
    ingredients: "Beurre de karité, Huile de coco, Huile de Neem, Huile essentielle de Tea Tree.",
    usage: "Faire mousser sur peau humide et rincer abondamment.",
    warnings: "Éviter le contact direct avec les yeux.",
    volume: "150g",
    price: 800,
    image: "🧼"
  },
  {
    id: 10,
    name: "Poudre de Moringa",
    description: "Super-aliment énergétique.",
    longDescription: "Poudre de feuilles de Moringa séchées à l'ombre pour préserver les nutriments. Riche en fer, calcium et vitamines.",
    ingredients: "100% Feuilles de Moringa oleifera en poudre.",
    usage: "Mélanger 1 cuillère à café dans vos jus, smoothies ou saupoudrer sur vos plats.",
    warnings: "Consulter un médecin en cas de grossesse.",
    volume: "200g",
    price: 2000,
    image: "🌳"
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: "Les bienfaits du Moringa",
    excerpt: "Découvrez pourquoi le Moringa est appelé l'arbre miracle en Haïti.",
    content: "Le Moringa oleifera est une plante aux vertus exceptionnelles. Utilisé depuis des siècles, il est riche en vitamines, minéraux et antioxydants.\n\nEn Haïti, nous l'utilisons pour combattre la malnutrition, mais aussi pour renforcer l'énergie vitale. Les feuilles peuvent être consommées en salade ou séchées pour en faire une poudre riche en nutriments.\n\nIl aide également à réguler la glycémie et à réduire l'inflammation.",
    author: "Dr. Maxo Noel",
    date: "2023-10-15",
    image: "https://images.unsplash.com/photo-1596541676641-69450393b44b?auto=format&fit=crop&q=80&w=400",
    category: "Plantes Médicinales",
    tags: ["Moringa", "Nutrition", "Énergie"],
    comments: [
        { id: 'c1', author: 'Marie J.', text: 'Merci Docteur, j\'utilise le moringa tous les jours !', date: '2023-10-16' }
    ]
  },
  {
    id: '2',
    title: "Combattre la grippe naturellement",
    excerpt: "Recettes traditionnelles pour renforcer votre immunité.",
    content: "L'association du miel, du citron et du gingembre reste un classique indémodable de la médecine naturelle.\n\nVoici ma recette spéciale : Faites bouillir de l'eau avec du gingembre écrasé. Ajoutez le jus de deux citrons verts et une cuillère de miel local. Buvez chaud matin et soir.\n\nLe repos est tout aussi important que le remède. Écoutez votre corps.",
    author: "Dr. Maxo Noel",
    date: "2023-11-02",
    image: "https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?auto=format&fit=crop&q=80&w=400",
    category: "Remèdes Maison",
    tags: ["Grippe", "Gingembre", "Immunité"],
    comments: []
  }
];

export const DEFAULT_ADMIN_PROFILE: AdminProfile = {
  username: 'admin',
  password: 'chatramet2025',
  name: 'Dr. Maxo Noel',
  role: 'Administrateur',
  image: 'MN' // Initials for avatar
};

export const INITIAL_APPOINTMENTS_KEY = 'chatramet_appointments';
export const INITIAL_CART_KEY = 'chatramet_cart';
export const PRODUCTS_KEY = 'chatramet_products';
export const BLOG_KEY = 'chatramet_blog';
export const PATIENTS_KEY = 'chatramet_patients'; // For manual patients list
export const PATIENT_RECORDS_KEY = 'chatramet_patient_records'; // For medical history
export const ADMIN_PROFILE_KEY = 'chatramet_admin_profile';
