import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { recipes } from '../data/mockData';
import RecipeCard from '../components/RecipeCard';

const RecipesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [selectedFilter, setSelectedFilter] = useState('Tous');

  const categories = ['Tous', 'Petit-déjeuner', 'Déjeuner', 'Dîner', 'Collation'];
  const filters = ['Tous', 'Végétarien', 'Végan', 'Sans gluten'];

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         recipe.ingredients.some(ingredient => 
                           ingredient.toLowerCase().includes(searchQuery.toLowerCase())
                         );
    
    const matchesCategory = selectedCategory === 'Tous' || recipe.category === selectedCategory;
    
    const matchesFilter = selectedFilter === 'Tous' ||
                         (selectedFilter === 'Végétarien' && recipe.isVegetarian) ||
                         (selectedFilter === 'Végan' && recipe.isVegan) ||
                         (selectedFilter === 'Sans gluten' && recipe.isGlutenFree);

    return matchesSearch && matchesCategory && matchesFilter;
  });

  return (
    <div className="pb-20 min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
      {/* Header avec recherche */}
      <motion.div 
        className="bg-gradient-to-r from-emerald-500 to-blue-600 px-4 pt-12 pb-6 text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h1 
          className="text-2xl font-bold mb-4 text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          🍽️ Recettes Saines
        </motion.h1>
        
        {/* Barre de recherche */}
        <motion.div 
          className="relative mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <input
            type="text"
            placeholder="Rechercher une recette ou un ingrédient..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-3 pl-12 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 text-xl">🔍</span>
        </motion.div>

        {/* Statistiques */}
        <motion.div 
          className="text-center text-emerald-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <span className="text-sm">
            {filteredRecipes.length} recette(s) trouvée(s)
          </span>
        </motion.div>
      </motion.div>

      {/* Filtres catégories */}
      <motion.div 
        className="py-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="px-4 mb-3">
          <h3 className="font-semibold text-gray-800 text-sm mb-2">Catégories</h3>
        </div>
        <div className="flex overflow-x-auto px-4 space-x-3 scrollbar-hide">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`min-w-max px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-emerald-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Filtres régime */}
      <motion.div 
        className="pb-4"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <div className="px-4 mb-3">
          <h3 className="font-semibold text-gray-800 text-sm mb-2">Régime alimentaire</h3>
        </div>
        <div className="flex overflow-x-auto px-4 space-x-3 scrollbar-hide">
          {filters.map((filter, index) => (
            <motion.button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`min-w-max px-4 py-2 rounded-full font-medium text-sm transition-all duration-300 ${
                selectedFilter === filter
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'bg-white text-gray-600 border border-gray-200'
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Liste des recettes */}
      <motion.div 
        className="pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <AnimatePresence mode="wait">
          {filteredRecipes.length > 0 ? (
            <motion.div
              key="recipes-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredRecipes.map((recipe, index) => (
                <RecipeCard key={recipe.id} recipe={recipe} index={index} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="no-results"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="text-center py-12 px-4"
            >
              <motion.div 
                className="text-6xl mb-4"
                animate={{ rotate: [0, -10, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                😔
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Aucune recette trouvée</h3>
              <p className="text-gray-600 mb-4">
                Essayez de modifier vos critères de recherche
              </p>
              <motion.button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
                  setSelectedFilter('Tous');
                }}
                className="bg-emerald-500 text-white px-6 py-3 rounded-full font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Réinitialiser les filtres
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default RecipesPage;
