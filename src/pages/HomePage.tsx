import React from 'react';
import { motion } from 'framer-motion';
import { recipes, articles, nutritionTips, userStats } from '../data/mockData';
import RecipeCard from '../components/RecipeCard';
import ArticleCard from '../components/ArticleCard';
import NutritionTipCard from '../components/NutritionTipCard';

const HomePage: React.FC = () => {
  const featuredRecipes = recipes.slice(0, 2);
  const latestArticles = articles.slice(0, 2);

  return (
    <div className="pb-20 min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
      {/* Header avec statistiques */}
      <motion.div 
        className="bg-gradient-to-r from-emerald-500 to-blue-600 px-4 pt-12 pb-6 text-white"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex justify-between items-center mb-6">
          <div>
            <motion.h1 
              className="text-2xl font-bold mb-1"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Bonjour, Marie ! 👋
            </motion.h1>
            <motion.p 
              className="text-emerald-100"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Prête pour une journée saine ?
            </motion.p>
          </div>
          <motion.div 
            className="bg-white/20 backdrop-blur-sm rounded-full p-3"
            whileHover={{ scale: 1.1, rotate: 360 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-2xl">🌟</span>
          </motion.div>
        </div>

        {/* Statistiques utilisateur */}
        <div className="grid grid-cols-4 gap-3">
          {[
            { label: 'Recettes', value: userStats.recipesCompleted, icon: '🍽️' },
            { label: 'Favoris', value: userStats.favoritesCount, icon: '❤️' },
            { label: 'Streak', value: `${userStats.streakDays}j`, icon: '🔥' },
            { label: 'Calories', value: userStats.caloriesTracked, icon: '⚡' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="bg-white/15 backdrop-blur-sm rounded-xl p-3 text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.25)' }}
            >
              <span className="text-lg mb-1 block">{stat.icon}</span>
              <div className="text-lg font-bold">{stat.value}</div>
              <div className="text-xs opacity-80">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Conseils nutrition */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-xl font-bold text-gray-800 mb-2">💡 Conseils du jour</h2>
          <p className="text-gray-600 text-sm">Adoptez ces habitudes pour votre bien-être</p>
        </div>
        <div className="flex overflow-x-auto px-4 scrollbar-hide">
          {nutritionTips.map((tip, index) => (
            <NutritionTipCard key={tip.id} tip={tip} index={index} />
          ))}
        </div>
      </motion.section>

      {/* Recettes populaires */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className="px-4 mb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">🔥 Recettes populaires</h2>
            <p className="text-gray-600 text-sm">Les plus appréciées de la communauté</p>
          </div>
          <motion.button 
            className="text-emerald-600 font-semibold text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tout →
          </motion.button>
        </div>
        <div>
          {featuredRecipes.map((recipe, index) => (
            <RecipeCard key={recipe.id} recipe={recipe} index={index} />
          ))}
        </div>
      </motion.section>

      {/* Articles récents */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5 }}
      >
        <div className="px-4 mb-4 flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-1">📚 Articles récents</h2>
            <p className="text-gray-600 text-sm">Restez informé sur la nutrition</p>
          </div>
          <motion.button 
            className="text-emerald-600 font-semibold text-sm"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Voir tout →
          </motion.button>
        </div>
        <div>
          {latestArticles.map((article, index) => (
            <ArticleCard key={article.id} article={article} index={index} />
          ))}
        </div>
      </motion.section>

      {/* CTA Premium */}
      <motion.section 
        className="mx-4 mb-6"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, duration: 0.5 }}
      >
        <motion.div 
          className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl p-6 text-white text-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="text-4xl mb-3"
            animate={{ 
              rotate: [0, -10, 10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ✨
          </motion.div>
          <h3 className="text-xl font-bold mb-2">Passez Premium !</h3>
          <p className="text-purple-100 text-sm mb-4">
            Obtenez des recommandations personnalisées basées sur vos préférences
          </p>
          <motion.button 
            className="bg-white text-purple-600 font-bold py-3 px-6 rounded-full"
            whileHover={{ scale: 1.05, backgroundColor: '#f8fafc' }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir Premium 🚀
          </motion.button>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default HomePage;
