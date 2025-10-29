export interface Recipe {
  id: number;
  title: string;
  image: string;
  cookingTime: number;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
  calories: number;
  category: string;
  ingredients: string[];
  description: string;
  rating: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
}

export interface Article {
  id: number;
  title: string;
  image: string;
  excerpt: string;
  readTime: number;
  category: string;
  date: string;
  author: string;
}

export interface NutritionTip {
  id: number;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export const recipes: Recipe[] = [
  {
    id: 1,
    title: "Bowl de quinoa aux légumes grillés",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    cookingTime: 25,
    difficulty: "Facile",
    calories: 320,
    category: "Déjeuner",
    ingredients: ["Quinoa", "Courgettes", "Poivrons", "Avocat", "Graines de tournesol"],
    description: "Un bowl nutritif et coloré parfait pour un déjeuner équilibré.",
    rating: 4.8,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true
  },
  {
    id: 2,
    title: "Smoothie vert détox",
    image: "https://images.unsplash.com/photo-1553530979-6ca0df514c2a?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    cookingTime: 5,
    difficulty: "Facile",
    calories: 180,
    category: "Petit-déjeuner",
    ingredients: ["Épinards", "Pomme verte", "Banane", "Gingembre", "Eau de coco"],
    description: "Un smoothie énergisant pour bien commencer la journée.",
    rating: 4.6,
    isVegetarian: true,
    isVegan: true,
    isGlutenFree: true
  },
  {
    id: 3,
    title: "Saumon grillé aux herbes",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    cookingTime: 20,
    difficulty: "Moyen",
    calories: 285,
    category: "Dîner",
    ingredients: ["Saumon", "Aneth", "Citron", "Huile d'olive", "Brocolis"],
    description: "Un plat riche en oméga-3 pour un repas sain et savoureux.",
    rating: 4.9,
    isVegetarian: false,
    isVegan: false,
    isGlutenFree: true
  },
  {
    id: 4,
    title: "Salade de lentilles méditerranéenne",
    image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    cookingTime: 15,
    difficulty: "Facile",
    calories: 245,
    category: "Déjeuner",
    ingredients: ["Lentilles vertes", "Tomates cerises", "Concombre", "Feta", "Olives"],
    description: "Une salade protéinée aux saveurs méditerranéennes.",
    rating: 4.7,
    isVegetarian: true,
    isVegan: false,
    isGlutenFree: true
  }
];

export const articles: Article[] = [
  {
    id: 1,
    title: "Les bienfaits des oméga-3 pour votre santé",
    image: "https://images.unsplash.com/photo-1559181567-c3190ca9959b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    excerpt: "Découvrez pourquoi les oméga-3 sont essentiels pour votre bien-être et où les trouver.",
    readTime: 4,
    category: "Nutrition",
    date: "2024-01-15",
    author: "Dr. Marie Dubois"
  },
  {
    id: 2,
    title: "Comment créer un petit-déjeuner équilibré",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    excerpt: "Les clés pour bien commencer votre journée avec un petit-déjeuner nutritif.",
    readTime: 3,
    category: "Alimentation",
    date: "2024-01-12",
    author: "Sophie Martin"
  },
  {
    id: 3,
    title: "Détox : mythe ou réalité ?",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
    excerpt: "Démêlons le vrai du faux sur les cures détox et leurs effets sur l'organisme.",
    readTime: 6,
    category: "Bien-être",
    date: "2024-01-10",
    author: "Dr. Paul Leroy"
  }
];

export const nutritionTips: NutritionTip[] = [
  {
    id: 1,
    title: "Hydratation",
    description: "Buvez au moins 1,5L d'eau par jour",
    icon: "💧",
    color: "#ADD8E6"
  },
  {
    id: 2,
    title: "Fruits & Légumes",
    description: "5 portions par jour minimum",
    icon: "🥗",
    color: "#98FF98"
  },
  {
    id: 3,
    title: "Activité Physique",
    description: "30 minutes d'exercice quotidien",
    icon: "🏃‍♀️",
    color: "#E6E6FA"
  },
  {
    id: 4,
    title: "Sommeil",
    description: "7-8h de sommeil réparateur",
    icon: "😴",
    color: "#F5F5F5"
  }
];

export const userStats = {
  recipesCompleted: 23,
  favoritesCount: 12,
  streakDays: 7,
  caloriesTracked: 1850
};
