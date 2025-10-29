# 🍽️ Application Mobile de Recettes & Conseils Santé

## 📱 Description

Application mobile React/TypeScript dédiée à la santé et à la nutrition, proposant des recettes saines, des articles informatifs et des conseils personnalisés. Design moderne avec animations fluides et interface immersive.

## ✨ Fonctionnalités

### 🏠 Page d'accueil
- Statistiques utilisateur personnalisées
- Conseils nutrition du jour avec animations
- Recettes populaires en vedette
- Articles récents
- CTA Premium avec effets visuels

### 🍳 Section Recettes
- Recherche avancée par nom/ingrédients
- Filtres par catégories (Petit-déjeuner, Déjeuner, Dîner)
- Filtres par régime (Végétarien, Végan, Sans gluten)
- Cartes de recettes avec informations détaillées
- Système de notation et favoris

### 📚 Section Articles
- Article en vedette avec design immersif
- Filtres par catégories (Nutrition, Bien-être, Santé)
- Recherche dans le contenu
- Newsletter CTA

### 👤 Profil Utilisateur
- Statistiques personnelles détaillées
- Système d'achievements avec badges
- Préférences alimentaires et restrictions
- Options Premium

## 🎨 Design & UX

### Palette de couleurs (Santé/Bien-être)
- **Primaire**: Gradient emerald (#10B981) vers blue (#3B82F6)
- **Secondaire**: Purple (#8B5CF6) et Pink (#EC4899)
- **Accents**: Green (#22C55E), Orange (#F97316)
- **Neutres**: Grays avec background gradient subtil

### Animations & Interactions
- **Framer Motion** pour les transitions fluides
- Animations d'apparition échelonnées
- Micro-interactions sur les boutons
- Effets de hover et tap optimisés pour mobile
- Transitions entre les pages

### Responsive Design
- **Mobile-first** avec optimisation tactile
- Minimum 44px pour les éléments interactifs
- Scrolling horizontal masqué avec `scrollbar-hide`
- Adaptation automatique des tailles d'écran

## 🛠️ Technologies

- **React 19.1** avec TypeScript
- **Framer Motion** pour les animations
- **Tailwind CSS** (CDN) pour le styling
- **Architecture modulaire** avec pages/ et components/

## 📁 Structure du projet

```
src/
├── components/
│   ├── BottomNavigation.tsx    # Navigation principale
│   ├── RecipeCard.tsx          # Carte de recette
│   ├── ArticleCard.tsx         # Carte d'article
│   └── NutritionTipCard.tsx    # Conseil nutrition
├── pages/
│   ├── HomePage.tsx            # Page d'accueil
│   ├── RecipesPage.tsx         # Liste des recettes
│   ├── ArticlesPage.tsx        # Articles et conseils
│   └── ProfilePage.tsx         # Profil utilisateur
├── data/
│   └── mockData.ts             # Données mockées
└── App.tsx                     # Composant principal
```

## 🚀 Installation & Lancement

```bash
# Installation des dépendances
npm install

# Lancement en développement
npm start

# Build pour production
npm run build
```

## 📊 Données mockées

L'application utilise des données mockées comprenant :
- **4 recettes** avec informations nutritionnelles complètes
- **3 articles** sur la nutrition et le bien-être
- **4 conseils** nutrition avec animations
- **Statistiques utilisateur** et système d'achievements

## 🖼️ Images

Toutes les images proviennent d'**Unsplash** (libres de droits) :
- Photos de plats et ingrédients pour les recettes
- Images lifestyle pour les articles
- Visuels adaptés au secteur santé/nutrition

## 📱 Optimisations Mobile

- **Touch-friendly** : zones tactiles optimisées
- **Performance** : animations GPU-accélérées
- **UX** : navigation intuitive avec bottom tabs
- **Accessibilité** : contrastes et tailles adaptés

## 🎯 Effet "Wow" garanti

- Animations d'apparition fluides et échelonnées
- Micro-interactions sur tous les éléments
- Gradients et effets visuels modernes
- Transitions entre pages immersives
- Interface responsive et professionnelle
