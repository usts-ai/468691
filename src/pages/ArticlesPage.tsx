import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { articles } from '../data/mockData';
import ArticleCard from '../components/ArticleCard';

const ArticlesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['Tous', 'Nutrition', 'Alimentation', 'Bien-être', 'Santé'];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Tous' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pb-20 min-h-screen bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50">
      {/* Header */}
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
          📚 Articles & Conseils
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
            placeholder="Rechercher dans les articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-4 py-3 pl-12 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/70 text-xl">🔍</span>
        </motion.div>

        {/* Statistiques */}
        <motion.div 
          className="flex justify-center space-x-6 text-emerald-100"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <div className="text-center">
            <div className="text-lg font-bold">{filteredArticles.length}</div>
            <div className="text-xs">Articles</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">12</div>
            <div className="text-xs">Lus cette semaine</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-bold">4.8</div>
            <div className="text-xs">Note moyenne</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Article en vedette */}
      <motion.section 
        className="py-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-lg font-bold text-gray-800 mb-2">⭐ Article en vedette</h2>
        </div>
        <motion.div 
          className="mx-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-3xl overflow-hidden shadow-lg"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
              alt="Article en vedette"
              className="w-full h-48 object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <span className="bg-white/20 backdrop-blur-sm text-xs px-2 py-1 rounded-full mb-2 inline-block">
                🔥 Trending
              </span>
              <h3 className="font-bold text-lg mb-2">
                Les superaliments qui transformeront votre santé
              </h3>
              <p className="text-sm opacity-90 mb-3">
                Découvrez les aliments aux pouvoirs extraordinaires pour booster votre énergie
              </p>
              <div className="flex justify-between items-center text-xs">
                <span>Dr. Sophie Laurent</span>
                <span>📖 8 min de lecture</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      {/* Filtres catégories */}
      <motion.div 
        className="py-4"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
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
              transition={{ delay: 0.7 + index * 0.1, duration: 0.3 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Liste des articles */}
      <motion.div 
        className="pb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <div className="px-4 mb-4">
          <h2 className="text-lg font-bold text-gray-800 mb-2">📖 Tous les articles</h2>
          <p className="text-gray-600 text-sm">Explorez nos contenus sur la nutrition et le bien-être</p>
        </div>

        <AnimatePresence mode="wait">
          {filteredArticles.length > 0 ? (
            <motion.div
              key="articles-list"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {filteredArticles.map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index} />
              ))}
              
              {/* Articles supplémentaires mockés */}
              {[
                {
                  id: 4,
                  title: "Planifier ses repas de la semaine efficacement",
                  image: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
                  excerpt: "Organisez-vous pour une alimentation saine au quotidien avec nos astuces pratiques.",
                  readTime: 5,
                  category: "Alimentation",
                  date: "2024-01-08",
                  author: "Lisa Dupont"
                },
                {
                  id: 5,
                  title: "L'importance de l'hydratation pour votre santé",
                  image: "https://images.unsplash.com/photo-1506459225024-1428097a7e18?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80",
                  excerpt: "Découvrez pourquoi bien s'hydrater est essentiel et comment y parvenir facilement.",
                  readTime: 3,
                  category: "Santé",
                  date: "2024-01-05",
                  author: "Dr. Marc Bertrand"
                }
              ].map((article, index) => (
                <ArticleCard key={article.id} article={article} index={index + filteredArticles.length} />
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
                📚
              </motion.div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Aucun article trouvé</h3>
              <p className="text-gray-600 mb-4">
                Essayez de modifier vos critères de recherche
              </p>
              <motion.button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('Tous');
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

      {/* CTA Newsletter */}
      <motion.section 
        className="mx-4 mb-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <motion.div 
          className="bg-gradient-to-r from-blue-500 to-emerald-500 rounded-3xl p-6 text-white text-center"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <motion.div 
            className="text-4xl mb-3"
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 10, -10, 0]
            }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            📮
          </motion.div>
          <h3 className="text-xl font-bold mb-2">Restez informé !</h3>
          <p className="text-blue-100 text-sm mb-4">
            Recevez nos derniers articles et conseils directement dans votre boîte mail
          </p>
          <motion.button 
            className="bg-white text-blue-600 font-bold py-3 px-6 rounded-full"
            whileHover={{ scale: 1.05, backgroundColor: '#f8fafc' }}
            whileTap={{ scale: 0.95 }}
          >
            S'abonner à la newsletter 💌
          </motion.button>
        </motion.div>
      </motion.section>
    </div>
  );
};

export default ArticlesPage;
