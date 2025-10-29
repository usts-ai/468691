import React from 'react';
import { motion } from 'framer-motion';
import { Recipe } from '../data/mockData';

interface RecipeCardProps {
  recipe: Recipe;
  index: number;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, index }) => {
  return (
    <motion.div
      className="bg-white rounded-3xl shadow-lg overflow-hidden mb-4 mx-4"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="relative">
        <img 
          src={recipe.image} 
          alt={recipe.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-sm font-semibold text-emerald-600">⭐ {recipe.rating}</span>
        </div>
        <div className="absolute bottom-3 left-3 flex space-x-2">
          {recipe.isVegetarian && (
            <span className="bg-green-500/90 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              🌱 Végé
            </span>
          )}
          {recipe.isGlutenFree && (
            <span className="bg-blue-500/90 text-white text-xs px-2 py-1 rounded-full backdrop-blur-sm">
              Sans gluten
            </span>
          )}
        </div>
      </div>
      
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-lg text-gray-800 leading-tight">{recipe.title}</h3>
          <motion.button
            className="text-red-400 text-xl"
            whileTap={{ scale: 1.3 }}
            transition={{ type: "spring", stiffness: 400 }}
          >
            ♡
          </motion.button>
        </div>
        
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{recipe.description}</p>
        
        <div className="flex justify-between items-center text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              ⏱️ {recipe.cookingTime}min
            </span>
            <span className="flex items-center">
              🔥 {recipe.calories} cal
            </span>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            recipe.difficulty === 'Facile' 
              ? 'bg-green-100 text-green-800' 
              : recipe.difficulty === 'Moyen'
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {recipe.difficulty}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default RecipeCard;
